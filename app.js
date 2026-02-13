const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const msg = document.getElementById("message");
const reactionImg = document.getElementById("reactionImg");

const HER_NAME = "Aaliyah Chocolate";

let noClicks = 0;
const MAX_NO_CLICKS = 5;

let yesScale = 1;
let msgScale = 1;

const YES_SCALE_STEP = 0.25;
const YES_SCALE_MAX = 2.2;

const MSG_SCALE_STEP = 0.15;
const MSG_SCALE_MAX = 1.5;

// Image filenames (put these files beside index.html)
const IMG_CRY = "cry.jpg";
const IMG_HAPPY = "happy.jpg";

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function showImage(src, alt) {
  reactionImg.src = src;
  reactionImg.alt = alt || "";
  reactionImg.style.display = "block";

  // tiny pop animation
  reactionImg.animate(
    [{ transform: "scale(1)" }, { transform: "scale(1.03)" }, { transform: "scale(1)" }],
    { duration: 180, easing: "ease-out" }
  );
}

function hideImage() {
  reactionImg.removeAttribute("src");
  reactionImg.alt = "";
  reactionImg.style.display = "none";
}

function setMessage(text) {
  msg.textContent = text;
  msg.style.transform = `scale(${msgScale})`;
}

yesBtn.addEventListener("click", () => {
  // reset message scaling a bit for readability
  msgScale = 1;

  // show happy image
  showImage(IMG_HAPPY, "Happy");

  setMessage(`😭💘 Thanks, ${HER_NAME}!\nScreenshot this then send it to me.`);
});

noBtn.addEventListener("click", () => {
  noClicks++;

  // grow YES button
  yesScale = clamp(yesScale + YES_SCALE_STEP, 1, YES_SCALE_MAX);
  yesBtn.style.transform = `scale(${yesScale})`;

  // grow message
  msgScale = clamp(msgScale + MSG_SCALE_STEP, 1, MSG_SCALE_MAX);

  const prompts = [
    `Are you sure, ${HER_NAME}?`,
    "Sure ka talaga?",
    "Final answer na ba yan?",
    "Hala 😭 really sure?",
    "Last chance pls 😔"
  ];

  alert(prompts[Math.min(noClicks - 1, prompts.length - 1)]);

  if (noClicks >= MAX_NO_CLICKS) {
    // show fake crying image + final line
    showImage(IMG_CRY, "Fake crying");
    setMessage("aww sabi mo sige ehh :(  iiyak na ko plsssss");

    // remove NO button but keep YES available
    noBtn.remove();
    return;
  }

  // for clicks 1-4, hide reaction image (optional)
  hideImage();

  const lines = [
    "😔 pls...",
    "😭 sure ka??",
    "🥺 really??",
    "WAIT WAIT—"
  ];

  setMessage(lines[noClicks - 1] || "😭");
});
