function addAchievement() {
    const input = document.getElementById('achievementInput');
    const achievement = input.value.trim();
    if (!achievement) return;
    achievements.push(achievement);
    input.value = '';
    renderAchievements();
    updateText();
    autoSave();
}

function removeAchievement(index) {
    achievements.splice(index, 1);
    renderAchievements();
    updateText();
    autoSave();
}

function renderAchievements() {
    const container = document.getElementById('achievementsContainer');
    const counter = document.getElementById('achievementsCounter');
    container.innerHTML = '';
    achievements.forEach((ach, idx) => {
        const tag = document.createElement('div');
        tag.className = 'tag';
        tag.innerHTML = `${escapeHtml(ach)} <button onclick="removeAchievement(${idx})">✕</button>`;
        container.appendChild(tag);
    });
    counter.textContent = `${achievements.length} ${currentLang === 'ru' ? 'достижений' : 'achievements'}`;
}