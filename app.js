/* Starve the Chain — opt-out walkthrough, junk mail, state rights, TCPA evidence.
 * FREE forever. All data stays in localStorage on this device.
 * No server, no account, no analytics. Information/templates only — not legal advice. */
'use strict';
var KEY = 'starve-the-chain-v2';
var OLD_KEY = 'starve-the-chain-v1';
var BUREAUS = [
  {id:'equifax', name:'Equifax', url:'https://www.equifax.com/personal/credit-report-services/credit-freeze/'},
  {id:'experian', name:'Experian', url:'https://www.experian.com/freeze/center.html'},
  {id:'transunion', name:'TransUnion', url:'https://www.transunion.com/credit-freeze'},
  {id:'innovis', name:'Innovis', url:'https://www.innovis.com/personal/securityFreeze'},
  {id:'chexsystems', name:'ChexSystems (bank accounts)', url:'https://www.chexsystems.com/security-freeze/place-freeze'}
];
var TOUR = [
  {title:'The problem', text:'Your name, address, and phone number sit on marketing lists that get bought and sold. That is why sales callers know your name and that you own your home.'},
  {title:'Step 1 — Cut the lists', text:'The Walkthrough tab goes list by list: Do Not Call Registry, data brokers, mail lists. Every step explains itself — tap "What is this?" anywhere you are unsure.'},
  {title:'Step 2 — Junk mail', text:'The Junk Mail tab stops catalogs and coupon packs, and tracks your mailbox shrinking week by week.'},
  {title:'Step 3 — Log every call', text:'Companies that keep calling after you opt out may owe you $500–$1,500 per call under federal law (TCPA). The Call Log builds that evidence automatically.'},
  {title:'Your data never leaves', text:'No account, no server, no tracking. Everything is stored on this device only. Free forever — that is the whole business model: there is none.'}
];
var I18N = {
  en:{tag:'Get off the lists. Log the calls. Keep the evidence.',free:'Free forever — no paid tiers, no upsells. No account. No server. No analytics. Everything stays on this device.',start:'Start',walk:'Walkthrough',junk:'Junk Mail',calls:'Call Log',tools:'Tools',evidence:'Evidence',help:'Help',welcome:"Welcome — here's the whole idea"},
  es:{tag:'Sal de las listas. Registra las llamadas. Guarda la evidencia.',free:'Gratis para siempre — sin niveles de pago. Sin cuenta. Sin servidor. Sin rastreo. Todo queda en este dispositivo.',start:'Inicio',walk:'Guía paso a paso',junk:'Correo basura',calls:'Registro de llamadas',tools:'Herramientas',evidence:'Evidencia',help:'Ayuda',welcome:'Bienvenido — esta es la idea completa'}
};

function blankProfile(name){
  return { id:'p' + Date.now().toString(36) + Math.floor(Math.random()*1e4),
    name:name || 'Me', stateCode:'', done:{}, registryDate:'', calls:[], mailWeeks:[],
    profile:{name:'',phone:''}, freezes:{}, settlements:[], proof:{}, attachments:[],
    guideChecks:{} };
}
function blankState(){ var p = blankProfile('Me');
  return { profiles:[p], activeId:p.id, lang:'en', tourSeen:false }; }
function migrate(old){
  /* v1 single-user -> v2 household profiles, losslessly */
  var s = blankState(); var p = s.profiles[0];
  if (old && typeof old === 'object'){
    p.done = old.done || {}; p.registryDate = old.registryDate || '';
    p.calls = old.calls || []; p.mailWeeks = old.mailWeeks || [];
    p.profile = old.profile || {name:'',phone:''};
    if (p.profile.name) p.name = p.profile.name;
  }
  return s;
}
function normalize(s){
  if (!s || !Array.isArray(s.profiles) || !s.profiles.length) return migrate(s);
  s.profiles.forEach(function(p){ var b = blankProfile(p.name);
    for (var k in b) if (p[k] === undefined) p[k] = b[k]; });
  if (!s.profiles.some(function(p){ return p.id === s.activeId; })) s.activeId = s.profiles[0].id;
  if (s.lang === undefined) s.lang = 'en';
  return s;
}
function loadState(store){
  try { var raw = store.getItem(KEY);
    if (raw) return normalize(JSON.parse(raw));
    var old = store.getItem(OLD_KEY);
    if (old) return migrate(JSON.parse(old));
    return blankState();
  } catch(e){ return blankState(); }
}
function saveState(store, s){ store.setItem(KEY, JSON.stringify(s)); }
function activeProfile(s){ return s.profiles.filter(function(p){ return p.id === s.activeId; })[0] || s.profiles[0]; }

