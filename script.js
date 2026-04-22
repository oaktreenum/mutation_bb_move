const video = document.getElementById("protein-video");
const toggle = document.getElementById("video-toggle");
const overlay = document.getElementById("video-overlay");
const playLabel = document.getElementById("play-label");
let hasStarted = false;

function setPlayingState(isPlaying) {
  toggle.classList.toggle("is-playing", isPlaying);
  toggle.setAttribute("aria-pressed", String(isPlaying));
  toggle.setAttribute("aria-label", isPlaying ? "Stop protein animation" : "Play protein animation");
  if (!hasStarted) {
    playLabel.textContent = "Play trajectory";
  }
}

async function togglePlayback() {
  if (video.paused) {
    try {
      await video.play();
      hasStarted = true;
      overlay.classList.add("is-hidden");
      setPlayingState(true);
    } catch (_error) {
      setPlayingState(false);
    }
    return;
  }

  video.pause();
  video.currentTime = 0;
  setPlayingState(false);
}

toggle.addEventListener("click", togglePlayback);
video.addEventListener("ended", () => setPlayingState(false));
video.addEventListener("pause", () => setPlayingState(false));

setPlayingState(false);
