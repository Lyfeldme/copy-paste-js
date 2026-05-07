function addSkill() {
    const input = document.getElementById('skillInput');
    const skill = input.value.trim();
    if (!skill) return;
    if (skills.includes(skill)) {
        alert(currentLang === 'ru' ? 'Такой навык уже добавлен' : 'Skill already added');
        return;
    }
    skills.push(skill);
    input.value = '';
    renderSkills();
    updateText();
    autoSave();
}

function removeSkill(index) {
    skills.splice(index, 1);
    renderSkills();
    updateText();
    autoSave();
}

function renderSkills() {
    const container = document.getElementById('skillsContainer');
    const counter = document.getElementById('skillsCounter');
    container.innerHTML = '';
    skills.forEach((skill, idx) => {
        const tag = document.createElement('div');
        tag.className = 'tag';
        tag.innerHTML = `${escapeHtml(skill)} <button onclick="removeSkill(${idx})">✕</button>`;
        container.appendChild(tag);
    });
    counter.textContent = `${skills.length} ${currentLang === 'ru' ? 'навыков' : 'skills'}`;
}