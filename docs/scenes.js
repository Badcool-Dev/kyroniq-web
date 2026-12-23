// Isometric illustrations for use cases. All positions share one projection.
function district(kind){
 const out=[],put=s=>out.push(s),V=(x,y,z=0)=>[336+(x-y)*.92,252+(x+y)*.415-z]
 const xy=(x,y,z)=>V(x,y,z).map(q=>+q.toFixed(1)).join(',')
 const path=(p,c,w=1,o=1,cl='')=>put('<polyline points="'+p.map(a=>xy(...a)).join(' ')+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" opacity="'+o+'" class="'+cl+'"/>')
 const poly=(p,c,s='#94cfff88',w=.85)=>put('<polygon points="'+p.map(a=>xy(...a)).join(' ')+'" fill="'+c+'" stroke="'+s+'" stroke-linejoin="round" stroke-width="'+w+'"/>')
 const g=c=>'url(#city-'+c+')',face=g('front'),side=g('side'),roof=g('roof'),lit='#8eeaff',wire='#407cc1'
 const area=(x,y,z,w,d)=>[[x,y,z],[x+w,y,z],[x+w,y+d,z],[x,y+d,z]]
 function box(x,y,z,w,d,h,f=face,s=side,r=roof,b='#83bfff96'){
  poly([[x,y+d,z],[x+w,y+d,z],[x+w,y+d,z+h],[x,y+d,z+h]],f,b)
  poly([[x+w,y,z],[x+w,y+d,z],[x+w,y+d,z+h],[x+w,y,z+h]],s,b)
  poly(area(x,y,z+h,w,d),r,b)
 }
 function line(x,y,z,w,d,c=lit,sw=1,o=1,cl=''){path([[x,y,z],[x+w,y+d,z]],c,sw,o,cl)}
 function light(x,y,z,r=2,c='#98f7ff'){
  let [u,v]=V(x,y,z)
  put('<circle class="beacon" cx="'+u+'" cy="'+v+'" r="'+r*6+'" fill="'+g('point')+'"/><circle cx="'+u+'" cy="'+v+'" r="'+r+'" fill="'+c+'"/>')
 }
 function tower(x,y,w,d,h,levels=7){
  box(x,y,0,w,d,h)
  for(let j=0;j<levels;j++){
   let z=5+(h-7)*j/levels
   line(x+2,y+d,z,w-4,0,wire,1.3,.82);line(x+w,y+2,z,0,d-4,wire,1,.65)
   for(let i=0;i<w-9;i+=9)line(x+4+i,y+d,z+4,6,0,(i+j*7)%11>5?'#86eafd':'#3e94fa',4,(i+2*j)%5?.66:.18)
   for(let i=0;i<d-9;i+=9)line(x+w,y+4+i,z+4,0,6,(i+2*j)%7>4?'#699aff':'#3274dc',4,(i+j)%3?.61:.24)
  }
  box(x-1,y-1,h,w+2,d+2,3)
  box(x+w*.16,y+d*.15,h+3,w*.46,d*.52,6)
  line(x,y+d,h,w,0,lit,1.3)
  light(x+w,y+d,h,1.35)
 }
 function stack(x,y,r,h){
  const [u,v]=V(x,y)
  const oval=(z,c)=>put('<ellipse cx="'+u+'" cy="'+(v-z)+'" rx="'+r+'" ry="'+r*.43+'" stroke="#8ad2ff" stroke-width=".95" fill="'+c+'"/>')
  oval(0,side)
  put('<rect x="'+(u-r)+'" y="'+(v-h)+'" width="'+(r*2)+'" height="'+h+'" fill="'+g('pipe')+'"/>')
  for(let i=0;i<4;i++)oval(h-i*9,'none')
  oval(h,roof);light(x,y,h,1.8)
 }
 function plant(){
  stack(-89,-64,12,105);stack(-48,-81,14,140);stack(-16,-82,12,126)
  tower(20,-110,60,64,69,4)
  box(-110,-35,0,160,103,54)
  for(let a=-110;a<50;a+=40){
   poly([[a,68,54],[a+40,68,54],[a+40,68,78]],face)
   poly([[a+40,-35,78],[a+40,68,78],[a+40,68,54],[a+40,-35,54]],'#265589')
   poly([[a,-35,54],[a+40,-35,78],[a+40,68,78],[a,68,54]],roof)
   for(let i=4;i<38;i+=6)line(a+i,-32,54+i*.6,0,96,'#95c8ff',.85,.56)
   for(let j=0;j<7;j++)line(a+40,-31+14*j,65,0,10,'#53bfff',10,.57)
   for(let j=0;j<4;j++)line(a+5+j*8,68,42,6,0,lit,7,.82)
   box(a+4,68,0,30,3,28,side)
   for(let j=3;j<26;j+=4)line(a+5,71,j,27,0,wire,.8)
   line(a+4,71,29,30,0,lit,1.8)
  }
  for(let i=0;i<12;i++)path([[50,-32+i*8,1],[50,-32+i*8,51]],wire,1,.65)
  box(53,-12,0,42,79,31)
  for(let i=0;i<6;i++)line(95,-8+i*12,18,0,8,'#5dcdff',7)
  for(let i=0;i<3;i++){box(57,36-i*19,31,21,13,4);line(59,42-i*19,35,16,0,lit,.8)}
  for(let i=0;i<4;i++)line(-94+i*40,76,1,0,47,'#80b1e1',1,.65)
  for(let [x,y] of [[-60,82],[19,85],[92,-78]]){
   box(x,y,4,18,31,15);box(x,y+31,3,18,13,11);line(x+1,y+44,10,16,0,lit,2);light(x+16,y+44,5,1.5)
  }
 }
 function vault(){
  box(-90,-65,0,180,146,6);box(-85,-62,6,170,135,6);box(-80,-58,12,160,122,6)
  box(-72,-55,18,144,82,61)
  for(let i=0;i<7;i++){
   let x=-71+i*22
   box(x-2,44,18,16,14,4);box(x+1,47,22,10,8,52);box(x-2,44,74,16,14,6)
   line(x,58,77,11,0,lit,1.6)
  }
  for(let i=0;i<5;i++)box(68,-54+19*i,19,8,9,60)
  box(-81,-64,80,162,128,12)
  line(-81,64,87,162,0,lit,1.5)
  poly([[-85,67,92],[85,67,92],[0,67,144]],face)
  poly([[-70,67,96],[70,67,96],[0,67,136]],side)
  poly([[0,-67,144],[85,-67,92],[85,67,92],[0,67,144]],roof)
  for(let i=3;i<129;i+=7)path([[0,-67+i,144],[85,-67+i,92]],wire,.85,.85)
  light(0,67,111,4)
 }
 function racks(){
  for(let j=0;j<3;j++)for(let i=0;i<2;i++){
   let x=-112+81*j,y=-95+107*i,h=106+14*(2-j)
   box(x,y,0,58,65,h)
   for(let k=0;k<8;k++){
    let z=9+k*(h-12)/8
    line(x+2,y+65,z,54,0,wire,1)
    line(x+6,y+65,z+5,33,0,'#1b528e',3);light(x+48,y+65,z+5,1.3)
   }
   for(let k=0;k<7;k++)path([[x+58,y+6+k*8,7],[x+58,y+6+k*8,h-6]],wire,1,.5)
   line(x+58,y+2,h-1,0,61,lit,1.2)
  }
 }
 function offices(){
  const sites={
   2:[[-106,-79,105,66,103],[26,-89,70,95,71],[-72,22,142,58,42]],
   3:[[-66,-104,81,73,125],[-99,-5,70,67,82],[20,-24,87,113,63]],
   5:[[-71,-76,94,96,164],[-92,30,68,59,80],[37,-29,60,97,102]],
   7:[[-88,-94,83,91,122],[9,-88,67,74,156],[-63,23,150,56,41]],
   9:[[-83,-99,68,80,117],[8,-90,83,80,175],[-92,7,88,84,86],[23,29,76,60,51]]
  }
  for(let [x,y,w,d,h] of sites[kind])tower(x,y,w,d,h,Math.max(3,Math.floor(h/12)))
 }
 put('<defs>')
 for(const [id,a,b,c] of [['front','#264f82','#143762','#0b1c39'],['side','#122b56','#092044','#030e26'],['roof','#5ea8e8','#285795','#16447c'],['pipe','#235390','#74c1ff','#122e5a'],['floor','#142b50','#163560','#0a1a39']]){
  put('<linearGradient id="city-'+id+'" x2="100%" y2="'+(id==='pipe'?0:100)+'%"><stop stop-color="'+a+'"/><stop offset=".5" stop-color="'+b+'"/><stop offset="1" stop-color="'+c+'"/></linearGradient>')
 }
 put('<radialGradient id="city-point"><stop stop-color="#7cffff" stop-opacity=".85"/><stop offset=".38" stop-color="#32b5ff" stop-opacity=".32"/><stop offset="1" stop-color="#1580ff" stop-opacity="0"/></radialGradient></defs>')
 for(let j=-480;j<=480;j+=28){
  line(-450,j,-24,900,0,'#5e9cff',.65,.18);line(j,-450,-24,0,900,'#5e9cff',.65,.18)
 }
 for(let k of [-1,1])for(let i of [-101,4,92]){
  for(let pts of [[[k*450,i,-23],[k*260,i,-23],[k*260,i-53,-23],[k*138,i-53,-23]],[[i,k*430,-23],[i,k*210,-23],[i+46,k*210,-23],[i+46,k*133,-23]]]){
   path(pts,wire,1.5,.75);path(pts,lit,1.8,1,'thread');light(...pts[1],1.6)
  }
 }
 box(-151,-151,-30,302,302,10,side,side,face)
 box(-148,-148,-18,296,296,4,'#327fff','#2164dd',side,'#86ddff')
 box(-145,-145,-12,290,290,12,face,side,g('floor'))
 poly(area(-136,-136,1,272,272),'none','#52afffa6')
 for(let j=-112;j<115;j+=28){line(j,-136,1,0,272,wire,.6,.55);line(-136,j,1,272,0,wire,.6,.55)}
 if(kind===0||kind===6)plant()
 else if(kind===1||kind===8)vault()
 else if(kind===4)racks()
 else offices()
 for(let p of [[-136,136,2],[136,136,2],[136,-136,2]])light(...p,2)
 return '<svg viewBox="0 0 672 446" fill="none" preserveAspectRatio="xMidYMid meet">'+out.join('')+'</svg>'
}
