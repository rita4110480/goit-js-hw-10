import { PREP_TIME } from './js/menu.js';

const orderForm = document.querySelector('.form');
const orderLog = document.querySelector('.order-log');

const makeOrder = (delay, shouldResolve) => {
    return new Promise((resolve, reject) => {
    setTimeout(() => {
        if (shouldResolve === true) {
            resolve(delay);
        } else {
            reject(delay);
        }
    }, delay);
});
};

function addOrderRow(drinkName) {
    const markup = document.createElement('li');

    markup.classList.add('row-pending');
    markup.textContent = `⏳ ${drinkName} · у роботі…`;
    orderLog.append(markup);

    return markup;
};

orderForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(orderForm);

    const drink = formData.get('drink');
    const state = formData.get('state');

    const delay = PREP_TIME[drink];
    const shouldResolve = state === 'fulfilled';

    const row = addOrderRow(drink);

    makeOrder(delay, shouldResolve)
        .then((value) => {
            row.classList.replace('row-pending', 'row-ok');
            row.textContent = `✅ ${drink} · готове · ${value} ms`;

        })
        .catch((error) => {
            row.classList.replace('row-pending', 'row-err');
            row.textContent = `❌ ${drink} · скасовано · ${error} ms`;
        })

        .finally(() => {
            row.textContent += ` · ${new Date().toLocaleTimeString("uk-UA")}`;
        });
});




