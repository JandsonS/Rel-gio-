// Função para atualizar o relógio principal e os valores no snippet de código
function updateClock() {
    const now = new Date();

    // Obtém e formata a hora
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    // Atualiza o relógio principal (na parte superior da tela)
    const hourElement = document.getElementById('hour');
    const minuteElement = document.getElementById('minute');
    const secondElement = document.getElementById('second');

    if (hourElement) hourElement.textContent = hours;
    if (minuteElement) minuteElement.textContent = minutes;
    if (secondElement) secondElement.textContent = seconds;

    // Obtém e formata a data
    const day = String(now.getDate()).padStart(2, '0');
    const monthNames = [
        "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
        "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
    ];
    const month = monthNames[now.getMonth()];
    const year = now.getFullYear();

    // Atualiza a exibição da data (na parte superior da tela)
    const dayElement = document.getElementById('day');
    const monthElement = document.getElementById('month');
    const yearElement = document.getElementById('year');

    if (dayElement) dayElement.textContent = day;
    if (monthElement) monthElement.textContent = month;
    if (yearElement) yearElement.textContent = year;

    // --- Atualização dos Valores no Snippet de Código ---
    // Acessa os elementos <span> dentro do bloco de código para atualização
    const codeHour = document.getElementById('code-hour');
    const codeMinute = document.getElementById('code-minute');
    const codeSecond = document.getElementById('code-second'); // Este é o elemento dos segundos no código!
    const codeDay = document.getElementById('code-day');
    const codeMonth = document.getElementById('code-month');
    const codeYear = document.getElementById('code-year');

    // Garante que os elementos existam antes de tentar atualizar seu conteúdo
    if (codeHour) codeHour.textContent = hours;
    if (codeMinute) codeMinute.textContent = minutes;
    if (codeSecond) codeSecond.textContent = seconds; // Atualiza o valor dos segundos aqui
    if (codeDay) codeDay.textContent = day;
    if (codeMonth) codeMonth.textContent = `"${month}"`; // Formata como string para parecer código
    if (codeYear) codeYear.textContent = year; // Linha corrigida: de .codeYear para .textContent
}

// Garante que o script só execute depois que todo o HTML for carregado
document.addEventListener('DOMContentLoaded', () => {
    // Chama a função uma vez para carregar os valores imediatamente ao iniciar
    updateClock();

    // Configura um intervalo para chamar a função a cada segundo (1000 milissegundos)
    setInterval(updateClock, 1000);

    // NOTA: A lógica de destaque de sintaxe foi removida deste script,
    // pois estava causando problemas visuais ao renderizar as tags HTML.
    // Se desejar destaque de sintaxe avançado, considere usar uma biblioteca dedicada
    // como highlight.js, que gerencia isso de forma mais robusta.
});
