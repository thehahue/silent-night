import {icon} from './sprites.js';
import {showState, route} from './scene.js';

const $ = id => document.getElementById(id);
const rooms = ['Kamin', 'Katze', 'Kind', 'Hund', 'Oma', 'Baum'];
const moves = [...document.querySelectorAll('[data-move]')];
const names = {SCHLEICHEN:'Schleichen', RENNEN:'Rennen', WARTEN:'Warten', KEKS:'Keks', ABLEGEN:'Ablegen'};
const outcome = {ENTDECKT:'Alle wach!', ZU_SPAET:'Zu spät!', GEWONNEN:'Frohe Weihnachten!'};
let game, running=false, busy=false, timer, reveal, audio, enabled=false;
const meter = Array.from({length:8},()=> $('meter').appendChild(document.createElement('i')));

function play(notes) {
  if(!enabled) return;
  notes.forEach((freq,i)=>{
    const tone=audio.createOscillator(), gain=audio.createGain();
    const start=audio.currentTime+i*.12;
    tone.type='triangle';
    tone.frequency.value=freq;
    gain.gain.setValueAtTime(.09,start);
    gain.gain.exponentialRampToValueAtTime(.001,start+.33);
    tone.connect(gain).connect(audio.destination);
    tone.start(start);
    tone.stop(start+.34);
  });
}
$('audio').onclick=()=>{
  audio ??= new AudioContext();
  audio.resume();
  enabled=!enabled;
  icon($('audio').querySelector('canvas'),enabled?'sound':'mute');
  $('audio').title=enabled?'Ton ausschalten':'Ton einschalten';
  $('audio').setAttribute('aria-label',$('audio').title);
  play([660,880]);
};
function controls(){
  const ended=game?.status!=='LAEUFT';
  moves.forEach(b=>b.disabled=ended||running);
  $('auto').disabled=ended;
  $('auto').classList.toggle('active',running);
  $('auto').querySelector('span').textContent=running?'Pause':'Autopilot';
  icon($('auto').querySelector('canvas'),running?'pause':'play');
  $('reset').disabled=busy;
}
function stop(){
  running=false;
  clearTimeout(timer);
  controls();
}
function render({spiel,ziel,grenzen},path){
  game=spiel;
  showState(game);
  const index=route.indexOf(ziel);
  $('room').textContent=rooms[route.indexOf(game.ort)];
  $('message').textContent=(path==='/auto' && game.aktion?names[game.aktion]+' · ':'')+game.meldung;
  $('time').textContent=game.minuten===0?'00:00':'23:'+String(60-game.minuten).padStart(2,'0');
  $('noise').textContent=game.laerm;
  meter.forEach((segment,i)=>{
    segment.style.background=i>=game.laerm?'':i<2?'#5adcb6':i<4?'#ffcd61':'#fc766c';
  });
  $('cookies').textContent=game.kekse;
  $('next').innerHTML='Ziel <b>'+rooms[index]+'</b> · laut ab <b>'+grenzen[index]+'</b>';
  $('route').textContent=rooms.map((r,i)=>r+' ('+grenzen[i]+')').join(' → ');
  clearTimeout(reveal);
  $('result').hidden=true;
  if(game.status!=='LAEUFT'){
    stop();
    $('result').querySelector('h2').textContent=outcome[game.status];
    $('result').querySelector('p').textContent=game.meldung;
    reveal=setTimeout(()=>{
      $('result').hidden=false;
      $('again').focus({preventScroll:true});
      play(game.status==='GEWONNEN'?[523,659,784,1047,784,1047]:[349,293,220,146]);
    },path?1800:0);
  } else if(!game.aktion){
    stop();
  } else if(path){
    play(({WARTEN:[330],ABLEGEN:[660,880,990],KEKS:[587,784],RENNEN:[190,180],SCHLEICHEN:[240]})[game.aktion]);
  }
}
async function request(path=''){
  if(busy) return;
  busy=true;
  controls();
  try{
    const response=await fetch('/api/spiel'+path,{method:path?'POST':'GET',cache:'no-store'});
    if(!response.ok) throw new Error('HTTP '+response.status);
    render(await response.json(),path);
  }catch(e){
    stop();
    $('message').textContent='Spielserver prüfen und mit R neu starten. ('+e.message+')';
  }finally{
    busy=false;
    controls();
    if(running) timer=setTimeout(()=>request('/auto'),1050);
  }
}
$('auto').onclick=()=>{
  if(running) return stop();
  if(busy) return;
  running=true;
  request('/auto');
};
$('help').onclick=()=>{
  stop();
  $('rules').showModal();
};
$('again').onclick=$('reset').onclick=()=>{
  stop();
  request('/neu');
};
moves.forEach(b=>b.onclick=()=>request('/zug/'+b.dataset.move));
document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey||e.repeat||$('rules').open) return;
  if(e.key.toLowerCase()==='r') $('reset').click();
  if(e.key==='Escape') stop();
  if(/^[1-5]$/.test(e.key)) moves[Number(e.key)-1].click();
});
request();
