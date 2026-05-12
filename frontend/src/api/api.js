const BASE_URL = 'http://localhost:3000/api'; // Asegúrate que el puerto coincida con el de tu compañero

export const api = {
    get: async (endpoint) => {
        const res = await fetch(`${BASE_URL}/${endpoint}`);
        return await res.json();
    },
    post: async (endpoint, data) => {
        const res = await fetch(`${BASE_URL}/${endpoint}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        return await res.json();
    },
    put: async (endpoint, id, data) => {
        const res = await fetch(`${BASE_URL}/${endpoint}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        return await res.json();
    },
    delete: async (endpoint, id) => {
        const res = await fetch(`${BASE_URL}/${endpoint}/${id}`, {
            method: 'DELETE'
        });
        return await res.json();
    }
};