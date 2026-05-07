function updateText() {
    console.log('updateText called');
    
    const nickname = document.getElementById('nickname').value;
    const header = document.getElementById('header').value;
    const subheader = document.getElementById('subheader').value;
    const about = document.getElementById('about').value;

    let text = '';

    if (nickname) {
        text += nickname.toUpperCase() + '\n';
        text += '='.repeat(nickname.length) + '\n\n';
    }
    if (header) {
        text += header + '\n';
        text += '-'.repeat(header.length) + '\n\n';
    }
    if (subheader) text += subheader + '\n\n';
    if (about) text += (translations[currentLang]?.aboutText || 'О СЕБЕ:') + '\n' + about + '\n\n';

    for (let p of paragraphs) {
        if (p.content && p.content.trim()) {
            if (p.name && p.name.trim()) text += p.name.toUpperCase() + ':\n';
            text += p.content + '\n\n';
        }
    }

    let hasEducation = false;
    for (let e of education) {
        if ((e.name && e.name.trim()) || (e.description && e.description.trim())) {
            if (!hasEducation) {
                text += (translations[currentLang]?.educationText || 'ОБРАЗОВАНИЕ:') + '\n';
                hasEducation = true;
            }
            if (e.name && e.name.trim()) text += `  • ${e.name}\n`;
            if (e.description && e.description.trim()) text += `    ${e.description}\n`;
            text += '\n';
        }
    }

    if (skills.length > 0) {
    text += translations[currentLang].skillsText + ' ';
    text += skills.join(', ');
    text += '\n\n';
}

    if (achievements.length > 0) {
        text += (translations[currentLang]?.achievementsText || 'ДОСТИЖЕНИЯ:') + '\n';
        achievements.forEach(a => text += `  • ${a}\n`);
        text += '\n';
    }

    for (let cat of categories) {
    if (cat.items.length > 0 && cat.name.trim()) {
        text += cat.name.toUpperCase() + ': ';
        text += cat.items.join(', ');
        text += '\n\n';
    }
}

    let hasContacts = false;
    for (let c of contacts) {
        if (c.value && c.value.trim()) {
            if (!hasContacts) {
                text += (translations[currentLang]?.contactsText || 'КОНТАКТЫ:') + '\n';
                hasContacts = true;
            }
            const typeLabel = (c.type && c.type.trim()) ? c.type.trim().toUpperCase() : (translations[currentLang]?.contactLabel || 'КОНТАКТ');
            text += `  ${typeLabel}: ${c.value}\n`;
        }
    }
    if (hasContacts) text += '\n';

    // Обновляем отображение
    const outputDiv = document.getElementById('outputText');
    
    if (!text) {
        const emptyMsgSpan = document.getElementById('emptyMsg');
        if (emptyMsgSpan) {
            emptyMsgSpan.style.display = 'inline';
            emptyMsgSpan.textContent = translations[currentLang]?.emptyMsg || '* здесь появится текст, который вы вводите слева *';
            outputDiv.innerHTML = '';
            outputDiv.appendChild(emptyMsgSpan);
        } else {
            outputDiv.innerHTML = '<span class="empty-message">' + (translations[currentLang]?.emptyMsg || '* здесь появится текст, который вы вводите слева *') + '</span>';
        }
    } else {
        const emptyMsgSpan = document.getElementById('emptyMsg');
        if (emptyMsgSpan) {
            emptyMsgSpan.style.display = 'none';
        }
        outputDiv.innerHTML = text.replace(/\n/g, '<br>');
    }
    
    console.log('Text updated, length:', text.length);
}

function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function copyTextOnly() {
    const nickname = document.getElementById('nickname').value;
    const header = document.getElementById('header').value;
    const subheader = document.getElementById('subheader').value;
    const about = document.getElementById('about').value;

    let text = '';

    if (nickname) {
        text += nickname.toUpperCase() + '\n' + '='.repeat(nickname.length) + '\n\n';
    }
    if (header) text += header + '\n' + '-'.repeat(header.length) + '\n\n';
    if (subheader) text += subheader + '\n\n';
    if (about) text += (translations[currentLang]?.aboutText || 'О СЕБЕ:') + '\n' + about + '\n\n';

    for (let p of paragraphs) {
        if (p.content && p.content.trim()) {
            if (p.name && p.name.trim()) text += p.name.toUpperCase() + ':\n';
            text += p.content + '\n\n';
        }
    }

    let hasEducation = false;
    for (let e of education) {
        if ((e.name && e.name.trim()) || (e.description && e.description.trim())) {
            if (!hasEducation) { text += (translations[currentLang]?.educationText || 'ОБРАЗОВАНИЕ:') + '\n'; hasEducation = true; }
            if (e.name && e.name.trim()) text += `  • ${e.name}\n`;
            if (e.description && e.description.trim()) text += `    ${e.description}\n`;
            text += '\n';
        }
    }

    if (skills.length) text += (translations[currentLang]?.skillsText || 'ПРОФЕССИОНАЛЬНЫЕ НАВЫКИ:') + '\n' + skills.map(s => `  • ${s}`).join('\n') + '\n\n';
    if (achievements.length) text += (translations[currentLang]?.achievementsText || 'ДОСТИЖЕНИЯ:') + '\n' + achievements.map(a => `  • ${a}`).join('\n') + '\n\n';

    for (let cat of categories) {
        if (cat.items && cat.items.length && cat.name && cat.name.trim()) {
            text += cat.name.toUpperCase() + ':\n' + cat.items.map(i => `  • ${i}`).join('\n') + '\n\n';
        }
    }

    let hasContacts = false;
    for (let c of contacts) {
        if (c.value && c.value.trim()) {
            if (!hasContacts) { text += (translations[currentLang]?.contactsText || 'КОНТАКТЫ:') + '\n'; hasContacts = true; }
            const typeLabel = (c.type && c.type.trim()) ? c.type.trim().toUpperCase() : (translations[currentLang]?.contactLabel || 'КОНТАКТ');
            text += `  ${typeLabel}: ${c.value}\n`;
        }
    }

    if (!text) { alert(translations[currentLang]?.emptyMsg || 'Нет текста для копирования'); return; }
    navigator.clipboard.writeText(text).then(() => alert(translations[currentLang] === 'ru' ? '✓ Текст скопирован' : '✓ Text copied'));
}