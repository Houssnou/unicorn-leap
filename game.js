const $=id=>document.getElementById(id)
const world=$('world'),panel=$('panel')
const options={
 Skin:['#ffe0c4','#f6b57e','#c88053','#945235','#653827'],
 Hair:['#3a2032','#81412b','#ffbc47','#ee549d','#6032a2'],
 Outfit:['#fa458b','#9056ff','#19bcb8','#398bed','#ff892f'],
 Style:['Pony','Curls','Buns']
}
const fresh=look=>({look,cash:0,best:0,boots:false,magnet:false})
let data={slot:0,sound:true,players:[fresh(['#f6b57e','#81412b','#fa458b',0]),fresh(['#945235','#3a2032','#9056ff',1]),fresh(['#ffe0c4','#6032a2','#19bcb8',2])]}
try{data=JSON.parse(localStorage.unicornLeap1)||data}catch{}
let p=data.players[data.slot],audio
const playerName=slot=>data.players[slot].name||'Hero '+(slot+1)
const nameLabel=slot=>`<bdi data-player="${slot}"></bdi>`
function save(){try{localStorage.unicornLeap1=JSON.stringify(data)}catch{}}
function beep(freq,duration=.14,end=freq){
 if(!data.sound||!window.AudioContext)return
 audio??=new AudioContext()
 const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime
 o.connect(g).connect(audio.destination)
 o.frequency.value=freq
 o.frequency.exponentialRampToValueAtTime(end,t+duration)
 g.gain.value=.075
 g.gain.exponentialRampToValueAtTime(.001,t+duration)
 o.start();o.stop(t+duration)
}
function hud(){
 $('wallet').innerHTML=`<svg viewBox="-23 -23 46 47">${coin(0,0)}</svg>${p.cash}`
 $('sound').innerHTML=`<svg viewBox="0 0 32 32">${path('M1 11H7L16 4V28L7 21H1Z',white)+line(data.sound?'M21 10Q27 16 21 22M25 5Q35 16 25 27':'M21 12L30 21M30 12L21 21',white,3)}</svg>`
 $('edit').firstElementChild.innerHTML=`<svg viewBox="-55 -141 110 110">${girl(p.look)}</svg>`
}
const lands=['Rainbow Vale','Candy Woods','Moon Peaks']
const pets=['#ff75c8','#50d4e4','#b78bff']
const dresses=['#f34099','#219ede','#794ae6']
data.land??=0
for(const hero of data.players){
 hero.owned??=[]
 hero.records??=[hero.best,0,0]
}
let w,h,floor,mode='home',last,blocks,coins,ponies,goal,runners=[],race=false,opponent=0
const shadow=s=>oval(0,0,s,8,'#24524450')
function background(){
 const sky=scenery(w,h,!data.land)
 if(!data.land)return sky
 const night=data.land===2
 const colors=night?['#27226f','#7059c6','#e29cfc','#ffdbec']:['#ff91bf','#ffcef3','#fff5c8','#ffd6c7']
 const orb=night?path('M25 -62A67 67 0 1 0 61 24A60 60 0 0 1 25 -62','#fff5ae'):oval(0,0,62,62,'#fff6aa')
 return '<defs>'+grad('newSky',...colors)+`</defs><rect width="100%" height="${h}" fill="url(#newSky)"/>`+
 group(w*.16,h*.28,.87,orb)+sky.replaceAll('#ffffffed',night?'#b9adff88':'#fff8f2de')
 .replaceAll('#9cdfea',night?'#8c87e3':'#eda2de').replaceAll('url(#hill)',night?'#7465c6':'#ff95b8')
 .replaceAll('#41bbaf',night?'#5446ab':'#ba75d2').replaceAll('#299fab',night?'#3b3089':'#eb6ea7')+
 many(Math.ceil(w/186),i=>group(51+186*i,floor+20,.6+i%3*.13,night?
 path('M-41 0L-61 -111L-21 -77L0 -185L35 -86L65 -118L49 0Z','#90daff')+path('M-21 -77L0 -185L7 0Z','#e9faff')+sparkle(2,-176,1):
 line('M0 0V-145',white,14)+oval(0,-145,49,49,i%2?'#ff5f90':'#a86bea')+line('M-39 -146C-39 -197 40 -196 37 -143C35 -95 -29 -111 -25 -143C-21 -175 18 -167 17 -143Q13 -128 0 -142',white,10),i%2?10:-12))
}
function platform(width,height,i){
 let art=island(width,height,i)
 if(!data.land)return art
 const night=data.land===2
 return art.replaceAll('url(#grass)',night?'#9cecff':'#ff9ccb').replaceAll('#daff68',white)
 .replaceAll('#35b755',night?'#608fdc':'#df518c').replaceAll('url(#soil)',night?'#433181':'#a25673')
 .replaceAll('#60c638',night?'#688aea':'#ed488a').replaceAll('#acfa50',white)
}
function resize(){
 const ratio=innerWidth/innerHeight*(race?2:1)
 w=Math.max(590,800*ratio)
 h=Math.min(1280,Math.max(700,w/ratio))
 floor=h*.70
 world.setAttribute('viewBox',`0 0 ${w} ${h*(race?2:1)}`)
 world.innerHTML=defs+'<defs><g id="backdrop">'+background()+
 '</g><g id="goldCoin">'+coin(0,0,.91)+'</g><g id="unicorn">'+shadow(72)+pony()+'</g><g id="course"/></defs>'+
 many(race?2:1,i=>`<svg y="${i*h}" width="${w}" height="${h}" overflow="hidden"><use href="#backdrop"/><use id="terrain${i}" href="#course"/><g id="actors${i}"/></svg>`)
 if(mode==='home'){
 const gap=Math.min(190,w*.17),size=Math.min(1.1,w/780),edge=(w-gap)/2
 const hero=edge-w*.198,uni=w-hero
 $('course').innerHTML=group(-20,floor,1,platform(edge+20,h,0))+group(w-edge,floor,1,platform(edge+20,h,2))
 $('actors0').innerHTML=group(hero-size*94,floor-size*75,.42*size,pet(p.pet))+group(hero,floor, size,shadow(55)+girl(p.look, .35))+group(uni,floor,size,shadow(74)+pony())+
 many(5,i=>coin(w/2+(i-2)*Math.min(61,w*.068),floor-82-[0,49,67,49,0][i],size))+
 sparkle(w/2-92,floor-158,1)+sparkle(w/2+96,floor-130,.8)+
 many(4,i=>group(w/2+[-1,1,-.8,.84][i]*Math.min(w*.4,315),h*[.19,.135,.39,.36][i],i<2?1.36:.85,star(0,0,1.2,white)+star(0,0,1),i*25-16))
 }else{terrain();render()}
}
function home(){
 panel.close();mode='home';race=false
 $('home').hidden=$('help').hidden=$('wallet').hidden=false
 $('scores').hidden=$('distance').hidden=$('pause').hidden=$('hint').hidden=true
 $('map').textContent='✦ '+lands[data.land]+' ▾'
 hud();resize()
}
function start(two=false){
 panel.close()
 race=two;mode='run'
 runners=(race?[data.slot,opponent]:[data.slot]).map(slot=>({
  slot,hero:data.players[slot],x:0,y:0,v:0,buffer:0,earned:0,landed:true,grace:.1,taken:new Set()
 }))
 blocks=[];coins=[];ponies=[]
 let left=-300
 function arc(center){
 for(let j=-2;j<=2;j++) coins.push({x:center+j*53,y:196-j*j*24})
 }
 const count=[7,8,9][data.land]
 for(let i=0;i<=count;i++){
 const width=i===0?1070:650+((i+data.land)%3)*85
 blocks.push({left,width,art:platform(width,650,i)})
 if(i!==count){
 const center=i===0?397:left+width/2+(data.land?Math.sin(i*4)*40:0)
 ponies.push(center);arc(center)
 const gap=102+i*8+data.land*6
 arc(left+width+gap/2)
 left+=width+gap
 }else goal=left+430
 }
 for(let j=0;j<3;j++)coins.push({x:110+j*55,y:62})
 $('home').hidden=$('help').hidden=true
 $('wallet').hidden=$('distance').hidden=$('hint').hidden=race
 $('pause').hidden=false;$('scores').hidden=!race
 resize();beep(400,.23,900);last=performance.now()
}
function terrain(){
 $('course').innerHTML=blocks.map(b=>group(b.left,0,1,b.art)).join('')+
 group(goal,0,1,line('M0 0V-242',white,10)+path('M0 -236H125L97 -196L125 -156H0Z','#ff4a9b')+star(46,-199,1.5))
}
function progress(r){return Math.min(100,Math.floor(r.x/goal*100))}
function render(){
 runners.forEach(({x,y,landed,hero,taken,earned,slot},i)=>{
 const camera=x-Math.min(260,w*.23)
 $('terrain'+i).setAttribute('transform',`translate(${-camera} ${floor})`)
 const visible=n=>n>camera-110&&n<camera+w+110
 $('actors'+i).innerHTML=ponies.filter(visible).map(n=>group(n-camera,floor,.86,'<use href="#unicorn"/>')).join('')+
 coins.filter(c=>!taken.has(c)&&visible(c.x)).map(c=>`<use href="#goldCoin" x="${c.x-camera}" y="${floor-c.y}"/>`).join('')+
 group(x-camera-90,floor-76-y*.7+Math.sin(x/24)*9,.42,pet(hero.pet))+
 group(x-camera,floor,.84,(landed?shadow(48):'')+group(0,-y/.84,1,girl(hero.look,landed?Math.sin(x/13):1),landed?4:-6))
 const pct=progress(runners[i])+'%'
 if(race)$('scores').children[i].textContent=`P${i+1} · ${playerName(slot)} · ${i?'↑':'W'} · ${pct} · 🪙 ${earned}`
 else{
 $('distance').textContent=pct+' ★'
 $('hint').hidden=x>280
 }
 })
}
function jump(i=0){
 if(mode==='run'&&runners[i]){runners[i].buffer=.15;$('hint').hidden=true}
}
function advance(r,dt){
 let {x,y,v,grace,buffer,landed,hero,taken}=r
 if(buffer>0&&grace>0){
 v=!race&&hero.boots?638:579;landed=false;buffer=grace=0;beep(320,.2,790)
 }
 buffer-=dt;grace-=dt
 x+=dt*(240+(race?r.earned*.32:0))
 const ground=blocks.some(b=>x>=b.left-10&&x<=b.left+b.width+10)
 if(!ground)landed=false
 if(!landed){
 v-=1000*dt;y+=v*dt
 if(ground&&v<0&&y<=0&&y>-20){landed=true;y=v=0}
 }
 if(landed)grace=.105
 for(const c of coins){
 if(!taken.has(c)&&Math.hypot(x-c.x,y+55-c.y)<(!race&&hero.magnet?132:62)){
 taken.add(c);hero.cash++;r.earned++;if(!race)hud();save();beep(800+r.earned%5*100,.12,1450)
 }}
 Object.assign(r,{x,y,v,landed,grace,buffer})
 if(y< -170)return 'Oops, a cliff!'
 if(ponies.some(n=>Math.abs(x-n)<50&&y<76))return 'Oops, a unicorn!'
 if(x>=goal)return 'You did it!'
}
function tick(dt){
 const results=runners.map(r=>advance(r,dt))
 if(!results.some(Boolean))return
 if(!race)return finish(results[0])
 const rank=results.map((msg,i)=>runners[i].x>=goal?2:msg?0:1)
 mode='end';beep(490,.4,1240)
 const winner=rank[0]===rank[1]?"It's a tie!":nameLabel(runners[rank[0]>rank[1]?0:1].slot)+' wins!'
 show(winner,runners.map((r,i)=>`<p>P${i+1} · ${nameLabel(r.slot)} · ${progress(r)}% · +${r.earned} coins</p>`).join('')+
 button('Rematch','rematch','action')+'<p>'+button('Home','home')+button('Players','setup')+'</p>')
}
function frame(now){
 if(mode==='run'){
 let dt=Math.min(.055,(now-last)/1000)
 last=now
 while(dt>0&&mode==='run'){tick(Math.min(.008,dt));dt-=.008}
 render()
 }
 requestAnimationFrame(frame)
}
function show(title,content){
 panel.innerHTML='<h2>'+title+'</h2>'+content
 panel.querySelectorAll('[data-player]').forEach(el=>el.textContent=playerName(+el.dataset.player))
 if(!panel.open)panel.showModal()
 panel.scrollTop=0
}
const button=(label,id,cls='')=>`<button class="${cls}" data-cmd="${id}">${label}</button>`
const back=()=>button(mode==='paused'?'Resume':'Done','back','action')
function finish(title){
 mode='end'
 const r=runners[0]
 p.records[data.land]=Math.max(p.records[data.land],progress(r))
 p.best=Math.max(...p.records);save()
 beep(550,.48,r.x>=goal?1550:145)
 show(title,`<p>${nameLabel(r.slot)} · +${r.earned} coins</p><p>${lands[data.land]} · Best ${p.records[data.land]}%</p>`+button('Play again','play','action')+'<p>'+button('Home','home')+button('Shop','shop')+'</p>')
}
function map(){
 show('Choose a world',lands.map((name,i)=>button(`<span>${['🌈','🍭','🌙'][i]} ${name}</span><small>${p.records[i]}% ★</small>`,'land'+i,'land '+(i===data.land?'selected':''))).join('')+back())
}
function setup(){
 if(opponent===data.slot)opponent=(opponent+1)%3
 show('Two-player race',`<div>${lands[data.land]}</div>`+
 [data.slot,opponent].map((slot,i)=>`<div class="row">${portrait(data.players[slot])}<div>P${i+1} · ${i?'↑':'W'} or tap ${i?'bottom':'top'}<br>`+
 many(3,j=>button(nameLabel(j),'pick'+i+j,slot===j?'selected':''))+'</div></div>').join('')+
 '<small>Coins make you faster. First to the flag wins! If you fall or hit a unicorn, the other player wins. Boots and magnets stay home.</small><p>'+
 button('Home','home')+button('Race!','rematch','action')+'</p>')
}
function portrait(hero){
 return `<svg class="mini" viewBox="-75 -158 150 166">${girl(hero.look)}</svg>`
}
const collection=[
 ['pet','Bubble',pets[0],8],['pet','Splash',pets[1],16],['pet','Twilight',pets[2],24],
 ['dress','Rose',dresses[0],10],['dress','Ice',dresses[1],18],['dress','Royal',dresses[2],26]
]
function wardrobe(){
 show('Pets & dresses',`${nameLabel(data.slot)} · 🪙 ${p.cash} coins`+
 ['pet','dress'].map((kind,k)=>`<div class="row">${k?'Princess dresses':'Flying unicorns'}${button('Take off','remove'+k)}</div><div class="cards">`+
 collection.map(([type,name,color,price],i)=>{
 if(type!==kind)return ''
 const wearing=(k?p.look[4]:p.pet)===color,owned=p.owned.includes(name)
 const icon=k?portrait({look:[...p.look.slice(0,4),color]}):`<svg class="mini" viewBox="-110 -141 230 153">${pet(color)}</svg>`
 return `<button data-cmd="wear${i}" class="${wearing?'selected':''}" ${!owned&&p.cash<price?'disabled':''}>${icon}${name}<small>${wearing?'On':owned?'Wear':'🪙 '+price}</small></button>`
 }).join('')+'</div>').join('')+'<br>'+button('Shop','shop')+back())
}
function pause(){
 if(mode!=='run')return
 mode='paused'
 show('Paused',back()+'<p>'+button('Home','home')+'</p>')
}
function closePanel(){
 panel.close()
 if(mode==='paused'){last=performance.now();mode='run'}
 else home()
}
function shop(){
 if(mode==='run')pause()
 show('Coin shop',`<p>You have ${p.cash} coins</p>`+
 [['boots','Jump boots','Jump higher and farther',12],['magnet','Coin magnet','Pick up coins from farther away',20]].map(([id,title,desc,price])=>
 `<div class="row"><div>${title}<small>${desc}</small></div><button data-cmd="${id}" ${p[id]||p.cash<price?'disabled':''}>${p[id]?'Owned':price+' coins'}</button></div>`).join('')+'<p>'+button('Pets & dresses','wardrobe')+'</p>'+back())
}
function edit(){
 show('My character',many(3,i=>button(nameLabel(i),'slot'+i,i===data.slot?'selected':''))+
 `<label class="row">Player name <input id="playerName" placeholder="Hero ${data.slot+1}" maxlength="16" autocomplete="off" enterkeyhint="done" dir="auto"></label>`+
 `<svg class="preview" viewBox="-75 -151 150 160">${girl(p.look)}</svg>`+
 Object.entries(options).map(([key,values],i)=>`<div class="row">${key}<div>`+values.map((c,j)=>
 `<button aria-label="${key} ${j+1}" data-cmd="opt${i}${j}" class="${p.look[i]===(i===3?j:c)?'selected ':''}${i===3?'':'swatch'}" style="background:${i===3?'':c}">${i===3?c:''}</button>`).join('')+'</div></div>').join('')+button('Pets & dresses','wardrobe')+back())
 const input=$('playerName')
 input.value=p.name||''
 input.oninput=()=>{
  p.name=input.value.trim()
  panel.querySelector('[data-player="'+data.slot+'"]').textContent=playerName(data.slot)
  save()
 }
 input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)input.blur()}
}
panel.onclick=e=>{
 const id=e.target.closest('button')?.dataset.cmd
 if(!id)return
 if(id.startsWith('land')){data.land=+id[4];save();return home()}
 if(id.startsWith('pick')){
 const [lane,slot]=[+id[4],+id[5]]
 if(lane){if(data.slot===slot)data.slot=opponent;opponent=slot}
 else{if(opponent===slot)opponent=data.slot;data.slot=slot}
 p=data.players[data.slot];save();hud();return setup()
 }
 if(id.startsWith('wear')||id.startsWith('remove')){
 if(id.startsWith('wear')){
 const [type,name,color,cost]=collection[+id[4]]
 if(!p.owned.includes(name)){
 if(p.cash<cost)return
 p.cash-=cost;p.owned.push(name);beep(600,.28,1400)
 }
 if(type==='pet')p.pet=color
 else p.look[4]=color
 }else if(id[6]==='1')p.look[4]=null
 else p.pet=null
 save();hud();resize();return wardrobe()
 }
 if(id.startsWith('slot')){data.slot=+id[4];p=data.players[data.slot]}
 else if(id.startsWith('opt')){
 const i=+id[3],j=+id[4]
 if(i===2)p.look[4]=null
 p.look[i]=i===3?j:Object.values(options)[i][j]
 }else if(id==='boots'||id==='magnet'){
 const price=id==='boots'?12:20
 if(!p[id]&&p.cash>=price){p.cash-=price;p[id]=true;save();hud();beep(540,.32,1450)}
 return shop()
 }else return ({back:closePanel,home,play:start,shop,wardrobe,setup,rematch:()=>start(true)})[id]()
 save();hud();resize();edit()
}
panel.oncancel=e=>{e.preventDefault();closePanel()}
$('map').onclick=map
$('race').onclick=setup
$('play').onclick=()=>start()
$('edit').onclick=edit
$('shop').onclick=$('wallet').onclick=shop
$('pause').onclick=pause
$('sound').onclick=()=>{data.sound=!data.sound;save();hud();beep(560)}
$('help').onclick=()=>show('How to play','<p>Your hero runs on her own. Tap the sky or press Space to jump.</p><p>Follow the gold coins over unicorns and cliffs. Reach the star flag to win!</p><p>If you fall or bump a unicorn, you keep your coins. Spend them in the shop.</p>'+back())
world.onpointerdown=e=>jump(race&&e.clientY>=innerHeight/2?1:0)
$('hint').onpointerdown=()=>jump()
window.onkeydown=e=>{
 if(panel.open)return
 if(['Space','ArrowUp','KeyW'].includes(e.code)){
 if(mode==='home'&&e.target.matches('button'))return
 e.preventDefault()
 if(!e.repeat)mode==='home'?start():jump(race&&e.code==='ArrowUp'?1:0)
 }
 if(e.code==='Escape'||e.code==='KeyP')pause()
}
window.onblur=pause
window.onresize=resize
home();requestAnimationFrame(frame)
