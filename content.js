/* Starve the Chain — content data
   Standalone, FREE, on-device opt-out / junk-mail / TCPA-evidence helper.
   Plain-English information and templates only. This is NOT legal advice,
   NOT a law firm, and NOT a service that submits anything for you.
   You review, edit, and submit every opt-out, letter, and claim yourself.
   Lesson baked in (DoNotPay / FTC): never claim a tool does the legal work
   for you, never charge for free government opt-outs, never fake it. */
"use strict";

var STC_GUIDES = [
  {
    id: "passwords-2fa", title: "Passwords, passkeys & 2FA", icon: "🔑",
    intro: "One reused password is the master key scammers and data brokers love. A free password manager plus a second step at sign-in closes most of that door.",
    why: "Breaches leak passwords, then bots try them everywhere (credential stuffing). Unique passwords + 2FA/passkeys mean one leak does not unlock your bank, email, or phone account.",
    items: [
      { id: "bitwarden", text: "Install Bitwarden (free tier) and move passwords into it", detail: "Bitwarden's free plan covers unlimited passwords on unlimited devices for one person. Create a long master passphrase you do not reuse anywhere, write its recovery info down offline, then let Bitwarden generate a different 16+ character password for every site. Start with email, bank, phone carrier, and Apple/Google account.", url: "https://bitwarden.com/" },
      { id: "email-first", text: "Protect email first — it resets everything else", detail: "Whoever controls your email can reset most other accounts. Give it a unique password, turn on 2FA/passkey, and check its recovery phone/address and forwarding rules for anything you did not add." },
      { id: "passkeys", text: "Turn on passkeys where offered", detail: "A passkey signs you in with your face, fingerprint, or device PIN instead of a typed password, and it will not work on a look-alike phishing site. Look in account security settings for 'passkey' on Google, Apple, Microsoft, Amazon, PayPal, and your bank. Keep a backup sign-in method until you are comfortable." },
      { id: "authenticator", text: "Use an authenticator app for 2FA codes", detail: "Authenticator codes (Bitwarden Authenticator, Aegis on Android, Apple/Google built-in options) beat text-message codes because SIM-swap scammers cannot intercept them as easily. When you set one up, save the backup/recovery codes offline — losing them can lock you out." },
      { id: "sms-2fa", text: "If only text codes are offered, still turn them on", detail: "Text 2FA is weaker than an app or passkey, but far better than nothing. Also ask your carrier for a port-out / SIM-change PIN so your number cannot be moved without it." },
      { id: "no-reuse", text: "Never reuse your email, bank, or carrier password", detail: "Reuse is the real danger, not complexity alone. A long unique passphrase you store in the manager beats a short clever one you recycle." }
    ],
    gotchas: [
      "A password manager is only as safe as its master passphrase — do not store that passphrase in a note on the same phone unprotected.",
      "Do not type passwords or codes into links from texts/emails. Open the app or type the site yourself.",
      "Free tiers change. Check what is free today before paying anyone; this app never charges for this."
    ]
  },
  {
    id: "breach-check", title: "Check if you were in a data breach", icon: "🕵️",
    intro: "Two free checks tell you if your email or saved passwords showed up in known leaks — and what to do next depends on the result.",
    why: "Breach data fuels spam, phishing that knows your name/address, and account takeovers. Knowing which account leaked tells you which password to change first.",
    items: [
      { id: "hibp", text: "Check each email at haveibeenpwned.com", detail: "Type the address yourself (do not follow a link in a message). Enter each email you use or used. 'No pwnage found' means not in the breaches loaded there — good, not a guarantee. A hit lists the site, date, and what leaked (email, password, phone, address, etc.). You can sign up there for future breach alerts.", url: "https://haveibeenpwned.com/" },
      { id: "google-checkup", text: "Run Google Password Checkup for saved passwords", detail: "If you save passwords in Chrome/Google, Password Checkup flags passwords that are leaked, reused, or weak. Change flagged ones starting with email and banking. Apple users: Settings > Passwords > Security Recommendations does a similar job.", url: "https://passwords.google.com/checkup" },
      { id: "if-password-leaked", text: "If a password leaked: change it everywhere it was reused", detail: "Change that site first, then every other account sharing that password. Turn on 2FA/passkey. Watch for password-reset emails you did not request." },
      { id: "if-ssn-financial", text: "If SSN, card, or bank data leaked: freeze and monitor", detail: "Place a free credit freeze with Equifax, Experian, and TransUnion (plus ChexSystems/Innovis — see glossary), watch statements, and use IdentityTheft.gov for a step-by-step recovery plan if money or identity is actually misused.", url: "https://www.identitytheft.gov/" },
      { id: "if-clean", text: "If results are clean: still lock the basics", detail: "Clean today does not mean clean forever. Unique passwords, 2FA, a credit freeze, and breach alerts are cheap insurance. Recheck after any breach headline naming a company you use." }
    ],
    gotchas: [
      "Have I Been Pwned only holds breaches loaded into it — many breaches are never loaded or never discovered.",
      "Never enter your actual password into a random 'breach checker' from an ad. HIBP's password check is designed not to send the full password; copycat sites may steal it.",
      "A breach hit does not by itself prove who is calling/texting you now. Do not accuse a caller based only on a breach list."
    ]
  },
  {
    id: "location-data", title: "Stop your phone selling your location", icon: "📍",
    intro: "Apps, ad IDs, cars, and brokers turn 'where you go' into a product. You can cut most of it in settings you already own.",
    why: "Precise location reveals home, work, doctor, worship, and routines. Location brokers have sold data tied to sensitive places; turning off needless access shrinks that trail.",
    items: [
      { id: "ios-location", text: "iPhone: audit Location Services", detail: "Settings > Privacy & Security > Location Services. Set most apps to Never or While Using, turn Precise Location off unless navigation truly needs it, and review System Services (e.g. Significant Locations) at the bottom." },
      { id: "android-location", text: "Android: audit app location permissions", detail: "Settings > Location > App location permissions (wording varies). Set apps to Don't allow or Only while in use, turn off precise location where offered, and review Location History / Timeline and Wi-Fi/Bluetooth scanning under Location services." },
      { id: "app-permissions", text: "Trim other permissions while you are there", detail: "Microphone, camera, contacts, photos, and notifications should be off for apps that do not need them. A flashlight or coupon app does not need your contacts or always-on location." },
      { id: "ad-id", text: "Reset / delete your advertising ID", detail: "Android: Settings > Privacy > Ads > Delete advertising ID. iPhone: Settings > Privacy & Security > Tracking — turn off Allow Apps to Request to Track, and review per-app tracking. This breaks some ad profiles; it does not delete broker files already sold." },
      { id: "broker-location", text: "Opt out of location-data brokers too", detail: "Settings stop new collection from your phone; brokers may already hold old trails. Use this app's broker opt-outs/deletion letters, turn on Global Privacy Control in your browser, and repeat periodically — brokers relist." },
      { id: "car-apps", text: "Check your car and car apps", detail: "Connected-car apps and infotainment may collect location, driving, and voice data and share it with insurers/brokers. In the car and the maker's app/privacy portal, look for data-sharing, driver-score, and location toggles and turn off what you do not use. Ask the maker how to delete collected data. If you sell the car, factory-reset it and remove it from your account." }
    ],
    gotchas: [
      "Weather, maps, rides, and emergency features need some location — While Using + approximate is often enough.",
      "Deleting an app does not delete data it already sent. Ask the company to delete it (see state-rights guide).",
      "A VPN hides your IP address from sites; it does not stop an app with location permission from reporting GPS."
    ]
  },
  {
    id: "smart-tv", title: "Smart TV snooping (ACR) off", icon: "📺",
    intro: "Many smart TVs use Automatic Content Recognition (ACR) to recognize what you watch — including cable, discs, and games — and sell viewing data.",
    why: "ACR turns your living room into a ratings panel you never joined. Turning it off, plus taming voice assistants and the network, keeps viewing private.",
    items: [
      { id: "samsung", text: "Samsung: turn off Viewing Information Services", detail: "Settings > General (or All Settings) > Privacy > Terms & Privacy / Privacy Choices — turn off Viewing Information Services and Interest-Based Ads / voice recognition where shown. Menu names vary by year; search Settings for 'viewing' and 'privacy'." },
      { id: "lg", text: "LG: turn off Live Plus / viewing data", detail: "Settings > General > System (or Additional Settings) > Live Plus — turn it off. Also review Settings > General > Privacy / User Agreements and ad/voice options." },
      { id: "roku", text: "Roku: limit ad tracking and ACR (Smart TV Experience)", detail: "Settings > Privacy > Advertising — check Limit Ad Tracking and reset the ad ID. On Roku TVs also check Settings > Privacy > Smart TV Experience / Use info from TV inputs and turn it off." },
      { id: "firetv", text: "Fire TV: turn off data collection toggles", detail: "Settings > Preferences > Privacy Settings — turn off Device Usage Data, Collect App Usage Data, and Interest-Based Ads where shown. Review Alexa voice-recording settings in the Alexa app." },
      { id: "vizio", text: "Vizio: turn off Viewing Data (SmartCast)", detail: "Menu > System > Reset & Admin (or Privacy) — turn Viewing Data off. Also review ad/voice options. Vizio settled with regulators in the past over viewing-data collection, which is why this toggle matters." },
      { id: "voice", text: "Voice assistants: mute, review, delete recordings", detail: "Use the TV/remote mic mute when you do not use voice. In the maker's account (Amazon Alexa, Google, Samsung/LG account) review and delete voice history and turn off human review / improve-services sharing where offered." },
      { id: "guest-network", text: "Put TVs and gadgets on a router guest network", detail: "A guest/IoT network keeps a compromised TV or camera from reaching your computer, phone, and files. Keep your main devices on the main network with a strong Wi-Fi password; update router firmware." }
    ],
    gotchas: [
      "Menu names change with updates — if a path above is not exact, search the TV's Settings for privacy, viewing, ads, and voice.",
      "Turning off ACR may disable recommendations/voice features. That trade is the point; you can turn a single feature back on if you miss it.",
      "Streaming apps still know what you watch inside their own app. Review each app's privacy/ad settings too."
    ]
  },
  {
    id: "child-privacy", title: "Kids' privacy: school, games & credit", icon: "🧒",
    intro: "Children cannot consent like adults, and their clean credit files are prime identity-theft targets. A few parent moves go a long way.",
    why: "Kids' data is collected by apps, games, schools, and photos parents post. A child credit freeze can stop loans being opened in a child's name years before anyone checks.",
    items: [
      { id: "coppa", text: "Know COPPA in plain English", detail: "The federal Children's Online Privacy Protection Act generally requires sites/apps aimed at kids under 13 (or that know a user is under 13) to get verifiable parental consent before collecting personal information, and to let parents review/delete it. If an app collects a child's voice, photo, location, or chat without that, you can ask for deletion and report it to the FTC." },
      { id: "school-ferpa", text: "School data and FERPA", detail: "FERPA gives parents rights over education records at schools receiving federal funds: inspect records, ask to correct errors, and generally consent before disclosure, with exceptions. Ask the school what ed-tech apps it uses, what student data they collect, and how to opt out of directory-information sharing and non-essential apps." },
      { id: "child-freeze", text: "Freeze your child's credit (free)", detail: "Parents/guardians can request a protected-consumer credit freeze for a child under 16 at Equifax, Experian, and TransUnion. It is free, does not hurt a credit score, and can be lifted later. Expect to mail proof of your ID, the child's ID/birth certificate, and your authority — send copies, keep originals, use tracked mail." },
      { id: "sharenting", text: "Sharenting: post less identifying detail", detail: "Avoid full name + birthdate + school + location together, school uniforms/house numbers in photos, and real-time 'we are away' posts. Check who can see posts; strangers and brokers scrape public photos." },
      { id: "gaming", text: "Gaming and chat settings", detail: "Use child accounts with age gates, turn off open voice/text chat with strangers, location, and in-game purchases, and review friend lists. Teach kids: no real name, school, address, photos, or passwords in chat — even if someone claims to be a friend or moderator." }
    ],
    gotchas: [
      "A child freeze takes paperwork and time; start before there is a problem, and keep the PINs/letters safe for when they turn 18.",
      "Age gates only work if the birthdate entered is honest. A child account with an adult birthdate loses those protections.",
      "School-required tools may have no real opt-out without an alternative — ask what the alternative is, in writing."
    ]
  },
  {
    id: "deceased", title: "Stop mail & data for someone who died", icon: "🕊️",
    intro: "Junk mail and broker listings for a deceased loved one are painful and can enable identity theft. You can shut most of it down, step by step.",
    why: "Deceased people's identities are targeted because no one is watching statements. Credit-bureau death notices, broker removal, and mail suppression protect the estate and the family.",
    items: [
      { id: "credit-bureaus", text: "Notify the credit bureaus", detail: "Send each bureau (Equifax, Experian, TransUnion) a copy of the death certificate and ask for a deceased alert / file block so new credit cannot be opened. One bureau may notify the others, but confirming all three is safer. Also consider ChexSystems for bank accounts." },
      { id: "dma-deceased", text: "DMAchoice deceased removal", detail: "The Data & Marketing Association's DMAchoice lets you register a deceased person to reduce marketing mail. There may be a small processing fee for some DMAchoice services — check the current amount on the official site before paying anyone else.", url: "https://www.dmachoice.org/" },
      { id: "catalogchoice", text: "CatalogChoice for catalogs", detail: "CatalogChoice (free) lets you opt a name/address out of many catalog and junk-mail lists. Add the deceased person's name exactly as it appears on the mail.", url: "https://www.catalogchoice.org/" },
      { id: "broker-removal", text: "Remove broker / people-search listings", detail: "Use this app's deceased-removal letter for data brokers and people-search sites. Attach only what is needed (often a death-certificate copy or obituary link); do not send the deceased person's full SSN to a broker that does not already need it to match a file." },
      { id: "usps", text: "USPS and mail at the address", detail: "Tell the local post office, file a change-of-address only if you are the authorized executor/administrator, and write 'Deceased — return to sender' on marketing mail for a while. Ask frequent senders directly to suppress the name (see junk-sender letter)." },
      { id: "social", text: "Social accounts: memorialize or remove", detail: "Facebook/Instagram, Google, Apple, and others have deceased-user processes: memorialization, legacy contact, or removal with proof of death and your authority. Decide as a family first; memorialized accounts usually cannot be logged into." }
    ],
    gotchas: [
      "Keep a folder of death-certificate copies, your authority documents, and every confirmation. You will reuse them.",
      "Some mail is estate/legal mail — do not suppress or discard anything that looks like tax, court, bank, or insurance mail without checking.",
      "Removal takes weeks to months and old lists keep circulating. Repeat the big ones if mail returns."
    ]
  },
  {
    id: "spam-texts", title: "Spam texts: report, filter, don't feed them", icon: "💬",
    intro: "Forward junk texts to 7726, turn on your phone/carrier filters, and know when STOP helps and when it hurts.",
    why: "Spam texts are cheap for scammers and train carrier filters when reported. Replying to a scammer confirms your number is live.",
    items: [
      { id: "7726", text: "Forward spam texts to 7726 (SPAM)", detail: "7726 is the carrier shortcode that spells SPAM. Forward/copy the message to 7726 without tapping its links; your carrier may reply asking for the sender's number — send that number. It is free on major U.S. carriers and helps block the campaign for others." },
      { id: "carrier-filters", text: "Turn on carrier spam filters", detail: "AT&T ActiveArmor, T-Mobile Scam Shield, and Verizon Call Filter (names/tiers vary) can flag/block spam calls and texts. Check your carrier app for the free tier first; do not pay a random app that promises to stop all spam." },
      { id: "ios-unknown", text: "iPhone: filter unknown senders", detail: "Settings > Messages > Filter Unknown Senders separates texts from people not in contacts. In a junk thread, use Report Junk / Delete and Report Junk when shown. Never tap links to 'verify' an account." },
      { id: "android-unknown", text: "Android: spam protection in Messages", detail: "Google Messages > Settings > Spam protection (enable), and long-press a junk thread > Block > Report spam. Other messaging apps have similar block/report options." },
      { id: "stop-legit-vs-scam", text: "STOP: legit sender yes, scammer no", detail: "For a real company you once dealt with (store, bank alerts you signed up for), replying STOP usually ends texts and creates a record. For obvious scams, unknown senders, or spoofed numbers, do NOT reply STOP, do not tap links, and do not call back — report to 7726, block, and delete. Replying tells a scammer a human is there." },
      { id: "evidence", text: "Keep evidence if it might matter", detail: "Screenshot the text with the sender number/shortcode, date, and time before deleting, and note whether you ever gave that sender permission. That record matters for complaints and any TCPA claim." }
    ],
    gotchas: [
      "Blocking one number rarely stops a campaign — scammers rotate and spoof numbers. Filters + 7726 reports work at network level.",
      "A text that knows your name, bank, or package is not proof it is real. Contact the company through its app or the number on your card.",
      "Shortcodes (5–6 digit senders) are often legit alerts; still verify unexpected money/account texts independently."
    ]
  },
  {
    id: "masked-email", title: "Masked email: never give out your real inbox", icon: "🎭",
    intro: "A masked (alias) email forwards to your real inbox but can be switched off when it starts getting spam — and tells you who leaked it.",
    why: "Your real email is the key to password resets and a permanent identifier brokers trade. One mask per store/site contains leaks.",
    items: [
      { id: "apple-hide", text: "Apple Hide My Email (iCloud+)", detail: "With iCloud+, Apple can generate a random @icloud.com relay address when you sign up in Safari/apps or in Settings > your name > iCloud > Hide My Email. Mail forwards to you; deactivate a mask to cut that sender off. Requires a paid iCloud+ plan — check current pricing." },
      { id: "firefox-relay", text: "Firefox Relay (free masks)", detail: "Mozilla's Firefox Relay gives free email masks (5 free at last check; premium adds more) that forward to your real address. Create a mask per site, label it, and disable it if spam starts.", url: "https://relay.firefox.com/" },
      { id: "duck-email", text: "DuckDuckGo Email Protection (@duck.com)", detail: "Free forwarding that strips hidden trackers and lets you create a personal @duck.com address plus unlimited private aliases on the fly. Sign up in the DuckDuckGo browser/app or extension, then at duckduckgo.com/email.", url: "https://duckduckgo.com/email" },
      { id: "plus-addressing", text: "Plus-addressing: useful, but weak", detail: "you+store@gmail.com (supported by Gmail and some providers) helps filter and spot leaks, but it reveals your real address — anyone can strip the +tag and mail you directly, and some sites reject + addresses. Use it for sorting, not as a true mask." },
      { id: "which-where", text: "Use masks smartly", detail: "Use a unique mask for shopping, newsletters, and one-off signups. Keep your real email (or a dedicated one) for banking, government, medical, and account recovery, and store which mask belongs to which account in your password manager." }
    ],
    gotchas: [
      "If you lose access to the forwarding inbox, masks forward to nowhere. Protect that inbox first.",
      "Some sites reject mask domains. That is a reason to shop elsewhere or use a different mask, not to hand over your main email lightly.",
      "Replying from a mask may reveal your real address unless the service supports masked replies — check before replying to a stranger."
    ]
  },
  {
    id: "google-results", title: "Remove your info from Google results", icon: "🔎",
    intro: "Google's Results About You tool can remove search results showing your phone, email, or home address. It hides the result — it does not delete the page.",
    why: "People-search sites rank high on Google. Removing the result cuts the easiest path strangers use to find your address and phone.",
    items: [
      { id: "results-about-you", text: "Open Results About You", detail: "Go to myactivity.google.com/results-about-you while signed in to your Google account. Add the name, address, phone, and email variations you want Google to watch for, and turn on notifications for new results.", url: "https://myactivity.google.com/results-about-you" },
      { id: "request-removal", text: "Request removal of each result", detail: "When Google finds a result, open it, choose Request to remove / the three-dot menu on the search result, and select the personal-info reason that fits (phone, email, address, etc.). You may need to confirm the info is yours. Repeat for each URL and each variation of your name/address." },
      { id: "also-source", text: "Also opt out at the source site", detail: "Google removal hides the listing in Google Search only. The broker page still exists and may appear on Bing, DuckDuckGo, or direct visits. Use this app's broker opt-out for the source site itself." },
      { id: "limits", text: "Know the limits", detail: "Google generally will not remove results it considers public-record, newsworthy, or from government/professional listings, and removal is from Google Search — not the whole internet. New listings appear over time; leave notifications on and recheck." }
    ],
    gotchas: [
      "Removing a result is not deleting the page. Anyone with the direct link can still open it until the source removes it.",
      "Do not pay a company for this free Google tool. If a site demands ID upload to remove you, weigh the risk (see FAQ) and prefer the least ID possible.",
      "Check name variations: maiden names, misspellings, old addresses, and 'Jr/Sr' forms each need their own watch/removal."
    ]
  },
  {
    id: "state-rights-howto", title: "State privacy rights: opt out, delete, appeal", icon: "⚖️",
    intro: "Many states now give residents rights to opt out of data sales/targeted ads and to ask companies to delete their data. Exact rights depend on your state and the company.",
    why: "A sale opt-out plus a deletion request is stronger than a broker's marketing opt-out alone — and some signals, like GPC, must be honored by law in some states.",
    items: [
      { id: "sale-optout", text: "Find the 'Do Not Sell or Share' / 'Your Privacy Choices' link", detail: "Look in the site footer or privacy policy for Do Not Sell or Share My Personal Information, Your Privacy Choices, or a cookie/privacy-choices icon. Submit the opt-out yourself, screenshot the confirmation, and note the date. You should not need an account just to opt out of sale." },
      { id: "gpc", text: "Turn on Global Privacy Control (GPC)", detail: "GPC is a browser signal that tells every site you visit: do not sell/share my data. Brave and DuckDuckGo send it by default; Firefox has it in settings; extensions like Privacy Badger can add it. Several states (including California, Colorado, Connecticut, New Jersey) have said GPC must be treated as a binding opt-out. Learn more at globalprivacycontrol.org.", url: "https://globalprivacycontrol.org/" },
      { id: "deletion", text: "Ask for deletion — in writing", detail: "Use the company's privacy-request form or the state-privacy-deletion letter in this app. Ask them to delete personal information they hold about you and to direct service providers/contractors to delete it, with any legal exceptions explained in their reply. Keep the confirmation number and date; many laws set a response window (often 45 days, extendable)." },
      { id: "verify-minimum", text: "Verify with the minimum", detail: "Companies may verify you are who you claim, but they should not demand excessive ID for an opt-out. Offer the email/phone/address already in their file first. Never send a full SSN or a photo of your driver's license to a broker just to be removed unless you have weighed that risk and trust the recipient." },
      { id: "appeal", text: "If they refuse, appeal — then complain", detail: "Many state laws give a right to appeal a denied request. Reply asking for the appeal process and the specific legal reason for denial, keep it factual, and if still refused, complain to your state attorney general's consumer/privacy division with your paper trail. This is general information, not legal advice." }
    ],
    gotchas: [
      "Rights vary by state, company size, and data type; financial, health, employment, and public-record data often have separate rules/exceptions.",
      "Opting out of sale does not delete data, and deletion does not stop future collection if you sign up again. Do both, and use masked email.",
      "California residents also have a one-stop broker deletion system (DROP) rolling out — check the California Privacy Protection Agency for current status and eligibility."
    ]
  },
  {
    id: "recording-howto", title: "Recording calls: one-party vs all-party", icon: "🎙️",
    intro: "Whether you may record a call without telling the other side depends on state (and sometimes federal) wiretapping law. Plain-English basics only — not legal advice.",
    why: "A recording can be strong evidence of a robocall pitch, a do-not-call request, or a threat. An unlawful recording can create liability and may be unusable.",
    items: [
      { id: "one-party", text: "One-party consent states", detail: "In most states, only one person on the call needs to consent to recording — and that can be you, if you are a party to the call. Federal law is also generally one-party. You still may not record calls you are not part of by planting a device." },
      { id: "all-party", text: "All-party (often called two-party) consent states", detail: "A minority of states — commonly listed examples include California, Florida, Illinois, Maryland, Massachusetts, Montana, Nevada, New Hampshire, Pennsylvania, and Washington — generally require everyone on the call to consent, with details and exceptions that vary. Lists change and courts interpret them; check current law for your state before relying on any list, including this one." },
      { id: "cross-state", text: "Cross-state calls: assume the stricter rule", detail: "If you and the other party are in different states, it may be unclear which state's law a court would apply. The safer course is to follow the stricter (all-party) rule whenever either end might be in an all-party state, or you do not know where the caller is." },
      { id: "announce", text: "Safer: announce it", detail: "Saying 'I'm recording this call for my records' at the start, and continuing only if they stay on the line, avoids most consent fights and often makes telemarketers behave. Note the date/time and keep the original file unedited." },
      { id: "evidence-notes", text: "Pair recordings with notes", detail: "Write down the number shown, company named, what was pitched, whether you said 'do not call,' and the date/time. Screenshots of call logs plus notes can matter even without audio." }
    ],
    gotchas: [
      "This guide is general information, not legal advice. Recording law has exceptions (e.g. crime, threats, business extensions) and penalties — ask a lawyer in your state for advice about your situation.",
      "Do not edit recordings you may rely on. Keep originals, back them up, and note how you made them.",
      "A caller saying 'this call may be recorded' is their notice to you; it does not automatically settle your right to record them in an all-party state — announcing yours is still safer."
    ]
  },
  {
    id: "settlement-howto", title: "Settling a telemarketing claim yourself", icon: "🤝",
    intro: "Many TCPA/do-not-call disputes settle without court. Basics only, not legal advice — you decide, you sign, you submit.",
    why: "A clear written demand with evidence often gets a company's attention cheaper than filing suit. A sloppy settlement can waive more than you meant or create tax/ID risk.",
    items: [
      { id: "demand", text: "Send a short, factual demand", detail: "Identify yourself, the number called, dates/times, what happened (robocall, prerecorded voice, texts, calls after do-not-call), the law you believe applies in plain terms, and what you want (payment amount, stop contacting you, delete/suppress your number). Attach a call log/screenshots. Use the short tcpa-demand template as a starting point and edit it to be true." },
      { id: "negotiate", text: "Negotiate basics", detail: "Expect a low first offer or a denial ('we had consent,' 'wrong number,' 'our vendor did it'). Ask them to produce the consent record they claim. Decide your walk-away number before you talk, keep communications in writing where possible, and do not threaten things you will not do." },
      { id: "written", text: "Get it in a written agreement before you release claims", detail: "The agreement should state the amount, who pays, by when, how, that they will stop/suppress contact, what claims you are releasing (narrowly, for the calls at issue), and confidentiality/non-disparagement terms if any — read those carefully. Do not sign a broad release for a small payment without understanding it." },
      { id: "1099-ssn", text: "Tax forms and SSN caution", detail: "Companies often ask for a W-9 and may issue a Form 1099 if they pay you more than $600 in a year. That can make the payment taxable income — keep records and ask a tax professional how it applies to you. Giving your SSN has identity-theft risk: confirm who is asking, why, and how it will be stored; ask whether they can pay without it, use an EIN if you legitimately have one for this purpose, and never email a full SSN unencrypted to an unverified address." },
      { id: "payment", text: "Payment methods", detail: "Prefer traceable payment (check, ACH, or a payment app you control) with the agreement referencing it. Do not pay them a 'processing fee,' do not accept overpayment-and-refund schemes, and do not give bank login credentials. Wait for funds to clear before dismissing anything you filed." }
    ],
    gotchas: [
      "Not legal or tax advice. Deadlines (statutes of limitation), consent defenses, and arbitration clauses in contracts you signed can change everything — a consumer lawyer can review, often with a free consult.",
      "Never invent calls, dates, or damages. Exaggeration destroys credibility and can create legal exposure.",
      "A settlement with one company does not stop other callers, spoofed scams, or the same lead being resold. Keep your evidence and suppression requests going."
    ]
  },
  {
    id: "small-claims-howto", title: "Small claims court, step by step", icon: "🏛️",
    intro: "Small claims is built for people without lawyers, but you still must name the right defendant, serve them correctly, prove your case, and collect if you win. General information, not legal advice.",
    why: "For a clear TCPA/do-not-call claim against an identifiable company, filing (or credibly preparing to file) is often what makes settlement real.",
    items: [
      { id: "identify-defendant", text: "Identify the real defendant", detail: "The name in the pitch may be a brand, a lead buyer, or a shell. Note the callback number, website, payment name, and any company named on the call. Search your Secretary of State business database for the legal entity name and status. Suing the wrong name wastes filing fees." },
      { id: "registered-agent", text: "Find the registered agent", detail: "Most companies must list a registered agent for service of process in each state where they do business. The Secretary of State record usually shows the agent's name/address. That is who you serve, not a call-center PO box." },
      { id: "file-serve", text: "File and serve correctly", detail: "Check your local court's small-claims limit, forms, fees (fee waivers may exist), and where to file (usually where you live or where the defendant does business — rules vary). Serve exactly as the court instructs (often certified mail by the clerk, sheriff, or process server) and keep proof of service. Bad service can get the case dismissed." },
      { id: "hearing", text: "Prepare for the hearing like a story with exhibits", detail: "Bring ID, the filed papers, proof of service, a one-page timeline, call/text logs, screenshots, recordings (with a way to play them), your do-not-call registration proof, and copies for the judge and the other side. Be brief, factual, and polite; judges decide credibility fast." },
      { id: "collect", text: "Winning is not collecting — plan for that", detail: "A judgment is a court order that they owe you; collecting can require waiting out an appeal period, then garnishment, bank levy, or liens under state rules, each with forms and fees. Some defendants are judgment-proof or vanish. Weigh that before spending time and money, and consider whether a settlement paid now beats a judgment you must chase." }
    ],
    gotchas: [
      "Limits, deadlines, service rules, and whether companies must send a lawyer vary by state/court. Read your court's self-help page first.",
      "Arbitration clauses or a prior settlement/release may block court. Check contracts with that company.",
      "Do not miss the hearing or filing deadlines. Default judgments can be entered against whoever does not show — including you."
    ]
  }
];

