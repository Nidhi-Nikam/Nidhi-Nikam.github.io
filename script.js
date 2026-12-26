
/* Lightweight seasonal interaction layer */
(function(){
  const canvas=document.getElementById('snowCanvas');
  const toggle=document.getElementById('winterToggle');
  const tree=document.getElementById('winterTree');
  if(!canvas||!toggle||!tree)return;
  const ctx=canvas.getContext('2d');
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let flakes=[],raf=0,last=0,enabled=!reduced;
  const dpr=Math.min(window.devicePixelRatio||1,2);
  function resize(){
    canvas.width=Math.floor(innerWidth*dpr);canvas.height=Math.floor(innerHeight*dpr);
    canvas.style.width=innerWidth+'px';canvas.style.height=innerHeight+'px';
    ctx.setTransform(dpr,0,0,dpr,0,0);
    const count=Math.min(54,Math.floor(innerWidth/22));
    flakes=Array.from({length:count},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:1+Math.random()*1.8,v:.25+Math.random()*.65,drift:(Math.random()-.5)*.35,a:.25+Math.random()*.45}));
  }
  function draw(t){
    raf=0;if(!enabled||document.hidden)return;
    if(t-last<28){raf=requestAnimationFrame(draw);return}last=t;
    ctx.clearRect(0,0,innerWidth,innerHeight);
    for(const f of flakes){f.y+=f.v;f.x+=f.drift+Math.sin((t/1600)+f.y/90)*.12;if(f.y>innerHeight+5){f.y=-5;f.x=Math.random()*innerWidth}if(f.x< -5)f.x=innerWidth+5;if(f.x>innerWidth+5)f.x=-5;ctx.globalAlpha=f.a;ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,Math.PI*2);ctx.fillStyle='#edf4f0';ctx.fill()}
    ctx.globalAlpha=1;raf=requestAnimationFrame(draw);
  }
  function start(){if(enabled&&!reduced&&!document.hidden&&!raf)raf=requestAnimationFrame(draw)}
  function stop(){if(raf)cancelAnimationFrame(raf);raf=0;ctx.clearRect(0,0,innerWidth,innerHeight)}
  function setEnabled(value){enabled=value;document.body.classList.toggle('winter-off',!enabled);toggle.setAttribute('aria-pressed',String(enabled));toggle.innerHTML=enabled?'✦ <span>Winter mode</span>':'✧ <span>Winter mode off</span>';if(enabled)start();else stop()}
  toggle.addEventListener('click',()=>setEnabled(!enabled));
  function burst(x,y){if(!enabled)return;for(let i=0;i<9;i++){const s=document.createElement('span');s.className='winter-burst';s.textContent=i%3?'✧':'❄';s.style.left=(x+(Math.random()-.5)*55)+'px';s.style.top=(y+(Math.random()-.5)*25)+'px';s.style.animationDelay=(Math.random()*.16)+'s';document.body.appendChild(s);setTimeout(()=>s.remove(),1400)}}
  tree.addEventListener('click',e=>{const r=tree.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2)});
  window.addEventListener('resize',()=>{resize();stop();start()},{passive:true});
  document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
  resize();setEnabled(enabled);
})();

// ---- EASY TO UPDATE DATA ----
// Journey: newest first. Add a commit by adding one object here.
const journey = [
  { date: '2026', tag: 'academic', title: 'Semester V Result', desc: 'B.Tech Computer Engineering | SGPA: 7.96',
    more: [['exam', 'Semester V'], ['result', 'SGPA 7.96']] },
  { date: 'Aug–Sep 2026', tag: 'certification', title: 'NPTEL Elite — Software Conceptual Design', desc: 'IIT Bombay | Score: 72%',
    more: [['provider', 'NPTEL / IIT Bombay'], ['course', 'Software Conceptual Design'], ['result', 'Elite certificate · 72%'], ['duration', '4 weeks · Aug–Sep 2026']],
    proofs: [{ label: 'View NPTEL certificate', file: 'proofs/nptel-software-conceptual-design-public.png', type: 'image' }] },
  { date: '30 Jul 2026', tag: 'certification', title: 'AI & MS Excel Live Webinar', desc: 'Thinking Bridge | Certificate of Completion',
    more: [['provider', 'Thinking Bridge'], ['topics', 'AI, MS Excel, Power Query, finance use cases, VBA with AI'], ['issued', '30 July 2026']],
    proofs: [{ label: 'View AI & MS Excel certificate', file: 'proofs/thinking-bridge-ai-excel-webinar.webp', type: 'image' }] },
  { date: 'Jan 2026',  tag: 'lead',  title: 'Coordinator, IGNITE 2K26', desc: 'Cultural fest',
    more: [['role', 'Coordinator'], ['event', 'IGNITE 2K26 cultural fest'], ['when', 'Jan 2026']] },
  { date: 'Dec 08 2025', tag: 'certification', title: 'Planning a Generative AI Project', desc: 'AWS Training & Certification',
    more: [['provider', 'AWS Training & Certification'], ['completed', '08 December 2025']],
    proofs: [{ label: 'View AWS certificate', file: 'proofs/aws-planning-generative-ai-project.pdf', type: 'pdf' }] },
  { date: 'Dec 04 2025', tag: 'certification', title: 'Introduction to Generative AI — Art of the Possible', desc: 'AWS Training & Certification',
    more: [['provider', 'AWS Training & Certification'], ['completed', '04 December 2025']],
    proofs: [{ label: 'View AWS certificate', file: 'proofs/aws-introduction-generative-ai.pdf', type: 'pdf' }] },
  { date: '2025-26',   tag: 'lead',  title: 'Documentation Team Head', desc: 'NSS SIGCE',
    more: [['role', 'Documentation Team Head'], ['unit', 'NSS SIGCE'], ['when', '2025-26']] },
  { date: '2025-26',   tag: 'lead',  title: 'Documentation Head', desc: 'Kalasangam Club',
    more: [['role', 'Documentation Head'], ['club', 'Kalasangam Club'], ['when', '2025-26']] },
  { date: 'Aug 2025',  tag: 'award', title: '3rd place, elocution', desc: 'Mic & Metaphor elocution',
    more: [['result', '3rd place'], ['event', 'Mic & Metaphor elocution'], ['when', 'Aug 2025']] },
  { date: '09 Jul 2025', tag: 'academic', title: 'Mumbai University — Semester II Result', desc: 'B.Tech Computer Engineering | SGPA: 7.34',
    more: [['university', 'University of Mumbai'], ['exam', 'Semester II · Summer 2025'], ['result', 'SGPA 7.34 · CGPA 7.64 · 68.27%'], ['note', 'Public preview hides student identifiers']],
    proofs: [{ label: 'View Semester II grade card', file: 'proofs/mumbai-university-semester-2-redacted.pdf', type: 'pdf' }] },
  { date: '27 Mar 2025', tag: 'academic', title: 'Mumbai University — Semester I Result', desc: 'B.Tech Computer Engineering | SGPA: 7.93',
    more: [['university', 'University of Mumbai'], ['exam', 'Semester I · Winter 2024'], ['result', 'SGPA 7.93 · 72.50%'], ['note', 'Public preview hides student identifiers']],
    proofs: [{ label: 'View Semester I grade card', file: 'proofs/mumbai-university-semester-1-redacted.pdf', type: 'pdf' }] },
  { date: 'Jun 2025',  tag: 'learn', title: 'Started Full Stack Java training', desc: 'RKDEMY',
    more: [['course', 'Full Stack Java'], ['at', 'RKDEMY'], ['when', 'Jun 2025']] },
  { date: '2024',      tag: 'init',  title: 'Started B.Tech Computer Engineering', desc: 'SIGCE, Navi Mumbai',
    more: [['degree', 'B.Tech Computer Engineering'], ['honours', 'Data Science'], ['college', 'SIGCE, Ghansoli, Navi Mumbai'], ['when', '2024']] }
];
// Activity monitor: [label, value, show blinking dot?]
const activity = [
  ['Primary Focus', 'Java Full Stack Development'],
  ['Backend', 'Java, Spring Boot and REST APIs'],
  ['Database', 'MySQL and JDBC'],
  ['Frontend', 'React, JavaScript, HTML and CSS'],
  ['Tools', 'Git, GitHub and Maven'],
  ['Availability', 'Open to Java Developer Internships', true]
];
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// Decorative portfolio commit identifier; not a real Git commit hash.
const hash = s => { let h = 2166136261; for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return (h >>> 0).toString(16).padStart(8, '0').slice(0, 7); };

