document.addEventListener("DOMContentLoaded", function () {
  // Page loader
  const loader = document.createElement("div");
  loader.className = "page-loader";
  loader.innerHTML = '<div class="loader-spinner"></div>';
  document.body.appendChild(loader);
  window.addEventListener("load", () => {
    setTimeout(() => {
      loader.style.opacity = "0";
      setTimeout(() => loader.remove(), 300);
    }, 300);
  });

  // Auto-dismiss toasts
  document.querySelectorAll(".toast").forEach((t) => {
    setTimeout(() => {
      t.style.transition = "opacity 0.4s";
      t.style.opacity = "0";
      setTimeout(() => t.remove(), 400);
    }, 5000);
  });

  // Search suggestions
  const searchInput = document.getElementById("searchInput");
  const suggestionsBox = document.getElementById("searchSuggestions");
  if (searchInput && suggestionsBox) {
    let timer;
    searchInput.addEventListener("input", function () {
      clearTimeout(timer);
      const q = this.value.trim();
      if (q.length < 2) {
        suggestionsBox.classList.remove("show");
        return;
      }
      timer = setTimeout(() => {
        fetch(`/search-suggestions?q=${encodeURIComponent(q)}`)
          .then((r) => r.json())
          .then((data) => {
            if (!data.length) {
              suggestionsBox.classList.remove("show");
              return;
            }
            suggestionsBox.innerHTML = data
              .map(
                (p) =>
                  `<a href="${p.url}"><img src="${p.image}" alt=""><div><div class="fw-semibold small">${p.name}</div><small class="text-muted">Rs. ${Math.round(p.price)}</small></div></a>`
              )
              .join("");
            suggestionsBox.classList.add("show");
          })
          .catch(() => suggestionsBox.classList.remove("show"));
      }, 250);
    });
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".search-form")) suggestionsBox.classList.remove("show");
    });
  }

  // Toggle password
  const toggleBtn = document.getElementById("togglePassword");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      const field = document.getElementById("passwordField");
      if (field) {
        if (field.type === "password") {
          field.type = "text";
          this.innerHTML = '<i class="bi bi-eye-slash"></i>';
        } else {
          field.type = "password";
          this.innerHTML = '<i class="bi bi-eye"></i>';
        }
      }
    });
  }

  // Cart count
  fetch("/cart/count")
    .then((r) => r.json())
    .then((data) => {
      const el = document.getElementById("cartCount");
      if (el) el.textContent = data.count;
    })
    .catch(() => {});

  // Quantity selector on product page
  const qtyInput = document.getElementById("qtyInput");
  if (qtyInput) {
    window.adjustQty = function (delta) {
      const max = parseInt(qtyInput.max) || 99;
      let v = parseInt(qtyInput.value) + delta;
      if (v < 1) v = 1;
      if (v > max) v = max;
      qtyInput.value = v;
    };
  }
});

function subscribeNewsletter(e) {
  e.preventDefault();
  const input = e.target.querySelector('input[type="email"]');
  if (input && input.value) {
    alert("Thanks for subscribing! We'll send updates to " + input.value);
    input.value = "";
  }
  return false;
}
