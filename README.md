# Kociołek Gustawa · demo

A clickable, trilingual (PL / EN / 中文) shop concept for the **Gustaw Chiny** YouTube channel: Chinese spices, hot pot bases and cooking tools shipped from China to Poland. It's inspired by the episode *„Chiński kociołek z polskich składników?!”*.

> Demo only: products and prices are examples, and no orders or data are sent anywhere.

## Stack
- **Astro 7** builds every page as static HTML (3 languages × home, 15 product pages, checkout = 52 pages)
- **React 19** for the interactive parts only: cart, shop filters, hot pot builder, checkout, newsletter
- **Tailwind CSS 4** for styling, with the brand palette in `src/styles/global.css`
- **nanostores** for the cart, which is saved in `localStorage` and shared across pages

## Structure
```
src/
  data/products.ts         product catalogue (all copy in 3 languages)
  i18n/                    UI strings, money formatting, locale-aware links
  stores/cart.ts           cart state
  components/islands/      React components that run in the browser
  pages/[lang]/            home, product/[id], checkout ("kasa")
```

## Develop
```bash
npm install
npm run dev        # http://localhost:4321/gustawchiny/
npm run build      # type-check + static build to dist/
```

## Deploy
`.github/workflows/deploy.yml` publishes to GitHub Pages on every push.
In the repo settings, set **Settings → Pages → Source** to **GitHub Actions**.
The site will be at `https://nerution.github.io/gustawchiny/`.
