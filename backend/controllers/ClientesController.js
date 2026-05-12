const ClientesService = require("../services/ClientesService");

class ClientesController {
  constructor() {
    this.clientesService = new ClientesService();
  }

  async GetAllClientes(req, res) {
    try {
      const clientes = await this.clientesService.getAll(req.query);
      res.json(clientes);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async GetClienteById(req, res) {
    try {
      const cliente = await this.clientesService.getById(req.params.id);
      res.json(cliente);
    } catch (error) {
      const status = error.message === "Cliente not found" ? 404 : 400;
      res.status(status).json({ error: error.message });
    }
  }

  async CreateCliente(req, res) {
    try {
      const cliente = await this.clientesService.create(req.body);
      res.status(201).json(cliente);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async UpdateCliente(req, res) {
    try {
      const cliente = await this.clientesService.update(req.params.id, req.body);
      res.json(cliente);
    } catch (error) {
      const status = error.message === "Cliente not found" ? 404 : 400;
      res.status(status).json({ error: error.message });
    }
  }

  async DeleteCliente(req, res) {
    try {
      const result = await this.clientesService.delete(req.params.id);
      res.json(result);
    } catch (error) {
      const status = error.message === "Cliente not found" ? 404 : 400;
      res.status(status).json({ error: error.message });
    }
  }
}

module.exports = ClientesController;