
const products = [
  {
    id: 1,
    name: "Shampooing pour chat",
    price: 30.90,
    image: "image/pro8.jpeg",
    category: "Toilettage",
    description: "Un shampooing pour prendre soin du pelage de votre chat."
  },
  {
    id: 2,
    name: "Kit de soins Allpaws",
    price: 140.99,
    image: "image/pro7.jpeg",
    category: "Soins",
    description: "Un kit pratique pour prendre soin de votre compagnon."
  },
  {
    id: 3,
    name: "Shampooing naturel",
    price: 50.54,
    image: "image/pro4.jpeg",
    category: "Toilettage",
    description: "Un soin pour nettoyer délicatement le pelage."
  },
  {
    id: 4,
    name: "Shampooing Beaphar",
    price: 33.45,
    image: "image/pro9.jpeg",
    category: "Toilettage",
    description: "Un produit de toilettage pour votre chat."
  },
  {
    id: 5,
    name: "Kit de brosses électrique",
    price: 12.88,
    image: "image/pro6.jpeg",
    category: "Toilettage",
    description: "Un accessoire pour faciliter le brossage."
  },
  {
    id: 6,
    name: "Set de toilettage",
    price: 20.34,
    image: "image/pro5.jpeg",
    category: "Toilettage",
    description: "Les accessoires essentiels pour le pelage."
  },
  {
    id: 7,
    name: "Produit de nettoyage",
    price: 20,
    image: "image/PRO2.jpeg",
    category: "Soins",
    description: "Un produit utile pour garder l'environnement propre."
  },
  {
    id: 8,
    name: "Casque protecteur pour chat",
    price: 23.88,
    image: "image/pro3.jpeg",
    category: "Accessoires",
    description: "Un accessoire de protection pour certains moments de soin."
  },
  {
    id: 9,
    name: "Shampooing & soin premium",
    price: 89.99,
    image: "image/pro4.jpeg",
    category: "Toilettage",
    description: "Une formule de soin pour le pelage."
  },
  {
    id: 10,
    name: "Lingettes de soin Care",
    price: 100,
    image: "image/OIP.jpeg",
    category: "Soins",
    description: "Des lingettes pratiques pour la routine d'hygiène."
  },
  {
    id: 11,
    name: "Nourriture Whiskas",
    price: 80.23,
    image: "image/OIP (1).jpeg",
    category: "Nourriture",
    description: "Une proposition d'alimentation pour votre chat."
  },
  {
    id: 12,
    name: "Costume noir pour chat",
    price: 70.12,
    image: "image/clo.jpg",
    category: "Accessoires",
    description: "Un vêtement pour votre compagnon."
  },
  {
    id: 13,
    name: "Berceau pour chat",
    price: 30.90,
    image: "image/coach3.jpeg",
    category: "Repos",
    description: "Un espace confortable pour les siestes."
  },
  {
    id: 14,
    name: "Coussin douillet gris et blanc",
    price: 140.99,
    image: "image/coach2.jpeg",
    category: "Repos",
    description: "Un coussin confortable pour votre chat."
  },
  {
    id: 15,
    name: "Coussin douillet bleu",
    price: 50.54,
    image: "image/coach1.jpg",
    category: "Repos",
    description: "Un coussin moelleux pour son coin repos."
  },
  {
    id: 16,
    name: "Coussin grenouille",
    price: 23.88,
    image: "image/coach4.jpeg",
    category: "Repos",
    description: "Un coussin original pour votre chat."
  },
  {
    id: 17,
    name: "Berceau confort",
    price: 30.90,
    image: "image/cos1.jpeg",
    category: "Repos",
    description: "Un couchage confortable pour votre chat."
  },
  {
    id: 18,
    name: "Berceau doux",
    price: 40.90,
    image: "image/COS2.jpeg",
    category: "Repos",
    description: "Un espace de repos douillet."
  },
  {
    id: 19,
    name: "Couchage premium",
    price: 100.90,
    image: "image/COS3.jpeg",
    category: "Repos",
    description: "Un couchage pour le confort quotidien."
  },
  {
    id: 20,
    name: "Couchage grand confort",
    price: 300.90,
    image: "image/cos5.jpeg",
    category: "Repos",
    description: "Une solution de couchage pour votre compagnon."
  }
];

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");

