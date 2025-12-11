function showTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(tc => tc.style.display = 'none');
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    const content = document.getElementById('content-' + tabId);
    if (content) content.style.display = 'block';
    const tab = document.getElementById('tab-' + tabId);
    if (tab) tab.classList.add('active');
}

function showCommandCenterLevel(level) {
    for (let i = 1; i <= 5; i++) {
        const content = document.getElementById('content-cc-level' + i);
        if (content) content.style.display = 'none';
        const tab = document.getElementById('cc-tab' + i);
        if (tab) tab.classList.remove('active');
    }
    const activeContent = document.getElementById('content-cc-level' + level);
    if (activeContent) activeContent.style.display = 'block';
    const activeTab = document.getElementById('cc-tab' + level);
    if (activeTab) activeTab.classList.add('active');
}

