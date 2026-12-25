// Each lesson follows the curriculum order in practice.mjs.
export const lessons=[
 {
  text:[
   'At the end of a word or before a consonant, a final consonant can have only seven sounds. For example, ㅅ, ㅈ and ㅊ all end in the same short, unreleased [ㄷ]. Stop the air without adding a vowel.',
   '語末や子音の前で、パッチムの音は7種類に限られます。例えば ㅅ・ㅈ・ㅊ はどれも [ㄷ] になります。舌で息を止め、後ろに母音を付けません。',
   '단어 끝이나 자음 앞에서 받침으로 나는 소리는 일곱 가지뿐입니다. 예를 들어 ㅅ, ㅈ, ㅊ은 모두 [ㄷ]으로 납니다. 혀로 공기를 막고 뒤에 모음을 붙이지 마세요.'],
  pattern:'ㄱ　ㄴ　ㄷ　ㄹ　ㅁ　ㅂ　ㅇ',
  rows:[['꽃','꼳','ㅊ → ㄷ'],['옷','옫','ㅅ → ㄷ'],['부엌','부억','ㅋ → ㄱ'],['앞','압','ㅍ → ㅂ']]
 },
 {
  text:[
   'When the next syllable begins with a vowel, the final consonant often moves into the empty ㅇ position. Say the two syllables together. In 음악, the ㅁ at the end of 음 becomes the first sound of 막.',
   '次の音節が母音で始まると、前のパッチムが無音の ㅇ の位置に移ることがあります。음악 では 음 の ㅁ が 막 の最初の音になります。二つの音節を続けて読みましょう。',
   '다음 음절이 모음으로 시작하면 앞 음절의 받침이 소리 없는 ㅇ 자리로 옮겨 가는 경우가 많습니다. 음악에서는 음의 ㅁ이 막의 첫소리가 됩니다. 두 음절을 이어 읽어 보세요.'],
  pattern:'음 + 악 → 으 + 막',
  rows:[['음악','으막','ㅁ'],['한국어','한구거','ㄱ'],['발음','바름','ㄹ']]
 },
 {
  text:[
   'When a verb or adjective stem ends in ㅎ and a vowel follows in an ending or suffix, drop the ㅎ. In 좋아, go straight from ㅗ to ㅏ. Keep both vowels.',
   '動詞や形容詞の語幹末の ㅎ は、母音で始まる語尾や接尾辞の前で消えます。좋아 は ㅗ から ㅏ へ直接移り、両方の母音を発音します。',
   '용언의 어간 끝에 있는 ㅎ은 모음으로 시작하는 어미나 접미사 앞에서 소리가 나지 않습니다. 좋아에서는 ㅗ에서 바로 ㅏ로 넘어가며 두 모음을 모두 발음하세요.'],
  pattern:'좋 + 아 → 조아',
  rows:[['좋아','조아','좋 → 조'],['놓아','노아','놓 → 노'],['넣어','너어','넣 → 너'],['쌓이다','싸이다','쌓 → 싸']]
 },
 {
  text:[
   'Before ㄴ or ㅁ, a final [ㄱ], [ㄷ] or [ㅂ] becomes [ㅇ], [ㄴ] or [ㅁ] respectively. Keep the same mouth position and let air pass through your nose.',
   'ㄴ・ㅁ の前では、パッチムの [ㄱ]・[ㄷ]・[ㅂ] がそれぞれ [ㅇ]・[ㄴ]・[ㅁ] に変わります。口の構えはそのままで、鼻に息を通します。',
   'ㄴ이나 ㅁ 앞에서 받침 소리 [ㄱ], [ㄷ], [ㅂ]은 각각 [ㅇ], [ㄴ], [ㅁ]으로 바뀝니다. 입에서 공기를 막는 위치를 유지한 채 코로 공기를 내보내세요.'],
  pattern:'ㄱ → ㅇ　 ㄷ → ㄴ　 ㅂ → ㅁ',
  rows:[['국물','궁물','ㄱ → ㅇ'],['이튿날','이튼날','ㄷ → ㄴ'],['입문','임문','ㅂ → ㅁ']]
 },
 {
  text:[
   'After a final [ㄱ], [ㄷ] or [ㅂ], the next ㄱ, ㄷ, ㅂ, ㅅ or ㅈ becomes tense. Start the second consonant firmly with very little air. Some compounds also have a tense sound after other consonants.',
   'パッチムの音が [ㄱ]・[ㄷ]・[ㅂ] のとき、続く ㄱ・ㄷ・ㅂ・ㅅ・ㅈ は濃音になります。息をあまり出さずに、次の子音をしっかり発音します。複合語などでは他の子音の後でも起こります。',
   '받침 소리 [ㄱ], [ㄷ], [ㅂ] 뒤에서 ㄱ, ㄷ, ㅂ, ㅅ, ㅈ은 된소리가 됩니다. 숨을 적게 내보내며 다음 자음을 힘주어 발음하세요. 일부 합성어에서는 다른 자음 뒤에서도 일어납니다.'],
  pattern:'ㄲ　ㄸ　ㅃ　ㅆ　ㅉ',
  rows:[['학교','학꾜','ㄱ → ㄲ'],['먹다','먹따','ㄷ → ㄸ'],['학생','학쌩','ㅅ → ㅆ']]
 },
 {
  text:[
   'When ㅎ meets a neighbouring consonant such as ㄱ, ㄷ, ㅂ or ㅈ, the two can combine into a single aspirated sound. Release a short puff of air. The ㅎ can come first or second.',
   'ㅎ が ㄱ・ㄷ・ㅂ・ㅈ などの子音と隣り合うと、二つが一つの激音になることがあります。息を短く強く出しましょう。ㅎ が先に来る場合も後に来る場合もあります。',
   'ㅎ이 ㄱ, ㄷ, ㅂ, ㅈ 등의 자음과 만나면 두 소리가 하나의 거센소리로 합쳐질 수 있습니다. 숨을 짧고 세게 내보내세요. ㅎ이 앞에 올 때도 있고 뒤에 올 때도 있습니다.'],
  pattern:'ㅋ　ㅌ　ㅍ　ㅊ',
  rows:[['입학','이팍','ㅂ + ㅎ → ㅍ'],['좋다','조타','ㅎ + ㄷ → ㅌ'],['축하','추카','ㄱ + ㅎ → ㅋ']]
 },
 {
  text:[
   'When the particle or suffix 이 follows a final ㄷ or ㅌ, the consonant moves forward and becomes ㅈ or ㅊ. In 같이, pronounce the second syllable as 치.',
   'パッチム ㄷ・ㅌ の後に助詞や接尾辞の 이 が続くと、子音が次の音節に移り、ㅈ・ㅊ に変わります。같이 の二音節目は 치 と読みます。',
   '받침 ㄷ, ㅌ 뒤에 조사나 접미사 이가 오면 받침이 다음 음절로 옮겨 가면서 ㅈ, ㅊ으로 바뀝니다. 같이의 두 번째 음절은 치로 발음하세요.'],
  pattern:'ㄷ + 이 → 지　 ㅌ + 이 → 치',
  rows:[['같이','가치','ㅌ → ㅊ'],['굳이','구지','ㄷ → ㅈ'],['해돋이','해도지','ㄷ → ㅈ']]
 },
 {
  text:[
   'When ㄴ and ㄹ meet, they often sound like a continuous pair of ㄹ sounds. Hold the tip of your tongue just behind your upper teeth across both syllables. Some words such as 독립 [동닙] follow a different pattern.',
   'ㄴ と ㄹ が隣り合うと、多くの場合は両方とも ㄹ になります。舌先を上の歯のすぐ後ろに付けたまま、二音節をつなげます。독립 [동닙] などは別の変化をします。',
   'ㄴ과 ㄹ이 만나면 두 소리가 모두 ㄹ로 나는 경우가 많습니다. 혀끝을 윗니 뒤에 댄 채로 두 음절을 이어 읽으세요. 독립 [동닙]처럼 다르게 발음하는 단어도 있습니다.'],
  pattern:'ㄴ + ㄹ → ㄹㄹ　 ㄹ + ㄴ → ㄹㄹ',
  rows:[['난로','날로','ㄴ → ㄹ'],['설날','설랄','ㄴ → ㄹ'],['칼날','칼랄','ㄴ → ㄹ']]
 },
 {
  text:[
   'At the end of a word or before a consonant, only one consonant in a final cluster is heard. Which one survives depends on the cluster and sometimes the word. Before a vowel, both may be heard across two syllables.',
   '語末や子音の前では、二重パッチムの一方だけが聞こえます。どちらが残るかは組み合わせや単語によって決まります。母音の前では二音節に分かれて両方が聞こえることがあります。',
   '단어 끝이나 자음 앞에서는 겹받침 가운데 한 자음만 소리 납니다. 어떤 자음이 남는지는 겹받침의 종류와 단어에 따라 달라집니다. 모음 앞에서는 두 음절에 걸쳐 두 자음이 모두 들릴 수 있습니다.'],
  pattern:'ㄳ → ㄱ　 ㄺ → ㄱ　 ㄻ → ㅁ　 ㅄ → ㅂ',
  rows:[['넋','넉','ㄳ → ㄱ'],['닭','닥','ㄺ → ㄱ'],['삶','삼','ㄻ → ㅁ'],['값','갑','ㅄ → ㅂ']]
 },
 {
  text:[
   'In some compound and derived words, an extra ㄴ is heard after a consonant when the next part begins with 이, 야, 여, 요 or 유. Learn which words take it. In 솜이불, 이 sounds like 니.',
   '複合語や派生語の一部で、前の要素が子音で終わり、次が 이・야・여・요・유 で始まると、間に ㄴ が入ります。単語ごとに覚えましょう。솜이불 の 이 は 니 になります。',
   '일부 합성어나 파생어에서 앞말이 자음으로 끝나고 뒷말이 이, 야, 여, 요, 유로 시작하면 그 사이에 ㄴ 소리가 덧납니다. 단어별로 익히세요. 솜이불에서는 이가 니로 들립니다.'],
  pattern:'솜 + 이불 → 솜니불',
  rows:[['솜이불','솜니불','이 → 니'],['한여름','한녀름','여 → 녀'],['담요','담뇨','요 → 뇨']]
 },
 {
  text:[
   'In quick conversation, ㅎ can sound very soft between vowels or after ㄴ, ㄹ, ㅁ or ㅇ before a vowel. Listen for a faint breath where ㅎ is highlighted. The degree varies by speaker and pace. The readings below keep the dictionary pronunciation.',
   '速い会話では、母音の間や ㄴ・ㄹ・ㅁ・ㅇ と母音の間の ㅎ が弱く聞こえることがあります。色の付いた音節の軽い息に注目しましょう。弱まり方は話者や速さによって異なります。下の発音は辞書の表記です。',
   '빠르게 말할 때 모음 사이 또는 ㄴ, ㄹ, ㅁ, ㅇ과 모음 사이에서 ㅎ이 약하게 들릴 수 있습니다. 표시된 음절에서 가벼운 숨소리에 귀를 기울여 보세요. 말하는 사람과 속도에 따라 달라지므로 아래에는 사전 발음을 그대로 적었습니다.'],
  pattern:'여행　 아홉　 은행',
  rows:[['여행','여행','ㅕ + ㅎ'],['아홉','아홉','ㅏ + ㅎ'],['은행','은행','ㄴ + ㅎ']]
 }
]

