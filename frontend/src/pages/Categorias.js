import React, { useState, useEffect } from 'react';

const Categorias = () => {
    // 1. Estado para la lista de registros y para el formulario
    const [data, setData] = useState([]);
    const [form, setForm] = useState({ id_categoria: null, nombre: '', descripcion: '', estado: true });
    const [editMode, setEditMode] = useState(false);

    // 2. Función para capturar inputs
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm({
            ...form,
            [name]: type === 'checkbox' ? checked : value
        });
    };

    // 3. Funciones (Aquí conectarás con tu carpeta API luego)
    const handleSubmit = (e) => {
        e.preventDefault();
        if (editMode) {
            console.log("Actualizando:", form);
            // Aquí irá tu fetch PUT
        } else {
            console.log("Creando:", form);
            // Aquí irá tu fetch POST
        }
        resetForm();
    };

    const handleEdit = (item) => {
        setEditMode(true);
        setForm(item); // Llena el formulario con los datos del registro
    };

    const resetForm = () => {
        setForm({ id_categoria: null, nombre: '', descripcion: '', estado: true });
        setEditMode(false);
    };

    return (
        <div>
            <h2>Administración de Categorías</h2>

            {/* FORMULARIO */}
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Nombre:</label>
                    <input type="text" name="nombre" value={form.nombre} onChange={handleChange} required />
                </div>

                <div>
                    <label>Descripción:</label>
                    <input type="text" name="descripcion" value={form.descripcion} onChange={handleChange} />
                </div>

                <div>
                    <label>Estado (Habilitado):</label>
                    <input type="checkbox" name="estado" checked={form.estado} onChange={handleChange} />
                </div>

                <button type="submit">{editMode ? 'Actualizar' : 'Guardar'}</button>
                {editMode && <button type="button" onClick={resetForm}>Cancelar</button>}
            </form>

            <hr />

            {/* TABLA */}
            <table border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Descripción</th>
                        <th>Estado</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {/* Aquí mapearás los datos que vengan del backend */}
                    {data.map((item) => (
                        <tr key={item.id_categoria}>
                            <td>{item.id_categoria}</td>
                            <td>{item.nombre}</td>
                            <td>{item.descripcion}</td>
                            <td>{item.estado ? 'Activo' : 'Inactivo'}</td>
                            <td>
                                <button onClick={() => handleEdit(item)}>Editar</button>
                                <button onClick={() => console.log("Eliminando", item.id_categoria)}>Borrar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Categorias;