const toggle = document.getElementById("toggle");

(async function init() {
    /* Carrega o estado salvo no storage */
    const data = await chrome.storage.sync.get(["enabled"]);
    toggle.checked = data.enabled === true;
})();

toggle.addEventListener("change", async () => {
    const enabled = toggle.checked;

    /* Salva o estado */
    await chrome.storage.sync.set({ enabled });

    /* Pega aba ativa */
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    /* Recarrega a aba */
    if (tab && tab.id !== undefined) {
        try {
            await chrome.tabs.reload(tab.id);
        } catch (err) {
            console.error("Erro ao recarregar aba:", err);
        }
    }
});
