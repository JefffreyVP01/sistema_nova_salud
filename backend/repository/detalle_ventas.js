const BaseRepository = require("./base");
const pool = require("../db");

class DetalleVentasRepository extends BaseRepository {
  constructor() {
    super();
    this.pool = pool;
  }

  async getAll(filters = {}) {
    const conditions = [];
    const params = [];

    if (filters.id_detalle !== undefined) {
      conditions.push("dv.id_detalle = ?");
      params.push(filters.id_detalle);
    }

    if (filters.id_venta !== undefined) {
      conditions.push("dv.id_venta = ?");
      params.push(filters.id_venta);
    }

    let sql = `
      SELECT 
        dv.id_detalle, 
        dv.id_venta, 
        dv.id_producto, 
        p.nombre AS producto,
        dv.cantidad, 
        dv.precio_unitario, 
        dv.subtotal
      FROM detalle_ventas dv
      LEFT JOIN productos p ON p.id_producto = dv.id_producto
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
        dv.id_detalle, 
        dv.id_venta, 
        dv.id_producto, 
        p.nombre AS producto,
        dv.cantidad, 
        dv.precio_unitario, 
        dv.subtotal
      FROM detalle_ventas dv
      LEFT JOIN productos p ON p.id_producto = dv.id_producto
      WHERE dv.id_detalle = ?`,
      [id]
    );

    return response[0] || null;
  }

  async create(data) {
    const [result] = await this.pool.query(
      `INSERT INTO detalle_ventas 
        (id_venta, id_producto, cantidad, precio_unitario, subtotal) 
      VALUES (?, ?, ?, ?, ?)`,
      [data.id_venta, data.id_producto, data.cantidad, data.precio_unitario, data.subtotal]
    );

    return { id_detalle: result.insertId, ...data };
  }

  async update(id, data) {
    const fields = [];
    const params = [];

    if (data.id_venta !== undefined) { fields.push("id_venta = ?"); params.push(data.id_venta); }
    if (data.id_producto !== undefined) { fields.push("id_producto = ?"); params.push(data.id_producto); }
    if (data.cantidad !== undefined) { fields.push("cantidad = ?"); params.push(data.cantidad); }
    if (data.precio_unitario !== undefined) { fields.push("precio_unitario = ?"); params.push(data.precio_unitario); }
    if (data.subtotal !== undefined) { fields.push("subtotal = ?"); params.push(data.subtotal); }

    if (fields.length === 0) throw new Error("No data provided to update");

    params.push(id);

    const sql = `UPDATE detalle_ventas SET ${fields.join(", ")} WHERE id_detalle = ?`;
    const [result] = await this.pool.query(sql, params);

    return { affectedRows: result.affectedRows, changedRows: result.changedRows };
  }

  async delete(id) {
    const [result] = await this.pool.query("DELETE FROM detalle_ventas WHERE id_detalle = ?", [id]);
    return { affectedRows: result.affectedRows };
  }
}

module.exports = DetalleVentasRepository;