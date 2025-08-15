const PRODUCTS = [
  {
    id: 1,
    name: "Bento Quad",
    description: "4 Compartment Stainless steel Bento with Fruits & Veg Snack",
    price: 1695,
    originalPrice: 1900,
    image: "colorful-bento-lunchbox.png",
    category: "bestseller",
  },
  {
    id: 2,
    name: "Bento Quad Orange",
    description: "4 Compartment Stainless steel Bento with Fruits & Veg Snack",
    price: 1695,
    originalPrice: 1900,
    image: "colorful-lunch-children.png",
    category: "bestseller",
  },
  {
    id: 3,
    name: "Bento Quad Purple",
    description: "4 Compartment Stainless steel Bento with Fruits & Veg Snack",
    price: 1695,
    originalPrice: 1900,
    image: "child-bento-lunch.png",
    category: "new",
  },
  {
    id: 4,
    name: "ThermoTOT",
    description: "Insulated Stainless Steel Sippy & Straw Tumbler",
    price: 1295,
    originalPrice: 1500,
    image: "happy-child-lunchbox.png",
    category: "limited",
  },
];

const REVIEWS = [
  {
    name: "Adorable & Cute",
    rating: 5,
    text: "My daughter loves it! The design is so cute and the compartments are perfect for her lunch.",
    image: "happy-child-lunchbox.png",
  },
  {
    name: "Perfect Size",
    rating: 5,
    text: "Just the right size for my 5-year-old. Easy to clean and very durable.",
    image: "child-eating-lunch.png",
  },
  {
    name: "No leak Bento",
    rating: 5,
    text: "Finally found a lunch box that doesn't leak! Great quality and my kids love the colors.",
    image: "child-bento-lunch.png",
  },
  {
    name: "Coolest Bento",
    rating: 5,
    text: "All the kids at school want one now! It's become quite popular.",
    image: "colorful-lunch-children.png",
  },
];

let CART = [];

function initVideoPlayer() {
  const video = document.getElementById("hero-video");
  const fallback = document.getElementById("hero-fallback");
  const playBtn = document.getElementById("play-btn");

  if (!video) return;

  console.log("[v0] Initializing video player...");

  // Video event listeners
  video.addEventListener("loadstart", () => {
    console.log("[v0] Video loading started");
  });

  video.addEventListener("canplay", () => {
    console.log("[v0] Video can play - showing video");
    video.style.display = "block";
    if (fallback) fallback.style.display = "none";
  });

  video.addEventListener("error", (e) => {
    console.log("[v0] Video error:", e);
    video.style.display = "none";
    if (fallback) {
      fallback.style.display = "block";
      console.log("[v0] Showing fallback image");
    }
  });

  // Play button functionality
  if (playBtn) {
    playBtn.addEventListener("click", () => {
      if (video.paused) {
        video.play();
        playBtn.style.opacity = "0";
      } else {
        video.pause();
        playBtn.style.opacity = "1";
      }
    });
  }

  // Auto-hide play button when video is playing
  video.addEventListener("play", () => {
    if (playBtn) playBtn.style.opacity = "0";
  });

  video.addEventListener("pause", () => {
    if (playBtn) playBtn.style.opacity = "1";
  });

  // Force load
  video.load();
}

function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  }, observerOptions);

  document.querySelectorAll(".fade-in").forEach((el) => {
    observer.observe(el);
  });
}

function renderProductsGrid(containerId, filter = "all") {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML =
    '<div style="text-align: center; padding: 40px; color: var(--gray-500);">Loading amazing products...</div>';

  setTimeout(() => {
    container.innerHTML = "";
    const filtered = PRODUCTS.filter((p) =>
      filter === "all" ? true : p.category === filter
    );

    filtered.forEach((product, index) => {
      const card = document.createElement("div");
      card.className = "card fade-in";
      card.style.animationDelay = `${index * 0.1}s`;

      card.innerHTML = `
        <img src="${product.image}" alt="${
        product.name
      }" loading="lazy" onerror="this.src='joyful-child-lunchbox.png'; console.log('[v0] Image fallback for ${
        product.name
      }')"/>
        <div class="card-body">
          <h3>${product.name}</h3>
          <p>${product.description}</p>
          <div class="price-row">
            <div style="font-weight: 800; color: var(--primary); font-size: 1.25rem;">₹${
              product.price
            }</div>
            <div style="text-decoration: line-through; color: var(--gray-400);">₹${
              product.originalPrice
            }</div>
            <div style="background: #ef4444; color: white; padding: 4px 8px; border-radius: 8px; font-weight: 700; font-size: 0.75rem;">
              SAVE ₹${product.originalPrice - product.price}
            </div>
          </div>
          <div style="margin-top: 1rem; display: flex; gap: 0.5rem;">
            <button class="btn-primary add-btn" data-id="${
              product.id
            }" style="flex: 1;">Add to Cart</button>
            <button class="btn-primary" onclick="showProductDetail(${
              product.id
            })" style="background: var(--gray-800); flex: 1;">View</button>
          </div>
        </div>
      `;

      container.appendChild(card);
    });

    // Add event listeners to add buttons
    container.querySelectorAll(".add-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const id = Number(btn.getAttribute("data-id"));
        addToCart(id);

        // Visual feedback
        btn.textContent = "Added! ✨";
        btn.style.background = "var(--accent)";
        setTimeout(() => {
          btn.textContent = "Add to Cart";
          btn.style.background = "";
        }, 1500);
      });
    });

    // Initialize scroll animations
    setTimeout(initScrollAnimations, 100);
  }, 300);
}

