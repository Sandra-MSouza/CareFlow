// js/app.js

document.addEventListener("DOMContentLoaded", async () => {
    // 1. Buscar dados das "APIs"
    const paciente = await fetchDadosPaciente();
    const medicacao = await fetchMedicacaoHorario();

    // 2. Renderizar dados do Paciente na tela
    document.getElementById("paciente-nome").innerText = paciente.nome;
    document.getElementById("paciente-rg").innerText = paciente.rg;
    document.getElementById("paciente-dn").innerText = paciente.dn;

    // 3. Renderizar dados da Medicação
    document.getElementById("med-nome").innerText = medicacao.nome;
    document.getElementById("med-via").innerText = medicacao.via;
    document.getElementById("med-status").innerText = medicacao.status;

    // 4. Lógica do Botão de Confirmação
    const btnConfirmar = document.getElementById("btn-confirmar");
    
    btnConfirmar.addEventListener("click", async () => {
        // Altera o estado visual para evitar cliques duplos (redução de erro assistencial)
        btnConfirmar.innerText = "PROCESSANDO...";
        btnConfirmar.disabled = true;

        // Envia a confirmação para o "Back-end"
        const respuesta = await postConfirmarAdministracao(medicacao.id);

        if (respuesta.sucesso) {
            // Atualiza o status na tela com o retorno de sucesso
            const statusLabel = document.getElementById("med-status");
            statusLabel.innerText = "Executado";
            statusLabel.className = "status-executado";
            
            btnConfirmar.innerText = "ADMINISTRAÇÃO CONFIRMADA";
            console.log("Log de Engenharia de Dados:", respuesta);
        }
    });
}); 