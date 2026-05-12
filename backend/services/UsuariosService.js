const UsuariosRepository = require("../repository/usuarios");

class UsuariosService {
  constructor() {
    this.usuariosRepository = new UsuariosRepository();
  }

  async getAll(query = {}) {
    const filters = {};

    const id_usuario = parseInt(query.id_usuario, 10);
    if (!Number.isNaN(id_usuario)) {
      filters.id_usuario = id_usuario;
    }

    if (query.numero_documento) {
      filters.numero_documento = query.numero_documento;
    }

    return await this.usuariosRepository.getAll(filters);
  }

  async login(correo, clave) {
    if (!correo || !clave) {
      throw new Error("correo and clave are required");
    }

    const usuario = await this.usuariosRepository.findByCredentials(correo, clave);

    if (!usuario) {
      throw new Error("Credenciales incorrectas");
    }

    if (usuario.estado === 0) {
      throw new Error("El usuario se encuentra inactivo");
    }

    // Estructuramos el payload esperado por el frontend
    const token = "token_de_acceso_simulado_nova_salud"; // Reemplazar con implementación real de JWT
    
    return {
      token: token,
      user: {
        id_usuario: usuario.id_usuario,
        id_rol: usuario.id_rol,
        nombres: usuario.nombres,
        apellidos: usuario.apellidos,
        correo: usuario.correo,
        id_tipo_documento: usuario.id_tipo_documento,
        numero_documento: usuario.numero_documento
      }
    };
  }

  async getById(id) {
    const parsedId = parseInt(id, 10);

    if (Number.isNaN(parsedId) || parsedId <= 0) {
      throw new Error("id must be a valid positive integer");
    }

    const usuario = await this.usuariosRepository.getById(parsedId);

    if (!usuario) {
      throw new Error("Usuario not found");
    }

    return usuario;
  }

  async create(body) {
    if (!body) {
      throw new Error("body is required");
    }

    const id_tipo_documento = parseInt(body.id_tipo_documento, 10);
    const id_rol = parseInt(body.id_rol, 10);
    const estado = parseInt(body.estado, 10);
    const fecha_nacimiento = new Date(body.fecha_nacimiento);

    if (Number.isNaN(id_tipo_documento) || id_tipo_documento <= 0) throw new Error("id_tipo_documento must be a valid positive integer");
    if (Number.isNaN(id_rol) || id_rol <= 0) throw new Error("id_rol must be a valid positive integer");
    if (Number.isNaN(estado)) throw new Error("estado must be a valid integer");
    if (!body.fecha_nacimiento || fecha_nacimiento.getFullYear() <= 1900) throw new Error("fecha_nacimiento must be a valid date");

    const data = {
      nombres: body.nombres,
      apellidos: body.apellidos,
      id_tipo_documento,
      numero_documento: body.numero_documento,
      fecha_nacimiento: body.fecha_nacimiento,
      direccion: body.direccion,
      celular: body.celular,
      correo: body.correo,
      clave: body.clave,
      id_rol,
      estado
    };

    return await this.usuariosRepository.create(data);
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
    if (body.direccion !== undefined) data.direccion = body.direccion;
    if (body.celular !== undefined) data.celular = body.celular;
    if (body.correo !== undefined) data.correo = body.correo;
    if (body.clave !== undefined) data.clave = body.clave;

    if (body.fecha_nacimiento !== undefined) {
      const fecha_nacimiento = new Date(body.fecha_nacimiento);
      if (!body.fecha_nacimiento || fecha_nacimiento.getFullYear() <= 1900) throw new Error("fecha_nacimiento must be a valid date");
      data.fecha_nacimiento = body.fecha_nacimiento;
    }

    if (body.id_tipo_documento !== undefined) {
      const id_tipo_documento = parseInt(body.id_tipo_documento, 10);
      if (Number.isNaN(id_tipo_documento) || id_tipo_documento <= 0) throw new Error("id_tipo_documento must be a valid positive integer");
      data.id_tipo_documento = id_tipo_documento;
    }

    if (body.id_rol !== undefined) {
      const id_rol = parseInt(body.id_rol, 10);
      if (Number.isNaN(id_rol) || id_rol <= 0) throw new Error("id_rol must be a valid positive integer");
      data.id_rol = id_rol;
    }

    if (body.estado !== undefined) {
      const estado = parseInt(body.estado, 10);
      if (Number.isNaN(estado)) throw new Error("estado must be a valid integer");
      data.estado = estado;
    }

    return await this.usuariosRepository.update(parsedId, data);
  }

  async delete(id) {
    const parsedId = parseInt(id, 10);

    if (Number.isNaN(parsedId) || parsedId <= 0) {
      throw new Error("id must be a valid positive integer");
    }

    return await this.usuariosRepository.delete(parsedId);
  }
}

module.exports = UsuariosService;