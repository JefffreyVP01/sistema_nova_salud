const CategoriasService = require("../services/CategoriasService");

class CategoriasController {
  constructor() {
    this.categoriasService = new CategoriasService();
  }

  async GetAllCategorias(req, res) {
    try {
      const categorias = await this.categoriasService.getAll(req.query);
      res.json(categorias);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async GetCategoriaById(req, res) {
    try {
      const categoria = await this.categoriasService.getById(req.params.id);
      res.json(categoria);
    } catch (error) {
      const status = error.message === "Categoria not found" ? 404 : 400;
      res.status(status).json({ error: error.message });
    }
  }

  async CreateCategoria(req, res) {
    try {
      const categoria = await this.categoriasService.create(req.body);
      res.status(201).json(categoria);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async UpdateCategoria(req, res) {
    try {
      const categoria = await this.categoriasService.update(req.params.id, req.body);
      res.json(categoria);
    } catch (error) {
      const status = error.message === "Categoria not found" ? 404 : 400;
      res.status(status).json({ error: error.message });
    }
  }

  async DeleteCategoria(req, res) {
    try {
      const result = await this.categoriasService.delete(req.params.id);
      res.json(result);
    } catch (error) {
      const status = error.message === "Categoria not found" ? 404 : 400;
      res.status(status).json({ error: error.message });
    }
  }
}

module.exports = CategoriasController;