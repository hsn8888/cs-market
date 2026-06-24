const $ = sel => document.querySelector(sel);
const status = $('#status');
const quoteEl = $('#quote');
const qSymbol = $('#q-symbol');
const qPrice = $('#q-price');
const qChange = $('#q-change');
const qTime = $('#q-time');
const input = $('#symbol');
const btn = $('#fetchBtn');

function formatNumber(n){return n==null?'-':n.toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})}

async function fetchQuote(sym){
  const s = (sym||'').trim().toUpperCase();
  if(!s){ status.textContent='Please enter a symbol'; quoteEl.classList.add('hidden'); return; }
  status.textContent = 'Fetching...'; quoteEl.classList.add('hidden');
  try{
    const url = `https://financialmodelingprep.com/api/v3/quote/${encodeURIComponent(s)}?apikey=demo`;
    const res = await fetch(url);
    if(!res.ok) throw new Error(res.statusText);
    const data = await res.json();
    if(!data || data.length===0){ status.textContent='No data for symbol'; return; }
    const q = data[0];
    qSymbol.textContent = q.symbol || s;
    qPrice.textContent = '$' + formatNumber(q.price);
    const change = q.change;
    qChange.textContent = (change>=0?'+':'') + formatNumber(change) + ' (' + (q.changesPercentage||'') + ')';
    qChange.className = change>=0? 'positive' : 'negative';
    qTime.textContent = q.timestamp? new Date(q.timestamp*1000).toLocaleString() : '-';
    status.textContent = '';
    quoteEl.classList.remove('hidden');
  }catch(err){
    status.textContent = 'Error fetching quote';
    console.error(err);
  }
}

btn.addEventListener('click', ()=>fetchQuote(input.value));
input.addEventListener('keydown', e=>{ if(e.key==='Enter') fetchQuote(input.value); });
window.addEventListener('load', ()=>fetchQuote(input.value));
