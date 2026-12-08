const URL_BASE = "http://localhost:3000"  // Don't Repeat Yourself (Não crie código repetitivo)

const api = {
    async buscarPensamentos() {
        try {
            const response = await axios.get(`${URL_BASE}/pensamentos`) // o fetch realiza um GET por padrão,não precisamos explicitar
            return await response.data
        }
        catch {
            alert('Erro ao buscar pensamentos')
            throw error
        }
    },

   async salvarPensamentos(pensamento) {
        try {
            const response = await axios.post(`${URL_BASE}/pensamentos`, pensamento)
            return await response.data
        }
        catch {
            alert('Erro ao salvar pensamento')
            throw error
        }
    },

    async buscarPensamentosPorId(id) {
        try {
            const response = await axios.get(`${URL_BASE}/pensamentos/${id}`)
            return await response.data
        }
        catch {
            alert('Erro ao buscar pensamento')
            throw error
        }
    },

    async editarPensamento(pensamento) {
        try {
            const response = await axios.put(`${URL_BASE}/pensamentos/${pensamento.id}`, pensamento)
            return await response.data
        }
        catch {
            alert('erro ao editar pensamento')
            throw error
        }
    },
    async excluirPensamento(id) {
        try {
            const response = await axios.delete(`${URL_BASE}/pensamentos/${id}`)
        }
        catch {
            alert('erro ao excluir um pensamento')
            throw error
        }
    },
}

export default api;