/* --- TCPA analysis (pure, testable). Rules of thumb, NOT legal advice. --- */
function analyzeCalls(calls, registryDate){
  var reg = registryDate ? new Date(registryDate + 'T00:00:00') : null;
  var byCompany = {};
  calls.forEach(function(c){
    var key = (c.company || 'Unknown').trim().toLowerCase() || 'unknown';
    (byCompany[key] = byCompany[key] || []).push(c);
  });
  var flags = [], estLow = 0, estHigh = 0, violations = 0;
  Object.keys(byCompany).forEach(function(key){
    var list = byCompany[key].slice().sort(function(a,b){ return a.when < b.when ? -1 : 1; });
    var name = list[0].company || 'Unknown';
    list.forEach(function(c, i){
      var when = new Date(c.when);
      if (c.robocall) {
        violations++; estLow += 500; estHigh += 1500;
        flags.push({company:name, when:c.when, type:'robocall',
          text:'Robocall/prerecorded — potential 227(b) violation, single call can suffice.'});
      } else if (reg && (when - reg) >= 31*864e5) {
        var prior = list.slice(0, i).filter(function(p){
          return (when - new Date(p.when)) <= 365*864e5; }).length;
        if (prior >= 1) {
          violations++; estLow += 500; estHigh += 500;
          flags.push({company:name, when:c.when, type:'registry-repeat',
            text:'Repeat live telemarketing call to a number registered 31+ days — potential 227(c) violation.'});
        }
      }
      if (c.dncRequested) flags.push({company:name, when:c.when, type:'dnc-request',
        text:'You asked this company to stop. Any later call from them strengthens a claim.'});
      var askedStop = list.slice(0, i).some(function(p){ return p.dncRequested; });
      if (askedStop && !c.robocall) {
        violations++; estLow += 500; estHigh += 500;
        flags.push({company:name, when:c.when, type:'internal-dnc',
          text:'Call after you told this company to stop — potential internal do-not-call violation (47 CFR 64.1200(d)), even apart from the national registry.'});
      }
    });
  });
  flags.sort(function(a,b){ return a.when < b.when ? -1 : 1; });
  return { flags:flags, violations:violations, estLow:estLow, estHigh:estHigh,
           companies:Object.keys(byCompany).length };
}
function mailStats(entries){
  var list = (entries || []).slice().sort(function(a,b){ return a.week < b.week ? -1 : 1; });
  if (!list.length) return { weeks:0, baseline:null, latest:null, changePct:null, addressedChangePct:null };
  var base = list[0], last = list[list.length - 1];
  function pct(a, b){ return (a == null || b == null || a === 0) ? null : Math.round((b - a) / a * 100); }
  return { weeks:list.length, baseline:base, latest:last,
           changePct: list.length > 1 ? pct(base.pieces, last.pieces) : null,
           addressedChangePct: list.length > 1 ? pct(base.addressed, last.addressed) : null };
}
function junkSteps(steps){
  return steps.filter(function(s){ return s.junk; })
              .sort(function(a,b){ return (a.junkOrder||50) - (b.junkOrder||50); });
}
function renewalDate(step, doneDate){
  if (!doneDate) return null;
  var d = new Date(doneDate + 'T00:00:00');
  if (step.broker) { d.setMonth(d.getMonth() + 3); return d; }
  if (step.id === 'prescreen') { d.setFullYear(d.getFullYear() + 5); return d; }
  if (step.id === 'dmachoice' || step.id === 'anaemail') { d.setFullYear(d.getFullYear() + 10); return d; }
  if (step.id === 'valpak') { d.setFullYear(d.getFullYear() + 3); return d; }
  return null;
}
function fmtDate(d){ return d ? d.toISOString().slice(0,10) : ''; }
function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){
  return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }

