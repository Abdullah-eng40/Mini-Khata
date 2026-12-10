# Mini Khata 📒

A simple, browser-based digital ledger (*Khata*) built for a small shop in Karachi to replace error-prone paper records and clearly track who owes how much.

## ✨ Features
* **Customer Management:** Add customers with their name, unique phone number, and custom *udhaar* (credit) limit.
* **Udhaar & Payment Tracking:** Record credit given and payments received with automatic balance calculation (`Total Udhaar - Total Payments`).
* **Strict Rule Enforcement:** Blocks duplicate phone numbers, invalid/decimal amounts, overpayments, and transactions exceeding a customer's credit limit—showing clear error messages without corrupting existing data.
* **Offline Persistence:** Saves all customer records and balances in `localStorage` so data stays intact after a page refresh.
* **Automated Test Suite:** Includes `tests.html` with 8 built-in browser tests (`T1`–`T8`) verifying every business rule.

## 🛠️ Tech Stack
* HTML5, CSS3, Vanilla JavaScript (`localStorage`)