const skillDetails = {
  'Java': 'Core programming language for object-oriented backend and application development.',
  'Spring Boot': 'Java framework used to build backend applications and REST APIs.',
  'Spring Security': 'Framework used to handle authentication and authorization in Java applications.',
  'JDBC': 'Java API used to connect backend applications with relational databases.',
  'HTML': 'Markup language used to structure web pages.',
  'CSS': 'Stylesheet language used to build responsive web layouts.',
  'JavaScript': 'Programming language used to add client-side interactions.',
  'React': 'JavaScript library used to build component-based user interfaces.',
  'MySQL': 'Relational database used to store, manage and query application data.',
  'Git': 'Version control system used to track code changes.',
  'GitHub': 'Platform used to host repositories and collaborate on software.',
  'Maven': 'Build automation and dependency management tool for Java projects.',
  'VS Code': 'Code editor used for development.'
};
const skillGroups = {
  backend: ['Java', 'Spring Boot', 'Spring Security', 'JDBC'],
  frontend: ['HTML', 'CSS', 'JavaScript', 'React'],
  database: ['MySQL'],
  tools: ['Git', 'GitHub', 'Maven', 'VS Code']
};
function skillsHTML() {
  const rows = Object.entries(skillGroups).map(([group, skills], index) =>
    `<div class="jsonline"><i>${index + 2}</i><span><span class="jsonkey">"${group}"</span>: [` +
    skills.map((skill, i) => `<button class="skill-token" type="button" data-skill="${esc(skill)}">"${esc(skill)}"</button>${i < skills.length - 1 ? ',' : ''}`).join(' ') +
    `]</span></div>`
  ).join('');
  return `<div class="json-editor"><div class="jsonline"><i>1</i><span>{</span></div>` + rows +
    `<div class="jsonline"><i>${Object.keys(skillGroups).length + 2}</i><span>}</span></div>` +
    `<p class="skill-hint">Select any skill to view what it is used for.</p></div>`;
}
function yearLabel(date) {
  const match = String(date).match(/(20\d{2})/);
  if (!match) return 'Earlier';
  if (/\d{4}-\d{2}/.test(date)) return match[1] + '–' + String(Number(match[1]) + 1).slice(-2);
  return match[1];
}
function gitHTML() {
  let lastYear = '';
  const items = journey.map((c, i) => {
    const year = yearLabel(c.date);
    const separator = year !== lastYear ? `<div class="year-separator">${esc(year)}</div>` : '';
    lastYear = year;
    const id = 'c' + i;
    const category = ['lead', 'award', 'learn', 'certification', 'academic'].includes(c.tag) ? c.tag : 'other';
    return separator + `<div class="commit ${i === 0 ? 'latest' : ''}" style="animation-delay:${i * .12}s">` +
      `<button class="chead" aria-expanded="false" aria-controls="${id}">` +
      `<span class="ctitle"><u>${hash(c.date + c.title)}</u>${i ? '' : ' <span class="ref">(HEAD -&gt; main)</span>'} <b class="tag-${category}">${esc(c.tag)}:</b> ${esc(c.title)}</span>` +
      `<span class="cmeta">Date: ${esc(c.date)}</span><span class="cmeta">${esc(c.desc)}</span></button>` +
      `<div class="cdet" id="${id}"><div><div class="cin">` +
      c.more.map(([k, v]) => `<div class="drow"><u>${esc(k)}</u><span>${esc(v)}</span></div>`).join('') +
      (c.proofs ? `<div class="proof-actions">${c.proofs.map(proof => `<button class="proof-open" type="button" data-proof="${esc(proof.file)}" data-proof-type="${esc(proof.type)}" data-proof-title="${esc(proof.label)}">${esc(proof.label)} ↗</button>`).join('')}</div>` : '') +
      `</div></div></div></div>`;
  }).join('');
  return '<div class="git">' + items + '</div>';
}
function monitorHTML() {
  const categories = ['learning', 'exploring', 'practicing', 'academic', 'specialization', 'availability'];
  return '<div class="mon"><div class="monh"><span class="dot"></span><span>NIDHI OS | ACTIVITY MONITOR v1.0</span><span class="monprompt">nidhi@workspace:~$ ./activity.monitor</span></div>' +
    activity.map(([k, v, d], i) => `<div class="mrow m-${categories[i] || 'default'}"><u>${esc(k)}</u><span class="mlead"></span>${d ? '<span class="dot"></span>' : ''}<em>${esc(v)}</em></div>`).join('') +
    '<div class="mfoot">last refreshed <span id="mtime"></span></div></div>';
}
const faqItems = [
  ['What are you studying?', 'I am pursuing a B.Tech in Computer Engineering at Smt. Indira Gandhi College of Engineering, Ghansoli.'],
  ['What developer role are you targeting?', 'Java Full Stack Developer internships, with strong interest in backend development.'],
  ['Which Java technologies are you working with?', 'Java, Spring Boot, Spring Security, JDBC and Maven.'],
  ['What frontend technologies do you know?', 'HTML, CSS, JavaScript and React.'],
  ['Which database do you use?', 'MySQL for relational database practice and application data storage.'],
  ['What kind of applications interest you?', 'Full-stack applications with Java backends, REST APIs, database integration and responsive frontend interfaces.'],
  ['How can I contact you?', 'Use contact.sh to find my email, LinkedIn and GitHub links.']
];

function faqHTML() {
  return `<div class="faq-file"><div class="md-path"># FAQ.md</div><div class="faq-heading"><div><span class="faq-kicker">RECRUITER QUICK READ</span><h2>Frequently Asked Questions</h2><p class="faq-intro">A few things you may want to know.</p></div><span class="faq-count">${String(faqItems.length).padStart(2, '0')} ANSWERS</span></div><div class="faq-grid">${faqItems.map(([q,a],i)=>`<article class="faq-card"><div class="faq-card-top"><span class="faq-index">${String(i+1).padStart(2, '0')}</span><span class="faq-tag">${i===6?'CONTACT':'PROFILE'}</span></div><h3>${esc(q)}</h3><p>${esc(a)}</p></article>`).join('')}</div></div>`;
}
function notFoundHTML(filename='unknown.file') {
  return `<div class="not-found"><div class="nf-code">404</div><h2>File not found</h2><p><code>${esc(filename)}</code> does not exist in this workspace.</p><p>Perhaps this file hasn’t been created yet. Choose another file from Explorer.</p></div>`;
}

