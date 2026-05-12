const TipoDocumentoRepository = require("../repository/tipo_documento");

class TipoDocumentoService {
  constructor() {
    this.tipoDocumentoRepository = new TipoDocumentoRepository();
  }

  async getAll(query = {}) {
    const filters = {};
    const id_tipo_documento = parseInt(query.id_tipo_documento, 10);

    if (!Number.isNaN(id_tipo_documento)) {
      filters.id_tipo_documento = id_tipo_documento;
    }

    return await this.tipoDocumentoRepository.getAll(filters);
  }

  async getById(id) {
    const parsedId = parseInt(id, 10);

    if (Number.isNaN(parsedId) || parsedId <= 0) {
      throw new Error("id must be a valid positive integer");
    }

    const documento = await this.tipoDocumentoRepository.getById(parsedId);

    if (!documento) {
      throw new Error("Tipo de Documento not found");
    }

    return documento;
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

    return await this.tipoDocumentoRepository.create(data);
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

    return await this.tipoDocumentoRepository.update(parsedId, data);
  }

  async delete(id) {
    const parsedId = parseInt(id, 10);

    if (Number.isNaN(parsedId) || parsedId <= 0) {
      throw new Error("id must be a valid positive integer");
    }

    return await this.tipoDocumentoRepository.delete(parsedId);
  }
}

module.exports = TipoDocumentoService;