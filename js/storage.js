function autoSave() {
    const data = {
        nickname: document.getElementById('nickname').value,
        header: document.getElementById('header').value,
        subheader: document.getElementById('subheader').value,
        about: document.getElementById('about').value,
        paragraphs: paragraphs,
        education: education,
        skills: skills,
        achievements: achievements,
        categories: categories,
        contacts: contacts,
        lang: currentLang
    };
    localStorage.setItem('fullResumeDraft', JSON.stringify(data));
}

function loadDraft() {
    const saved = localStorage.getItem('fullResumeDraft');
    if (saved) {
        try {
            const data = JSON.parse(saved);
            document.getElementById('nickname').value = data.nickname || '';
            document.getElementById('header').value = data.header || '';
            document.getElementById('subheader').value = data.subheader || '';
            document.getElementById('about').value = data.about || '';
            paragraphs = data.paragraphs || [];
            education = data.education || [];
            skills = data.skills || [];
            achievements = data.achievements || [];
            categories = data.categories || [];
            contacts = data.contacts || [];
            if (data.lang) {
                currentLang = data.lang;
                saveLang(data.lang);
            }
            nextParagraphId = paragraphs.length ? Math.max(...paragraphs.map(p => p.id)) + 1 : 0;
            nextEducationId = education.length ? Math.max(...education.map(e => e.id)) + 1 : 0;
            nextCategoryId = categories.length ? Math.max(...categories.map(c => c.id)) + 1 : 0;
            nextContactId = contacts.length ? Math.max(...contacts.map(c => c.id)) + 1 : 0;
            renderParagraphs();
            renderEducation();
            renderSkills();
            renderAchievements();
            renderCategories();
            renderContacts();
            updateText();
        } catch(e) {}
    }
}