// Plays the video when the page opens. Browsers often block sound until a click,
// so if that happens it plays silently and shows a "Turn on sound" button.
const video = document.querySelector("video"), sound = document.getElementById("sound");
video.addEventListener("volumechange", () => { if (!video.muted) sound.hidden = true; });
sound.addEventListener("click", () => { video.muted = false; video.currentTime = 0; video.play(); });

async function start() {
  try { await video.play(); return; } catch {}
  // Load it again as a silent video, so nothing left from the blocked try can stop it.
  video.muted = true;
  video.load();
  try { await video.play(); sound.hidden = false; } catch { video.muted = false; }
}
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) start();
