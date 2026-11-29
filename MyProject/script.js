const bookPasswordLock = document.getElementById("bookPasswordLock");
const bookPasswordForm = document.getElementById("bookPasswordForm");
const queenDigits = [...bookPasswordForm.querySelectorAll(".queen-digit")];
const bookPasswordError = document.getElementById("bookPasswordError");

queenDigits.forEach((digit, index) => {
  digit.addEventListener("input", () => {
    digit.value = digit.value.replace(/\D/g, "").slice(-1);
    if (digit.value && queenDigits[index + 1]) queenDigits[index + 1].focus();
  });
  digit.addEventListener("keydown", (event) => {
    if (event.key === "Backspace" && !digit.value && queenDigits[index - 1]) {
      queenDigits[index - 1].focus();
    }
  });
});

bookPasswordForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (queenDigits.map((digit) => digit.value).join("") === "2908") {
    bookPasswordError.textContent = "";

    for (let i = 0; i < 28; i += 1) {
      const heart = document.createElement("span");
      heart.className = "lock-heart-float";
      heart.textContent = i % 3 === 0 ? "♥" : i % 2 === 0 ? "🩵" : "🩷";
      heart.style.setProperty("--heart-x", `${5 + Math.random() * 90}%`);
      heart.style.setProperty("--heart-size", `${10 + Math.random() * 12}px`);
      heart.style.setProperty("--heart-time", `${2.8 + Math.random() * 1.8}s`);
      heart.style.setProperty("--heart-sway", `${-70 + Math.random() * 140}px`);
      heart.style.setProperty("--heart-drift", `${-110 + Math.random() * 220}px`);
      heart.style.setProperty("--heart-turn", `${-40 + Math.random() * 80}deg`);
      heart.style.setProperty("--heart-color", i % 2 === 0 ? "#74a7d8" : "#d95a96");
      heart.style.animationDelay = `${Math.random() * .55}s`;
      document.body.appendChild(heart);
      heart.addEventListener("animationend", () => heart.remove());
    }

    bookPasswordLock.classList.add("unlocked");
    window.setTimeout(() => {
      bookPasswordLock.hidden = true;
      document.getElementById("bookStage").classList.add("visible");
      queenDigits[0].blur();
    }, 700);
  } else {
    bookPasswordError.textContent = "Not quite. Remember her special day.";
    queenDigits.forEach((digit) => { digit.value = ""; });
    queenDigits[0].focus();
  }
});

const bookPages = [...document.querySelectorAll("[data-book-page]")];
const bookDots = [...document.querySelectorAll(".book-page-dots span")];
const previousStoryPage = document.getElementById("previousStoryPage");
const nextStoryPage = document.getElementById("nextStoryPage");
let currentBookPage = 0;

function showBookPage(index, direction = "next") {
  if (index < 0 || index >= bookPages.length) return;

  bookPages[currentBookPage].classList.remove("active");
  bookPages[currentBookPage].classList.remove("flip-next", "flip-prev");
  currentBookPage = index;

  const page = bookPages[currentBookPage];
  page.classList.remove("flip-next", "flip-prev");
  void page.offsetWidth;
  page.classList.add("active", direction === "next" ? "flip-next" : "flip-prev");

  bookDots.forEach((dot, dotIndex) => {
    dot.classList.toggle("active", dotIndex === currentBookPage);
  });
  previousStoryPage.disabled = currentBookPage === 0;
  nextStoryPage.disabled = currentBookPage === bookPages.length - 1;

  document.getElementById("bookStage").scrollIntoView({ behavior: "smooth", block: "center" });
}

previousStoryPage.addEventListener("click", () => showBookPage(currentBookPage - 1, "prev"));
nextStoryPage.addEventListener("click", () => showBookPage(currentBookPage + 1, "next"));
bookDots.forEach((dot, index) => dot.addEventListener("click", () => showBookPage(index, index > currentBookPage ? "next" : "prev")));

previousStoryPage.disabled = true;

const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

