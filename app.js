let skip = 0;
const limit = 10;

let ordenActual = null;

const cargarProductos = async () => {
  let url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;

  if (ordenActual) {
    url += `&sortBy=${ordenActual.campo}&order=${ordenActual.tipo}`;
  }

  const res = await fetch(url);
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
          <button onclick="editar(${p.id})">Editar</button>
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
  const res = await fetch(`https://dummyjson.com/products/search?q=${texto}`);
  const data = await res.json();
  renderizarTabla(data.products);
};

const cargarCategorias = async () => {
  const res = await fetch("https://dummyjson.com/products/category-list");
  const categorias = await res.json();

  const select = document.querySelector("#categorias");
  select.innerHTML = `<option value="">Todas</option>`;

  categorias.forEach(cat => {
    select.innerHTML += `<option value="${cat}">${cat}</option>`;
  });

  select.addEventListener("change", async () => {
    if (!select.value) return cargarProductos();

    const res = await fetch(
      `https://dummyjson.com/products/category/${select.value}`
    );
    const data = await res.json();
    renderizarTabla(data.products);
  });
};

const aplicarOrden = () => {
  const valor = document.querySelector("#orden").value;
  if (!valor) return;

  const [campo, tipo] = valor.split("-");
  ordenActual = { campo, tipo };
  cargarProductos();
};

const editar = async (id) => {
  const nuevoTitulo = prompt("Nuevo título:");
  const nuevoPrecio = prompt("Nuevo precio:");

  await fetch(`https://dummyjson.com/products/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: nuevoTitulo,
      price: Number(nuevoPrecio)
    })
  });

  alert("Producto actualizado");
  cargarProductos();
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
