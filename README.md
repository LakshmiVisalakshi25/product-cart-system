# Product Cart System with Playwright E2E Testing

## Overview

This project is a simple E-commerce Product Cart application built using **React**, **Vite**, and **Playwright**. It demonstrates how to implement a shopping cart system with features such as adding products to the cart, updating quantities, removing items, calculating totals, and persisting cart data using `localStorage`.

The project follows a **Test-Driven Development (TDD)** approach, where Playwright End-to-End (E2E) tests were written before implementing the application features.

---

## Features

* Product listing page displaying at least 5 products
* Add products to the shopping cart
* Cart count indicator
* Increase and decrease product quantities
* Remove products from the cart
* Display total cart price
* Show empty cart message when no items exist
* Persist cart data using browser `localStorage`
* Comprehensive Playwright E2E test suite
* HTML and JSON test reports generation

---

## Technologies Used

* React
* Vite
* JavaScript (ES6+)
* React Router DOM
* Playwright
* Local Storage API

---

## Project Structure

```text
product-cart-system/
│
├── src/
│   ├── context/
│   │   └── CartContext.jsx
│   ├── data/
│   │   └── products.js
│   ├── pages/
│   │   ├── ProductsPage.jsx
│   │   └── CartPage.jsx
│   ├── App.jsx
│   └── main.jsx
│
├── tests/
│   ├── product-listing.spec.js
│   ├── cart-operations.spec.js
│   └── cart-persistence.spec.js
│
├── playwright-report/
├── test-results/
├── playwright.config.js
├── package.json
├── package-lock.json
└── README.md
```

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
cd product-cart-system
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

---

## Running the Application

Start the development server:

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173/products
```

---

## Running End-to-End Tests

Execute all Playwright tests:

```bash
npx playwright test
```

Run a specific test file:

```bash
npx playwright test tests/product-listing.spec.js

npx playwright test tests/cart-operations.spec.js

npx playwright test tests/cart-persistence.spec.js
```

---

## Generating Test Reports

Generate HTML and JSON reports:

```bash
npx playwright test --reporter=html,json
```

View the HTML report:

```bash
npx playwright show-report
```

Generated reports:

* HTML Report:

```text
playwright-report/index.html
```

* JSON Report:

```text
test-results/results.json
```

---

## Test Coverage

The Playwright test suite validates the following scenarios:

### Product Listing

* Product page loads successfully
* Minimum of 5 products are displayed
* Cart count initializes correctly
* Adding products updates cart count

### Cart Operations

* Increase product quantity
* Decrease product quantity
* Remove items from cart
* Display correct total price
* Show empty cart message

### Cart Persistence

* Cart data persists after page reload
* Cart information is stored in `localStorage`

---

## Assignment Requirements Completed

* [x] Product listing page (`/products`)
* [x] Shopping cart page (`/cart`)
* [x] Add to cart functionality
* [x] Quantity management
* [x] Remove item functionality
* [x] Cart total calculation
* [x] Empty cart handling
* [x] Local storage persistence
* [x] Playwright E2E tests
* [x] HTML test report generation
* [x] JSON test report generation

---

## Author

**Lakshmi Visalakshi**

Built as part of a Frontend Development assignment focusing on Playwright End-to-End Testing and Test-Driven Development.