let booting = false, skipBoot = () => {};

const files = {
  'Nidhi.java': { cmd: 'java Nidhi', out: 'Hello, recruiter!', lines: [
    '<b>public class</b> <u>Nidhi</u> {',
    '    String role = <em>"Java Full Stack Developer"</em>;',
    '    String college = <em>"Smt. Indira Gandhi College of Engineering (SIGCE), Ghansoli, Navi Mumbai"</em>;',
    '    String degree = <em>"B.Tech Computer Engineering"</em>;',
    '    String focus = <em>"Backend development and full-stack applications"</em>;',
    '    String[] hobbies = {<em>"dance"</em>, <em>"reading"</em>, <em>"photography"</em>};',
    '',
    '    <b>boolean</b> openToInternship() {',
    '        <b>return true</b>;',
    '    }',
    '}'] },
  'skills.json': { cmd: 'cat skills.json', html: skillsHTML, n: Object.values(skillGroups).flat().length },
  'Projects.java': { cmd: 'mvn spring-boot:run', run: 'shots', lines: [
    '<s>// Projects</s>',
    '<s>// Campus skill-exchange platform. Solo project.</s>',
    '<s>// Students discover each other and swap skills.</s>',
    '<b>class</b> <u>SkillSwapCampusConnect</u> {',
    '    auth     = <em>"Spring Security + JWT"</em>;',
    '    backend  = <em>"Spring Boot, REST APIs, layered"</em>;',
    '    database = <em>"MySQL + JDBC"</em>;',
    '    features = [<em>"profiles"</em>, <em>"discovery"</em>, <em>"swap requests"</em>];',
    '}'] },
  'journey.log': { cmd: 'git log --graph journey', html: gitHTML, n: journey.length },
  'activity.monitor': { cmd: './activity.monitor', html: monitorHTML, n: activity.length },
  'resume.pdf': { cmd: 'open resume.pdf', resume: true, lines: [
    '<s>// Resume</s>'] },
  'contact.sh': { cmd: './contact.sh', run: 'links', lines: [
    '<s>#!/bin/bash</s>',
    '<b>echo</b> <em>"Open to internships. Say hi."</em>',
    '<s># press Run</s>'] },
  'FAQ.md': { cmd: 'cat FAQ.md', html: faqHTML, n: faqItems.length }
};
const sectionLabels = {
  'Nidhi.java': 'About',
  'skills.json': 'Skills',
  'Projects.java': 'Projects',
  'journey.log': 'Experience & Certifications',
  'activity.monitor': 'Activity',
  'resume.pdf': 'Resume',
  'contact.sh': 'Contact',
  'FAQ.md': 'FAQ'
};
const EMAIL = 'nidhinikam1904@gmail.com';
const links = [
  ['Email', 'mailto:nidhinikam1904@gmail.com'],
  ['LinkedIn', 'https://www.linkedin.com/in/nidhi-nikam-a57565308/'],
  ['GitHub', 'https://github.com/Nidhi-Nikam'],
  ['HackerRank', 'https://www.hackerrank.com/profile/nidhinikam1904']
];
const $ = id => document.getElementById(id);
let timer;

function log(text, cls = '') {
  const d = document.createElement('div');
  d.textContent = text; d.className = cls;
  $('term').append(d);
  $('term').parentElement.scrollTop = 1e6;
}

function add(tag, cls, parent = $('extra')) {
  const e = document.createElement(tag);
  e.className = cls; parent.append(e);
  return e;
}

function link(parent, text, href) {
  const a = add('a', '', parent);
  a.textContent = text; a.href = href;
  if (href.startsWith('http')) { a.target = '_blank'; a.rel = 'noopener'; }
}

function run(type) {
  $('extra').innerHTML = '';
  if (type === 'links') {
    const box = add('div', 'links');
    links.forEach(([t, h]) => link(box, t, h));
    const copy = add('button', 'run', box);
    copy.textContent = 'Copy email';
    copy.style.margin = 0;
    copy.onclick = () => navigator.clipboard.writeText(EMAIL)
      .then(() => log('Email copied.'), () => log(EMAIL));
    log('Choose a way to reach me.');
  } else {
    const box = add('div', 'links');
    link(box, 'View code', 'https://github.com/Nidhi-Nikam/SkillSwap-CampusConnect-v2');
    const shots = add('div', 'shots');
    // add skillswap1.png, skillswap2.png, skillswap3.png to show screenshots
    [1, 2, 3].forEach(n => {
      const img = add('img', '', shots);
      img.alt = 'SkillSwap screenshot ' + n; img.tabIndex = 0;
      img.onerror = () => img.remove();
      img.src = `skillswap${n}.png`;
    });
    log('SkillSwap ready.');
  }
}

let openTabs = [];
let activeFile = null;
let activeMobileSection = 'home';
let mobileNavScrollTarget = null;
let mobileNavScrollTimer;
const mobileSectionNav = $('mobileSectionNav');
const mobileSectionViewport = matchMedia('(max-width: 767px)');
const tabletProfileViewport = matchMedia('(min-width: 768px) and (max-width: 1024px)');
const sectionScrollBehavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
const scrollPositions = Object.create(null);
const editorScroll = document.querySelector('.work section');
const profileAside = $('home');
const profileSentinel = $('profileCollapseSentinel');
const profileHeader = $('siteHeader');
const profileHeaderActions = profileHeader.querySelector('.mobile-header-actions');
let profilePlaceholder = null;
let profileCollapsed = false;
let profileMode = null;
let profileObserver = null;
let profileScrollFrame = 0;

function setProfileCollapsed(collapsed) {
  if (collapsed === profileCollapsed) return;
  if (collapsed) {
    const rect = profileAside.getBoundingClientRect();
    const placeholder = document.createElement('div');
    placeholder.className = 'profile-placeholder';
    placeholder.setAttribute('aria-hidden', 'true');
    placeholder.style.height = Math.ceil(rect.height) + 'px';
    if (tabletProfileViewport.matches) {
      placeholder.style.width = Math.ceil(rect.width) + 'px';
      placeholder.style.flex = '0 0 ' + Math.ceil(rect.width) + 'px';
    } else {
      placeholder.style.flex = '0 0 ' + Math.ceil(rect.height) + 'px';
    }
    profileAside.parentElement.insertBefore(placeholder, profileAside);
    profilePlaceholder = placeholder;
    profileAside.style.transition = 'none';
    profileAside.style.transform = 'translateY(' + Math.round(rect.top) + 'px)';
    profileHeader.insertBefore(profileAside, profileHeaderActions);
    document.body.classList.add('profile-collapsed');
    profileCollapsed = true;
    void profileAside.offsetHeight;
    profileAside.style.removeProperty('transition');
    requestAnimationFrame(() => profileAside.style.removeProperty('transform'));
    return;
  }

  if (profilePlaceholder && profilePlaceholder.isConnected) {
    const currentTop = profileAside.getBoundingClientRect().top;
    const targetTop = profilePlaceholder.getBoundingClientRect().top;
    profileAside.style.transition = 'none';
    profileAside.style.transform = 'translateY(' + Math.round(currentTop - targetTop) + 'px)';
    profilePlaceholder.replaceWith(profileAside);
  }
  profilePlaceholder = null;
  document.body.classList.remove('profile-collapsed');
  profileCollapsed = false;
  void profileAside.offsetHeight;
  profileAside.style.removeProperty('transition');
  requestAnimationFrame(() => profileAside.style.removeProperty('transform'));
}

