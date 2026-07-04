const API_BASE = ""; // mismo origen, el frontend es servido por el propio Express

function renderTabla(contenedor, datos) {
  if (Array.isArray(datos) && datos.length === 0) {
    contenedor.innerHTML = "<p>Sin resultados.</p>";
    return;
  }

  const filas = Array.isArray(datos) ? datos : [datos];
  const columnas = Object.keys(filas[0]).filter((c) => typeof filas[0][c] !== "object");

  let html = "<table><thead><tr>";
  columnas.forEach((c) => (html += `<th>${c}</th>`));
  html += "</tr></thead><tbody>";

  filas.forEach((fila) => {
    html += "<tr>";
    columnas.forEach((c) => (html += `<td>${fila[c] ?? "-"}</td>`));
    html += "</tr>";
  });

  html += "</tbody></table>";
  contenedor.innerHTML = html;
}

function renderError(contenedor, mensaje) {
  contenedor.innerHTML = `<p class="error">${mensaje}</p>`;
}

async function pedir(url, contenedor, onOk) {
  contenedor.innerHTML = "Cargando...";
  try {
    const res = await fetch(url);
    const data = await res.json();
    if (!res.ok) {
      renderError(contenedor, data.error || `Error ${res.status}`);
      return;
    }
    onOk(data);
  } catch (err) {
    renderError(contenedor, "No se pudo conectar con el servidor.");
  }
}

document.getElementById("btn-conductores").addEventListener("click", () => {
  const contenedor = document.getElementById("resultado-conductores");
  pedir(`${API_BASE}/conductores`, contenedor, (data) => renderTabla(contenedor, data));
});

document.getElementById("btn-automoviles").addEventListener("click", () => {
  const contenedor = document.getElementById("resultado-automoviles");
  pedir(`${API_BASE}/automoviles`, contenedor, (data) => renderTabla(contenedor, data));
});

document.getElementById("btn-conductoressinauto").addEventListener("click", () => {
  const edad = document.getElementById("input-edad").value;
  const contenedor = document.getElementById("resultado-conductoressinauto");
  pedir(`${API_BASE}/conductoressinauto?edad=${encodeURIComponent(edad)}`, contenedor, (data) =>
    renderTabla(contenedor, data)
  );
});

document.getElementById("btn-solitos").addEventListener("click", () => {
  const contenedor = document.getElementById("resultado-solitos");
  pedir(`${API_BASE}/solitos`, contenedor, (data) => {
    contenedor.innerHTML = "<h3>Conductores sin auto</h3>";
    const divConductores = document.createElement("div");
    contenedor.appendChild(divConductores);
    renderTabla(divConductores, data.conductoresSinAuto);

    const h3 = document.createElement("h3");
    h3.textContent = "Automóviles sin conductor";
    contenedor.appendChild(h3);
    const divAutos = document.createElement("div");
    contenedor.appendChild(divAutos);
    renderTabla(divAutos, data.automovilesSinConductor);
  });
});

document.getElementById("btn-patente").addEventListener("click", () => {
  const patente = document.getElementById("input-patente").value;
  const contenedor = document.getElementById("resultado-patente");
  pedir(`${API_BASE}/auto?patente=${encodeURIComponent(patente)}`, contenedor, (data) =>
    renderTabla(contenedor, data)
  );
});

document.getElementById("btn-iniciopatente").addEventListener("click", () => {
  const letra = document.getElementById("input-iniciopatente").value;
  const contenedor = document.getElementById("resultado-iniciopatente");
  pedir(`${API_BASE}/auto?iniciopatente=${encodeURIComponent(letra)}`, contenedor, (data) =>
    renderTabla(contenedor, data)
  );
});
