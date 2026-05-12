const express = require("express");
const router = express.Router();
const DetalleVentasController = require("../controllers/DetalleVentasController");

const detalleVentasController = new DetalleVentasController();

router.get("/", (req, res) => detalleVentasController.GetAllDetalleVentas(req, res));
router.get("/:id", (req, res) => detalleVentasController.GetDetalleVentaById(req, res));
router.post("/", (req, res) => detalleVentasController.CreateDetalleVenta(req, res));
router.put("/:id", (req, res) => detalleVentasController.UpdateDetalleVenta(req, res));
router.delete("/:id", (req, res) => detalleVentasController.DeleteDetalleVenta(req, res));

module.exports = router;