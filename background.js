let blockedSites = [];

// Загружаем список из памяти при старте
chrome.storage.sync.get("blockedSites", (data) => {
  if (data.blockedSites) {
    blockedSites = data.blockedSites;
  }
});

// Слушаем запросы и блокируем
chrome.webRequest.onBeforeRequest.addListener(
  function(details) {
    for (let site of blockedSites) {
      if (details.url.includes(site)) {
        return { redirectUrl: chrome.runtime.getURL("block.html") };
      }
    }
  },
  { urls: ["<all_urls>"] },
  ["blocking"]
);

// Обновляем список при изменении
chrome.storage.onChanged.addListener((changes, namespace) => {
  if (changes.blockedSites) {
    blockedSites = changes.blockedSites.newValue;
  }
});
