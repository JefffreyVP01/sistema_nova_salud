const DetalleVentasRepository = require("../repository/detalle_ventas");

class DetalleVentasService {
  constructor() {
    this.detalleVentasRepository = new DetalleVentasRepository();
  }

  async getAll(query = {}) {
    const filters = {};

    const id_detalle = parseInt(query.id_detalle, 10);
    const id_venta = parseInt(query.id_venta, 10);

    if (!Number.isNaN(id_detalle)) {
      filters.id_detalle = id_detalle;
    }

    if (!Number.isNaN(id_venta)) {
      filters.id_venta = id_venta;
    }

    return await this.detalleVentasRepository.getAll(filters);
  }

  async getById(id) {
    const parsedId = parseInt(id, 10);

    if (Number.isNaN(parsedId) || parsedId <= 0) {
      throw new Error("id must be a valid positive integer");
    }

    const detalle = await this.detalleVentasRepository.getById(parsedId);

    if (!detalle) {
      throw new Error("DetalleVenta not found");
    }

    return detalle;
  }

  async create(body) {
    if (!body) {
      throw new Error("body is required");
    }

    const id_venta = parseInt(body.id_venta, 10);
    const id_producto = parseInt(body.id_producto, 10);
    const cantidad = parseInt(body.cantidad, 10);
    const precio_unitario = parseFloat(body.precio_unitario);
    const subtotal = parseFloat(body.subtotal);

    if (Number.isNaN(id_venta) || id_venta <= 0) throw new Error("id_venta must be a valid positive integer");
    if (Number.isNaN(id_producto) || id_producto <= 0) throw new Error("id_producto must be a valid positive integer");
    if (Number.isNaN(cantidad) || cantidad <= 0) throw new Error("cantidad must be a valid positive integer");
    if (Number.isNaN(precio_unitario) || precio_unitario < 0) throw new Error("precio_unitario must be a valid number");
    if (Number.isNaN(subtotal) || subtotal < 0) throw new Error("subtotal must be a valid number");

    const data = {
      id_venta,
      id_producto,
      cantidad,
      precio_unitario,
      subtotal
    };

    return await this.detalleVentasRepository.create(data);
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

    if (body.id_venta !== undefined) {
      const id_venta = parseInt(body.id_venta, 10);
      if (Number.isNaN(id_venta) || id_venta <= 0) throw new Error("id_venta must be a valid positive integer");
      data.id_venta = id_venta;
    }

    if (body.id_producto !== undefined) {
      const id_producto = parseInt(body.id_producto, 10);
      if (Number.isNaN(id_producto) || id_producto <= 0) throw new Error("id_producto must be a valid positive integer");
      data.id_producto = id_producto;
    }

    if (body.cantidad !== undefined) {
      const cantidad = parseInt(body.cantidad, 10);
      if (Number.isNaN(cantidad) || cantidad <= 0) throw new Error("cantidad must be a valid positive integer");
      data.cantidad = cantidad;
    }

    if (body.precio_unitario !== undefined) {
      const precio_unitario = parseFloat(body.precio_unitario);
      if (Number.isNaN(precio_unitario) || precio_unitario < 0) throw new Error("precio_unitario must be a valid number");
      data.precio_unitario = precio_unitario;
    }

    if (body.subtotal !== undefined) {
      const subtotal = parseFloat(body.subtotal);
      if (Number.isNaN(subtotal) || subtotal < 0) throw new Error("subtotal must be a valid number");
      data.subtotal = subtotal;
    }

    return await this.detalleVentasRepository.update(parsedId, data);
  }

  async delete(id) {
    const parsedId = parseInt(id, 10);

    if (Number.isNaN(parsedId) || parsedId <= 0) {
      throw new Error("id must be a valid positive integer");
    }

    return await this.detalleVentasRepository.delete(parsedId);
  }
}

module.exports = DetalleVentasService;