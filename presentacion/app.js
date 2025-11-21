import { ProductoService } from "../logica/ProductoService.js";

const servicio = new ProductoService();

// Referencias al DOM
const txtNombre = document.getElementById('txtNombre');
const txtPrecio = document.getElementById('txtPrecio');
const btnAgregar = document.getElementById('btnAgregar');
const tabla = document.getElementById('tablaProductos');
const msgError = document.getElementById('msgError');

btnAgregar.addEventListener('click', () => {
    const nombre = txtNombre.value;
    const precio = parseFloat(txtPrecio.value);

    try {
        msgError.textContent = ""; // Limpiar errores
        
        // 1. Llamar a la Lógica
        servicio.procesarProducto(nombre, precio);

        // 2. Refrescar la tabla
        renderizar();
        
        // 3. Limpiar inputs
        txtNombre.value = "";
        txtPrecio.value = "";
        txtNombre.focus();

    } catch (error) {
        msgError.textContent = error.message;
    }
});

function renderizar() {
    tabla.innerHTML = ""; // Limpiar tabla actual
    const lista = servicio.obtenerLista();

    lista.forEach(prod => {
        const fila = `
            <tr>
                <td>${prod.nombre}</td>
                <td>$${prod.precioBase.toFixed(2)}</td>
                <td><b>$${prod.precioFinal.toFixed(2)}</b></td>
            </tr>
        `;
        tabla.innerHTML += fila;
    });
}