const galleryAlbums = [
  {
    label: "Birthday Boy",
    directory: "birthday boy",
    files: [
      "WhatsApp Image 2026-10-19 at 1.43.28 PM.jpeg",
      "WhatsApp Image 2026-10-19 at 1.43.30 PM.jpeg",
      "WhatsApp Image 2026-10-19 at 3.47.12 PM.jpeg",
      "WhatsApp Image 2026-10-19 at 3.47.32 PM.jpeg",
      "WhatsApp Image 2026-10-19 at 3.48.23 PM.jpeg",
      "WhatsApp Image 2026-10-19 at 3.48.41 PM.jpeg",
      "WhatsApp Image 2026-10-19 at 3.49.02 PM.jpeg",
      "WhatsApp Image 2026-10-19 at 3.49.15 PM.jpeg",
      "WhatsApp Image 2026-10-19 at 3.49.36 PM.jpeg",
      "WhatsApp Image 2026-10-19 at 3.49.58 PM.jpeg",
      "WhatsApp Image 2026-10-19 at 3.50.29 PM.jpeg",
      "WhatsApp Image 2026-10-19 at 3.50.55 PM.jpeg",
      "WhatsApp Image 2026-10-19 at 3.51.12 PM.jpeg",
      "WhatsApp Image 2026-10-19 at 3.51.25 PM.jpeg",
      "WhatsApp Image 2026-10-19 at 3.51.39 PM.jpeg",
      "WhatsApp Image 2026-10-19 at 3.51.54 PM.jpeg",
      "WhatsApp Image 2026-10-19 at 3.52.12 PM.jpeg",
      "WhatsApp Image 2026-10-19 at 3.52.27 PM.jpeg",
      "WhatsApp Image 2026-10-19 at 3.52.59 PM.jpeg",
      "WhatsApp Image 2026-10-19 at 3.54.07 PM.jpeg",
      "WhatsApp Image 2026-11-29 at 2.13.53 PM (1).jpeg",
      "WhatsApp Image 2026-11-29 at 2.13.53 PM.jpeg",
      "WhatsApp Image 2026-11-29 at 2.13.54 PM (2).jpeg",
      "WhatsApp Image 2026-11-29 at 2.13.54 PM (3).jpeg",
      "WhatsApp Image 2026-11-29 at 2.13.55 PM (1).jpeg",
      "WhatsApp Image 2026-11-29 at 2.13.55 PM (2).jpeg",
      "WhatsApp Image 2026-11-29 at 2.13.55 PM.jpeg",
      "WhatsApp Image 2026-11-29 at 2.13.56 PM.jpeg",
    ],
  },
  {
    label: "Family",
    directory: "👨‍👩‍👧‍👦 Family",
    files: [
      "WhatsApp Image 2026-10-19 at 1.33.31 PM.jpeg",
      "WhatsApp Image 2026-10-19 at 3.54.32 PM.jpeg",
      "WhatsApp Image 2026-10-19 at 11.45.58 PM.jpeg",
      "WhatsApp Image 2026-11-29 at 2.13.49 PM.jpeg",
      "WhatsApp Image 2026-11-29 at 2.13.50 PM (1).jpeg",
      "WhatsApp Image 2026-11-29 at 2.13.50 PM (2).jpeg",
      "WhatsApp Image 2026-11-29 at 2.13.50 PM.jpeg",
      "WhatsApp Image 2026-11-29 at 2.13.51 PM.jpeg",
      "WhatsApp Image 2026-11-29 at 2.13.52 PM (2).jpeg",
      "WhatsApp Image 2026-11-29 at 3.00.52 PM (2).jpeg",
      "WhatsApp Image 2026-11-29 at 3.00.52 PM (3).jpeg",
    ],
  },
  {
    label: "Special moments",
    directory: "annaaaa",
    files: [
      "WhatsApp Image 2026-11-29 at 2.13.52 PM (1).jpeg",
      "WhatsApp Image 2026-11-29 at 2.13.52 PM (3).jpeg",
      "WhatsApp Image 2026-11-29 at 2.13.53 PM (2).jpeg",
      "WhatsApp Image 2026-11-29 at 2.13.54 PM (1).jpeg",
      "WhatsApp Image 2026-11-29 at 2.13.54 PM.jpeg",
      "WhatsApp Image 2026-11-29 at 2.13.56 PM (1).jpeg",
      "WhatsApp Image 2026-11-29 at 3.06.23 PM.jpeg",
    ],
  },
  {
    label: "Lifeline",
    directory: "lifeline",
    files: [
      "WhatsApp Image 2026-10-22 at 12.52.42 AM.jpeg",
      "WhatsApp Image 2026-10-22 at 12.52.43 AM (1).jpeg",
      "WhatsApp Image 2026-10-22 at 12.52.43 AM.jpeg",
      "WhatsApp Image 2026-10-22 at 12.52.44 AM (1).jpeg",
      "WhatsApp Image 2026-10-22 at 12.52.44 AM (2).jpeg",
      "WhatsApp Image 2026-10-22 at 12.52.44 AM.jpeg",
      "WhatsApp Image 2026-11-29 at 3.00.49 PM (1).jpeg",
      "WhatsApp Image 2026-11-29 at 3.00.49 PM.jpeg",
      "WhatsApp Image 2026-11-29 at 3.00.50 PM (1).jpeg",
      "WhatsApp Image 2026-11-29 at 3.00.50 PM.jpeg",
      "WhatsApp Image 2026-11-29 at 3.00.51 PM (1).jpeg",
      "WhatsApp Image 2026-11-29 at 3.00.51 PM (2).jpeg",
      "WhatsApp Image 2026-11-29 at 3.00.51 PM.jpeg",
      "WhatsApp Image 2026-11-29 at 3.00.52 PM (1).jpeg",
      "WhatsApp Image 2026-11-29 at 3.00.52 PM.jpeg",
      "WhatsApp Image 2026-11-29 at 3.11.06 PM.jpeg",
      "WhatsApp Image 2026-11-29 at 3.11.07 PM (1).jpeg",
      "WhatsApp Image 2026-11-29 at 3.11.07 PM (2).jpeg",
      "WhatsApp Image 2026-11-29 at 3.11.07 PM.jpeg",
      "WhatsApp Image 2026-11-29 at 3.11.08 PM (1).jpeg",
      "WhatsApp Image 2026-11-29 at 3.11.08 PM.jpeg",
      "WhatsApp Image 2026-11-29 at 3.12.30 PM.jpeg",
      "WhatsApp Image 2026-11-29 at 3.12.31 PM (1).jpeg",
      "WhatsApp Image 2026-11-29 at 3.12.31 PM.jpeg",
      "WhatsApp Image 2026-11-29 at 3.12.32 PM (1).jpeg",
      "WhatsApp Image 2026-11-29 at 3.12.32 PM (2).jpeg",
      "WhatsApp Image 2026-11-29 at 3.12.32 PM.jpeg",
      "WhatsApp Image 2026-11-29 at 3.12.33 PM (1).jpeg",
      "WhatsApp Image 2026-11-29 at 3.12.33 PM (2).jpeg",
      "WhatsApp Image 2026-11-29 at 3.12.33 PM.jpeg",
      "WhatsApp Image 2026-11-29 at 3.12.34 PM (1).jpeg",
      "WhatsApp Image 2026-11-29 at 3.12.34 PM (2).jpeg",
      "WhatsApp Image 2026-11-29 at 3.12.34 PM (3).jpeg",
      "WhatsApp Image 2026-11-29 at 3.12.34 PM.jpeg",
      "WhatsApp Image 2026-11-29 at 3.12.35 PM (1).jpeg",
      "WhatsApp Image 2026-11-29 at 3.12.35 PM.jpeg",
      "WhatsApp Image 2026-11-29 at 3.32.50 PM.jpeg",
      "WhatsApp Image 2026-11-29 at 8.45.02 PM - Copy.jpeg",
    ],
  },
  {
    label: "Black Memories",
    directory: "🖤 Black Memories",
    files: [
      "WhatsApp Image 2026-10-19 at 10.56.10 PM.jpeg",
      "WhatsApp Image 2026-10-19 at 10.56.11 PM (1).jpeg",
      "WhatsApp Image 2026-10-19 at 10.56.11 PM.jpeg",
    ],
  },
  {
    label: "She Cares",
    directory: "she-cares",
    files: [
      "boy-face.jpe",
      "girl-face.jpe",
      "WhatsApp Image 2026-11-29 at 3.00.50 PM (1).jpeg",
      "WhatsApp Image 2026-11-29 at 3.00.50 PM.jpeg",
      "WhatsApp Image 2026-11-29 at 3.00.51 PM (1).jpeg",
      "WhatsApp Image 2026-11-29 at 3.00.51 PM (2).jpeg",
      "WhatsApp Image 2026-11-29 at 3.00.51 PM.jpeg",
      "WhatsApp Image 2026-11-29 at 3.00.52 PM (1).jpeg",
      "WhatsApp Image 2026-11-29 at 3.00.52 PM.jpeg",
      "WhatsApp Image 2026-11-29 at 3.11.06 PM.jpeg",
      "WhatsApp Image 2026-11-29 at 3.11.07 PM (1).jpeg",
      "WhatsApp Image 2026-11-29 at 3.11.07 PM (2).jpeg",
      "WhatsApp Image 2026-11-29 at 3.11.07 PM.jpeg",
      "WhatsApp Image 2026-11-29 at 3.11.08 PM (1).jpeg",
      "WhatsApp Image 2026-11-29 at 3.11.08 PM.jpeg",
      "WhatsApp Image 2026-11-29 at 3.12.30 PM.jpeg",
      "WhatsApp Image 2026-11-29 at 3.12.31 PM (1).jpeg",
      "WhatsApp Image 2026-11-29 at 3.12.31 PM.jpeg",
      "WhatsApp Image 2026-11-29 at 3.12.32 PM (1).jpeg",
      "WhatsApp Image 2026-11-29 at 3.12.32 PM (2).jpeg",
      "WhatsApp Image 2026-11-29 at 3.12.32 PM.jpeg",
      "WhatsApp Image 2026-11-29 at 3.12.33 PM (1).jpeg",
      "WhatsApp Image 2026-11-29 at 3.12.33 PM (2).jpeg",
      "WhatsApp Image 2026-11-29 at 3.12.33 PM.jpeg",
      "WhatsApp Image 2026-11-29 at 3.12.34 PM (1).jpeg",
      "WhatsApp Image 2026-11-29 at 3.12.34 PM (2).jpeg",
      "WhatsApp Image 2026-11-29 at 3.12.34 PM (3).jpeg",
      "WhatsApp Image 2026-11-29 at 3.12.34 PM.jpeg",
      "WhatsApp Image 2026-11-29 at 3.12.35 PM (1).jpeg",
      "WhatsApp Image 2026-11-29 at 3.12.35 PM.jpeg",
      "WhatsApp Image 2026-11-29 at 3.32.50 PM.jpeg",
      "WhatsApp Image 2026-11-29 at 8.45.02 PM.jpeg",
    ],
  },
];

