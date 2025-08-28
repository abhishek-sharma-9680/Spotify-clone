console.log("Welcome to Spotify");

// Initialize variables
let songIndex = 0;
let audioElement = new Audio("01 - Jeene Laga Hoon - MusicBadshah.Com.mp3"); // default first song
let masterPlay = document.getElementById("play");
let myProgressBar = document.getElementById("progress");
let prevBtn = document.getElementById("prev");
let nextBtn = document.getElementById("next");
let songItems = Array.from(document.getElementsByClassName("songItem"));
let playButtons = document.querySelectorAll(".playBtn");

// Songs list
let songs = [
  { songName: "jeene laga hoon", filePath: "01 - Jeene Laga Hoon - MusicBadshah.Com.mp3", coverPath: "cover1.jpg" },
  { songName: "jogi", filePath: "01 - Jogi - DownloadMing.LA.mp3", coverPath: "cover2.jpg" },
  { songName: "Kal se koi", filePath: "01  Kal Se Koi - www.downloadming.com.mp3", coverPath: "cover3.jpg" },
  { songName: "Aap mujhe acche lagne lage ho", filePath: "01 Aap Mujhe Achay Lagne Lage - www.downloadming.com.mp3", coverPath: "cover4.jpg" },
  { songName: "Zarrorat", filePath: "Zaroorat_(Ek_Villain)-(DJmaza.in).mp3", coverPath: "cover5.jpg" },
  { songName: "chura liya hai", filePath: "01 Chura Liyaa Hai Tumne.mp3", coverPath: "cover6.jpg" },
  { songName: "Ek Mulaqat", filePath: "01 EK Mulaqat - WapLoft.Com.mp3", coverPath: "cover7.jpg" }
];

// Handle master play button (bottom controls)
masterPlay.addEventListener("click", () => {
  if (audioElement.paused || audioElement.currentTime <= 0) {
    audioElement.play();
    masterPlay.innerText = "⏸️"; // change icon to pause
  } else {
    audioElement.pause();
    masterPlay.innerText = "▶️"; // change icon to play
  }
});

// Update progress bar
audioElement.addEventListener("timeupdate", () => {
  let progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);
  myProgressBar.value = progress;
});

// Seek song on progress bar change
myProgressBar.addEventListener("change", () => {
  audioElement.currentTime = (myProgressBar.value * audioElement.duration) / 100;
});

// Play specific song when clicking "play" button inside songItem
playButtons.forEach((btn, index) => {
  btn.addEventListener("click", () => {
    songIndex = index;
    audioElement.src = songs[songIndex].filePath;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.innerText = "⏸️";

    // Reset all play buttons
    playButtons.forEach((b) => (b.innerText = "play"));
    btn.innerText = "pause";
  });
});

// Handle next button
nextBtn.addEventListener("click", () => {
  songIndex = (songIndex + 1) % songs.length;
  audioElement.src = songs[songIndex].filePath;
  audioElement.currentTime = 0;
  audioElement.play();
  masterPlay.innerText = "⏸️";
});

// Handle previous button
prevBtn.addEventListener("click", () => {
  songIndex = (songIndex - 1 + songs.length) % songs.length;
  audioElement.src = songs[songIndex].filePath;
  audioElement.currentTime = 0;
  audioElement.play();
  masterPlay.innerText = "⏸️";
});
