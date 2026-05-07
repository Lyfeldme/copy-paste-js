function addContact() {
    const id = nextContactId++;
    contacts.push({ id: id, type: '', value: '' });
    renderContacts();
    updateText();
    autoSave();
}

function removeContact(id) {
    contacts = contacts.filter(c => c.id !== id);
    renderContacts();
    updateText();
    autoSave();
}

function updateContactType(id, type) {
    const c = contacts.find(c => c.id === id);
    if (c) { c.type = type; updateText(); autoSave(); }
}

function updateContactValue(id, value) {
    const c = contacts.find(c => c.id === id);
    if (c) { c.value = value; updateText(); autoSave(); }
}

function renderContacts() {
    const container = document.getElementById('contactsContainer');
    container.innerHTML = '';
    contacts.forEach(c => {
        const div = document.createElement('div');
        div.className = 'simple-item';
        div.innerHTML = `
            <input type="text" placeholder="${currentLang === 'ru' ? 'Тип (Telegram, Email...)' : 'Type (Telegram, Email...)'}" value="${escapeHtml(c.type)}" oninput="updateContactType(${c.id}, this.value)" style="flex: 0.3;">
            <input type="text" placeholder="${currentLang === 'ru' ? 'Контактные данные' : 'Contact info'}" value="${escapeHtml(c.value)}" oninput="updateContactValue(${c.id}, this.value)" style="flex: 0.7;">
            <button onclick="removeContact(${c.id})">✕</button>
        `;
        container.appendChild(div);
    });
}