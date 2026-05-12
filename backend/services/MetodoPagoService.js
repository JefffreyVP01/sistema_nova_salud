const MetodoPagoRepository = require("../repository/metodo_pago");

class MetodoPagoService {
  constructor() {
    this.metodoPagoRepository = new MetodoPagoRepository();
  }

  async getAll(query = {}) {
    const filters = {};
    const id_metodo_pago = parseInt(query.id_metodo_pago, 10);

    if (!Number.isNaN(id_metodo_pago)) {
      filters.id_metodo_pago = id_metodo_pago;
    }

    return await this.metodoPagoRepository.getAll(filters);
  }

  async getById(id) {
    const parsedId = parseInt(id, 10);

    if (Number.isNaN(parsedId) || parsedId <= 0) {
      throw new Error("id must be a valid positive integer");
    }

    const metodo = await this.metodoPagoRepository.getById(parsedId);

    if (!metodo) {
      throw new Error("Metodo de Pago not found");
    }

    return metodo;
  }

  async create(body) {
    if (!body || !body.nombre || body.estado === undefined) {
      throw new Error("nombre and estado are required");
    }

    const estado = parseInt(body.estado, 10);

    if (Number.isNaN(estado)) {
      throw new Error("estado must be a valid integer");
    }

    const data = {
      nombre: body.nombre,
      estado
    };

    return await this.metodoPagoRepository.create(data);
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

    if (body.nombre !== undefined) {
      data.nombre = body.nombre;
    }

    if (body.estado !== undefined) {
      const estado = parseInt(body.estado, 10);
      if (Number.isNaN(estado)) {
        throw new Error("estado must be a valid integer");
      }
      data.estado = estado;
    }

    return await this.metodoPagoRepository.update(parsedId, data);
  }

  async delete(id) {
    const parsedId = parseInt(id, 10);

    if (Number.isNaN(parsedId) || parsedId <= 0) {
      throw new Error("id must be a valid positive integer");
    }

    return await this.metodoPagoRepository.delete(parsedId);
  }
}

module.exports = MetodoPagoService;