const cart = [];

let activeFilter = "Tous";
let selectedProduct = null;

// FORMAT PRIX

function money(price) {
  return price.toFixed(2).replace(".", ",") + " DH";
}

// NOTIFICATION

function showToast(message) {
  const toast = document.getElementById("toast");

  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2300);
}

// IMAGE DE SECOURS

function imagePath(path) {
  return `${path}" onerror="this.onerror=null;this.src='image/catot.jpg`;
}

// AFFICHER LES PRODUITS

function renderProducts() {
  const query = searchInput.value.toLowerCase().trim();

  const filteredProducts = products.filter(product => {
    const categoryMatch =
      activeFilter === "Tous" ||
      product.category === activeFilter;

    const searchMatch =
      product.name.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query);

    return categoryMatch && searchMatch;
  });

  productGrid.innerHTML = filteredProducts.map(product => `
    <article class="product-card">

      <div class="product-image">
        <img src="${imagePath(product.image)}"
             alt="${product.name}">
      </div>

      <div class="product-body">

        <span class="product-category">
          ${product.category}
        </span>

        <h3>${product.name}</h3>

        <p class="product-price">
          ${money(product.price)}
        </p>

        <div class="product-actions">

          <button class="details-btn"
                  data-details="${product.id}">
            Voir détails
          </button>

          <button class="add-btn"
                  data-add="${product.id}">
            Ajouter +
          </button>

        </div>
      </div>
    </article>
  `).join("");

  document.getElementById("emptyState").hidden =
    filteredProducts.length > 0;
}

// FILTRES

function setFilter(category) {
  activeFilter = category;

  document.querySelectorAll(".filter-btn").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.filter === category
    );
  });

  renderProducts();
}

// CATÉGORIES

document.querySelectorAll("[data-category-link]").forEach(link => {
  link.addEventListener("click", () => {
    setFilter(link.dataset.categoryLink);

    document.getElementById("produits").scrollIntoView({
      behavior: "smooth"
    });
  });
});

// FILTRER AVEC LES BOUTONS

document.getElementById("filterRow").addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");

  if (button) {
    setFilter(button.dataset.filter);
  }
});

// RECHERCHE

searchInput.addEventListener("input", renderProducts);

document.getElementById("searchForm").addEventListener("submit", event => {
  event.preventDefault();

  document.getElementById("produits").scrollIntoView({
    behavior: "smooth"
  });

  renderProducts();
});

// DÉTAILS PRODUIT

function openDetails(id) {
  selectedProduct = products.find(
    product => product.id === Number(id)
  );

  if (!selectedProduct) return;

  const image = document.getElementById("detailImage");

  image.src = selectedProduct.image;
  image.onerror = function() {
    this.onerror = null;
    this.src = "image/catot.jpg";
  };

  document.getElementById("detailName").textContent =
    selectedProduct.name;

  document.getElementById("detailCategory").textContent =
    selectedProduct.category;

  document.getElementById("detailPrice").textContent =
    money(selectedProduct.price);

  document.getElementById("detailDescription").textContent =
    selectedProduct.description;

  document.getElementById("detailModal").classList.add("open");
}

// AJOUTER AU PANIER

function addToCart(id) {
  const product = products.find(
    item => item.id === Number(id)
  );

  if (!product) return;

  const existing = cart.find(
    item => item.id === product.id
  );

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      ...product,
      quantity: 1
    });
  }

  renderCart();
  showToast("Produit ajouté au panier ♡");
}

// AFFICHER LE PANIER