function renderReviews() {
  const container = document.getElementById("reviews-grid");
  if (!container) return;

  container.innerHTML = "";

  REVIEWS.forEach((review, index) => {
    const card = document.createElement("div");
    card.className = "card fade-in";
    card.style.animationDelay = `${index * 0.15}s`;
    card.style.background = "rgba(255, 255, 255, 0.1)";
    card.style.backdropFilter = "blur(10px)";
    card.style.border = "1px solid rgba(255, 255, 255, 0.2)";

    card.innerHTML = `
      <div style="padding: 1.5rem;">
        <div style="display: flex; gap: 10px; align-items: center; margin-bottom: 1rem;">
          <div style="display: flex; gap: 3px;">
            ${Array(review.rating)
              .fill(0)
              .map(() => "⭐")
              .join("")}
          </div>
          <div style="font-weight: 700; color: white;">${review.name}</div>
        </div>
        <p style="color: rgba(255, 255, 255, 0.9); line-height: 1.6; margin-bottom: 1rem;">${
          review.text
        }</p>
        <img src="${review.image}" alt="${review.name}" 
             style="width: 100%; height: 150px; object-fit: cover; border-radius: 12px;" 
             onerror="this.src='joyful-child-lunchbox.png'; console.log('[v0] Review image fallback for ${
               review.name
             }')"/>
      </div>
    `;

    container.appendChild(card);
  });
}

function loadCart() {
  try {
    const saved = localStorage.getItem("basil_cart");
    CART = saved ? JSON.parse(saved) : [];
    console.log("[v0] Cart loaded:", CART.length, "items");
  } catch (e) {
    console.log("[v0] Cart load error:", e);
    CART = [];
  }
}

function saveCart() {
  try {
    localStorage.setItem("basil_cart", JSON.stringify(CART));
    console.log("[v0] Cart saved:", CART.length, "items");
  } catch (e) {
    console.log("[v0] Cart save error:", e);
  }
}

function addToCart(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  CART.push(product);
  saveCart();
  renderCartUI();
  showToast(`${product.name} added to cart! 🎉`);

  // Animate cart button
  document.querySelectorAll(".cart-btn").forEach((btn) => {
    btn.style.transform = "scale(1.1)";
    setTimeout(() => {
      btn.style.transform = "scale(1)";
    }, 200);
  });
}

function removeCartItem(index) {
  const item = CART[index];
  CART.splice(index, 1);
  saveCart();
  renderCartUI();
  showToast(`${item.name} removed from cart`);
}