const galleryCount = document.getElementById("galleryCount");
const museumRooms = document.getElementById("museumRooms");
const museumRoom = document.getElementById("museumRoom");
const backToMuseum = document.getElementById("backToMuseum");
const previousMuseumPhoto = document.getElementById("previousMuseumPhoto");
const nextMuseumPhoto = document.getElementById("nextMuseumPhoto");
const roomLabel = document.getElementById("roomLabel");
const roomTitle = document.getElementById("roomTitle");
const roomDescription = document.getElementById("roomDescription");
const roomPhoto = document.getElementById("roomPhoto");
const roomPhotoCaption = document.getElementById("roomPhotoCaption");
const roomMusic = document.getElementById("roomMusic");
const roomMusicStatus = document.getElementById("roomMusicStatus");
const entryMusic = document.getElementById("entryMusic");
const skipEntryMusicButton = document.getElementById("skipEntryMusic");
const voiceWishAudio = document.getElementById("voiceWishAudio");
const voiceWishButton = document.getElementById("playVoiceWish");
const openForeverLetter = document.getElementById("openForeverLetter");
let entryMusicOffsetApplied = false;
let entryMusicPlayPending = false;

function seekEntryMusic() {
  if (entryMusicOffsetApplied || entryMusic.readyState < HTMLMediaElement.HAVE_METADATA) return;
  if (!Number.isFinite(entryMusic.duration) || entryMusic.duration <= 5) {
    console.error("The entry soundtrack is shorter than its selected start time.");
    return;
  }

  entryMusic.currentTime = 5;
  entryMusicOffsetApplied = true;
}

