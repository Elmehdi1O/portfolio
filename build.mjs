// Builds index.html from the content below.
// Edit the content, then run: node build.mjs        (add "serve" to preview on port 8124)
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

process.chdir(path.dirname(fileURLToPath(import.meta.url)));

// ---------------------------------------------------------------- content
const me = {
  name: 'Elmehdi Ouassif',
  lead: 'Full-stack software engineer in Rabat, Morocco. I’m part of the Ziwig Morocco team building endometriosis health platforms: Angular, NestJS, identity matching and data.',
  email: 'elmehdi.ouassif.dev@gmail.com',
  linkedin: 'https://www.linkedin.com/in/el-mehdi-ouassif-7b1800201/',
};

// hue: cyan, lime or coral (poster colour).
const projects = [
  {
    id: 'ziwig-care', name: 'Ziwig Care and Connect Health', year: '2022–now', role: 'Full-stack software engineer', place: 'Ziwig Morocco', art: 'ziwig-ims', hue: 'cyan', featured: true, demo: true,
    lead: 'Two health platforms for endometriosis, Ziwig Care and Connect Health, built by a team I belong to. They include an identity management service (IMS) that keeps each patient’s digital identity unique and trustworthy.',
    stats: [['1,000+', 'commits across four code bases'], ['20+', 'Angular libraries I worked in'], ['4', 'name-matching algorithms in the search engine'], ['4', 'years on the product, since 2022']],
    groups: [
      ['Identity matching and search', ['Worked on the matching module that compares records, applies the rules and links duplicates into one federated identity.', 'Worked on exact and approximate search using Soundex, Double Metaphone, Jaro-Winkler and Levenshtein, with search by address and across organisations.', 'Built the worklists where staff review uncertain matches step by step.']],
      ['Identity management, back end and front end', ['Worked on create, update, search and history features for identities, including CSV upload and configurable fields.', 'Helped add checks for unique emails and traits and phone and national ID validation, and worked on French national health ID (INS) recovery and verification.', 'Built pseudonymised identities and their search.', 'Shipped the Angular screens and libraries for these features.']],
      ['Care platform', ['Started here as an intern, working on modules for the web applications and APIs.', 'Worked on patient invitations: email, resend, sending history and account activation, for several countries and languages.']],
      ['Quality and delivery', ['Wrote unit tests for REST APIs with Jest.', 'Packaged and published shared modules to the GitLab Registry for other teams.', 'Added operation tracing for identity actions.']],
    ],
    credits: [['Company', 'Ziwig Morocco (formerly FY Computing), Rabat'], ['My role', 'Member of the engineering team'], ['Years', 'February 2022 to now'], ['Back end', 'NestJS, TypeScript, PostgreSQL, TypeORM, Redis, BullMQ, Keycloak'], ['Front end', 'Angular, PrimeNG, AG Grid, Tailwind CSS'], ['Delivery', 'Docker, GitLab, Jest']],
    tags: ['Healthcare', 'Identity', 'Full stack'],
  },
  {
    id: 'customs-fraud-detection', name: 'Customs fraud detection', year: '2021', role: 'Data scientist, intern', place: 'Moroccan customs', featured: true,
    hue: 'lime', art: 'customs-fraud-detection', lead: 'A machine learning model that looks for fraud in customs data.',
    did: ['I collected and processed the data, then explored it to see what it could show.',
      'I built the fraud detection model with XGBoost.'],
    credits: [['Role', 'Data scientist, intern'], ['Organisation', 'Administration of Customs and Indirect Taxes, Rabat'], ['Period', 'July to September 2021'], ['Tools', 'XGBoost, scikit-learn, imbalanced-learn, NumPy, pandas']],
    tags: ['Machine learning', 'Data'],
  },
  {
    id: 'online-shop', art: 'online-shop', hue: 'coral', name: 'Online shop', role: 'Design and development', featured: true,
    lead: 'An e-commerce website with a React front end and a Node.js back end.',
    credits: [['My part', 'Design and development'], ['Tools', 'React, Node.js, MongoDB']], tags: ['Web', 'E-commerce'],
  },
  {
    id: 'home-meal-delivery', art: 'home-meal-delivery', hue: 'cyan', name: 'Home meal delivery', role: 'Design and development',
    lead: 'A web application for ordering meals to be delivered at home.',
    credits: [['My part', 'Design and development'], ['Tools', 'PHP, JavaScript, MySQL, Bootstrap, HTML, CSS']], tags: ['Web'],
  },
  {
    id: 'academic-projects', art: 'academic-projects', hue: 'lime', name: 'Academic project manager', role: 'Design and development',
    lead: 'A desktop application for managing academic projects.',
    credits: [['My part', 'Design and development'], ['Tools', 'Java, Swing, JDBC, phpMyAdmin'], ['Method', 'MERISE']], tags: ['Desktop'],
  },
  {
    id: 'internship-manager', art: 'internship-manager', hue: 'coral', name: 'Internship manager', role: 'Design and development',
    lead: 'A web application for managing internships.',
    credits: [['My part', 'Design and development'], ['Tools', 'PHP, MySQL, phpMyAdmin']], tags: ['Web'],
  },
];

