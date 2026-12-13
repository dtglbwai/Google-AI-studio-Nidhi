// The URL of your deployed BharatAI web application.
// IMPORTANT: Replace this with your actual app's URL before loading the extension.
const APP_URL = 'https://bharatai.apps.aistudio.google.com';

// Use the Chrome namespace which is compatible with Opera extensions.
const api = chrome;

// Create the context menu item when the extension is installed.
api.runtime.onInstalled.addListener(() => {
  api.contextMenus.create({
    id: 'analyzeWithBharatAI',
    title: 'Analyze with BharatAI',
    contexts: ['selection'], // This menu item will only appear when text is selected.
  });
});

// Handle clicks on the context menu item.
api.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === 'analyzeWithBharatAI' && info.selectionText) {
    // URL-encode the selected text and append it as a hash to the app URL.
    const url = `${APP_URL}/#prompt=${encodeURIComponent(info.selectionText)}`;
    api.tabs.create({ url: url });
  }
});

// Handle clicks on the extension's toolbar icon.
api.action.onClicked.addListener((tab) => {
  // When the toolbar icon is clicked, simply open the main app page.
  api.tabs.create({ url: APP_URL });
});