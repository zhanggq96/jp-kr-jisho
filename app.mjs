import {openDictionary,normalize} from './search.mjs'
import {landscape,illustration} from './art.mjs'
import {createPractice} from './practice.mjs'
const $=s=>document.querySelector(s)
const input=$('#query'), options=$('#options'), main=$('main')
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem('haru:'+k))??d}catch{return d}}
function write(k,v){try{localStorage.setItem('haru:'+k,JSON.stringify(v))}catch{}}
const languages=['en','ja','ko']
let lang=read('lang','en'), saved=read('saved',[]), recent=read('history',[])
let page,q,filter='',limit=10,version=0,timer,active=-1,suggestVersion=0,group=0
const database=openDictionary().catch(()=>null)
const t=(...choices)=>choices[languages.indexOf(lang)]||choices[0]
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const link=(word,label=esc(word),cls='')=>'<a class="'+cls+'" href="?q='+encodeURIComponent(word)+'">'+label+'</a>'
const paths={
 sound:'M3 10V14M7 6V18M12 2V22M17 7V17M21 10V14',
 book:'M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21',
 save:'M5 4Q5 3 6 3H18Q19 3 19 4V21L12 16L5 21Z',
 time:'M3 5V10H8M3 10A9 9 0 1 1 4 17M12 7V12L15 14',
 globe:'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M2 12H22M12 2C6 7 6 17 12 22C18 17 18 7 12 2',
 glass:'M18 10.5A7.5 7.5 0 1 1 3 10.5A7.5 7.5 0 1 1 18 10.5M16 16L22 22',
 shuffle:'M3 6H6C11 6 13 18 18 18H21M18 15L21 18L18 21M3 18H6Q8 18 10 15M14 9Q16 6 18 6H21M18 3L21 6L18 9'}
const icon=(k,n=19)=>'<svg width="'+n+'" height="'+n+'" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="'+paths[k]+'"/></svg>'
$('.art').innerHTML=landscape()
$('#glass').innerHTML=icon('glass',24)
$('#globe').innerHTML=icon('globe')
const picks=[
 [['桜','さくら','벚꽃'],['海','うみ','바다'],['山','やま','산']],
 [['花','はな','꽃'],['船','ふね','배'],['森','もり','숲']],
 [['春','はる','봄'],['波','なみ','파도'],['空','そら','하늘']]]
