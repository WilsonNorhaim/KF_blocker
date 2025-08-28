const input = document.getElementById("siteInput");
const addButton = document.getElementById("addButton");
const siteList = document.getElementById("siteList");

// отображение списка
function renderList(sites) {
  siteList.innerHTML = "";
  sites.forEach((site, index) => {
    const li = document.createElement("li");
    li.textContent = site;
    const btn = document.createElement("button");
    btn.textContent = "Remove";
    btn.className = "remove";
    btn.onclick = () => {
      sites.splice(index, 1);
      chrome.storage.sync.set({ blockedSites: sites });
    };
    li.appendChild(btn);
    siteList.appendChild(li);
  });
}

// загружаем сохранённые сайты
chrome.storage.sync.get("blockedSites", (data) => {
  const sites = data.blockedSites || [];
  renderList(sites);
});

// добавляем новый сайт
addButton.onclick = () => {
  const site = input.value.trim();
  if (!site) return;
  chrome.storage.sync.get("blockedSites", (data) => {
    const sites = data.blockedSites || [];
    if (!sites.includes(site)) {
      sites.push(site);
      chrome.storage.sync.set({ blockedSites: sites });
      renderList(sites);
    }
  });
  input.value = "";
};

// обновляем при изменении storage
chrome.storage.onChanged.addListener((changes) => {
  if (changes.blockedSites) {
    renderList(changes.blockedSites.newValue);
  }
});
