const express = require("express");
const router = express.Router();
const ProductosController = require("../controllers/ProductosController");

const productosController = new ProductosController();

router.get("/", (req, res) => productosController.GetAllProductos(req, res));
router.get("/:id", (req, res) => productosController.GetProductoById(req, res));
router.post("/", (req, res) => productosController.CreateProducto(req, res));
router.put("/:id", (req, res) => productosController.UpdateProducto(req, res));
router.delete("/:id", (req, res) => productosController.DeleteProducto(req, res));

module.exports = router;