function requestEntryMusicPlayback() {
  seekEntryMusic();
  const musicPlayback = entryMusic.play();
  if (!musicPlayback) return;

  entryMusicPlayPending = true;
  musicPlayback.then(() => {
    entryMusicPlayPending = false;
  }).catch((error) => {
    entryMusicPlayPending = false;
    if (error.name !== "AbortError") {
      skipEntryMusicButton.textContent = "Play song";
      console.info("Entry soundtrack autoplay was blocked; it will retry after interaction.", error);
    }
  });
}

function startEntryMusic(event) {
  if (
    (event && skipEntryMusicButton.contains(event.target))
    || (event && voiceWishButton.contains(event.target))
    || (event && openForeverLetter.contains(event.target))
    || !museumRoom.hidden
    || !entryMusic.paused
    || entryMusicPlayPending
  ) return;

  requestEntryMusicPlayback();
}

function toggleEntryMusic() {
  if (entryMusic.paused) {
    if (entryMusicPlayPending) {
      entryMusicPlayPending = false;
      entryMusic.pause();
      skipEntryMusicButton.textContent = "Play song";
      return;
    }
    requestEntryMusicPlayback();
  } else {
    entryMusic.pause();
  }
}

function playVoiceWish() {
  voiceWishButton.disabled = true;
  voiceWishButton.textContent = "Playing her wish...";
  entryMusicPlayPending = false;
  entryMusic.pause();
  voiceWishAudio.currentTime = 0;

  const voicePlayback = voiceWishAudio.play();
  if (voicePlayback) {
    voicePlayback.catch((error) => {
      if (error.name === "AbortError") return;
      voiceWishButton.disabled = false;
      voiceWishButton.textContent = "Voice wish unavailable";
      console.error("Could not play her voice wish.", error);
      if (museumRoom.hidden) requestEntryMusicPlayback();
    });
  }
}

function stopEntryMusicFallback() {
  document.removeEventListener("pointerdown", startEntryMusic);
  document.removeEventListener("keydown", startEntryMusic);
}

skipEntryMusicButton.addEventListener("click", toggleEntryMusic);
voiceWishButton.addEventListener("click", playVoiceWish);
voiceWishAudio.addEventListener("ended", () => {
  voiceWishButton.disabled = false;
  voiceWishButton.textContent = "Listen to her wish";
  if (museumRoom.hidden) requestEntryMusicPlayback();
});
entryMusic.addEventListener("loadedmetadata", seekEntryMusic);
entryMusic.addEventListener("playing", () => {
  skipEntryMusicButton.textContent = "Pass the song";
  stopEntryMusicFallback();
});
entryMusic.addEventListener("pause", () => {
  skipEntryMusicButton.textContent = "Play song";
});
entryMusic.addEventListener("ended", () => {
  skipEntryMusicButton.textContent = "Play song";
});
entryMusic.addEventListener("error", () => {
  console.error("Could not load the entry soundtrack.", entryMusic.error);
});
entryMusic.src = "music/Manamaganini-Sathiyam.mp3";
entryMusic.load();
voiceWishAudio.src = "voice/girlfriend-birthday-wish.wav";
voiceWishAudio.load();
document.addEventListener("pointerdown", startEntryMusic);
document.addEventListener("keydown", startEntryMusic);
startEntryMusic();

