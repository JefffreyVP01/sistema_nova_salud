const express = require("express");
const router = express.Router();
const VentasController = require("../controllers/VentasController");

const ventasController = new VentasController();

router.get("/", (req, res) => ventasController.GetAllVentas(req, res));
router.get("/:id", (req, res) => ventasController.GetVentaById(req, res));
router.post("/", (req, res) => ventasController.CreateVenta(req, res));
router.put("/:id", (req, res) => ventasController.UpdateVenta(req, res));
router.delete("/:id", (req, res) => ventasController.DeleteVenta(req, res));

module.exports = router;