function checkProfileCollapse() {
  profileScrollFrame = 0;
  if (profileMode === 'mobile') {
    const topOffset = profileHeader.offsetHeight + mobileSectionNav.offsetHeight + 48;
    setProfileCollapsed(profileSentinel.getBoundingClientRect().top < topOffset);
  } else if (profileMode === 'tablet') {
    setProfileCollapsed(editorScroll.scrollTop > 88);
  }
}

function scheduleProfileCollapseCheck() {
  if (profileScrollFrame) return;
  profileScrollFrame = requestAnimationFrame(checkProfileCollapse);
}

function configureProfileCollapse() {
  if (profileObserver) {
    profileObserver.disconnect();
    profileObserver = null;
  }
  window.removeEventListener('scroll', scheduleProfileCollapseCheck);
  editorScroll.removeEventListener('scroll', scheduleProfileCollapseCheck);

  const nextMode = mobileSectionViewport.matches ? 'mobile'
    : tabletProfileViewport.matches ? 'tablet' : null;
  if (nextMode !== profileMode) {
    setProfileCollapsed(false);
    profileMode = nextMode;
  }
  if (profileMode === 'mobile' && 'IntersectionObserver' in window) {
    const topOffset = profileHeader.offsetHeight + mobileSectionNav.offsetHeight + 48;
    profileObserver = new IntersectionObserver(entries => {
      if (profileMode !== 'mobile') return;
      setProfileCollapsed(!entries[0].isIntersecting);
    }, { rootMargin: '-' + topOffset + 'px 0px 0px 0px', threshold: 0 });
    profileObserver.observe(profileSentinel);
  } else if (profileMode === 'mobile') {
    window.addEventListener('scroll', scheduleProfileCollapseCheck, { passive: true });
    scheduleProfileCollapseCheck();
  } else if (profileMode === 'tablet') {
    editorScroll.addEventListener('scroll', scheduleProfileCollapseCheck, { passive: true });
    scheduleProfileCollapseCheck();
  }
}

configureProfileCollapse();
window.addEventListener('resize', configureProfileCollapse);

function sectionKeyForFile(name) {
  const sections = {
    'Nidhi.java': 'home',
    'skills.json': 'skills',
    'Projects.java': 'projects',
    'journey.log': 'experience',
    'activity.monitor': 'activity',
    'resume.pdf': 'resume',
    'contact.sh': 'contact',
    'FAQ.md': 'faq'
  };
  return sections[name] || 'home';
}

function setMobileSection(section, reveal = true) {
  const selected = mobileSectionNav.querySelector(`[data-mobile-section="${section}"]`);
  if (!selected) return;
  const changed = activeMobileSection !== section;
  activeMobileSection = section;
  mobileSectionNav.querySelectorAll('[data-mobile-section]').forEach(button => {
    if (button === selected) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });
  if (reveal && changed && mobileSectionViewport.matches) {
    selected.scrollIntoView({ behavior: sectionScrollBehavior, block: 'nearest', inline: 'nearest' });
  }
}

function updateMobileSectionFromScroll() {
  if (!mobileSectionViewport.matches || !activeFile || mobileNavScrollTarget) return;
  let section = sectionKeyForFile(activeFile);
  const stickyOffset = document.querySelector('header').offsetHeight + mobileSectionNav.offsetHeight;
  if (activeFile === 'Nidhi.java') {
    section = window.scrollY > 8 ? 'about' : 'home';
  } else if (activeFile === 'journey.log') {
    const firstCertification = editorScroll.querySelector('.tag-certification');
    if (firstCertification && firstCertification.getBoundingClientRect().top <= stickyOffset + window.innerHeight * .35) {
      section = 'certifications';
    }
  }
  setMobileSection(section);
}

function scrollToMobileSection(section) {
  if (!mobileSectionViewport.matches) return;
  let target = section === 'home' ? $('home') : editorScroll;
  if (section === 'certifications') {
    target = editorScroll.querySelector('.tag-certification') || editorScroll;
  }
  clearTimeout(mobileNavScrollTimer);
  mobileNavScrollTarget = section;
  target.scrollIntoView({ behavior: sectionScrollBehavior, block: 'start' });
  mobileNavScrollTimer = setTimeout(() => {
    mobileNavScrollTarget = null;
  }, 700);
}