const specialMoviePlayer = document.getElementById("specialMoviePlayer");
const specialMovieCounter = document.getElementById("specialMovieCounter");
const specialMovieFullscreen = document.getElementById("specialMovieFullscreen");
const specialMovieStatus = document.getElementById("specialMovieStatus");
const specialMovieGate = document.getElementById("specialMovieGate");
const specialMovieQuiz = document.getElementById("specialMovieQuiz");
const specialMovieQuizError = document.getElementById("specialMovieQuizError");
const specialMovieExperience = document.getElementById("specialMovieExperience");
const specialMovieEnding = document.getElementById("specialMovieEnding");
const replaySpecialMovie = document.getElementById("replaySpecialMovie");
const specialMovieClips = [
  "video/fam/WhatsApp Video 2026-11-29 at 3.04.08 PM.mp4",
  "video/fam/WhatsApp Video 2026-11-29 at 3.04.09 PM.mp4",
  "video/forever/WhatsApp Video 2026-11-29 at 3.12.30 PM.mp4",
  "video/forever/WhatsApp Video 2026-11-29 at 3.12.31 PM.mp4",
  "video/forever/WhatsApp Video 2026-11-29 at 3.17.23 PM.mp4",
  "video/forever/WhatsApp Video 2026-11-29 at 3.17.46 PM.mp4",
];
const specialMovieAnswers = ["Amma", "Anna", "Caroline"];
const specialMovieAttempts = specialMovieAnswers.map(() => 0);
let currentSpecialMovieClip = 0;

function loadSpecialMovieClip(index, autoplay = false) {
  currentSpecialMovieClip = index;
  specialMovieCounter.textContent = `Memory ${index + 1} of ${specialMovieClips.length}`;
  specialMovieStatus.textContent = "";
  specialMoviePlayer.src = specialMovieClips[index].split("/").map(encodeURIComponent).join("/");
  specialMoviePlayer.load();
  if (autoplay) {
    const playback = specialMoviePlayer.play();
    if (playback) {
      playback.catch((error) => {
        specialMovieStatus.textContent = "Press play to continue to the next memory.";
        console.error("Could not continue the special movie.", error);
      });
    }
  }
}

specialMoviePlayer.addEventListener("play", () => entryMusic.pause());
specialMoviePlayer.addEventListener("ended", () => {
  if (currentSpecialMovieClip < specialMovieClips.length - 1) {
    loadSpecialMovieClip(currentSpecialMovieClip + 1, true);
    return;
  }

  specialMovieExperience.hidden = true;
  specialMovieEnding.hidden = false;
  specialMovieEnding.scrollIntoView({ behavior: "smooth", block: "center" });
  startEntryMusic();
});
specialMoviePlayer.addEventListener("error", () => {
  specialMovieStatus.textContent = "This memory video could not be loaded.";
  console.error("Could not load a special movie video.", specialMoviePlayer.error);
});
specialMovieFullscreen.addEventListener("click", () => {
  if (typeof specialMoviePlayer.requestFullscreen === "function") {
    const fullscreenRequest = specialMoviePlayer.requestFullscreen();
    if (fullscreenRequest) {
      fullscreenRequest.catch((error) => {
        specialMovieStatus.textContent = "Full screen could not be opened.";
        console.error("Could not open the special movie in full screen.", error);
      });
    }
  } else if (typeof specialMoviePlayer.webkitEnterFullscreen === "function") {
    specialMoviePlayer.webkitEnterFullscreen();
  } else {
    specialMovieStatus.textContent = "Full screen is not supported by this browser.";
    console.error("This browser does not support full-screen video.");
  }
});

specialMovieQuiz.addEventListener("submit", (event) => {
  event.preventDefault();
  const questions = [...specialMovieQuiz.querySelectorAll(".movie-question")];
  let allCorrect = true;
  questions.forEach((question, index) => {
    const answerInput = question.querySelector("input");
    const hint = question.querySelector(".movie-quiz-hint");
    const answer = specialMovieAnswers[index];
    if (answerInput.value.trim().toLowerCase() === answer.toLowerCase()) {
      hint.textContent = "";
      return;
    }

    allCorrect = false;
    specialMovieAttempts[index] += 1;
    const revealedLetters = Math.min(specialMovieAttempts[index], answer.length);
    hint.textContent = `Hint: ${[...answer].map((letter, letterIndex) =>
      letterIndex < revealedLetters ? letter : "_",
    ).join(" ")}`;
  });

  if (!allCorrect) {
    specialMovieQuizError.textContent = "Not quite. Each wrong answer reveals another letter.";
    return;
  }

  specialMovieQuizError.textContent = "";
  specialMovieGate.hidden = true;
  specialMovieExperience.hidden = false;
  loadSpecialMovieClip(0);
  specialMoviePlayer.focus();
});

replaySpecialMovie.addEventListener("click", () => {
  specialMovieEnding.hidden = true;
  specialMovieExperience.hidden = false;
  loadSpecialMovieClip(0, true);
});

const foreverLetterButtonLabel = document.getElementById("foreverLetterButtonLabel");
const foreverLetterPaper = document.getElementById("foreverLetterPaper");
const foreverLetterMusic = document.getElementById("foreverLetterMusic");
const foreverLetterMusicStatus = document.getElementById("foreverLetterMusicStatus");
let resumeEntryMusicAfterLetter = false;
let foreverLetterMusicRequest = 0;

