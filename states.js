/* Starve the Chain — per-state data (50 states + DC = 51 entries)
 * Compiled 2026-12-13. General information only, NOT legal advice.
 * WARNING: Laws, limits and fees change and many fees vary by county/court.
 * Verify the current limit, fee, and recording/privacy rule with your court
 * clerk / official state source before filing or recording anyone.
 *
 * Privacy: 19 states have comprehensive privacy laws in force as of Dec 2026
 * (CA, VA, CO, CT, UT, TX, OR, MT, IA, DE, NE, NH, NJ, TN, MN, MD, IN, KY, RI).
 * Florida's narrow Digital Bill of Rights (largest companies only) is
 * sometimes counted as a 20th — it is marked 'inforce' below with that note.
 * Coming: OK + LA Jan 2027, AL May 2027, VT Jan 2028. Arizona: none.
 * CA DROP: free at privacy.ca.gov/drop, 590+ registered data brokers,
 * processing since Aug 1, 2026, 45-day cycle (30 days from Jan 2027).
 * GPC (universal opt-out signal) required: CA, CO, CT, DE, MN, MT, NH, NJ,
 * OR, TX; NE conditional, MD one accepted method (both 'conditional' below).
 * Recording: 'all' = all-party consent; 'mixed' = rule splits by channel or
 * is disputed (see recNote — when in doubt, get everyone's consent);
 * 'one' = one-party (a participant may record). Cross-state calls: follow
 * the stricter state's rule.
 * Small claims: smallLimit is the general individual money-claim limit
 * (usually excluding interest/costs); smallFee is an APPROXIMATE filing-fee
 * range only — service/sheriff fees are usually extra, fee waivers may exist.
 *
 * Sources checked 2026-12-13 (cross-checked where they disagreed):
 * - https://paybytown.com/small-claims/ (checked Oct 31, 2026)
 * - https://legalcostguides.com/pages/small-claims-court-cost (reviewed Oct 11, 2026)
 * - https://www.docketclear.com/filing-fees (snapshot Dec 5, 2026; county-set fees)
 * - https://caliza.ai/consent/gpc/states (checked Dec 7, 2026)
 * - https://www.syntaqx.com/docs/compliance/us-state-privacy (Dec 10, 2026)
 * - https://meetosbert.com/guides/us-state-privacy-laws (Dec 4, 2026)
 * - https://stateofsurveillance.org/guides/basic/recording-laws-by-state/ (Nov 26, 2026)
 * - https://privacy.ca.gov/2026/07/drop-data-broker-deletions-how-do-they-work/
 * Uncertain/disputed items are flagged in smallNote/recNote/law below
 * (notably RI limit, AL GPC, and county-set fees in AL/AR/GA/IL/KY/MS/MO/
 * OH/TN and similar states).
 */
