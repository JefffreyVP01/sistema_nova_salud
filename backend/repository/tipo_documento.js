const BaseRepository = require("./base");
const pool = require("../db");

class TipoDocumentoRepository extends BaseRepository {
  constructor() {
    super();
    this.pool = pool;
  }

  async getAll(filters = {}) {
    const conditions = [];
    const params = [];

    if (filters.id_tipo_documento !== undefined) {
      conditions.push("id_tipo_documento = ?");
      params.push(filters.id_tipo_documento);
    }

    let sql = "SELECT * FROM tipo_documento";

    if (conditions.length > 0) {
      sql += " WHERE " + conditions.join(" AND ");
    }

    const [response] = await this.pool.query(sql, params);
    return response;
  }

  async getById(id) {
    const [response] = await this.pool.query(
      "SELECT * FROM tipo_documento WHERE id_tipo_documento = ?",
      [id]
    );
    return response[0] || null;
  }

  async create(data) {
    const [result] = await this.pool.query(
      "INSERT INTO tipo_documento (nombre, estado) VALUES (?, ?)",
      [data.nombre, data.estado]
    );

    return { id_tipo_documento: result.insertId, ...data };
  }

  async update(id, data) {
    const fields = [];
    const params = [];

    if (data.nombre !== undefined) {
      fields.push("nombre = ?");
      params.push(data.nombre);
    }

    if (data.estado !== undefined) {
      fields.push("estado = ?");
      params.push(data.estado);
    }

    if (fields.length === 0) {
      throw new Error("No data provided to update");
    }

    params.push(id);

    const sql = `UPDATE tipo_documento SET ${fields.join(", ")} WHERE id_tipo_documento = ?`;
    const [result] = await this.pool.query(sql, params);

    return { affectedRows: result.affectedRows, changedRows: result.changedRows };
  }

  async delete(id) {
    const [result] = await this.pool.query("DELETE FROM tipo_documento WHERE id_tipo_documento = ?", [id]);
    return { affectedRows: result.affectedRows };
  }
}

module.exports = TipoDocumentoRepository;