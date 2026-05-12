const RolesRepository = require("../repository/roles");

class RolesService {
  constructor() {
    this.rolesRepository = new RolesRepository();
  }

  async getAll(query = {}) {
    const filters = {};
    const id_rol = parseInt(query.id_rol, 10);

    if (!Number.isNaN(id_rol)) {
      filters.id_rol = id_rol;
    }

    return await this.rolesRepository.getAll(filters);
  }

  async getById(id) {
    const parsedId = parseInt(id, 10);

    if (Number.isNaN(parsedId) || parsedId <= 0) {
      throw new Error("id must be a valid positive integer");
    }

    const rol = await this.rolesRepository.getById(parsedId);

    if (!rol) {
      throw new Error("Rol not found");
    }

    return rol;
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

    return await this.rolesRepository.create(data);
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

    return await this.rolesRepository.update(parsedId, data);
  }

  async delete(id) {
    const parsedId = parseInt(id, 10);

    if (Number.isNaN(parsedId) || parsedId <= 0) {
      throw new Error("id must be a valid positive integer");
    }

    return await this.rolesRepository.delete(parsedId);
  }
}

module.exports = RolesService;