function mobileSectionFromLocation() {
  const hashSection = window.location.hash.match(/^#section=([a-z]+)$/);
  const section = hashSection ? hashSection[1] : 'home';
  return mobileSectionNav.querySelector(`[data-mobile-section="${section}"]`) ? section : 'home';
}

function restoreMobileSectionFromHistory() {
  const section = mobileSectionFromLocation();
  const button = mobileSectionNav.querySelector(`[data-mobile-section="${section}"]`);
  openFile(button.dataset.file, section, false);
  scrollToMobileSection(section);
}

mobileSectionNav.addEventListener('click', event => {
  const button = event.target.closest('[data-mobile-section]');
  if (!button) return;
  const section = button.dataset.mobileSection;
  openFile(button.dataset.file, section);
  scrollToMobileSection(section);
});

window.addEventListener('popstate', restoreMobileSectionFromHistory);
window.addEventListener('scroll', updateMobileSectionFromScroll, { passive: true });
editorScroll.addEventListener('scroll', updateMobileSectionFromScroll, { passive: true });

const swipeRegion = $('portfolioContent');
const ignoredSwipeTargets = 'a,button,input,textarea,select,summary,img,[contenteditable="true"],[role="button"],[role="tab"],.term,.shots,.faq-grid,.faq-card,.commit,.git,.mon,[data-swipe-ignore]';
const swipeThreshold = 64;
let swipeStart = null;

function isIgnoredSwipeTarget(target) {
  if (target.closest(ignoredSwipeTargets)) return true;
  for (let element = target; element && element !== swipeRegion; element = element.parentElement) {
    const overflowX = getComputedStyle(element).overflowX;
    if (element.scrollWidth > element.clientWidth + 4 && (overflowX === 'auto' || overflowX === 'scroll')) return true;
  }
  return false;
}

swipeRegion.addEventListener('pointerdown', event => {
  if (!mobileSectionViewport.matches || event.pointerType !== 'touch' || !event.isPrimary) {
    swipeStart = null;
    return;
  }
  const target = event.target instanceof Element ? event.target : null;
  if (!target || isIgnoredSwipeTarget(target)) {
    swipeStart = null;
    return;
  }
  swipeStart = { x: event.clientX, y: event.clientY, pointerId: event.pointerId };
}, { passive: true });

swipeRegion.addEventListener('pointerup', event => {
  if (!swipeStart || event.pointerId !== swipeStart.pointerId) return;
  const start = swipeStart;
  swipeStart = null;
  const target = event.target instanceof Element ? event.target : null;
  if (!mobileSectionViewport.matches || !target || isIgnoredSwipeTarget(target)) return;
  const deltaX = event.clientX - start.x;
  const deltaY = event.clientY - start.y;
  if (Math.abs(deltaX) < swipeThreshold || Math.abs(deltaX) < Math.abs(deltaY) * 1.35) return;

  const editorFiles = Object.keys(files).filter(name => !name.endsWith('/'));
  const currentIndex = editorFiles.indexOf(activeFile);
  const nextIndex = currentIndex + (deltaX < 0 ? 1 : -1);
  if (currentIndex < 0 || nextIndex < 0 || nextIndex >= editorFiles.length) return;
  openFile(editorFiles[nextIndex]);
}, { passive: true });

swipeRegion.addEventListener('pointercancel', () => { swipeStart = null; }, { passive: true });

editorScroll.addEventListener('scroll', () => {
  if (activeFile) scrollPositions[activeFile] = editorScroll.scrollTop;
}, { passive: true });

const fileIcons = {
  html: '<svg viewBox="0 0 24 24"><path fill="#e44d26" d="M4 2h16l-1.5 17L12 22l-6.5-3z"/><path fill="#f16529" d="M12 20.1l5.2-1.4 1.2-14.8H12z"/><path fill="#fff" d="M7.4 6h9.2l-.2 2H9.6l.2 2h6.4l-.6 5.3-3.6 1-3.6-1-.2-2h2l.1.6 1.7.5 1.7-.5.2-2H8.2z"/></svg>',
  css: '<svg viewBox="0 0 24 24"><path fill="#663399" d="M4 2h16l-1.5 17L12 22l-6.5-3z"/><path fill="#fff" d="M7.3 6h9.4l-.2 2H9.6l.2 2h6.3l-.6 5.3-3.5 1-3.6-1-.2-2h2l.1.6 1.7.5 1.7-.5.2-2H8.1z"/></svg>',
  javascript: '<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="1" fill="#f7df1e"/><text x="5" y="17" fill="#222" font-size="9" font-weight="700" font-family="Arial,sans-serif">JS</text></svg>',
  react: '<svg viewBox="0 0 24 24" fill="none" stroke="#61dafb" stroke-width="1.25"><ellipse cx="12" cy="12" rx="10" ry="3.8"/><ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(120 12 12)"/><circle cx="12" cy="12" r="1.7" fill="#61dafb" stroke="none"/></svg>',
  typescript: '<svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="1" fill="#3178c6"/><text x="5" y="17" fill="#fff" font-size="9" font-weight="700" font-family="Arial,sans-serif">TS</text></svg>',
  python: '<svg viewBox="0 0 24 24"><path fill="#3776ab" d="M11.8 2C7 2 7.3 4.1 7.3 4.1v3h4.6v1H5.5S2 7.7 2 12.5s3.1 4.6 3.1 4.6h1.8v-2.5s-.1-3.1 3-3.1h5s2.8 0 2.8-2.8V4.5S18.1 2 11.8 2zm-2.5 2a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8z"/><path fill="#ffd343" d="M12.2 22c4.8 0 4.5-2.1 4.5-2.1v-3h-4.6v-1h6.4s3.5.4 3.5-4.4-3.1-4.6-3.1-4.6h-1.8v2.5s.1 3.1-3 3.1h-5s-2.8 0-2.8 2.8v4.2S5.9 22 12.2 22zm2.5-2a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8z"/></svg>',
  java: '<svg viewBox="0 0 24 24" fill="none" stroke-linecap="round"><path d="M8 9c-2 2 3 2 1 4M12 7c-3 3 4 3 1 6M16 9c-2 2 3 2 1 4" stroke="#f89820" stroke-width="1.5"/><path d="M5 15h14l-1.5 4H7zM8 21h9M6 17h12" stroke="#5382a1" stroke-width="1.5"/></svg>',
  json: '<svg viewBox="0 0 24 24"><text x="2" y="18" fill="#e5c07b" font-size="17" font-weight="700" font-family="Consolas,monospace">{ }</text></svg>',
  markdown: '<svg viewBox="0 0 24 24"><rect x="1.5" y="4" width="21" height="16" rx="2" fill="#519aba"/><path d="M5 16V9l3 3 3-3v7M15 12l2 2 2-2M17 9v5" fill="none" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>',
  image: '<svg viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="18" rx="2" fill="#30343b" stroke="#9da5b4" stroke-width="1.4"/><circle cx="8" cy="9" r="2" fill="#e5c07b"/><path d="m3 18 6-6 3.5 3 3-4L21 17v3H3z" fill="#4ec9b0"/></svg>',
  pdf: '<svg viewBox="0 0 24 24"><path fill="#e06c75" d="M5 2h9l5 5v15H5z"/><path fill="#f2a0a5" d="M14 2v5h5"/><text x="6" y="16" fill="#fff" font-size="5.5" font-weight="700" font-family="Arial,sans-serif">PDF</text></svg>',
  folder: '<svg viewBox="0 0 24 24"><path fill="#dcb67a" d="M2 5a2 2 0 0 1 2-2h6l2 2h8a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z"/><path fill="#f0c674" d="M2 8h20l-2 10H4z"/></svg>',
  shell: '<svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2" fill="#252526" stroke="#75be75" stroke-width="1.5"/><path d="m6 9 3 3-3 3m6 0h5" fill="none" stroke="#75be75" stroke-width="1.6"/></svg>',
  log: '<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16" stroke="#4ec9b0" stroke-width="2"/></svg>',
  monitor: '<svg viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="15" rx="2" fill="#252526" stroke="#4ec9b0" stroke-width="1.5"/><path d="M9 22h6m-3-4v4" stroke="#4ec9b0" stroke-width="1.5"/><circle cx="18" cy="7" r="1.5" fill="#4ec9b0"/></svg>',
  default: '<svg viewBox="0 0 24 24"><path d="M5 2h9l5 5v15H5z" fill="#9da5b4"/><path d="M14 2v5h5M8 12h8M8 16h8" fill="none" stroke="#252526" stroke-width="1.4"/></svg>'
};
function fileGlyph(name) {
  const lower = name.toLowerCase();
  let type = 'default';
  if (lower.endsWith('/')) type = 'folder';
  else if (/\.html?$/.test(lower)) type = 'html';
  else if (lower.endsWith('.css')) type = 'css';
  else if (/\.(jsx|tsx)$/.test(lower)) type = 'react';
  else if (/\.(js|mjs|cjs)$/.test(lower)) type = 'javascript';
  else if (lower.endsWith('.ts')) type = 'typescript';
  else if (lower.endsWith('.py')) type = 'python';
  else if (lower.endsWith('.java')) type = 'java';
  else if (lower.endsWith('.json')) type = 'json';
  else if (/\.(md|markdown)$/.test(lower)) type = 'markdown';
  else if (/\.(png|jpe?g|gif|webp|svg|ico)$/.test(lower)) type = 'image';
  else if (lower.endsWith('.pdf')) type = 'pdf';
  else if (lower.endsWith('.sh')) type = 'shell';
  else if (lower.endsWith('.log')) type = 'log';
  else if (lower.endsWith('.monitor')) type = 'monitor';
  return [fileIcons[type], type];
}
function renderTabs() {
  $('tablist').innerHTML = openTabs.map(name => {
    const [glyph, type] = fileGlyph(name);
    const active = name === activeFile;
    return `<div class="editor-tab ${active ? 'active' : ''}" role="presentation">` +
      `<button class="tab-open" type="button" role="tab" aria-selected="${active}" data-file="${esc(name)}">` +
      `<span class="file-glyph ${type}" aria-hidden="true">${glyph}</span><span class="tab-name">${esc(name)}</span></button>` +
      `<button class="tab-close" type="button" aria-label="Close ${esc(name)}" data-close="${esc(name)}">×</button></div>`;
  }).join('');
}
function fileLanguage(name) {
  const lower = name.toLowerCase();
  if (/\.(html?)$/.test(lower)) return 'HTML';
  if (lower.endsWith('.css')) return 'CSS';
  if (/\.(jsx|tsx)$/.test(lower)) return 'React JSX';
  if (/\.(js|mjs|cjs)$/.test(lower)) return 'JavaScript';
  if (/\.(ts|mts|cts)$/.test(lower)) return 'TypeScript';
  if (lower.endsWith('.py')) return 'Python';
  if (lower.endsWith('.java')) return 'Java';
  if (lower.endsWith('.json')) return 'JSON';
  if (lower.endsWith('.sh')) return 'Shell Script';
  if (/\.(md|markdown)$/.test(lower)) return 'Markdown';
  if (/\.(log|monitor)$/.test(lower)) return 'Log';
  if (lower.endsWith('.pdf')) return 'PDF';
  return 'Plain Text';
}
function updateStatusBar(name) {
  const language = fileLanguage(name);
  $('statusLanguage').textContent = language;
  $('statusLanguage').title = `Selected file type: ${language}`;
  const encoding = document.characterSet.toUpperCase();
  $('statusEncoding').textContent = encoding;
  $('statusEncoding').title = `Portfolio document encoding: ${encoding}`;
}
function renderFile(name, mobileSection) {
  const f = files[name];
  if (!f) return;
  if (activeFile) scrollPositions[activeFile] = editorScroll.scrollTop;
  clearTimeout(timer);
  document.body.classList.remove('instant');
  activeFile = name;
  setMobileSection(mobileSection || sectionKeyForFile(name));
  updateStatusBar(name);
  renderTabs();
  document.querySelectorAll('#files button').forEach(b => {
    const active = b.dataset.file === name;
    b.classList.toggle('on', active);
    if (active) b.setAttribute('aria-current', 'page');
    else b.removeAttribute('aria-current');
  });
  $('code').innerHTML = f.html ? f.html() : f.lines.map((l, i) =>
    `<div class="line" style="animation-delay:${i * .25}s"><i>${i + 1}</i><span>${l || ' '}</span></div>`).join('');
  editorScroll.scrollTop = scrollPositions[name] || 0;
  tick();
  $('extra').innerHTML = ''; $('term').innerHTML = '';
  const done = () => {
    if (activeFile !== name) return;
    log('$ ' + f.cmd, 'cmd');
    if (f.out) log(f.out);
    if (f.run === 'shots') run(f.run);
    else if (f.run) {
      const b = add('button', 'run');
      b.textContent = '▶ Run';
      b.onclick = () => run(f.run);
    }
    if (f.resume) fetch('resume.pdf', { method: 'HEAD' }).then(r => {
      if (!r.ok) throw 0;
      if (activeFile === name) link(add('div', 'links'), 'Download resume', 'resume.pdf');
    }).catch(() => { if (activeFile === name) log('Resume coming soon.'); });
    timer = null;
  };
  timer = setTimeout(done, (f.html ? f.n : f.lines.length) * 250 + 300);
  $('skip').onclick = () => {
    document.body.classList.add('instant');
    if (timer) { clearTimeout(timer); done(); }
  };
}
function openFile(name, mobileSection, recordHistory = true) {
  if (!files[name]) return;
  if (!openTabs.includes(name)) openTabs.push(name);
  const section = mobileSection || (name === activeFile ? activeMobileSection : sectionKeyForFile(name));
  if (recordHistory && mobileSectionViewport.matches && section !== activeMobileSection) {
    const url = new URL(window.location.href);
    url.hash = 'section=' + section;
    window.history.pushState({ mobileSection: section }, '', url);
  }
  renderFile(name, section);
}
$('tablist').addEventListener('click', e => {
  const close = e.target.closest('[data-close]');
  if (close) {
    const name = close.dataset.close;
    const index = openTabs.indexOf(name);
    openTabs = openTabs.filter(file => file !== name);
    if (activeFile === name) {
      const next = openTabs[Math.min(index, openTabs.length - 1)] || 'Nidhi.java';
      if (!openTabs.includes(next)) openTabs.push(next);
      openFile(next);
    } else {
      renderTabs();
    }
    return;
  }
  const tab = e.target.closest('[data-file]');
  if (tab) openFile(tab.dataset.file);
});

Object.keys(files).forEach(name => {
  const b = add('button', '', $('files'));
  const [glyph, type] = fileGlyph(name);
  b.innerHTML = `<span class="file-glyph ${type}" aria-hidden="true">${glyph}</span><span class="explorer-label">${esc(sectionLabels[name] || name)}</span>`;
  b.dataset.file = name;
  b.title = `${sectionLabels[name] || name} — ${name}`;
  b.onclick = () => openFile(name);
});

const appLayout = document.querySelector('.app');
const explorer = document.querySelector('.app nav');
const editorPanel = document.querySelector('.app main');
const explorerHandle = $('explorerResize');
const terminalHandle = $('terminalResize');
const terminalPanel = document.querySelector('.term');
const mobilePanels = matchMedia('(max-width: 1024px)');
let explorerWidth = window.innerWidth > 1024 ? 230 : 205;
let terminalHeight = 170;

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}
function explorerBounds() {
  return { min: 180, max: Math.max(180, Math.min(360, appLayout.clientWidth - 326)) };
}
function setExplorerWidth(value) {
  const bounds = explorerBounds();
  explorerWidth = clamp(value, bounds.min, bounds.max);
  explorer.style.width = explorerWidth + 'px';
  explorer.style.flexBasis = explorerWidth + 'px';
  explorerHandle.setAttribute('aria-valuemin', bounds.min);
  explorerHandle.setAttribute('aria-valuemax', bounds.max);
  explorerHandle.setAttribute('aria-valuenow', Math.round(explorerWidth));
}
function terminalBounds() {
  const reserved = document.querySelector('.tab').offsetHeight + $('statusBar').offsetHeight + 136;
  return { min: 110, max: Math.max(110, Math.min(420, editorPanel.clientHeight - reserved)) };
}
function setTerminalHeight(value) {
  const bounds = terminalBounds();
  terminalHeight = clamp(value, bounds.min, bounds.max);
  editorPanel.style.setProperty('--terminal-height', terminalHeight + 'px');
  terminalHandle.setAttribute('aria-valuemin', bounds.min);
  terminalHandle.setAttribute('aria-valuemax', bounds.max);
  terminalHandle.setAttribute('aria-valuenow', Math.round(terminalHeight));
}
function syncPanelLayout() {
  if (mobilePanels.matches) {
    explorer.style.removeProperty('width');
    explorer.style.removeProperty('flex-basis');
    terminalPanel.classList.add('collapsed');
    $('terminalToggle').setAttribute('aria-expanded', 'false');
  } else {
    terminalPanel.classList.remove('collapsed');
    $('terminalToggle').setAttribute('aria-expanded', 'true');
    setExplorerWidth(explorerWidth);
    setTerminalHeight(terminalHeight);
  }
}
function bindResize(handle, axis, readValue, applyValue, getBounds) {
  let drag = null;
  const position = event => axis === 'x' ? event.clientX : event.clientY;
  function finish(event) {
    if (!drag || (event && event.pointerId !== drag.pointerId)) return;
    if (handle.hasPointerCapture(drag.pointerId)) handle.releasePointerCapture(drag.pointerId);
    drag = null;
    document.body.classList.remove(axis === 'x' ? 'resizing-columns' : 'resizing-rows');
  }
  handle.addEventListener('pointerdown', event => {
    if (mobilePanels.matches || (event.pointerType === 'mouse' && event.button !== 0)) return;
    event.preventDefault();
    drag = { pointerId: event.pointerId, start: position(event), value: readValue() };
    handle.setPointerCapture(event.pointerId);
    document.body.classList.add(axis === 'x' ? 'resizing-columns' : 'resizing-rows');
  });
  handle.addEventListener('pointermove', event => {
    if (!drag || event.pointerId !== drag.pointerId) return;
    const delta = position(event) - drag.start;
    applyValue(drag.value + (axis === 'x' ? delta : -delta));
  });
  handle.addEventListener('pointerup', finish);
  handle.addEventListener('pointercancel', finish);
  handle.addEventListener('keydown', event => {
    const bounds = getBounds();
    const increase = axis === 'x' ? event.key === 'ArrowRight' : event.key === 'ArrowDown';
    const decrease = axis === 'x' ? event.key === 'ArrowLeft' : event.key === 'ArrowUp';
    if (increase || decrease || event.key === 'Home' || event.key === 'End') {
      event.preventDefault();
      const step = event.shiftKey ? 40 : 16;
      const value = event.key === 'Home' ? bounds.min
        : event.key === 'End' ? bounds.max
          : readValue() + (increase ? step : -step);
      applyValue(value);
    }
  });
}
bindResize(explorerHandle, 'x', () => explorerWidth, setExplorerWidth, explorerBounds);
bindResize(terminalHandle, 'y', () => terminalHeight, setTerminalHeight, terminalBounds);
$('explorerToggle').addEventListener('click', () => {
  if (!mobilePanels.matches) return;
  const expanded = $('explorerToggle').getAttribute('aria-expanded') !== 'true';
  explorer.classList.toggle('collapsed', !expanded);
  $('explorerToggle').setAttribute('aria-expanded', String(expanded));
});
$('terminalToggle').addEventListener('click', () => {
  if (!mobilePanels.matches) return;
  const expanded = $('terminalToggle').getAttribute('aria-expanded') !== 'true';
  terminalPanel.classList.toggle('collapsed', !expanded);
  $('terminalToggle').setAttribute('aria-expanded', String(expanded));
});
window.addEventListener('resize', syncPanelLayout);
syncPanelLayout();
$('workProfileActions').addEventListener('click', e => {
  const button = e.target.closest('[data-open-file]');
  if (button) openFile(button.dataset.openFile);
});
$('statusBranch').addEventListener('click', () => $('branchDialog').showModal());
$('branchClose').onclick = () => $('branchDialog').close();
$('branchDialog').addEventListener('click', e => {
  if (e.target === $('branchDialog')) $('branchDialog').close();
});
$('statusAvailability').addEventListener('click', () => openFile('contact.sh'));
// click photo or screenshot to enlarge
document.addEventListener('click', e => {
  if (e.target.matches('aside img, .shots img')) {
    $('big').src = e.target.src;
    $('big').alt = e.target.alt;
    $('box').showModal();
  }
});
$('box').onclick = () => $('box').close();
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.matches('aside img, .shots img')) e.target.click();
});

