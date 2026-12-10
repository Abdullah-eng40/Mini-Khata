# Project Plan: Mini Khata

## 1. Goal
Build a simple, single-page digital ledger (Khata) web application for a small shopkeeper in Karachi to track customer credit (*udhaar*) and payments accurately without manual paper mistakes.

## 2. Target User
* **Primary User:** A small shop owner in Karachi who manages customer credit balances daily.

## 3. Scope
* **In Scope:**
  * Adding customers with a name, unique phone number, and credit (*udhaar*) limit.
  * Recording *udhaar* (credit given) and payments received per customer.
  * Displaying a live list of all customers with their current balances.
  * Enforcing strict validation rules with clear error messages when an action is blocked.
  * Saving data locally in the browser so records persist across page reloads.
  * Passing all 8 automated tests in `tests.html`.
* **Out of Scope (Do Not Build):**
  * User authentication or login screens.
  * Online payment gateways or bank integrations.
  * Automated SMS or WhatsApp notifications.

## 4. Technical Approach
* **Architecture:** Client-side HTML, CSS, and vanilla JavaScript (no backend server required).
* **Storage:** Browser `localStorage` to retain customer and transaction data after refreshing the page.
* **Testing:** Modular business logic separated cleanly from DOM updates so `tests.html` can import/call functions directly and verify all 8 test cases (`T1`–`T8`).