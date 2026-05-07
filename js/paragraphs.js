function addParagraph() {
    const id = nextParagraphId++;
    paragraphs.push({ id: id, name: '', content: '' });
    renderParagraphs();
    updateText();
    autoSave();
}

function removeParagraph(id) {
    paragraphs = paragraphs.filter(p => p.id !== id);
    renderParagraphs();
    updateText();
    autoSave();
}

function updateParagraphName(id, name) {
    const p = paragraphs.find(p => p.id === id);
    if (p) { p.name = name; updateText(); autoSave(); }
}

function updateParagraphContent(id, content) {
    const p = paragraphs.find(p => p.id === id);
    if (p) { p.content = content; updateText(); autoSave(); }
}

function renderParagraphs() {
    const container = document.getElementById('paragraphsContainer');
    container.innerHTML = '';
    paragraphs.forEach(p => {
        const div = document.createElement('div');
        div.className = 'simple-item';
        div.innerHTML = `
            <input type="text" placeholder="${currentLang === 'ru' ? 'Название (например: Опыт работы)' : 'Name (e.g.: Work experience)'}" value="${escapeHtml(p.name)}" oninput="updateParagraphName(${p.id}, this.value)" style="flex: 0.4;">
            <textarea placeholder="${currentLang === 'ru' ? 'Текст...' : 'Text...'}" oninput="updateParagraphContent(${p.id}, this.value)" rows="2" style="flex: 0.6;">${escapeHtml(p.content)}</textarea>
            <button onclick="removeParagraph(${p.id})">✕</button>
        `;
        container.appendChild(div);
    });
}