// themes
const themeModes = ['system', 'dark', 'light', 'dracula'];
const systemTheme = matchMedia('(prefers-color-scheme: dark)');
let themeMode = document.documentElement.dataset.themeMode || 'system';

function applyTheme() {
  const resolvedTheme = themeMode === 'system' ? (systemTheme.matches ? 'dark' : 'light') : themeMode;
  const themeName = resolvedTheme[0].toUpperCase() + resolvedTheme.slice(1);
  document.body.classList.remove('light', 'dracula', 'dark');
  document.body.classList.add(resolvedTheme);
  document.documentElement.dataset.theme = resolvedTheme;
  document.documentElement.dataset.themeMode = themeMode;
  document.documentElement.style.colorScheme = resolvedTheme === 'light' ? 'light' : 'dark';
  $('theme').textContent = 'Theme: ' + themeName;
  $('theme').title = themeMode === 'system' ? 'Theme mode: System (' + themeName + ')' : 'Theme mode: ' + themeName;
  $('mobileTheme').setAttribute('aria-label', themeMode === 'system'
    ? 'Theme: System, currently ' + themeName
    : 'Theme: ' + themeName);
  $('mobileTheme').title = themeMode === 'system'
    ? 'Using system theme (' + themeName + '). Tap to choose a theme.'
    : 'Manual theme: ' + themeName + '. Tap to change or return to system.';
  document.querySelector('meta[name="theme-color"]').content =
    resolvedTheme === 'light' ? '#ffffff' : resolvedTheme === 'dracula' ? '#282a36' : '#1e1e1e';
}

