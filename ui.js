const KHATA_STORAGE_KEY = "mini-khata-data";

function loadKhataData() {
  try {
    const saved = localStorage.getItem(KHATA_STORAGE_KEY);
    return saved ? JSON.parse(saved) : undefined;
  } catch (error) {
    return undefined;
  }
}

function saveKhataData(data) {
  localStorage.setItem(KHATA_STORAGE_KEY, JSON.stringify(data));
}

function showNotice(message, isError) {
  const notice = document.getElementById("notice");
  notice.textContent = message;
  notice.style.backgroundColor = isError ? "#fbe9e7" : "#e8f2eb";
  notice.style.color = isError ? "#9c3028" : "#245d40";
}

let khata = createKhata(loadKhataData());

function persistKhata() {
  saveKhataData(khata.getData());
}

function renderCustomers() {
  const customers = khata.getCustomers();
  const list = document.getElementById("customer-list");
  const select = document.getElementById("transaction-customer");
  select.replaceChildren(new Option("Choose a customer", ""));

  if (!customers.length) {
    list.innerHTML = '<p class="empty">No customers yet.</p>';
    return;
  }

  const table = document.createElement("table");
  table.innerHTML = "<thead><tr><th>Name</th><th>Phone</th><th>Limit</th><th>Balance</th></tr></thead>";
  const body = document.createElement("tbody");
  customers.forEach(customer => {
    const row = document.createElement("tr");
    [customer.name, customer.phone, `Rs ${customer.limit.toLocaleString()}`, `Rs ${khata.getBalance(customer.phone).toLocaleString()}`]
      .forEach(value => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
      });
    body.appendChild(row);
    select.add(new Option(`${customer.name} (${customer.phone})`, customer.phone));
  });
  table.appendChild(body);
  list.replaceChildren(table);
}

document.getElementById("customer-form").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const result = khata.addCustomer({
    name: form.elements.name.value,
    phone: form.elements.phone.value,
    limit: Number(form.elements.limit.value)
  });
  if (!result.ok) return showNotice(result.error, true);
  persistKhata();
  form.reset();
  renderCustomers();
  showNotice("Customer added.", false);
});

document.getElementById("transaction-form").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const phone = form.elements.phone.value;
  const amount = Number(form.elements.amount.value);
  const date = form.elements.date.value;
  const action = form.elements.type.value === "payment" ? khata.addPayment : khata.addUdhaar;
  const result = action(phone, amount, date);
  if (!result.ok) return showNotice(result.error, true);
  persistKhata();
  form.elements.amount.value = "";
  renderCustomers();
  showNotice(form.elements.type.value === "payment" ? "Payment recorded." : "Udhaar recorded.", false);
});

renderCustomers();
