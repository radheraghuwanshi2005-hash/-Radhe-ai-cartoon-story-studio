let generatedScenes = [];

function generateScenes() {
  const story = document.getElementById("story").value.trim();
  const style = document.getElementById("style").value;
  const duration = Number(document.getElementById("duration").value);

  if (story.length < 30) {
    document.getElementById("status").textContent =
      "कृपया कम से कम 30 अक्षरों की कहानी लिखें।";
    return;
  }

  const parts = story
    .match(/[^।.!?\n]+[।.!?]?/g)
    .map(x => x.trim())
    .filter(x => x.length > 0);

  const count = Math.min(parts.length, duration * 2);
  generatedScenes = [];

  for (let i = 0; i < count; i++) {
    const start = Math.floor(i * parts.length / count);
    const end = Math.floor((i + 1) * parts.length / count);
    const sceneText = parts.slice(start, end).join(" ");

    generatedScenes.push({
      number: i + 1,
      story: sceneText,
      prompt: `${style} cinematic cartoon scene. ${sceneText}. Keep characters, faces, clothes and locations consistent. Smooth natural animation.`
    });
  }

  document.getElementById("status").textContent =
    generatedScenes.length + " सीन तैयार हैं।";

  document.getElementById("scenes").innerHTML =
    generatedScenes.map(s => `
      <div class="scene">
        <h3>सीन ${s.number}</h3>
        <p><b>कहानी:</b> ${escapeHTML(s.story)}</p>
        <p><b>वीडियो प्रॉम्प्ट:</b> ${escapeHTML(s.prompt)}</p>
      </div>
    `).join("");
}

function escapeHTML(text) {
  return text.replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));
}

function downloadScenes() {
  if (!generatedScenes.length) {
    alert("पहले कहानी से सीन बनाएँ।");
    return;
  }

  const content = generatedScenes.map(s =>
    `सीन ${s.number}\n${s.story}\n${s.prompt}`
  ).join("\n\n");

  const blob = new Blob([content], {
    type: "text/plain;charset=utf-8"
  });

  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "cartoon-scenes.txt";
  link.click();
  URL.revokeObjectURL(link.href);
}

