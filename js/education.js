function addEducation() {
    const id = nextEducationId++;
    education.push({ id: id, name: '', description: '' });
    renderEducation();
    updateText();
    autoSave();
}

function removeEducation(id) {
    education = education.filter(e => e.id !== id);
    renderEducation();
    updateText();
    autoSave();
}

function updateEducationName(id, name) {
    const e = education.find(e => e.id === id);
    if (e) { e.name = name; updateText(); autoSave(); }
}

function updateEducationDescription(id, desc) {
    const e = education.find(e => e.id === id);
    if (e) { e.description = desc; updateText(); autoSave(); }
}

function renderEducation() {
    const container = document.getElementById('educationContainer');
    container.innerHTML = '';
    education.forEach(e => {
        const div = document.createElement('div');
        div.className = 'simple-item';
        div.innerHTML = `
            <input type="text" placeholder="${currentLang === 'ru' ? 'Учебное заведение / Специальность' : 'Institution / Specialty'}" value="${escapeHtml(e.name)}" oninput="updateEducationName(${e.id}, this.value)" style="flex: 0.4;">
            <textarea placeholder="${currentLang === 'ru' ? 'Описание / Год окончания...' : 'Description / Graduation year...'}" oninput="updateEducationDescription(${e.id}, this.value)" rows="2" style="flex: 0.6;">${escapeHtml(e.description)}</textarea>
            <button onclick="removeEducation(${e.id})">✕</button>
        `;
        container.appendChild(div);
    });
}