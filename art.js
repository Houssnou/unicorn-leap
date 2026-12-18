const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const group=(x,y,s,body,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${body}</g>`
const path=(d,c,a='')=>`<path d="${d}" fill="${c}" ${a}/>`
const oval=(x,y,w,h,c,a='')=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}" ${a}/>`
const line=(d,c,w)=>path(d,'none',`stroke="${c}" stroke-width="${w}" stroke-linecap="round"`)
const grad=(id,...colors)=>`<linearGradient id="${id}" x2="0" y2="1">${colors.map((c,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${c}"/>`).join('')}</linearGradient>`
const white='#fff',ink='#482651'
const sparkle=(x,y,s,c=white)=>group(x,y,s,path('M0 -17 Q2 -2 12 0 Q2 2 0 17 Q-2 2 -12 0 Q-2 -2 0 -17',c))
const star=(x,y,s,c='#ffdf43')=>group(x,y,s,path('M-4 -14Q0 -23 4 -14L8 -7 17 -6Q24 -5 18 2L12 8 13 16Q14 23 7 19L0 15 -8 19Q-15 22 -13 14L-12 8 -18 1Q-24 -6 -15 -6L-8 -7Z',c))
const defs=`<defs>${grad('sky','#58caff','#aaf2ff','#fff6da','#d9abfa')}${grad('grass','#c7fa48','#77dc32','#32bc68')}${grad('soil','#aa5860','#723d69','#502f64')}${grad('gold','#fff989','#ffb216')}${grad('pink','#ffabe0','#ff4da4')}${grad('hill','#7ae5bf','#32b5bb')}${grad('mane','#ff9edc','#fa69bf','#ae83ff','#71e6ff')}${grad('rock','#ebc4ff','#9886e6')}</defs>`
function coin(x,y,s=1){
 return group(x,y,s,oval(0,2,20,21,'#e88117')+oval(0,0,20,20,'url(#gold)','stroke="#ffab0a" stroke-width="2"')+oval(0,0,15,15,'#ffb012','stroke="#ed8910" stroke-width="2"')+star(0,-1,.61,'#fff467')+line('M-16 -8Q-12 -16 -4 -17','#fffcd3',3)+sparkle(15,11,.43))
}
const cloud=(x,y,s)=>group(x,y,s,path('M-120 0Q-140 -38 -88 -41Q-82 -95 -27 -75C-5 -145 94 -121 88 -53Q155 -59 156 0Z','#ffffffed'))
function tower(x,y,s){
 return group(x,y,s,`<rect x="-24" y="-4" width="48" height="119" fill="#fff4fc"/><rect x="9" width="15" height="115" fill="#e5ccfc"/>`+path('M-32 0Q-6 -38 0 -81Q9 -35 32 0Z','#bb89ef')+path('M-32 0Q-6 -38 0 -81L5 0Z','#ff97cb')+line('M0 -80V-106','#af7ade',3)+path('M0 -106Q15 -111 33 -97L0 -93Z','#ff68ad')+path('M-6 41V23Q0 8 6 23V41Z','#967ada')+line('M-26 1H26','#cca5f2',6))
}
function scenery(w,h,rainbow=true){
 let cx=w*.825, y=h*.548, shift=h*.70-560
 return (rainbow?`<rect width="100%" height="${h}" fill="url(#sky)"/>`+
 many(6,i=>line(`M-140 530 A${340-i*23} ${340-i*23} 0 0 1 ${540-i*46} 530`,['#ff84af','#ffb479','#ffe86f','#88f1ad','#75d6ff','#c39cff'][i],24)):'')+
 cloud(35,236,1.05)+cloud(243,286,.55)+cloud(w-60,195,.91)+cloud(w*.72,163,.4)+(shift>150?cloud(418,587,1.04):'')+
 many(39,i=>sparkle(i*173%w,24+i*87%390,.24+(i%5)*.12))+
 many(Math.ceil(w/175)+1,i=>cloud(i*180,485+shift*.7-i*47%74,1.32))+
 many(10,i=>group(i*w/8,630+shift*.85,1,path(`M-230 0 Q-28 ${-390-i*53%170} 230 0`,'#9cdfea')))+
 group(cx,y,w<800?.57:.87,tower(-48,-60,.83)+tower(0,-117,1.12)+tower(56,-48,.75)+tower(104,-21,.51)+path('M-98 15V-17H97V24Z','#f3deff')+tower(-88,-20,.5)+path('M-14 17V-16Q0 -44 14 -16V17Z','#a181db'))+
 group(cx,y,1,path('M-255 430Q-150 -64 20 -3 Q151 -20 246 430','url(#rock)')+oval(7,10,125,23,'#70d9b7')+path('M-42 11Q-64 160 -129 430H-30L4 11','#aaf9ff'))+
 many(9,i=>oval(i*w/7,720+shift,215,195+i*37%68,'url(#hill)'))+
 many(32,i=>group(i*w/30,613+shift,.4+i*71%86/100,path('M0 -129L-33 -70H-20L-46 -26H-29L-60 25H60L29 -26H46L20 -70H32Z',i%2?'#41bbaf':'#299fab')))+
 many(Math.ceil(w/140)+1,i=>cloud(i*145,h-9-i*31%63,1.12))
}
function flower(x,y,s,c){
 return group(x,y,s,line('M0 0V-22','#379750',4)+oval(-6,-8,7,3,'#62ce3e')+many(5,i=>group(0,-23,1,oval(0,-6,5,6,c),72*i))+oval(0,-23,4,4,'#ffbe1a'))
}
function island(width,height,seed){
 let w=width,h=height
 return path(`M0 18H${w}V${h}H0Z`,'url(#soil)')+
 many(Math.floor(w/34)*6,i=>group(17+i*67%(w-35),59+i*43%220,.5+i%3*.24,path('M-16 -4L-6 -12 12 -10 17 2 3 13 -14 8Z',['#ffc07740','#37194536','#ff9b6e40','#49224d55'][i%4]),i*31))+
 many(Math.floor(w/97),i=>group(44+i*97,-5,.72+i%3*.16,oval(-19,0,23,19,'#31b977')+oval(4,-11,24,26,'#44cc6f')+oval(28,-1,17,17,'#85e340')+oval(0,-27,10,5,'#a6f65c')))+
 many(Math.floor(w/60),i=>flower(30+i*60,5,.65+i%4*.14,[white,'#ff81b7','#ffdd3f',white,'#ff8cdf'][(i+seed)%5]))+
 `<rect x="-5" y="0" width="${w+10}" height="48" rx="17" fill="#713b57"/>`+
 many(Math.floor(w/42),i=>oval(21+i*42,32,22,16+i*31%26,'#35b755'))+
 `<rect x="-7" y="-3" width="${w+14}" height="45" rx="17" fill="url(#grass)"/>`+
 line(`M5 6H${w-5}`,'#daff68',8)+many(Math.floor(w/25),i=>line(`M${12+i*25} ${15+i*17%19}l5 -3`,i%2?'#acfa50':'#60c638',4))
}
function pony(){
 return `<g stroke="#8c549a" stroke-width="3" stroke-linejoin="round">`+
 path('M31 -59C83 -100 69 -34 95 -33Q84 -22 75 -29Q91 -7 62 -7Q69 -21 55 -29L40 -39Z','url(#mane)')+
 line('M46 -59Q72 -73 77 -43','#fff4ab',6)+
 many(4,i=>group([-24,22,-12,34][i],-37,1,path('M-10 0L-8 30Q-8 38 7 35L8 0',i<2?'#ddcff8':white)+path('M-8 25H8V34H-8Z','#f19add'),[15,-18,-12,6][i]))+
 path('M-37 -78L-11 -73Q-6 -62 24 -64C60 -66 57 -22 20 -23Q-38 -14 -37 -58Z',white)+
 path('M-24 -107Q13 -121 14 -89Q16 -64 29 -62Q21 -48 8 -53L16 -45Q-11 -35 -19 -74Z','url(#mane)')+
 path('M-60 -88L-79 -126L-45 -95Z','#ffdc54')+
 path('M-63 -85Q-53 -111 -25 -105L-10 -119Q-1 -109 -9 -94Q-1 -61 -32 -55Q-76 -42 -77 -65Q-78 -74 -63 -85Z',white)+
 path('M-15 -101Q-57 -122 -71 -88Q-50 -81 -39 -97Q-37 -83 -24 -82Z','url(#mane)')+'</g>'+
 oval(-42,-77,6,9,ink)+oval(-44,-81,2.5,3,white)+oval(-31,-65,7,4,'#ffaecb')+oval(-68,-66,2,2,ink)+line('M-70 -58Q-63 -56 -59 -60',ink,2)+star(28,-45,.46,'#ff8cca')+sparkle(36,-53,.42,'#ffcf22')
}
function girl(a,step=0){
 let [skin,hair,dress,style,gown]=a
 if(gown)dress=gown
 const leg=(x,r)=>group(x,-32,1,line('M0 0V24',skin,13)+line('M0 16V26H9',dress,13)+line('M-4 29H14',white,4),r)
 return oval(-4,-78,43,48,hair)+
 (style===0?oval(-43,-84,25,29,hair)+oval(-56,-65,19,19,hair):style===1?many(12,i=>oval(Math.sin(i*.524)*39,Math.cos(i*.524)*39-87,18,18,hair)):oval(-32,-123,22,21,hair)+oval(25,-122,21,21,hair))+
 leg(-9,step*34)+leg(9,-step*34)+line('M14 -52L29 -41L39 -49',skin,12)+
 path('M-17 -61H17L29 -25Q0 -13 -30 -25Z',dress)+line('M-26 -26Q0 -17 25 -26',white,4)+star(3,-42,.38,white)+
 (gown?path('M-16 -44Q-34 -40 -43 -13Q0 6 43 -13Q34 -40 16 -44Z',dress,'stroke="#ffe688" stroke-width="3"')+
 path('M0 -42L-18 -9Q0 -3 18 -9Z','#fff7')+line('M-16 -43Q0 -35 16 -43','#ffe688',5)+star(0,-39,.47)+sparkle(-23,-23,.46)+sparkle(23,-23,.46):'')+
 line('M-16 -52L-32 -39',skin,13)+oval(-34,-38,8,8,skin)+
 oval(4,-85,39,31,skin)+oval(-31,-79,8,9,skin)+
 path('M-39 -84Q-48 -129 1 -128Q46 -127 44 -92Q24 -93 16 -109Q4 -91 -29 -89L-29 -76Z',hair)+
 line('M-27 -106Q-14 -119 3 -118','#ffffff38',6)+
 many(2,i=>group(31*i-5,-83,1,oval(0,0,5.7,8,ink)+oval(1,-3,2.4,2.7,white)+oval(i?7:-8,11,7,3.8,'#ff719c99')))+
 path('M4 -73Q11 -59 18 -73Z',ink)+line('M-39 -99Q-42 -119 -22 -125',dress,8)+star(-34,-111,.72)+sparkle(-36,-114,.3)+
 (gown?group(6,-124,1,path('M-20 4L-24 -17L-9 -9L0 -25L10 -9L24 -17L19 4Z','#ffdf52','stroke="#e69126" stroke-width="3"')+oval(0,-6,5,7,dress)+sparkle(-21,-16,.6),8):'')
}
function pet(color){
 if(!color)return ''
 return '<g transform="scale(-1 1)">'+pony().replaceAll('url(#mane)',color).replaceAll('#f19add',color)+
 path('M11 -52Q30 -88 60 -85Q58 -69 48 -68Q49 -49 11 -52Z',white,'stroke="#b798ed" stroke-width="4"')+
 line('M24 -60L47 -74',color,4)+sparkle(84,-66,1)+sparkle(111,-43,.7,color)+'</g>'
}
