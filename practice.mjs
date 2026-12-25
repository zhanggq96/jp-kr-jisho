import {loadFile} from './search.mjs'
import {renderGuide} from './guide.mjs'

const rules = [
 ['Neutralisation','Syllable-final neutralisation','終声の中和','음절의 끝소리 규칙','꽃 → 꼳'],
 ['Liaison','Liaison (Linking)','連音化','연음','음악 → 으막'],
 ['SilentH','Silent ㅎ','ㅎの脱落','ㅎ 탈락','좋아 → 조아'],
 ['Nasalisation','Nasalisation','鼻音化','비음화','국물 → 궁물'],
 ['Tensification','Tensification','濃音化','경음화','학교 → 학꾜'],
 ['Aspiration','Aspiration','激音化','격음화','입학 → 이팍'],
 ['Palatalisation','Palatalisation','口蓋音化','구개음화','같이 → 가치']
]
const planned = [
 ['Lateralisation','流音化','유음화'],
 ['Double-받침 simplification','二重パッチムの単純化','자음군 단순화'],
 ['ㄴ Insertion','ㄴの挿入','ㄴ 첨가'],
 ['ㅎ weakening','ㅎの弱化','ㅎ 약화']
]
const changesCoda=key=>['Neutralisation','Nasalisation','SilentH'].includes(key)
function shuffle(items){
 for(let i=items.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   ;[items[i],items[j]]=[items[j],items[i]]
 }
 return items
}

export function session(bank,keys,length){
 const pools=keys.map(key=>shuffle(bank[key].map(item=>[key,...item])))
 const questions=[]
 while(questions.length<length && pools.some(pool=>pool.length)){
   for(const pool of shuffle(pools)){
     if(pool.length && questions.length<length)questions.push(pool.pop())
   }
 }
 return questions
}

// Change only the tested consonant. All options differ from the written word.
export function choices([key,word,answer,i]){
 const coda=changesCoda(key)
 const at=coda?i-1:i
 const code=answer.charCodeAt(at)-44032
 const format=n=>answer.slice(0,at)+String.fromCharCode(44032+n)+answer.slice(at+1)
 const variants=coda
   ? [1,4,7,8,16,17,21].map(n=>format(code-code%28+n))
   : [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17].map(n=>format(code%588+n*588))
 const candidates=shuffle(variants.filter(x=>x!==word && x!==answer))
 return shuffle([answer,...candidates.slice(0,2)])
}

