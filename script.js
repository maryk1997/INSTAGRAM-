const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

const launchDate = new Date();
launchDate.setDate(launchDate.getDate() + 2);

function updateCountdown(){
  const now = new Date();
  const distance = launchDate - now;

  if(distance <= 0){
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    secondsEl.textContent = "00";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  daysEl.textContent = String(days).padStart(2, "0");
  hoursEl.textContent = String(hours).padStart(2, "0");
  minutesEl.textContent = String(minutes).padStart(2, "0");
  secondsEl.textContent = String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);


// MUSIC

const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");

let playing = false;

musicBtn.addEventListener("click", async () => {
  try{
    if(!playing){
      await bgMusic.play();
      musicBtn.textContent = "Ⅱ";
      musicBtn.classList.add("playing");
      playing = true;
    }else{
      bgMusic.pause();
      musicBtn.textContent = "♫";
      musicBtn.classList.remove("playing");
      playing = false;
    }
  }catch(error){
    console.log("Music cannot autoplay before user interaction.");
  }
});