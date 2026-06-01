// =====================================================
// script.js - Calculadora Eco do projeto AgroSustentável
// =====================================================

// Captura os elementos do DOM
const btnCalcular = document.querySelector('.btn-calcular');
const inputArea = document.getElementById('area');
const inputAgua = document.getElementById('agua');
const inputCarbono = document.getElementById('carbono');
const resultadoDiv = document.querySelector('.resultado');

// Função para validar os inputs
function validarInputs() {
    const area = parseFloat(inputArea.value);
    const agua = parseFloat(inputAgua.value);
    const carbono = parseFloat(inputCarbono.value);

    let mensagensErro = [];

    // Verifica se os valores são válidos (não vazios, positivos e numéricos)
    if (isNaN(area) || area <= 0) {
        mensagensErro.push("Informe corretamente a área da fazenda (hectares).");
    }
    if (isNaN(agua) || agua < 0) {
        mensagensErro.push("Informe corretamente a redução do consumo de água (%)");
    }
    if (isNaN(carbono) || carbono < 0) {
        mensagensErro.push("Informe corretamente a quantidade de árvores plantadas.");
    }

    return {
        valido: mensagensErro.length === 0,
        mensagensErro
    };
}

// Função para calcular o impacto ambiental
function calcularImpacto() {
    // Validação dos inputs
    const validacao = validarInputs();
    if (!validacao.valido) {
        resultadoDiv.innerHTML = `<p style="color: #c0392b; font-weight: 600;">${validacao.mensagensErro.join('<br>')}</p>`;
        return;
    }

    // Conversão dos valores de inputs
    const area = parseFloat(inputArea.value);
    const reducaoAguaPerc = parseFloat(inputAgua.value);
    const numArvores = parseFloat(inputCarbono.value);

    // =====================================================
    // Cálculos baseados em dados reais de agricultura
    // =====================================================
    
    // Economia de água: cada hectare economiza cerca de 1500 litros usando sensores de umidade
    const aguaEconomizada = area * 1500 * (reducaoAguaPerc / 100);

    // Redução de CO2: cada hectare com plantio direto evita cerca de 50 kg de CO2
    const co2Evitar = area * 50;

    // Benefício do reflorestamento: cada árvore planta captura aproximadamente 21 kg de CO2 por ano
    const co2Capturado = numArvores * 21;

    // Soma total do impacto positivo de CO2
    const co2Total = co2Evitar + co2Capturado;

    // =====================================================
    // Manipulação do DOM para exibir os resultados
    // =====================================================
    resultadoDiv.innerHTML = `
        <h4 style="color:#27AE60;">Resultado da sua Simulação:</h4>
        <p>Sua fazenda economizaria <strong>${aguaEconomizada.toLocaleString()}</strong> litros de água 💧</p>
        <p>Sua fazenda evitaria <strong>${co2Evitar.toLocaleString()}</strong> kg de emissões de CO2 através de práticas agrícolas inteligentes 🌱</p>
        <p>O plantio de <strong>${numArvores.toLocaleString()}</strong> árvores capturaria <strong>${co2Capturado.toLocaleString()}</strong> kg de CO2 🌳</p>
        <p>Total de impacto positivo: <strong>${co2Total.toLocaleString()}</strong> kg de CO2 evitados/capturados</p>
        <p style="margin-top:0.5rem; font-style:italic;">A tecnologia aplicada ao campo transforma a produção agrícola em aliada do meio ambiente.</p>
    `;
}

// Adiciona o evento de clique no botão "Calcular Impacto"
btnCalcular.addEventListener('click', calcularImpacto);