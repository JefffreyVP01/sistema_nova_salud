const VentasService = require("../services/VentasService");

class VentasController {
  constructor() {
    this.ventasService = new VentasService();
  }

  async GetAllVentas(req, res) {
    try {
      const ventas = await this.ventasService.getAll(req.query);
      res.json(ventas);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async GetVentaById(req, res) {
    try {
      const venta = await this.ventasService.getById(req.params.id);
      res.json(venta);
    } catch (error) {
      const status = error.message === "Venta not found" ? 404 : 400;
      res.status(status).json({ error: error.message });
    }
  }

  async CreateVenta(req, res) {
    try {
      const venta = await this.ventasService.create(req.body);
      res.status(201).json(venta);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async UpdateVenta(req, res) {
    try {
      const venta = await this.ventasService.update(req.params.id, req.body);
      res.json(venta);
    } catch (error) {
      const status = error.message === "Venta not found" ? 404 : 400;
      res.status(status).json({ error: error.message });
    }
  }

  async DeleteVenta(req, res) {
    try {
      const result = await this.ventasService.delete(req.params.id);
      res.json(result);
    } catch (error) {
      const status = error.message === "Venta not found" ? 404 : 400;
      res.status(status).json({ error: error.message });
    }
  }
}

module.exports = VentasController;