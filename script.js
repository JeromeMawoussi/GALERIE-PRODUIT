const toggleButton = document.getElementById('theme-toggle');
const body = document.body;

toggleButton.addEventListener('click', () => {
    body.classList.toggle('dark');
    if(body.classList.contains('dark')) {
        toggleButton.textContent = '☀️ Mode Clair';
    } else {
        toggleButton.textContent = '🌙 Mode Sombre';
    }
});
