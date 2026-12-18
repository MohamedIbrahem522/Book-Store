# Book Store

A static bookshop front-end built with plain HTML, CSS and JavaScript. No framework, no backend, no build step.

Live: https://book-store-7gck.vercel.app/

## What it does

- Home hero with an auto-rotating book slider (3s per slide).
- "Our Features" grid of 11 books with cover, blurb, price and an add-to-cart button.
- A working client-side cart: add, remove, change quantity and a running total. Checkout is a front-end demo and only shows an "order placed" alert.
- Weekend offers banner and a new-arrivals row.
- Contact form that sends through EmailJS (the public EmailJS key is in `index.html`).
- Login panel is UI only: it opens and closes, nothing is submitted.
- The nav collapses to a hamburger menu on narrow screens, and the hero and sections stack for phones (media query at 768px).

## Stack

HTML5, CSS3, vanilla JavaScript. Font Awesome and Swiper from CDN, EmailJS for the contact form.

## Run it locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Any static file server works; there is nothing to install or build.

## Structure

```
index.html      markup for all sections
css/style.css   all styles
js/app.js       slider, mobile menu, cart and login panel
image/          book covers and background art
```

## Honest notes

Demo project: the cart, login and checkout are front-end only. The contact form is the one piece that sends anything, through EmailJS.

Author: Mohamed Ibrahem - [GitHub](https://github.com/MohamedIbrahem522) - [Portfolio](https://my-portfolio-gamma-five-35.vercel.app/)
