export class ProductoRepository {
    constructor() {
        this.baseDeDatos = [];
    }

    guardar(producto) {
        this.baseDeDatos.push(producto);
        console.log("💾 [BD] Guardado:", producto);
    }

    obtenerTodos() {
        return this.baseDeDatos;
    }
}