# Qur'an Light For The Heart

A peaceful Vite + React + TypeScript website for the PDF book **Qur'an Light For The Heart** by **Feroze Basha**.

## Run locally

```bash
npm install
npm run dev
```

Vite will print the local URL, usually `http://localhost:5173`.

## PDF location

Place the book PDF in the `public/` folder:

```txt
public/QURAN LIGHT FOR THE HEAR.pdf
```

The in-browser reader loads it from:

```txt
/QURAN LIGHT FOR THE HEAR.pdf
```

## Build for production

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Deploy

### Vercel

1. Push the project to GitHub.
2. Import the repository in Vercel.
3. Use the default Vite settings:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Deploy.

### Netlify

1. Push the project to GitHub.
2. Import the repository in Netlify.
3. Use:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Deploy.