const skills = [
  ['Languages', ['TypeScript', 'JavaScript', 'Java', 'Python', 'PHP', 'C', 'SQL', 'PL/SQL']],
  ['Web', ['Angular', 'NestJS', 'Node.js', 'Express', 'TypeORM', 'Bootstrap']],
  ['Data', ['PostgreSQL', 'MySQL', 'MongoDB', 'Machine learning']],
  ['AI tools', ['Claude Code']],
  ['Delivery', ['Docker', 'Kubernetes', 'Git', 'Jest', 'Microservices']],
  ['Games', ['Unity 3D']],
];
const certificates = [
  ['2024', 'Introduction to Containers with Docker, Kubernetes & OpenShift', 'Coursera'],
  ['2023', 'Developing Back-End Apps with Node.js and Express', 'Coursera'],
  ['2023', 'Front-End JavaScript Frameworks: Angular', 'Coursera'],
  ['2021', 'Machine Learning with Python', 'Cognitive Class'],
  ['', 'Concevez votre site web avec PHP et MySQL', 'OpenClassrooms'],
];

// ---------------------------------------------------------------- poster art (200 x 300, drawn in currentColor)
const span = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const art = {
  // a fingerprint: identity
  'ziwig-ims': `<g fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round">${span(7, (i) => {
    const r = 10 + i * 12.5;
    return `<path d="M${100 - r} ${118 + (i % 3) * 16 + i * 5}V108a${r} ${r} 0 0 1 ${2 * r} 0v${14 + ((i * 2) % 3) * 18 + i * 3}"/>`;
  })}</g>`,
  // a care pathway: one line, several stops
  'endometriosis-platform': `<path d="M-10 40H120a35 35 0 0 1 0 70H75a35 35 0 0 0 0 70H210" fill="none" stroke="currentColor" stroke-width="9"/>${[[50, 40], [155, 75], [75, 110], [40, 145], [130, 180]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i === 4 ? 19 : 12}" fill="${i === 4 ? 'currentColor' : 'var(--card)'}" stroke="currentColor" stroke-width="7"/>`).join('')}`,
  // a container yard: one box is not like the others
  'customs-fraud-detection': span(6, (r) => span(3, (c) => {
    const x = 16 + c * 58, y = 18 + r * 32, hit = r === 3 && c === 1;
    return `<rect x="${x}" y="${y}" width="52" height="26" rx="2" fill="${hit ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.5"/>${hit ? '' : span(4, (k) => `<path d="M${x + 11 + k * 10} ${y + 6}v14" stroke="currentColor" stroke-width="2.5"/>`)}`;
  })),
  // a shopping bag
  'online-shop': '<path d="M38 88H162L176 212H24Z" fill="currentColor"/><path d="M68 112V72a32 32 0 0 1 64 0v40" fill="none" stroke="currentColor" stroke-width="8"/><path d="M68 90v22M132 90v22" stroke="var(--card)" stroke-width="8" stroke-linecap="round"/>',
  // a bowl
  'home-meal-delivery': '<path d="M20 122H180a80 80 0 0 1-160 0Z" fill="currentColor"/><path d="M66 100c-14-18 14-30 0-50M100 100c-14-18 14-30 0-50M134 100c-14-18 14-30 0-50" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round"/>',
  // a project plan
  'academic-projects': [[16, 70], [48, 92], [30, 60], [96, 80], [72, 112]].map(([x, w], i) => `<rect x="${x}" y="${30 + i * 34}" width="${w}" height="22" rx="4" fill="currentColor"/>`).join(''),
  // a visitor badge
  'internship-manager': '<path d="M70-5 100 62 130-5" fill="none" stroke="currentColor" stroke-width="8"/><rect x="46" y="66" width="108" height="140" rx="10" fill="currentColor"/><g fill="var(--card)"><rect x="84" y="78" width="32" height="7" rx="3.5"/><circle cx="100" cy="118" r="17"/><path d="M68 172a32 32 0 0 1 64 0Z"/></g>',
};

// ---------------------------------------------------------------- markup
const portrait = `<img class="portrait" src="data:image/png;base64,${fs.readFileSync('portrait.png').toString('base64')}" alt="${me.name}, in a dark jacket and checked shirt">`;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const poster = (p) => `<div class="poster ${p.hue}" aria-hidden="true"><svg viewBox="0 0 200 240" preserveAspectRatio="xMidYMid meet">${art[p.art]}</svg></div>`;
const tags = (list) => `<ul class="tags">${list.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`;
const nav = (c) => `<nav aria-label="Main"><a href="#work"${c === 'work' ? ' aria-current="page"' : ''}>Work</a><a href="#about"${c === 'about' ? ' aria-current="page"' : ''}>About</a><a class="btn primary" href="#contact">Contact</a></nav>`;

const card = (p, i) => `<a class="card ${p.hue}${i ? '' : ' wide'}" style="--i:${i}" href="#${p.id}">${poster(p)}<div class="cap"><h3>${esc(p.name)}</h3><p>${esc(i ? p.lead : 'Endometriosis health platforms I work on with my team, including identity management. Matching, search, patient invitations and more.')}</p>${tags(p.tags)}</div></a>`;
const featured = projects.filter((p) => p.featured);
const more = projects.filter((p) => !p.featured);

const demo = `<section class="demo"><h2>Try the idea: are these the same person?</h2><p class="muted">A small version of name matching, written for this page. Type two names. These are made-up examples, not patient data.</p>
<div class="pair"><label>Record A<input id="na" value="Fatima Bennani" autocomplete="off"></label><label>Record B<input id="nb" value="Fatma Benani" autocomplete="off"></label></div>
<div id="scores" class="scores" aria-live="polite"></div></section>`;

const home = `<main id="view-work" class="view" data-title="${me.name}">
${nav('work')}
<header class="hero"><canvas id="net" aria-hidden="true"></canvas>
<div class="heroText">${portrait}<h1 tabindex="-1">${me.name}</h1><p class="lead">${me.lead}</p>
<div class="acts"><a class="btn primary" href="#ziwig-care">See my main work</a><a class="btn" href="${me.linkedin}" target="_blank" rel="noopener">LinkedIn</a></div></div></header>
<div class="ticker" aria-hidden="true"><div>${'<span>Angular</span><span>NestJS</span><span>TypeScript</span><span>PostgreSQL</span><span>Identity matching</span><span>Machine learning</span><span>Docker</span><span>Kubernetes</span><span>Claude Code</span><span>Keycloak</span><span>Redis</span><span>Node.js</span>'.repeat(2)}</div></div>
<section class="wrap"><h2>Selected work</h2><div class="cards">${featured.map(card).join('')}</div></section>
<section class="wrap"><h2>More projects</h2><ul class="list">${more.map((p) => `<li><a href="#${p.id}"><b>${esc(p.name)}</b><span>${esc(p.credits.find(([k]) => k === 'Tools')[1])}</span></a></li>`).join('')}</ul></section>
</main>`;

const project = (p, i) => {
  const next = projects[(i + 1) % projects.length];
  return `<main id="view-${p.id}" class="view" data-title="${esc(p.name)} · ${me.name}" hidden>
${nav('')}
<header class="wrap ph ${p.hue}">${poster(p)}<div><p class="muted">${[p.year, p.role, p.place].filter(Boolean).join(' · ')}</p><h1 tabindex="-1">${esc(p.name)}</h1><p class="lead">${esc(p.lead)}</p>${tags(p.tags)}</div></header>
${p.stats ? `<section class="wrap stats">${p.stats.map(([n, t], k) => `<div style="--i:${k}"><strong>${n}</strong><span>${t}</span></div>`).join('')}</section>` : ''}
${p.demo ? `<section class="wrap"><h2>How an identity gets matched</h2><ol class="flow"><li><b>Capture</b><span>A record is created, imported or searched.</span></li><li><b>Compare</b><span>Names are compared by sound and spelling.</span></li><li><b>Decide</b><span>Rules link it, or send it to review.</span></li><li><b>Federate</b><span>One trusted identity across applications.</span></li></ol></section><div class="wrap">${demo}</div>` : ''}
${p.groups ? `<section class="wrap"><h2>What I worked on</h2><div class="groups">${p.groups.map(([t, l]) => `<article><h3>${t}</h3><ul>${l.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></article>`).join('')}</div></section>` : ''}
${p.did ? `<section class="wrap"><h2>What I did</h2>${p.did.map((d) => `<p>${esc(d)}</p>`).join('')}</section>` : ''}
<section class="wrap"><h2>Credits</h2><dl>${p.credits.map(([a, b]) => `<div><dt>${a}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl></section>
<p class="wrap"><a class="btn" href="#${next.id}">Next: ${esc(next.name)}</a></p>
</main>`;
};

const about = `<main id="view-about" class="view" data-title="About · ${me.name}" hidden>
${nav('about')}
<header class="wrap ph">${portrait}<div><h1 tabindex="-1">About me</h1><p class="lead">I’m a software engineer at Ziwig Morocco (formerly FY Computing) in Rabat. I joined as an intern in 2022 and now work with the team across the back end and front end of the Ziwig Care and Connect Health platforms.</p><p>I trained in computer science and data engineering, and my first internship was in machine learning. I’ve also worked on game development with Unity. I speak Arabic, French and English.</p></div></header>
<section class="wrap"><h2>What I work with</h2><dl>${skills.map(([k, list]) => `<div><dt>${k}</dt><dd>${tags(list)}</dd></div>`).join('')}</dl></section>
<section class="wrap"><h2>Education</h2><dl><div><dt>2017–2022</dt><dd>Engineer’s degree, computer science and data engineering, ENSA Khouribga</dd></div></dl></section>
<section class="wrap"><h2>Certificates</h2><dl>${certificates.map(([y, n, by]) => `<div><dt>${y || by}</dt><dd>${esc(n)}${y ? `, ${by}` : ''}</dd></div>`).join('')}</dl></section>
</main>`;

const footer = `<footer id="contact"><div class="wrap"><h2 tabindex="-1">Let’s build something</h2><p class="lead"><a href="mailto:${me.email}">${me.email.replace('@', '<wbr>@')}</a></p><p><a href="${me.linkedin}" target="_blank" rel="noopener">LinkedIn</a></p></div></footer>`;

// ---------------------------------------------------------------- styles
const css = `
:root{color-scheme:dark;--bg:#07090f;--card:#111623;--line:#232b3d;--ink:#eef2fb;--muted:#9aa6bd;--cyan:#4de3ff;--lime:#c4ff5c;--coral:#ff8a6b;--on:#05121a}
*{box-sizing:border-box;min-width:0}
html{scroll-behavior:smooth}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.6 "DM Sans",system-ui,sans-serif;min-height:100vh;display:flex;flex-direction:column;overflow-x:clip}
[hidden]{display:none!important}
h1,h2,h3{font-family:"Space Grotesk",system-ui,sans-serif;line-height:1.08;margin:0;text-wrap:balance}
h1{font-size:clamp(38px,6vw,68px);letter-spacing:-.025em}h2{font-size:clamp(26px,3.4vw,36px);letter-spacing:-.015em;margin-bottom:24px}h3{font-size:21px}
h1:focus,h2:focus{outline:none}
p{margin:0 0 12px;max-width:66ch}ul,ol{list-style:none;margin:0;padding:0}a{color:inherit}
:focus-visible{outline:3px solid var(--cyan);outline-offset:3px}
.muted{color:var(--muted)}.lead{font-size:clamp(17px,2vw,20px);color:#cfd7e8}
.wrap{width:100%;max-width:1180px;margin-inline:auto;padding-inline:clamp(16px,4vw,40px)}
section{margin-top:clamp(56px,8vw,96px)}
nav{position:sticky;top:12px;z-index:5;margin:12px auto 0;display:flex;align-items:center;gap:22px;width:max-content;padding:6px 6px 6px 22px;border:1px solid var(--line);border-radius:999px;background:#0c101bcc;backdrop-filter:blur(12px)}
nav a{text-decoration:none;font-weight:500;font-size:15px}nav a[aria-current]{color:var(--cyan)}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:46px;padding:0 22px;border:1px solid var(--line);border-radius:999px;text-decoration:none;font-weight:500;transition:transform .2s,background .2s,border-color .2s}
.btn:hover{transform:translateY(-2px);border-color:var(--cyan)}
.btn.primary{background:linear-gradient(100deg,var(--cyan),var(--lime));border-color:transparent;color:var(--on)!important}
.hero{position:relative;display:grid;place-items:center;text-align:center;min-height:min(78vh,720px);padding:48px 16px;overflow:hidden}
.hero canvas{position:absolute;inset:0;width:100%;height:100%}
.heroText{position:relative;display:grid;justify-items:center;gap:18px;max-width:820px}
.heroText::before{content:"";position:absolute;inset:-60px -80px;z-index:-1;background:radial-gradient(closest-side,#07090fee 40%,transparent)}
.heroText p{margin:0;text-align:center}
.heroText>*{animation:rise .8s cubic-bezier(.2,.7,.2,1) backwards}.heroText>:nth-child(2){animation-delay:.08s}.heroText>:nth-child(3){animation-delay:.16s}.heroText>:nth-child(4){animation-delay:.24s}
.acts{display:flex;flex-wrap:wrap;gap:12px;justify-content:center}
.portrait{width:148px;height:148px;border-radius:50%;object-fit:cover;object-position:50% 0;background:#fff;border:3px solid var(--bg);box-shadow:0 0 0 2px var(--cyan),0 0 44px #4de3ff55}
.ticker{overflow:hidden;border-block:1px solid var(--line);padding:14px 0}
.ticker div{display:flex;gap:44px;width:max-content;animation:slide 36s linear infinite;color:var(--muted);font-family:"Space Grotesk",sans-serif;white-space:nowrap}
.ticker span::after{content:"✦";color:var(--lime);margin-left:44px}
.cyan{--hue:var(--cyan)}.lime{--hue:var(--lime)}.coral{--hue:var(--coral)}
.cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}
.card{display:grid;border:1px solid var(--line);border-radius:22px;background:var(--card);overflow:hidden;text-decoration:none;transition:transform .25s,border-color .25s,box-shadow .25s;animation:rise .7s backwards;animation-delay:calc(var(--i)*90ms)}
.card:hover{transform:translateY(-6px);border-color:var(--hue);box-shadow:0 18px 50px -24px var(--hue)}
.card.wide{grid-column:1/-1;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr)}
.cap{display:grid;gap:12px;align-content:center;padding:28px}.cap p{margin:0;color:var(--muted)}
.poster{position:relative;min-height:260px;color:var(--hue);background:radial-gradient(120% 90% at 30% 0,color-mix(in srgb,var(--hue) 24%,transparent),transparent 70%),var(--card)}
.poster svg{position:absolute;inset:8% 0;width:100%;height:84%;--card:#111623}
.card:hover .poster svg{animation:float 2.4s ease-in-out infinite}
.tags{display:flex;flex-wrap:wrap;gap:8px}.tags li{padding:3px 12px;border:1px solid var(--line);border-radius:999px;font-size:13px;color:#cfd7e8}
.list a{display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 24px;padding:20px 8px;border-bottom:1px solid var(--line);text-decoration:none;transition:padding .25s,background .25s}
.list a:hover{padding-left:20px;background:var(--card)}.list b{font:600 20px "Space Grotesk",sans-serif}.list span{color:var(--muted)}
.ph{display:grid;grid-template-columns:minmax(0,300px) minmax(0,1fr);gap:40px;align-items:center;margin-top:48px}
.ph .poster{height:380px;border:1px solid var(--line);border-radius:22px;overflow:hidden}.ph h1{margin:6px 0 16px}.ph .tags{margin-top:16px}
.ph>.portrait{width:240px;height:240px;justify-self:center}
.stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
.stats div{display:grid;gap:4px;padding:22px;border-radius:18px;background:var(--card);border:1px solid var(--line);animation:rise .7s backwards;animation-delay:calc(var(--i)*100ms)}
.stats strong{font:700 clamp(34px,5vw,52px)/1 "Space Grotesk",sans-serif;color:var(--cyan)}.stats span{color:var(--muted);font-size:14px}
.flow{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
.flow li{position:relative;display:grid;gap:6px;align-content:start;padding:20px 0 0;border-top:2px solid var(--line)}
.flow li::before{content:"";position:absolute;top:-2px;left:0;height:2px;width:100%;background:linear-gradient(90deg,transparent,var(--lime),transparent);animation:flow 3.2s linear infinite}
.flow li:nth-child(2)::before{animation-delay:.8s}.flow li:nth-child(3)::before{animation-delay:1.6s}.flow li:nth-child(4)::before{animation-delay:2.4s}
.flow b{font:600 20px "Space Grotesk",sans-serif}.flow span{color:var(--muted)}
.demo{padding:clamp(20px,4vw,36px);border:1px solid var(--line);border-radius:22px;background:var(--card)}.demo h2{font-size:26px;margin-bottom:8px}
.pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;margin:16px 0 24px}
label{display:grid;gap:6px;font-size:14px;color:var(--muted)}
input{width:100%;min-height:48px;padding:0 14px;font:16px "DM Sans",sans-serif;color:var(--ink);background:var(--bg);border:1px solid #56627c;border-radius:12px}
.scores{display:grid;gap:10px}
.bar{display:grid;grid-template-columns:130px minmax(0,1fr) 56px;gap:12px;align-items:center;font-size:14px}
.bar i{height:8px;border-radius:9px;background:var(--line);overflow:hidden}.bar i::before{content:"";display:block;height:100%;width:var(--w);background:linear-gradient(90deg,var(--cyan),var(--lime));transition:width .35s}
.verdict{margin:8px 0 0;font:600 19px "Space Grotesk",sans-serif;color:var(--lime)}
.groups{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}
.groups article{padding:26px;border:1px solid var(--line);border-radius:20px;background:var(--card)}.groups h3{color:var(--cyan);margin-bottom:14px}
.groups li{position:relative;padding:0 0 10px 20px;color:#cfd7e8}.groups li::before{content:"→";position:absolute;left:0;color:var(--lime)}
dl{margin:0;border-top:1px solid var(--line)}dl>div{display:grid;grid-template-columns:180px minmax(0,1fr);gap:16px;padding:14px 0;border-bottom:1px solid var(--line)}dt{color:var(--muted)}dd{margin:0}
main{padding-bottom:96px}
footer{margin-top:auto;background:linear-gradient(110deg,var(--cyan),var(--lime));color:var(--on);padding-block:64px;--cyan:#05121a}
footer h2{margin-bottom:12px}footer .lead{color:var(--on)}footer a{overflow-wrap:anywhere;text-underline-offset:4px}
@keyframes rise{from{opacity:0;transform:translateY(22px)}}
@keyframes slide{to{transform:translateX(-50%)}}
@keyframes float{50%{transform:translateY(-8px)}}
@keyframes flow{from{transform:translateX(-100%);opacity:0}30%{opacity:1}to{transform:translateX(100%);opacity:0}}
.flow li{overflow:hidden}
@media(max-width:860px){.card.wide,.ph,.groups{grid-template-columns:minmax(0,1fr)}.cards{grid-template-columns:minmax(0,1fr)}.stats,.flow{grid-template-columns:repeat(2,minmax(0,1fr))}.ph .poster{height:280px}}
@media(max-width:560px){.pair{grid-template-columns:minmax(0,1fr)}dl>div{grid-template-columns:minmax(0,1fr);gap:4px}.bar{grid-template-columns:104px minmax(0,1fr) 44px}}
@media(prefers-reduced-motion:reduce){*,*::before{animation:none!important;transition:none!important}html{scroll-behavior:auto}}
`;

const script = `{
  const views = [...document.querySelectorAll('.view')];
  const show = (first) => {
    const id = location.hash.slice(1);
    if (id === 'contact') { const h = document.querySelector('#contact h2'); h.scrollIntoView({ block: 'center' }); h.focus({ preventScroll: true }); return; }
    const view = document.getElementById('view-' + id) || views[0];
    for (const v of views) v.hidden = v !== view;
    document.title = view.dataset.title;
    if (!first) { scrollTo({ top: 0, behavior: 'instant' }); view.querySelector('h1').focus({ preventScroll: true }); }
  };
  addEventListener('hashchange', () => show(false));
  document.addEventListener('click', (e) => { if (e.target.closest('a[href="#contact"]') && location.hash === '#contact') show(false); });
  show(true);

  // ---- name matching demo (Levenshtein, Jaro-Winkler, Soundex)
  const clean = (s) => s.normalize('NFD').replace(/[^a-zA-Z ]/g, '').toLowerCase().trim();
  const lev = (a, b) => { let p = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(c[j - 1] + 1, p[j] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = c; } return 1 - p[b.length] / Math.max(a.length, b.length, 1); };
  const jw = (a, b) => {
    const d = Math.max(0, Math.floor(Math.max(a.length, b.length) / 2) - 1), A = [], B = [];
    for (let i = 0; i < a.length; i++) for (let j = Math.max(0, i - d); j < Math.min(b.length, i + d + 1); j++) if (!B[j] && a[i] === b[j]) { A[i] = B[j] = true; break; }
    const x = [...a].filter((_, i) => A[i]), y = [...b].filter((_, i) => B[i]), m = x.length;
    if (!m) return 0;
    const t = x.filter((c, i) => c !== y[i]).length / 2, j = (m / a.length + m / b.length + (m - t) / m) / 3;
    let p = 0; while (p < 4 && a[p] && a[p] === b[p]) p++;
    return j + p * 0.1 * (1 - j);
  };
  const sx = (w) => { const code = (c) => 'bfpv'.includes(c) ? 1 : 'cgjkqsxz'.includes(c) ? 2 : 'dt'.includes(c) ? 3 : c === 'l' ? 4 : 'mn'.includes(c) ? 5 : c === 'r' ? 6 : 0; let out = w[0] || '', last = code(out); for (const c of w.slice(1)) { const n = code(c); if (n && n !== last) out += n; if (c !== 'h' && c !== 'w') last = n; } return (out + '000').slice(0, 4); };
  const na = document.getElementById('na'), nb = document.getElementById('nb'), box = document.getElementById('scores');
  const match = () => {
    const a = clean(na.value), b = clean(nb.value);
    if (!a || !b) { box.textContent = 'Type a name in both fields.'; return; }
    const wa = a.split(/ +/), wb = b.split(/ +/), n = Math.max(wa.length, wb.length);
    const sound = wa.filter((w, i) => wb[i] && sx(w) === sx(wb[i])).length / n;
    const rows = [['Spelling', lev(a, b)], ['Jaro-Winkler', jw(a, b)], ['Sound', sound]];
    const total = rows[0][1] * 0.35 + rows[1][1] * 0.4 + sound * 0.25;
    box.innerHTML = rows.map(([k, v]) => '<div class="bar"><span>' + k + '</span><i style="--w:' + Math.round(v * 100) + '%"></i><span>' + Math.round(v * 100) + '%</span></div>').join('') + '<p class="verdict">' + (total >= 0.97 ? 'Same name: link automatically' : total >= 0.75 ? 'Close: send to a person to review' : 'Different: keep separate') + '</p>';
  };
  na.addEventListener('input', match); nb.addEventListener('input', match); match();

  // ---- hero: records drift, find their duplicate and merge
  const cv = document.getElementById('net'), g = cv.getContext('2d'), calm = matchMedia('(prefers-reduced-motion: reduce)');
  let W = 0, H = 0, dots = [], raf = 0;
  const rnd = (n) => Math.random() * n;
  const size = () => {
    const r = cv.getBoundingClientRect(); if (!r.width) return;
    W = r.width; H = r.height; const k = devicePixelRatio || 1; cv.width = W * k; cv.height = H * k; g.setTransform(k, 0, 0, k, 0, 0);
    dots = Array.from({ length: Math.min(90, Math.round(W / 14)) }, () => ({ x: rnd(W), y: rnd(H), vx: rnd(0.5) - 0.25, vy: rnd(0.5) - 0.25, pulse: 0 }));
    draw(false);
  };
  const draw = (move) => {
    g.clearRect(0, 0, W, H);
    for (const d of dots) { if (move) { d.x = (d.x + d.vx + W) % W; d.y = (d.y + d.vy + H) % H; } d.pulse *= 0.96; }
    for (let i = 0; i < dots.length; i++) for (let j = i + 1; j < dots.length; j++) {
      const a = dots[i], b = dots[j], dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (dist > 130) continue;
      g.strokeStyle = 'rgba(77,227,255,' + (1 - dist / 130) * 0.35 + ')'; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();
      if (move && dist < 9) { a.pulse = 1; b.x = rnd(W); b.y = rnd(H); }
    }
    for (const d of dots) {
      g.fillStyle = d.pulse > 0.05 ? '#c4ff5c' : '#4de3ff'; g.beginPath(); g.arc(d.x, d.y, 2 + d.pulse * 4, 0, 7); g.fill();
      if (d.pulse > 0.05) { g.strokeStyle = 'rgba(196,255,92,' + d.pulse + ')'; g.beginPath(); g.arc(d.x, d.y, 6 + (1 - d.pulse) * 34, 0, 7); g.stroke(); }
    }
  };
  const loop = () => { draw(true); raf = requestAnimationFrame(loop); };
  const run = () => { cancelAnimationFrame(raf); if (!calm.matches) loop(); };
  new ResizeObserver(size).observe(cv); calm.addEventListener('change', run); run();
}`;

fs.writeFileSync('index.html', `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${me.name}</title>
<meta name="claude:search" content="Personal portfolio of a full-stack software engineer with an animated network of records merging on the home page. Open projects for achievements and credits, try a small name-matching demo, and find skills and contact details. Dark design with cyan and lime accents. Also: resume site, CV, developer portfolio.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="${me.lead}">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500&family=Space+Grotesk:wght@500;600;700&display=swap">
<style>
${css}</style>
</head>
<body>
${home}
${projects.map(project).join('\n')}
${about}
${footer}
<script>
${script}
</script>
</body>
</html>
`);
console.log('index.html', fs.statSync('index.html').size, 'bytes');

if (process.argv[2] === 'serve') {
  http.createServer((q, s) => s.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' }).end(fs.readFileSync('index.html'))).listen(8124, '127.0.0.1');
}
