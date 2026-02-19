const addBtn = document.getElementById('add-btn');
const inputField = document.getElementById('input-field');
const lists = document.getElementById('lists');
const message = document.getElementById('message');

let editId = null; // কোন id edit হচ্ছে সেটা রাখবো

// Get items
const getLs = () => {
    const saveItem = localStorage.getItem('save-item');
    return saveItem ? JSON.parse(saveItem) : [];
};

// Save all items
const saveAll = (items) => {
    localStorage.setItem('save-item', JSON.stringify(items));
};

const alertMessage = (text, style) => {
    message.textContent = text;
    message.classList.add(style);
    setTimeout(() => {
        message.classList.add('hidden')
    }, 1000)

}

// Render item
const renderItem = (value, id) => {
    const li = document.createElement('li');
    li.classList.add('list-style');
    li.setAttribute('data-id', id);

    li.innerHTML = `
        <p>${value}</p>
        <div>
            <button onclick="deleteItem('${id}')" class="delete">Delete</button>
            <button onclick="updateItem('${id}')" class="update">Update</button>
        </div>
    `;

    lists.appendChild(li);
};

// Load items
const loadItems = () => {
    lists.innerHTML = '';
    getLs().forEach(item => renderItem(item.value, item.id));
};

// Add / Update button
addBtn.addEventListener('click', () => {
    const value = inputField.value.trim();
    if (value === '') return;

    const items = getLs();

    if (editId) {
        // ✅ UPDATE MODE
        const updatedItems = items.map(item =>
            item.id === editId ? { ...item, value } : item
        );

        saveAll(updatedItems);
        alertMessage('Update successfully', 'message-update')
        editId = null;
        addBtn.textContent = "Add";
    } else {
        // ✅ ADD MODE
        const id = Date.now().toString();
        items.push({ value, id });
        saveAll(items);
    }

    inputField.value = '';
    loadItems();
});

// Delete
const deleteItem = (id) => {
    const items = getLs().filter(item => item.id !== id);
    saveAll(items);
    alertMessage('deleted succesfully', 'message-delete')

    loadItems();
};

// Update
const updateItem = (id) => {
    const item = getLs().find(item => item.id === id);
    inputField.value = item.value;
    editId = id;
    addBtn.textContent = "Update";
};

// Start
loadItems();
