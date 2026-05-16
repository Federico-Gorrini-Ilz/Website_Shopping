const menuItems = [
  { name: "Bruschetta al Pomodoro", category: "dish", group: "Antipasti", price: 8.5, desc: "Toasted bread, tomato, basil, olive oil.", image: "assets/Bruschetta_al_Pomodoro.jpg" },
  { name: "Caprese Classica", category: "dish", group: "Antipasti", price: 9.5, desc: "Mozzarella, tomato, basil, extra virgin olive oil.", image: "assets/Caprese_Classica.jpg" },
  { name: "Arancini al Ragù", category: "dish", group: "Antipasti", price: 10.0, desc: "Crisp risotto bites with meat sauce and peas.", image: "assets/Arancini_al_Ragu.jpg" },
  { name: "Calamari Fritti", category: "dish", group: "Antipasti", price: 12.0, desc: "Lightly fried squid with lemon and aioli.", image: "assets/Calamari_Fritti.jpg" },
  { name: "Polpette al Sugo", category: "dish", group: "Antipasti", price: 11.0, desc: "Beef and herb meatballs in tomato sauce.", image: "assets/Polpette_al_Sugo.jpg" },

  { name: "Spaghetti alla Carbonara", category: "dish", group: "Pasta", price: 16.5, desc: "Guanciale, egg yolk, pecorino, black pepper.", image: "assets/Spaghetti_alla_Carbonara.jpg" },
  { name: "Tagliatelle al Ragù", category: "dish", group: "Pasta", price: 17.0, desc: "Slow-cooked meat sauce with wide ribbons of pasta.", image: "assets/Tagliatelle_al_Ragu.jpg" },
  { name: "Penne all’Arrabbiata", category: "dish", group: "Pasta", price: 14.5, desc: "Tomato, garlic, chili, and parsley.", image: "assets/Penne_all_Arrabbiata.jpg" },
  { name: "Lasagna al Forno", category: "dish", group: "Pasta", price: 18.0, desc: "Layers of pasta, béchamel, ragù, and parmesan.", image: "assets/Lasagna_al_Forno.jpg" },
  { name: "Gnocchi al Pesto", category: "dish", group: "Pasta", price: 15.5, desc: "Potato gnocchi with basil pesto and pine nuts.", image: "assets/Gnocchi_al_Pesto.jpg" },

  { name: "Pizza Margherita", category: "dish", group: "Pizza", price: 13.5, desc: "Tomato, mozzarella, basil, olive oil.", image: "assets/Pizza_Margherita.jpg" },
  { name: "Pizza Diavola", category: "dish", group: "Pizza", price: 15.5, desc: "Spicy salami, tomato, mozzarella, chili oil.", image: "assets/Pizza_Diavola.jpg" },
  { name: "Quattro Formaggi", category: "dish", group: "Pizza", price: 16.0, desc: "A blend of four cheeses on a thin crust.", image: "assets/Quattro_Formaggi.jpg" },
  { name: "Funghi e Tartufo", category: "dish", group: "Pizza", price: 17.5, desc: "Mushrooms, truffle cream, mozzarella, thyme.", image: "assets/Funghi_e_Tartufo.jpg" },

  { name: "Saltimbocca alla Romana", category: "dish", group: "Secondi", price: 22.0, desc: "Veal, prosciutto, sage, white wine sauce.", image: "assets/Saltimbocca_alla_Romana.jpg" },
  { name: "Pollo alla Milanese", category: "dish", group: "Secondi", price: 20.0, desc: "Crisp chicken cutlet with lemon and herbs.", image: "assets/Pollo_alla_Milanese.jpg" },
  { name: "Branzino al Forno", category: "dish", group: "Secondi", price: 24.0, desc: "Baked sea bass with fennel and olives.", image: "assets/Branzino_al_Forno.jpg" },
  { name: "Ossobuco alla Milanese", category: "dish", group: "Secondi", price: 26.0, desc: "Braised veal shank with gremolata.", image: "assets/Ossobuco_alla_Milanese.jpg" },

  { name: "Insalata Mista", category: "dish", group: "Contorni", price: 7.0, desc: "Mixed greens, cucumber, tomato, vinaigrette.", image: "assets/Insalata_Mista.jpg" },
  { name: "Patate al Rosmarino", category: "dish", group: "Contorni", price: 6.5, desc: "Roasted potatoes with rosemary and sea salt.", image: "assets/Patate_al_Rosmarino.jpg" },

  { name: "Tiramisù", category: "dessert", group: "Dessert", price: 8.5, desc: "Coffee-soaked ladyfingers, mascarpone, cocoa.", image: "assets/Tiramisu.jpg" },
  { name: "Panna Cotta", category: "dessert", group: "Dessert", price: 8.0, desc: "Vanilla cream with berry sauce.", image: "assets/Panna_Cotta.jpg" },
  { name: "Cannoli Siciliani", category: "dessert", group: "Dessert", price: 8.75, desc: "Crisp shells filled with sweet ricotta cream.", image: "assets/Cannoli_Siciliani.jpg" },

  { name: "Espresso", category: "drink", group: "Drinks", price: 3.0, desc: "Single shot, rich and smooth.", image: "assets/Espresso.jpg" },
  { name: "Cappuccino", category: "drink", group: "Drinks", price: 4.5, desc: "Espresso with steamed milk and foam.", image: "assets/Cappuccino.jpg" },
  { name: "Limonata Siciliana", category: "drink", group: "Drinks", price: 4.0, desc: "Bright Sicilian lemon soda.", image: "assets/Limonata_Siciliana.jpg" },
  { name: "Acqua San Pellegrino", category: "drink", group: "Drinks", price: 3.5, desc: "Sparkling mineral water.", image: "assets/Acqua_San_Pellegrino.jpg" },
  { name: "Chianti Classico", category: "drink", group: "Drinks", price: 8.5, desc: "Red wine by the glass.", image: "assets/Chianti_Classico.jpg" },
  { name: "Prosecco", category: "drink", group: "Drinks", price: 8.0, desc: "Dry sparkling wine.", image: "assets/Prosecco.jpg" },
  { name: "Amaro del Nonno", category: "drink", group: "Drinks", price: 6.5, desc: "Herbal digestif served chilled.", image: "assets/Amaro_del_Nonno.jpg" }
];

