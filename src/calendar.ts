export function renderCalendar(): void {
  const grid = document.getElementById('calendar-grid');
  if (!grid) return;
  
  grid.innerHTML = '';
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  
  days.forEach(day => {
    const header = document.createElement('div');
    header.className = 'calendar-day-header';
    header.innerText = day;
    grid.appendChild(header);
  });

  const tasksByDay: Record<number, Array<{title: string, tagClass: string, tagName: string}>> = {};
  
  document.querySelectorAll('.task-card').forEach(card => {
    if (card.classList.contains('completed')) return;
    
    const dueEl = card.querySelector('.task-due') as HTMLElement;
    if (!dueEl) return;
    const dueText = dueEl.innerText.replace('Due: ', '');
    
    if (dueText.startsWith('2026-05-')) {
      const day = parseInt(dueText.split('-')[2], 10);
      if (!tasksByDay[day]) tasksByDay[day] = [];
      const tagEl = card.querySelector('.task-tag') as HTMLElement;
      
      const tagClass = Array.from(tagEl.classList).find(c => c.startsWith('tag-')) || '';
      const tagName = tagEl.innerText;
      const titleEl = card.querySelector('.task-title') as HTMLElement;
      const title = titleEl ? titleEl.innerText : 'Unknown Task';
      
      tasksByDay[day].push({ title, tagClass, tagName });
    }
  });
  
  const emptyDays = 4;
  for(let i = 0; i < emptyDays; i++) {
    const empty = document.createElement('div');
    empty.className = 'calendar-day empty';
    grid.appendChild(empty);
  }
  
  for(let i = 1; i <= 31; i++) {
    const dayCell = document.createElement('div');
    dayCell.className = 'calendar-day';
    dayCell.innerHTML = `<div class="calendar-date">${i}</div>`;
    
    if (tasksByDay[i] && tasksByDay[i].length > 0) {
      dayCell.classList.add('has-task');
      dayCell.style.cursor = 'pointer'; 
      
      tasksByDay[i].forEach(task => {
        dayCell.innerHTML += `<div class="calendar-task-dot ${task.tagClass || ''}"></div>`;
      });
      
      dayCell.addEventListener('click', () => {
        showCalendarDayModal(i, tasksByDay[i]);
      });
    }
    
    grid.appendChild(dayCell);
  }
}

export function initCalendarModal(): void {
  const closeCalendarDayBtn = document.getElementById('close-calendar-day-btn');
  const calendarDayModal = document.getElementById('calendar-day-modal');
  if (closeCalendarDayBtn && calendarDayModal) {
    closeCalendarDayBtn.addEventListener('click', () => {
      calendarDayModal.classList.remove('active');
    });
  }
}

function showCalendarDayModal(day: number, tasks: Array<{title: string, tagClass: string, tagName: string}>): void {
  const calendarDayTitle = document.getElementById('calendar-day-title');
  const calendarDayTasksList = document.getElementById('calendar-day-tasks-list');
  const calendarDayModal = document.getElementById('calendar-day-modal');
  
  if (!calendarDayTitle || !calendarDayTasksList || !calendarDayModal) return;

  calendarDayTitle.innerText = `Tasks for May ${day}, 2026`;
  calendarDayTasksList.innerHTML = '';
  
  tasks.forEach(task => {
    calendarDayTasksList.innerHTML += `
      <div style="background: rgba(255,255,255,0.05); padding: 1rem; border-radius: 8px; border: 1px solid var(--panel-border);">
        <span class="task-tag ${task.tagClass}" style="display:inline-block; padding: 0.2rem 0.5rem; border-radius: 4px; font-size: 0.75rem; margin-bottom: 0.5rem;">${task.tagName}</span>
        <p style="font-weight: 500; font-size: 1rem; color: var(--text-primary); margin: 0;">${task.title}</p>
      </div>
    `;
  });
  
  calendarDayModal.classList.add('active');
}
