const MetodoPagoService = require("../services/MetodoPagoService");

class MetodoPagoController {
  constructor() {
    this.metodoPagoService = new MetodoPagoService();
  }

  async GetAllMetodoPagos(req, res) {
    try {
      const metodos = await this.metodoPagoService.getAll(req.query);
      res.json(metodos);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async GetMetodoPagoById(req, res) {
    try {
      const metodo = await this.metodoPagoService.getById(req.params.id);
      res.json(metodo);
    } catch (error) {
      const status = error.message === "Metodo de Pago not found" ? 404 : 400;
      res.status(status).json({ error: error.message });
    }
  }

  async CreateMetodoPago(req, res) {
    try {
      const metodo = await this.metodoPagoService.create(req.body);
      res.status(201).json(metodo);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async UpdateMetodoPago(req, res) {
    try {
      const metodo = await this.metodoPagoService.update(req.params.id, req.body);
      res.json(metodo);
    } catch (error) {
      const status = error.message === "Metodo de Pago not found" ? 404 : 400;
      res.status(status).json({ error: error.message });
    }
  }

  async DeleteMetodoPago(req, res) {
    try {
      const result = await this.metodoPagoService.delete(req.params.id);
      res.json(result);
    } catch (error) {
      const status = error.message === "Metodo de Pago not found" ? 404 : 400;
      res.status(status).json({ error: error.message });
    }
  }
}

module.exports = MetodoPagoController;