# Functional & Technical Specifications: Mini Khata

## 1. Core Features
1. **Add Customer:** Form/inputs to register a customer using `name`, `phone`, and `udhaarLimit`.
2. **Add Udhaar:** Action to add a credit amount to a specific customer's account.
3. **Receive Payment:** Action to record a payment received from a specific customer, reducing their balance.
4. **Customer Dashboard:** A clear view listing every customer, their phone number, their *udhaar* limit, and their current calculated balance.

## 2. Business Rules & Validation

| Rule ID | Description | Expected Behavior |
| :--- | :--- | :--- |
| **R1** | Customer fields & uniqueness | Name and phone are required. `udhaarLimit` must be a whole integer `> 0`. Duplicate phone numbers are rejected. |
| **R2** | Transaction amounts | Both *udhaar* and payment amounts must be whole integers `> 0` (reject `0`, negatives, decimals, or empty inputs). |
| **R3** | Balance calculation | `Balance = Total Udhaar - Total Payments`. Balances are tracked independently per customer. |
| **R4** | Credit limit enforcement | `Current Balance + New Udhaar <= udhaarLimit`. Exact limit match is allowed; exceeding by even Rs 1 is blocked. |
| **R5** | Overpayment prevention | `Payment Amount <= Current Balance`. Payments exceeding the owed balance are blocked. |
| **R6** | Safe failure handling | If any rule (`R1`–`R5`) is violated, state/storage remains completely unchanged and a clear, human-readable error message is displayed on screen. |
| **R7** | Data persistence | All customer profiles and balances are saved to `localStorage` and automatically restored on page load. |

## 3. Acceptance Criteria (Test Suite)
The application must pass all 8 checks in `tests.html`:
* **T1 (R3):** Adding *udhaar* of `1,500` sets customer balance to `1,500`.
* **T2 (R3):** Recording a payment of `500` on a `1,500` balance updates it to `1,000`.
* **T3 (R1):** Adding a second customer with an existing phone number is refused.
* **T4 (R2):** Transaction amounts of `0` and `-100` are refused.
* **T5 (R4):** Adding *udhaar* that brings the balance exactly equal to `udhaarLimit` succeeds.
* **T6 (R4, R6):** Adding *udhaar* that exceeds `udhaarLimit` by `1` is refused, and the existing balance remains unchanged.
* **T7 (R5):** Recording a payment greater than the current balance is refused.
* **T8 (R3):** Transactions for Customer A do not affect Customer B's balance.