function renderCartUI() {
  // Update cart counts
  document.querySelectorAll('[id*="cart-count"]').forEach((el) => {
    el.textContent = CART.length;
  });

  // Update cart items
  const cartContainer = document.getElementById("cart-items");
  if (!cartContainer) return;

  cartContainer.innerHTML = "";

  if (CART.length === 0) {
    cartContainer.innerHTML = `
      <div style="text-align: center; padding: 3rem 1rem; color: var(--gray-500);">
        <div style="font-size: 3rem; margin-bottom: 1rem;">🛒</div>
        <p>Your cart is empty</p>
        <p style="font-size: 0.9rem; margin-top: 0.5rem;">Add some amazing lunch boxes!</p>
      </div>
    `;
    return;
  }

  CART.forEach((item, index) => {
    const cartItem = document.createElement("div");
    cartItem.className = "cart-item";
    cartItem.style.animation = "fadeIn 0.3s ease forwards";

    cartItem.innerHTML = `
      <img src="${item.image}" alt="${item.name}" onerror="this.src='joyful-child-lunchbox.png'"/>
      <div style="flex: 1;">
        <div style="font-weight: 700; color: var(--gray-800);">${item.name}</div>
        <div style="color: var(--primary); font-weight: 600; font-size: 1.1rem;">₹${item.price}</div>
      </div>
      <button class="remove-btn" data-index="${index}" 
              style="background: #ef4444; color: white; border: none; padding: 0.5rem 1rem; border-radius: 8px; cursor: pointer; font-size: 0.8rem; font-weight: 600;">
        Remove
      </button>
    `;

    cartContainer.appendChild(cartItem);
  });

  // Add remove button listeners
  cartContainer.querySelectorAll(".remove-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const index = Number(btn.getAttribute("data-index"));
      removeCartItem(index);
    });
  });

  // Update total
  const total = CART.reduce((sum, item) => sum + item.price, 0);
  const totalEl = document.getElementById("cart-total");
  if (totalEl) totalEl.textContent = total;
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.textContent = message;
  toast.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    background: linear-gradient(135deg, var(--primary), var(--accent));
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 25px;
    font-weight: 600;
    box-shadow: 0 10px 30px rgba(22, 163, 74, 0.3);
    z-index: 2000;
    transform: translateX(100%);
    transition: transform 0.3s ease;
  `;

  document.body.appendChild(toast);

  // Animate in
  setTimeout(() => {
    toast.style.transform = "translateX(0)";
  }, 100);

  // Animate out and remove
  setTimeout(() => {
    toast.style.transform = "translateX(100%)";
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function showProductDetail(id) {
  const product = PRODUCTS.find((p) => p.id === id);
  if (!product) return;

  const modal = document.createElement("div");
  modal.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.8);
    backdrop-filter: blur(8px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 2000;
    animation: fadeIn 0.3s ease;
  `;

  modal.innerHTML = `
    <div style="background: white; border-radius: 25px; padding: 2rem; max-width: 600px; width: 90%; position: relative; box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);">
      <button onclick="this.closest('.modal').remove()" 
              style="position: absolute; top: 20px; right: 25px; background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--gray-500);">✕</button>
      <img src="${product.image}" alt="${product.name}" 
           style="width: 100%; height: 300px; object-fit: cover; border-radius: 20px; margin-bottom: 1.5rem;" 
           onerror="this.src='joyful-child-lunchbox.png'">
      <h2 style="color: var(--primary); margin-bottom: 1rem; font-size: 1.75rem;">${
        product.name
      }</h2>
      <p style="color: var(--gray-600); margin-bottom: 1.5rem; line-height: 1.6;">${
        product.description
      }</p>
      <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 2rem;">
        <span style="font-size: 2rem; font-weight: 800; color: var(--primary);">₹${
          product.price
        }</span>
        <span style="text-decoration: line-through; color: var(--gray-400); font-size: 1.25rem;">₹${
          product.originalPrice
        }</span>
        <span style="background: #ef4444; color: white; padding: 0.5rem 1rem; border-radius: 12px; font-weight: 700; font-size: 0.9rem;">
          SAVE ₹${product.originalPrice - product.price}
        </span>
      </div>
      <button onclick="addToCart(${
        product.id
      }); this.closest('.modal').remove();" 
              class="btn-primary" style="width: 100%; padding: 1rem; font-size: 1.1rem;">
        Add to Cart
      </button>
    </div>
  `;

  modal.className = "modal";
  document.body.appendChild(modal);

  // Close on backdrop click
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.remove();
  });
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Get form data
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    console.log("[v0] Contact form submitted:", data);

    // Show success message
    showToast("Message sent successfully! We'll get back to you soon. 📧");

    // Reset form
    form.reset();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  console.log("[v0] Initializing Basil website...");

  // Load cart
  loadCart();
  renderCartUI();

  // Initialize video player
  initVideoPlayer();

  // Initialize contact form
  initContactForm();

  // Render content
  renderProductsGrid("products-grid", "all");
  renderReviews();

  // Initialize animations
  setTimeout(() => {
    initScrollAnimations();
  }, 500);

  // Filter buttons
  document.querySelectorAll("[data-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      renderProductsGrid("products-grid", filter);

      // Update active state
      document.querySelectorAll("[data-filter]").forEach((b) => {
        b.style.background = "";
      });
      btn.style.background = "var(--accent)";
    });
  });

  // Cart toggle
  document.querySelectorAll('[id*="cart-toggle"]').forEach((btn) => {
    btn.addEventListener("click", () => {
      const backdrop = document.getElementById("cart-backdrop");
      const cart = document.getElementById("cart");
      if (backdrop && cart) {
        backdrop.classList.add("open");
        cart.classList.add("open");
      }
    });
  });

  // Cart close
  document.querySelectorAll('[id*="cart-close"]').forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll(".cart-backdrop")
        .forEach((b) => b.classList.remove("open"));
      document
        .querySelectorAll(".cart")
        .forEach((c) => c.classList.remove("open"));
    });
  });

  // Close cart on backdrop click
  document.getElementById("cart-backdrop")?.addEventListener("click", () => {
    document
      .querySelectorAll(".cart-backdrop")
      .forEach((b) => b.classList.remove("open"));
    document
      .querySelectorAll(".cart")
      .forEach((c) => c.classList.remove("open"));
  });

  console.log("[v0] Website initialized successfully!");
});
