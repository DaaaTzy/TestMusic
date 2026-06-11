
const audio=document.getElementById('audio');
const ws=WaveSurfer.create({container:'#waveform',height:160});
document.getElementById('file').onchange=e=>{
 const f=e.target.files[0];
 if(!f)return;
 const u=URL.createObjectURL(f);
 audio.src=u;
 ws.load(u);
};
document.getElementById('play').onclick=()=>ws.playPause();
document.getElementById('volume').oninput=e=>{
 audio.volume=e.target.value;
 ws.setVolume(e.target.value);
};
document.getElementById('speed').oninput=e=>{
 audio.playbackRate=e.target.value;
};
