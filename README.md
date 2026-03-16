# My Store - Angular E-Commerce Application

A single-page e-commerce application built with Angular that allows users to browse products, view product details, add items to a shopping cart, and complete checkout with order confirmation.

## Project Description

This application demonstrates a complete e-commerce shopping experience with the following features:

- **Product Listing**: Browse a catalog of products with images, names, and prices
- **Product Details**: View detailed information about each product including photos, descriptions, and pricing
- **Shopping Cart**: Add products to cart, view cart items, remove items, and see the total cost
- **Checkout Form**: Complete checkout with customer name and shipping address validation
- **Order Confirmation**: Success page displayed after successful order submission

The application uses Angular services to manage shared state (cart data) between components and follows Angular best practices for component hierarchy, data flow, and routing.

## Installation

1. Clone or download this repository
2. Navigate to the project directory in your terminal
3. Install dependencies using npm:

```bash
npm install
```

## Launch

After installation, start the development server:

```bash
ng serve
```

or

```bash
npm start
```

The application will be available at `http://localhost:4200/`

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── cart/              # Shopping cart component
│   │   ├── confirmation/      # Order confirmation page
│   │   ├── product-details/   # Individual product detail view
│   │   ├── product-list/      # Product catalog listing
│   │   └── top-bar/           # Navigation bar with cart badge
│   ├── models/
│   │   ├── cart-item.ts       # Cart item interface
│   │   └── product.ts         # Product interface
│   ├── services/
│   │   ├── cart.service.ts    # Cart state management service
│   │   └── product.service.ts # Product data fetching service
│   ├── app-routing.module.ts  # Angular routing configuration
│   ├── app.module.ts          # Root module
│   └── app.component.*        # Root component
├── assets/
│   └── data.json              # Product data source
├── index.html                 # Application entry point
├── main.ts                    # Application bootstrap
└── styles.css                 # Global styles
```

## Features Implemented

### Best Practices
- ✅ Single-page application scaffolded and configured with Angular
- ✅ Project can be installed with `npm install` and launched with `ng serve`
- ✅ README documentation included
- ✅ Clean, organized code structure following component hierarchy
- ✅ User-friendly e-commerce experience with form validation and feedback

### Components
- ✅ Products fetched from external data source (data.json) using HttpClient
- ✅ Product list displays photo, name, and price using *ngFor directive
- ✅ Logical component hierarchy with parent-child relationships
- ✅ Form validation using ngModel and controlled form elements
- ✅ Angular event bindings for user interactions (click events)
- ✅ Custom TypeScript models (Product, CartItem interfaces)

### Data Flow
- ✅ @Input decorator for passing data from parent to child components
- ✅ @Output decorator and EventEmitter for child-to-parent communication
- ✅ Service used to share cart data between sibling components (ProductList and Cart)

### Routing
- ✅ Angular routing configured with AppRoutingModule
- ✅ routerLink attributes used in templates
- ✅ router-outlet placeholder implemented
- ✅ Single-page navigation without page reloads

## Technologies Used

- Angular 15
- TypeScript
- RxJS
- HTML5
- CSS3

## Additional Features

- Cart item count badge displayed in navigation bar
- Real-time cart total calculation
- Empty cart state handling
- Form validation with error messages
- User feedback notifications when items are added to cart
- Responsive design for mobile and desktop devices