function seekForeverLetterMusic(request) {
  if (request !== foreverLetterMusicRequest || foreverLetterPaper.hidden) return false;
  if (!Number.isFinite(foreverLetterMusic.duration) || foreverLetterMusic.duration <= 80) {
    foreverLetterMusic.pause();
    foreverLetterMusicStatus.textContent = "The letter song cannot start at 01:20.";
    console.error("The letter soundtrack is shorter than its selected start time.");
    return false;
  }

  foreverLetterMusic.currentTime = 80;
  return true;
}

openForeverLetter.addEventListener("click", () => {
  const isOpening = foreverLetterPaper.hidden;
  foreverLetterPaper.hidden = !isOpening;
  openForeverLetter.setAttribute("aria-expanded", String(isOpening));
  foreverLetterButtonLabel.textContent = isOpening ? "Close your letter" : "Open your letter";
  foreverLetterPaper.classList.remove("is-opening");

  if (isOpening) {
    resumeEntryMusicAfterLetter = !entryMusic.paused || entryMusicPlayPending;
    entryMusicPlayPending = false;
    entryMusic.pause();
    foreverLetterMusicStatus.textContent = "Loading the letter song...";
    const request = ++foreverLetterMusicRequest;
    if (foreverLetterMusic.error) {
      foreverLetterMusicStatus.textContent = "The letter song could not be loaded.";
      console.error("Could not load the letter soundtrack.", foreverLetterMusic.error);
    } else {
      let canRequestPlayback = true;
      if (foreverLetterMusic.readyState >= HTMLMediaElement.HAVE_METADATA) {
        canRequestPlayback = seekForeverLetterMusic(request);
      } else {
        foreverLetterMusic.addEventListener("loadedmetadata", () => {
          seekForeverLetterMusic(request);
        }, { once: true });
      }

      const musicPlayback = canRequestPlayback ? foreverLetterMusic.play() : null;
      if (musicPlayback) {
        musicPlayback.then(() => {
          if (request === foreverLetterMusicRequest && !foreverLetterPaper.hidden) {
            foreverLetterMusicStatus.textContent = "Playing the letter song from 01:20.";
          }
        }).catch((error) => {
          if (request !== foreverLetterMusicRequest || error.name === "AbortError") return;
          foreverLetterMusicStatus.textContent = "The letter song could not be played.";
          console.error("Could not play the letter soundtrack.", error);
        });
      } else if (canRequestPlayback) {
        foreverLetterMusicStatus.textContent = "Playing the letter song from 01:20.";
      }
    }

    void foreverLetterPaper.offsetWidth;
    foreverLetterPaper.classList.add("is-opening");
    foreverLetterPaper.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }

  foreverLetterMusicRequest += 1;
  foreverLetterMusic.pause();
  foreverLetterMusicStatus.textContent = "Letter song paused.";
  if (resumeEntryMusicAfterLetter && museumRoom.hidden) requestEntryMusicPlayback();
  resumeEntryMusicAfterLetter = false;
});

foreverLetterMusic.addEventListener("error", () => {
  if (foreverLetterPaper.hidden) return;
  foreverLetterMusicStatus.textContent = "The letter song could not be loaded.";
  console.error("Could not load the letter soundtrack.", foreverLetterMusic.error);
});
foreverLetterMusic.src = "music/Kalla Nikkiriye.mp3";
foreverLetterMusic.load();