var STC_LETTERS = [
  {
    id: "broker-deletion", title: "Data broker: delete & do not sell my info",
    when: "A people-search site or data broker lists you. Send it yourself via their form/email/mail; keep proof.",
    body: "[TEMPLATE — not legal advice. Edit every bracket, delete this line before sending, and submit it yourself.]\n\n[YOUR FULL NAME]\n[YOUR MAILING ADDRESS]\n[YOUR EMAIL]\n[DATE]\n\nTo: [BROKER NAME], Privacy / Opt-Out Department\n[BROKER ADDRESS OR EMAIL]\n\nRe: Request to delete my personal information and opt out of sale/sharing\n\nHello,\n\nI am requesting that you delete the personal information you hold about me and opt me out of any sale or sharing of my personal information, including for targeted advertising.\n\nName(s) to remove: [FULL NAME AND VARIATIONS]\nAddress(es) listed: [CURRENT AND FORMER ADDRESSES SHOWN]\nPhone(s) listed: [PHONE NUMBERS SHOWN]\nEmail(s) listed: [EMAILS SHOWN]\nListing URL(s): [PASTE THE PROFILE URL(S)]\n\nPlease also direct your service providers and contractors to delete my information, suppress my identifiers so I am not re-added from the same sources, and confirm in writing when this is done. If you claim an exception allows you to keep any of it, please identify the specific information and the legal basis.\n\nI am providing only the identifiers above so you can locate the record. Please do not use them for marketing.\n\nThank you,\n[YOUR NAME]"
  },
  {
    id: "company-dnc-demand", title: "Company: put me on your do-not-call list",
    when: "A specific company keeps calling/texting. A company-specific do-not-call request is separate from the national registry.",
    body: "[TEMPLATE — not legal advice. Edit every bracket, delete this line before sending, and submit it yourself.]\n\n[YOUR FULL NAME]\n[YOUR MAILING ADDRESS]\n[DATE]\n\nTo: [COMPANY LEGAL NAME]\n[COMPANY ADDRESS]\n\nRe: Company-specific do-not-call request for [YOUR PHONE NUMBER]\n\nHello,\n\nPut [YOUR PHONE NUMBER] on your internal do-not-call list and stop telemarketing calls and texts to me. I am revoking any prior consent to receive marketing calls or texts at this number.\n\nRecent contact: [DATE/TIME, NUMBER SHOWN, WHAT WAS PITCHED — repeat as needed]\n\nPlease confirm in writing that my number has been added to your do-not-call list, and tell me the name of any vendor that called on your behalf.\n\nThank you,\n[YOUR NAME]\n[YOUR PHONE NUMBER]"
  },
  {
    id: "junk-sender-removal", title: "Junk-mail sender: remove this name/address",
    when: "Catalogs, coupons, or solicitations keep arriving from one sender.",
    body: "[TEMPLATE — not legal advice. Edit every bracket, delete this line before sending, and submit it yourself.]\n\n[YOUR FULL NAME]\n[YOUR MAILING ADDRESS]\n[DATE]\n\nTo: [SENDER NAME], Mailing List / Privacy Department\n[SENDER ADDRESS FROM THE MAIL PIECE]\n\nRe: Remove from mailing list — [NAME AS PRINTED ON THE MAIL]\n\nHello,\n\nPlease remove the following name and address from your mailing list and from any lists you rent, sell, or share:\n\n[NAME EXACTLY AS PRINTED]\n[ADDRESS EXACTLY AS PRINTED]\nCustomer/source code on the mail piece (if any): [CODE]\n\nPlease suppress this name/address so it is not re-added, and confirm in writing. I understand mail already in production may still arrive for a few weeks.\n\nThank you,\n[YOUR NAME]"
  },
  {
    id: "deceased-removal", title: "Deceased loved one: remove & suppress",
    when: "Brokers, catalogs, or marketers keep listing/mailing someone who has died.",
    body: "[TEMPLATE — not legal advice. Edit every bracket, delete this line before sending, and submit it yourself.]\n\n[YOUR FULL NAME]\n[YOUR MAILING ADDRESS]\n[YOUR EMAIL]\n[DATE]\n\nTo: [COMPANY/BROKER NAME], Privacy Department\n[COMPANY ADDRESS OR EMAIL]\n\nRe: Deceased-person removal for [DECEASED PERSON'S FULL NAME]\n\nHello,\n\nI am writing to request removal and suppression of records for my [RELATIONSHIP], [DECEASED PERSON'S FULL NAME], who died on [DATE OF DEATH].\n\nName/address as listed or mailed: [NAME AND ADDRESS AS SHOWN]\nListing URL (if any): [URL]\n\nPlease delete this person's profile/personal information, remove them from marketing lists, suppress the identifiers so the record is not re-created, and confirm in writing. I can provide a copy of the death certificate or an obituary if you tell me exactly what you require and why. Please do not request a full Social Security number unless it is legally required to locate the file.\n\nThank you for handling this promptly and respectfully,\n[YOUR NAME]"
  },
  {
    id: "previous-resident", title: "Previous resident / 'current resident' mail",
    when: "Mail keeps coming for someone who moved out, or addressed to 'Current Resident' from a sender you want stopped.",
    body: "[TEMPLATE — not legal advice. Edit every bracket, delete this line before sending, and submit it yourself.]\n\n[YOUR FULL NAME]\n[YOUR MAILING ADDRESS]\n[DATE]\n\nTo: [SENDER NAME], Mailing List Department\n[SENDER ADDRESS]\n\nRe: Previous resident at [YOUR ADDRESS] — update your records\n\nHello,\n\nMail addressed to [PREVIOUS RESIDENT NAME / 'CURRENT RESIDENT'] at [YOUR FULL ADDRESS] keeps arriving. That person no longer lives at this address [as of APPROXIMATE DATE, if known].\n\nPlease remove/suppress that name at this address from your mailing list and any lists you rent, sell, or share, and do not substitute my name. Source/customer code on the mail piece: [CODE, if any].\n\nPlease confirm in writing. Thank you,\n[YOUR NAME]"
  },
  {
    id: "state-privacy-deletion", title: "State privacy request: opt out of sale + delete",
    when: "Exercising state privacy rights with a company. Rights and deadlines vary by state — check yours.",
    body: "[TEMPLATE — not legal advice. Edit every bracket, delete this line before sending, and submit it yourself.]\n\n[YOUR FULL NAME]\n[YOUR MAILING ADDRESS]\n[YOUR EMAIL]\n[DATE]\n\nTo: [COMPANY LEGAL NAME], Privacy Rights Department\n[COMPANY PRIVACY EMAIL/ADDRESS]\n\nRe: Privacy request — opt out of sale/sharing and deletion\n\nHello,\n\nI am a resident of [YOUR STATE]. I am exercising my privacy rights to:\n\n1. Opt out of the sale and sharing of my personal information, including for cross-context targeted advertising; and\n2. Delete the personal information you hold about me, and direct your service providers/contractors to delete it.\n\nIdentifiers to locate my records: [NAME, EMAIL, PHONE, ADDRESS, ACCOUNT NUMBER IF ANY — only what is needed]\n\nPlease confirm receipt, tell me if you need specific additional information to verify this request and why, and respond within the time my state law requires. If you deny any part, please state the specific legal basis and how to appeal your decision.\n\nThank you,\n[YOUR NAME]"
  },
  {
    id: "charity-removal", title: "Charity: stop mail/calls, do not share my name",
    when: "A charity (or its fundraiser) mails/calls repeatedly. Charities are often exempt from do-not-call rules, but most honor removal requests.",
    body: "[TEMPLATE — not legal advice. Edit every bracket, delete this line before sending, and submit it yourself.]\n\n[YOUR FULL NAME]\n[YOUR MAILING ADDRESS]\n[DATE]\n\nTo: [CHARITY NAME], Donor Services / Privacy\n[CHARITY ADDRESS]\n\nRe: Remove me from mail and phone solicitation\n\nHello,\n\nPlease remove me from your mail and telephone solicitation lists, and do not rent, sell, trade, or share my name and address with other organizations.\n\nName/address as mailed: [NAME AND ADDRESS EXACTLY AS PRINTED]\nPhone to stop calling: [YOUR PHONE NUMBER]\nDonor/source code (if any): [CODE]\n\n[OPTIONAL: I will contact you directly if I wish to give in the future.]\n\nPlease confirm in writing that this has been done, including with any professional fundraiser acting for you.\n\nThank you,\n[YOUR NAME]"
  },
  {
    id: "tcpa-demand", title: "Short TCPA / do-not-call demand",
    when: "An identifiable company sent robocalls, prerecorded messages, or marketing texts without consent, or kept calling after do-not-call. Keep it factual; consider a lawyer for advice.",
    body: "[TEMPLATE — not legal advice. Edit every bracket, delete this line before sending, and submit it yourself. Only state facts you can support.]\n\n[YOUR FULL NAME]\n[YOUR MAILING ADDRESS]\n[YOUR EMAIL]\n[DATE]\n\nTo: [COMPANY LEGAL NAME]\n[COMPANY ADDRESS / REGISTERED AGENT]\n\nRe: Unwanted [calls/texts] to [YOUR PHONE NUMBER] — demand to stop and resolve\n\nHello,\n\nI received the following unwanted marketing [calls/texts] at [YOUR PHONE NUMBER], which is [on the National Do Not Call Registry since DATE / a cell number — keep what is true]:\n\n- [DATE, TIME, NUMBER SHOWN, WHAT HAPPENED]\n- [DATE, TIME, NUMBER SHOWN, WHAT HAPPENED]\n\nI did not give consent for these contacts [and I told you to stop on DATE, if true]. The federal Telephone Consumer Protection Act and do-not-call rules restrict this kind of contact and can provide statutory damages per violation. This letter is my attempt to resolve this without court.\n\nI demand that you: (1) stop all marketing calls/texts to me and suppress my number; (2) identify any vendor that contacted me for you and produce any consent record you claim to have; and (3) pay $[AMOUNT] to settle my claims for the contacts above, under a written agreement.\n\nPlease respond by [DATE, e.g. 14–30 days]. If we cannot resolve this, I may pursue available remedies, including small claims court and complaints to regulators.\n\n[YOUR NAME]"
  }
];