function renderCart() {
  const cartItems = document.getElementById("cartItems");

  const count = cart.reduce(
    (total, item) => total + item.quantity, 0
  );

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  document.getElementById("cartCount").textContent = count;

  document.getElementById("cartTotal").textContent =
    money(total);

  if (cart.length === 0) {
    cartItems.innerHTML =
      '<p class="cart-empty">Votre panier est vide ♡</p>';
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-line">

      <img src="${imagePath(item.image)}"
           alt="${item.name}">

      <div>
        <b>${item.name}</b>
        <small>${money(item.price)}</small>

        <div class="qty-controls">
          <button data-qty="-1" data-id="${item.id}">−</button>

          <span>${item.quantity}</span>

          <button data-qty="1" data-id="${item.id}">+</button>
        </div>
      </div>

      <button class="remove-item" data-remove="${item.id}">
        Supprimer
      </button>

    </div>
  `).join("");
}

// OUVRIR / FERMER PANIER

function openCart() {
  document.getElementById("cartDrawer").classList.add("open");
  document.getElementById("cartBackdrop").classList.add("open");
}

function closeCart() {
  document.getElementById("cartDrawer").classList.remove("open");
  document.getElementById("cartBackdrop").classList.remove("open");
}

document.getElementById("cartOpenBtn")
  .addEventListener("click", openCart);

document.getElementById("cartCloseBtn")
  .addEventListener("click", closeCart);

document.getElementById("cartBackdrop")
  .addEventListener("click", closeCart);

// CLICS SUR LES PRODUITS

productGrid.addEventListener("click", event => {
  const detailsButton = event.target.closest("[data-details]");
  const addButton = event.target.closest("[data-add]");

  if (detailsButton) {
    openDetails(detailsButton.dataset.details);
  }

  if (addButton) {
    addToCart(addButton.dataset.add);
  }
});

// AJOUTER DEPUIS LES DÉTAILS

document.getElementById("detailAddBtn").addEventListener("click", () => {
  if (selectedProduct) {
    addToCart(selectedProduct.id);
  }

  document.getElementById("detailModal").classList.remove("open");
});

// FERMER LES FENÊTRES

document.querySelectorAll("[data-close]").forEach(button => {
  button.addEventListener("click", () => {
    document.getElementById(button.dataset.close)
      .classList.remove("open");
  });
});

document.getElementById("detailModal").addEventListener("click", event => {
  if (event.target.id === "detailModal") {
    event.currentTarget.classList.remove("open");
  }
});

// MODIFIER QUANTITÉ

document.getElementById("cartItems").addEventListener("click", event => {
  const qtyButton = event.target.closest("[data-qty]");
  const removeButton = event.target.closest("[data-remove]");

  if (qtyButton) {
    const item = cart.find(
      product => product.id === Number(qtyButton.dataset.id)
    );

    if (item) {
      item.quantity += Number(qtyButton.dataset.qty);

      if (item.quantity <= 0) {
        cart.splice(cart.indexOf(item), 1);
      }
    }

    renderCart();
  }

  if (removeButton) {
    const index = cart.findIndex(
      product => product.id === Number(removeButton.dataset.remove)
    );

    if (index !== -1) {
      cart.splice(index, 1);
    }

    renderCart();
  }
});

// NEWSLETTER

document.getElementById("newsletterForm").addEventListener("submit", event => {
  event.preventDefault();

  showToast("Merci pour votre inscription ♡");

  event.target.reset();
});

// CONNEXION

document.getElementById("accountBtn").addEventListener("click", () => {
  showToast("Espace client bientôt disponible.");
});

// MENU MOBILE

document.getElementById("mobileMenuBtn").addEventListener("click", () => {
  document.getElementById("mainMenu").classList.toggle("open");
});

// FERMER MENU APRÈS CLIC

document.querySelectorAll(".navbar a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("mainMenu").classList.remove("open");
  });
});

// COMMANDE

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Votre panier est vide.");
  } else {
    showToast("Le paiement en ligne n'est pas encore activé.");
  }
});

// INITIALISATION

renderProducts();
renderCart();
