const BASE_URL = 'http://localhost:3000/api';

export const api = {
    get: async (endpoint) => {
        const res = await fetch(`${BASE_URL}/${endpoint}`);
        if (!res.ok) throw new Error(await res.text());
        return await res.json();
    },
    post: async (endpoint, data) => {
        const res = await fetch(`${BASE_URL}/${endpoint}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error(await res.text());
        return await res.json();
    },
    put: async (endpoint, id, data) => {
        const res = await fetch(`${BASE_URL}/${endpoint}/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error(await res.text());
        return await res.json();
    },
    delete: async (endpoint, id) => {
        const res = await fetch(`${BASE_URL}/${endpoint}/${id}`, {
            method: 'DELETE'
        });
        if (!res.ok) throw new Error(await res.text());
        return await res.json();
    }
};