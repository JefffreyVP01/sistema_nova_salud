const BaseRepository = require("./base");
const pool = require("../db");

class VentasRepository extends BaseRepository {
  constructor() {
    super();
    this.pool = pool;
  }

  async getAll(filters = {}) {
    const conditions = [];
    const params = [];

    if (filters.id_venta !== undefined) {
      conditions.push("v.id_venta = ?");
      params.push(filters.id_venta);
    }

    if (filters.start_date) {
      conditions.push("v.fecha_venta >= ?");
      params.push(filters.start_date);
    }

    if (filters.end_date) {
      conditions.push("v.fecha_venta < DATE_ADD(?, INTERVAL 1 DAY)");
      params.push(filters.end_date);
    }

    let sql = `
      SELECT
        v.id_venta,
        v.fecha_venta,
        v.total,
        v.id_metodo_pago,
        mp.nombre AS metodo_pago,
        v.id_cliente,
        CONCAT(c.nombres, ' ', c.apellidos) AS cliente,
        v.id_usuario,
        CONCAT(u.nombres, ' ', u.apellidos) AS usuario
      FROM ventas v
      LEFT JOIN metodo_pago mp ON mp.id_metodo_pago = v.id_metodo_pago
      LEFT JOIN clientes c ON c.id_cliente = v.id_cliente
      LEFT JOIN usuarios u ON u.id_usuario = v.id_usuario
    `;

    if (conditions.length > 0) {
      sql += " WHERE " + conditions.join(" AND ");
    }

    sql += " ORDER BY v.fecha_venta DESC";

    const [response] = await this.pool.query(sql, params);
    return response;
  }

  async getById(id) {
    const [response] = await this.pool.query(
      `
      SELECT
        v.id_venta,
        v.fecha_venta,
        v.total,
        v.id_metodo_pago,
        mp.nombre AS metodo_pago,
        v.id_cliente,
        CONCAT(c.nombres, ' ', c.apellidos) AS cliente,
        v.id_usuario,
        CONCAT(u.nombres, ' ', u.apellidos) AS usuario
      FROM ventas v
      LEFT JOIN metodo_pago mp ON mp.id_metodo_pago = v.id_metodo_pago
      LEFT JOIN clientes c ON c.id_cliente = v.id_cliente
      LEFT JOIN usuarios u ON u.id_usuario = v.id_usuario
      WHERE v.id_venta = ?
      `,
      [id]
    );

    return response[0] || null;
  }

  async create(data) {
    const [result] = await this.pool.query(
      `
      INSERT INTO ventas
        (fecha_venta, total, id_metodo_pago, id_cliente, id_usuario)
      VALUES (?, ?, ?, ?, ?)
      `,
      [
        data.fecha_venta,
        data.total,
        data.id_metodo_pago,
        data.id_cliente,
        data.id_usuario,
      ]
    );

    return {
      id_venta: result.insertId,
      ...data,
    };
  }

  async update(id, data) {
    const fields = [];
    const params = [];

    if (data.fecha_venta !== undefined) {
      fields.push("fecha_venta = ?");
      params.push(data.fecha_venta);
    }

    if (data.total !== undefined) {
      fields.push("total = ?");
      params.push(data.total);
    }

    if (data.id_metodo_pago !== undefined) {
      fields.push("id_metodo_pago = ?");
      params.push(data.id_metodo_pago);
    }

    if (data.id_cliente !== undefined) {
      fields.push("id_cliente = ?");
      params.push(data.id_cliente);
    }

    if (data.id_usuario !== undefined) {
      fields.push("id_usuario = ?");
      params.push(data.id_usuario);
    }

    if (fields.length === 0) {
      throw new Error("No data provided to update");
    }

    params.push(id);

    const sql = `
      UPDATE ventas
      SET ${fields.join(", ")}
      WHERE id_venta = ?
    `;

    const [result] = await this.pool.query(sql, params);

    return {
      affectedRows: result.affectedRows,
      changedRows: result.changedRows,
    };
  }

  async delete(id) {
    const [result] = await this.pool.query(
      "DELETE FROM ventas WHERE id_venta = ?",
      [id]
    );

    return {
      affectedRows: result.affectedRows,
    };
  }
}

module.exports = VentasRepository;