const fs = require('fs');
const FILE = 'db.json';

function read() {
    return JSON.parse(fs.readFileSync(FILE));
}

function write(data) {
    fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
}

function getAll() {
    return read().items;
}

function getById(id) {
    return read().items.find(i => i.id == id);
}

function add(item) {
    const data = read();
    item.id = Date.now();
    data.items.push(item);
    write(data);
    return item;
}

function update(id, newItem) {
    const data = read();
    const index = data.items.findIndex(i => i.id == id);
    if (index === -1) return null;

    data.items[index] = { id: Number(id), ...newItem };
    write(data);
    return data.items[index];
}

function remove(id) {
    const data = read();
    data.items = data.items.filter(i => i.id != id);
    write(data);
}

module.exports = { getAll, getById, add, update, remove };