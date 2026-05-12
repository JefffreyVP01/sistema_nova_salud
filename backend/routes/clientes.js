const express = require("express");
const router = express.Router();
const ClientesController = require("../controllers/ClientesController");

const clientesController = new ClientesController();

router.get("/", (req, res) => clientesController.GetAllClientes(req, res));
router.get("/:id", (req, res) => clientesController.GetClienteById(req, res));
router.post("/", (req, res) => clientesController.CreateCliente(req, res));
router.put("/:id", (req, res) => clientesController.UpdateCliente(req, res));
router.delete("/:id", (req, res) => clientesController.DeleteCliente(req, res));

module.exports = router;