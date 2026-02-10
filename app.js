let skip = 0;
const limit = 10;

const cargarProductos = async () => {
  const res = await fetch(
    `https://dummyjson.com/products?limit=${limit}&skip=${skip}`
  );
  const data = await res.json();
  renderizarTabla(data.products);
};
const renderizarTabla = (productos) => {
  const tbody = document.querySelector("#tablaProductos");
  tbody.innerHTML = "";

  productos.forEach(p => {
    tbody.innerHTML += `
      <tr id="fila-${p.id}">
        <td>${p.id}</td>
        <td><img src="${p.thumbnail}"></td>
        <td>${p.title}</td>
        <td>$${p.price}</td>
        <td>${p.category}</td>
        <td>
          <button onclick="eliminar(${p.id})">Eliminar</button>
        </td>
      </tr>
    `;
  });
};

const siguientePagina = () => {
  skip += limit;
  cargarProductos();
};

const anteriorPagina = () => {
  if (skip >= limit) {
    skip -= limit;
    cargarProductos();
  }
};

const buscarProductos = async () => {
  const texto = document.querySelector("#busqueda").value;

  const res = await fetch(
    `https://dummyjson.com/products/search?q=${texto}`
  );

  const data = await res.json();
  renderizarTabla(data.products);
};

const cargarCategorias = async () => {
  const res = await fetch("https://dummyjson.com/products/category-list");
  const categorias = await res.json();

  const select = document.querySelector("#categorias");

  categorias.forEach(cat => {
    select.innerHTML += `<option value="${cat}">${cat}</option>`;
  });
};

const filtrarCategoria = async (categoria) => {
  if (!categoria) {
    cargarProductos();
    return;
  }

  const res = await fetch(
    `https://dummyjson.com/products/category/${categoria}`
  );

  const data = await res.json();
  renderizarTabla(data.products);
};

const eliminar = async (id) => {
  if (!confirm("¿Eliminar producto?")) return;

  await fetch(`https://dummyjson.com/products/${id}`, {
    method: "DELETE"
  });

  document.getElementById(`fila-${id}`).remove();
};

cargarProductos();
cargarCategorias();
