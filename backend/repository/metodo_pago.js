const BaseRepository = require("./base");
const pool = require("../db");

class MetodoPagoRepository extends BaseRepository {
  constructor() {
    super();
    this.pool = pool;
  }

  async getAll(filters = {}) {
    const conditions = [];
    const params = [];

    if (filters.id_metodo_pago !== undefined) {
      conditions.push("id_metodo_pago = ?");
      params.push(filters.id_metodo_pago);
    }

    let sql = "SELECT * FROM metodo_pago";

    if (conditions.length > 0) {
      sql += " WHERE " + conditions.join(" AND ");
    }

    const [response] = await this.pool.query(sql, params);
    return response;
  }

  async getById(id) {
    const [response] = await this.pool.query(
      "SELECT * FROM metodo_pago WHERE id_metodo_pago = ?",
      [id]
    );
    return response[0] || null;
  }

  async create(data) {
    const [result] = await this.pool.query(
      "INSERT INTO metodo_pago (nombre, estado) VALUES (?, ?)",
      [data.nombre, data.estado]
    );

    return { id_metodo_pago: result.insertId, ...data };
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

    const sql = `UPDATE metodo_pago SET ${fields.join(", ")} WHERE id_metodo_pago = ?`;
    const [result] = await this.pool.query(sql, params);

    return { affectedRows: result.affectedRows, changedRows: result.changedRows };
  }

  async delete(id) {
    const [result] = await this.pool.query("DELETE FROM metodo_pago WHERE id_metodo_pago = ?", [id]);
    return { affectedRows: result.affectedRows };
  }
}

module.exports = MetodoPagoRepository;