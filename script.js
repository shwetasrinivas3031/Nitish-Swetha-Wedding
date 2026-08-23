window.addEventListener("load",()=>setTimeout(()=>document.getElementById("loader").classList.add("hide"),500));
const weddingDate = new Date("2026-08-30T23:28:00+05:30").getTime();
function updateCountdown(){
  const diff=weddingDate-Date.now();
  const ids=["days","hours","minutes","seconds"];
  if(diff<=0){ids.forEach(id=>document.getElementById(id).textContent="00");return}
  const vals=[
    Math.floor(diff/86400000),
    Math.floor(diff/3600000)%24,
    Math.floor(diff/60000)%60,
    Math.floor(diff/1000)%60
  ];
  ids.forEach((id,i)=>document.getElementById(id).textContent=String(vals[i]).padStart(2,"0"));
}
updateCountdown();setInterval(updateCountdown,1000);
window.addEventListener("scroll",()=>document.querySelector("nav").classList.toggle("scrolled",scrollY>50));
const music=document.getElementById("music"), btn=document.getElementById("musicBtn");
btn.addEventListener("click",()=>{ if(!music.src){alert("Add your wedding music file as music.mp3 in this folder, then tap the music button.");return} music.paused?music.play():music.pause();});
