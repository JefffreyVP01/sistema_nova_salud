const express = require("express");
const router = express.Router();
const MetodoPagoController = require("../controllers/MetodoPagoController");

const metodoPagoController = new MetodoPagoController();

router.get("/", (req, res) => metodoPagoController.GetAllMetodoPagos(req, res));
router.get("/:id", (req, res) => metodoPagoController.GetMetodoPagoById(req, res));
router.post("/", (req, res) => metodoPagoController.CreateMetodoPago(req, res));
router.put("/:id", (req, res) => metodoPagoController.UpdateMetodoPago(req, res));
router.delete("/:id", (req, res) => metodoPagoController.DeleteMetodoPago(req, res));

module.exports = router;