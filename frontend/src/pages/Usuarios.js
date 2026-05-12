import React, { useState, useEffect } from 'react';
import { api } from '../api/api';

const Usuarios = () => {
    const [usuarios, setUsuarios] = useState([]);
    const [roles, setRoles] = useState([]);
    const [tiposDoc, setTiposDoc] = useState([]);

    const [form, setForm] = useState({
        id_usuario: null,
        nombres: '',
        apellidos: '',
        id_tipo_documento: '',
        numero_documento: '',
        fecha_nacimiento: '',
        direccion: '',
        celular: '',
        correo: '',
        clave: '',
        id_rol: '',
        estado: true
    });
    const [editMode, setEditMode] = useState(false);

    const [busqueda, setBusqueda] = useState('');
    const [filtroRol, setFiltroRol] = useState('');

    useEffect(() => {
        cargarDatos();
    }, []);

    const cargarDatos = async () => {
        try {
            const [resUser, resRoles, resDocs] = await Promise.all([
                api.get('usuarios'),
                api.get('roles'),
                api.get('tipo_documento')
            ]);
            setUsuarios(resUser);
            setRoles(resRoles);
            setTiposDoc(resDocs);
        } catch (error) {
            console.error(error);
        }
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
    };

    const validarFormulario = () => {
        const { nombres, apellidos, id_tipo_documento, numero_documento, fecha_nacimiento, direccion, celular, correo, clave, id_rol } = form;

        if (!nombres.trim() || !apellidos.trim() || !id_tipo_documento || !numero_documento.trim() || !fecha_nacimiento || !direccion.trim() || !celular.trim() || !correo.trim() || !id_rol) {
            alert("Error: Todos los campos son obligatorios y no pueden estar vacíos.");
            return false;
        }

        if (!editMode && !clave.trim()) {
            alert("Error: La clave es obligatoria al registrar un nuevo usuario.");
            return false;
        }

        const tipoDocSeleccionado = tiposDoc.find(t => t.id_tipo_documento.toString() === id_tipo_documento.toString());
        const nombreDoc = tipoDocSeleccionado ? tipoDocSeleccionado.nombre.toUpperCase() : '';
        const docTrim = numero_documento.trim();

        if (nombreDoc === 'DNI') {
            if (docTrim.length !== 8 || isNaN(docTrim)) {
                alert("Error: El DNI debe contener exactamente 8 números. No se permiten letras.");
                return false;
            }
        } else if (nombreDoc === 'RUC') {
            if (docTrim.length !== 11 || isNaN(docTrim)) {
                alert("Error: El RUC debe contener exactamente 11 números. No se permiten letras.");
                return false;
            }
        } else if (nombreDoc === 'PASAPORTE') {
            if (docTrim.length < 8 || docTrim.length > 12) {
                alert("Error: El Pasaporte debe tener entre 8 y 12 caracteres.");
                return false;
            }
        }

        const celTrim = celular.trim();
        if (celTrim.length !== 9 || isNaN(celTrim) || !celTrim.startsWith('9')) {
            alert("Error: El celular debe tener exactamente 9 dígitos numéricos y empezar con '9'.");
            return false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(correo.trim())) {
            alert("Error: Ingrese un correo electrónico válido.");
            return false;
        }

        return true;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validarFormulario()) {
            return;
        }

        try {
            const payload = {
                nombres: form.nombres.trim(),
                apellidos: form.apellidos.trim(),
                id_tipo_documento: parseInt(form.id_tipo_documento, 10),
                numero_documento: form.numero_documento.trim(),
                fecha_nacimiento: form.fecha_nacimiento,
                direccion: form.direccion.trim(),
                celular: form.celular.trim(),
                correo: form.correo.trim(),
                id_rol: parseInt(form.id_rol, 10),
                estado: form.estado ? 1 : 0
            };

            if (!editMode || form.clave.trim() !== '') {
                payload.clave = form.clave;
            }

            if (editMode) {
                await api.put('usuarios', form.id_usuario, payload);
            } else {
                await api.post('usuarios', payload);
            }
            resetForm();
            cargarDatos();
        } catch (error) {
            console.error(error);
            alert("Error al procesar usuario. Verifica los datos o si el documento ya está registrado.");
        }
    };

    const handleEdit = (item) => {
        setEditMode(true);
        const fechaFormateada = item.fecha_nacimiento ? item.fecha_nacimiento.split('T')[0] : '';
        setForm({
            id_usuario: item.id_usuario,
            nombres: item.nombres,
            apellidos: item.apellidos,
            id_tipo_documento: item.id_tipo_documento,
            numero_documento: item.numero_documento,
            fecha_nacimiento: fechaFormateada,
            direccion: item.direccion || '',
            celular: item.celular || '',
            correo: item.correo || '',
            clave: '', 
            id_rol: item.id_rol,
            estado: item.estado === 1
        });
    };

    const resetForm = () => {
        setForm({
            id_usuario: null,
            nombres: '',
            apellidos: '',
            id_tipo_documento: '',
            numero_documento: '',
            fecha_nacimiento: '',
            direccion: '',
            celular: '',
            correo: '',
            clave: '',
            id_rol: '',
            estado: true
        });
        setEditMode(false);
    };

    const handleDelete = async (id) => {
        if (window.confirm("¿Estás seguro de eliminar este usuario?")) {
            try {
                await api.delete('usuarios', id);
                cargarDatos();
            } catch (error) {
                console.error(error);
            }
        }
    };

    const resultadosBusqueda = usuarios.filter(item => {
        const term = busqueda.toLowerCase();
        const coincideTexto =
            (item.nombres || '').toLowerCase().includes(term) ||
            (item.apellidos || '').toLowerCase().includes(term) ||
            (item.numero_documento || '').includes(term) ||
            (item.correo || '').toLowerCase().includes(term) ||
            (item.celular || '').includes(term);

        const coincideRol = filtroRol === '' || item.id_rol.toString() === filtroRol;

        return coincideTexto && coincideRol;
    });

    const limpiarFiltros = () => {
        setBusqueda('');
        setFiltroRol('');
    };

    return (
        <div>
            <h2 className="page-title">Gestión de Usuarios</h2>
            <form onSubmit={handleSubmit} className="admin-form" style={{ maxWidth: '100%' }} noValidate>
                <div className="form-row">
                    <div className="form-group">
                        <label>Nombres:</label>
                        <input type="text" name="nombres" value={form.nombres} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Apellidos:</label>
                        <input type="text" name="apellidos" value={form.apellidos} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Tipo de Documento:</label>
                        <select name="id_tipo_documento" value={form.id_tipo_documento} onChange={handleChange} required>
                            <option value="">Seleccione el Tipo de Documento</option>
                            {tiposDoc.map(item => <option key={item.id_tipo_documento} value={item.id_tipo_documento}>{item.nombre}</option>)}
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Número de Documento:</label>
                        <input type="text" name="numero_documento" value={form.numero_documento} onChange={handleChange} required />
                    </div>
                </div>
                <div className="form-row">
                    <div className="form-group">
                        <label>Fecha de Nacimiento:</label>
                        <input type="date" name="fecha_nacimiento" value={form.fecha_nacimiento} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Dirección:</label>
                        <input type="text" name="direccion" value={form.direccion} onChange={handleChange} />
                    </div>
                    <div className="form-group">
                        <label>Celular:</label>
                        <input type="text" name="celular" value={form.celular} onChange={handleChange} />
                    </div>
                </div>
                <div className="form-row">
                    <div className="form-group">
                        <label>Correo:</label>
                        <input type="email" name="correo" value={form.correo} onChange={handleChange} required />
                    </div>
                    <div className="form-group">
                        <label>Clave:</label>
                        <input type="password" name="clave" value={form.clave} onChange={handleChange} required={!editMode} placeholder={editMode ? "Dejar en blanco para mantener actual" : ""} />
                    </div>
                    <div className="form-group">
                        <label>Rol:</label>
                        <select name="id_rol" value={form.id_rol} onChange={handleChange} required>
                            <option value="">Seleccione el Rol</option>
                            {roles.map(item => <option key={item.id_rol} value={item.id_rol}>{item.nombre}</option>)}
                        </select>
                    </div>
                </div>
                <div className="form-row" style={{ alignItems: 'center' }}>
                    <div className="form-group check-group">
                        <label>Estado Activo:</label>
                        <input type="checkbox" name="estado" checked={form.estado} onChange={handleChange} />
                    </div>
                    <button type="submit" className="btn-save" style={{ width: '200px' }}>{editMode ? 'Actualizar Usuario' : 'Guardar Usuario'}</button>
                    {editMode && <button type="button" onClick={resetForm} className="btn-cancel" style={{ width: '150px' }}>Cancelar</button>}
                </div>
            </form>

            <hr />

            <div className="search-container">
                <input
                    type="text"
                    className="search-input"
                    placeholder="Buscar por nombres, apellidos, documento, correo, celular"
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                />
                <select
                    value={filtroRol}
                    className="search-select"
                    onChange={(e) => setFiltroRol(e.target.value)}
                >
                    <option value="">Todos los Roles</option>
                    {roles.map(item => (
                        <option key={item.id_rol} value={item.id_rol}>
                            {item.nombre}
                        </option>
                    ))}
                </select>
                <button onClick={limpiarFiltros} className="btn-cancel"> Limpiar </button>
            </div>

            <table className="main-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombres</th>
                        <th>Apellidos</th>
                        <th>Tipo Doc.</th>
                        <th>N° Documento</th>
                        <th>F. Nacimiento</th>
                        <th>Dirección</th>
                        <th>Celular</th>
                        <th>Correo</th>
                        <th>Rol</th>
                        <th>Estado</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {resultadosBusqueda.map(item => (
                        <tr key={item.id_usuario}>
                            <td>{item.id_usuario}</td>
                            <td>{item.nombres}</td>
                            <td>{item.apellidos}</td>
                            <td>{item.tipo_documento || item.id_tipo_documento}</td>
                            <td>{item.numero_documento}</td>
                            <td>{item.fecha_nacimiento ? item.fecha_nacimiento.split('T')[0] : ''}</td>
                            <td>{item.direccion}</td>
                            <td>{item.celular}</td>
                            <td>{item.correo}</td>
                            <td>{item.rol || item.id_rol}</td>
                            <td>{item.estado === 1 ? 'Activo' : 'Inactivo'}</td>
                            <td>
                                <button className="btn-edit" onClick={() => handleEdit(item)}>Editar</button>
                                <button className="btn-delete" onClick={() => handleDelete(item.id_usuario)}>Borrar</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Usuarios;