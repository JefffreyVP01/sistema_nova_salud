const express = require("express");
const router = express.Router();
const RolesController = require("../controllers/RolesController");

const rolesController = new RolesController();

router.get("/", (req, res) => rolesController.GetAllRoles(req, res));
router.get("/:id", (req, res) => rolesController.GetRolById(req, res));
router.post("/", (req, res) => rolesController.CreateRol(req, res));
router.put("/:id", (req, res) => rolesController.UpdateRol(req, res));
router.delete("/:id", (req, res) => rolesController.DeleteRol(req, res));

module.exports = router;