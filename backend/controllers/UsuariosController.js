const UsuariosService = require("../services/UsuariosService");

class UsuariosController {
  constructor() {
    this.usuariosService = new UsuariosService();
  }

  async GetAllUsuarios(req, res) {
    try {
      const usuarios = await this.usuariosService.getAll(req.query);
      res.json(usuarios);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async Login(req, res) {
    try {
      const { correo, clave } = req.body;
      const usuario = await this.usuariosService.login(correo, clave);
      res.json(usuario);
    } catch (error) {
      const status = error.message === "Credenciales incorrectas" ? 401 : 400;
      res.status(status).json({ error: error.message });
    }
  }

  async GetUsuarioById(req, res) {
    try {
      const usuario = await this.usuariosService.getById(req.params.id);
      res.json(usuario);
    } catch (error) {
      const status = error.message === "Usuario not found" ? 404 : 400;
      res.status(status).json({ error: error.message });
    }
  }

  async CreateUsuario(req, res) {
    try {
      const usuario = await this.usuariosService.create(req.body);
      res.status(201).json(usuario);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async UpdateUsuario(req, res) {
    try {
      const usuario = await this.usuariosService.update(req.params.id, req.body);
      res.json(usuario);
    } catch (error) {
      const status = error.message === "Usuario not found" ? 404 : 400;
      res.status(status).json({ error: error.message });
    }
  }

  async DeleteUsuario(req, res) {
    try {
      const result = await this.usuariosService.delete(req.params.id);
      res.json(result);
    } catch (error) {
      const status = error.message === "Usuario not found" ? 404 : 400;
      res.status(status).json({ error: error.message });
    }
  }
}

module.exports = UsuariosController;