const galleryCaptions = {
  "Birthday Boy": [
    "The birthday boy, making every moment brighter.",
    "The star of the day and the story.",
    "A special day for a one-of-a-kind person.",
  ],
  Family: [
    "Home is wherever we are together.",
    "My forever kind of people.",
    "Love begins at home.",
    "Every family moment is a treasure.",
  ],
  "Special moments": [
    "One little moment, a lifetime of memories.",
    "Some days stay with us forever.",
    "Ordinary moments, extraordinary memories.",
    "A memory worth keeping close.",
  ],
  Lifeline: [
    "With you, every moment feels brighter.",
    "My favourite place is beside you.",
    "Every little moment becomes our story.",
    "Life is sweeter with you in it.",
  ],
  "Black Memories": [
    "Old memories, endless warmth.",
    "Some moments never lose their magic.",
    "A timeless memory to keep close.",
  ],
  "She Cares": [
    "Her care makes every day brighter.",
    "Two hearts, one beautiful story.",
    "Love is in the little things.",
  ],
};
const roomDetails = {
  "Birthday Boy": {
    description: "A little celebration for the boy who makes our days brighter.",
    musicPath: "music/Veezha Veera.mp3",
    musicStartTime: 35,
  },
  Family: {
    description: "The people and moments that will always feel like home.",
    musicPath: "music/Yaarenna-Sonnalum-MassTamilan.fm.mp3",
    musicStartTime: 30,
  },
  "Special moments": {
    description: "Small moments that became unforgettable chapters.",
    musicPath: "music/Pattu-Onnu.mp3",
    musicStartTime: 185,
  },
  Lifeline: {
    description: "The smiles and little moments that make our story ours.",
    musicPath: "music/Kadhaippoma-MassTamilan.io.mp3",
    musicStartTime: 123,
  },
  "Black Memories": {
    description: "Old memories that still feel close to the heart.",
    musicPath: "music/Pallikoodam-The-Farewell-Song-MassTamilan.org.mp3",
    musicStartTime: 145,
  },
  "She Cares": {
    description: "A room for kindness, care and all the little things.",
    musicPath: "music/Enakkaaga-Poranthaayae.mp3",
    musicStartTime: 67,
  },
};
const galleryPhotos = galleryAlbums.flatMap(({ label, directory, files }) =>
  files.map((filename, index) => ({
    label,
    filename,
    caption: galleryCaptions[label][index % galleryCaptions[label].length],
    src: `images/${directory ? `${encodeURIComponent(directory)}/` : ""}${encodeURIComponent(filename)}`,
  })),
);
const agePhotoMosaic = document.getElementById("agePhotoMosaic");
const ageMosaicColumns = 36;
const ageMosaicRows = 16;
const ageNumberMask = document.createElement("canvas");
ageNumberMask.width = ageMosaicColumns;
ageNumberMask.height = ageMosaicRows;
const ageNumberContext = ageNumberMask.getContext("2d", { willReadFrequently: true });
if (!ageNumberContext) {
  console.error("Could not create the age mosaic mask.");
} else {
  ageNumberContext.fillStyle = "#fff";
  ageNumberContext.font = "bold 13px Arial";
  ageNumberContext.textAlign = "center";
  ageNumberContext.textBaseline = "middle";
  ageNumberContext.translate(ageMosaicColumns / 2, ageMosaicRows / 2);
  ageNumberContext.scale(1.55, 1);
  ageNumberContext.fillText("20", 0, 0);

  const maskPixels = ageNumberContext.getImageData(0, 0, ageMosaicColumns, ageMosaicRows).data;
  const ageMosaicCells = [];
  for (let y = 0; y < ageMosaicRows; y += 1) {
    for (let x = 0; x < ageMosaicColumns; x += 1) {
      if (maskPixels[(y * ageMosaicColumns + x) * 4 + 3] > 48) {
        ageMosaicCells.push({ x, y });
      }
    }
  }

  if (ageMosaicCells.length < galleryPhotos.length) {
    console.error("The age mosaic mask does not have enough photo tiles for every memory.");
  } else {
    agePhotoMosaic.style.gridTemplateColumns = `repeat(${ageMosaicColumns}, minmax(0, 1fr))`;
    agePhotoMosaic.style.gridTemplateRows = `repeat(${ageMosaicRows}, minmax(0, 1fr))`;
    agePhotoMosaic.style.aspectRatio = `${ageMosaicColumns} / ${ageMosaicRows}`;
    agePhotoMosaic.replaceChildren(...ageMosaicCells.map(({ x, y }, index) => {
      const photo = galleryPhotos[index % galleryPhotos.length];
      const image = document.createElement("img");
      image.src = photo.src;
      image.alt = `${photo.label} memory in the number 20`;
      image.loading = "lazy";
      image.decoding = "async";
      image.style.gridColumn = String(x + 1);
      image.style.gridRow = String(y + 1);
      return image;
    }));
  }
}
document.getElementById("ageMosaicCount").textContent =
  `${galleryPhotos.length} photos, one beautiful story.`;
const galleryRoomNames = [...new Set(galleryAlbums.map((album) => album.label))];
let activeRoomPhotos = [];
let currentMuseumPhoto = 0;
let activeRoomCard = null;
let roomMusicRequest = 0;

function photoTimestamp(filename) {
  const dateTime = filename.match(/(\d{4})-(\d{2})-(\d{2}) at (\d{1,2})\.(\d{2})\.(\d{2}) (AM|PM)/i);
  if (!dateTime) return Number.NEGATIVE_INFINITY;

  const [, year, month, day, rawHour, minute, second, meridiem] = dateTime;
  const hour = Number(rawHour) % 12 + (meridiem.toUpperCase() === "PM" ? 12 : 0);
  return Date.UTC(Number(year), Number(month) - 1, Number(day), hour, Number(minute), Number(second));
}

function photosForRoom(label) {
  return galleryPhotos
    .filter((photo) => photo.label === label)
    .sort((a, b) =>
      photoTimestamp(a.filename) - photoTimestamp(b.filename)
      || a.filename.localeCompare(b.filename, undefined, { numeric: true }),
    );
}

