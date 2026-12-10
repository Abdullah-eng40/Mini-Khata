function createKhata(savedData) {
  const data = savedData && Array.isArray(savedData.customers) && Array.isArray(savedData.transactions)
    ? savedData
    : { customers: [], transactions: [] };

  function addCustomer({ name, phone, limit } = {}) {
    const cleanName = typeof name === "string" ? name.trim() : "";
    const cleanPhone = typeof phone === "string" ? phone.trim() : "";
    if (!cleanName) return { ok: false, error: "Enter a customer name." };
    if (!cleanPhone) return { ok: false, error: "Enter a phone number." };
    if (!Number.isInteger(limit) || limit <= 0) return { ok: false, error: "Udhaar limit must be a whole number above 0." };
    if (data.customers.some(customer => customer.phone === cleanPhone)) {
      return { ok: false, error: "A customer with this phone number already exists." };
    }

    data.customers.push({ name: cleanName, phone: cleanPhone, limit });
    return { ok: true };
  }

  function getBalance(phone) {
    return data.transactions.reduce((balance, transaction) => {
      if (transaction.phone !== phone) return balance;
      return balance + (transaction.type === "udhaar" ? transaction.amount : -transaction.amount);
    }, 0);
  }

  function addUdhaar(phone, amount, date) {
    if (!Number.isInteger(amount) || amount <= 0) {
      return { ok: false, error: "Amount must be a whole number above 0." };
    }
    const customer = data.customers.find(item => item.phone === phone);
    if (!customer) return { ok: false, error: "Customer not found." };
    if (getBalance(phone) + amount > customer.limit) {
      return { ok: false, error: "This udhaar would exceed the customer's limit." };
    }
    data.transactions.push({ phone, type: "udhaar", amount, date });
    return { ok: true };
  }

  function addPayment(phone, amount, date) {
    if (!Number.isInteger(amount) || amount <= 0) {
      return { ok: false, error: "Amount must be a whole number above 0." };
    }
    if (!data.customers.some(item => item.phone === phone)) {
      return { ok: false, error: "Customer not found." };
    }
    if (amount > getBalance(phone)) {
      return { ok: false, error: "Payment cannot be more than the current balance." };
    }
    data.transactions.push({ phone, type: "payment", amount, date });
    return { ok: true };
  }

  function getData() {
    return JSON.parse(JSON.stringify(data));
  }

  return { addCustomer, addUdhaar, addPayment, getBalance, getData, getCustomers: () => data.customers.slice() };
}
