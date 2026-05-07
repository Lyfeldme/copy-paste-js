function addCategory() {
    const id = nextCategoryId++;
    categories.push({ id: id, name: '', items: [] });
    renderCategories();
    updateText();
    autoSave();
}

function removeCategory(id) {
    categories = categories.filter(c => c.id !== id);
    renderCategories();
    updateText();
    autoSave();
}

function updateCategoryName(id, name) {
    const cat = categories.find(c => c.id === id);
    if (cat) { cat.name = name; updateText(); autoSave(); }
}

function addItemToCategory(catId) {
    const input = document.getElementById(`item-input-${catId}`);
    const item = input.value.trim();
    if (!item) return;
    const cat = categories.find(c => c.id === catId);
    if (cat && !cat.items.includes(item)) {
        cat.items.push(item);
        input.value = '';
        renderCategories();
        updateText();
        autoSave();
    }
}

function removeItemFromCategory(catId, idx) {
    const cat = categories.find(c => c.id === catId);
    if (cat) {
        cat.items.splice(idx, 1);
        renderCategories();
        updateText();
        autoSave();
    }
}

function renderCategories() {
    const container = document.getElementById('categoriesContainer');
    if (categories.length === 0) {
        container.innerHTML = '';
        return;
    }
    container.innerHTML = '';
    categories.forEach(cat => {
        const block = document.createElement('div');
        block.className = 'category-block';
        block.innerHTML = `
            <div class="category-header">
                <input type="text" placeholder="${currentLang === 'ru' ? 'Название категории (например: КНИГИ)' : 'Category name (e.g.: BOOKS)'}" value="${escapeHtml(cat.name)}" oninput="updateCategoryName(${cat.id}, this.value)">
                <button onclick="removeCategory(${cat.id})">✕</button>
            </div>
            <div class="category-items" id="items-${cat.id}">
                ${cat.items.map((item, idx) => `
                    <div class="tag">
                        ${escapeHtml(item)} <button onclick="removeItemFromCategory(${cat.id}, ${idx})">✕</button>
                    </div>
                `).join('')}
            </div>
            <div class="category-add-form">
                <input type="text" id="item-input-${cat.id}" placeholder="${currentLang === 'ru' ? 'добавить элемент' : 'add item'}">
                <button onclick="addItemToCategory(${cat.id})">+</button>
            </div>
        `;
        container.appendChild(block);
    });
}