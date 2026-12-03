// ScamSense extension: adds right-click menu items that open the ScamSense site with the selected text.
// The text travels in the URL hash (#m=...), which browsers never send to the server.
const SITE = 'https://scamsense-check.vercel.app/';

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({ id: 'ss-text', title: 'Check with ScamSense', contexts: ['selection'] });
  chrome.contextMenus.create({ id: 'ss-link', title: 'Check this link with ScamSense', contexts: ['link'] });
});

chrome.contextMenus.onClicked.addListener(info => {
  const text = info.menuItemId === 'ss-link' ? info.linkUrl : info.selectionText;
  if (!text) return;
  chrome.tabs.create({ url: SITE + '#m=' + encodeURIComponent(text.slice(0, 4000)) });
});
