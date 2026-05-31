import { initNavigation } from './router';
import { initDragAndDrop, initModal, updateStats } from './kanban';
import { initTimer } from './timer';
import { renderCalendar, initCalendarModal } from './calendar';
import { initSettings } from './settings';
import { initChatbot } from './chatbot';

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initDragAndDrop();
  initTimer();
  initModal();
  initCalendarModal();
  updateStats();
  renderCalendar();
  initSettings();
  initChatbot();
});
