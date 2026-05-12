// services/ProductosService.js
const ProductosRepository = require("../repository/productos");

class ProductosService {
  constructor() {
    this.productosRepository = new ProductosRepository();
  }

  async getAll(query = {}) {
    const filters = {};

    const id_producto = parseInt(query.id_producto, 10);
    const categoria = parseInt(query.categoria, 10);

    if (!Number.isNaN(id_producto)) {
      filters.id_producto = id_producto;
    }

    if (!Number.isNaN(categoria)) {
      filters.categoria = categoria;
    }

    if (query.nombre) {
      filters.nombre = query.nombre;
    }

    return await this.productosRepository.getAll(filters);
  }

  async getById(id) {
    const parsedId = parseInt(id, 10);

    if (Number.isNaN(parsedId) || parsedId <= 0) {
      throw new Error("id must be a valid positive integer");
    }

    const producto = await this.productosRepository.getById(parsedId);

    if (!producto) {
      throw new Error("Producto not found");
    }

    return producto;
  }

  async create(body) {
    if (!body) {
      throw new Error("body is required");
    }

    const precio_venta = parseFloat(body.precio_venta);
    const stock_actual = parseInt(body.stock_actual, 10);
    const stock_minimo = parseInt(body.stock_minimo, 10);
    const id_categoria = parseInt(body.id_categoria, 10);

    if (Number.isNaN(precio_venta) || precio_venta < 0) {
      throw new Error("precio_venta must be a valid number");
    }
    if (Number.isNaN(stock_actual) || stock_actual < 0) {
      throw new Error("stock_actual must be a valid integer");
    }
    if (Number.isNaN(stock_minimo) || stock_minimo < 0) {
      throw new Error("stock_minimo must be a valid integer");
    }
    if (Number.isNaN(id_categoria) || id_categoria <= 0) {
      throw new Error("id_categoria must be a valid positive integer");
    }

    const data = {
      nombre: body.nombre,
      descripcion: body.descripcion,
      precio_venta,
      stock_actual,
      stock_minimo,
      id_categoria
    };

    return await this.productosRepository.create(data);
  }

  async update(id, body) {
    const parsedId = parseInt(id, 10);

    if (Number.isNaN(parsedId) || parsedId <= 0) {
      throw new Error("id must be a valid positive integer");
    }

    if (!body || Object.keys(body).length === 0) {
      throw new Error("body is required");
    }

    const data = {};

    if (body.nombre !== undefined) data.nombre = body.nombre;
    if (body.descripcion !== undefined) data.descripcion = body.descripcion;

    if (body.precio_venta !== undefined) {
      const precio_venta = parseFloat(body.precio_venta);
      if (Number.isNaN(precio_venta) || precio_venta < 0) throw new Error("precio_venta must be a valid number");
      data.precio_venta = precio_venta;
    }

    if (body.stock_actual !== undefined) {
      const stock_actual = parseInt(body.stock_actual, 10);
      if (Number.isNaN(stock_actual) || stock_actual < 0) throw new Error("stock_actual must be a valid integer");
      data.stock_actual = stock_actual;
    }

    if (body.stock_minimo !== undefined) {
      const stock_minimo = parseInt(body.stock_minimo, 10);
      if (Number.isNaN(stock_minimo) || stock_minimo < 0) throw new Error("stock_minimo must be a valid integer");
      data.stock_minimo = stock_minimo;
    }

    if (body.id_categoria !== undefined) {
      const id_categoria = parseInt(body.id_categoria, 10);
      if (Number.isNaN(id_categoria) || id_categoria <= 0) throw new Error("id_categoria must be a valid positive integer");
      data.id_categoria = id_categoria;
    }

    return await this.productosRepository.update(parsedId, data);
  }

  async delete(id) {
    const parsedId = parseInt(id, 10);

    if (Number.isNaN(parsedId) || parsedId <= 0) {
      throw new Error("id must be a valid positive integer");
    }

    return await this.productosRepository.delete(parsedId);
  }
}

module.exports = ProductosService;