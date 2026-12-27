const $=id=>document.getElementById(id), pick=a=>a[Math.floor(Math.random()*a.length)];
function spawn(cls,icons,time){
  const e=document.createElement('div');
  e.className=cls; e.textContent=pick(icons);
  e.style.left=Math.random()*92+'vw';
  e.style.animationDuration=time+Math.random()*4+'s';
  if(cls==='float') e.onclick=()=>{boom(e.getBoundingClientRect().x,e.getBoundingClientRect().y);e.remove();if($('score'))$('score').textContent=+$('score').textContent+1};
  e.onanimationend=()=>e.remove();
  document.body.appendChild(e);
}
function boom(x=innerWidth*(.2+Math.random()*.6),y=innerHeight*(.2+Math.random()*.4)){
  for(let i=0;i<30;i++){
    const s=document.createElement('i'); s.className='spark';
    s.style.cssText=`left:${x}px;top:${y}px;background:${pick(['#ff5d8f','#ffd23f','#7b3fb5','#2ec4b6'])}`;
    document.body.appendChild(s);
    setTimeout(()=>{const a=i/30*6.28,r=60+Math.random()*90;s.style.transform=`translate(${Math.cos(a)*r}px,${Math.sin(a)*r}px)`;s.style.opacity=0},30);
    setTimeout(()=>s.remove(),1100);
  }
}
setInterval(()=>spawn('flower',['🌸','🌼','🌺','🌷'],6),600);
setInterval(()=>spawn('float',['🎈','🎈','🎀','💖'],7),1100);

if($('count')){
  const end=new Date(2027,0,1);
  const tick=()=>{
    let s=Math.floor((end-Date.now())/1000);
    if(s<=0){$('count').innerHTML='<div>🎉 Happy New Year 2027! 🎉</div>';return}
    $('count').innerHTML=[['Days',s/86400],['Hours',s/3600%24],['Minutes',s/60%60],['Seconds',s%60]]
      .map(([n,v])=>`<div>${Math.floor(v)}<br><small>${n}</small></div>`).join('');
  };
  tick(); setInterval(tick,1000);
}
if($('boom')) $('boom').onclick=()=>{for(let i=0;i<5;i++)setTimeout(boom,i*250)};
if($('send')) $('send').onclick=()=>{
  const v=$('w').value.trim(); if(!v)return;
  const li=document.createElement('li'); li.textContent='🌟 '+v; $('list').prepend(li); $('w').value=''; boom();
};
document.querySelectorAll('.friends figure').forEach((t,i)=>t.onclick=()=>{
  $('say').textContent=['Sania Sajal: Happy New Year! 🌸','Ayesha: Stay happy! 💖','Sadia: A big hug for you! 🤗','Zarlish: Where is the cake? 🎂'][i]; boom();
});
