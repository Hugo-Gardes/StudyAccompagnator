import { renderCalendar } from './calendar';

let draggedCard: HTMLElement | null = null;
let editingCard: HTMLElement | null = null;

export function initDragAndDrop(): void {
  const cards = document.querySelectorAll('.task-card');
  const columns = document.querySelectorAll('.kanban-column');

  cards.forEach(card => {
    attachCardEvents(card as HTMLElement);
  });

  columns.forEach(column => {
    column.addEventListener('dragover', dragOver);
    column.addEventListener('dragenter', dragEnter);
    column.addEventListener('dragleave', dragLeave);
    column.addEventListener('drop', drop);
  });
}

export function attachCardEvents(card: HTMLElement): void {
  card.addEventListener('dragstart', dragStart);
  card.addEventListener('dragend', dragEnd);
  card.addEventListener('click', openEditModal);
}

function dragStart(this: HTMLElement, e: DragEvent): void {
  draggedCard = this;
  setTimeout(() => this.classList.add('dragging'), 0);
}

function dragEnd(this: HTMLElement): void {
  this.classList.remove('dragging');
  draggedCard = null;
  updateStats();
}

function dragOver(e: DragEvent): void {
  e.preventDefault(); // Necessary to allow dropping
}

function dragEnter(e: DragEvent): void {
  e.preventDefault();
}

function dragLeave(): void {}

function drop(this: HTMLElement): void {
  const taskList = this.querySelector('.task-list');
  if (draggedCard && taskList) {
    taskList.appendChild(draggedCard);
    
    if (this.id === 'done-column') {
      draggedCard.classList.add('completed');
      const dueText = draggedCard.querySelector('.task-due') as HTMLElement;
      if (dueText) dueText.innerText = 'Completed';
    } else {
      draggedCard.classList.remove('completed');
    }
    updateStats();
    renderCalendar();
  }
}

export function updateStats(): void {
  const totalTasks = document.querySelectorAll('.task-card').length;
  const doneTasks = document.querySelectorAll('#done-column .task-card').length;
  const statValue = document.getElementById('stats-tasks-completed');
  if (statValue) statValue.innerText = `${doneTasks} / ${totalTasks}`;
  
  const subtitle = document.getElementById('header-subtitle');
  if (subtitle) {
    const remaining = totalTasks - doneTasks;
    if (remaining === 0) {
      subtitle.innerText = "You have no pending tasks today. Great job, take a well-deserved break!";
    } else if (remaining === 1) {
      subtitle.innerText = "You have 1 task on your plate today. Take a deep breath, you've got this!";
    } else {
      subtitle.innerText = `You have ${remaining} tasks on your plate today. Take a deep breath, you've got this!`;
    }
  }
}

export function initModal(): void {
  const addTaskBtn = document.getElementById('add-task-btn');
  const cancelTaskBtn = document.getElementById('cancel-task-btn');
  const saveTaskBtn = document.getElementById('save-task-btn');
  const deleteTaskBtn = document.getElementById('delete-task-btn');

  if (addTaskBtn) addTaskBtn.addEventListener('click', openCreateModal);
  if (cancelTaskBtn) cancelTaskBtn.addEventListener('click', closeModal);
  if (saveTaskBtn) saveTaskBtn.addEventListener('click', saveTask);
  if (deleteTaskBtn) deleteTaskBtn.addEventListener('click', deleteTask);
}

function openCreateModal(): void {
  editingCard = null;
  const modalTitle = document.getElementById('modal-title');
  const titleInput = document.getElementById('task-title-input') as HTMLInputElement;
  const dueInput = document.getElementById('task-due-input') as HTMLInputElement;
  const tagSelect = document.getElementById('task-tag-select') as HTMLSelectElement;
  const taskModal = document.getElementById('task-modal');
  const deleteBtn = document.getElementById('delete-task-btn');

  if (modalTitle) modalTitle.innerText = 'Add New Task';
  if (titleInput) titleInput.value = '';
  if (dueInput) dueInput.value = '';
  if (tagSelect) tagSelect.value = 'tag-math';
  if (deleteBtn) deleteBtn.style.display = 'none';
  if (taskModal) taskModal.classList.add('active');
}

function openEditModal(this: HTMLElement): void {
  editingCard = this;
  const modalTitle = document.getElementById('modal-title');
  const titleInput = document.getElementById('task-title-input') as HTMLInputElement;
  const dueInput = document.getElementById('task-due-input') as HTMLInputElement;
  const tagSelect = document.getElementById('task-tag-select') as HTMLSelectElement;
  const taskModal = document.getElementById('task-modal');

  if (modalTitle) modalTitle.innerText = 'Edit Task';
  
  const titleEl = this.querySelector('.task-title') as HTMLElement;
  const dueEl = this.querySelector('.task-due') as HTMLElement;
  const tagEl = this.querySelector('.task-tag') as HTMLElement;
  
  const title = titleEl ? titleEl.innerText : '';
  const due = dueEl ? dueEl.innerText.replace('Due: ', '') : '';
  
  let tagValue = 'tag-math';
  if (tagSelect && tagEl) {
    tagSelect.querySelectorAll('option').forEach((opt) => {
      const option = opt as HTMLOptionElement;
      if (tagEl.classList.contains(option.value)) tagValue = option.value;
    });
  }

  if (titleInput) titleInput.value = title;
  if (dueInput) dueInput.value = due === 'Completed' ? '' : due;
  if (tagSelect) tagSelect.value = tagValue;
  
  const deleteBtn = document.getElementById('delete-task-btn');
  if (deleteBtn) deleteBtn.style.display = 'block';
  
  if (taskModal) taskModal.classList.add('active');
}

export function closeModal(): void {
  const taskModal = document.getElementById('task-modal');
  if (taskModal) taskModal.classList.remove('active');
}

function saveTask(): void {
  const titleInput = document.getElementById('task-title-input') as HTMLInputElement;
  const dueInput = document.getElementById('task-due-input') as HTMLInputElement;
  const tagSelect = document.getElementById('task-tag-select') as HTMLSelectElement;
  const todoColumn = document.querySelector('#todo-column .task-list');

  if (!titleInput || !dueInput || !tagSelect || !todoColumn) return;

  const title = titleInput.value.trim();
  const due = dueInput.value.trim() || 'No Date';
  const tagValue = tagSelect.value;
  const tagName = tagSelect.options[tagSelect.selectedIndex].text;
  
  if (!title) {
    alert('Please enter a task title');
    return;
  }

  if (editingCard) {
    const titleEl = editingCard.querySelector('.task-title') as HTMLElement;
    const dueEl = editingCard.querySelector('.task-due') as HTMLElement;
    const tagEl = editingCard.querySelector('.task-tag') as HTMLElement;
    
    if (titleEl) titleEl.innerText = title;
    if (dueEl) dueEl.innerText = editingCard.classList.contains('completed') ? 'Completed' : `Due: ${due}`;
    if (tagEl) {
      tagEl.className = `task-tag ${tagValue}`;
      tagEl.innerText = tagName;
    }
  } else {
    const card = document.createElement('div');
    card.className = 'task-card';
    card.setAttribute('draggable', 'true');
    card.innerHTML = `
      <div class="task-tag ${tagValue}">${tagName}</div>
      <p class="task-title">${title}</p>
      <p class="task-due">Due: ${due}</p>
    `;
    attachCardEvents(card);
    todoColumn.appendChild(card);
    updateStats();
  }
  
  renderCalendar();
  closeModal();
}

function deleteTask(): void {
  if (editingCard) {
    editingCard.remove();
    updateStats();
    renderCalendar();
  }
  closeModal();
}