function setTheme(mode) {
  if (!themeModes.includes(mode)) throw new RangeError('Unsupported theme mode: ' + mode);
  themeMode = mode;
  applyTheme();
  try {
    if (mode === 'system') localStorage.removeItem('theme');
    else localStorage.setItem('theme', mode);
  } catch {}
}

function cycleTheme() {
  setTheme(themeModes[(themeModes.indexOf(themeMode) + 1) % themeModes.length]);
}

applyTheme();
const onSystemThemeChange = () => {
  if (themeMode === 'system') applyTheme();
};
if (systemTheme.addEventListener) systemTheme.addEventListener('change', onSystemThemeChange);
else systemTheme.addListener(onSystemThemeChange);
$('theme').onclick = cycleTheme;
$('mobileTheme').onclick = cycleTheme;

// typeable terminal
const helpText = () => Object.keys(commands).join(', ') + ', git log, git log --oneline, cat skills.json, theme, clear, hire (Ctrl+K: command palette)';
const commands = {
  faq: 'FAQ.md', projects: 'Projects.java', skills: 'skills.json',
  journey: 'journey.log', activity: 'activity.monitor', contact: 'contact.sh', resume: 'resume.pdf'
};
$('form').onsubmit = e => {
  e.preventDefault();
  const c = $('in').value.trim().toLowerCase();
  $('in').value = '';
  if (!c) return;
  if (commands[c]) return openFile(commands[c]);
  if (c === 'cat skills.json') return openFile('skills.json');
  if (c === 'git log --oneline') {
    log('$ git log --oneline', 'cmd');
    journey.forEach((entry, i) => log(`${hash(entry.date + entry.title)}${i === 0 ? ' (HEAD -> main)' : ''} ${entry.tag}: ${entry.title}`));
    return;
  }
  if (c === 'git log') {
    log('$ git log', 'cmd');
    journey.forEach((entry, i) => {
      log(`commit ${hash(entry.date + entry.title)}${i === 0 ? ' (HEAD -> main)' : ''}`);
      log(`Date: ${entry.date}`);
      log(`${entry.tag}: ${entry.title}`);
      log(entry.desc);
      log('');
    });
    return;
  }
  if (c === 'clear') return $('term').replaceChildren();
  log('$ ' + c, 'cmd');
  if (/^(open|cat)\s+/.test(c)) {
    const requested = c.replace(/^(open|cat)\s+/, '').trim();
    if (files[requested]) return openFile(requested);
    $('code').innerHTML = notFoundHTML(requested);
    $('extra').innerHTML = '';
    log('404: file not found — ' + requested);
  }
  else if (c === 'help') log(helpText());
  else if (c === 'theme') cycleTheme();
  else if (c === 'hire' || c === 'sudo hire nidhi') {
    log('Great choice. Opening mail...');
    location.href = 'mailto:' + EMAIL;
  } else log('command not found: ' + c + ' (try help)');
};

