async function loadWishlist() {
  const userEmail = localStorage.getItem("userEmail");

  if (!userEmail) {
    alert("Please login again");
    window.location.href = "login.html";
    return;
  }

  const res = await fetch(`http://localhost:5000/wishlist?userEmail=${userEmail}`);
  const items = await res.json();

  const container = document.getElementById("wishlist");
  container.innerHTML = "";

  if (!items || items.length === 0) {
    container.innerHTML = `
      <p style="text-align:center;color:#6b7280;">
        Your wishlist is empty.
      </p>
    `;
    return;
  }

  items.forEach(w => {
    const product = w.productId || {};
    container.innerHTML += `
      <div class="card">
        <img
          src="http://localhost:5000/uploads/${product.imageUrl || ""}"
          alt="product image"
          onerror="this.src='https://via.placeholder.com/300x180?text=No+Image'"
        >

        <h3>${product.name || "Product"}</h3>
        <span class="badge">${product.category || "Category"}</span>
        <p class="price">₹${product.fee || ""}</p>

        <p style="font-size:13px;color:#6b7280;">
          Seller: ${product.sellerEmail || "N/A"}
        </p>

        <div style="display:flex;gap:8px;margin-top:12px;">
          <a
            href="mailto:${product.sellerEmail || ""}"
            class="btn-outline"
            style="display:inline-block;"
          >
            Contact Seller
          </a>
          <button class="btn" onclick="removeFromWishlist('${w._id}')">
            Remove
          </button>
        </div>
      </div>
    `;
  });
}

async function removeFromWishlist(id) {
  await fetch(`http://localhost:5000/wishlist/${id}`, {
    method: "DELETE"
  });
  loadWishlist();
}

loadWishlist();
