import { isRunning, toggleTimer, resetTimer, forceSetTimer } from './timer';
import { attachCardEvents, updateStats } from './kanban';
import { renderCalendar } from './calendar';

export function initChatbot(): void {
  const toggleBtn = document.getElementById('chatbot-toggle-btn');
  const closeBtn = document.getElementById('chatbot-close-btn');
  const windowEl = document.getElementById('chatbot-window');
  const sendBtn = document.getElementById('chatbot-send-btn');
  const inputEl = document.getElementById('chatbot-input') as HTMLInputElement;
  const messagesEl = document.getElementById('chatbot-messages');

  if (!toggleBtn || !windowEl || !closeBtn || !sendBtn || !inputEl || !messagesEl) return;

  toggleBtn.addEventListener('click', () => {
    windowEl.classList.toggle('active');
    if (windowEl.classList.contains('active')) {
      inputEl.focus();
    }
  });

  closeBtn.addEventListener('click', () => {
    windowEl.classList.remove('active');
  });

  const appendMessage = (text: string, sender: 'bot' | 'user') => {
    const msg = document.createElement('div');
    msg.className = sender === 'bot' ? 'bot-msg' : 'user-msg';
    msg.innerText = text;
    messagesEl.appendChild(msg);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  };

  const processCommand = (text: string): string => {
    const lower = text.toLowerCase().trim();
    
    if (lower === 'help' || lower === 'aide') {
      return `Here's what I can do for you:
• "start timer" / "pause timer"
• "reset timer"
• "set timer [time]" (ex: "set timer 15", "set timer 1.5", "set timer 0:45")
• "go to [page]" (ex: "go to calendar", "open mind map")
• "add task [name]" (ex: "add task Finish my math homework")`;
    }
    
    if (lower.includes('start timer') || lower.includes('pause timer')) {
      toggleTimer();
      return `I've ${isRunning ? 'started' : 'paused'} the timer for you.`;
    }
    if (lower.includes('reset timer')) {
      resetTimer();
      return "The timer has been reset.";
    }

    if (lower.startsWith('set timer ')) {
      const timeStr = lower.replace('set timer ', '').replace('to ', '').trim().replace(/[.,;]/g, ':');
      const parts = timeStr.split(':');
      let mins = 0;
      let secs = 0;
      
      if (parts.length === 2 && !isNaN(parseInt(parts[0])) && !isNaN(parseInt(parts[1]))) {
        mins = parseInt(parts[0]);
        secs = parseInt(parts[1]);
      } else if (parts.length === 1 && !isNaN(parseInt(parts[0]))) {
        mins = parseInt(parts[0]);
      } else {
        return "I couldn't understand the time. Try 'set timer 15' or 'set timer 10:30'.";
      }
      
      const totalSecs = Math.round(mins * 60 + secs);
      forceSetTimer(0, totalSecs);
      
      const displayMins = Math.floor(totalSecs / 60);
      const displaySecs = totalSecs % 60;
      return `Timer set to ${displayMins}:${displaySecs.toString().padStart(2, '0')}.`;
    }

    const navMap: Record<string, string> = {
      'dashboard': 'view-dashboard',
      'tasks': 'view-tasks',
      'calendar': 'view-calendar',
      'settings': 'view-settings',
      'mind map': 'view-mindmap'
    };
    for (const [key, target] of Object.entries(navMap)) {
      if (lower.includes(`go to ${key}`) || lower.includes(`open ${key}`)) {
        const link = document.querySelector(`[data-target="${target}"]`) as HTMLElement;
        if (link) link.click();
        return `Navigating to ${key}...`;
      }
    }

    if (lower.startsWith('add task ')) {
      const title = text.substring(9).trim();
      if (title) {
        const card = document.createElement('div');
        card.className = 'task-card';
        card.setAttribute('draggable', 'true');
        card.innerHTML = `
          <div class="task-tag tag-math">Math</div>
          <p class="task-title">${title}</p>
          <p class="task-due">Due: No Date</p>
        `;
        attachCardEvents(card);
        const col = document.querySelector('#todo-column .task-list');
        if (col) col.appendChild(card);
        updateStats();
        renderCalendar();
        return `I added the task "${title}" to your To Do list!`;
      }
    }

    return "I didn't quite get that. Try 'start timer', 'go to tasks', or 'add task [name]'.";
  };

  const sendMessage = () => {
    const text = inputEl.value.trim();
    if (!text) return;
    
    appendMessage(text, 'user');
    inputEl.value = '';
    
    setTimeout(() => {
      const response = processCommand(text);
      appendMessage(response, 'bot');
    }, 500);
  };

  sendBtn.addEventListener('click', sendMessage);
  inputEl.addEventListener('keydown', (e: KeyboardEvent) => {
    if (e.key === 'Enter') sendMessage();
  });
}
