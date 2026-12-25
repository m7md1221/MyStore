# My Store

A small online shop built with Angular. You can browse products, open one, fill a cart and place a demo order.

This is coursework. There is no backend: the products come from a JSON file, and orders are not sent anywhere.

![Shopping cart with invented order details, running locally](docs/cart.png)

## Features

- Product list and a page for each product
- Cart with quantities, a running total and a badge in the top bar
- Checkout form that checks the name and address before it can be sent
- Confirmation page
- Placeholder picture in the product list when an image cannot load

## Stack

Angular 15, TypeScript, RxJS

## Run it

You need Node.js 18.

```bash
npm install
npm start
```

Open http://localhost:4200. The product photos load from Unsplash, so you need an internet connection to see them.

## Structure

```text
src/app/components/  Product list, product page, cart, confirmation, top bar
src/app/services/    CartService (shared cart) and ProductService (loads the products)
src/app/models/      Product and CartItem types
src/assets/data.json The products
```

## Not finished yet

- The cart is empty again after a page reload.
- Two product photos (USB-C Hub and Webcam HD) no longer exist on Unsplash.
- There are no automated tests, and `npm test` is not set up.
