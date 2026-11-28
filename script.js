const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const chatBox = document.getElementById("chatBox");
const appContainer = document.getElementById("appContainer");
const runawayBtn = document.getElementById("runawayBtn");

// All 15 of your Kannada & Hindi replies with your custom audio files
const uselessReplies = [
  {
    text: "Google madu guru, nange yake kelthiya? 🤦‍♂️",
    tag: "🔊 Playing: Fahhhh...",
    sound: "assets/fahhh.mp3",
    gif: "assets/fahhh.gif",
  },
  {
    text: "Bhai, maaro mujhe maaro! Itna mushkil sawaal kyun pucha? 😭",
    tag: "🔊 Playing: Bhai Maaro Mujhe Maaro",
    sound: "assets/maaro.mp3",
    gif: "assets/maaro.gif",
  },
  {
    text: "Dudd yaar nim appa kodtana? First recharge my server! 💸",
    tag: "🔊 Playing: Kannada Meme",
    sound: "assets/dudd.mp3",
    gif: "assets/dudd.gif",
  },
  {
    text: "Aayein? Baigan! 🍆",
    tag: "🔊 Playing: Aayein Meme",
    sound: "assets/aayein.mp3",
    gif: "assets/aayein.gif",
  },
  {
    text: "Iss sajjan ko kya takleef hai bhai?! 🤨",
    tag: "🔊 Playing: Takleef Hai Bhai",
    sound: "assets/takleef.mp3",
    gif: "assets/takleef.gif",
  },
  {
    text: "Aytu amele nodona... currently on chai break ☕",
    tag: "🔊 Playing: Laugh Track",
    sound: "assets/laugh.mp3",
    gif: "assets/laugh.gif",
  },
  {
    text: "Nanna hatra answer illa, hogbittu ChatGPT kelko! 😤",
    tag: "🔊 Playing: Fahhhh...",
    sound: "assets/fahhh.mp3",
    gif: "assets/fahhh.gif",
  },
  {
    text: "Ye kya pooch liya bhai? Mera server hang ho gaya! 💀",
    tag: "🔊 Playing: Ye Kya Hai",
    sound: "assets/yekyahai.mp3",
    gif: "assets/maaro.gif",
  },
  {
    text: "Samajh nahi aaya, par sunke achha laga. 👍",
    tag: "🔊 Playing: Samajh Nahi Aaya",
    sound: "assets/samaj.mp3",
    gif: "assets/aayein.gif",
  },
  {
    text: "Yeno guru, exam hatra bandaga ella nange kelthiya? 📚😂",
    tag: "🔊 Playing: Laugh Track",
    sound: "assets/laugh.mp3",
    gif: "assets/laugh.gif",
  },
  {
    text: "Itna paisa mein itnaich milega. Upgrade to Pro for ₹1,00,000! 💸",
    tag: "🔊 Playing: Takleef Hai Bhai",
    sound: "assets/takleef.mp3",
    gif: "assets/takleef.gif",
  },
  {
    text: "Loading answer... 99%... Oops, Wi-Fi cut aytu! 📶❌",
    tag: "🔊 Playing: Fahhhh...",
    sound: "assets/fahhh.mp3",
    gif: "assets/fahhh.gif",
  },
  {
    text: "Beta, tumse na ho payega. Chai piyo, biscuit khao! ☕🍪",
    tag: "🔊 Playing: Laugh Track",
    sound: "assets/laugh.mp3",
    gif: "assets/laugh.gif",
  },
  {
    text: "Nange nidde barthide, naale baa... 😴",
    tag: "🔊 Playing: Aayein Meme",
    sound: "assets/aayein.mp3",
    gif: "assets/aayein.gif",
  },
  {
    text: "System Error: Your question is too boring for my 2 brain cells. 🧠⚡",
    tag: "🔊 Playing: Takleef Hai Bhai",
    sound: "assets/takleef.mp3",
    gif: "assets/takleef.gif",
  },
  {
    text: "Khatam! Tata! Bye-bye! Goodbye! Gaya! 👋😭",
    tag: "🔊 Playing: Khatam Tata Bye-Bye",
    sound: "assets/tata.mp3",
    gif: "assets/maaro.gif",
  },
];

