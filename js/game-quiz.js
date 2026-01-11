
(async function(){
  const { Timer, SFX } = window.AppUtil;
  const DATA = await (await fetch('data/quiz.json')).json();
  const $ = s=>document.querySelector(s); const $$ = (s,r=document)=>Array.from(r.querySelectorAll(s));
  const selCat = $('#quizCat'), selSub = $('#quizSub'), wrap = $('#quizWrap'); const hudTime = $('#quizTime'), hudScore = $('#quizScore'); const timer = new Timer(hudTime);
  function fill(sel, items){ sel.innerHTML=''; items.forEach(v=> sel.append(new Option(v,v))); }
  fill(selCat, Object.keys(DATA)); function updateSub(){ fill(selSub, Object.keys(DATA[selCat.value]||{})); } selCat.addEventListener('change', updateSub); updateSub();
  let idx=0, score=0, questions=[]; function start(){ const list = ((DATA[selCat.value]||{})[selSub.value]||[]); questions = [...list].sort(()=>Math.random()-0.5); idx=0; score=0; hudScore.textContent='0'; timer.reset(); timer.start(); render(); SFX.click(); }
  function end(){ timer.stop(); wrap.innerHTML = `<p><strong>Done!</strong> Score: ${score}/${questions.length} — Time: ${Timer.format(timer.elapsedMs())}</p><button class="btn" id="quizAgain">Play again</button>`; $('#quizAgain').addEventListener('click', start); SFX.success(); }
  function render(){ if (!questions.length){ wrap.innerHTML = '<p>No items in this subcategory.</p>'; return; } if (idx>=questions.length){ end(); return; } const q = questions[idx]; wrap.innerHTML = `<div class="quiz"><div class="small">Q${idx+1} of ${questions.length}</div><div class="question">${q.q}</div><div class="choices">${q.choices.map((c,i)=>`<button class="choice" data-i="${i}">${c}</button>`).join('')}</div></div>`; $$('.choice', wrap).forEach(btn=> btn.addEventListener('click', e=>{ const i=+e.currentTarget.dataset.i; const ok=i===q.a; e.currentTarget.classList.add(ok?'correct':'wrong'); $$('.choice', wrap).forEach(b=> b.disabled=true); if (ok){ score++; hudScore.textContent=String(score); SFX.correct(); } else SFX.wrong(); setTimeout(()=>{ idx++; render(); }, 600); })); }
  $('#quizStart').addEventListener('click', start);
})();
