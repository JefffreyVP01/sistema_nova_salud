const express = require("express");
const router = express.Router();
const CategoriasController = require("../controllers/CategoriasController");

const categoriasController = new CategoriasController();

router.get("/", (req, res) => categoriasController.GetAllCategorias(req, res));
router.get("/:id", (req, res) => categoriasController.GetCategoriaById(req, res));
router.post("/", (req, res) => categoriasController.CreateCategoria(req, res));
router.put("/:id", (req, res) => categoriasController.UpdateCategoria(req, res));
router.delete("/:id", (req, res) => categoriasController.DeleteCategoria(req, res));

module.exports = router;