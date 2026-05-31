export function initSettings(): void {
  const saveBtn = document.getElementById('save-settings-btn');
  if (!saveBtn) return;
  
  saveBtn.addEventListener('click', () => {
    const newNameInput = document.getElementById('settings-name') as HTMLInputElement;
    const newThemeInput = document.getElementById('settings-theme') as HTMLSelectElement;
    
    if (!newNameInput || !newThemeInput) return;

    const newName = newNameInput.value;
    const newTheme = newThemeInput.value;
    
    const sidebarName = document.getElementById('sidebar-name');
    const sidebarAvatar = document.getElementById('sidebar-avatar');

    if (sidebarName) sidebarName.innerText = newName;
    if (sidebarAvatar) sidebarAvatar.innerText = newName.charAt(0).toUpperCase();
    
    document.documentElement.style.setProperty('--accent-color', newTheme);
    
    alert('Settings saved successfully!');
  });
}
