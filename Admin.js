const CLOUD_NAME = "dc2d30leg";
const UPLOAD_PRESET = "YOUR_UNSIGNED_PRESET";

let products = JSON.parse(localStorage.getItem("products")) || [];
let uploadedImageURL = "";

const table = document.getElementById("productTable");

// IMAGE UPLOAD
document.getElementById("imageUpload").addEventListener("change", async (e) => {
  const file = e.target.files[0];
  const formData = new FormData();

  formData.append("file", file);
  formData.append("upload_preset", UPLOAD_PRESET);

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
    { method: "POST", body: formData }
  );

  const data = await res.json();
  uploadedImageURL = data.secure_url;
  document.getElementById("preview").src = uploadedImageURL;
});

// SAVE / UPDATE PRODUCT
function saveProduct() {
  const name = document.getElementById("name").value;
  const price = document.getElementById("price").value;
  const category = document.getElementById("category").value;
  const editIndex = document.getElementById("editIndex").value;

  if (!name || !price || !category || !uploadedImageURL) {
    alert("All fields are required");
    return;
  }

  const product = { name, price, category, image: uploadedImageURL };

  if (editIndex === "") {
    products.push(product);
  } else {
    products[editIndex] = product;
  }

  localStorage.setItem("products", JSON.stringify(products));
  resetForm();
  renderProducts();
}

// RENDER TABLE
function renderProducts() {
  table.innerHTML = "";
  products.forEach((p, i) => {
    table.innerHTML += `
      <tr>
        <td><img src="${p.image}" width="50"></td>
        <td>${p.name}</td>
        <td>R${p.price}</td>
        <td>${p.category}</td>
        <td>
          <button onclick="editProduct(${i})">Edit</button>
          <button onclick="deleteProduct(${i})">Delete</button>
        </td>
      </tr>
    `;
  });
}

// EDIT
function editProduct(index) {
  const p = products[index];
  document.getElementById("name").value = p.name;
  document.getElementById("price").value = p.price;
  document.getElementById("category").value = p.category;
  document.getElementById("preview").src = p.image;
  uploadedImageURL = p.image;
  document.getElementById("editIndex").value = index;
}

// DELETE
function deleteProduct(index) {
  if (confirm("Delete this product?")) {
    products.splice(index, 1);
    localStorage.setItem("products", JSON.stringify(products));
    renderProducts();
  }
}

// RESET FORM
function resetForm() {
  document.getElementById("name").value = "";
  document.getElementById("price").value = "";
  document.getElementById("category").value = "";
  document.getElementById("preview").src = "";
  document.getElementById("editIndex").value = "";
  uploadedImageURL = "";
}

renderProducts();
