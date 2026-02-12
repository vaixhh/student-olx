async function loadMyListings() {
  const userEmail = localStorage.getItem("userEmail");

  if (!userEmail) {
    alert("Please login again");
    window.location.href = "login.html";
    return;
  }

  const res = await fetch("http://localhost:5000/products");
  const products = await res.json();

  const container = document.getElementById("myProducts");
  container.innerHTML = "";

  const myProducts = products.filter(
    p => p.sellerEmail === userEmail
  );

  if (myProducts.length === 0) {
    container.innerHTML = `
      <p style="text-align:center;color:#6b7280;">
        You have not added any products yet.
      </p>
    `;
    return;
  }

  myProducts.forEach(p => {
    container.innerHTML += `
      <div class="card">
        <img 
          src="http://localhost:5000/uploads/${p.imageUrl}"
          alt="product image"
        >

        <h3>${p.name}</h3>
        <span class="badge">${p.category}</span>
        <p class="price">₹${p.fee}</p>

        <div style="margin:12px 0;display:flex;gap:8px;flex-wrap:wrap;">
          <button onclick="editProduct('${p._id}')">
            Update
          </button>
          <button onclick="deleteProduct('${p._id}')">
            Delete
          </button>
        </div>
      </div>
    `;
  });
}

async function deleteProduct(id) {
  const confirmDelete = confirm("Are you sure you want to delete this product?");
  if (!confirmDelete) return;

  await fetch(`http://localhost:5000/products/${id}`, {
    method: "DELETE"
  });

  loadMyListings();
}

async function editProduct(id) {
  const name = prompt("Enter new name:");
  if (!name) return;

  const category = prompt("Enter new category:");
  if (!category) return;

  const fee = prompt("Enter new price:");
  if (!fee) return;

  const date = prompt("Enter new date (YYYY-MM-DD):");
  if (!date) return;

  const description = prompt("Enter new description:");
  if (!description) return;

  await fetch(`http://localhost:5000/products/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, category, fee, date, description })
  });

  loadMyListings();
}

loadMyListings();
