/* node test.js */
const assert = require('assert');
const { STC_STEPS } = require('./data.js');
const { analyzeCalls, renewalDate, demandLetter } = require('./app.js');
let n = 0; const ok = (c, m) => { assert(c, m); n++; };

/* data integrity */
ok(STC_STEPS.length >= 25, 'step count');
ok(new Set(STC_STEPS.map(s => s.id)).size === STC_STEPS.length, 'unique ids');
STC_STEPS.forEach(s => {
  ok(s.title && s.why && s.steps.length, 'fields ' + s.id);
  if (s.url) ok(/^https:\/\//.test(s.url), 'https ' + s.id);
});
ok(STC_STEPS.some(s => s.id === 'catalogchoice'), 'junk mail catalogchoice');
ok(STC_STEPS.some(s => s.id === 'valpak') && STC_STEPS.some(s => s.id === 'save'), 'coupon packs');
ok(STC_STEPS.some(s => s.id === 'currentresident'), 'EDDM honesty');

/* TCPA: robocall single-call */
let a = analyzeCalls([{when:'2026-12-01T10:00', company:'SolarCo', robocall:true}], '2026-01-01');
ok(a.violations === 1 && a.estLow === 500 && a.estHigh === 1500, 'robocall math');

/* TCPA: registry repeat needs 2nd call, 31+ days */
a = analyzeCalls([
  {when:'2026-03-01T10:00', company:'AlarmInc'},
  {when:'2026-04-01T10:00', company:'AlarmInc'},
  {when:'2026-05-01T10:00', company:'AlarmInc'}
], '2026-01-01');
ok(a.violations === 2 && a.estLow === 1000, 'registry repeat math');

/* too soon after registry: no violation */
a = analyzeCalls([
  {when:'2026-01-10T10:00', company:'X'}, {when:'2026-01-20T10:00', company:'X'}
], '2026-01-01');
ok(a.violations === 0, '31-day rule');

/* >12 months apart: no repeat */
a = analyzeCalls([
  {when:'2025-01-01T10:00', company:'Y'}, {when:'2026-06-01T10:00', company:'Y'}
], '2024-01-01');
ok(a.violations === 0, '12-month window');

/* renewals */
const broker = STC_STEPS.find(s => s.broker);
ok(renewalDate(broker, '2026-12-13').toISOString().slice(0,10) === '2027-03-13', 'quarterly');
ok(renewalDate(STC_STEPS.find(s=>s.id==='prescreen'), '2026-12-13')
  .toISOString().slice(0,10) === '2031-12-13', 'prescreen 5yr');

/* letter */
const letter = demandLetter({name:'Jane Doe', phone:'425-555-0100'}, 'SolarCo',
  [{when:'2026-12-01T10:00', company:'SolarCo', number:'602-555-0100', robocall:true, pitch:'solar'}], a);
ok(letter.includes('not legal advice') && letter.includes('SolarCo') && letter.includes('47 U.S.C.'), 'letter');

console.log('starve-the-chain: ' + n + ' assertions passed');

/* --- free-forever + junk mail reducer (Dec 13 update) --- */
const fs = require('fs');
const { mailStats, junkSteps } = require('./app.js');
const readme = fs.readFileSync(__dirname + '/README.md', 'utf8');
const index = fs.readFileSync(__dirname + '/index.html', 'utf8');
ok(!/paid evidence|donation jar later|monetization/i.test(readme), 'no monetization language');
ok(/free forever/i.test(readme) && /free forever/i.test(index), 'free forever stated');
ok(index.includes('btn-junk') && index.includes('tab-junk'), 'junk mail own tab');
ok(index.includes('70–90%'), 'honest junk expectation');
const js = junkSteps(STC_STEPS);
ok(js.length >= 11, 'junk steps count ' + js.length);
ok(js[0].id === 'prescreen', 'free route first');
ok(js[js.length - 1].id === 'dmachoice', 'optional paid external last');
ok(/optional external/i.test(js[js.length - 1].cost), 'DMAchoice labeled external');
ok(js.filter(s => s.id !== 'dmachoice').every(s => !/\$\d/.test(s.cost)), 'all other junk routes free');
ok(STC_STEPS.some(s => s.id === 'mspark'), 'mspark added');
ok(STC_STEPS.find(s => s.id === 'valpak').url.includes('remove-address'), 'valpak form route');
let ms = mailStats([]);
ok(ms.weeks === 0 && ms.changePct === null, 'mailStats empty');
ms = mailStats([{week:'2026-12-14', pieces:24, addressed:18}]);
ok(ms.weeks === 1 && ms.changePct === null && ms.baseline.pieces === 24, 'mailStats baseline');
ms = mailStats([{week:'2027-03-01', pieces:6, addressed:2}, {week:'2026-12-14', pieces:24, addressed:18}]);
ok(ms.changePct === -75 && ms.addressedChangePct === -89, 'mailStats drop math');
ms = mailStats([{week:'2026-12-14', pieces:0}, {week:'2027-01-01', pieces:5}]);
ok(ms.changePct === null, 'mailStats zero baseline safe');
console.log('starve-the-chain update: ' + n + ' total assertions passed');

/* --- full build: Tier A+B + clickable info (Dec 13) --- */
const states = require('./states.js').STC_STATES;
const content = require('./content.js');
const app2 = require('./app.js');
const { STC_STEP_INFO } = require('./data.js');
ok(states.length === 51, '51 states+DC');
ok(new Set(states.map(s=>s.code)).size === 51, 'unique state codes');
const az = states.find(s=>s.code==='AZ'), ca = states.find(s=>s.code==='CA');
ok(az.privacy==='none' && az.recording==='one' && az.smallLimit===5000, 'AZ facts');
ok(ca.privacy==='inforce' && ca.gpc===true && ca.recording==='all' && ca.smallLimit===12500, 'CA facts');
ok(states.filter(s=>s.privacy==='inforce').length >= 19, 'privacy states count');
ok(states.every(s=>s.smallLimit>0 && s.smallFee), 'small claims all states');
ok(/DROP/.test(app2.stateAdvice(ca).points.join(' ')), 'CA DROP advice');
ok(/no comprehensive privacy law/.test(app2.stateAdvice(az).headline), 'AZ honest advice');
ok(/one-party/.test(app2.recordingAdvice(az)) && /all-party/.test(app2.recordingAdvice(ca)), 'recording advice');
ok(content.STC_GUIDES.length >= 13, 'guides count');
['passwords-2fa','breach-check','location-data','smart-tv','child-privacy','deceased','spam-texts','masked-email','google-results'].forEach(id=>{
  /* ids may vary; check by substring */
  ok(content.STC_GUIDES.some(g=>g.id.includes(id.split('-')[0])), 'guide '+id);
});
content.STC_GUIDES.forEach(g=>{ ok(g.title&&g.intro&&g.why&&g.items.length>=3,'guide fields '+g.id); });
ok(content.STC_LETTERS.length >= 8, 'letters count');
content.STC_LETTERS.forEach(l=>ok(/not legal advice/i.test(l.body),'letter guardrail '+l.id));
ok(content.STC_GLOSSARY.length >= 30, 'glossary count');
ok(content.STC_FAQ.length >= 20, 'faq count');
['lead','tcpa','eddm','credit freeze','settlement','1099','small claims'].forEach(t=>
  ok(content.STC_GLOSSARY.some(g=>g.term.toLowerCase().includes(t)), 'glossary term '+t));
/* every step has clickable info */
STC_STEPS.forEach(s=>{ const i=app2.infoFor(s, STC_STEP_INFO);
  ok(i.what&&i.why&&i.how.length&&i.next&&i.gotchas.length,'info panel '+s.id); });
ok(STC_STEPS.some(s=>s.id==='ca-drop') && STC_STEPS.some(s=>s.id==='google-results') &&
   STC_STEPS.some(s=>s.id==='gpc') && STC_STEPS.some(s=>s.id==='breach-check'), 'tier5 steps');
/* migration v1 -> profiles */
const mig = app2.migrate({done:{dnc:'2026-01-01'},registryDate:'2026-01-01',
  calls:[{when:'2026-02-01T10:00',company:'X'}],mailWeeks:[],profile:{name:'Jane',phone:'555'}});
ok(mig.profiles.length===1 && mig.profiles[0].done.dnc && mig.profiles[0].calls.length===1 &&
   mig.profiles[0].name==='Jane', 'v1 migration lossless');
const store={_:{},getItem(k){return this._[k]||null},setItem(k,v){this._[k]=v}};
store.setItem(app2.OLD_KEY, JSON.stringify({done:{},calls:[],mailWeeks:[],profile:{name:'',phone:''}}));
ok(app2.loadState(store).profiles.length===1,'load migrates old key');
/* CSV import */
let imp = app2.csvToCalls('when,number,company,pitch,robocall,notes\n2026-12-01 10:30,602-555-0100,"Solar, Inc",solar,yes,"said ""hi"""\nbad-date,x,Y,,no,');
ok(imp.calls.length===1 && imp.skipped===1 && imp.calls[0].company==='Solar, Inc' && imp.calls[0].robocall, 'csv import quoted');
imp = app2.csvToCalls('2026-12-02T09:00,555,Co,pitch,no,note');
ok(imp.calls.length===1 && !imp.calls[0].robocall, 'csv no header');
/* settlements + freezes + due */
const ss = app2.settlementStats([{stage:'Paid',amount:750},{stage:'Offer received',amount:500},{stage:'Dropped',amount:0}]);
ok(ss.paid===750 && ss.offered===500 && ss.open===1 && ss.taxFlag, 'settlement stats + 1099 flag');
ok(app2.freezeSummary({equifax:{status:'frozen'}}).done===1, 'freeze summary');
ok(app2.BUREAUS.length===5, 'five bureaus incl ChexSystems/Innovis');
const due = app2.dueItems(STC_STEPS, {spokeo:'2026-09-01', dnc:'2026-01-01'}, '2026-12-13', 30);
ok(due.length===1 && due[0].step.id==='spokeo' && due[0].overdue, 'recheck due/overdue');
/* i18n + tour */
ok(app2.I18N.es && app2.I18N.es.walk && app2.TOUR.length>=5, 'spanish chrome + tour');
/* privacy self-audit: no network calls in app code */
const appSrc = fs.readFileSync(__dirname + '/app.js', 'utf8');
ok(!/fetch\(|XMLHttpRequest|sendBeacon|WebSocket/.test(appSrc), 'no network calls in app.js');
ok(!/google-analytics|gtag|mixpanel|segment/i.test(index + appSrc), 'no analytics');
ok(index.includes('states.js') && index.includes('content.js'), 'new data files wired');
ok(index.includes('btn-tools') && index.includes('btn-start') && index.includes('btn-help'), 'new tabs');
console.log('starve-the-chain FULL BUILD: ' + n + ' total assertions passed');

/* review-round fixes: internal DNC + ceiling language */
a = analyzeCalls([
  {when:'2026-03-01T10:00', company:'AlarmInc', dncRequested:true},
  {when:'2026-03-15T10:00', company:'AlarmInc'}
], '');
ok(a.violations===1 && a.flags.some(f=>f.type==='internal-dnc'), 'internal DNC repeat counts');
ok(/ceiling/.test(fs.readFileSync(__dirname+'/app.js','utf8')), 'estimate labeled ceiling');
ok(/exemptions/.test(index) || /DON'T count/.test(fs.readFileSync(__dirname+'/index.html','utf8')), 'exempt calls explained');
console.log('starve-the-chain review fixes: ' + n + ' total assertions passed');

/* Dec 13 2026: do-it-all improvements */
const app3 = require('./app.js');
ok(STC_STEPS.every(s => !s.url || /^https:\/\//.test(app3.deepLinkFor(s))), 'deep links https');
ok(app3.deepLinkFor({id:'dnc',url:'https://www.donotcall.gov/'}) === 'https://www.donotcall.gov/register.html', 'dnc deep link exact page');
let st = app3.streakStats(['2026-12-11','2026-12-12','2026-12-13'], '2026-12-13');
ok(st.current===3 && st.activeToday && st.thisWeek===3, 'streak current');
st = app3.streakStats(['2026-12-10','2026-12-12'], '2026-12-13');
ok(st.current===1 && !st.activeToday, 'streak survives to end of today');
const spokeo = STC_STEPS.find(s=>s.id==='spokeo');
ok(app3.nextRecheck(spokeo,'2026-10-01',null).date==='2026-11-15', '45-day recheck');
ok(app3.nextRecheck(spokeo,'2026-10-01',{date:'2026-11-20',result:'still gone'}).date==='2026-12-30', '90-day recheck after proof');
const rc = app3.recheckItems(STC_STEPS,{done:{spokeo:'2026-10-01'},proof:{}},'2026-12-13',30);
ok(rc.length===1 && rc[0].overdue && rc[0].days===45, 'recheck due list');
const hs = app3.householdSummary([{id:'a',name:'A',done:{dnc:'2026-01-01'},calls:[{}]},{id:'b',name:'B',done:{},calls:[]}], STC_STEPS);
ok(hs.people[0].done===1 && hs.people[1].next && hs.totalPossible===STC_STEPS.length*2, 'household summary');
const pv = app3.csvPreview('date,phone,business,notes\n2026-12-01 10:30,602-555-0100,SolarCo,hi\n2026-12-01 10:30,6025550100,SolarCo,dupe\nbad,x,Y,z',
  [{when:'2026-12-01T10:30',number:'(602) 555-0100',company:'solarco'}]);
ok(pv.fresh.length===0 && pv.duplicates===2 && pv.skipped===1, 'csv wizard aliases + dedupe');
const pv2 = app3.csvPreview('when,number,company\n2026-12-02 09:00,555,Co', []);
ok(pv2.fresh.length===1, 'csv wizard fresh row');
const pack = app3.evidencePackHTML({name:'Test <b>',registryDate:'2026-01-01',stateCode:'AZ',done:{dnc:'2026-01-02'},
  calls:[{when:'2026-12-01T10:00',company:'SolarCo',number:'555',robocall:true}],
  attachments:[],profile:{name:'Test',phone:'555'}}, STC_STEPS, '2026-12-13');
ok(pack.includes('Evidence Pack') && pack.includes('Demand letter — SolarCo') && pack.includes('Test &lt;b&gt;') && pack.includes('ceiling'), 'evidence pack one file, escaped');
ok(app3.AZ_PRIVACY.checked==='2026-12-13' && /No comprehensive/.test(app3.AZ_PRIVACY.status) && app3.AZ_PRIVACY.bills.length>=2, 'AZ tracker static snapshot');
ok(app3.I18N.es.packEv && app3.I18N.es.streakH && app3.TOUR_ES.length===5, 'fuller spanish chrome + tour');
ok(index.includes('streak-box') && index.includes('az-box') && index.includes('csv-preview') && index.includes('pack-evidence'), 'new UI wired');
ok(fs.readFileSync(__dirname+'/sw.js','utf8').includes("+'v8'"), 'sw cache v8');
console.log('starve-the-chain do-it-all: ' + n + ' total assertions passed');
