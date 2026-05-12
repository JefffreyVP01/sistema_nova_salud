const BaseRepository = require("./base");
const pool = require("../db");

class UsuariosRepository extends BaseRepository {
  constructor() {
    super();
    this.pool = pool;
  }

  async getAll(filters = {}) {
    const conditions = [];
    const params = [];

    if (filters.id_usuario !== undefined) {
      conditions.push("u.id_usuario = ?");
      params.push(filters.id_usuario);
    }

    if (filters.numero_documento) {
      conditions.push("u.numero_documento = ?");
      params.push(filters.numero_documento);
    }

    let sql = `
      SELECT 
        u.id_usuario, 
        u.nombres, 
        u.apellidos, 
        u.id_tipo_documento, 
        td.nombre AS tipo_documento,
        u.numero_documento, 
        u.fecha_nacimiento,
        u.direccion,
        u.celular, 
        u.correo,
        u.id_rol,
        r.nombre AS rol,
        u.estado
      FROM usuarios u
      LEFT JOIN tipo_documento td ON td.id_tipo_documento = u.id_tipo_documento
      LEFT JOIN roles r ON r.id_rol = u.id_rol
    `;

    if (conditions.length > 0) {
      sql += " WHERE " + conditions.join(" AND ");
    }

    const [response] = await this.pool.query(sql, params);
    return response;
  }

  async findByCredentials(correo, clave) {
    const sql = `
      SELECT 
        id_usuario, 
        nombres, 
        apellidos, 
        id_rol, 
        correo,
        estado
      FROM usuarios 
      WHERE correo = ? AND clave = ?
    `;
    const [response] = await this.pool.query(sql, [correo, clave]);
    return response[0] || null;
  }

  async getById(id) {
    const [response] = await this.pool.query(
      `SELECT 
        u.id_usuario, 
        u.nombres, 
        u.apellidos, 
        u.id_tipo_documento, 
        td.nombre AS tipo_documento,
        u.numero_documento, 
        u.fecha_nacimiento,
        u.direccion,
        u.celular, 
        u.correo,
        u.id_rol,
        r.nombre AS rol,
        u.estado
      FROM usuarios u
      LEFT JOIN tipo_documento td ON td.id_tipo_documento = u.id_tipo_documento
      LEFT JOIN roles r ON r.id_rol = u.id_rol
      WHERE u.id_usuario = ?`,
      [id]
    );

    return response[0] || null;
  }

  async create(data) {
    const [result] = await this.pool.query(
      `INSERT INTO usuarios 
        (nombres, apellidos, id_tipo_documento, numero_documento, fecha_nacimiento, direccion, celular, correo, clave, id_rol, estado) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [data.nombres, data.apellidos, data.id_tipo_documento, data.numero_documento, data.fecha_nacimiento, data.direccion, data.celular, data.correo, data.clave, data.id_rol, data.estado]
    );

    return { id_usuario: result.insertId, ...data };
  }

  async update(id, data) {
    const fields = [];
    const params = [];

    if (data.nombres !== undefined) { fields.push("nombres = ?"); params.push(data.nombres); }
    if (data.apellidos !== undefined) { fields.push("apellidos = ?"); params.push(data.apellidos); }
    if (data.id_tipo_documento !== undefined) { fields.push("id_tipo_documento = ?"); params.push(data.id_tipo_documento); }
    if (data.numero_documento !== undefined) { fields.push("numero_documento = ?"); params.push(data.numero_documento); }
    if (data.fecha_nacimiento !== undefined) { fields.push("fecha_nacimiento = ?"); params.push(data.fecha_nacimiento); }
    if (data.direccion !== undefined) { fields.push("direccion = ?"); params.push(data.direccion); }
    if (data.celular !== undefined) { fields.push("celular = ?"); params.push(data.celular); }
    if (data.correo !== undefined) { fields.push("correo = ?"); params.push(data.correo); }
    if (data.clave !== undefined) { fields.push("clave = ?"); params.push(data.clave); }
    if (data.id_rol !== undefined) { fields.push("id_rol = ?"); params.push(data.id_rol); }
    if (data.estado !== undefined) { fields.push("estado = ?"); params.push(data.estado); }

    if (fields.length === 0) throw new Error("No data provided to update");

    params.push(id);

    const sql = `UPDATE usuarios SET ${fields.join(", ")} WHERE id_usuario = ?`;
    const [result] = await this.pool.query(sql, params);

    return { affectedRows: result.affectedRows, changedRows: result.changedRows };
  }

  async delete(id) {
    const [result] = await this.pool.query("DELETE FROM usuarios WHERE id_usuario = ?", [id]);
    return { affectedRows: result.affectedRows };
  }
}

module.exports = UsuariosRepository;