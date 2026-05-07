function updateUILang() {
    const t = translations[currentLang];
    document.getElementById('mainTitle').textContent = t.mainTitle;
    document.getElementById('basicTitle').textContent = t.basicTitle;
    document.getElementById('nicknameLabel').textContent = t.nicknameLabel;
    document.getElementById('headerLabel').textContent = t.headerLabel;
    document.getElementById('subheaderLabel').textContent = t.subheaderLabel;
    document.getElementById('aboutLabel').textContent = t.aboutLabel;
    document.getElementById('paragraphsTitle').textContent = t.paragraphsTitle;
    document.getElementById('addParagraphBtn').textContent = t.addParagraphBtn;
    document.getElementById('educationTitle').textContent = t.educationTitle;
    document.getElementById('addEducationBtn').textContent = t.addEducationBtn;
    document.getElementById('skillsTitle').textContent = t.skillsTitle;
    document.getElementById('addSkillBtn').textContent = t.addSkillBtn;
    document.getElementById('achievementsTitle').textContent = t.achievementsTitle;
    document.getElementById('addAchievementBtn').textContent = t.addAchievementBtn;
    document.getElementById('interestsTitle').textContent = t.interestsTitle;
    document.getElementById('addCategoryBtn').textContent = t.addCategoryBtn;
    document.getElementById('contactsTitle').textContent = t.contactsTitle;
    document.getElementById('addContactBtn').textContent = t.addContactBtn;
    document.getElementById('copyBtn').textContent = t.copyBtn;
    document.getElementById('clearBtn').textContent = t.clearBtn;
    document.getElementById('outputTitle').textContent = t.outputTitle;
    document.getElementById('footerText').textContent = t.footerText;
    
    // Обновляем пустое сообщение
    const emptyMsgSpan = document.getElementById('emptyMsg');
    if (emptyMsgSpan) {
        emptyMsgSpan.textContent = t.emptyMsg;
    }
    
    updateText();
}

function setLang(lang) {
    currentLang = lang;
    saveLang(lang);
    updateUILang();
    autoSave();
}

function clearAllData() {
    const confirmMsg = translations[currentLang].clearConfirm;
    
    if (!confirm(confirmMsg)) return;
    
    // Очищаем основные поля
    document.getElementById('nickname').value = '';
    document.getElementById('header').value = '';
    document.getElementById('subheader').value = '';
    document.getElementById('about').value = '';
    
    // Очищаем массивы данных
    paragraphs = [];
    education = [];
    skills = [];
    achievements = [];
    categories = [];
    contacts = [];
    
    // Сбрасываем ID счётчики
    nextParagraphId = 0;
    nextEducationId = 0;
    nextCategoryId = 0;
    nextContactId = 0;
    
    // Очищаем контейнеры
    const containers = ['paragraphsContainer', 'educationContainer', 'skillsContainer', 'achievementsContainer', 'categoriesContainer', 'contactsContainer'];
    containers.forEach(id => {
        const container = document.getElementById(id);
        if (container) container.innerHTML = '';
    });
    
    // Очищаем поля ввода
    document.getElementById('skillInput').value = '';
    document.getElementById('achievementInput').value = '';
    
    // Сбрасываем счётчики
    document.getElementById('skillsCounter').textContent = currentLang === 'ru' ? '0 навыков' : '0 skills';
    document.getElementById('achievementsCounter').textContent = currentLang === 'ru' ? '0 достижений' : '0 achievements';
    
    // Очищаем localStorage
    localStorage.removeItem('fullResumeDraft');
    
    // Обновляем отображение
    updateText();
    
    alert(currentLang === 'ru' ? '✓ Все данные очищены' : '✓ All data cleared');
}

// Функция для ручного обновления текста (для отладки)
function refreshText() {
    updateText();
}

// Слушатели событий
document.addEventListener('DOMContentLoaded', function() {
    // Поля ввода
    const fields = ['nickname', 'header', 'subheader', 'about'];
    fields.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener('input', function() {
                updateText();
                autoSave();
            });
        }
    });
    
    // Поля навыков и достижений
    const skillInput = document.getElementById('skillInput');
    const achievementInput = document.getElementById('achievementInput');
    
    if (skillInput) {
        skillInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') addSkill();
        });
    }
    
    if (achievementInput) {
        achievementInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') addAchievement();
        });
    }
});

// Делаем функции глобальными
window.updateText = updateText;
window.addParagraph = addParagraph;
window.addEducation = addEducation;
window.addSkill = addSkill;
window.addAchievement = addAchievement;
window.addCategory = addCategory;
window.addContact = addContact;
window.copyTextOnly = copyTextOnly;
window.clearAllData = clearAllData;
window.setLang = setLang;
window.setTheme = setTheme;
window.refreshText = refreshText;

// Инициализация
loadTheme();
loadDraft();
updateUILang();
updateText();

console.log('App initialized successfully');