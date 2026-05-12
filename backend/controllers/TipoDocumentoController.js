const TipoDocumentoService = require("../services/TipoDocumentoService");

class TipoDocumentoController {
  constructor() {
    this.tipoDocumentoService = new TipoDocumentoService();
  }

  async GetAllTipoDocumentos(req, res) {
    try {
      const documentos = await this.tipoDocumentoService.getAll(req.query);
      res.json(documentos);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async GetTipoDocumentoById(req, res) {
    try {
      const documento = await this.tipoDocumentoService.getById(req.params.id);
      res.json(documento);
    } catch (error) {
      const status = error.message === "Tipo de Documento not found" ? 404 : 400;
      res.status(status).json({ error: error.message });
    }
  }

  async CreateTipoDocumento(req, res) {
    try {
      const documento = await this.tipoDocumentoService.create(req.body);
      res.status(201).json(documento);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async UpdateTipoDocumento(req, res) {
    try {
      const documento = await this.tipoDocumentoService.update(req.params.id, req.body);
      res.json(documento);
    } catch (error) {
      const status = error.message === "Tipo de Documento not found" ? 404 : 400;
      res.status(status).json({ error: error.message });
    }
  }

  async DeleteTipoDocumento(req, res) {
    try {
      const result = await this.tipoDocumentoService.delete(req.params.id);
      res.json(result);
    } catch (error) {
      const status = error.message === "Tipo de Documento not found" ? 404 : 400;
      res.status(status).json({ error: error.message });
    }
  }
}

module.exports = TipoDocumentoController;