var STC_STATES=[
{code:'AL',name:'Alabama',privacy:'soon',law:'Alabama Personal Data Protection Act — effective May 2027 (GPC duty unclear in sources; treat as not required)',gpc:false,recording:'one',recNote:'',smallLimit:6000,smallFee:'~$35–215',smallNote:'Fee varies by county and claim size; verify with clerk.'},
{code:'AK',name:'Alaska',privacy:'none',law:'',gpc:false,recording:'one',recNote:'',smallLimit:10000,smallFee:'~$50–100',smallNote:''},
{code:'AZ',name:'Arizona',privacy:'none',law:'',gpc:false,recording:'one',recNote:'One-party, A.R.S. § 13-3005.',smallLimit:5000,smallFee:'~$30–60',smallNote:'Justice Court small claims; regular Justice Court civil docket goes higher.'},
{code:'AR',name:'Arkansas',privacy:'none',law:'',gpc:false,recording:'one',recNote:'',smallLimit:5000,smallFee:'~$30–65',smallNote:'Fee set by each court; verify with clerk.'},
{code:'CA',name:'California',privacy:'inforce',law:'CCPA as amended by CPRA. Free DROP deletion: privacy.ca.gov/drop — 590+ brokers, processing since Aug 1, 2026, 45-day cycle (30 days from Jan 2027).',gpc:true,recording:'all',recNote:'All-party for confidential communications (Penal Code § 632).',smallLimit:12500,smallFee:'~$30–75',smallNote:'$6,250 limit for businesses; $100 fee if >12 claims filed in 12 months.'},
{code:'CO',name:'Colorado',privacy:'inforce',law:'Colorado Privacy Act',gpc:true,recording:'one',recNote:'',smallLimit:7500,smallFee:'~$31–55',smallNote:''},
{code:'CT',name:'Connecticut',privacy:'inforce',law:'Connecticut Data Privacy Act',gpc:true,recording:'mixed',recNote:'Phone calls: all-party (civil liability, § 52-570d); in-person: one-party. Treat calls as all-party.',smallLimit:5000,smallFee:'~$95',smallNote:''},
{code:'DE',name:'Delaware',privacy:'inforce',law:'Delaware Personal Data Privacy Act',gpc:true,recording:'mixed',recNote:'Two statutes conflict (wiretap one-party vs privacy all-party); treat as all-party.',smallLimit:25000,smallFee:'~$35–45',smallNote:'Justice of the Peace Court; no separate small claims court.'},
{code:'DC',name:'District of Columbia',privacy:'none',law:'',gpc:false,recording:'one',recNote:'',smallLimit:10000,smallFee:'~$5–45',smallNote:'Fee tiered by claim size.'},
{code:'FL',name:'Florida',privacy:'inforce',law:'Florida Digital Bill of Rights — narrow, largest companies only; sometimes counted as the 20th state law.',gpc:false,recording:'all',recNote:'All-party (§ 934.03).',smallLimit:8000,smallFee:'~$50–295',smallNote:'Fee tiered steeply by claim size.'},
{code:'GA',name:'Georgia',privacy:'none',law:'',gpc:false,recording:'one',recNote:'',smallLimit:15000,smallFee:'~$50–115',smallNote:'Magistrate Court; fee varies by county. Limit rises to $25,000 for cases filed from Jan 1, 2027.'},
{code:'HI',name:'Hawaii',privacy:'none',law:'',gpc:false,recording:'one',recNote:'One-party generally; extra all-party rules for recording in private places — verify before recording in person.',smallLimit:5000,smallFee:'~$35',smallNote:''},
{code:'ID',name:'Idaho',privacy:'none',law:'',gpc:false,recording:'one',recNote:'',smallLimit:15000,smallFee:'~$69',smallNote:'Limit raised to $15,000 from July 1, 2026.'},
{code:'IL',name:'Illinois',privacy:'none',law:'',gpc:false,recording:'all',recNote:'All-party for surreptitious recording of private conversations (720 ILCS 5/14-2).',smallLimit:10000,smallFee:'~$89–362',smallNote:'Fee set by county (Cook County highest); verify with clerk.'},
{code:'IN',name:'Indiana',privacy:'inforce',law:'Indiana Consumer Data Protection Act (from Jan 1, 2026)',gpc:false,recording:'one',recNote:'',smallLimit:10000,smallFee:'~$87–130',smallNote:'Marion County township courts higher; verify with clerk.'},
{code:'IA',name:'Iowa',privacy:'inforce',law:'Iowa Consumer Data Protection Act',gpc:false,recording:'one',recNote:'',smallLimit:6500,smallFee:'~$115',smallNote:''},
{code:'KS',name:'Kansas',privacy:'none',law:'',gpc:false,recording:'one',recNote:'',smallLimit:10000,smallFee:'~$35–68',smallNote:'Statutory docket fee plus surcharges.'},
{code:'KY',name:'Kentucky',privacy:'inforce',law:'Kentucky Consumer Data Protection Act (from Jan 1, 2026)',gpc:false,recording:'one',recNote:'',smallLimit:2500,smallFee:'~$38–68',smallNote:'Base fee plus technology/local fees; verify with clerk.'},
{code:'LA',name:'Louisiana',privacy:'soon',law:'Louisiana Data Privacy Act — effective Jan 1, 2027, including GPC/universal opt-out duty.',gpc:false,recording:'one',recNote:'',smallLimit:5000,smallFee:'~$35',smallNote:'Fee set by each court; verify with clerk.'},
{code:'ME',name:'Maine',privacy:'none',law:'',gpc:false,recording:'one',recNote:'One-party generally; extra rules for private places — verify.',smallLimit:10000,smallFee:'~$70',smallNote:'Limit raised to $10,000 from Jan 1, 2026.'},
{code:'MD',name:'Maryland',privacy:'inforce',law:'Maryland Online Data Privacy Act',gpc:'conditional',recording:'all',recNote:'All-party (Cts. & Jud. Proc. § 10-402).',smallLimit:5000,smallFee:'~$44',smallNote:'GPC is one accepted opt-out method, not the only one.'},
{code:'MA',name:'Massachusetts',privacy:'none',law:'',gpc:false,recording:'all',recNote:'All-party; statute targets secret recording (ch. 272, § 99).',smallLimit:7000,smallFee:'~$40–150',smallNote:'Fee tiered by claim size.'},
{code:'MI',name:'Michigan',privacy:'none',law:'',gpc:false,recording:'mixed',recNote:'Statute reads all-party but courts have allowed a participant to record; unsettled — get consent to be safe.',smallLimit:7000,smallFee:'~$30–70',smallNote:''},
{code:'MN',name:'Minnesota',privacy:'inforce',law:'Minnesota Consumer Data Privacy Act',gpc:true,recording:'one',recNote:'',smallLimit:20000,smallFee:'~$65–80',smallNote:'Conciliation Court; consumer-credit claims capped at $4,000.'},
{code:'MS',name:'Mississippi',privacy:'none',law:'',gpc:false,recording:'one',recNote:'',smallLimit:3500,smallFee:'~$25–85',smallNote:'Justice Court; fee varies by county and is poorly documented — verify with clerk.'},
{code:'MO',name:'Missouri',privacy:'none',law:'',gpc:false,recording:'one',recNote:'In-person rule reported as unsettled by some sources; phone one-party.',smallLimit:5000,smallFee:'~$20–50',smallNote:'Base fee plus surcharges; varies by circuit.'},
{code:'MT',name:'Montana',privacy:'inforce',law:'Montana Consumer Data Privacy Act',gpc:true,recording:'all',recNote:'All-party; warning everyone can remove the bar (§ 45-8-213).',smallLimit:7000,smallFee:'~$20–30',smallNote:'Sources differ on exact fee; verify with clerk.'},
{code:'NE',name:'Nebraska',privacy:'inforce',law:'Nebraska Data Privacy Act',gpc:'conditional',recording:'one',recNote:'',smallLimit:7500,smallFee:'~$58',smallNote:'GPC duty is conditional. Limit $7,500 from July 1, 2025; total fee varies.'},
{code:'NV',name:'Nevada',privacy:'none',law:'',gpc:false,recording:'mixed',recNote:'Phone calls: all-party; in-person: one-party. Treat calls as all-party.',smallLimit:10000,smallFee:'~$45–175',smallNote:'Fee tiered by claim size.'},
{code:'NH',name:'New Hampshire',privacy:'inforce',law:'New Hampshire privacy law (RSA 507-H)',gpc:true,recording:'all',recNote:'All-party.',smallLimit:10000,smallFee:'~$125–180',smallNote:''},
{code:'NJ',name:'New Jersey',privacy:'inforce',law:'New Jersey Data Privacy Act',gpc:true,recording:'one',recNote:'',smallLimit:5000,smallFee:'~$35',smallNote:'Plus service per defendant; larger claims to Special Civil Part.'},
{code:'NM',name:'New Mexico',privacy:'none',law:'',gpc:false,recording:'one',recNote:'One-party for calls; in-person reported uncertain by some sources — verify.',smallLimit:10000,smallFee:'~$77',smallNote:''},
{code:'NY',name:'New York',privacy:'none',law:'',gpc:false,recording:'one',recNote:'',smallLimit:10000,smallFee:'~$10–20',smallNote:'$10,000 in NYC; $5,000 city courts; $3,000 town/village courts. Businesses generally cannot use small claims.'},
{code:'NC',name:'North Carolina',privacy:'none',law:'',gpc:false,recording:'one',recNote:'',smallLimit:10000,smallFee:'~$96',smallNote:'Some counties assign magistrates a lower limit.'},
{code:'ND',name:'North Dakota',privacy:'none',law:'',gpc:false,recording:'one',recNote:'',smallLimit:15000,smallFee:'~$20',smallNote:''},
{code:'OH',name:'Ohio',privacy:'none',law:'',gpc:false,recording:'one',recNote:'',smallLimit:6000,smallFee:'~$45–120',smallNote:'Fee set by each municipal/county court; verify with clerk.'},
{code:'OK',name:'Oklahoma',privacy:'soon',law:'Oklahoma Consumer Data Privacy Act — effective Jan 1, 2027; no GPC duty.',gpc:false,recording:'one',recNote:'',smallLimit:10000,smallFee:'~$58–225',smallNote:'Fee varies by county and claim size.'},
{code:'OR',name:'Oregon',privacy:'inforce',law:'Oregon Consumer Privacy Act',gpc:true,recording:'mixed',recNote:'In-person: all participants must be informed; phone: one-party. Announce recording in person.',smallLimit:10000,smallFee:'~$57–102',smallNote:''},
{code:'PA',name:'Pennsylvania',privacy:'none',law:'',gpc:false,recording:'all',recNote:'All-party (18 Pa. C.S. §§ 5703–5704).',smallLimit:12000,smallFee:'~$65–171',smallNote:'Magisterial District Court (Philadelphia: Municipal Court).'},
{code:'RI',name:'Rhode Island',privacy:'inforce',law:'Rhode Island Data Transparency and Privacy Protection Act (from Jan 1, 2026)',gpc:false,recording:'one',recNote:'',smallLimit:5000,smallFee:'~$75–80',smallNote:'UNCERTAIN: most 2026 sources list $5,000; one reads the statute as $2,500 (counterclaim $5,000). Verify with clerk.'},
{code:'SC',name:'South Carolina',privacy:'none',law:'',gpc:false,recording:'one',recNote:'',smallLimit:7500,smallFee:'~$45–70',smallNote:'Magistrates Court; surcharges vary, fees scheduled to rise Jan 2027.'},
{code:'SD',name:'South Dakota',privacy:'none',law:'',gpc:false,recording:'one',recNote:'',smallLimit:12000,smallFee:'~$25–43',smallNote:''},
{code:'TN',name:'Tennessee',privacy:'inforce',law:'Tennessee Information Protection Act',gpc:false,recording:'one',recNote:'',smallLimit:25000,smallFee:'~$100–200',smallNote:'General Sessions Court (no separate small claims court); fee set by county clerk.'},
{code:'TX',name:'Texas',privacy:'inforce',law:'Texas Data Privacy and Security Act',gpc:true,recording:'one',recNote:'',smallLimit:20000,smallFee:'~$54',smallNote:'Justice Court; fee varies somewhat by county.'},
{code:'UT',name:'Utah',privacy:'inforce',law:'Utah Consumer Privacy Act',gpc:false,recording:'one',recNote:'',smallLimit:20000,smallFee:'~$60–185',smallNote:'Fee tiered by claim size; limit scheduled to rise to $25,000 in 2030.'},
{code:'VT',name:'Vermont',privacy:'soon',law:'Vermont Data Privacy and Online Surveillance Act — effective Jan 1, 2028, including GPC duty.',gpc:false,recording:'one',recNote:'No state recording statute; federal one-party rule applies.',smallLimit:10000,smallFee:'~$65–90',smallNote:'$5,000 cap for consumer/medical-debt claims.'},
{code:'VA',name:'Virginia',privacy:'inforce',law:'Virginia Consumer Data Protection Act',gpc:false,recording:'one',recNote:'',smallLimit:5000,smallFee:'~$46–55',smallNote:'General District Court small claims division.'},
{code:'WA',name:'Washington',privacy:'none',law:'',gpc:false,recording:'all',recNote:'All-party (RCW 9.73.030); a recorded announcement can count as consent.',smallLimit:10000,smallFee:'~$35–50',smallNote:'$5,000 limit for businesses/others.'},
{code:'WV',name:'West Virginia',privacy:'none',law:'',gpc:false,recording:'one',recNote:'',smallLimit:20000,smallFee:'~$30–70',smallNote:'Magistrate Court.'},
{code:'WI',name:'Wisconsin',privacy:'none',law:'',gpc:false,recording:'one',recNote:'',smallLimit:10000,smallFee:'~$94–132',smallNote:'Limit rises to $15,000 Jan 1, 2027; lower cap for some tort claims.'},
{code:'WY',name:'Wyoming',privacy:'none',law:'',gpc:false,recording:'one',recNote:'',smallLimit:6000,smallFee:'~$10',smallNote:'Circuit Court; verify fee with clerk.'}
];
if(typeof module!=='undefined')module.exports={STC_STATES:STC_STATES};
