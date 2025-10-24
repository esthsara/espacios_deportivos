import api from './api';

const API_URL = '/macrodistrito';

const macrodistritoService = {
  getMacrodistritos: async () => {
    const res = await api.get(API_URL);
    return res.data;
  },
  createMacrodistrito: async (payload) => {
    const res = await api.post(API_URL, payload);
    return res.data;
  },
  updateMacrodistrito: async (id, payload) => {
    const res = await api.put(`${API_URL}/${id}`, payload);
    return res.data;
  },
  deleteMacrodistrito: async (id) => {
    const res = await api.put(`${API_URL}/${id}/eliminar`);
    return res.data;
  },
};

export default macrodistritoService;
