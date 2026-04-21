// =====================
// INVENTARIO COMPLETO
// =====================
let productos = [

{ nombre: "Sardina Pica Pica", precio: 1.50, categoria: "Alimentos" },
{ nombre: "Chorizo lata", precio: 1.75, categoria: "Alimentos" },
{ nombre: "Atún Splash", precio: 2.00, categoria: "Alimentos" },
{ nombre: "Atún Pacífico Azul", precio: 3.00, categoria: "Alimentos" },

{ nombre: "Chile jalapeño", precio: 1.25, categoria: "Alimentos" },
{ nombre: "Chile macho", precio: 1.75, categoria: "Alimentos" },

{ nombre: "Salsa inglesa pequeña", precio: 1.25, categoria: "Alimentos" },
{ nombre: "Salsa inglesa grande", precio: 2.25, categoria: "Alimentos" },

{ nombre: "Harina libra", precio: 0.75, categoria: "Alimentos" },
{ nombre: "Azúcar libra", precio: 1.00, categoria: "Alimentos" },
{ nombre: "Azúcar 2 libras", precio: 1.75, categoria: "Alimentos" },

{ nombre: "Fósforos Gato Negro paquete", precio: 0.50, categoria: "Otros" },
{ nombre: "Fósforos Fogata paquete", precio: 1.25, categoria: "Otros" },
{ nombre: "Fósforos Fogata unidad", precio: 0.40, categoria: "Otros" },

{ nombre: "Galleta salada paquete", precio: 2.25, categoria: "Alimentos" },
{ nombre: "Galleta salada unidad", precio: 0.25, categoria: "Alimentos" },

{ nombre: "Candelas", precio: 0.30, categoria: "Otros" },

{ nombre: "Rolón Rexona mini", precio: 1.50, categoria: "Higiene" },
{ nombre: "Rolón Dove mini", precio: 1.75, categoria: "Higiene" },

{ nombre: "Toallas húmedas", precio: 2.00, categoria: "Higiene" },

{ nombre: "Mostaza Chef", precio: 0.75, categoria: "Alimentos" },
{ nombre: "Mayonesa", precio: 1.00, categoria: "Alimentos" },

{ nombre: "Pepinesa bolsa", precio: 1.70, categoria: "Alimentos" },
{ nombre: "Pepinesa grande", precio: 1.50, categoria: "Alimentos" },
{ nombre: "Pepinesa grande 2", precio: 2.75, categoria: "Alimentos" },

{ nombre: "Avena bolsa", precio: 2.00, categoria: "Alimentos" },

{ nombre: "Leche Pinito", precio: 2.30, categoria: "Bebidas" },
{ nombre: "Leche Sula deslactosada", precio: 2.75, categoria: "Bebidas" },
{ nombre: "Leche Sula descremada", precio: 2.75, categoria: "Bebidas" },

{ nombre: "Margarina Orizol", precio: 1.75, categoria: "Alimentos" },
{ nombre: "Margarina Masola", precio: 2.40, categoria: "Alimentos" },

{ nombre: "Toallas sanitarias Saba", precio: 2.00, categoria: "Higiene" },
{ nombre: "Kotex pequeño", precio: 1.25, categoria: "Higiene" },

{ nombre: "Sopa de vaso", precio: 1.00, categoria: "Alimentos" },

{ nombre: "Lejía unidad", precio: 0.25, categoria: "Limpieza" },
{ nombre: "Maxi espuma", precio: 1.25, categoria: "Limpieza" },

{ nombre: "Jabón Palmolive", precio: 1.25, categoria: "Higiene" },
{ nombre: "Jabón lavar ropa", precio: 1.25, categoria: "Limpieza" },

{ nombre: "Mascon Scott unidad", precio: 0.25, categoria: "Limpieza" },
{ nombre: "Mascon Scott Spot Bright", precio: 0.40, categoria: "Limpieza" },

{ nombre: "Cornflakes pequeño", precio: 1.75, categoria: "Alimentos" },
{ nombre: "Cornflakes mediano", precio: 2.75, categoria: "Alimentos" },
{ nombre: "Cornflakes grande", precio: 3.75, categoria: "Alimentos" },

{ nombre: "Aceite Masola pequeño", precio: 1.75, categoria: "Alimentos" },
{ nombre: "Aceite Masola grande", precio: 2.60, categoria: "Alimentos" },
{ nombre: "Aceite Masola oliva", precio: 3.00, categoria: "Alimentos" },

{ nombre: "Aceite Capullo pequeño", precio: 1.50, categoria: "Alimentos" },

{ nombre: "Pan de barra Sinaí", precio: 2.00, categoria: "Alimentos" },

{ nombre: "Azistina variedad", precio: 1.75, categoria: "Limpieza" },

{ nombre: "Olor de piso Six", precio: 1.50, categoria: "Limpieza" },

{ nombre: "Jabón líquido bolsita", precio: 0.30, categoria: "Limpieza" },

{ nombre: "Sal pequeña", precio: 0.25, categoria: "Alimentos" },
{ nombre: "Sal grande", precio: 0.50, categoria: "Alimentos" },

{ nombre: "Comida gato Alini", precio: 1.50, categoria: "Otros" },

{ nombre: "Shampoo Royal", precio: 2.00, categoria: "Higiene" },
{ nombre: "Crema Sedal", precio: 5.50, categoria: "Higiene" },

{ nombre: "Jabón platos Limpiax", precio: 1.50, categoria: "Limpieza" },
{ nombre: "Jabón platos Irex", precio: 2.75, categoria: "Limpieza" },

{ nombre: "Jugo tomate", precio: 1.00, categoria: "Bebidas" },

{ nombre: "Energy", precio: 1.00, categoria: "Bebidas" },
{ nombre: "Electrolit", precio: 2.60, categoria: "Bebidas" },
{ nombre: "Suerox", precio: 2.75, categoria: "Bebidas" },

{ nombre: "Plato #9", precio: 1.25, categoria: "Otros" },
{ nombre: "Plato #8", precio: 1.00, categoria: "Otros" },
{ nombre: "Vaso #8", precio: 1.00, categoria: "Otros" },
{ nombre: "Vaso #10", precio: 1.50, categoria: "Otros" },

{ nombre: "Papel toalla", precio: 2.00, categoria: "Higiene" },

{ nombre: "Ego bolsita", precio: 0.40, categoria: "Higiene" },
{ nombre: "Shampoo bolsita", precio: 0.35, categoria: "Higiene" },

{ nombre: "Frijoles Natura pequeños", precio: 1.25, categoria: "Alimentos" },

{ nombre: "Presto barba azul", precio: 1.25, categoria: "Higiene" },
{ nombre: "Presto barba María", precio: 1.00, categoria: "Higiene" },

{ nombre: "Consomé pollo", precio: 0.20, categoria: "Alimentos" },
{ nombre: "Consomé carne", precio: 0.20, categoria: "Alimentos" },

{ nombre: "Inhalador", precio: 1.50, categoria: "Higiene" },

{ nombre: "Churros Sambo grande", precio: 2.50, categoria: "Alimentos" },

{ nombre: "Comino molido", precio: 0.20, categoria: "Alimentos" },
{ nombre: "Achiote", precio: 0.20, categoria: "Alimentos" },

{ nombre: "Pasta de tomate Natura", precio: 0.75, categoria: "Alimentos" },

{ nombre: "Salsita Natura queso", precio: 0.60, categoria: "Alimentos" },
{ nombre: "Salsita Natura ranchera", precio: 0.60, categoria: "Alimentos" },

{ nombre: "Tenedores desechables", precio: 0.75, categoria: "Otros" },
{ nombre: "Cucharas desechables", precio: 0.75, categoria: "Otros" },

{ nombre: "Pega loca", precio: 0.35, categoria: "Otros" },

{ nombre: "Espuma bandeja", precio: 2.00, categoria: "Otros" },

{ nombre: "Plato pequeño", precio: 0.75, categoria: "Otros" },

{ nombre: "Alka-Seltzer unidad", precio: 0.35, categoria: "Higiene" },
{ nombre: "Neurobión blister", precio: 2.00, categoria: "Higiene" },

{ nombre: "Alcalde", precio: 0.40, categoria: "Bebidas" },

{ nombre: "Tambo plástico pequeño", precio: 1.50, categoria: "Otros" },
{ nombre: "Tambo plástico mediano", precio: 2.00, categoria: "Otros" },
{ nombre: "Tambo plástico grande", precio: 2.50, categoria: "Otros" },

{ nombre: "Birogrip día/noche", precio: 0.80, categoria: "Higiene" },

{ nombre: "Cepillo lavar ropa madera", precio: 1.50, categoria: "Limpieza" },
{ nombre: "Cepillo individual", precio: 0.75, categoria: "Higiene" },
{ nombre: "Cepillo + pasta kit", precio: 1.50, categoria: "Higiene" },

{ nombre: "Ajo listo bote", precio: 1.50, categoria: "Alimentos" },

{ nombre: "Bicarbonato bolsita", precio: 0.30, categoria: "Alimentos" },
{ nombre: "Canela bolsita", precio: 0.30, categoria: "Alimentos" },
{ nombre: "Canela molida sobre", precio: 0.30, categoria: "Alimentos" },

{ nombre: "Raidolitos caja", precio: 1.75, categoria: "Limpieza" },

{ nombre: "Suavitel bolsita", precio: 0.50, categoria: "Limpieza" },

{ nombre: "Vinagre blanco pequeño", precio: 1.75, categoria: "Alimentos" },

{ nombre: "Jabón Max Mega bola", precio: 1.75, categoria: "Limpieza" },

{ nombre: "Café COG 40 sobres", precio: 5.00, categoria: "Alimentos" },

{ nombre: "Trompa de chucho grande", precio: 7.50, categoria: "Otros" },
{ nombre: "Trompa de chucho pequeño", precio: 4.25, categoria: "Otros" },

{ nombre: "Tajaditas", precio: 0.50, categoria: "Alimentos" },
{ nombre: "Agua botella", precio: 0.75, categoria: "Bebidas" },
{ nombre: "Jamón", precio: 1.60, categoria: "Alimentos" },
{ nombre: "Mortadela", precio: 2.50, categoria: "Alimentos" },
{ nombre: "Salchicha", precio: 2.25, categoria: "Alimentos" },
{ nombre: "Salchicha pollo 227g", precio: 1.50, categoria: "Alimentos" },
{ nombre: "Salchicha 454g", precio: 2.75, categoria: "Alimentos" },

{ nombre: "Alitas", precio: 3.25, categoria: "Alimentos" },
{ nombre: "Alita grande", precio: 5.00, categoria: "Alimentos" },
{ nombre: "Alita pequeña", precio: 3.50, categoria: "Alimentos" },

{ nombre: "Anadén blister", precio: 2.00, categoria: "Higiene" },
{ nombre: "Anadén unidad", precio: 0.50, categoria: "Higiene" },
{ nombre: "Novomit unidad", precio: 0.50, categoria: "Higiene" },

{ nombre: "Comida gato fino", precio: 1.25, categoria: "Otros" },

{ nombre: "Margarina Marisol", precio: 4.00, categoria: "Alimentos" },

{ nombre: "Choco Sula grande", precio: 1.25, categoria: "Bebidas" },
{ nombre: "Choco Sulita pequeña", precio: 0.75, categoria: "Bebidas" },

{ nombre: "Yogurt con cornflakes", precio: 0.75, categoria: "Bebidas" },
{ nombre: "Flan", precio: 0.75, categoria: "Alimentos" },

{ nombre: "Fabuloso bolsita", precio: 0.35, categoria: "Limpieza" },

{ nombre: "Café listo 40 sobres", precio: 4.00, categoria: "Alimentos" },
{ nombre: "Café Rico 24 sobres", precio: 2.75, categoria: "Alimentos" },
{ nombre: "Coffee 40 sobres", precio: 4.00, categoria: "Alimentos" },

{ nombre: "Pan de bandeja", precio: 3.50, categoria: "Alimentos" },

{ nombre: "Sopa Maruchan pollo", precio: 1.25, categoria: "Alimentos" },

{ nombre: "Adrenalina grande", precio: 2.50, categoria: "Bebidas" },

{ nombre: "Té frambuesa 2L", precio: 2.50, categoria: "Bebidas" },

{ nombre: "Maicena pequeña", precio: 0.75, categoria: "Alimentos" },
{ nombre: "Maicena grande", precio: 1.50, categoria: "Alimentos" },
{ nombre: "Maicena sabores", precio: 1.25, categoria: "Alimentos" },

{ nombre: "Legía Oryx paquete", precio: 2.00, categoria: "Limpieza" },
{ nombre: "Legía Oryx unidad", precio: 0.25, categoria: "Limpieza" },
{ nombre: "Legía Magia Blanca paquete", precio: 3.00, categoria: "Limpieza" },
{ nombre: "Legía Magia Blanca unidad", precio: 0.40, categoria: "Limpieza" },

{ nombre: "Gelatina Ego bote", precio: 2.00, categoria: "Alimentos" },

{ nombre: "Pastillas baño Oryx", precio: 1.00, categoria: "Limpieza" },

{ nombre: "Sazonador completo", precio: 0.30, categoria: "Alimentos" },

{ nombre: "Baterías Rayovac AAA", precio: 2.00, categoria: "Otros" },
{ nombre: "Baterías Rayovac AA", precio: 0.75, categoria: "Otros" },

{ nombre: "Mascon alambre paquete", precio: 1.50, categoria: "Limpieza" },
{ nombre: "Mascon alambre unidad", precio: 0.50, categoria: "Limpieza" },

{ nombre: "Furi", precio: 1.50, categoria: "Otros" },
{ nombre: "Aloe", precio: 1.25, categoria: "Higiene" },

{ nombre: "Galletas varias (Donitas, Gansito, etc.)", precio: 0.85, categoria: "Alimentos" },
{ nombre: "Pingüinos y roles", precio: 1.00, categoria: "Alimentos" },
{ nombre: "Panqué con pasas", precio: 1.75, categoria: "Alimentos" },

{ nombre: "Rapiditas", precio: 1.75, categoria: "Alimentos" },
{ nombre: "Tortilla taco", precio: 1.65, categoria: "Alimentos" },

{ nombre: "Papas onduladas pequeñas", precio: 1.75, categoria: "Alimentos" },
{ nombre: "Papas onduladas grandes", precio: 3.25, categoria: "Alimentos" },

{ nombre: "Chocolate sobre", precio: 0.50, categoria: "Alimentos" },

{ nombre: "Clorets dulces", precio: 0.25, categoria: "Alimentos" },

{ nombre: "Ketchup Ducal bote", precio: 2.00, categoria: "Alimentos" },

{ nombre: "Chocopanda sobre", precio: 0.30, categoria: "Alimentos" },

{ nombre: "Cat Chips", precio: 1.25, categoria: "Alimentos" },

{ nombre: "Yogurt grande", precio: 0.80, categoria: "Bebidas" },
{ nombre: "Yogurt light", precio: 0.80, categoria: "Bebidas" },

{ nombre: "Aceite Trillo pequeño", precio: 1.25, categoria: "Alimentos" },
{ nombre: "Aceite Trillo grande", precio: 2.25, categoria: "Alimentos" },

{ nombre: "Presto barba Gillette", precio: 2.00, categoria: "Higiene" },

{ nombre: "Shampoo Head & Shoulders pequeño", precio: 2.25, categoria: "Higiene" },

{ nombre: "Listerine enjuague", precio: 5.75, categoria: "Higiene" },

{ nombre: "Old Spice desodorante", precio: 5.00, categoria: "Higiene" },
{ nombre: "Speed Stick desodorante", precio: 5.00, categoria: "Higiene" },

{ nombre: "Blade olor", precio: 3.50, categoria: "Limpieza" },

{ nombre: "Axion disco", precio: 0.50, categoria: "Limpieza" },
{ nombre: "Axion mediano", precio: 1.25, categoria: "Limpieza" },
{ nombre: "Axion grande", precio: 1.75, categoria: "Limpieza" },

{ nombre: "Enjuague Flex Ice", precio: 2.00, categoria: "Higiene" },

{ nombre: "Cepillo Colgate duro", precio: 0.75, categoria: "Higiene" },

{ nombre: "Finadol mujer", precio: 0.50, categoria: "Higiene" },

{ nombre: "Recogedor", precio: 2.00, categoria: "Limpieza" },
{ nombre: "Escoba Túcar", precio: 2.25, categoria: "Limpieza" },

{ nombre: "Bygon Oco", precio: 2.75, categoria: "Limpieza" },
{ nombre: "Bygon poder mortal", precio: 3.00, categoria: "Limpieza" },

{ nombre: "Cepillo ropa", precio: 2.00, categoria: "Limpieza" },

{ nombre: "Foco Philips 12W", precio: 3.00, categoria: "Otros" },
{ nombre: "Foco Philips 10W", precio: 2.00, categoria: "Otros" },

{ nombre: "Vainilla bote", precio: 1.25, categoria: "Alimentos" },

{ nombre: "Palomitas", precio: 1.95, categoria: "Alimentos" },
{ nombre: "Salsita ketchup bolsita", precio: 0.50, categoria: "Alimentos" },
{ nombre: "Salsita ketchup unidad", precio: 0.75, categoria: "Alimentos" },

{ nombre: "Salsita ranchera", precio: 0.60, categoria: "Alimentos" },
{ nombre: "Salsita queso", precio: 0.60, categoria: "Alimentos" },

{ nombre: "Empanizador Continental", precio: 1.35, categoria: "Alimentos" },
{ nombre: "Harina para panqueques", precio: 1.25, categoria: "Alimentos" },

{ nombre: "Yogurt con cereal", precio: 0.75, categoria: "Bebidas" },

{ nombre: "Pan dulce surtido", precio: 1.00, categoria: "Alimentos" },

{ nombre: "Bolsa plástica pequeña", precio: 0.05, categoria: "Otros" },
{ nombre: "Bolsa plástica grande", precio: 0.10, categoria: "Otros" },

{ nombre: "Hielo bolsa", precio: 1.00, categoria: "Otros" }
];
// =====================
// FUNCIONES
// =====================

