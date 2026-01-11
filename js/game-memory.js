
(async function(){
  const { Timer, SFX } = window.AppUtil;
  const DATA = await (await fetch('data/memory.json')).json();
  const $ = s=>document.querySelector(s); const $$ = s=>Array.from(document.querySelectorAll(s));
  const selCat = $('#memCat'), selSub = $('#memSub'); const grid = $('#memGrid'); const hudTime = $('#memTime'), hudScore=$('#memScore'), hudMoves=$('#memMoves'); const timer = new Timer(hudTime);
  function fill(sel, items){ sel.innerHTML=''; items.forEach(v=> sel.append(new Option(v,v))); }
  fill(selCat, Object.keys(DATA)); function updateSub(){ fill(selSub, Object.keys(DATA[selCat.value]||{})); } selCat.addEventListener('change', updateSub); updateSub();
  let first=null, lock=false, matches=0, moves=0, totalPairs=0; function start(){ const pairs = ((DATA[selCat.value]||{})[selSub.value]||[]); totalPairs=pairs.length; const tiles = pairs.flatMap(p=>[{key:p.a, val:p.a},{key:p.a, val:p.b}]).sort(()=>Math.random()-0.5); grid.innerHTML = tiles.map((t,i)=>`<div class="card-tile" data-key="${t.key}" data-i="${i}">${t.val}</div>`).join(''); first=null; lock=false; matches=0; moves=0; hudScore.textContent='0'; hudMoves.textContent='0'; timer.reset(); timer.start(); SFX.click(); $$('.card-tile').forEach(tile=> tile.addEventListener('click', ()=>{ if (lock || tile.classList.contains('matched') || tile.classList.contains('revealed')) return; tile.classList.add('revealed'); if (!first){ first=tile; return; } moves++; hudMoves.textContent=String(moves); if (first.dataset.key===tile.dataset.key && first!==tile){ first.classList.add('matched'); tile.classList.add('matched'); matches++; hudScore.textContent=String(matches); SFX.match(); } else SFX.wrong(); lock=true; setTimeout(()=>{ $$('.card-tile').forEach(t=>{ if (!t.classList.contains('matched')) t.classList.remove('revealed'); }); lock=false; first=null; if (matches===totalPairs){ timer.stop(); SFX.success(); } }, 650); })); }
  $('#memStart').addEventListener('click', start);
})();