// greeting by visitor's local time
const hour = new Date().getHours();
const hello = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
files['Nidhi.java'].out = hello + ', recruiter! Type help below.';
startBoot(() => {
  const section = mobileSectionFromLocation();
  const button = mobileSectionNav.querySelector(`[data-mobile-section="${section}"]`);
  openFile(button.dataset.file, section, false);
  if (section !== 'home') scrollToMobileSection(section);
});

// zoom only the code: buttons, or Ctrl + scroll over the editor
let size = 16;
function zoom(step) {
  size = Math.min(30, Math.max(12, size + step));
  $('code').style.setProperty('--zoom', size + 'px');
}
$('zin').onclick = () => zoom(2);
$('zout').onclick = () => zoom(-2);
document.querySelector('section').addEventListener('wheel', e => {
  if (!e.ctrlKey) return;
  e.preventDefault();
  zoom(e.deltaY < 0 ? 1 : -1);
}, { passive: false });

// git commit click: reveal details
$('code').addEventListener('click', e => {
  const proof = e.target.closest('.proof-open');
  if (proof) {
    const dialog = $('proofDialog');
    const isPdf = proof.dataset.proofType === 'pdf';
    $('proofTitle').textContent = proof.dataset.proofTitle || 'Certificate proof';
    $('proofFrame').hidden = !isPdf;
    $('proofImage').hidden = isPdf;
    $('proofFrame').src = isPdf ? proof.dataset.proof : 'about:blank';
    $('proofImage').src = isPdf ? '' : proof.dataset.proof;
    $('proofDownload').href = proof.dataset.proof;
    $('proofDownload').download = proof.dataset.proof.split('/').pop();
    dialog.showModal();
    return;
  }
  const skill = e.target.closest('.skill-token');
  if (skill) {
    const name = skill.dataset.skill;
    $('extra').innerHTML = '';
    const panel = add('div', 'skill-detail');
    const heading = add('strong', 'skill-detail-title', panel);
    heading.textContent = name;
    const description = add('p', '', panel);
    description.textContent = skillDetails[name] || 'Skill information coming soon.';
    skill.setAttribute('aria-pressed', 'true');
    document.querySelectorAll('.skill-token').forEach(token => {
      if (token !== skill) token.setAttribute('aria-pressed', 'false');
    });
    return;
  }
  const b = e.target.closest('.chead');
  if (!b) return;
  const c = b.parentElement, open = c.classList.toggle('open');
  b.setAttribute('aria-expanded', open);
});

$('proofClose').onclick = () => $('proofDialog').close();
$('proofDialog').addEventListener('click', e => {
  if (e.target === $('proofDialog')) $('proofDialog').close();
});

// live clock for activity.monitor
function tick() {
  const t = $('mtime');
  if (t) t.textContent = new Date().toLocaleString([], { dateStyle: 'medium', timeStyle: 'medium' });
}
setInterval(tick, 1000);

// boot animation: once per session
function startBoot(done) {
  let seen = false;
  try { seen = sessionStorage.getItem('booted'); } catch {}
  if (seen || matchMedia('(prefers-reduced-motion:reduce)').matches) return done();
  const el = $('boot'), out = $('bootlog'), bar = $('bootbar');
  const msgs = ['NIDHI OS v1.0', '[ OK ] loading profile', '[ OK ] mounting journey.log',
    '[ OK ] starting activity.monitor', '[ OK ] connecting terminal', 'Welcome. Starting portfolio...'];
  let i = 0, ticker, next, over = false;
  booting = true; el.classList.add('on'); $('bskip').focus();
  const finish = () => {
    if (over) return; over = true;
    clearInterval(ticker); clearTimeout(next);
    try { sessionStorage.setItem('booted', '1'); } catch {}
    bar.style.width = '100%';
    el.classList.add('out'); booting = false;
    done();
    setTimeout(() => el.classList.remove('on', 'out'), 400);
  };
  skipBoot = finish;
  $('bskip').onclick = finish;
  const line = () => {
    if (i >= msgs.length) { next = setTimeout(finish, 250); return; }
    const m = msgs[i++], d = document.createElement('div');
    out.append(d); bar.style.width = Math.round(i / msgs.length * 100) + '%';
    let c = 0;
    ticker = setInterval(() => {
      d.textContent = m.slice(0, ++c);
      if (c >= m.length) { clearInterval(ticker); next = setTimeout(line, 80); }
    }, 10);
  };
  line();
}

// command palette (Ctrl/Cmd + K)
const cmds = [
  ['Open FAQ', () => openFile('FAQ.md')],
  ['Open Profile', () => openFile('Nidhi.java')],
  ['Open Journey', () => openFile('journey.log')],
  ['Open Activity Monitor', () => openFile('activity.monitor')],
  ['Open Contact', () => openFile('contact.sh')],
  ['Change Theme', cycleTheme],
  ['Use System Theme', () => setTheme('system')],
  ['Open Terminal', () => { $('in').focus(); $('in').scrollIntoView({ block: 'nearest' }); }],
  ['Show Help', () => { log('$ help', 'cmd'); log(helpText()); $('term').scrollIntoView({ block: 'nearest' }); }]
];
let shown = [], sel = 0, prev = null;
const palOpen = () => $('pal').classList.contains('open');
function palSel(i) {
  sel = i;
  [...$('plist').children].forEach((li, k) => { li.classList.toggle('sel', k === i); li.setAttribute('aria-selected', k === i); });
  const a = shown.length && $('plist').children[i];
  if (a) { $('pin').setAttribute('aria-activedescendant', a.id); a.scrollIntoView({ block: 'nearest' }); }
}
function palRender() {
  const q = $('pin').value.toLowerCase().split(/\s+/).filter(Boolean);
  shown = cmds.filter(c => q.every(w => c[0].toLowerCase().includes(w)));
  $('plist').innerHTML = shown.length
    ? shown.map((c, i) => `<li id="pc${i}" role="option" data-i="${i}">${c[0]}</li>`).join('')
    : '<li class="none">No matching commands</li>';
  palSel(0);
}
function palShow() {
  if (booting || palOpen()) return;
  prev = document.activeElement;
  if ($('box').open) $('box').close();
  $('pal').hidden = false; $('pin').value = ''; palRender();
  requestAnimationFrame(() => { $('pal').classList.add('open'); $('pin').focus(); });
}
function palClose() {
  if (!palOpen()) return;
  $('pal').classList.remove('open');
  setTimeout(() => { if (!palOpen()) $('pal').hidden = true; }, 200);
  if (prev && prev.focus) prev.focus();
}
function palRun(i) {
  const c = shown[i];
  if (!c) return;
  palClose(); c[1]();
}
$('kbtn').onclick = palShow;
$('pin').oninput = palRender;
$('pin').onkeydown = e => {
  const n = shown.length;
  if (e.key === 'ArrowDown' && n) { e.preventDefault(); palSel((sel + 1) % n); }
  else if (e.key === 'ArrowUp' && n) { e.preventDefault(); palSel((sel - 1 + n) % n); }
  else if (e.key === 'Enter') { e.preventDefault(); palRun(sel); }
  else if (e.key === 'Tab') e.preventDefault();
};
$('plist').onclick = e => { const li = e.target.closest('li[data-i]'); if (li) palRun(+li.dataset.i); };
$('plist').onmousemove = e => { const li = e.target.closest('li[data-i]'); if (li && +li.dataset.i !== sel) palSel(+li.dataset.i); };
$('pal').onmousedown = e => { if (e.target === $('pal')) palClose(); };
document.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    palOpen() ? palClose() : palShow();
  } else if (e.key === 'Escape') {
    if (booting) skipBoot(); else palClose();
  }
});
