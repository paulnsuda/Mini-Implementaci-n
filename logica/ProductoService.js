import { ProductoRepository } from "../datos/ProductoRepository.js";

export class ProductoService {
    constructor() {
        this.repositorio = new ProductoRepository();
        this.TASA_IVA = 0.15; // 15%
    }

    procesarProducto(nombre, precio) {
        // Validación
        if (!nombre || precio <= 0) {
            throw new Error("Datos inválidos: El precio debe ser mayor a 0 y tener nombre.");
        }

        // Lógica de Negocio (Cálculo)
        const montoIVA = precio * this.TASA_IVA;
        const precioFinal = precio + montoIVA;

        // Crear objeto
        const nuevoProducto = {
            nombre: nombre,
            precioBase: precio,
            precioFinal: precioFinal
        };

        // Enviar a Datos
        this.repositorio.guardar(nuevoProducto);
    }

    obtenerLista() {
        return this.repositorio.obtenerTodos();
    }
}