function bookmark(word){
 const on=saved.includes(word),title=on?t('Remove from saved','保存を解除','저장 취소'):t('Save word','単語を保存','단어 저장')
 return '<button class="save '+(on?'saved':'')+'" data-save="'+esc(word)+'" title="'+title+'" aria-label="'+title+' '+esc(word)+'" aria-pressed="'+on+'">'+icon('save',21)+'</button>'
}
function home(){
 main.innerHTML='<div class="heading"><h2>'+t('Explore words','単語を探す','단어 둘러보기')+'</h2><button id="shuffle">'+icon('shuffle',17)+' '+t('Shuffle','シャッフル','다른 단어')+'</button></div><div class="grid">'+
 picks[group].map(([w,r,k],i)=>'<div class="tile">'+link(w,illustration(['flower','sea','mountain'][i])+'<div><small lang="ja">'+r+'</small><strong lang="ja">'+w+'</strong><b lang="ko">'+k+'</b></div>')+bookmark(w)+'</div>').join('')+'</div>'
 $('#shuffle').onclick=()=>{group=(group+1)%picks.length;home();$('#shuffle').focus()}
}
const views=['','saved','history','pronunciation']
const labels=()=>[t('Dictionary','辞書','사전'),t('Saved','保存済み','저장한 단어'),t('History','履歴','검색 기록'),t('Pronunciation','発音練習','발음 연습')]
const practice=createPractice({database,t,read,write,esc,link})
function layout(){
 document.documentElement.lang=lang
 $('#lang').value=lang
 $('#lang').ariaLabel=t('Interface language','表示言語','화면 언어')
 $('h1').textContent=t('Korean–Japanese Dictionary','韓国語・日本語辞典','한국어·일본어 사전')
 document.title=(q||(page?labels()[page]:$('h1').textContent))+' · 辞書'
 $('nav').innerHTML=[0,3,1,2].map(i=>'<a href="'+(i?'?view='+views[i]:'./')+'" '+(page===i?'class="active" aria-current="page"':'')+'>'+icon(['book','save','time','sound'][i])+labels()[i]+'</a>').join('')
 $('#hero').hidden=page===3
 $('#hero').classList.toggle('compact',!!(q||page))
 input.placeholder=t('Search Korean or Japanese','韓国語・日本語で検索','한국어 또는 일본어 검색')
 input.ariaLabel=input.placeholder
 $('#clear').ariaLabel=t('Clear','消去','지우기')
 $('#submit').textContent=t('Search','検索','검색')
 $('#try').innerHTML=t('Try','検索例','예시')+['사랑','食べる','학교','はし'].map(w=>link(w)).join('')
 $('footer a').textContent=t('Sources & licenses','出典とライセンス','출처 및 라이선스')
}
function collection(){
 const items=page===1?saved:recent
 main.innerHTML='<div class="heading"><h2>'+labels()[page]+' · '+items.length+'</h2>'+(page===2&&items.length?'<button id="erase">'+t('Clear history','履歴を消去','기록 삭제')+'</button>':'')+'</div>'+
 (items.map(w=>'<div class="list">'+link(w)+'<button data-remove="'+esc(w)+'" aria-label="'+t('Remove','削除','삭제')+' '+esc(w)+'">×</button></div>').join('')||
 '<div class="empty">'+(page===1?t('Use the bookmark icon to save a word.','しおりアイコンで単語を保存できます。','북마크 아이콘으로 단어를 저장하세요.'):t('No searches yet.','検索履歴はありません。','검색 기록이 없습니다.'))+'</div>')
 if($('#erase'))$('#erase').onclick=()=>{recent=[];write('history',recent);collection()}
}
function translations(raw){
 if(!raw||raw.includes('対訳語無'))return ''
 return '<div class="terms" lang="ja">'+raw.split('。').filter(Boolean).map(v=>{
 const [reading,forms]=v.split('【')
 if(!forms)return link(reading,esc(reading),'term')
 const spell=forms.split('】')[0].split('・')
 return '<span>'+spell.map(w=>link(w,esc(w),'term')).join('・')+' <small>'+esc(reading)+'</small></span>'
 }).join('')+'</div>'
}
function card({entry:e,senses}){
 const j=e.source==='jm',k=e.source==='kr'
 const head=e.word||e.kanji[0]?.text||e.kana[0].text
 const reading=j?e.kana.map(v=>v.text).join('、'):k?[e.meta.origin,...e.pronunciation.map(w=>'['+w+']')].filter(Boolean).join(' · '):''
 const tags=k?[e.meta.partOfSpeech,e.meta.vocabularyLevel]:j?[...new Set(e.senses.flatMap(s=>s.partOfSpeech||[]))]:[e.pos]
 const source=k?'한국어기초사전':j?'JMdict':e.source==='ko'?'위키낱말사전':'ウィクショナリー'
 const href=k?'https://krdict.korean.go.kr/kor/dicSearch/SearchView?ParaWordNo='+encodeURIComponent(e.id):j?'https://www.edrdg.org/jmdict/j_jmdict.html':'https://'+e.source+'.wiktionary.org/wiki/'+encodeURIComponent(head)
 const display=senses.length?senses:e.senses.map((_,i)=>i)
 function meaning(i){
 const s=e.senses[i]
 return '<li value="'+(i+1)+'">'+(j?'<span lang="en">'+esc(s.en.join(' · '))+'</span>':
 (k?translations(s.ja):'')+'<p lang="ko">'+esc(s.ko)+'</p><p lang="ja" class="muted">'+esc(s.explanation||(!k?s.ja:''))+'</p>'+
 (s.examples?.length?'<details><summary>'+t('Examples','用例','용례')+'</summary>'+s.examples.map(x=>'<p lang="ko">'+esc(x)+'</p>').join('')+'</details>':''))+'</li>'
 }
 const extra=(idx,title)=>idx.length?'<details><summary>'+title+' ('+idx.length+')</summary><ol>'+idx.map(meaning).join('')+'</ol></details>':''
 return '<article>'+bookmark(head)+'<div class="row"><strong lang="'+(k?'ko':'ja')+'">'+link(head)+'</strong> '+(head!==reading?esc(reading):'')+'</div><div class="tags">'+tags.filter(Boolean).map(v=>'<span>'+esc(v)+'</span>').join('')+'<a class="source" target="_blank" rel="noopener" href="'+href+'">'+source+' ↗</a></div><ol>'+display.slice(0,3).map(meaning).join('')+'</ol>'+
 extra(display.slice(3),t('More meanings','もっと見る','뜻 더 보기'))+
 (senses.length?extra(e.senses.map((_,i)=>i).filter(i=>!senses.includes(i)),t('Other senses','その他の意味','다른 뜻')):'')+
 (e.forms?.length?'<details><summary>'+t('Listed forms','活用形','활용형')+'</summary>'+esc(e.forms.join(' · '))+'</details>':'')+'</article>'
}
async function results(id){
 const groups=[['',t('All','すべて','전체'),['kr','ko','ja','jm']],['kr',t('Korean dictionary','韓国語辞典','한국어기초사전'),['kr']],['wiki',t('Wiktionary','ウィクショナリー','위키낱말사전'),['ko','ja']],['jm','JMdict',['jm']]]
 const db=await database
 const parts=await Promise.all(groups.slice(1).map(g=>db.search(q,{limit:!filter||filter===g[0]?limit:0,sources:g[2]})))
 if(id!==version)return
 const total=parts.reduce((n,r)=>n+r.total,0), counts=[total,...parts.map(r=>r.total)]
 const shown=parts.flatMap(r=>r.results).slice(0,limit)
 const tabs=groups.map(([key,label],i)=>counts[i]?'<button data-filter="'+key+'" class="'+(filter===key?'active':'')+'">'+label+' '+counts[i]+'</button>':'').join('')
 const more=counts[groups.findIndex(g=>g[0]===filter)]>shown.length
 let html='<div class="heading"><h2>'+t('Results','検索結果','검색 결과')+' · '+esc(q)+'</h2></div><div class="tabs">'+tabs+'</div>'+shown.map(card).join('')
 if(!total){
 const near=await db.suggest(q,8)
 html+='<div class="empty">'+t('No exact match. Try a dictionary form.','一致する項目がありません。辞書形で検索してください。','일치하는 단어가 없습니다. 기본형으로 검색해 보세요.')+'<p>'+near.map(x=>link(x.key,esc(x.key),'term')).join('　')+'</p></div>'
 }
 if(id===version)main.innerHTML=html+(more?'<button class="more">'+t('Show more','さらに表示','더 보기')+'</button>':'')
}
function render(){
 const id=++version
 layout()
 if(page===3){
   main.innerHTML='<section class="practice"></section>'
   return practice(main.firstChild)
 }
 if(page)return collection()
 if(!q)return home()
 if(!main.querySelector('article'))main.textContent=t('Searching…','検索中…','검색 중…')
 results(id).catch(err=>{console.error(err);if(id===version)main.innerHTML='<button class="more" onclick="location.reload()">'+t('Could not load data. Retry','読み込み失敗。再試行','불러오기 실패. 다시 시도')+'</button>'})
}
function hide(){
 clearTimeout(timer);suggestVersion++;active=-1;options.hidden=true;options.replaceChildren()
 input.ariaExpanded='false';input.removeAttribute('aria-activedescendant')
}
function route(){
 hide()
 const params=new URLSearchParams(location.search)
 q=params.get('q')?.trim()||''
 page=q?0:Math.max(0,views.indexOf(params.get('view')))
 input.value=q;$('#clear').hidden=!q;filter='';limit=10
 if(q){recent=[q,...recent.filter(w=>w!==q)].slice(0,50);write('history',recent)}
 render();scrollTo(0,0)
}
function go(url){history.pushState(null,'',url);route();input.blur()}
function lookup(word){if(word.trim())go('?q='+encodeURIComponent(word.trim()))}
$('form').onsubmit=e=>{e.preventDefault();lookup(active<0?input.value:options.children[active].dataset.key)}
$('#clear').onclick=()=>{hide();input.value='';$('#clear').hidden=true;input.focus()}
input.oninput=e=>{
 hide();$('#clear').hidden=!input.value
 if(e.isComposing||!normalize(input.value))return
 const id=suggestVersion
 timer=setTimeout(async()=>{
 const db=await database
 if(!db)return
 const list=await db.suggest(input.value,6).catch(()=>[])
 if(id!==suggestVersion||!list.length)return
 options.innerHTML=list.map(({key,count},i)=>'<button type="button" role="option" tabindex="-1" id="opt'+i+'" data-key="'+esc(key)+'">'+esc(key)+'<small>'+count+'</small></button>').join('')
 options.hidden=false;input.ariaExpanded='true'
 },130)
}
input.oncompositionend=()=>input.dispatchEvent(new Event('input'))
input.onkeydown=e=>{
 if(e.isComposing||e.keyCode===229)return
 if(e.key==='Escape'||e.key==='Tab')hide()
 if(!options.hidden&&['ArrowUp','ArrowDown'].includes(e.key)){
 e.preventDefault()
 const n=options.children.length
 active=(active<0?(e.key==='ArrowDown'?0:n-1):(active+(e.key==='ArrowDown'?1:-1)+n)%n)
 Array.from(options.children).forEach((b,i)=>b.setAttribute('aria-selected',i===active))
 input.setAttribute('aria-activedescendant','opt'+active)
 }
}
document.onpointerdown=e=>{if(!e.target.closest('form'))hide()}
document.onclick=e=>{
 const a=e.target.closest('a')
 if(a&&!a.target&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){e.preventDefault();go(a.href);return}
 const b=e.target.closest('button')
 if(!b)return
 const d=b.dataset
 if(d.key)lookup(d.key)
 if(d.save){
 saved=saved.includes(d.save)?saved.filter(x=>x!==d.save):[d.save,...saved]
 write('saved',saved)
 document.querySelectorAll('[data-save]').forEach(el=>{if(el.dataset.save===d.save)el.outerHTML=bookmark(d.save)})
 }
 if(d.remove){
 if(page===1){saved=saved.filter(w=>w!==d.remove);write('saved',saved)}
 else{recent=recent.filter(w=>w!==d.remove);write('history',recent)}
 collection()
 }
 if('filter' in d){filter=d.filter;limit=10;render()}
 if(b.matches('.more')&&!b.hasAttribute('onclick')){limit+=10;render()}
}
$('#lang').onchange=e=>{lang=e.target.value;write('lang',lang);hide();render()}
window.onpopstate=route
route()
