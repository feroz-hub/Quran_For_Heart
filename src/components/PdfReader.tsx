import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Download, Maximize2, Minimize2, ZoomIn, ZoomOut } from 'lucide-react';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import { pdfPath } from '../data/bookContent';

pdfjs.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).toString();

export default function PdfReader() {
  const readerRef = useRef<HTMLDivElement | null>(null);
  const pageShellRef = useRef<HTMLDivElement | null>(null);
  const [numPages, setNumPages] = useState<number>();
  const [pageNumber, setPageNumber] = useState(1);
  const [scale, setScale] = useState(1);
  const [containerWidth, setContainerWidth] = useState(760);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    if (!pageShellRef.current) return;

    const observer = new ResizeObserver(([entry]) => {
      setContainerWidth(entry.contentRect.width);
    });

    observer.observe(pageShellRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const syncFullscreen = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', syncFullscreen);
    return () => document.removeEventListener('fullscreenchange', syncFullscreen);
  }, []);

  const pageWidth = useMemo(() => {
    const availableWidth = Math.max(containerWidth - 32, 288);
    return Math.min(availableWidth, 900) * scale;
  }, [containerWidth, scale]);

  const changePage = (nextPage: number) => {
    if (!numPages) return;
    setPageNumber(Math.min(Math.max(nextPage, 1), numPages));
  };

  const changeScale = (nextScale: number) => {
    setScale(Math.min(Math.max(nextScale, 0.78), 1.65));
  };

  const toggleFullscreen = async () => {
    if (!readerRef.current) return;

    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return;
    }

    await readerRef.current.requestFullscreen();
  };

  return (
    <section id="reader" className="relative z-10 px-5 py-20 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="gold-divider justify-center font-serif text-lg">Read Inside the Site</p>
          <h2 className="mt-6 font-serif text-4xl font-bold text-pearl sm:text-5xl">Open the pages in a calm reading space</h2>
          <p className="mt-5 text-lg leading-8 text-cream/76">
            Move page by page, adjust the zoom, and download the PDF whenever you want to continue offline.
          </p>
        </motion.div>

        <motion.div
          ref={readerRef}
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.65 }}
          className="glass-panel mt-12 overflow-hidden rounded-[1.5rem] bg-ink/72"
        >
          <div className="flex flex-col gap-4 border-b border-pearl/10 bg-ink/62 p-4 backdrop-blur-xl lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h3 className="font-serif text-2xl font-semibold text-pearl">Qur’an Light For The Heart</h3>
              <p className="text-sm text-cream/62">PDF reader by Feroze Basha</p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => changePage(pageNumber - 1)}
                disabled={pageNumber <= 1}
                className="grid h-10 w-10 place-items-center rounded-full border border-pearl/12 bg-pearl/8 text-pearl transition hover:border-gold/35 hover:text-goldSoft disabled:cursor-not-allowed disabled:opacity-35"
                aria-label="Previous page"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <label className="flex h-10 items-center gap-2 rounded-full border border-pearl/12 bg-pearl/8 px-3 text-sm text-cream/80">
                <span>Page</span>
                <input
                  type="number"
                  min={1}
                  max={numPages ?? 1}
                  value={pageNumber}
                  onChange={(event) => changePage(Number(event.target.value) || 1)}
                  className="h-7 w-14 rounded-full border border-pearl/10 bg-ink/55 text-center text-pearl outline-none focus:border-gold/50"
                  aria-label="Page number"
                />
                <span>/ {numPages ?? '...'}</span>
              </label>
              <button
                type="button"
                onClick={() => changePage(pageNumber + 1)}
                disabled={Boolean(numPages && pageNumber >= numPages)}
                className="grid h-10 w-10 place-items-center rounded-full border border-pearl/12 bg-pearl/8 text-pearl transition hover:border-gold/35 hover:text-goldSoft disabled:cursor-not-allowed disabled:opacity-35"
                aria-label="Next page"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => changeScale(scale - 0.12)}
                className="grid h-10 w-10 place-items-center rounded-full border border-pearl/12 bg-pearl/8 text-pearl transition hover:border-gold/35 hover:text-goldSoft"
                aria-label="Zoom out"
              >
                <ZoomOut className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => changeScale(scale + 0.12)}
                className="grid h-10 w-10 place-items-center rounded-full border border-pearl/12 bg-pearl/8 text-pearl transition hover:border-gold/35 hover:text-goldSoft"
                aria-label="Zoom in"
              >
                <ZoomIn className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => void toggleFullscreen()}
                className="grid h-10 w-10 place-items-center rounded-full border border-pearl/12 bg-pearl/8 text-pearl transition hover:border-gold/35 hover:text-goldSoft"
                aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
              >
                {isFullscreen ? <Minimize2 className="h-5 w-5" /> : <Maximize2 className="h-5 w-5" />}
              </button>
              <a
                href={pdfPath}
                download
                className="inline-flex h-10 items-center gap-2 rounded-full border border-gold/35 bg-gold/15 px-4 text-sm font-semibold text-goldSoft transition hover:bg-gold/25"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download
              </a>
            </div>
          </div>

          <div ref={pageShellRef} className="reader-page overflow-auto bg-[rgba(3,16,14,0.72)] px-3 py-6 text-center sm:p-8">
            <Document
              file={pdfPath}
              loading={<ReaderMessage text="Preparing the light for your heart..." />}
              error={
                <ReaderMessage text="Unable to load the PDF. Please make sure the file exists in the public folder." />
              }
              onLoadSuccess={({ numPages: loadedPages }) => {
                setNumPages(loadedPages);
                setPageNumber((currentPage) => Math.min(currentPage, loadedPages));
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${pageNumber}-${scale}`}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.26 }}
                >
                  <Page
                    pageNumber={pageNumber}
                    width={pageWidth}
                    loading={<ReaderMessage text="Preparing the light for your heart..." />}
                    renderAnnotationLayer
                    renderTextLayer
                  />
                </motion.div>
              </AnimatePresence>
            </Document>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ReaderMessage({ text }: { text: string }) {
  return (
    <div className="mx-auto grid min-h-[24rem] max-w-xl place-items-center rounded-2xl border border-gold/20 bg-pearl/8 p-8 text-center">
      <p className="font-serif text-2xl text-goldSoft">{text}</p>
    </div>
  );
}
