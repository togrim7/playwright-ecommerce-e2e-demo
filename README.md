# Playwright Hybrid E2E & API Testing Demo

[![Playwright Tests](https://github.com/togrim7/playwright-ecommerce-e2e-demo/actions/workflows/playwright.yml/badge.svg)](https://github.com/togrim7/playwright-ecommerce-e2e-demo/actions/workflows/playwright.yml)

A **hybrid test automation framework** built with **Playwright** and **JavaScript**, combining **End-to-End (E2E) UI testing** against [SauceDemo (SwagLabs)](https://www.saucedemo.com/) and **REST API testing** against [JSONPlaceholder](https://jsonplaceholder.typicode.com/).

This project goes beyond basic scripting by implementing scalable QA engineering practices: **Page Object Model (POM)**, **Custom Playwright Fixtures**, **Data-Driven Testing (DDT)** via external JSON files, **environment configuration via `.env`**, and **CI/CD integration** via GitHub Actions.

---

## 🛠 Tech Stack & Architecture

- **Framework:** [Playwright](https://playwright.dev/) (JavaScript)
- **Design Pattern:** Page Object Model (POM)
- **Custom Fixtures:** Extended `test` object (`fixtures/baseTest.js`) for clean Page Object injection without boilerplate `beforeEach` setup
- **Data-Driven Testing:** External JSON test data (`test-data/`) driving dynamic negative and positive test scenarios
- **Environment Management:** `dotenv` configuration (`.env` / `.env.example`) for managing URLs and credentials outside the codebase
- **API Testing:** Built-in Playwright `request` fixture for full CRUD validation (`GET`, `POST`, `PUT`, `DELETE`)
- **Project Separation:** Dedicated `api` project (runs once) and `chromium` project for UI tests
- **CI/CD:** GitHub Actions pipeline running tests on every push and pull request
- **Reporting & Debugging:** HTML Report, screenshots on failure, video retention on failure, and Trace Viewer support

---

## 📁 Project Structure

```text
playwright-ecommerce-e2e-demo/
├── .github/
│   └── workflows/
│       └── playwright.yml      # GitHub Actions CI pipeline
├── fixtures/
│   └── baseTest.js             # Custom fixtures injecting Page Objects
├── pages/
│   ├── LoginPage.js            # Login page locators and actions
│   ├── InventoryPage.js        # Product sorting and cart actions
│   └── CheckoutPage.js         # Checkout flow and order confirmation
├── test-data/
│   ├── users.json              # Valid credentials & negative login cases
│   └── checkoutData.json       # Checkout info, products & form validation cases
├── tests/
│   ├── api/
│   │   └── users.spec.js       # REST API CRUD tests (GET, POST, PUT, DELETE)
│   ├── auth.spec.js            # Authentication UI tests (data-driven)
│   ├── cart.spec.js            # Inventory sorting & cart UI tests
│   └── checkout.spec.js        # E2E checkout UI tests (data-driven)
├── .env.example                # Environment variables template
├── .gitignore
├── package.json
└── playwright.config.js
```

---

## ✅ Covered Test Scenarios

### 1. UI End-to-End Tests (`tests/` – Chromium)
- **Authentication (`auth.spec.js`):**
  - Successful login with valid credentials
  - Dynamic negative test cases driven by `test-data/users.json` (invalid password, locked-out user)
- **Inventory & Cart (`cart.spec.js`):**
  - Sorting products by price (Low to High) and verifying numerical order
  - Adding multiple items to the cart and validating the cart badge count
  - Removing items from the cart and verifying the updated count
- **Checkout (`checkout.spec.js`):**
  - Complete purchase flow from login to order confirmation (`Thank you for your order!`)
  - Dynamic form validation errors driven by `test-data/checkoutData.json` (missing first name, last name, or postal code)

### 2. REST API Tests (`tests/api/users.spec.js`)
- `GET /users` – validates status `200`, array response, and payload properties
- `GET /users/9999` – validates `404 Not Found` for a non-existent resource
- `POST /users` – creates a new user and validates status `201` and response body
- `PUT /users/1` – updates an existing user and verifies updated fields
- `DELETE /users/1` – deletes a user and validates status `200`

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm

### Installation
1. Clone the repository:
   ```bash
   git clone [https://github.com/togrim7/playwright-ecommerce-e2e-demo.git](https://github.com/togrim7/playwright-ecommerce-e2e-demo.git)
   cd playwright-ecommerce-e2e-demo
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Install Chromium browser for Playwright:
   ```bash
   npx playwright install chromium
   ```

4. Set up environment variables:
   Copy `.env.example` to `.env` and adjust values if needed:
   ```bash
   cp .env.example .env
   ```
   ```env
   BASE_URL=[https://www.saucedemo.com](https://www.saucedemo.com)
   API_BASE_URL=[https://jsonplaceholder.typicode.com](https://jsonplaceholder.typicode.com)
   STANDARD_USER=standard_user
   STANDARD_PASSWORD=secret_sauce
   ```
   *(Fallback defaults are configured in the codebase so CI pipelines run smoothly even without a committed `.env` file.)*

---

## ▶️ Running Tests

Run all tests (API project + UI tests on Chromium):
```bash
npx playwright test
```

Run only UI tests (Chromium):
```bash
npx playwright test --project=chromium
```

Run only API tests:
```bash
npx playwright test --project=api
```

Run tests in interactive UI mode:
```bash
npx playwright test --ui
```

View the HTML test report:
```bash
npx playwright show-report
```

---

## 👤 Author

**Marko Jankovic**  
QA Engineer | Manual & Automated Testing  
- GitHub: [@togrim7](https://github.com/togrim7)