const BaseRepository = require("./base");
const pool = require("../db");

class ClientesRepository extends BaseRepository {
  constructor() {
    super();
    this.pool = pool;
  }

  async getAll(filters = {}) {
    const conditions = [];
    const params = [];

    if (filters.id_cliente !== undefined) {
      conditions.push("c.id_cliente = ?");
      params.push(filters.id_cliente);
    }

    if (filters.numero_documento) {
      conditions.push("c.numero_documento = ?");
      params.push(filters.numero_documento);
    }

    let sql = `
      SELECT 
        c.id_cliente, 
        c.nombres, 
        c.apellidos, 
        c.id_tipo_documento, 
        td.nombre AS tipo_documento,
        c.numero_documento, 
        c.celular, 
        c.correo
      FROM clientes c
      LEFT JOIN tipo_documento td ON td.id_tipo_documento = c.id_tipo_documento
    `;

    if (conditions.length > 0) {
      sql += " WHERE " + conditions.join(" AND ");
    }

    const [response] = await this.pool.query(sql, params);
    return response;
  }

  async getById(id) {
    const [response] = await this.pool.query(
      `SELECT 
        c.id_cliente, 
        c.nombres, 
        c.apellidos, 
        c.id_tipo_documento, 
        td.nombre AS tipo_documento,
        c.numero_documento, 
        c.celular, 
        c.correo
      FROM clientes c
      LEFT JOIN tipo_documento td ON td.id_tipo_documento = c.id_tipo_documento
      WHERE c.id_cliente = ?`,
      [id]
    );

    return response[0] || null;
  }

  async create(data) {
    const [result] = await this.pool.query(
      `INSERT INTO clientes 
        (nombres, apellidos, id_tipo_documento, numero_documento, celular, correo) 
      VALUES (?, ?, ?, ?, ?, ?)`,
      [data.nombres, data.apellidos, data.id_tipo_documento, data.numero_documento, data.celular, data.correo]
    );

    return { id_cliente: result.insertId, ...data };
  }

  async update(id, data) {
    const fields = [];
    const params = [];

    if (data.nombres !== undefined) { fields.push("nombres = ?"); params.push(data.nombres); }
    if (data.apellidos !== undefined) { fields.push("apellidos = ?"); params.push(data.apellidos); }
    if (data.id_tipo_documento !== undefined) { fields.push("id_tipo_documento = ?"); params.push(data.id_tipo_documento); }
    if (data.numero_documento !== undefined) { fields.push("numero_documento = ?"); params.push(data.numero_documento); }
    if (data.celular !== undefined) { fields.push("celular = ?"); params.push(data.celular); }
    if (data.correo !== undefined) { fields.push("correo = ?"); params.push(data.correo); }

    if (fields.length === 0) throw new Error("No data provided to update");

    params.push(id);

    const sql = `UPDATE clientes SET ${fields.join(", ")} WHERE id_cliente = ?`;
    const [result] = await this.pool.query(sql, params);

    return { affectedRows: result.affectedRows, changedRows: result.changedRows };
  }

  async delete(id) {
    const [result] = await this.pool.query("DELETE FROM clientes WHERE id_cliente = ?", [id]);
    return { affectedRows: result.affectedRows };
  }
}

module.exports = ClientesRepository;