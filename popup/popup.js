document.addEventListener('DOMContentLoaded', () => {
const getTitleBtn = document.getElementById('get-title-btn');
const titleDisplay = document.getElementById('title-display');

// Add a click listener to the button
getTitleBtn.addEventListener('click', () => {
    // Find the active tab in the current window
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        const currentTab = tabs[0];
        
        // If we found a tab, display its title
        if (currentTab && currentTab.title) {
            titleDisplay.textContent = currentTab.title;
        } else {
            titleDisplay.textContent = 'Couldn\'t get the tab title.';
        }
    });
});

});