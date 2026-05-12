const BaseRepository = require("./base");
const pool = require("../db");

class CategoriasRepository extends BaseRepository {
  constructor() {
    super();
    this.pool = pool;
  }

  async getAll(filters = {}) {
    const conditions = [];
    const params = [];

    if (filters.id_categoria !== undefined) {
      conditions.push("id_categoria = ?");
      params.push(filters.id_categoria);
    }

    let sql = "SELECT * FROM categorias";

    if (conditions.length > 0) {
      sql += " WHERE " + conditions.join(" AND ");
    }

    const [response] = await this.pool.query(sql, params);
    return response;
  }

  async getById(id) {
    const [response] = await this.pool.query(
      "SELECT * FROM categorias WHERE id_categoria = ?",
      [id]
    );
    return response[0] || null;
  }

  async create(data) {
    const [result] = await this.pool.query(
      "INSERT INTO categorias (nombre, descripcion, estado) VALUES (?, ?, ?)",
      [data.nombre, data.descripcion, data.estado]
    );

    return { id_categoria: result.insertId, ...data };
  }

  async update(id, data) {
    const fields = [];
    const params = [];

    if (data.nombre !== undefined) {
      fields.push("nombre = ?");
      params.push(data.nombre);
    }

    if (data.descripcion !== undefined) {
      fields.push("descripcion = ?");
      params.push(data.descripcion);
    }

    if (data.estado !== undefined) {
      fields.push("estado = ?");
      params.push(data.estado);
    }

    if (fields.length === 0) {
      throw new Error("No data provided to update");
    }

    params.push(id);

    const sql = `UPDATE categorias SET ${fields.join(", ")} WHERE id_categoria = ?`;
    const [result] = await this.pool.query(sql, params);

    return { affectedRows: result.affectedRows, changedRows: result.changedRows };
  }

  async delete(id) {
    const [result] = await this.pool.query("DELETE FROM categorias WHERE id_categoria = ?", [id]);
    return { affectedRows: result.affectedRows };
  }
}

module.exports = CategoriasRepository;