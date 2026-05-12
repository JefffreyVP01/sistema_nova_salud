const express = require("express");
const cors = require("cors");
const rolesRoutes = require("./routes/roles");
const tipoDocRoutes = require("./routes/tipo_documento");
const categoriasRoutes = require("./routes/categorias");
const usuariosRoutes = require("./routes/usuarios");
const clientesRoutes = require("./routes/clientes");
const productosRoutes = require("./routes/productos");
const ventasRoutes = require("./routes/ventas");
const detalleVentasRoutes = require("./routes/detalle_ventas");
const metodoPagoRoutes = require("./routes/metodo_pago");

const app = express();

// APP CONFIG - MIDDLEWARE
const PORT = 3000;
app.use(cors());
app.use(express.json());

app.use("/api/roles", rolesRoutes);
app.use("/api/tipo_documento", tipoDocRoutes);
app.use("/api/categorias", categoriasRoutes);
app.use("/api/usuarios", usuariosRoutes);
app.use("/api/clientes", clientesRoutes);
app.use("/api/productos", productosRoutes);
app.use("/api/ventas", ventasRoutes);
app.use("/api/detalle_ventas", detalleVentasRoutes);
app.use("/api/metodo_pago", metodoPagoRoutes);

app.get("/", (req, res) => {
    res.send("API de Sistema Nova Salud funcionando correctamente");
});

// INICIAR SERVIDOR
app.listen(PORT, () => {
    console.log(`Servidor de la Botica escuchando en http://localhost:${PORT}`);
});