function showRoom(label) {
  const details = roomDetails[label];
  activeRoomPhotos = photosForRoom(label);
  if (!details || activeRoomPhotos.length === 0) return;

  museumRooms.hidden = true;
  museumRoom.hidden = false;
  document.body.classList.add("museum-room-open");
  entryMusic.pause();
  currentMuseumPhoto = 0;
  roomLabel.textContent = `MEMORY ROOM ${String(galleryRoomNames.indexOf(label) + 1).padStart(2, "0")}`;
  roomTitle.textContent = label;
  roomDescription.textContent = details.description;
  museumRoom.setAttribute("aria-label", `${label} room`);
  roomMusicStatus.textContent = "";
  const musicRequest = ++roomMusicRequest;
  roomMusic.pause();
  roomMusic.currentTime = 0;
  roomMusic.onloadedmetadata = () => {
    if (musicRequest !== roomMusicRequest || museumRoom.hidden) return;
    if (!Number.isFinite(roomMusic.duration) || details.musicStartTime >= roomMusic.duration) {
      roomMusic.pause();
      roomMusicStatus.textContent = "The room soundtrack could not be played.";
      console.error(`The ${label} room soundtrack is shorter than its selected start time.`);
      return;
    }

    roomMusic.currentTime = details.musicStartTime;
  };
  roomMusic.onerror = () => {
    if (musicRequest !== roomMusicRequest || museumRoom.hidden) return;
    roomMusicStatus.textContent = "The room soundtrack could not be played.";
    console.error(`Could not load the ${label} room soundtrack.`, roomMusic.error);
  };
  roomMusic.src = details.musicPath.split("/").map(encodeURIComponent).join("/");
  roomMusic.loop = true;
  roomMusic.load();
  const musicPlayback = roomMusic.play();
  if (musicPlayback) {
    musicPlayback.catch((error) => {
      if (musicRequest !== roomMusicRequest || museumRoom.hidden) return;
      roomMusicStatus.textContent = "The room soundtrack could not be played.";
      console.error(`Could not play the ${label} room soundtrack.`, error);
    });
  }

  renderMuseumPhoto();
  backToMuseum.focus();
}

function renderMuseumPhoto() {
  const photo = activeRoomPhotos[currentMuseumPhoto];
  if (!photo) return;

  const date = photo.filename.match(/\d{4}-\d{2}-\d{2}/);
  roomPhoto.src = photo.src;
  roomPhoto.alt = `${photo.label} memory${date ? ` from ${date[0]}` : ""}`;
  roomPhotoCaption.textContent = photo.caption;
  galleryCount.textContent = `${String(currentMuseumPhoto + 1).padStart(2, "0")} / ${String(activeRoomPhotos.length).padStart(2, "0")}`;
  previousMuseumPhoto.disabled = currentMuseumPhoto === 0;
  nextMuseumPhoto.disabled = currentMuseumPhoto === activeRoomPhotos.length - 1;
}

function changeMuseumPhoto(step) {
  const nextIndex = currentMuseumPhoto + step;
  if (nextIndex < 0 || nextIndex >= activeRoomPhotos.length) return;
  currentMuseumPhoto = nextIndex;
  renderMuseumPhoto();
}

museumRooms.replaceChildren(...galleryRoomNames.map((label, index) => {
  const roomPhotos = photosForRoom(label);
  const card = document.createElement("button");
  card.type = "button";
  card.className = "museum-room-card";
  card.setAttribute("aria-label", `Enter ${label} room with ${roomPhotos.length} photos`);

  const cover = document.createElement("img");
  cover.src = roomPhotos[0].src;
  cover.alt = "";
  cover.loading = "lazy";
  cover.decoding = "async";

  const cardBody = document.createElement("span");
  cardBody.className = "museum-room-card-body";
  const number = document.createElement("span");
  number.className = "museum-room-number";
  number.textContent = `ROOM ${String(index + 1).padStart(2, "0")}`;
  const title = document.createElement("strong");
  title.textContent = label;
  const description = document.createElement("span");
  description.textContent = roomDetails[label].description;
  const enterLabel = document.createElement("span");
  enterLabel.className = "museum-room-enter";
  enterLabel.textContent = `Explore ${roomPhotos.length} ${roomPhotos.length === 1 ? "memory" : "memories"} →`;

  cardBody.append(number, title, description, enterLabel);
  card.append(cover, cardBody);
  card.addEventListener("click", () => {
    activeRoomCard = card;
    showRoom(label);
  });
  return card;
}));

previousMuseumPhoto.addEventListener("click", () => changeMuseumPhoto(-1));
nextMuseumPhoto.addEventListener("click", () => changeMuseumPhoto(1));

backToMuseum.addEventListener("click", () => {
  roomMusicRequest += 1;
  roomMusic.pause();
  roomMusic.currentTime = 0;
  roomMusic.onloadedmetadata = null;
  roomMusic.onerror = null;
  roomMusic.removeAttribute("src");
  roomMusic.load();
  roomMusicStatus.textContent = "";
  museumRoom.hidden = true;
  museumRooms.hidden = false;
  document.body.classList.remove("museum-room-open");
  startEntryMusic();
  if (activeRoomCard) activeRoomCard.focus();
});

document.addEventListener("keydown", (event) => {
  if (museumRoom.hidden) return;
  if (event.key === "Escape") backToMuseum.click();
  if (event.key === "ArrowLeft") changeMuseumPhoto(-1);
  if (event.key === "ArrowRight") changeMuseumPhoto(1);
});
