async function translateText() {
    const text = document.getElementById("inputText").value;
    const targetLang = document.getElementById("language").value;

    const response = await fetch("https://libretranslate.de/translate", {
        method: "POST",
        body: JSON.stringify({
            q: text,
            source: "en",
            target: targetLang,
            format: "text"
        }),
        headers: { "Content-Type": "application/json" }
    });

    const data = await response.json();
    document.getElementById("outputText").innerText = data.translatedText;
}
