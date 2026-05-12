// controllers/ProductosController.js
const ProductosService = require("../services/ProductosService");

class ProductosController {
  constructor() {
    this.productosService = new ProductosService();
  }

  async GetAllProductos(req, res) {
    try {
      const productos = await this.productosService.getAll(req.query);
      res.json(productos);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async GetProductoById(req, res) {
    try {
      const producto = await this.productosService.getById(req.params.id);
      res.json(producto);
    } catch (error) {
      const status = error.message === "Producto not found" ? 404 : 400;
      res.status(status).json({ error: error.message });
    }
  }

  async CreateProducto(req, res) {
    try {
      const producto = await this.productosService.create(req.body);
      res.status(201).json(producto);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async UpdateProducto(req, res) {
    try {
      const producto = await this.productosService.update(req.params.id, req.body);
      res.json(producto);
    } catch (error) {
      const status = error.message === "Producto not found" ? 404 : 400;
      res.status(status).json({ error: error.message });
    }
  }

  async DeleteProducto(req, res) {
    try {
      const result = await this.productosService.delete(req.params.id);
      res.json(result);
    } catch (error) {
      const status = error.message === "Producto not found" ? 404 : 400;
      res.status(status).json({ error: error.message });
    }
  }
}

module.exports = ProductosController;