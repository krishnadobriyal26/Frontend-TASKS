const songs = [

{
title:"Putt Jamm Te lau",
artist:"PREM DHILLON",
src:"music/song1.mp3",
cover:"images/cover1.jpg"
},

{
title:"Headliner",
artist:"NAVAAN SANDHU",
src:"music/song2.mp3",
cover:"images/cover2.jpg"
},

{
title:"BACK OUTSIDE",
artist:"SARDARA, SUKHA",
src:"music/song3.mp3",
cover:"images/cover3.jpg"
}

];

const audio=document.getElementById("audio");

const title=document.getElementById("title");
const artist=document.getElementById("artist");
const cover=document.getElementById("cover");

const playBtn=document.getElementById("play");
const nextBtn=document.getElementById("next");
const prevBtn=document.getElementById("prev");

const progress=document.getElementById("progress");
const currentTime=document.getElementById("currentTime");
const duration=document.getElementById("duration");

const volume=document.getElementById("volume");
const playlist=document.getElementById("playlist");

let currentSong=0;

function loadSong(index){

audio.src=songs[index].src;

title.innerText=songs[index].title;
artist.innerText=songs[index].artist;
cover.src=songs[index].cover;

document.querySelectorAll("li").forEach(li=>li.classList.remove("active"));

playlist.children[index].classList.add("active");

}

songs.forEach((song,index)=>{

const li=document.createElement("li");

li.innerText=song.title+" - "+song.artist;

li.onclick=()=>{

currentSong=index;

loadSong(currentSong);

audio.play();

playBtn.innerHTML="⏸";

};

playlist.appendChild(li);

});

loadSong(currentSong);

playBtn.onclick=()=>{

if(audio.paused){

audio.play();

playBtn.innerHTML="⏸";

}else{

audio.pause();

playBtn.innerHTML="▶";

}

};

nextBtn.onclick=()=>{

currentSong++;

if(currentSong>=songs.length){

currentSong=0;

}

loadSong(currentSong);

audio.play();

playBtn.innerHTML="⏸";

};

prevBtn.onclick=()=>{

currentSong--;

if(currentSong<0){

currentSong=songs.length-1;

}

loadSong(currentSong);

audio.play();

playBtn.innerHTML="⏸";

};

audio.addEventListener("timeupdate",()=>{

progress.value=(audio.currentTime/audio.duration)*100||0;

currentTime.innerText=format(audio.currentTime);

duration.innerText=format(audio.duration);

});

progress.oninput=()=>{

audio.currentTime=(progress.value/100)*audio.duration;

};

volume.oninput=()=>{

audio.volume=volume.value;

};

audio.onended=()=>{

nextBtn.click();

};

function format(time){

if(isNaN(time)) return "0:00";

let min=Math.floor(time/60);

let sec=Math.floor(time%60);

if(sec<10){

sec="0"+sec;

}

return min+":"+sec;

}