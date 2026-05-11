const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 3000;

// middleware
app.use(cors());
app.use(express.json()); // para que el servidor entienda el formato json de react

// importar los archivos de las rutas
const rolesRoutes = require("./routes/roles");
const tipoDocRoutes = require("./routes/tipo_documento");
const categoriasRoutes = require("./routes/categorias");
const usuariosRoutes = require("./routes/usuarios");
const clientesRoutes = require("./routes/clientes");
const productosRoutes = require("./routes/productos");
const ventasRoutes = require("./routes/ventas");
const detalleVentasRoutes = require("./routes/detalle_ventas");
const metodoPagoRoutes = require("./routes/metodo_pago");

// registrarrrutas
app.use("/roles", rolesRoutes);
app.use("/tipos-documento", tipoDocRoutes);
app.use("/categorias", categoriasRoutes);
app.use("/usuarios", usuariosRoutes);
app.use("/clientes", clientesRoutes);
app.use("/productos", productosRoutes);
app.use("/ventas", ventasRoutes);
app.use("/detalle-ventas", detalleVentasRoutes);
app.use("/metodos-pago", metodoPagoRoutes);

// ruta raiz prueba
app.get("/", (req, res) => {
    res.send("API de Sistema Nova Salud funcionando correctamente");
});

// iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor de la Botica escuchando en http://localhost:${PORT}`);
});