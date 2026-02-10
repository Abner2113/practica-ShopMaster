const crearProducto = async () => {
  const title = document.querySelector("#title").value;
  const price = document.querySelector("#price").value;

  const res = await fetch("https://dummyjson.com/products/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title,
      price: Number(price)
    })
  });

  const data = await res.json();

  alert("Producto creado con ID: " + data.id);
  location.href = "index.html";
};