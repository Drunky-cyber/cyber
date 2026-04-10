const gateHash = "7de62c9ec2d32834a38a2cbd89f5b02733258bdacd99617451e7c7ffba5ea625";

function toHex(buffer) {
    const bytes = new Uint8Array(buffer);
    let hex = "";
    for (let i = 0; i < bytes.length; i++) {
        hex += bytes[i].toString(16).padStart(2, "0");
    }
    return hex;
}

async function sha256(text) {
    const data = new TextEncoder().encode(text);
    const digest = await crypto.subtle.digest("SHA-256", data);
    return toHex(digest);
}

async function buildFlag(seed) {
    const stamp = await sha256("gojo:" + seed + ":sukuna");
    return "cybertrace{" + stamp.slice(0, 8) + "}";
}

function collectHintSeed() {
    const fromHtml = document.querySelector(".panel").dataset.clueA;
    const fromCss = getComputedStyle(document.documentElement).getPropertyValue("--clue-b").trim();
    const fromHidden = document.querySelector(".seal").dataset.vessel.replace("0", "o");
    return fromHtml + fromCss + fromHidden;
}

async function verify() {
    const input = document.getElementById("phrase").value.trim().toLowerCase();
    const message = document.getElementById("message");

    if (!input) {
        message.innerText = "A silence this loud is suspicious.";
        return;
    }

    const hashed = await sha256(input);
    if (hashed !== gateHash) {
        message.innerText = "The barrier holds. Watch every corner for hints.";
        return;
    }

    const anchor = collectHintSeed();
    const flag = await buildFlag(anchor + ":" + input);
    message.innerText = "Barrier shattered. Flag => " + flag;
}

document.getElementById("unlock").addEventListener("click", verify);