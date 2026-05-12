const express = require("express");
const router = express.Router();
const TipoDocumentoController = require("../controllers/TipoDocumentoController");

const tipoDocumentoController = new TipoDocumentoController();

router.get("/", (req, res) => tipoDocumentoController.GetAllTipoDocumentos(req, res));
router.get("/:id", (req, res) => tipoDocumentoController.GetTipoDocumentoById(req, res));
router.post("/", (req, res) => tipoDocumentoController.CreateTipoDocumento(req, res));
router.put("/:id", (req, res) => tipoDocumentoController.UpdateTipoDocumento(req, res));
router.delete("/:id", (req, res) => tipoDocumentoController.DeleteTipoDocumento(req, res));

module.exports = router;