export function createPractice({database,t,read,write,esc,link}){
 const keys=rules.map(r=>r[0])
 const prefs=read('practice',{})
 let selected=keys.filter(k=>prefs.keys?.includes(k))
 if(!selected.length)selected=[keys[0]]
 let length=[10,20,30].includes(prefs.length)?prefs.length:10
 let typing=prefs.typing===true
 let bank,root,deck=[],results=[],feedback=null,draft='',options=[]
 let guideOpen=false, lesson=0, switchPage
 const topics=[...rules.map(r=>r.slice(1,4)),...planned]
 const name=key=>t(...rules.find(r=>r[0]===key).slice(1,4))
 const $=s=>root.querySelector(s)
 const all=t=>t('Select all','すべて選択','전체 선택')
 const title=()=>t('Pronunciation practice','発音練習','발음 연습')
 const settings=()=>t('Choose rules','ルールを選ぶ','규칙 선택')
 function save(){write('practice',{keys:selected,length,typing})}
 function setup(){
   deck=[]
   results=[]
   feedback=null
   root.innerHTML=`
    <div class="heading"><h2>${t('Choose one or more rules','練習するルールを選択','연습할 규칙을 하나 이상 선택하세요')}</h2>
    <button id="all">${all(t)}</button></div>
    <div class="rule-grid">${rules.map(([key,en,ja,ko,example])=>`
     <label><input type="checkbox" value="${key}" ${selected.includes(key)?'checked':''}>
      <span><strong>${name(key)}</strong><small>${t(ko,ko,en)} · ${bank[key].length.toLocaleString()}</small></span>
      <b lang="ko">${example}</b></label>`).join('')}</div>
    <div class="rule-grid planned">${planned.map(([en,ja,ko])=>`
     <label><input type="checkbox" disabled>
      <span><strong>${t(en,ja,ko)}</strong><small>${t(ko,ko,en)}</small></span>
      <b>${t('Planned','準備中','준비 중')}</b></label>`).join('')}</div>
    <div class="practice-controls">
    <div class="modes" role="radiogroup" aria-label="${t('Answer format','解答形式','답변 방식')}">
     <label><input type="radio" name="mode" value="choice" ${typing?'':'checked'}>${t('Multiple choice','選択式','객관식')}</label>
     <label><input type="radio" name="mode" value="type" ${typing?'checked':''}>${t('Type in Hangul','ハングル入力','한글 입력')}</label>
    </div>
    <label>${t('Questions','問題数','문제 수')}<select id="length">${[10,20,30].map(n=>`<option>${n}</option>`).join('')}</select></label>
    <button class="primary" id="begin">${t('Start practice','練習を始める','연습 시작')} →</button></div>`
   $('#length').value=length
   $('.modes').onchange=e=>{typing=e.target.value==='type';save()}
   $('#length').onchange=e=>{length=Number(e.target.value);save()}
   const boxes=[...root.querySelectorAll('.rule-grid input:enabled')]
   function update(){
     selected=boxes.filter(b=>b.checked).map(b=>b.value)
     $('#begin').disabled=!selected.length
     $('#all').textContent=selected.length===keys.length?t('Clear all','すべて解除','전체 해제'):all(t)
     save()
   }
   boxes.forEach(b=>b.onchange=update)
   $('#all').onclick=()=>{
     boxes.forEach(b=>b.checked=selected.length!==keys.length)
     update()
   }
   update()
   $('#begin').onclick=()=>start(session(bank,selected,length))
 }
 function start(items){
   deck=items
   results=[]
   next()
 }
 function next(){
   if(feedback)results.push(feedback)
   feedback=null
   draft=''
   options=deck[results.length]&&!typing?choices(deck[results.length]):[]
   draw(true)
 }
 function check(value){
   if(feedback)return
   const item=deck[results.length]
   feedback={item,value,correct:value.normalize('NFC').replace(/[ː:\s]/gu,'')===item[2]}
   draw(true)
 }
 function draw(focus=false){
   if(!deck.length)return setup()
   const done=results.length
   const score=results.filter(r=>r.correct).length+Number(!!feedback?.correct)
   const complete=done===deck.length
   root.innerHTML=`<div class="heading"><h2>${t('Quiz','クイズ','퀴즈')}</h2><button id="settings">← ${settings()}</button></div>
    <article class="round"><div class="heading"><b>${Math.min(done+1,deck.length)} / ${deck.length}</b>
    <span>${t('Correct','正解','정답')} · ${score}</span></div>
    <progress max="${deck.length}" value="${done+Number(!!feedback)}"></progress><div id="question"></div></article>`
   $('#settings').onclick=setup
   const area=$('#question')
   if(complete){
     const missed=results.filter(r=>!r.correct).map(r=>r.item)
     area.innerHTML=`<h2>${t('Practice complete','練習完了','연습 완료')}</h2><div class="prompt">${score} / ${done}</div>
      <div class="actions">${missed.length?`<button class="primary" id="review">${t('Retry missed words','間違えた単語を復習','틀린 단어 다시 풀기')} (${missed.length})</button>`:''}
      <button id="again">${t('New round','もう一度','새 문제')}</button></div>
      ${results.map(({item:[key,w,p],correct})=>`<div class="review"><b>${correct?'✓':'✗'} ${link(w)} → ${p}</b><small>${name(key)}</small></div>`).join('')}`
     if(missed.length)$('#review').onclick=()=>start(shuffle(missed))
     $('#again').onclick=()=>start(session(bank,selected,length))
   }else{
     const [key,word,answer,i,pattern]=deck[done]
     const prompt=t('How is this pronounced?','どう発音しますか？','어떻게 발음할까요?')
     area.innerHTML=`<p>${prompt}</p><div class="prompt" lang="ko">${word}</div><div id="response"></div>`
     const response=$('#response')
     if(feedback){
       const pos=changesCoda(key)?i-1:i
       const last=done+1===deck.length
       response.innerHTML=`<div role="status">
       <b class="${feedback.correct?'right':'wrong'}">${feedback.correct?t('Correct!','正解！','정답입니다!'):feedback.value?t('Your answer','あなたの答え','내 답')+' · '+esc(feedback.value):t('Skipped','スキップ','건너뜀')}</b>
       <div class="reading" lang="ko">[${answer.slice(0,pos)}<mark>${answer[pos]}</mark>${answer.slice(pos+1)}]</div>
       <p>${name(key)} · <b lang="ko">${(key==='SilentH'?'ㅎ→∅':pattern).replaceAll('-','∅').replace('→',' → ')}</b></p></div>
       <div class="actions"><button id="explain">${t('Explain this rule','ルールの解説','규칙 설명')}</button>
       ${link(word,t('Dictionary entry','辞書で見る','사전 보기'),'term')}
       <button class="primary" id="next">${last?t('Results','結果','결과'):t('Next','次へ','다음')} →</button></div>`
       $('#next').onclick=next
       $('#explain').onclick=()=>{lesson=keys.indexOf(key);switchPage(true);root.parentElement.scrollIntoView({block:'start'})}
     }else{
       if(typing){
         response.innerHTML=`<form><input lang="ko" aria-label="${prompt}" autocomplete="off" spellcheck="false" maxlength="60" required>
         <button class="primary">${t('Check','確認','확인')}</button></form>`
         const input=$('#response input')
         input.value=draft
         input.oninput=()=>draft=input.value
         $('#response form').onsubmit=e=>{e.preventDefault();if(input.value.trim())check(input.value.trim())}
       }else{
         response.innerHTML='<div class="actions answers">'+options.map(v=>`<button lang="ko">${v}</button>`).join('')+'</div>'
         response.querySelectorAll('button').forEach(b=>b.onclick=()=>check(b.textContent))
       }
       response.insertAdjacentHTML('beforeend',`<button id="skip">${t('Show answer','答えを見る','정답 보기')}</button>`)
       $('#skip').onclick=()=>check('')
     }
   }
   if(focus)(area.querySelector('#next')||area.querySelector('input,button'))?.focus({preventScroll:true})
 }
 return async function mount(container){
   container.innerHTML=`<div class="practice-top"><h1>${title()}</h1>
     <div class="page-switch"><button>${t('Quiz','クイズ','퀴즈')}</button>
     <button>${t('Rule guide','ルール解説','규칙 설명')}</button></div></div>
     <div class="quiz-page"></div><div class="guide-page"></div>`
   root=container.querySelector('.quiz-page')
   const guide=container.querySelector('.guide-page')
   const buttons=container.querySelectorAll('.page-switch button')
   switchPage=open=>{
     guideOpen=open
     root.hidden=open
     guide.hidden=!open
     buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(Boolean(i)===open)))
     if(open)renderGuide(guide,topics,lesson,t,i=>lesson=i)
   }
   buttons.forEach((b,i)=>b.onclick=()=>switchPage(Boolean(i)))
   switchPage(guideOpen)
   const quiz=root
   if(!bank){
     quiz.textContent=t('Loading practice…','読み込み中…','불러오는 중…')
     try{
       const db=await database
       bank=await loadFile(new URL('./data/'+db.manifest.version+'/practice.gz?v=2',import.meta.url))
     }catch{
       quiz.innerHTML='<button class="primary">'+t('Could not load practice. Retry','読み込み失敗。再試行','불러오기 실패. 다시 시도')+'</button>'
       quiz.firstChild.onclick=()=>location.reload()
       return
     }
   }
   if(quiz===root && container.isConnected)draw()
 }
}
