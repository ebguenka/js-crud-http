const URL_BASE = "http://localhost:3000"  // Don't Repeat Yourself (Não crie código repetitivo)

const api = {
    async buscarPensamentos() {
        try {
            const response = await fetch(`${URL_BASE}/pensamentos`) // o fetch realiza um GET por padrão,não precisamos explicitar
            return await response.json()
        }
        catch {
            alert('Erro ao buscar pensamentos')
            throw error
        }
    },

   async salvarPensamentos(pensamento) {
        try {
            const response = await fetch(`${URL_BASE}/pensamentos`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json" //Content-Type, informa o tipo de conteúdo que estamos enviando nessa requisição, conteúdo em JSON.
                },
                body: JSON.stringify(pensamento) //Converterá o objeto JavaScript, para o formato de string JSON
            })
            return await response.json()
        }
        catch {
            alert('Erro ao salvar pensamento')
            throw error
        }
    },

    async buscarPensamentosPorId(id) {
        try {
            const response = await fetch(`${URL_BASE}/pensamentos/${id}`)
            return await response.json()
        }
        catch {
            alert('Erro ao buscar pensamento')
            throw error
        }
    },

    async editarPensamento(pensamento) {
        try {
            const response = await fetch(`${URL_BASE}/pensamentos/${pensamento.id}`, {
                method: "PUT",
                headers: {
                    "Content-type": "application/json"
                },
                body: JSON.stringify(pensamento)
            })
            return await response.json()
        }
        catch {
            alert('erro ao editar pensamento')
            throw error
        }
    },
    async excluirPensamento(id) {
        try {
            const response = await fetch(`${URL_BASE}/pensamentos/${id}`, {
                method: "DELETE",
            })
        }
        catch {
            alert('erro ao excluir um pensamento')
            throw error
        }
    }
}

export default api;
