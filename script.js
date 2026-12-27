(function(){
var sc=document.querySelectorAll('.scene'),dots=document.querySelectorAll('#nav button'),i=0,t=null,opened=false,cv=document.getElementById('cover'),song=document.getElementById('song'),snd=document.getElementById('snd'),fade=null;
function show(n){i=n;sc.forEach(function(s,k){s.classList.toggle('on',k===n)});dots.forEach(function(d,k){d.classList.toggle('on',k===n)})}
var DUR=[5000,10000,10000];function auto(){clearTimeout(t);clearInterval(t);if(!opened||i>=sc.length-1)return;t=setTimeout(function(){if(opened&&i<sc.length-1){show(i+1);auto()}},DUR[i]||10000)}
dots.forEach(function(d,k){d.addEventListener('click',function(){show(k);auto()})});
document.getElementById('seal').addEventListener('click',function(){
cv.classList.add('go');document.querySelector('.card').classList.add('open');opened=true;clearInterval(fade);setTimeout(function(){if(opened){show(0);auto()}},350);
startSong();
snd.classList.add('on');snd.style.opacity=1;
setTimeout(function(){if(opened)cv.style.display='none'},1400)});
snd.addEventListener('click',function(){if(song.paused&&opened){tryPlay().catch(function(){toBlobSrc().then(function(){return tryPlay()}).catch(function(){})});snd.style.opacity=1}else{song.muted=!song.muted;snd.style.opacity=song.muted?.5:1}});
document.getElementById('closeEnv').addEventListener('click',function(){
opened=false;clearInterval(t);snd.classList.remove('on');
clearInterval(fade);fade=setInterval(function(){if(song.volume>0.1){song.volume=Math.max(0,song.volume-0.1)}else{clearInterval(fade);song.pause();song.currentTime=0;song.volume=1}},120);
show(-1);cv.style.display='';void cv.offsetWidth;cv.classList.remove('go');document.querySelector('.card').classList.remove('open')});
var blobDone=false,hintT=null;
function toBlobSrc(){if(blobDone)return Promise.resolve();blobDone=true;return fetch(song.getAttribute('src')).then(function(r){return r.blob()}).then(function(bl){song.src=URL.createObjectURL(bl);song.load()}).catch(function(){})}
function tryPlay(){try{song.muted=false;song.volume=1;song.currentTime=0}catch(e){}var pr;try{pr=song.play()}catch(e){}return pr&&pr.then?pr:Promise.resolve()}
function startSong(){clearTimeout(hintT);tryPlay().catch(function(){return toBlobSrc().then(tryPlay)}).catch(function(){snd.style.animation='pulse 1.2s ease-in-out infinite';snd.title='Tap to play the song'});
hintT=setTimeout(function(){if(opened&&song.paused){snd.style.animation='pulse 1.2s ease-in-out infinite'}},1200)}
song.addEventListener('error',function(){toBlobSrc().then(function(){if(opened)tryPlay().catch(function(){})})});
song.addEventListener('playing',function(){snd.style.animation='none'});
function fit(){sc.forEach(function(el){if(!(el.classList.contains('fam')||el.classList.contains('inv')))return;var f=1,g=0;el.style.setProperty('--fs','1');while(el.scrollHeight>el.clientHeight+1&&f>.55&&g++<24){f-=.04;el.style.setProperty('--fs',f.toFixed(2))}})}
fit();window.addEventListener('load',fit);window.addEventListener('resize',fit);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
var p=document.getElementById('petals'),c=['#E4572E','#F29A1F','#F6C453','#FF7A1A'];
for(var k=0;k<20;k++){var e=document.createElement('i');e.style.left=(Math.random()*100)+'%';e.style.background=c[k%4];e.style.animationDuration=(8+Math.random()*7)+'s';e.style.animationDelay=(-Math.random()*12)+'s';e.style.setProperty('--dx',((Math.random()*80)-40)+'px');p.appendChild(e)}
})();