/* Rechecks/renewals due within N days (or overdue) */
function dueItems(steps, done, today, withinDays){
  var now = today ? new Date(today + 'T00:00:00') : new Date();
  var out = [];
  steps.forEach(function(s){
    var r = renewalDate(s, done[s.id]);
    if (r && (r - now) <= (withinDays == null ? 30 : withinDays) * 864e5)
      out.push({step:s, due:fmtDate(r), overdue:r < now});
  });
  return out.sort(function(a,b){ return a.due < b.due ? -1 : 1; });
}
/* State advice (pure) */
function stateAdvice(st){
  if (!st) return {level:'unknown', headline:'Pick your state above.', points:[]};
  if (st.code === 'CA') return {level:'best',
    headline:'California: you have the strongest tool in the country — DROP.',
    points:['Do DROP first (Walkthrough, Tier 5): one free request, 590+ brokers must delete your data and keep deleting it.',
      'California law (CCPA/CPRA) also lets you tell any business "do not sell or share my info" and demand deletion.',
      'Turn on Global Privacy Control in your browser — California sites must obey it.',
      'Recording calls: California is all-party consent — everyone must agree before you record.']};
  if (st.privacy === 'inforce') return {level:'strong',
    headline:st.name + ' has a privacy law (' + st.law + '). You have legal rights here.',
    points:['You can tell businesses: stop selling my data, and delete my data. Use the state-privacy letter in Tools → Form letters.',
      st.gpc === true ? 'Turn on Global Privacy Control — businesses in ' + st.name + ' must obey that browser signal.'
        : st.gpc === 'conditional' ? 'Global Privacy Control may be honored in ' + st.name + ' under conditions — turn it on anyway, it costs nothing.'
        : st.name + ' does not require businesses to obey Global Privacy Control yet — turn it on anyway for other states\' sites.',
      'No DROP-style one-click system outside California, so the broker check-offs in Tier 2 still matter.',
      'If a business ignores you, complain to your state Attorney General — enforcement is their job, and complaints drive it.']};
  if (st.privacy === 'soon') return {level:'soon',
    headline:st.name + '\'s privacy law is coming (' + st.law + ').',
    points:['Until it takes effect, use the federal tools: Do Not Call Registry, broker opt-outs, OptOutPrescreen, credit freezes.',
      'Turn on Global Privacy Control now so you are covered the day the law switches on.',
      'Check back when the law is live — your rights get stronger.']};
  return {level:'none',
    headline:st.name + ' has no comprehensive privacy law' + (st.code === 'AZ' ? ' — honest answer: your path is the federal tools plus broker opt-outs.' : '.'),
    points:['Federal tools still work everywhere: Do Not Call Registry, OptOutPrescreen, credit freezes, FTC/FCC complaints.',
      'Broker opt-outs (Tier 2) are voluntary in ' + st.name + ' but the big brokers honor them nationally.',
      'Turn on Global Privacy Control — many national sites honor it for everyone.',
      'Property and voter records stay public in most states; the strategy is starving the resale chain downstream.']};
}
function recordingAdvice(st){
  if (!st) return 'Pick your state on the Start tab and this card will tell you if you may record sales calls.';
  if (st.recording === 'all') return st.name + ' is an all-party consent state: everyone on the call must agree before you record. Say "I\'m recording this call" first — if they keep talking, that is usually consent. When in doubt, take notes instead. Not legal advice.';
  if (st.recording === 'mixed') return st.name + ' recording rules are mixed or disputed (' + (st.recNote || 'depends on the kind of call') + '). Safest: announce "I\'m recording this call" and note their response, or just take notes. Not legal advice.';
  return st.name + ' is a one-party consent state: if you are on the call, you may record it without telling the other side' + (st.code === 'AZ' ? ' (A.R.S. § 13-3005)' : '') + '. Careful with out-of-state callers — if they are in an all-party state, the stricter rule may apply. Announcing is always safe. Not legal advice.';
}
/* CSV import (pure) */
function parseCSV(text){
  var rows = [], row = [], field = '', inQ = false;
  text = String(text || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  for (var i = 0; i < text.length; i++){
    var ch = text[i];
    if (inQ){ if (ch === '"'){ if (text[i+1] === '"'){ field += '"'; i++; } else inQ = false; }
      else field += ch; }
    else if (ch === '"') inQ = true;
    else if (ch === ','){ row.push(field); field = ''; }
    else if (ch === '\n'){ row.push(field); field = ''; rows.push(row); row = []; }
    else field += ch;
  }
  if (field !== '' || row.length){ row.push(field); rows.push(row); }
  return rows.filter(function(r){ return r.some(function(c){ return c.trim() !== ''; }); });
}
function csvToCalls(text){
  var rows = parseCSV(text); if (!rows.length) return {calls:[], skipped:0};
  var cols = ['when','number','company','pitch','robocall','notes'];
  var first = rows[0].map(function(c){ return c.trim().toLowerCase(); });
  if (first.filter(function(c){ return cols.indexOf(c) >= 0; }).length >= 3){
    cols = first.map(function(c){ return cols.indexOf(c) >= 0 ? c : null; });
    rows = rows.slice(1);
  }
  var calls = [], skipped = 0;
  rows.forEach(function(r){
    var o = {}; cols.forEach(function(c, i){ if (c) o[c] = (r[i] || '').trim(); });
    var when = (o.when || '').replace(' ', 'T');
    if (!when || isNaN(new Date(when))) { skipped++; return; }
    if (when.length === 10) when += 'T12:00';
    calls.push({ when:when.slice(0,16), number:o.number || '', company:o.company || '',
      pitch:o.pitch || '', robocall:/^(yes|true|1|y)$/i.test(o.robocall || ''),
      dncRequested:false, confirmed:false, notes:o.notes || '' });
  });
  return {calls:calls, skipped:skipped};
}
function settlementStats(list){
  var paid = 0, offered = 0, open = 0;
  (list || []).forEach(function(s){
    var amt = +s.amount || 0;
    if (s.stage === 'Paid') paid += amt;
    else if (s.stage === 'Offer received' || s.stage === 'Agreement signed') offered += amt;
    if (s.stage !== 'Paid' && s.stage !== 'Dropped') open++;
  });
  return { total:(list || []).length, paid:paid, offered:offered, open:open,
           taxFlag: paid > 600 || offered > 600 };
}
function freezeSummary(freezes){
  var done = BUREAUS.filter(function(b){ return freezes && freezes[b.id] && freezes[b.id].status === 'frozen'; }).length;
  return { done:done, total:BUREAUS.length, complete:done === BUREAUS.length };
}
function demandLetter(profile, company, calls, analysis){
  var mine = calls.filter(function(c){
    return (c.company||'').trim().toLowerCase() === company.trim().toLowerCase(); });
  var lines = mine.map(function(c){
    return '  - ' + c.when.replace('T',' ') + ' from ' + (c.number || 'unknown number') +
      (c.robocall ? ' (prerecorded/robocall)' : '') + (c.pitch ? ' — ' + c.pitch : '');
  }).join('\n');
  return [
    '[TEMPLATE — not legal advice. Fill in, review, send certified mail, keep the receipt.]','',
    (profile.name || '[Your name]'), '[Your mailing address]', fmtDate(new Date()), '',
    company, '[Company mailing address]', '',
    'Re: Demand to cease telemarketing calls to ' + (profile.phone || '[your number]') +
      ' and notice of TCPA violations', '',
    'To whom it may concern:', '',
    'My number above is registered on the National Do Not Call Registry. ' +
    'I have received the following unsolicited calls from your company:', '',
    lines || '  - [list calls]', '',
    'These calls may violate the Telephone Consumer Protection Act, 47 U.S.C. § 227, ' +
    'which provides statutory damages of $500 per violation, up to $1,500 for willful violations.', '',
    'I demand that you (1) immediately place my number on your internal do-not-call list, ' +
    '(2) cease all telemarketing calls and texts to me, and (3) contact me in writing within ' +
    '30 days to resolve the violations listed above.', '',
    'Sincerely,', (profile.name || '[Your name]')
  ].join('\n');
}
/* Clickable info panel content for any step (pure) */
function infoFor(step, infoMap){
  var x = (infoMap || {})[step.id] || {};
  var gotchas = x.gotchas || (step.broker
    ? ['Check for your listing first — no listing, skip it. Submitting anyway hands them fresh data.',
       'Brokers re-scrape public records, so listings can reappear. Recheck quarterly; attach a screenshot as proof.']
    : step.junk
    ? ['Mail is printed weeks ahead — allow 6–12 weeks before judging.','Use a throwaway email where a form demands one.']
    : ['Only use the official site linked here — lookalikes harvest data.','Never upload ID scans; no legitimate route here requires government ID.']);
  return {
    what: x.what || step.why,
    why: step.why,
    how: step.steps,
    next: x.next || (step.renew || 'Once checked off, the app remembers the date. If it needs renewing or rechecking, it will remind you on the Start tab.'),
    gotchas: gotchas,
    asks: step.asks, time: step.time, cost: step.cost
  };
}
if (typeof module !== 'undefined') {
  module.exports = { analyzeCalls:analyzeCalls, renewalDate:renewalDate, mailStats:mailStats,
    junkSteps:junkSteps, demandLetter:demandLetter, loadState:loadState, blankState:blankState,
    blankProfile:blankProfile, migrate:migrate, normalize:normalize, activeProfile:activeProfile,
    dueItems:dueItems, stateAdvice:stateAdvice, recordingAdvice:recordingAdvice,
    parseCSV:parseCSV, csvToCalls:csvToCalls, settlementStats:settlementStats,
    freezeSummary:freezeSummary, infoFor:infoFor, BUREAUS:BUREAUS, TOUR:TOUR, I18N:I18N,
    KEY:KEY, OLD_KEY:OLD_KEY };
}

/* --- Browser UI --- */
if (typeof document !== 'undefined') {
  var state = loadState(localStorage);
  var $ = function(id){ return document.getElementById(id); };
  var P = function(){ return activeProfile(state); };
  function persist(){
    try { saveState(localStorage, state); }
    catch(e){ alert('Device storage is full — delete some evidence photos or download a backup, then try again.'); }
  }
  var STATES = (typeof STC_STATES !== 'undefined') ? STC_STATES : [];
  var GUIDES = (typeof STC_GUIDES !== 'undefined') ? STC_GUIDES : [];
  var LETTERS = (typeof STC_LETTERS !== 'undefined') ? STC_LETTERS : [];
  var GLOSSARY = (typeof STC_GLOSSARY !== 'undefined') ? STC_GLOSSARY : [];
  var FAQ = (typeof STC_FAQ !== 'undefined') ? STC_FAQ : [];
  var STEP_INFO = (typeof STC_STEP_INFO !== 'undefined') ? STC_STEP_INFO : {};

  /* Evidence photos live in IndexedDB (localStorage caps ~5MB); metadata stays
   * in state. Falls back to inline data if IndexedDB is unavailable. */
  var attCache = {};
  function idbOpen(cb){
    if (!window.indexedDB) return cb(null);
    var req = indexedDB.open('starve-the-chain', 1);
    req.onupgradeneeded = function(){ req.result.createObjectStore('attachments'); };
    req.onsuccess = function(){ cb(req.result); };
    req.onerror = function(){ cb(null); };
  }
  function attData(a){ return attCache[a.id] || a.data || ''; }
  function attSave(a){
    if (a.data) attCache[a.id] = a.data;
    idbOpen(function(db){
      if (!db) return;
      try { var tx = db.transaction('attachments','readwrite');
        tx.objectStore('attachments').put(attCache[a.id], a.id);
        tx.oncomplete = function(){ delete a.data; saveState(localStorage, state); };
      } catch(e){}
    });
  }
  function attLoadAll(done){
    idbOpen(function(db){
      if (!db) return done();
      try {
        var store = db.transaction('attachments','readonly').objectStore('attachments');
        var keys = store.getAllKeys(), vals = store.getAll();
        vals.onsuccess = function(){
          (keys.result || []).forEach(function(k, i){ attCache[k] = vals.result[i]; });
          /* migrate any inline photos out of localStorage */
          state.profiles.forEach(function(pr){ pr.attachments.forEach(function(a){ if (a.data) attSave(a); }); });
          done();
        };
        vals.onerror = function(){ done(); };
      } catch(e){ done(); }
    });
  }
  function myState(){ return STATES.filter(function(s){ return s.code === P().stateCode; })[0] || null; }

  function showTab(name){
    ['start','walk','junk','log','tools','evidence','help'].forEach(function(t){
      $('tab-' + t).style.display = t === name ? '' : 'none';
      $('btn-' + t).classList.toggle('active', t === name);
      $('btn-' + t).setAttribute('aria-pressed', t === name ? 'true' : 'false');
    });
    if (name === 'evidence') renderEvidence();
    if (name === 'log') renderLog();
    if (name === 'junk') renderJunk();
    if (name === 'tools') renderTools();
    if (name === 'start') renderStart();
    window.scrollTo(0, 0);
  }
  function applyLang(){
    var d = I18N[state.lang] || I18N.en;
    Array.prototype.forEach.call(document.querySelectorAll('[data-i18n]'), function(el){
      if (d[el.dataset.i18n]) el.textContent = d[el.dataset.i18n];
    });
    $('lang-toggle').textContent = state.lang === 'es' ? 'English' : 'Español';
    document.documentElement.lang = state.lang;
  }
  function infoPanel(s){
    var i = infoFor(s, STEP_INFO);
    return '<details class="info"><summary>ⓘ What is this? Full walkthrough</summary>' +
      '<p><strong>What it is:</strong> ' + esc(i.what) + '</p>' +
      '<p><strong>Why it matters:</strong> ' + esc(i.why) + '</p>' +
      '<p><strong>Exactly how:</strong></p><ol>' +
      i.how.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' +
      '<p><strong>What happens next:</strong> ' + esc(i.next) + '</p>' +
      '<p><strong>Gotchas:</strong></p><ul>' +
      i.gotchas.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
      '<p class="meta">Time: ' + esc(i.time) + ' · Cost: ' + esc(i.cost) + ' · They ask for: ' + esc(i.asks) + '</p></details>';
  }
  function proofBlock(s){
    if (!s.broker) return '';
    var atts = P().attachments.filter(function(a){ return a.kind === 'proof' && a.refId === s.id; });
    var proof = P().proof[s.id];
    return '<div class="proof"><p class="meta">Proof log: ' +
      (proof ? 'checked ' + esc(proof.date) + ' — ' + esc(proof.result) : 'not checked yet') + '</p>' +
      atts.map(function(a){ return '<img class="thumb" alt="Proof screenshot for ' + esc(s.title) + '" src="' + attData(a) + '">'; }).join('') +
      '<label class="small-label">Attach screenshot <input type="file" accept="image/*" data-proof="' + s.id + '"></label> ' +
      '<button class="small" data-proofgone="' + s.id + '">Mark checked — still gone</button> ' +
      '<button class="small" data-proofback="' + s.id + '">Mark checked — it came back</button></div>';
  }
  function stepCard(s){
    var done = P().done[s.id];
    var renew = renewalDate(s, done);
    return '<article class="card' + (done ? ' done' : '') + '">' +
      '<label class="check"><input type="checkbox" data-step="' + s.id + '"' + (done ? ' checked' : '') +
      '> <span class="title">' + esc(s.title) + '</span></label>' +
      '<p class="meta">' + esc(s.time) + ' · ' + esc(s.cost) + ' · Asks: ' + esc(s.asks) + '</p>' +
      '<p>' + esc(s.why) + '</p>' + infoPanel(s) +
      (s.url ? '<a class="go" target="_blank" rel="noopener" href="' + s.url + '">Open official site →</a>' : '') +
      (done ? '<p class="donedate">Done ' + esc(done) +
        (renew ? ' · ' + (s.broker ? 'recheck' : 'renew') + ' by ' + fmtDate(renew) : '') + '</p>' : '') +
      proofBlock(s) + '</article>';
  }
  function bindStepChecks(scope){
    Array.prototype.forEach.call(scope.querySelectorAll('[data-step]'), function(cb){
      cb.addEventListener('change', function(){
        if (cb.checked) P().done[cb.dataset.step] = fmtDate(new Date());
        else delete P().done[cb.dataset.step];
        persist(); renderWalk(); renderJunk(); renderStart();
      });
    });
    Array.prototype.forEach.call(scope.querySelectorAll('[data-proof]'), function(inp){
      inp.addEventListener('change', function(){
        if (inp.files && inp.files[0]) attachPhoto(inp.files[0], 'proof', inp.dataset.proof, function(){ renderWalk(); });
      });
    });
    [['data-proofgone','still gone'],['data-proofback','came back — resubmit opt-out']].forEach(function(pair){
      Array.prototype.forEach.call(scope.querySelectorAll('[' + pair[0] + ']'), function(b){
        b.addEventListener('click', function(){
          P().proof[b.getAttribute(pair[0])] = {date:fmtDate(new Date()), result:pair[1]};
          persist(); renderWalk();
        });
      });
    });
  }
  function attachPhoto(file, kind, refId, doneCb){
    var img = new Image(); var url = URL.createObjectURL(file);
    img.onload = function(){
      var scale = Math.min(1, 1200 / Math.max(img.width, img.height));
      var c = document.createElement('canvas');
      c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      var data = c.toDataURL('image/jpeg', 0.8);
      URL.revokeObjectURL(url);
      if (data.length > 600000){ alert('That photo is too large even shrunk — try a screenshot instead.'); return; }
      var att = {id:'a' + Date.now().toString(36), kind:kind, refId:refId,
        name:file.name, date:fmtDate(new Date()), data:data};
      P().attachments.push(att); persist(); attSave(att); if (doneCb) doneCb();
    };
    img.onerror = function(){ alert('Could not read that image file.'); };
    img.src = url;
  }
  function renderProfiles(){
    $('profile-bar').innerHTML = state.profiles.map(function(p){
      return '<button class="small' + (p.id === state.activeId ? ' on' : '') + '" data-profile="' + p.id + '">' +
        esc(p.name) + '</button>';
    }).join(' ');
    Array.prototype.forEach.call($('profile-bar').querySelectorAll('[data-profile]'), function(b){
      b.addEventListener('click', function(){ state.activeId = b.dataset.profile; persist(); renderAll(); });
    });
    $('profile-list').innerHTML = state.profiles.map(function(p){
      var doneCount = Object.keys(p.done).length;
      return '<p><strong>' + esc(p.name) + '</strong> <span class="meta">' + doneCount + ' steps done · ' +
        p.calls.length + ' calls logged' + (p.stateCode ? ' · ' + esc(p.stateCode) : '') + '</span> ' +
        (state.profiles.length > 1 ? '<button class="small danger" data-delprofile="' + p.id + '">Remove</button>' : '') + '</p>';
    }).join('');
    Array.prototype.forEach.call($('profile-list').querySelectorAll('[data-delprofile]'), function(b){
      b.addEventListener('click', function(){
        if (!confirm('Remove this profile and all its data on this device?')) return;
        state.profiles = state.profiles.filter(function(p){ return p.id !== b.dataset.delprofile; });
        if (state.activeId === b.dataset.delprofile) state.activeId = state.profiles[0].id;
        persist(); renderAll();
      });
    });
  }
  function stateOptions(sel, current){
    sel.innerHTML = '<option value="">— pick a state —</option>' + STATES.map(function(s){
      return '<option value="' + s.code + '"' + (s.code === current ? ' selected' : '') + '>' +
        esc(s.name) + '</option>'; }).join('');
  }
  function renderStart(){
    renderProfiles();
    stateOptions($('state-select'), P().stateCode);
    var a = stateAdvice(myState());
    $('state-advice').innerHTML = '<p class="big">' + esc(a.headline) + '</p><ul>' +
      a.points.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
      (myState() ? '<p class="meta">Recording calls in ' + esc(myState().name) + ': ' +
        esc(myState().recording === 'all' ? 'all-party consent (everyone must agree)' :
            myState().recording === 'mixed' ? 'mixed/disputed — announce first' :
            'one-party consent (you may record calls you are on)') + '.</p>' : '');
    var due = dueItems(STC_STEPS, P().done, null, 30);
    $('due-box').innerHTML = due.length ? '<article class="card"><h2>⏰ Due soon</h2>' +
      due.map(function(d){ return '<p>' + (d.overdue ? '⚠️ Overdue: ' : '') + esc(d.step.title) +
        ' — ' + (d.step.broker ? 'recheck' : 'renew') + ' by ' + esc(d.due) + '</p>'; }).join('') + '</article>' : '';
  }
  var tourIdx = -1;
  function renderTour(){
    if (tourIdx < 0){ $('tour-box').innerHTML = ''; return; }
    var t = TOUR[tourIdx];
    $('tour-box').innerHTML = '<div class="tour" role="dialog" aria-label="Tour">' +
      '<p class="meta">Tour ' + (tourIdx + 1) + ' of ' + TOUR.length + '</p>' +
      '<h3>' + esc(t.title) + '</h3><p>' + esc(t.text) + '</p>' +
      '<button class="go" id="tour-next">' + (tourIdx === TOUR.length - 1 ? 'Done — let\'s go' : 'Next →') + '</button> ' +
      '<button class="small" id="tour-skip">Skip tour</button></div>';
    $('tour-next').addEventListener('click', function(){
      tourIdx++; if (tourIdx >= TOUR.length){ tourIdx = -1; state.tourSeen = true; persist(); }
      renderTour();
    });
    $('tour-skip').addEventListener('click', function(){ tourIdx = -1; state.tourSeen = true; persist(); renderTour(); });
  }
  function renderWalk(){
    var tiers = {1:'Tier 1 — Highest impact', 2:'Tier 2 — Brokers: check first, remove only if listed',
                 3:'Tier 3 — Mail + email lists', 4:'Tier 4 — Junk mail',
                 5:'Tier 5 — State rights, search & accounts'};
    var html = '', lastTier = 0, doneCount = 0;
    STC_STEPS.forEach(function(s){
      if (s.tier !== lastTier){ html += '<h2 class="tier">' + tiers[s.tier] + '</h2>'; lastTier = s.tier; }
      if (P().done[s.id]) doneCount++;
      html += stepCard(s);
    });
    $('walk-list').innerHTML = html;
    $('progress').textContent = doneCount + ' of ' + STC_STEPS.length + ' steps done (' + P().name + ')';
    bindStepChecks($('walk-list'));
  }
  function renderJunk(){
    var steps = junkSteps(STC_STEPS);
    var doneCount = steps.filter(function(s){ return P().done[s.id]; }).length;
    $('junk-progress').textContent = doneCount + ' of ' + steps.length +
      ' junk-mail routes done — free routes first, optional DMAchoice last.';
    $('junk-list').innerHTML = steps.map(stepCard).join('');
    bindStepChecks($('junk-list'));
    var ms = mailStats(P().mailWeeks);
    $('mail-summary').innerHTML = !ms.weeks
      ? 'No weeks logged yet. Count this week\'s junk before you start — that is your baseline.'
      : ms.weeks + ' week(s) logged · baseline ' + ms.baseline.pieces + ' pieces (' + esc(ms.baseline.week) + ')' +
        (ms.changePct != null
          ? ' · latest ' + ms.latest.pieces + ' pieces (' + esc(ms.latest.week) + ') · <strong>' +
            (ms.changePct <= 0 ? 'down ' + Math.abs(ms.changePct) + '%' : 'up ' + ms.changePct + '%') + '</strong>' +
            (ms.addressedChangePct != null ? ' · addressed junk ' +
              (ms.addressedChangePct <= 0 ? 'down ' + Math.abs(ms.addressedChangePct) + '%' : 'up ' + ms.addressedChangePct + '%') : '')
          : ' · log another week in a month or two to see the drop.');
    $('mail-list').innerHTML = P().mailWeeks.slice().reverse().map(function(w){
      var idx = P().mailWeeks.indexOf(w);
      return '<article class="card"><p class="title">' + w.pieces + ' junk pieces</p>' +
        '<p class="meta">Week of ' + esc(w.week) +
        (w.addressed != null ? ' · ' + w.addressed + ' addressed to you' : '') + '</p>' +
        '<button class="small" data-delmail="' + idx + '">Delete</button></article>';
    }).join('');
    Array.prototype.forEach.call(document.querySelectorAll('[data-delmail]'), function(b){
      b.addEventListener('click', function(){
        P().mailWeeks.splice(+b.dataset.delmail, 1); persist(); renderJunk();
      });
    });
  }
  function renderLog(){
    $('registry-date').value = P().registryDate || '';
    $('recording-advice').innerHTML = '<details class="info"><summary>ⓘ Can I record the call? (' +
      esc(myState() ? myState().name : 'pick your state') + ')</summary><p>' +
      esc(recordingAdvice(myState())) + '</p></details>';
    var a = analyzeCalls(P().calls, P().registryDate);
    $('log-summary').innerHTML = P().calls.length + ' calls logged · ' + a.companies +
      ' companies · <strong>' + a.violations + ' potential violations</strong>' +
      (a.violations ? ' · estimated statutory ceiling $' + a.estLow.toLocaleString() +
        '–$' + a.estHigh.toLocaleString() + ' <em>(estimate, not legal advice)</em>' : '');
    $('call-list').innerHTML = P().calls.slice().reverse().map(function(c){
      var idx = P().calls.indexOf(c);
      var atts = P().attachments.filter(function(x){ return x.kind === 'call' && x.refId === c.id; });
      return '<article class="card"><p class="title">' + esc(c.company || 'Unknown') +
        (c.robocall ? ' <span class="tag">robocall</span>' : '') + '</p>' +
        '<p class="meta">' + esc(c.when.replace('T',' ')) + ' · ' + esc(c.number || '') +
        (c.pitch ? ' · ' + esc(c.pitch) : '') + '</p>' +
        (c.notes ? '<p>' + esc(c.notes) + '</p>' : '') +
        atts.map(function(x){ return '<img class="thumb" alt="Call evidence photo" src="' + attData(x) + '">'; }).join('') +
        '<button class="small" data-del="' + idx + '">Delete</button></article>';
    }).join('') || '<p class="meta">No calls logged yet. Next sales call, log it here.</p>';
    Array.prototype.forEach.call(document.querySelectorAll('[data-del]'), function(b){
      b.addEventListener('click', function(){
        var c = P().calls[+b.dataset.del];
        P().attachments = P().attachments.filter(function(x){ return !(x.kind === 'call' && c && x.refId === c.id); });
        P().calls.splice(+b.dataset.del, 1); persist(); renderLog();
      });
    });
  }
  function renderTools(){
    $('freeze-list').innerHTML = BUREAUS.map(function(b){
      var f = P().freezes[b.id] || {};
      return '<p><strong>' + esc(b.name) + '</strong> ' +
        '<select data-freeze="' + b.id + '" aria-label="' + esc(b.name) + ' freeze status">' +
        ['not started','frozen','thawed'].map(function(o){
          return '<option' + (f.status === o ? ' selected' : '') + '>' + o + '</option>'; }).join('') +
        '</select> ' + (f.date ? '<span class="meta">since ' + esc(f.date) + '</span> ' : '') +
        '<a class="go alt" target="_blank" rel="noopener" href="' + b.url + '">Freeze →</a></p>';
    }).join('') + '<p class="meta">' + freezeSummary(P().freezes).done + ' of ' + BUREAUS.length + ' frozen' +
      (freezeSummary(P().freezes).complete ? ' — side doors closed. 🎉' : '') + '</p>';
    Array.prototype.forEach.call($('freeze-list').querySelectorAll('[data-freeze]'), function(sel){
      sel.addEventListener('change', function(){
        P().freezes[sel.dataset.freeze] = {status:sel.value, date:fmtDate(new Date())};
        persist(); renderTools();
      });
    });
    var ss = settlementStats(P().settlements);
    $('settlement-summary').innerHTML = ss.total + ' tracked · ' + ss.open + ' open · paid $' +
      ss.paid.toLocaleString() + ' · offered $' + ss.offered.toLocaleString() +
      (ss.taxFlag ? ' · <strong>over $600 — expect a possible 1099</strong>' : '');
    $('settlement-list').innerHTML = P().settlements.slice().reverse().map(function(s){
      var idx = P().settlements.indexOf(s);
      return '<article class="card"><p class="title">' + esc(s.company) + ' <span class="tag">' + esc(s.stage) + '</span></p>' +
        '<p class="meta">' + esc(s.date || '') + (s.amount ? ' · $' + (+s.amount).toLocaleString() : '') +
        (s.notes ? ' · ' + esc(s.notes) : '') + '</p>' +
        '<button class="small" data-delset="' + idx + '">Delete</button></article>';
    }).join('');
    Array.prototype.forEach.call(document.querySelectorAll('[data-delset]'), function(b){
      b.addEventListener('click', function(){
        P().settlements.splice(+b.dataset.delset, 1); persist(); renderTools();
      });
    });
    stateOptions($('small-select'), P().stateCode);
    var st = STATES.filter(function(s){ return s.code === $('small-select').value; })[0];
    $('small-advice').innerHTML = st
      ? '<p class="big">' + esc(st.name) + ': sue for up to <strong>$' + (+st.smallLimit).toLocaleString() +
        '</strong>; filing fee about <strong>' + esc(st.smallFee) + '</strong>.</p>' +
        (st.smallNote ? '<p>' + esc(st.smallNote) + '</p>' : '') +
        '<p class="meta">Approximate, checked Dec 2026. Fees vary by county and change — confirm with your local court clerk before filing. Not legal advice.</p>'
      : '<p class="meta">Pick a state to see its small-claims limit and filing fee.</p>';
    $('letter-select').innerHTML = LETTERS.map(function(l, i){
      return '<option value="' + i + '">' + esc(l.title) + '</option>'; }).join('');
    renderLetter();
    $('guide-list').innerHTML = GUIDES.map(function(g){
      var doneN = g.items.filter(function(it){ return P().guideChecks[g.id + ':' + it.id]; }).length;
      return '<article class="card"><details class="guide"><summary><span class="title">' + esc(g.title) +
        '</span> <span class="meta">' + doneN + '/' + g.items.length + ' done</span></summary>' +
        '<p>' + esc(g.intro) + '</p><p><strong>Why:</strong> ' + esc(g.why) + '</p>' +
        g.items.map(function(it){
          var key = g.id + ':' + it.id;
          return '<label class="check"><input type="checkbox" data-guide="' + key + '"' +
            (P().guideChecks[key] ? ' checked' : '') + '> <span>' + esc(it.text) +
            (it.detail ? '<br><span class="meta">' + esc(it.detail) + '</span>' : '') +
            (it.url ? '<br><a target="_blank" rel="noopener" href="' + it.url + '">Open →</a>' : '') +
            '</span></label>';
        }).join('') +
        (g.gotchas && g.gotchas.length ? '<p><strong>Gotchas:</strong></p><ul>' +
          g.gotchas.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '') +
        '</details></article>';
    }).join('');
    Array.prototype.forEach.call($('guide-list').querySelectorAll('[data-guide]'), function(cb){
      cb.addEventListener('change', function(){
        if (cb.checked) P().guideChecks[cb.dataset.guide] = fmtDate(new Date());
        else delete P().guideChecks[cb.dataset.guide];
        persist();
      });
    });
  }
  function renderLetter(){
    var l = LETTERS[+$('letter-select').value || 0];
    if (!l) return;
    $('letter-when').textContent = l.when || '';
    $('library-out').value = l.body;
  }
  function renderEvidence(){
    $('profile-name').value = P().profile.name || '';
    $('profile-phone').value = P().profile.phone || '';
    var a = analyzeCalls(P().calls, P().registryDate);
    var companies = {};
    P().calls.forEach(function(c){ if (c.company) companies[c.company] = 1; });
    $('letter-company').innerHTML = Object.keys(companies).map(function(c){
      return '<option>' + esc(c) + '</option>'; }).join('');
    var ms = mailStats(P().mailWeeks);
    var ss = settlementStats(P().settlements);
    $('evidence-body').innerHTML =
      '<h3>Evidence report — ' + esc(P().name) + '</h3>' +
      '<p class="meta">Generated ' + fmtDate(new Date()) + ' · Registry date: ' + esc(P().registryDate || 'not recorded') +
      ' · State: ' + esc(P().stateCode || 'not set') + '</p>' +
      '<h3>Opt-out record</h3>' + STC_STEPS.filter(function(s){ return P().done[s.id]; })
        .map(function(s){ return '<p>✓ ' + esc(s.title) + ' — ' + esc(P().done[s.id]) +
          (P().proof[s.id] ? ' · proof checked ' + esc(P().proof[s.id].date) + ' (' + esc(P().proof[s.id].result) + ')' : '') + '</p>'; }).join('') +
      '<h3>Credit freezes</h3><p>' + freezeSummary(P().freezes).done + ' of ' + BUREAUS.length + ' bureaus frozen</p>' +
      '<h3>Junk-mail volume</h3>' + (ms.weeks ? '<p>' + ms.weeks + ' week(s) · baseline ' + ms.baseline.pieces +
          ' pieces (' + esc(ms.baseline.week) + ')' +
          (ms.changePct != null ? ' · latest ' + ms.latest.pieces + ' (' + esc(ms.latest.week) + '), ' +
            (ms.changePct <= 0 ? 'down ' + Math.abs(ms.changePct) + '%' : 'up ' + ms.changePct + '%') : '') + '</p>'
          : '<p>No weeks logged.</p>') +
      '<h3>Call log (' + P().calls.length + ')</h3>' +
      P().calls.map(function(c){ return '<p>' + esc(c.when.replace('T',' ')) + ' · ' +
        esc(c.company || 'Unknown') + ' · ' + esc(c.number || '') +
        (c.robocall ? ' · robocall' : '') + (c.pitch ? ' · ' + esc(c.pitch) : '') + '</p>'; }).join('') +
      '<h3>Evidence photos (' + P().attachments.length + ')</h3>' +
      P().attachments.map(function(x){ return '<p class="meta">' + esc(x.kind) + ' · ' + esc(x.date) + '</p>' +
        '<img class="thumb" alt="Evidence photo" src="' + attData(x) + '">'; }).join('') +
      '<h3>Potential violations (estimate, not legal advice)</h3>' +
      (a.flags.map(function(f){ return '<p>⚑ ' + esc(f.company) + ' — ' + esc(f.text) + '</p>'; }).join('') ||
       '<p>None flagged yet.</p>') +
      '<p><strong>Estimated statutory ceiling (maximum, not a promise): $' + a.estLow.toLocaleString() + '–$' +
      a.estHigh.toLocaleString() + '</strong> (' + a.violations + ' potential violations)</p>' +
      '<h3>Settlements</h3><p>' + ss.total + ' tracked · paid $' + ss.paid.toLocaleString() +
      ' · offered $' + ss.offered.toLocaleString() + '</p>';
  }
  function renderHelp(){
    $('faq-list').innerHTML = FAQ.map(function(f){
      return '<article class="card"><details class="info"><summary>' + esc(f.q) + '</summary><p>' +
        esc(f.a) + '</p></details></article>'; }).join('');
    $('glossary-list').innerHTML = GLOSSARY.map(function(g){
      return '<article class="card" id="term-' + esc(g.term.toLowerCase().replace(/[^a-z0-9]+/g,'-')) +
        '"><p class="title">' + esc(g.term) + '</p><p>' + esc(g.def) + '</p></article>'; }).join('');
  }
  function renderAll(){ applyLang(); renderStart(); renderWalk(); renderJunk(); renderLog(); renderTools(); renderHelp(); }

  document.addEventListener('DOMContentLoaded', function(){
    ['start','walk','junk','log','tools','evidence','help'].forEach(function(t){
      $('btn-' + t).addEventListener('click', function(){ showTab(t); });
    });
    Array.prototype.forEach.call(document.querySelectorAll('[data-goto]'), function(b){
      b.addEventListener('click', function(){ showTab(b.dataset.goto); });
    });
    document.addEventListener('click', function(e){
      var t = e.target.closest ? e.target.closest('.term') : null;
      if (!t) return;
      showTab('help');
      var id = 'term-' + t.dataset.term.toLowerCase().replace(/[^a-z0-9]+/g,'-');
      var el = document.getElementById(id);
      if (el){ el.scrollIntoView({behavior:'smooth'}); el.classList.add('flash');
        setTimeout(function(){ el.classList.remove('flash'); }, 2000); }
    });
    $('lang-toggle').addEventListener('click', function(){
      state.lang = state.lang === 'es' ? 'en' : 'es'; persist(); applyLang();
      if (state.lang === 'es') alert('La navegación está en español. Las guías detalladas se están traduciendo — por ahora siguen en inglés.');
    });
    $('tour-start').addEventListener('click', function(){ tourIdx = 0; renderTour(); });
    $('state-select').addEventListener('change', function(e){
      P().stateCode = e.target.value; persist(); renderStart(); renderLog();
    });
    $('profile-form').addEventListener('submit', function(e){
      e.preventDefault();
      var name = $('profile-new-name').value.trim(); if (!name) return;
      var p = blankProfile(name); p.stateCode = P().stateCode;
      state.profiles.push(p); state.activeId = p.id; persist(); e.target.reset(); renderAll();
    });
    $('registry-date').addEventListener('change', function(e){
      P().registryDate = e.target.value; persist(); renderLog(); });
    function nowLocal(){ var n = new Date(); n.setMinutes(n.getMinutes() - n.getTimezoneOffset());
      return n.toISOString().slice(0,16); }
    $('call-when').value = nowLocal();
    $('call-form').addEventListener('submit', function(e){
      e.preventDefault();
      var call = { id:'c' + Date.now().toString(36),
        when: $('call-when').value, number: $('call-number').value.trim(),
        company: $('call-company').value.trim(), pitch: $('call-pitch').value.trim(),
        robocall: $('call-robocall').checked, dncRequested: $('call-dnc').checked,
        confirmed: $('call-confirmed').checked, notes: $('call-notes').value.trim() };
      P().calls.push(call); persist();
      var photo = $('call-photo').files && $('call-photo').files[0];
      e.target.reset(); $('call-when').value = nowLocal(); renderLog();
      if (photo) attachPhoto(photo, 'call', call.id, renderLog);
    });
    $('csv-file').addEventListener('change', function(e){
      var f = e.target.files && e.target.files[0]; if (!f) return;
      f.text().then(function(t){ $('csv-text').value = t; });
    });
    $('csv-import').addEventListener('click', function(){
      var r = csvToCalls($('csv-text').value);
      r.calls.forEach(function(c){ c.id = 'c' + Date.now().toString(36) + Math.floor(Math.random()*1e5); P().calls.push(c); });
      persist(); renderLog();
      $('csv-result').textContent = 'Imported ' + r.calls.length + ' calls' +
        (r.skipped ? ', skipped ' + r.skipped + ' rows with unreadable dates.' : '.');
    });
    $('mail-form').addEventListener('submit', function(e){
      e.preventDefault();
      var addressed = $('mail-addressed').value === '' ? null : +$('mail-addressed').value;
      P().mailWeeks.push({ week:$('mail-week').value, pieces:+$('mail-pieces').value, addressed:addressed });
      persist(); e.target.reset(); renderJunk();
    });
    $('settlement-form').addEventListener('submit', function(e){
      e.preventDefault();
      P().settlements.push({ company:$('set-company').value.trim(), stage:$('set-stage').value,
        amount:+$('set-amount').value || 0, date:$('set-date').value, notes:$('set-notes').value.trim() });
      persist(); e.target.reset(); renderTools();
    });
    $('small-select').addEventListener('change', renderTools);
    $('letter-select').addEventListener('change', renderLetter);
    $('letter-copy').addEventListener('click', function(){
      var done = function(){ $('letter-copied').textContent = 'Copied — paste it anywhere.'; };
      if (navigator.clipboard && navigator.clipboard.writeText)
        navigator.clipboard.writeText($('library-out').value).then(done, function(){ $('library-out').select(); });
      else { $('library-out').select(); document.execCommand('copy'); done(); }
    });
    ['profile-name','profile-phone'].forEach(function(id){
      $(id).addEventListener('change', function(e){
        P().profile[id === 'profile-name' ? 'name' : 'phone'] = e.target.value.trim();
        persist(); renderEvidence(); });
    });
    $('make-letter').addEventListener('click', function(){
      $('letter-out').value = demandLetter(P().profile, $('letter-company').value || '[Company]',
        P().calls, analyzeCalls(P().calls, P().registryDate));
    });
    $('print-evidence').addEventListener('click', function(){ window.print(); });
    $('export-data').addEventListener('click', function(){
      var copy = JSON.parse(JSON.stringify(state));
      copy.profiles.forEach(function(pr){ pr.attachments.forEach(function(a){ a.data = attCache[a.id] || a.data || ''; }); });
      var blob = new Blob([JSON.stringify(copy, null, 2)], {type:'application/json'});
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob);
      a.download = 'starve-the-chain-backup.json'; a.click(); URL.revokeObjectURL(a.href);
    });
    $('import-data').addEventListener('change', function(e){
      var f = e.target.files && e.target.files[0]; if (!f) return;
      f.text().then(function(t){
        try { state = normalize(JSON.parse(t)); persist(); renderAll(); alert('Backup restored.'); }
        catch(err){ alert('That file is not a valid Starve the Chain backup.'); }
      });
    });
    $('wipe-data').addEventListener('click', function(){
      if (!confirm('Erase ALL Starve the Chain data on this device? This cannot be undone.')) return;
      localStorage.removeItem(KEY); localStorage.removeItem(OLD_KEY);
      state = blankState(); persist(); renderAll(); showTab('start');
    });
    renderAll(); attLoadAll(function(){ renderAll(); });
    if (!state.tourSeen){ tourIdx = 0; renderTour(); }
    if ('serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js');
  });
}