// Shuffled deck: ensures no repeated replies and no back-to-back same GIFs
let replyDeck = [];
let lastGif = "";

function getNextReply() {
  if (replyDeck.length === 0) {
    replyDeck = [...uselessReplies].sort(() => Math.random() - 0.5);
  }

  let index = replyDeck.findIndex((item) => item.gif !== lastGif);
  if (index === -1) index = 0;

  const [selected] = replyDeck.splice(index, 1);
  lastGif = selected.gif;
  return selected;
}

// Built-in fallback beep if an MP3 file is missing
function playFallbackBeep() {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(420, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(140, ctx.currentTime + 0.35);
  gain.gain.setValueAtTime(0.15, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.35);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.35);
}

// Stops any previous audio and plays the new MP3
let currentAudio = null;

function playMemeSound(path) {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
  }
  currentAudio = new Audio(path);
  currentAudio.play().catch(() => {
    playFallbackBeep();
  });
}

function addMessage(text, sender, tag = "", gif = "") {
  const msgDiv = document.createElement("div");
  msgDiv.classList.add("message", sender);

  const gifHTML = gif
    ? `<img src="${gif}" class="meme-gif" alt="meme" onerror="this.style.display='none'" />`
    : "";
  const tagHTML = tag ? `<span class="meme-tag">${tag}</span>` : "";

  msgDiv.innerHTML = `${text}${gifHTML}${tagHTML}`;
  chatBox.appendChild(msgDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
  return msgDiv;
}

// Handle chat submission
chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const question = userInput.value.trim();
  if (!question) return;

  addMessage(question, "user");
  userInput.value = "";

  const thinkingMsg = addMessage("🤔 Calculating with 2 brain cells...", "bot");

  setTimeout(() => {
    thinkingMsg.remove();
    const nextReply = getNextReply();

    addMessage(nextReply.text, "bot", nextReply.tag, nextReply.gif);
    playMemeSound(nextReply.sound);

    // Trigger screen-shake animation
    appContainer.classList.remove("shake");
    void appContainer.offsetWidth;
    appContainer.classList.add("shake");
  }, 900);
});

// Extra-irritating Runaway "Upgrade" button (REPLACED HERE)
const irritatingTaunts = [
  "Haha! Catch me! 😜",
  "Too slow guru! 🐢",
  "Missed again! 😂",
  "Try harder bhai! 🏃‍♂️",
  "Almost... NOT! 🤡",
  "Nimminda agalla bidi! 🤣",
  "Mouse broken ah? 🖱️💀",
  "No Smart AI for you! 🚫",
];

let dodgeCount = 0;

function runAway() {
  const maxX = window.innerWidth - runawayBtn.offsetWidth - 30;
  const maxY = window.innerHeight - runawayBtn.offsetHeight - 30;
  const randomX = Math.max(15, Math.floor(Math.random() * maxX));
  const randomY = Math.max(15, Math.floor(Math.random() * maxY));
  const randomTilt = Math.floor(Math.random() * 30) - 15;

  runawayBtn.style.position = "fixed";
  runawayBtn.style.left = `${randomX}px`;
  runawayBtn.style.top = `${randomY}px`;
  runawayBtn.style.transform = `rotate(${randomTilt}deg) scale(1.15)`;
  runawayBtn.textContent = irritatingTaunts[dodgeCount % irritatingTaunts.length];
  dodgeCount++;

  playFallbackBeep();
}

runawayBtn.addEventListener("mouseover", runAway);
runawayBtn.addEventListener("touchstart", (e) => {
  e.preventDefault();
  runAway();
});

runawayBtn.addEventListener("click", (e) => {
  e.preventDefault();
  alert("Nice try! 😂 Still not upgrading you to Smart AI!");
  runAway();
});