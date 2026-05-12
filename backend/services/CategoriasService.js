const CategoriasRepository = require("../repository/categorias");

class CategoriasService {
  constructor() {
    this.categoriasRepository = new CategoriasRepository();
  }

  async getAll(query = {}) {
    const filters = {};
    const id_categoria = parseInt(query.id_categoria, 10);

    if (!Number.isNaN(id_categoria)) {
      filters.id_categoria = id_categoria;
    }

    return await this.categoriasRepository.getAll(filters);
  }

  async getById(id) {
    const parsedId = parseInt(id, 10);

    if (Number.isNaN(parsedId) || parsedId <= 0) {
      throw new Error("id must be a valid positive integer");
    }

    const categoria = await this.categoriasRepository.getById(parsedId);

    if (!categoria) {
      throw new Error("Categoria not found");
    }

    return categoria;
  }

  async create(body) {
    if (!body || !body.nombre || !body.descripcion || body.estado === undefined) {
      throw new Error("nombre, descripcion and estado are required");
    }

    const estado = parseInt(body.estado, 10);

    if (Number.isNaN(estado)) {
      throw new Error("estado must be a valid integer");
    }

    const data = {
      nombre: body.nombre,
      descripcion: body.descripcion,
      estado
    };

    return await this.categoriasRepository.create(data);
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

    if (body.descripcion !== undefined) {
      data.descripcion = body.descripcion;
    }

    if (body.estado !== undefined) {
      const estado = parseInt(body.estado, 10);
      if (Number.isNaN(estado)) {
        throw new Error("estado must be a valid integer");
      }
      data.estado = estado;
    }

    return await this.categoriasRepository.update(parsedId, data);
  }

  async delete(id) {
    const parsedId = parseInt(id, 10);

    if (Number.isNaN(parsedId) || parsedId <= 0) {
      throw new Error("id must be a valid positive integer");
    }

    return await this.categoriasRepository.delete(parsedId);
  }
}

module.exports = CategoriasService;