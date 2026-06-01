// js/api.js

// Mock de dados simulando uma resposta de API (Formato JSON)
const API_MOCK_PACIENTE = {
    nome: "MARIA SILVA PEREIRA",
    rg: "12.345.578",
    dn: "15/05/1960",
    alergias: ["Penicilina", "Derivados"]
};

const API_MOCK_MEDICACAO = {
    id: "med_9921",
    nome: "Dipirona 1g - 10:00",
    via: "Oral",
    status: "Pendente"
};

// Função assíncrona que simula a busca de dados (GET)
async function fetchDadosPaciente() {
    return new Promise((resolve) => {
        setTimeout(() => resolve(API_MOCK_PACIENTE), 500); // Simula latência de rede
    });
}

async function fetchMedicacaoHorario() {
    return new Promise((resolve) => {
        setTimeout(() => resolve(API_MOCK_MEDICACAO), 500);
    });
}

// Função assíncrona que simula o envio de dados de confirmação (POST)
async function postConfirmarAdministracao(idMedicacao) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                sucesso: true,
                timestamp: new Date().toISOString(),
                mensagem: `Medicação ${idMedicacao} confirmada no banco de dados.`
            });
        }, 800);
    });
}