function highlight(word,reading){
 return [...reading].map((c,i)=>word[i]!==c || (word===reading && i===1)
   ? '<mark>'+c+'</mark>' : c).join('')
}

export function renderGuide(root,topics,index,t,onChange){
 const number=i=>String(i+1).padStart(2,'0')
 const names=topics.map(topic=>t(...topic))
 const label=t('Choose a rule','ルールを選択','규칙 선택')
 root.innerHTML=`<div class="guide-layout">
  <aside aria-label="${label}">${names.map((name,i)=>`<button><span>${number(i)}</span>${name}</button>`).join('')}</aside>
  <select aria-label="${label}">${names.map((name,i)=>`<option>${number(i)}　${name}</option>`).join('')}</select>
  <article aria-live="polite"></article></div>`
 const buttons=root.querySelectorAll('aside button')
 const select=root.querySelector('select')
 const panel=root.querySelector('article')
 function show(i){
   select.selectedIndex=i
   buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
   const {text,pattern,rows}=lessons[i]
   const [en,,ko]=topics[i]
   panel.innerHTML=`<small>${number(i)} / ${topics.length}　·　${t(ko,ko,en)}</small>
    <h2>${names[i]}</h2><p>${t(...text)}</p>
    <div class="formula" lang="ko">${pattern}</div>
    <h3>${t('Examples','例','예시')}</h3>
    <table><thead><tr><th>${t('Spelling','表記','표기')}</th><th>${t('Reading','発音','발음')}</th><th>${t('Focus','ポイント','핵심')}</th></tr></thead>
    <tbody lang="ko">${rows.map(([word,reading,note])=>`<tr><td>${word}</td><td>[${highlight(word,reading)}]</td><td>${note}</td></tr>`).join('')}</tbody></table>`
   onChange(i)
 }
 buttons.forEach((b,i)=>b.onclick=()=>show(i))
 select.onchange=()=>show(select.selectedIndex)
 show(index)
}
