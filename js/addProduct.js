function addProduct() {
  const sellerEmail = localStorage.getItem("userEmail");

  if (!sellerEmail) {
    alert("Please login first");
    return;
  }

  const image = document.getElementById("image").files[0];

  if (!image) {
    alert("Please select an image");
    return;
  }
const description = document.getElementById("description").value;

  const formData = new FormData();
  formData.append("name", document.getElementById("name").value);
  formData.append("category", document.getElementById("category").value);
  formData.append("fee", document.getElementById("fee").value);
  formData.append("date", document.getElementById("date").value);
  formData.append("sellerEmail", sellerEmail);
  formData.append("image", image);
  formData.append("description", description);

  fetch("http://localhost:5000/add-product", {
    method: "POST",
    body: formData
  })
    .then(res => res.text())
    .then(msg => {
      alert(msg);
      window.location.href = "products.html";
    })
    .catch(err => {
      console.log(err);
      alert("Error");
    });
}
