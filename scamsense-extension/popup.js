const SITE = 'https://scamsense-check.vercel.app/';
document.getElementById('go').addEventListener('click', () => {
  const text = document.getElementById('msg').value.trim();
  chrome.tabs.create({ url: text ? SITE + '#m=' + encodeURIComponent(text.slice(0, 4000)) : SITE });
});