var STC_GLOSSARY = [
  { term: "Data broker", def: "A company that collects and sells information about people it usually has no direct relationship with — addresses, phones, relatives, income guesses, location, interests." },
  { term: "Opt-out", def: "Telling a company to stop a use of your data, such as selling it or mailing you. An opt-out is not the same as deletion; ask for both." },
  { term: "Suppression", def: "Putting your name/number/address on a do-not-use list so it is filtered out of future mailings/calls. Suppression lists themselves must be kept to be honored." },
  { term: "Prescreen", def: "When a lender/insurer checks credit files to send 'pre-approved' offers. You can opt out of prescreened offers at OptOutPrescreen.com (free, official)." },
  { term: "Trigger lead", def: "A lead sold the moment something happens — e.g. a mortgage credit pull triggers offers from competing lenders. Ask your lender/bureau about trigger-lead opt-outs and freeze credit early in a loan process." },
  { term: "TCPA", def: "Telephone Consumer Protection Act, the federal law restricting robocalls, prerecorded voices, autodialed calls/texts, and telemarketing to numbers on do-not-call lists. General info only, not legal advice." },
  { term: "Robocall", def: "A call using a prerecorded/artificial voice or mass-dialing technology. Some robocalls are legal (e.g. school closures, pharmacy reminders you signed up for); marketing ones usually need consent." },
  { term: "Statutory damages", def: "Money a law sets per violation without proving exact dollar loss. Under the TCPA it is commonly $500 per violation, up to $1,500 if willful/knowing — a court decides." },
  { term: "EDDM", def: "Every Door Direct Mail, a USPS program that delivers a mail piece to every address on a route. It has no name to remove; you cannot opt one house out of a route-wide EDDM piece easily." },
  { term: "GPC", def: "Global Privacy Control, a browser signal telling sites not to sell/share your data. Legally binding as an opt-out in some states. See globalprivacycontrol.org." },
  { term: "DROP", def: "California's Delete Request and Opt-out Platform, a one-stop system for California residents to ask registered data brokers to delete their data. Check the California Privacy Protection Agency for current status." },
  { term: "Credit freeze", def: "Free block at a credit bureau that stops new credit being opened in your name until you lift it with your PIN/account. Does not hurt your credit score. Freeze each bureau separately." },
  { term: "Credit lock", def: "A bureau product, often paid or app-based, that locks/unlocks your file. Similar idea to a freeze, but a freeze is the free, legally required option — prefer the freeze." },
  { term: "Fraud alert", def: "A free notice on your credit file telling lenders to take extra steps to verify identity before granting credit. Weaker than a freeze; one bureau can place it with the others." },
  { term: "ChexSystems", def: "A consumer reporting agency banks use for checking-account history. You can freeze it free to help stop fraudulent bank accounts in your name." },
  { term: "Innovis", def: "A fourth, smaller credit bureau. Freezing Innovis too closes a gap some lenders/identity thieves use." },
  { term: "Registered agent", def: "The person/company a business designates to receive legal papers in a state. Found via the Secretary of State; this is who you serve in a lawsuit." },
  { term: "Certified mail", def: "USPS service with tracking and proof of mailing; add Return Receipt for proof of delivery/signature. Useful evidence that a company got your letter." },
  { term: "Small claims", def: "A court process for smaller money disputes, designed for people without lawyers. Limits, fees, and service rules vary by state/court." },
  { term: "Settlement", def: "An agreement to resolve a dispute without a court judgment, usually payment plus a release of claims. Get terms in writing before releasing anything." },
  { term: "1099", def: "An IRS information form reporting certain payments. If a company pays you more than $600 in a year it may issue one and ask for a W-9/SSN — keep records and get tax advice for your situation." },
  { term: "Two-party consent", def: "Shorthand for all-party consent recording law: everyone on the call must consent to being recorded. Applies in a minority of states; announcing recording is the safer course." },
  { term: "Spoofing", def: "Faking the caller ID number/name shown. Scammers spoof local, bank, and government numbers, so caller ID alone proves nothing." },
  { term: "ACR", def: "Automatic Content Recognition: smart-TV technology that identifies what is on screen (including cable/discs/games) to build viewing profiles and sell ads/data." },
  { term: "COPPA", def: "Children's Online Privacy Protection Act: federal law requiring parental consent before collecting personal information from kids under 13 in covered services." },
  { term: "Passkey", def: "A sign-in credential stored on your device, unlocked by face/fingerprint/PIN, that resists phishing because it only works on the real site/app." },
  { term: "2FA", def: "Two-factor authentication: a second proof at sign-in (authenticator code, passkey, security key, or text code) beyond your password." },
  { term: "Masked email", def: "An alias address that forwards to your real inbox and can be disabled. One per site contains leaks and shows who shared your address." },
  { term: "Do-not-call registry", def: "The National Do Not Call Registry (donotcall.gov, free): telemarketers generally must not call registered numbers, with exemptions (charities, politics, surveys, existing relationships, etc.)." },
  { term: "Company-specific DNC", def: "A do-not-call request to one specific company, which must honor it even if an exemption let them call before. Separate from the national registry." },
  { term: "Lead", def: "Your contact details packaged for sale to a seller — e.g. from a quote form, sweepstakes, or 'check your rate' site. Leads are resold repeatedly." },
  { term: "Verified lead", def: "Marketing claim that a lead's consent/contact was checked (e.g. a code or recording). It does not prove you consented to every buyer who later calls; ask the caller to produce the consent record." }
];

