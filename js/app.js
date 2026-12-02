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

function updateUI() {

    countDisplay.textContent = currentCount;
    const totalPrice = calculateTotalPrice(currentCount);
    totalDisplay.textContent = `${totalPrice}`;

    if (currentCount === 0) {
        btnMinus.classList.add('disabled');
        btnMinus.classList.remove('active');
        btnMinus.disabled = true;
    } else {
        btnMinus.classList.remove('disabled');
        btnMinus.classList.add('active');
        btnMinus.disabled = false;
    }

    if (currentCount === MAX_TICKETS) {
        btnPlus.classList.add('disabled');
        btnPlus.classList.remove('active');
        btnPlus.disabled = true;
    } else {
        btnPlus.classList.remove('disabled');
        btnPlus.classList.add('active');
        btnPlus.disabled = false;
    }

    if (currentCount >= DISCOUNT_THRESHOLD) {
        msg10.style.display = 'block';
    } else {
        msg10.style.display = 'none';
    }

    if (currentCount >= MAX_TICKETS) {
        msgMax.style.display = 'block';
    } else {
        msgMax.style.display = 'none';
    }

}