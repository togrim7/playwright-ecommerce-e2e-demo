# Playwright E2E Testing Demo – SauceDemo (SwagLabs)

[![Playwright Tests](https://github.com/togrim7/playwright-ecommerce-e2e-demo/actions/workflows/playwright.yml/badge.svg)](https://github.com/togrim7/playwright-ecommerce-e2e-demo/actions/workflows/playwright.yml)

End-to-end (E2E) test automation framework built with **Playwright** and **JavaScript**, following the **Page Object Model (POM)** design pattern.  
This project demonstrates clean test architecture, automated cross-browser execution, and CI/CD integration via GitHub Actions against the [SauceDemo (SwagLabs)](https://www.saucedemo.com/) e-commerce application.

---

## 🛠 Tech Stack & Features

- **Framework:** [Playwright](https://playwright.dev/) (JavaScript)
- **Design Pattern:** Page Object Model (POM)
- **CI/CD:** GitHub Actions (automated test runs on push/pull request)
- **Reporting:** Built-in Playwright HTML Report
- **Debugging:** Screenshots on failure & trace viewer support

---

## 📁 Project Structure

```text
playwright-ecommerce-e2e-demo/
├── .github/
│   └── workflows/
│       └── playwright.yml      # GitHub Actions CI pipeline
├── pages/
│   ├── LoginPage.js            # Login page locators and actions
│   ├── InventoryPage.js        # Product sorting and cart actions
│   └── CheckoutPage.js         # Checkout flow and order confirmation
├── tests/
│   ├── auth.spec.js            # Authentication test cases
│   ├── cart.spec.js            # Inventory sorting & cart tests
│   └── checkout.spec.js        # End-to-end checkout tests
├── .gitignore
├── package.json
└── playwright.config.js
```

---

## ✅ Covered Test Scenarios

### Authentication (`tests/auth.spec.js`)
- Successful login with valid credentials (`standard_user`)
- Error validation with an invalid password
- Error validation for a locked-out user (`locked_out_user`)

### Inventory & Cart (`tests/cart.spec.js`)
- Sorting products by price (Low to High) and verifying order
- Adding multiple items to the cart and validating the cart badge count
- Removing an item from the cart and verifying the updated count

### End-to-End Checkout (`tests/checkout.spec.js`)
- Full purchase flow from login to order confirmation (`Thank you for your order!`)
- Form validation error when required checkout fields are missing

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

3. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

---

## ▶️ Running Tests

Run all tests in headless mode:
```bash
npx playwright test
```

Run tests in interactive UI mode:
```bash
npx playwright test --ui
```

Run a specific test file:
```bash
npx playwright test tests/checkout.spec.js
```

View the HTML test report:
```bash
npx playwright show-report
```

---

## 👤 Author

**Marko Janković**  
QA Engineer | Manual & Automated Testing  
- GitHub: [@togrim7](https://github.com/togrim7)