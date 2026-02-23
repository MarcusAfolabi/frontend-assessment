document.addEventListener('DOMContentLoaded', () => {
    const setupToggle = (cardId, descId) => {
        const card = document.getElementById(cardId);
        const desc = document.getElementById(descId);
        card.addEventListener('click', () => {
            desc.classList.toggle('d-none');
        });
    };

    setupToggle('foundationToggle', 'foundationDesc');
    setupToggle('economyToggle', 'economyDesc');
});