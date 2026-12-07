const form = document.getElementById('card-form');
const phoneList = document.getElementById('phone-list');
const addPhoneBtn = document.getElementById('add-phone');

const MAX_PHONES = 3;
const REMOVE_ICON = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12"/></svg>';

const card = {
    empty: document.getElementById('card-empty'),
    body: document.getElementById('card-body'),
    org: document.getElementById('card-org'),
    name: document.getElementById('card-name'),
    position: document.getElementById('card-position'),
    phone: document.getElementById('card-phone'),
    email: document.getElementById('card-email'),
    address: document.getElementById('card-address')
};

function syncPhoneControls() {
    const rows = phoneList.querySelectorAll('.phone-row');

    rows.forEach((row) => {
        row.querySelector('.remove-phone').hidden = rows.length === 1;
    });

    addPhoneBtn.hidden = rows.length >= MAX_PHONES;
}

function createPhoneRow() {
    const row = document.createElement('div');
    row.className = 'phone-row';

    const input = document.createElement('input');
    input.className = 'input';
    input.type = 'tel';
    input.name = 'phone';
    input.placeholder = '+7 (___) ___-__-__';
    input.setAttribute('aria-label', 'Телефон');

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'icon-btn remove-phone';
    removeBtn.setAttribute('aria-label', 'Удалить номер');
    removeBtn.innerHTML = REMOVE_ICON;

    row.append(input, removeBtn);
    return row;
}

function readStyle(target) {
    const align = form.querySelector(`.segmented[data-target="${target}"][data-type="align"] .is-active`);
    const size = form.querySelector(`.segmented[data-target="${target}"][data-type="size"] .is-active`);
    const color = form.querySelector(`.swatches[data-target="${target}"][data-type="color"] .is-active`);

    return {
        align: align ? align.dataset.align : 'center',
        size: size ? Number(size.dataset.size) : 26,
        color: color ? color.dataset.color : '#111111'
    };
}

function setText(element, value) {
    element.textContent = value;
    element.hidden = value === '';
}

addPhoneBtn.addEventListener('click', () => {
    if (phoneList.children.length >= MAX_PHONES) {
        return;
    }

    const row = createPhoneRow();
    phoneList.append(row);
    syncPhoneControls();
    row.querySelector('input').focus();
});

phoneList.addEventListener('click', (event) => {
    const removeBtn = event.target.closest('.remove-phone');

    if (!removeBtn || phoneList.children.length === 1) {
        return;
    }

    removeBtn.closest('.phone-row').remove();
    syncPhoneControls();
});

form.addEventListener('click', (event) => {
    const alignBtn = event.target.closest('.segmented__btn');

    if (alignBtn) {
        const group = alignBtn.closest('.segmented');

        group.querySelectorAll('.segmented__btn').forEach((button) => {
            const isActive = button === alignBtn;
            button.classList.toggle('is-active', isActive);
            button.setAttribute('aria-pressed', String(isActive));
        });
        return;
    }

    const swatch = event.target.closest('.swatch');

    if (swatch) {
        const group = swatch.closest('.swatches');

        group.querySelectorAll('.swatch').forEach((button) => {
            const isActive = button === swatch;
            button.classList.toggle('is-active', isActive);
            button.setAttribute('aria-pressed', String(isActive));
        });
    }
});

form.addEventListener('submit', (event) => {
    event.preventDefault();

    const org = document.getElementById('org').value.trim();
    const name = document.getElementById('fio').value.trim();
    const position = document.getElementById('position').value.trim();
    const email = document.getElementById('email').value.trim();
    const address = document.getElementById('address').value.trim();
    const showEmail = document.getElementById('show-email').checked;
    const showAddress = document.getElementById('show-address').checked;

    const phones = [...form.querySelectorAll('input[name="phone"]')]
        .map((input) => input.value.trim())
        .filter(Boolean);

    const nameStyle = readStyle('name');
    const positionStyle = readStyle('position');

    setText(card.org, org);
    setText(card.name, name);
    setText(card.position, position);

    card.name.style.textAlign = nameStyle.align;
    card.name.style.fontSize = nameStyle.size + 'px';
    card.name.style.color = nameStyle.color;

    card.position.style.textAlign = positionStyle.align;
    card.position.style.fontSize = positionStyle.size + 'px';
    card.position.style.color = positionStyle.color;

    card.phone.textContent = phones.join('\n');
    card.phone.hidden = phones.length === 0;

    card.email.textContent = showEmail ? email : '';
    card.email.hidden = !showEmail || email === '';

    card.address.textContent = showAddress ? address : '';
    card.address.hidden = !showAddress || address === '';

    const hasContent = Boolean(
        org ||
        name ||
        position ||
        phones.length ||
        (showEmail && email) ||
        (showAddress && address)
    );

    card.empty.hidden = hasContent;
    card.body.hidden = !hasContent;
});

syncPhoneControls();
