const BaseRepository = require("./base");
const pool = require("../db");

class RolesRepository extends BaseRepository {
  constructor() {
    super();
    this.pool = pool;
  }

  async getAll(filters = {}) {
    const conditions = [];
    const params = [];

    if (filters.id_rol !== undefined) {
      conditions.push("id_rol = ?");
      params.push(filters.id_rol);
    }

    let sql = "SELECT * FROM roles";

    if (conditions.length > 0) {
      sql += " WHERE " + conditions.join(" AND ");
    }

    const [response] = await this.pool.query(sql, params);
    return response;
  }

  async getById(id) {
    const [response] = await this.pool.query(
      "SELECT * FROM roles WHERE id_rol = ?",
      [id]
    );
    return response[0] || null;
  }

  async create(data) {
    const [result] = await this.pool.query(
      "INSERT INTO roles (nombre, estado) VALUES (?, ?)",
      [data.nombre, data.estado]
    );

    return { id_rol: result.insertId, ...data };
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

    const sql = `UPDATE roles SET ${fields.join(", ")} WHERE id_rol = ?`;
    const [result] = await this.pool.query(sql, params);

    return { affectedRows: result.affectedRows, changedRows: result.changedRows };
  }

  async delete(id) {
    const [result] = await this.pool.query("DELETE FROM roles WHERE id_rol = ?", [id]);
    return { affectedRows: result.affectedRows };
  }
}

module.exports = RolesRepository;