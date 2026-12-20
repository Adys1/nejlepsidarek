(function () {
  'use strict';
  var root = document.getElementById('slevomat-widget-e7zivq');
  if (!root) return;
  var endpoint = 'https://affiliate-widget.app.slevomat.group/api/deals';
  var affiliate = 'utm_source=affiliate&utm_medium=cpc&utm_campaign=dis_akv_gen_cze_all_buy_u28by8ju_https%3A%2F%2Fnejlepsidarek.darkomat.workers.dev%2F&utm_content=widget&utm_term=u28by8ju';
  var deals = [], index = 0, count = 4;
  root.innerHTML = '<section class="sm-widget"><div class="sm-heading"><div><span class="sm-kicker">TIPY NA ZÁŽITKY A DÁRKY</span><h2>Nejlepší nabídky na Slevomatu</h2><p>Vybrané zážitky, pobyty a další inspirace na dárek.</p></div><div class="sm-arrows"><button type="button" class="sm-prev" aria-label="Předchozí nabídky">‹</button><button type="button" class="sm-next" aria-label="Další nabídky">›</button></div></div><div class="sm-track" aria-live="polite">Načítám aktuální nabídky…</div></section>';
  var track = root.querySelector('.sm-track');
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];}); }
  function price(v) { return Number(v || 0).toLocaleString('cs-CZ'); }
  function link(d) { return d.url + (d.url.indexOf('?') < 0 ? '?' : '&') + affiliate; }
  function render() {
    track.innerHTML = '';
    var shown = deals.slice(index, index + count);
    shown.forEach(function(d) {
      var discount = d.originalPrice > d.finalPrice ? Math.round((1 - d.finalPrice / d.originalPrice) * 100) : 0;
      var card = document.createElement('a');
      card.className = 'sm-card'; card.href = link(d); card.target = '_blank'; card.rel = 'sponsored nofollow noopener';
      card.innerHTML = '<div class="sm-photo">' + (d.image && /^https:\/\//.test(d.image) ? '<img loading="lazy" src="' + esc(d.image) + '" alt="">' : '<span>🎁</span>') + (discount ? '<b>−' + discount + ' %</b>' : '') + '</div><div class="sm-info"><strong>' + esc(d.title) + '</strong><div class="sm-price">' + (discount ? '<del>' + price(d.originalPrice) + ' ' + esc(d.currency) + '</del>' : '') + '<span>' + price(d.finalPrice) + ' ' + esc(d.currency) + '</span></div></div>';
      track.appendChild(card);
    });
    if (index + count >= deals.length) {
      var more = document.createElement('a'); more.className = 'sm-more'; more.href = 'https://www.slevomat.cz/?' + affiliate; more.target = '_blank'; more.rel = 'sponsored nofollow noopener'; more.textContent = 'Zobrazit další nabídky na Slevomatu →'; track.appendChild(more);
    }
    root.querySelector('.sm-prev').disabled = index === 0;
    root.querySelector('.sm-next').disabled = index + count >= deals.length;
  }
  root.querySelector('.sm-prev').addEventListener('click', function(){ index = Math.max(0, index-count); render(); });
  root.querySelector('.sm-next').addEventListener('click', function(){ index = Math.min(Math.max(0,deals.length-count),index+count); render(); });
  fetch(endpoint + '?limit=18', {mode:'cors', credentials:'omit'}).then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.json();}).then(function(data){
    deals = (data.deals || []).filter(function(d){return d && typeof d.url === 'string' && d.url.indexOf('https://www.slevomat.cz/') === 0;});
    if (!deals.length) { track.textContent = 'Aktuální nabídky se nepodařilo načíst. '; var a=document.createElement('a');a.href='https://www.slevomat.cz/?'+affiliate;a.target='_blank';a.rel='sponsored nofollow noopener';a.textContent='Prohlédnout Slevomat';track.appendChild(a);return; }
    render();
  }).catch(function(){track.textContent='Nabídky se teď nepodařilo načíst. Zkus to prosím později.';});
})();