const menuGrid = document.getElementById("menuGrid");
const searchInput = document.getElementById("searchInput");
const filterBar = document.getElementById("filterBar");

const orderList = document.getElementById("orderList");
const orderEmpty = document.getElementById("orderEmpty");
const orderTotal = document.getElementById("orderTotal");
const itemCount = document.getElementById("itemCount");

const orderNowButton = document.getElementById("orderNowButton");

const checkoutSection = document.getElementById("checkoutSection");
const successSection = document.getElementById("successSection");

const checkoutForm = document.getElementById("checkoutForm");
const backToMenuButton = document.getElementById("backToMenuButton");

const menuSection = document.getElementById("menuSection");

let activeFilter = "all";

const order = new Map();

function money(value) {
  return `€${value.toFixed(2)}`;
}

function renderMenu() {
  const query = searchInput.value.trim().toLowerCase();

  const filtered = menuItems.filter((item) => {
    const matchesFilter =
      activeFilter === "all" ||
      item.category === activeFilter;

    const searchText =
      `${item.name} ${item.desc} ${item.group}`.toLowerCase();

    const matchesSearch =
      searchText.includes(query);

    return matchesFilter && matchesSearch;
  });

  menuGrid.innerHTML = filtered
    .map((item) => {
      return `
        <div class="col-md-6 col-xl-4">
          <article class="card menu-card">
            <img
              src="${item.image}"
              alt="${item.name}"
              class="card-img-top"
              onerror="this.style.display='none'"
            >

            <div class="card-body p-3 p-xl-4">
              <span class="badge badge-category align-self-start mb-3">
                ${item.group}
              </span>

              <h3 class="h5 fw-bold mb-2">
                ${item.name}
              </h3>

              <p class="menu-desc small mb-3">
                ${item.desc}
              </p>

              <div class="d-flex justify-content-between align-items-center gap-2">
                <strong class="card-price fs-5">
                  ${money(item.price)}
                </strong>

                <button
                  type="button"
                  class="btn btn-primary btn-sm add-btn"
                  data-name="${item.name}"
                  data-price="${item.price}"
                >
                  Add
                </button>
              </div>
            </div>
          </article>
        </div>
      `;
    })
    .join("");

  document.querySelectorAll(".add-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const name = button.dataset.name;
      const price = Number(button.dataset.price);

      addToOrder(name, price);
    });
  });
}

function addToOrder(name, price) {
  const currentItem = order.get(name) || {
    qty: 0,
    price
  };

  currentItem.qty += 1;

  order.set(name, currentItem);

  renderOrder();
}

function removeFromOrder(name) {
  order.delete(name);

  renderOrder();
}

function renderOrder() {
  const entries = Array.from(order.entries());

  const total = entries.reduce((sum, [, item]) => {
    return sum + item.qty * item.price;
  }, 0);

  const totalItems = entries.reduce((sum, [, item]) => {
    return sum + item.qty;
  }, 0);

  itemCount.textContent =
    `${totalItems} item${totalItems === 1 ? "" : "s"}`;

  orderTotal.textContent = money(total);

  if (!entries.length) {
    orderEmpty.classList.remove("d-none");
    orderList.classList.add("d-none");
    orderList.innerHTML = "";
    return;
  }

  orderEmpty.classList.add("d-none");
  orderList.classList.remove("d-none");

  orderList.innerHTML = entries
    .map(([name, item]) => {
      return `
        <div class="order-item">
          <div>
            <strong>${name}</strong>

            <small>
              ${item.qty} × ${money(item.price)}
            </small>
          </div>

          <button
            class="order-remove"
            type="button"
            data-remove="${name}"
          >
            Remove
          </button>
        </div>
      `;
    })
    .join("");

  document.querySelectorAll("[data-remove]").forEach((button) => {
    button.addEventListener("click", () => {
      removeFromOrder(button.dataset.remove);
    });
  });
}

function setFilter(filter) {
  activeFilter = filter;

  filterBar.querySelectorAll("button").forEach((button) => {
    const selected =
      button.dataset.filter === filter;

    button.classList.toggle("active-filter", selected);
    button.classList.toggle("btn-primary", selected);
    button.classList.toggle("btn-outline-primary", !selected);
  });

  renderMenu();
}

function showSection(section) {
  checkoutSection.classList.add("d-none");
  successSection.classList.add("d-none");

  section.classList.remove("d-none");

  section.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}

searchInput.addEventListener("input", renderMenu);

filterBar.addEventListener("click", (event) => {
  const button =
    event.target.closest("button[data-filter]");

  if (!button) {
    return;
  }

  setFilter(button.dataset.filter);
});

orderNowButton.addEventListener("click", () => {
  if (!order.size) {
    alert("Please add at least one item to your order.");
    return;
  }

  showSection(checkoutSection);
});

backToMenuButton.addEventListener("click", () => {
  checkoutSection.classList.add("d-none");

  menuSection.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
});

checkoutForm.addEventListener("submit", (event) => {
  event.preventDefault();

  showSection(successSection);

  checkoutForm.reset();

  order.clear();

  renderOrder();
});

setFilter("all");
renderOrder();