var STC_FAQ = [
  { q: "Why do callers and mailers already know my name and address?", a: "Data brokers assemble it from public records, purchases, loyalty programs, quote forms, breaches, and other brokers, then sell it as leads and mailing lists. Knowing your name does not mean they are legit or that you consented — it usually means your data was sold." },
  { q: "Will this stop all calls, texts, and junk mail?", a: "No honest tool can promise that. Scammers ignore the law and spoof numbers. Opt-outs, filters, freezes, and suppression shrink the legal marketing and make the illegal stuff easier to spot and report. Anyone promising to stop everything is selling something." },
  { q: "Is Starve the Chain really free?", a: "Yes. It is a standalone, on-device helper with information and templates. Government opt-outs it points to (do-not-call registry, credit freezes, OptOutPrescreen) are free by law. A few third parties mentioned, like DMAchoice or iCloud+, may charge their own fees — the app flags those and never takes a cut." },
  { q: "Where does my data go?", a: "Nowhere. The app works on your device, with no account and no server collecting your lists or letters. When you tap an outside link (a broker, Google, a bureau), you are on that company's site under its privacy policy — that is why you submit opt-outs yourself." },
  { q: "Do you submit opt-outs or letters for me?", a: "No. You review, edit, and submit everything yourself, in your own name. Services that claim to do legal/consumer work for you automatically have drawn FTC action (the DoNotPay lesson). This app gives you the map and the wording; you drive." },
  { q: "How long until it works?", a: "Some stops are fast (a STOP text, a filter). Mail and broker removal take weeks to months because lists are printed, rented, and resold ahead of time. Keep confirmations, expect stragglers, and repeat the big opt-outs every 6–12 months." },
  { q: "The number was spoofed. Can I still do anything?", a: "Yes: do not call back or engage, screenshot/log it, report texts to 7726, use carrier filters, and complain to the FTC/FCC. A claim needs an identifiable company behind the contact; a spoofed number alone rarely identifies one, which is why evidence of who pitched you matters." },
  { q: "Can I sue over robocalls/texts?", a: "Possibly. The TCPA allows individuals to sue for certain violations, often in small claims court, and consumer lawyers sometimes take strong cases. Consent, exemptions, deadlines, and identifying the real company decide most cases. This is general information, not legal advice — a lawyer in your state can assess yours." },
  { q: "How much could a TCPA claim be worth?", a: "The statute commonly provides $500 per violation, up to $1,500 if a court finds it willful/knowing, but real outcomes range from $0 (consent/exemption/wrong defendant/uncollectible) to settlements well below the theoretical maximum. Never budget on statutory math alone." },
  { q: "Is recording a telemarketer legal?", a: "It depends on your state (and possibly theirs). Most states are one-party consent; a minority require all parties to consent. Announcing 'I'm recording this call' is the safer course everywhere. See the recording guide — general information, not legal advice." },
  { q: "Junk mail says 'Current Resident.' Can I stop it?", a: "Route-wide mail (EDDM) has no name to remove, so USPS generally cannot stop one house. For addressed mail from a specific sender, use the junk-sender or previous-resident letter and CatalogChoice/DMAchoice. Recycling unopened is fine; never pay a 'postage due' scam piece." },
  { q: "I removed a broker listing and it came back. Why?", a: "Brokers re-buy data from the same sources and re-create profiles, and 'opt-out' sometimes only hides a listing. Ask for deletion plus suppression, use state privacy rights/GPC, cut off sources (masked email, fewer quote forms), and recheck periodically. Relisting is normal, not your failure." },
  { q: "A broker demands my driver's license or full SSN to remove me. Should I send it?", a: "Be very cautious. Offer the identifiers already in their listing first and ask why more is needed. Sending ID to a data broker can feed the very file you want deleted and risks identity theft. Prefer the least ID possible, redact what is not needed, use their official channel, and consider a state privacy complaint if they stonewall." },
  { q: "Can I do this for my spouse, kids, or a deceased parent?", a: "Often yes, with authority: a spouse can usually opt out their own data and you can help them submit; parents can freeze a child's credit and exercise COPPA/school rights; for a deceased person, executors/family can use the deceased guide and letter. Companies may ask for proof of authority — provide the minimum." },
  { q: "I moved states. Do my rights/opt-outs move with me?", a: "National tools (do-not-call registry, credit freezes) follow you. State privacy rights depend on your current state of residence, and brokers will list both old and new addresses — opt out under each address/name variation and update your address with bureaus and key accounts." },
  { q: "Is help available in Spanish?", a: "Key official services offer Spanish: donotcall.gov and IdentityTheft.gov have Spanish versions, and the FTC publishes consumer guidance in Spanish (consumidor.ftc.gov). Ask companies for Spanish-language privacy forms, and use a trusted person to review any letter before you sign it." },
  { q: "Does the app work offline?", a: "Yes — guides, letters, glossary, and your saved notes are on-device and work offline once loaded. Tapping an outside opt-out link, of course, needs an internet connection to that company's site." },
  { q: "How do I delete my app data?", a: "Use the app's delete/reset option if shown, or clear the site/app storage in your browser/phone settings, or uninstall the PWA. Because data lives on your device, deleting it there deletes it — there is no account or server copy to chase." },
  { q: "Why does DMAchoice charge about $8 when you say free?", a: "DMAchoice is run by the marketing industry association, not the government, and it has charged a small processing fee for some mail-preference registrations. The amount can change — check dmachoice.org. Free alternatives (CatalogChoice, direct sender letters, OptOutPrescreen for credit offers) cover much of the same ground; paying is your choice, never required by this app." },
  { q: "Will a credit freeze hurt my credit score?", a: "No. A freeze blocks new credit from being opened in your name; it does not lower your score, and you can lift it temporarily when you apply for credit. It is free at each bureau. A paid 'lock' is a different product — the free freeze is the one the law guarantees." },
  { q: "Should I reply STOP to spam texts?", a: "To a real company you have dealt with, yes — STOP usually ends texts and creates a record. To an obvious scam or unknown sender, no — replying confirms your number is live. Forward scams to 7726, block, and delete instead." },
  { q: "A company says I consented. What now?", a: "Ask them, in writing, to produce the consent record: when, where, what wording, and what number it covered. Consent buried in a quote form or bought as a lead is often the fight. Keep their answer with your call log; it matters for complaints, settlement, or court." }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = { STC_GUIDES: STC_GUIDES, STC_LETTERS: STC_LETTERS, STC_GLOSSARY: STC_GLOSSARY, STC_FAQ: STC_FAQ };
}
