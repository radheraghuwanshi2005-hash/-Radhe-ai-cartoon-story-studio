
<!DOCTYPE html>
<html lang="hi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>AI Cartoon Story Studio</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#10121c;color:white;font-family:Arial,sans-serif}
header{padding:22px;background:#191d2b;text-align:center}
header h2{color:#c4b5fd}
main{max-width:850px;margin:auto;padding:18px}
.card{background:#1b2030;border:1px solid #34394b;border-radius:14px;padding:18px;margin-bottom:16px}
label{display:block;margin:14px 0 7px}
input,textarea,select{width:100%;padding:13px;border-radius:9px;border:1px solid #454b60;background:#111522;color:white;font-size:16px}
textarea{min-height:150px}
button{padding:13px 18px;border:0;border-radius:9px;background:#8056e8;color:white;font-weight:bold;font-size:16px;margin-top:15px;width:100%}
.scene{padding:14px;margin:12px 0;background:#111522;border:1px solid #454b60;border-radius:10px}
.scene h3{color:#c4b5fd}
#status{color:#a7f3d0;margin-top:12px}
</style>
</head>
<body>
<header>
<h2>🎬 AI Cartoon Story Studio</h2>
<p>अपनी कहानी से Cartoon Video की तैयारी करें</p>
</header>
<main>
<div class="card">
<h3>नया वीडियो प्रोजेक्ट</h3>
<label>प्रोजेक्ट का नाम</label>
<input id="project" placeholder="अपनी कहानी का नाम लिखें">
<label>अपनी पूरी कहानी लिखें</label>
<textarea id="story" placeholder="यहाँ अपनी पूरी कहानी लिखें..."></textarea>
<label>वीडियो स्टाइल</label>
<select id="style">
<option>3D Cartoon</option>
<option>2D Cartoon</option>
</select>
<label>भाषा</label>
<select id="language">
<option>Hindi</option>
<option>English</option>
</select>
<label>वीडियो की लंबाई</label>
<select id="duration">
<option value="5">5 मिनट</option>
<option value="10">10 मिनट</option>
<option value="15">15 मिनट</option>
</select>
<button onclick="generateScenes()">✨ कहानी से सीन बनाएँ</button>
<p id="status"></p>
</div>
<div class="card">
<h3>आपके वीडियो के सीन</h3>
<div id="scenes">कहानी लिखकर Generate Scenes दबाएँ।</div>
<button onclick="downloadScenes()">⬇️ सीन प्लान डाउनलोड करें</button>
</div>
</main>
<script>
let generated=[];

function generateScenes(){
const story=document.getElementById("story").value.trim();
const style=document.getElementById("style").value;
const duration=Number(document.getElementById("duration").value);

if(story.length<30){
document.getElementById("status").textContent="कृपया कम से कम 30 अक्षरों की कहानी लिखें।";
return;
}

let parts=story.match(/[^।.!?\n]+[।.!?]?/g)||[story];
parts=parts.map(x=>x.trim()).filter(x=>x.length>0);
let count=Math.min(parts.length,Math.max(5,duration*2));
let scenes=[];

for(let i=0;i<count;i++){
let start=Math.floor(i*parts.length/count);
let end=Math.max(start+1,Math.floor((i+1)*parts.length/count));
let text=parts.slice(start,end).join(" ");
scenes.push({
number:i+1,
story:text,
prompt:style+" cartoon scene, "+text+". Keep character appearance, clothes and location consistent. Smooth natural movement, cinematic family-friendly animation, no text or watermark."
});
}

generated=scenes;
document.getElementById("status").textContent="कुल "+scenes.length+" सीन तैयार हैं।";
document.getElementById("scenes").innerHTML=scenes.map(s=>
`<div class="scene"><h3>सीन ${s.number}</h3><p><b>कहानी:</b> ${escapeHTML(s.story)}</p><p><b>वीडियो प्रॉम्प्ट:</b> ${escapeHTML(s.prompt)}</p></div>`
).join("");
}

function escapeHTML(str){
return str.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}

function downloadScenes(){
if(!generated.length){
alert("पहले कहानी से सीन बनाएँ।");
return;
}
let text="AI CARTOON STORY STUDIO\n\n"+generated.map(s=>
"SCENE "+s.number+"\nStory: "+s.story+"\nVideo Prompt: "+s.prompt
).join("\n\n");
let blob=new Blob([text],{type:"text/plain;charset=utf-8"});
let a=document.createElement("a");
a.href=URL.createObjectURL(blob);
a.download="cartoon-story-scenes.txt";
a.click();
URL.revokeObjectURL(a.href);
}
</script>
</body>
</html>
  
