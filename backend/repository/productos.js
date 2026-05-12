// repository/productos.js
const BaseRepository = require("./base");
const pool = require("../db");

class ProductosRepository extends BaseRepository {
  constructor() {
    super();
    this.pool = pool;
  }

  async getAll(filters = {}) {
    const conditions = [];
    const params = [];

    if (filters.id_producto !== undefined) {
      conditions.push("p.id_producto = ?");
      params.push(filters.id_producto);
    }

    if (filters.nombre) {
      conditions.push("p.nombre LIKE ?");
      params.push(`%${filters.nombre}%`);
    }

    if (filters.categoria !== undefined) {
      conditions.push("p.id_categoria = ?");
      params.push(filters.categoria);
    }

    let sql = `
      SELECT 
        p.id_producto, 
        p.nombre, 
        p.descripcion, 
        p.precio_venta, 
        p.stock_actual, 
        p.stock_minimo, 
        p.id_categoria,
        c.nombre AS nombre_categoria
      FROM productos p
      LEFT JOIN categorias c ON c.id_categoria = p.id_categoria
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
        p.id_producto, 
        p.nombre, 
        p.descripcion, 
        p.precio_venta, 
        p.stock_actual, 
        p.stock_minimo, 
        p.id_categoria,
        c.nombre AS nombre_categoria
      FROM productos p
      LEFT JOIN categorias c ON c.id_categoria = p.id_categoria
      WHERE p.id_producto = ?`,
      [id]
    );

    return response[0] || null;
  }

  async create(data) {
    const [result] = await this.pool.query(
      `INSERT INTO productos 
        (nombre, descripcion, precio_venta, stock_actual, stock_minimo, id_categoria) 
      VALUES (?, ?, ?, ?, ?, ?)`,
      [data.nombre, data.descripcion, data.precio_venta, data.stock_actual, data.stock_minimo, data.id_categoria]
    );

    return { id_producto: result.insertId, ...data };
  }

  async update(id, data) {
    const fields = [];
    const params = [];

    if (data.nombre !== undefined) { fields.push("nombre = ?"); params.push(data.nombre); }
    if (data.descripcion !== undefined) { fields.push("descripcion = ?"); params.push(data.descripcion); }
    if (data.precio_venta !== undefined) { fields.push("precio_venta = ?"); params.push(data.precio_venta); }
    if (data.stock_actual !== undefined) { fields.push("stock_actual = ?"); params.push(data.stock_actual); }
    if (data.stock_minimo !== undefined) { fields.push("stock_minimo = ?"); params.push(data.stock_minimo); }
    if (data.id_categoria !== undefined) { fields.push("id_categoria = ?"); params.push(data.id_categoria); }

    if (fields.length === 0) throw new Error("No data provided to update");

    params.push(id);

    const sql = `UPDATE productos SET ${fields.join(", ")} WHERE id_producto = ?`;
    const [result] = await this.pool.query(sql, params);

    return { affectedRows: result.affectedRows, changedRows: result.changedRows };
  }

  async delete(id) {
    const [result] = await this.pool.query("DELETE FROM productos WHERE id_producto = ?", [id]);
    return { affectedRows: result.affectedRows };
  }
}

module.exports = ProductosRepository;