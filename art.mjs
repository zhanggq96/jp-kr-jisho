// Layered ink landscapes, with repeatable small variations along each ridge.
let seed=53
const rand=()=> (seed=seed*16807%2147483647)/2147483647
const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const path=(d,fill,extra='')=>'<path d="'+d+'" fill="'+fill+'" '+extra+'/>'
const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'
const line=(d,c,w)=>path(d,'none','stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"')
function pine(x,y,h,c){
 return '<g transform="translate('+x+' '+y+') scale('+h/100+')">'+path('M0 -100L-12 -71L-6 -73L-19 -54L-10 -56L-23 -35L-12 -38L-28 -14L-2 -22L-2 1H2L2 -22L26 -14L13 -38L22 -36L10 -56L18 -54L6 -73L12 -71Z',c)+'</g>'
}
function ridge(points,color,trees=0){
 let d='M0 402',forest=''
 for(let i=1;i<points.length;i++){
  const [x,y]=points[i-1],[a,b]=points[i]
  for(let j=x;j<a;j+=3){
   const k=y+(b-y)*(j-x)/(a-x)+rand()*3+Math.sin(j/8)*1.6
   d+='L'+j+' '+k.toFixed(1)
   if(trees && rand()>.32) forest+=pine(j,k+4,trees*(.25+rand()),color)
  }
 }
 return path(d+'V402Z',color)+forest
}
function tower(){
 return '<g transform="translate(145 254)" fill="#397774">'+line('M0 0V-118','#397774',2)+repeat(4,i=>{
 const w=35-i*4,y=-i*22
 return path('M-16 '+y+'h32v-18h-32Z','#397774')+
 path('M-'+w+' '+(y-23)+'q'+w+' 4 '+w+' -16q'+w+' 20 '+w+' 16l-7 8h-'+(2*w-14)+'Z','#397774')+
 repeat(5,k=>'<rect x="'+(k*6-13)+'" y="'+(y-13)+'" width="2" height="8" fill="#b9d5c3"/>')
 })+'</g>'
}
export function landscape(){
 const mist='#fbf9f1'
 return '<svg viewBox="0 0 1440 400" preserveAspectRatio="none" aria-hidden="true">'+
 '<defs><linearGradient id="lake" x2="0" y2="1"><stop stop-color="#dce9d9"/><stop offset="1" stop-color="#98c9be"/></linearGradient><filter id="paper"><feTurbulence baseFrequency=".68" numOctaves="3" stitchTiles="stitch"/></filter></defs>'+
 dot(1214,143,71,'#f09974')+
 repeat(19,i=>line('M'+(i%2?1000+rand()*390:rand()*340)+' '+(100+rand()*146)+'h'+(28+rand()*160),mist,rand()*5))+
 ridge([[0,130],[82,178],[200,150],[295,208],[353,194],[512,275],[840,301],[1020,242],[1127,217],[1240,160],[1306,188],[1445,131]],'#d5e4d7')+
 ridge([[0,171],[109,220],[227,184],[300,236],[368,247],[540,316],[884,316],[1042,267],[1150,237],[1210,214],[1272,227],[1374,167],[1445,149]],'#b1d3c6')+
 ridge([[0,199],[130,251],[196,239],[376,302],[472,325],[876,334],[1024,309],[1200,262],[1356,191],[1444,186]],'#80b7ae',9)+
 '<rect y="321" width="1440" height="79" fill="url(#lake)"/>'+
 repeat(125,()=>line('M'+(rand()*1440)+' '+(321+rand()*80)+'h'+(rand()*100),'#e5eedfaa',rand()*2))+
 tower()+ridge([[0,244],[115,248],[170,250],[240,280],[420,340],[480,350],[510,415],[958,420],[1020,363],[1160,325],[1242,300],[1350,240],[1444,205]],'#397774',20)+
 ridge([[0,277],[140,329],[244,351],[337,403],[1120,421],[1200,385],[1330,333],[1444,282]],'#195653',42)+
 repeat(9,i=>pine(i<5?i*21:1440-(i-5)*27,350,60+rand()*97,'#195653'))+
 repeat(5,i=>line('M'+[285,318,352,1057,1096][i]+' '+[104,83,112,160,130][i]+'q8 -1 13 5q4 -8 12 -9','#345e5b',1.8))+
 '<rect width="100%" height="100%" filter="url(#paper)" opacity=".09"/></svg>'
}
export function illustration(type){
 const sea=type==='sea', bloom=type==='flower'
 let art=dot(60,60,59,bloom?'#fbe1d9':sea?'#d8eeee':'#dbe9da')
 if(bloom){
  art+=line('M0 108Q60 37 117 29M45 66Q80 58 113 82M30 79L38 13','#674a42',4)
  for(const [x,y,r] of [[35,41,14],[76,40,17],[97,66,12],[53,66,20],[82,82,14],[24,80,11],[103,24,10]]){
   art+='<g transform="translate('+x+' '+y+')">'+repeat(5,i=>'<ellipse cy="-'+r*.55+'" rx="'+r*.47+'" ry="'+r*.63+'" transform="rotate('+i*72+')" fill="'+(i%2?'#fff6ed':'#fffbf7')+'"/>')+dot(0,0,r*.35,'#f39892')+dot(0,0,2,'#b75247')+'</g>'
  }
 }else{
  art+=dot(84,34,16,'#f49369')
  if(!sea)art+=path('M-5 99L52 22L125 98V125H0Z','#548b85')+path('M23 61L52 22L85 56L65 45L67 54L51 41L34 56L40 44Z','#fffdf4')
  art+=path('M0 78Q31 59 55 76T122 65V125H0Z','#77b9ae')+path('M0 79Q35 96 68 80T125 82V125H0Z','#277977')
  if(sea)art+=path('M45 72L69 31V72Z M72 72V42L90 72Z','#fffef4')+path('M38 75H94L86 82H48Z','#234e51')+repeat(22,()=>line('M'+rand()*120+' '+(84+rand()*30)+'h12','#bbded2',1.5))
  else art+=repeat(14,i=>pine(i*10,120,15+rand()*42,'#194f50'))
 }
 return '<svg class="picture" aria-hidden="true" viewBox="0 0 120 120">'+art+'</svg>'
}
