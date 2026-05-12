const express = require("express");
const router = express.Router();
const UsuariosController = require("../controllers/UsuariosController");

const usuariosController = new UsuariosController();

router.get("/", (req, res) => usuariosController.GetAllUsuarios(req, res));
router.post("/login", (req, res) => usuariosController.Login(req, res));
router.get("/:id", (req, res) => usuariosController.GetUsuarioById(req, res));
router.post("/", (req, res) => usuariosController.CreateUsuario(req, res));
router.put("/:id", (req, res) => usuariosController.UpdateUsuario(req, res));
router.delete("/:id", (req, res) => usuariosController.DeleteUsuario(req, res));

module.exports = router;