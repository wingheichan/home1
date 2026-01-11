
(async function(){
  const { Timer, SFX } = window.AppUtil;
  const DATA = await (await fetch('data/cloze.json')).json();
  const $ = s=>document.querySelector(s);
  const selCat = $('#clozeCat'), selSub = $('#clozeSub'); const wrap = $('#clozeWrap'); const hudTime = $('#clozeTime'), hudScore=$('#clozeScore'); const timer = new Timer(hudTime);
  function fill(sel, items){ sel.innerHTML=''; items.forEach(v=> sel.append(new Option(v,v))); }
  fill(selCat, Object.keys(DATA)); function updateSub(){ fill(selSub, Object.keys(DATA[selCat.value]||{})); } selCat.addEventListener('change', updateSub); updateSub();
  let items=[], idx=0, right=0; function start(){ items = [ ...(((DATA[selCat.value]||{})[selSub.value])||[]) ].sort(()=>Math.random()-0.5); idx=0; right=0; hudScore.textContent='0'; timer.reset(); timer.start(); render(); SFX.click(); }
  function render(){ if (!items.length){ wrap.innerHTML = '<p>No items in this subcategory.</p>'; return; } if (idx>=items.length){ timer.stop(); wrap.innerHTML = `<p><strong>Finished!</strong> Correct: ${right}/${items.length} — Time: ${Timer.format(timer.elapsedMs())}</p><button class="btn" id="clozeAgain">Play again</button>`; $('#clozeAgain').addEventListener('click', start); SFX.success(); return; } const it = items[idx]; wrap.innerHTML = `<div class="cloze"><div class="small">Item ${idx+1} of ${items.length}</div><div class="prompt">${it.s}</div><div class="controls"><input id="clozeInput" type="text" placeholder="Your answer" /><button id="clozeCheck" class="btn btn-primary">Check</button></div><div id="clozeFeedback" class="small"></div></div>`; $('#clozeCheck').addEventListener('click', ()=>{ const guess = ($('#clozeInput').value||'').trim(); const ok = guess.localeCompare(it.a, undefined, { sensitivity:'accent' })===0; $('#clozeFeedback').textContent = ok? '✅ Correct!' : `❌ ${it.a}`; if (ok){ right++; hudScore.textContent=String(right); SFX.correct(); } else SFX.wrong(); setTimeout(()=>{ idx++; render(); }, 650); }); }
  $('#clozeStart').addEventListener('click', start);
})();
