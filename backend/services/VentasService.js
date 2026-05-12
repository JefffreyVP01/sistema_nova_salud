const VentasRepository = require("../repository/Ventas");

class VentasService {
  constructor() {
    this.ventasRepository = new VentasRepository();
  }

  async getAll(query = {}) {
    const filters = {};

    // VALIDACION
    const id_venta = parseInt(query.id_venta, 10);
    const start_date = new Date(query.start_date);
    const end_date = new Date(query.end_date);

    if (!Number.isNaN(id_venta)) {
      filters.id_venta = id_venta;
    }

    if (query.start_date && start_date.getFullYear() > 1900) {
      filters.start_date = query.start_date;
    }

    if (query.end_date && end_date.getFullYear() > 1900) {
      filters.end_date = query.end_date;
    }

    return await this.ventasRepository.getAll(filters);
  }

  async getById(id) {
    const parsedId = parseInt(id, 10);

    if (Number.isNaN(parsedId) || parsedId <= 0) {
      throw new Error("id must be a valid positive integer");
    }

    const venta = await this.ventasRepository.getById(parsedId);

    if (!venta) {
      throw new Error("Venta not found");
    }

    return venta;
  }

  async create(body) {
    if (!body) {
      throw new Error("body is required");
    }

    const fecha_venta = new Date(body.fecha_venta);
    const total = parseFloat(body.total);
    const id_metodo_pago = parseInt(body.id_metodo_pago, 10);
    const id_cliente = parseInt(body.id_cliente, 10);
    const id_usuario = parseInt(body.id_usuario, 10);

    if (!body.fecha_venta || fecha_venta.getFullYear() <= 1900) {
      throw new Error("fecha_venta must be a valid date");
    }
    if (Number.isNaN(total) || total < 0) {
      throw new Error("total must be a valid number");
    }
    if (Number.isNaN(id_metodo_pago) || id_metodo_pago <= 0) {
      throw new Error("id_metodo_pago must be a valid positive integer");
    }
    if (Number.isNaN(id_cliente) || id_cliente <= 0) {
      throw new Error("id_cliente must be a valid positive integer");
    }
    if (Number.isNaN(id_usuario) || id_usuario <= 0) {
      throw new Error("id_usuario must be a valid positive integer");
    }

    const data = {
      fecha_venta: body.fecha_venta,
      total,
      id_metodo_pago,
      id_cliente,
      id_usuario,
    };

    return await this.ventasRepository.create(data);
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

    if (body.fecha_venta !== undefined) {
      const fecha_venta = new Date(body.fecha_venta);
      if (!body.fecha_venta || fecha_venta.getFullYear() <= 1900) {
        throw new Error("fecha_venta must be a valid date");
      }
      data.fecha_venta = body.fecha_venta;
    }

    if (body.total !== undefined) {
      const total = parseFloat(body.total);
      if (Number.isNaN(total) || total < 0) {
        throw new Error("total must be a valid number");
      }
      data.total = total;
    }

    if (body.id_metodo_pago !== undefined) {
      const id_metodo_pago = parseInt(body.id_metodo_pago, 10);
      if (Number.isNaN(id_metodo_pago) || id_metodo_pago <= 0) {
        throw new Error("id_metodo_pago must be a valid positive integer");
      }
      data.id_metodo_pago = id_metodo_pago;
    }

    if (body.id_cliente !== undefined) {
      const id_cliente = parseInt(body.id_cliente, 10);
      if (Number.isNaN(id_cliente) || id_cliente <= 0) {
        throw new Error("id_cliente must be a valid positive integer");
      }
      data.id_cliente = id_cliente;
    }

    if (body.id_usuario !== undefined) {
      const id_usuario = parseInt(body.id_usuario, 10);
      if (Number.isNaN(id_usuario) || id_usuario <= 0) {
        throw new Error("id_usuario must be a valid positive integer");
      }
      data.id_usuario = id_usuario;
    }

    return await this.ventasRepository.update(parsedId, data);
  }

  async delete(id) {
    const parsedId = parseInt(id, 10);

    if (Number.isNaN(parsedId) || parsedId <= 0) {
      throw new Error("id must be a valid positive integer");
    }

    return await this.ventasRepository.delete(parsedId);
  }
}

module.exports = VentasService;