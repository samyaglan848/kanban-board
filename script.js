const cards = document.querySelectorAll('.card');
const lists = document.querySelectorAll('.list');


for(const card of cards) {
    card.addEventListener('dragstart', dragStart);
    card.addEventListener('dragend', dragEnd);
}

for(const list of lists) {
    list.addEventListener('dragover', dragOver);
    list.addEventListener('dragenter', dragEnter);
    list.addEventListener('dragleave', dragLeave);
    list.addEventListener('drop', dragDrop);
}

function dragStart() {
    this.classList.add('dragging');
    setTimeout(() => this.style.display = 'none', 0);
}
function dragEnd() {
    this.classList.remove('dragging');
    this.style.display = 'block';
}
function dragOver(e) {
    e.preventDefault();
}
function dragEnter(e) {
    e.preventDefault();
    this.classList.add('over');
}
function dragLeave() {
    this.classList.remove('over');
}
function dragDrop() {
    this.classList.remove('over');
    const draggingCard = document.querySelector('.dragging');
    this.appendChild(draggingCard);
}