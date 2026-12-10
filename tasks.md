# Implementation Tasks: Mini Khata

## Phase 1: Project Setup & Core Logic
- [x] **Task 1.1:** Inspect `tests.html` to see what function names, data structures, or exports the test runner expects.
- [x] **Task 1.2:** Set up the state management and `localStorage` load/save helper functions (`R7`).
- [x] **Task 1.3:** Implement `addCustomer(name, phone, limit)` with validation for non-empty fields, whole positive integer limits, and unique phone numbers (`R1`, `R6`).
- [x] **Task 1.4:** Implement `addUdhaar(phone/id, amount)` with whole positive integer validation and credit limit checks (`R2`, `R3`, `R4`, `R6`).
- [x] **Task 1.5:** Implement `receivePayment(phone/id, amount)` with whole positive integer validation and balance cap checks (`R2`, `R3`, `R5`, `R6`).

## Phase 2: User Interface (UI)
- [x] **Task 2.1:** Build the HTML layout with sections for **Add Customer**, **Record Udhaar / Payment**, and **Customer List**.
- [x] **Task 2.2:** Add a status/alert banner to display clear success and error messages whenever an action succeeds or is refused (`R6`).
- [x] **Task 2.3:** Wire UI forms to the core logic functions and re-render the customer table with live balances after every valid action (`R3`).

## Phase 3: Verification & Polish
- [x] **Task 3.1:** Open `tests.html` in the browser and verify all 8 tests (`T1`–`T8`) turn green (`PASS`).
- [x] **Task 3.2:** Manually test page refresh persistence (`R7`) and edge cases (decimal inputs, duplicate phone numbers, exact limit, overpayment).