// =========================================================
// SALÃO - JS DO FORMULÁRIO DE AGENDAMENTO
// =========================================================

function cadastrarAgendamento() {

    // ---------------------------------------------------
    // 1. CAPTURA DOS DADOS DO FORMULÁRIO
    // ---------------------------------------------------
    const nome = document.getElementById("nome").value.trim();
    const profissional = document.getElementById("profissional").value;

    const sexoSelecionado = document.querySelector('input[name="sexo"]:checked');
    const sexo = sexoSelecionado ? sexoSelecionado.value : "";

    const servicosSelecionados = document.querySelectorAll(".serv:checked");
    const servicos = Array.from(servicosSelecionados).map(function (item) {
        return item.value;
    });

    const data = document.getElementById("data").value; // formato yyyy-mm-dd
    const horario = document.getElementById("horario").value;

    const areaResultado = document.getElementById("resultado");

    // ---------------------------------------------------
    // 2. VALIDAÇÕES
    // ---------------------------------------------------
    if (nome === "") {
        mostrarMensagem("Por favor, informe o nome do cliente.", true);
        return;
    }

    if (sexo === "") {
        mostrarMensagem("Por favor, selecione o sexo.", true);
        return;
    }

    if (servicos.length === 0) {
        mostrarMensagem("Selecione ao menos um serviço.", true);
        return;
    }

    if (data === "") {
        mostrarMensagem("Por favor, informe a data do atendimento.", true);
        return;
    }

    // Impede datas no passado
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    const dataEscolhida = new Date(data + "T00:00:00");

    if (dataEscolhida < hoje) {
        mostrarMensagem("A data do atendimento não pode ser no passado.", true);
        return;
    }

    if (horario === "") {
        mostrarMensagem("Por favor, informe o horário.", true);
        return;
    }

    // ---------------------------------------------------
    // 3. FORMATAÇÃO DA DATA (dd/mm/aaaa)
    // ---------------------------------------------------
    const [ano, mes, dia] = data.split("-");
    const dataFormatada = `${dia}/${mes}/${ano}`;

    // ---------------------------------------------------
    // 4. GRAVAÇÃO NO LOCALSTORAGE
    // ---------------------------------------------------
    localStorage.setItem("nomeCliente", nome);
    localStorage.setItem("profissional", profissional);
    localStorage.setItem("sexoCliente", sexo);
    localStorage.setItem("listaServicos", servicos.join(", "));
    localStorage.setItem("data", dataFormatada);
    localStorage.setItem("horario", horario);

    // ---------------------------------------------------
    // 5. CONFIRMAÇÃO E REDIRECIONAMENTO
    // ---------------------------------------------------
    mostrarMensagem("Agendamento realizado com sucesso! Redirecionando...", false);

    setTimeout(function () {
        window.location.href = "comprovante.html";
    }, 1200);
}

// =========================================================
// FUNÇÃO AUXILIAR - EXIBE MENSAGENS DE ERRO/SUCESSO
// =========================================================
function mostrarMensagem(texto, erro) {
    const areaResultado = document.getElementById("resultado");
    areaResultado.style.color = erro ? "#c62828" : "#2e7d32";
    areaResultado.style.fontWeight = "bold";
    areaResultado.textContent = texto;
}
