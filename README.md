# Inchara Beauty Parlour website

Frontend only (React, Vite, Tailwind CSS, Lucide icons). Forms show a preview and send nothing.

## Run locally

Needs Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production files in dist/
npm run preview   # serve the production build
```

## Before showing it as the real site

- `src/data/business.js`: address, phone, email, hours, social links
- `src/data/images.js`: replace stock photos with the salon's own
- `src/data/services.js`: confirm the items listed under each service
- `src/components/Testimonials.jsx`: replace demo reviews with real ones, with permission
- Confirm claims such as "trained hands" and "sanitised tools" with the client
