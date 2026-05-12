const ClientesRepository = require("../repository/clientes");

class ClientesService {
  constructor() {
    this.clientesRepository = new ClientesRepository();
  }

  async getAll(query = {}) {
    const filters = {};

    const id_cliente = parseInt(query.id_cliente, 10);
    if (!Number.isNaN(id_cliente)) {
      filters.id_cliente = id_cliente;
    }

    if (query.numero_documento) {
      filters.numero_documento = query.numero_documento;
    }

    return await this.clientesRepository.getAll(filters);
  }

  async getById(id) {
    const parsedId = parseInt(id, 10);

    if (Number.isNaN(parsedId) || parsedId <= 0) {
      throw new Error("id must be a valid positive integer");
    }

    const cliente = await this.clientesRepository.getById(parsedId);

    if (!cliente) {
      throw new Error("Cliente not found");
    }

    return cliente;
  }

  async create(body) {
    if (!body) {
      throw new Error("body is required");
    }

    const id_tipo_documento = parseInt(body.id_tipo_documento, 10);

    if (Number.isNaN(id_tipo_documento) || id_tipo_documento <= 0) {
      throw new Error("id_tipo_documento must be a valid positive integer");
    }

    const data = {
      nombres: body.nombres,
      apellidos: body.apellidos,
      id_tipo_documento,
      numero_documento: body.numero_documento,
      celular: body.celular,
      correo: body.correo
    };

    return await this.clientesRepository.create(data);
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

    if (body.nombres !== undefined) data.nombres = body.nombres;
    if (body.apellidos !== undefined) data.apellidos = body.apellidos;
    if (body.numero_documento !== undefined) data.numero_documento = body.numero_documento;
    if (body.celular !== undefined) data.celular = body.celular;
    if (body.correo !== undefined) data.correo = body.correo;

    if (body.id_tipo_documento !== undefined) {
      const id_tipo_documento = parseInt(body.id_tipo_documento, 10);
      if (Number.isNaN(id_tipo_documento) || id_tipo_documento <= 0) {
        throw new Error("id_tipo_documento must be a valid positive integer");
      }
      data.id_tipo_documento = id_tipo_documento;
    }

    return await this.clientesRepository.update(parsedId, data);
  }

  async delete(id) {
    const parsedId = parseInt(id, 10);

    if (Number.isNaN(parsedId) || parsedId <= 0) {
      throw new Error("id must be a valid positive integer");
    }

    return await this.clientesRepository.delete(parsedId);
  }
}

module.exports = ClientesService;