function mostrarProductos(lista) {
    const contenedor = document.getElementById("productos");
    const noResultados = document.getElementById("noResultados");

    contenedor.innerHTML = "";

    if (lista.length === 0) {
        noResultados.style.display = "block";
        actualizarContador(0);
        return;
    }

    noResultados.style.display = "none";

    lista.forEach((producto, index) => {
        contenedor.innerHTML += `
        <div class="card">
            <h3>${producto.nombre}</h3>
            <p class="precio">$${producto.precio.toFixed(2)}</p>
            <p class="categoria">${producto.categoria}</p>
            <button onclick="editarPrecio(${index})">Editar precio</button>
        </div>`;
    });

    actualizarContador(lista.length);
}

// BUSCADOR
document.addEventListener("DOMContentLoaded", () => {
    const input = document.getElementById("searchInput");

    input.addEventListener("input", function () {
        const texto = this.value.toLowerCase().trim();

        const filtrados = productos.filter(p =>
            p.nombre.toLowerCase().includes(texto)
        );

        mostrarProductos(filtrados);
    });

    mostrarProductos(productos);
});

// FILTROS
function filtrarCategoria(cat) {
    mostrarProductos(productos.filter(p => p.categoria === cat));
}

function mostrarTodos() {
    mostrarProductos(productos);
}

// ORDEN
function ordenarPrecio(tipo) {
    let copia = [...productos];
    copia.sort((a, b) => tipo === "asc" ? a.precio - b.precio : b.precio - a.precio);
    mostrarProductos(copia);
}

// AGREGAR
function agregarProducto() {
    const nombre = document.getElementById("nombre").value.trim();
    const precio = parseFloat(document.getElementById("precio").value);
    const categoria = document.getElementById("categoria").value;

    if (!nombre || isNaN(precio)) return alert("Completa los campos");

    productos.push({ nombre, precio, categoria });
    mostrarProductos(productos);

    document.getElementById("nombre").value = "";
    document.getElementById("precio").value = "";
}

// EDITAR
function editarPrecio(index) {
    let nuevo = prompt("Nuevo precio:");
    if (nuevo !== null && !isNaN(nuevo)) {
        productos[index].precio = parseFloat(nuevo);
        mostrarProductos(productos);
    }
}

// CONTADOR
function actualizarContador(total) {
    document.getElementById("contador").innerText =
        "Total de productos: " + total;
}