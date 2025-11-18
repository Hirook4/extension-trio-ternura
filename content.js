let enabled = false;

/* Lê o valor salvo no storage */
chrome.storage.sync.get(["enabled"], ({ enabled: state }) => {
    enabled = state === true;
    if (enabled) run();
});

/* Muda o estado no storage */
chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "sync") return;
    if (changes.enabled) {
        enabled = changes.enabled.newValue;
        if (enabled) run();
    }
});

function run() {
    if (!enabled) return;

    const users = [
        /* Insert user here */
    ];

    const classes = [
        "x1lliihq", "x1plvlek", "xryxfnj", "x1n2onr6", "xyejjpt", "x15dsfln",
        "x193iq5w", "xeuugli", "x1fj9vlw", "x13faqbe", "x1vvkbs", "x1s928wv",
        "xhkezso", "x1gmr53x", "x1cpjm7i", "x1fgarty", "x1943h6x", "x1i0vuye",
        "x1fhwpqd", "xk50ysn", "x1roi4f4", "x1s3etm8", "x676frb", "x10wh9bi",
        "xpm28yp", "x8viiok", "x1o7cslx"
    ];

    const selector = "." + classes.join(".");

    function apply() {
        if (!enabled) return;

        const el = document.querySelector(selector);
        if (!el) return;

        /* Reconstrói o "Followed by" e "+ x more" */
        const textOriginal = el.innerText || "";
        const match = textOriginal.match(/\+ \d+ more/);
        const finalText = match ? match[0] : "";

        el.innerHTML = "Followed by ";

        users.forEach((u, i) => {
            const span = document.createElement("span");
            span.className = "x5n08af xr5sc7 x5dp1im x9n4tj2 x1iklsv3 xmv29js";
            span.textContent = u;
            el.appendChild(span);

            if (i < users.length - 1) {
                el.appendChild(document.createTextNode(", "));
            }
        });

        if (finalText) {
            el.appendChild(document.createTextNode(" " + finalText));
        }
        el.dataset.boatardeApplied = "1";
    }

    apply();

    const observer = new MutationObserver(() => {
        if (!enabled) return;
        const el = document.querySelector(selector);
        if (el && !el.dataset.boatardeApplied) {
            apply();
        }
    });

    observer.observe(document.body, { childList: true, subtree: true });
}
