const DetalleVentasService = require("../services/DetalleVentasService");

class DetalleVentasController {
  constructor() {
    this.detalleVentasService = new DetalleVentasService();
  }

  async GetAllDetalleVentas(req, res) {
    try {
      const detalles = await this.detalleVentasService.getAll(req.query);
      res.json(detalles);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async GetDetalleVentaById(req, res) {
    try {
      const detalle = await this.detalleVentasService.getById(req.params.id);
      res.json(detalle);
    } catch (error) {
      const status = error.message === "DetalleVenta not found" ? 404 : 400;
      res.status(status).json({ error: error.message });
    }
  }

  async CreateDetalleVenta(req, res) {
    try {
      const detalle = await this.detalleVentasService.create(req.body);
      res.status(201).json(detalle);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async UpdateDetalleVenta(req, res) {
    try {
      const detalle = await this.detalleVentasService.update(req.params.id, req.body);
      res.json(detalle);
    } catch (error) {
      const status = error.message === "DetalleVenta not found" ? 404 : 400;
      res.status(status).json({ error: error.message });
    }
  }

  async DeleteDetalleVenta(req, res) {
    try {
      const result = await this.detalleVentasService.delete(req.params.id);
      res.json(result);
    } catch (error) {
      const status = error.message === "DetalleVenta not found" ? 404 : 400;
      res.status(status).json({ error: error.message });
    }
  }
}

module.exports = DetalleVentasController;