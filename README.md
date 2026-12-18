# Book Store

An Arabic/English bookshop storefront: a single-page demo store in plain HTML, CSS and JavaScript. No framework, no build step, no backend.

- **Live:** https://mohamedibrahem522.github.io/Book-Store/
- **Vercel mirror:** https://book-store-7gck.vercel.app/

![Book Store home page in dark mode](docs/preview.png)

## What it is

A demo bookshop: 26 books across six categories (novels, self-development, children, study, religion, history), priced in Egyptian pounds. The catalogue, prices and stock are demo data in `js/data.js`, and the cover art is loaded from Open Library and Google Books. Nothing is ordered and no payment is taken.

## What works

- **Hash routing** (`#/`, `#/books`, `#/book/:id`, `#/cart`), so it runs from any static host, GitHub Pages included.
- **Arabic and English**: an RTL/LTR switch in the header, with the page copy in both languages. The choice is saved in `localStorage`.
- **Dark theme by default**, with a light theme behind the header toggle. A first-time visitor gets dark; the choice is remembered per visitor.
- **Catalogue**: search by title or author, filter by category, in-stock only, and sort by relevance, price or biggest discount.
- **Book page**: cover, author, category, page count, ISBN, stock, description and related titles, plus a paginated reading sample where one is available.
- **Cart** in `localStorage`: add, change quantity, remove, a running subtotal, free shipping over EGP 500, and a checkout that says plainly it is a demo.
- Small motion touches: cover tilt, reveal on scroll, and a bottom tab bar on phones.

## Run it locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Any static file server works: there is nothing to install and nothing to build.

## Structure

```
index.html      page shell, fonts and the theme bootstrap
css/store.css   all styles
css/style.css   base and print styles
js/app.js       router, i18n, theme, cart, catalogue and reader
js/data.js      the 26 demo books and the six categories
```

## Honest notes

Demo project: the cart and checkout are front-end only, stock and prices are sample data, and no order leaves the browser.

Author: Mohamed Ibrahem - [GitHub](https://github.com/MohamedIbrahem522) - [Portfolio](https://my-portfolio-gamma-five-35.vercel.app/)
