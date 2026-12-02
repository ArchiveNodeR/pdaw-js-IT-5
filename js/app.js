const PRICE_PER_TICKET = 80;
const MAX_TICKETS = 8;
const DISCOUNT_THRESHOLD = 5;
const DISCOUNT_PERCENT = 10;

const btnMinus = document.getElementById('btn-minus');
const btnPlus = document.getElementById('btn-plus');
const btnReset = document.getElementById('btn-reset');
const countDisplay = document.getElementById('ticket-count');
const totalDisplay = document.getElementById('total-display');
const msg10 = document.getElementById('msg-10');
const msgMax = document.getElementById('msg-max');

let currentCount = 0;

btnPlus.addEventListener('click', () => {
    if (currentCount < MAX_TICKETS) {
        currentCount++;
        updateUI();
    }
});

btnMinus.addEventListener('click', () => {
    if (currentCount > 0) {
        currentCount--;
        updateUI();
    }
});

btnReset.addEventListener('click', () => {
    currentCount = 0;
    updateUI();
});

function calculateTotalPrice(count) {
    let total = count * PRICE_PER_TICKET;
    if (count >= DISCOUNT_THRESHOLD) {
        total -= (total * DISCOUNT_PERCENT) / 100;
    }

    return total;
}


