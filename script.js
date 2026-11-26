function updateClock() {
    const now = new Date();

a
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');


    const hourElement = document.getElementById('hour');
    const minuteElement = document.getElementById('minute');
    const secondElement = document.getElementById('second');

    if (hourElement) hourElement.textContent = hours;
    if (minuteElement) minuteElement.textContent = minutes;
    if (secondElement) secondElement.textContent = seconds;


    const day = String(now.getDate()).padStart(2, '0');
    const monthNames = [
        "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
        "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
    ];
    const month = monthNames[now.getMonth()];
    const year = now.getFullYear();


    const dayElement = document.getElementById('day');
    const monthElement = document.getElementById('month');
    const yearElement = document.getElementById('year');

    if (dayElement) dayElement.textContent = day;
    if (monthElement) monthElement.textContent = month;
    if (yearElement) yearElement.textContent = year;


    const codeHour = document.getElementById('code-hour');
    const codeMinute = document.getElementById('code-minute');
    const codeSecond = document.getElementById('code-second'); 
    const codeDay = document.getElementById('code-day');
    const codeMonth = document.getElementById('code-month');
    const codeYear = document.getElementById('code-year');


    if (codeHour) codeHour.textContent = hours;
    if (codeMinute) codeMinute.textContent = minutes;
    if (codeSecond) codeSecond.textContent = seconds; 
    if (codeDay) codeDay.textContent = day;
    if (codeMonth) codeMonth.textContent = `"${month}"`;
    if (codeYear) codeYear.textContent = year; 
}


document.addEventListener('DOMContentLoaded', () => {

    updateClock();


    setInterval(updateClock, 1000);


});
