const RolesService = require("../services/RolesService");

class RolesController {
  constructor() {
    this.rolesService = new RolesService();
  }

  async GetAllRoles(req, res) {
    try {
      const roles = await this.rolesService.getAll(req.query);
      res.json(roles);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async GetRolById(req, res) {
    try {
      const rol = await this.rolesService.getById(req.params.id);
      res.json(rol);
    } catch (error) {
      const status = error.message === "Rol not found" ? 404 : 400;
      res.status(status).json({ error: error.message });
    }
  }

  async CreateRol(req, res) {
    try {
      const rol = await this.rolesService.create(req.body);
      res.status(201).json(rol);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async UpdateRol(req, res) {
    try {
      const rol = await this.rolesService.update(req.params.id, req.body);
      res.json(rol);
    } catch (error) {
      const status = error.message === "Rol not found" ? 404 : 400;
      res.status(status).json({ error: error.message });
    }
  }

  async DeleteRol(req, res) {
    try {
      const result = await this.rolesService.delete(req.params.id);
      res.json(result);
    } catch (error) {
      const status = error.message === "Rol not found" ? 404 : 400;
      res.status(status).json({ error: error.message });
    }
  }
}

module.exports = RolesController;