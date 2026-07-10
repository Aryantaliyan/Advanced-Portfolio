// ==== Year ====
document.getElementById('year').textContent = new Date().getFullYear();

// ==== Scroll progress + nav scrolled state ====
const nav = document.getElementById('nav');
const bar = document.getElementById('scroll-bar');
function onScroll(){
  const h = document.documentElement;
  const total = h.scrollHeight - h.clientHeight;
  const p = total > 0 ? (h.scrollTop/total)*100 : 0;
  bar.style.width = p + '%';
  nav.classList.toggle('scrolled', h.scrollTop > 20);
}
onScroll();
window.addEventListener('scroll', onScroll, { passive:true });

// ==== Active section ====
const navLinks = document.querySelectorAll('.nav-links a');
const sections = ['home','about','skills','projects','experience','contact']
  .map(id => document.getElementById(id)).filter(Boolean);
const obs = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      navLinks.forEach(a=>a.classList.toggle('active', a.dataset.nav === e.target.id));
    }
  });
},{ rootMargin:'-40% 0px -55% 0px' });
sections.forEach(s => obs.observe(s));

// ==== Mobile menu ====
const menuBtn = document.getElementById('menu-btn');
const menu = document.getElementById('mobile-menu');
menuBtn.addEventListener('click', ()=> menu.classList.toggle('open'));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', ()=> menu.classList.remove('open')));

// ==== Mouse spotlight ====
const spot = document.getElementById('spotlight');
window.addEventListener('mousemove', (e)=>{
  spot.style.setProperty('--mx', e.clientX+'px');
  spot.style.setProperty('--my', e.clientY+'px');
});

// ==== Particles ====
const particles = document.getElementById('particles');
for(let i=0;i<28;i++){
  const s = document.createElement('span');
  const size = 1 + (i%3);
  s.style.width = s.style.height = size+'px';
  s.style.left = ((i*37)%100)+'%';
  s.style.top = ((i*53)%100)+'%';
  s.style.animationDelay = ((i%10)*0.6)+'s';
  particles.appendChild(s);
}

// ==== Reveal on scroll ====
const rObs = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); rObs.unobserve(e.target);} });
},{ threshold:.12 });
document.querySelectorAll('.reveal').forEach(el=>rObs.observe(el));

// ==== Typewriter ====
const titles = ["Full Stack Developer","Backend Developer","Problem Solver","Open Source Enthusiast"];
const tw = document.getElementById('typewriter');
let tIdx=0, tText='', deleting=false;
function tick(){
  const cur = titles[tIdx];
  if(!deleting){
    tText = cur.slice(0, tText.length+1);
    tw.textContent = tText;
    if(tText === cur){ deleting = true; return setTimeout(tick, 1400); }
    setTimeout(tick, 80);
  } else {
    tText = cur.slice(0, tText.length-1);
    tw.textContent = tText;
    if(tText === ''){ deleting = false; tIdx=(tIdx+1)%titles.length; }
    setTimeout(tick, 40);
  }
}
tick();

// ==== Code editor content ====
const codeLines = [
  '<span class="tk-k">const</span> <span class="tk-v">engineer</span> <span class="tk-p">=</span> <span class="tk-p">{</span>',
  '  <span class="tk-a">name</span>: <span class="tk-s">"Aryan Taliyan"</span>,',
  '  <span class="tk-a">role</span>: <span class="tk-s">"Software Engineer"</span>,',
  '  <span class="tk-a">languages</span>: [<span class="tk-s">"C"</span>, <span class="tk-s">"C++"</span>, <span class="tk-s">"Python"</span>,',
  '              <span class="tk-s">"JavaScript"</span>, <span class="tk-s">"TypeScript"</span>],',
  '  <span class="tk-a">stack</span>: [<span class="tk-s">"React"</span>, <span class="tk-s">"Node.js"</span>, <span class="tk-s">"MongoDB"</span>],',
  '  <span class="tk-a">dsa</span>: <span class="tk-p">{</span>',
  '    <span class="tk-a">strength</span>: <span class="tk-s">"Problem Solving"</span>,',
  '    <span class="tk-a">topics</span>: [<span class="tk-s">"Arrays"</span>, <span class="tk-s">"Trees"</span>, <span class="tk-s">"Graphs"</span>,',
  '             <span class="tk-s">"DP"</span>, <span class="tk-s">"Recursion"</span>, <span class="tk-s">"Greedy"</span>],',
  '    <span class="tk-a">analysis</span>: <span class="tk-s">"Big-O aware"</span>,',
  '  <span class="tk-p">}</span>,',
  '  <span class="tk-a">learning</span>: <span class="tk-s">"System Design"</span>,',
  '<span class="tk-p">}</span>',
  ' ',
  '<span class="tk-k">while</span> (<span class="tk-v">learning</span>) <span class="tk-p">{</span>',
  '  <span class="tk-f">solve</span>(); <span class="tk-f">build</span>(); <span class="tk-f">ship</span>();',
  '<span class="tk-p">}</span><span class="code-caret"></span>'
];
document.getElementById('code-lines').innerHTML = codeLines.join('\n');
document.getElementById('code-gutter').textContent = codeLines.map((_,i)=>String(i+1).padStart(2,'0')).join('\n');

// ==== Skills ====
const skillCats = [
  { key:'languages', title:'Languages', color:'#3B82F6', level:90, items:['C','C++','Python','JavaScript','TypeScript','HTML5','CSS3'] },
  { key:'frontend',  title:'Frontend',  color:'#06b6d4', level:88, items:['React','Next.js','Tailwind CSS','Responsive UI'] },
  { key:'backend',   title:'Backend',   color:'#22C55E', level:82, items:['Node.js','Express.js','Flask','Firebase','REST APIs'] },
  { key:'database',  title:'Database',  color:'#a855f7', level:78, items:['MongoDB','Firebase','MySQL'] },
  { key:'core',      title:'Core CS',   color:'#ef4444', level:85, items:['OOP','DBMS','Operating Systems','Computer Networks','Software Engineering'] },
  { key:'tools',     title:'Tools',     color:'#f59e0b', level:86, items:['Git','GitHub','VS Code','Postman','Linux'] },
];
document.getElementById('skills-grid').innerHTML = `
  <div class="card skill-card dsa-card reveal" style="--acc:#f43f5e;--lvl:88%">
    <div class="head">
      <div class="title" style="color:#f43f5e">DSA &amp; Problem Solving</div>
      <span class="count">core strength</span>
    </div>
    <p class="dsa-desc">Strong grasp of Data Structures &amp; Algorithms with hands-on problem solving in C++ and Python. Comfortable analyzing time/space complexity and designing optimal solutions.</p>
    <div class="skill-tags">
      ${['Arrays','Strings','Hash Maps','Linked Lists','Stacks & Queues','Trees','Graphs','Recursion','Sorting & Searching','Greedy','Dynamic Programming','Bit Manipulation','Big-O Analysis'].map(t=>`<span class="skill-tag">${t}</span>`).join('')}
    </div>
    <div class="skill-bar"><span></span></div>
  </div>
` + skillCats.map(c=>`
  <div class="card skill-card reveal" data-cat="${c.key}" style="--acc:${c.color};--lvl:${c.level}%">
    <div class="head">
      <div class="title" style="color:${c.color}">${c.title}</div>
      <span class="count">${c.items.length} ${c.key==='core'?'areas':'tools'}</span>
    </div>
    <div class="skill-tags">${c.items.map(t=>`<span class="skill-tag">${t}</span>`).join('')}</div>
    <div class="skill-bar"><span></span></div>
  </div>
`).join('');

// Skill card cursor spotlight
document.querySelectorAll('.skill-card').forEach(card=>{
  card.addEventListener('mousemove', (e)=>{
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', ((e.clientX-r.left)/r.width*100)+'%');
    card.style.setProperty('--my', ((e.clientY-r.top)/r.height*100)+'%');
  });
});

// Bento cursor spotlight + subtle tilt on identity card
document.querySelectorAll('.about-bento .bento').forEach(card=>{
  card.addEventListener('mousemove', (e)=>{
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', ((e.clientX-r.left)/r.width*100)+'%');
    card.style.setProperty('--my', ((e.clientY-r.top)/r.height*100)+'%');
  });
});
const idCard = document.getElementById('identity-card');
if(idCard){
  idCard.style.transformStyle = 'preserve-3d';
  idCard.style.perspective = '1000px';
  idCard.addEventListener('mousemove', (e)=>{
    const r = idCard.getBoundingClientRect();
    const x = (e.clientX-r.left)/r.width - 0.5;
    const y = (e.clientY-r.top)/r.height - 0.5;
    idCard.style.transform = `perspective(1000px) rotateX(${(-y*4).toFixed(2)}deg) rotateY(${(x*5).toFixed(2)}deg) translateY(-3px)`;
  });
  idCard.addEventListener('mouseleave', ()=>{ idCard.style.transform=''; });
}


// Stats count-up
const statObs = new IntersectionObserver((entries)=>{
  entries.forEach(en=>{
    if(!en.isIntersecting) return;
    const el = en.target;
    const target = parseInt(el.dataset.count,10) || 0;
    const suffix = el.dataset.suffix || '';
    const dur = 1400; const start = performance.now();
    function step(t){
      const p = Math.min((t-start)/dur, 1);
      const eased = 1 - Math.pow(1-p, 3);
      el.textContent = Math.round(target*eased) + (p===1?suffix:'');
      if(p<1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
    statObs.unobserve(el);
  });
},{ threshold:.4 });
document.querySelectorAll('[data-count]').forEach(el=>statObs.observe(el));



// ==== Projects ====
const projects = [
  { name:'Product Comparison Website', desc:'Compare products across multiple e-commerce platforms with price history, alerts and insights.',
    tech:['Node.js','Express','MongoDB'], accent:'#3B82F6', preview:'dashboard' },
  { name:'Student Ticketing System', desc:'A full-stack ticketing system to raise, track and manage student queries efficiently.',
    tech:['Node.js','Express','MongoDB'], accent:'#22C55E', preview:'table' },
  { name:'Portfolio Website', desc:'A modern, minimal and responsive developer portfolio built with clean code and animations.',
    tech:['HTML','CSS','JavaScript'], accent:'#a855f7', preview:'terminal' },
  { name:'Keyboard Control App', desc:'A desktop application to control keyboard functions and automate repetitive tasks.',
    tech:['Python','Tkinter','AutoHotkey'], accent:'#f59e0b', preview:'grid' },
];
function previewHTML(kind){
  if(kind==='dashboard') return `
    <div class="pv">
      <div class="pv-dots"><span style="background:#ff5f57"></span><span style="background:#febc2e"></span><span style="background:#28c840"></span></div>
      <div class="pv-cols">${[0,1,2].map(()=>`<div class="pv-tile"><div class="pv-bar filled"></div><div class="pv-bar" style="margin-top:8px;width:40px"></div><div class="pv-bar"></div></div>`).join('')}</div>
      <div class="pv-chart"><svg viewBox="0 0 100 30" preserveAspectRatio="none" style="width:100%;height:100%"><polyline fill="none" stroke="#3B82F6" stroke-width="1.5" points="0,25 15,18 30,22 45,10 60,15 75,6 90,12 100,4"/></svg></div>
    </div>`;
  if(kind==='table') return `
    <div class="pv">
      <div style="display:flex;justify-content:space-between;margin-bottom:12px"><div class="pv-bar" style="width:96px;background:rgba(255,255,255,.4)"></div><div style="width:56px;height:20px;background:rgba(34,197,94,.3);border-radius:4px"></div></div>
      ${[0,1,2,3,4].map(()=>`<div class="pv-row"><span class="pv-dot"></span><span class="pv-line"></span><span class="pv-bar" style="width:48px"></span></div>`).join('')}
    </div>`;
  if(kind==='terminal') return `
    <div class="pv pv-term">
      <div class="g">$ npm run build</div>
      <div class="m">vite v8 building for production...</div>
      <div>✓ 128 modules transformed</div>
      <div class="b">dist/index.html      0.6 kb</div>
      <div class="b">dist/assets/main.js  42.1 kb</div>
      <div class="g">✓ built in 1.24s</div>
      <div class="g">$ <span class="cursor-blink">_</span></div>
    </div>`;
  return `<div class="pv"><div class="pv-grid">${Array.from({length:16}).map((_,i)=>`<span style="opacity:${(i%5)/4+0.3}"></span>`).join('')}</div></div>`;
}
const projectsTrack = document.getElementById('projects-track');
projectsTrack.innerHTML = projects.map(p=>`
  <article class="project-card reveal">
    <div class="project-inner">
      <div class="project-preview">
        ${previewHTML(p.preview)}
        <div class="accent" style="background:${p.accent}"></div>
      </div>
      <div class="project-body">
        <h3>${p.name}</h3>
        <p class="desc">${p.desc}</p>
        <div class="project-tech">${p.tech.map(t=>`<span>${t}</span>`).join('')}</div>
        <div class="project-links">
          <a href="#"><i data-lucide="external-link"></i> Live Demo</a>
          <a href="#"><i data-lucide="github"></i> GitHub</a>
        </div>
      </div>
    </div>
  </article>
`).join('');

// ==== Infinite looping project rail (cursor-steered) ====
(function(){
  const sticky = document.querySelector('.projects-sticky');
  const track = document.getElementById('projects-track');
  if(!sticky || !track) return;

  const isMobile = () => window.matchMedia('(max-width:700px)').matches;

  // Duplicate cards enough times so the row always overfills the viewport.
  const originalHTML = track.innerHTML;
  function ensureFilled(){
    if(isMobile()) return;
    track.innerHTML = originalHTML;
    // Measure a single set width, then clone until we cover 3x viewport.
    const targetWidth = window.innerWidth * 3;
    let guard = 0;
    while(track.scrollWidth < targetWidth && guard < 12){
      track.insertAdjacentHTML('beforeend', originalHTML);
      guard++;
    }
    // One more copy so wrap point is never visible
    track.insertAdjacentHTML('beforeend', originalHTML);
    if(window.lucide) lucide.createIcons();
  }
  ensureFilled();

  let cards = Array.from(track.querySelectorAll('.project-card'));
  let loopWidth = 0; // width of ONE full set (original cards + gaps)
  function measure(){
    if(isMobile()){ track.style.transform=''; return; }
    cards = Array.from(track.querySelectorAll('.project-card'));
    const gap = parseFloat(getComputedStyle(track).gap) || 0;
    const setLen = projects.length; // # cards per set
    // Sum widths of first `setLen` cards + gaps between them + trailing gap before next set
    let w = 0;
    for(let i=0;i<setLen;i++){ w += cards[i].offsetWidth; }
    w += gap * setLen; // include gap after each card so next set aligns
    loopWidth = w;
  }
  measure();
  window.addEventListener('resize', ()=>{ ensureFilled(); measure(); });

  // Tablet scroll buttons
  const prevBtn = document.querySelector('.projects-scroll-btn.prev');
  const nextBtn = document.querySelector('.projects-scroll-btn.next');
  function scrollProjects(dir){
    if(loopWidth <= 0) return;
    const step = loopWidth / projects.length;
    currentX -= step * dir; // dir=1 → next, dir=-1 → prev
    if(currentX <= -loopWidth) currentX += loopWidth;
    if(currentX > 0) currentX -= loopWidth;
  }
  if(prevBtn) prevBtn.addEventListener('click', ()=> scrollProjects(-1));
  if(nextBtn) nextBtn.addEventListener('click', ()=> scrollProjects(1));

  // Cursor steering: mouse X relative to viewport center → velocity
  let velocity = 0;      // px/frame target
  let currentX = 0;      // current translate
  const baseSpeed = 0.6; // idle drift px/frame
  let mouseNorm = 0;     // -1..1, 0 when cursor outside
  let inside = false;

  sticky.addEventListener('mousemove', (e)=>{
    inside = true;
    const rect = sticky.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width; // 0..1
    mouseNorm = (x - 0.5) * 2; // -1..1
  });
  sticky.addEventListener('mouseleave', ()=>{ inside = false; mouseNorm = 0; });

  function tick(){
    if(isMobile()){ requestAnimationFrame(tick); return; }
    // Target velocity: base drift + cursor steering (up to ~7 px/frame)
    const target = baseSpeed + mouseNorm * 6.5;
    velocity += (target - velocity) * 0.08;
    currentX -= velocity;
    // Wrap seamlessly
    if(loopWidth > 0){
      if(currentX <= -loopWidth) currentX += loopWidth;
      if(currentX > 0) currentX -= loopWidth;
    }
    track.style.transform = `translate3d(${currentX.toFixed(2)}px,0,0)`;

    // Center focus: scale/fade/blur based on distance from viewport center
    const centerX = window.innerWidth / 2;
    for(let i=0;i<cards.length;i++){
      const card = cards[i];
      const r = card.getBoundingClientRect();
      const cardCenter = r.left + r.width/2;
      const dist = Math.abs(cardCenter - centerX);
      const norm = Math.min(dist / (window.innerWidth*0.5), 1);
      const scale = 1 - norm * 0.3;
      const opacity = 1 - norm * 0.9;
      const blur = (norm * 4).toFixed(2);
      const yOffset = (norm * 22).toFixed(1);
      card.style.transform = `translate3d(0, ${yOffset}px, 0) scale(${scale.toFixed(3)})`;
      card.style.opacity = opacity.toFixed(3);
      card.style.filter = `blur(${blur}px)`;
      card.style.zIndex = String(Math.round(100 - norm*100));
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  // ==== Per-card 3D tilt on hover (inner element, so it stacks with scale) ====
  function bindTilt(){
    track.querySelectorAll('.project-card').forEach(card=>{
      if(card.dataset.tilt) return;
      card.dataset.tilt = '1';
      const inner = card.querySelector('.project-inner');
      const accent = card.querySelector('.accent');
      card.addEventListener('mousemove', (e)=>{
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        inner.style.transform = `perspective(1000px) rotateX(${(-y*8).toFixed(2)}deg) rotateY(${(x*10).toFixed(2)}deg) translateZ(10px)`;
        if(accent) accent.style.transform = `translate(calc(-50% + ${x*40}px), ${y*30}px)`;
      });
      card.addEventListener('mouseleave', ()=>{
        inner.style.transform = '';
        if(accent) accent.style.transform = 'translateX(-50%)';
      });
    });
  }
  bindTilt();
})();




// ==== Timeline ====
const timeline = [
  {
    year:'2026', side:'now', icon:'rocket',
    title:'Software Engineer — Goal',
    org:'Full-time role',
    desc:'Aiming to join a product-driven team to build scalable, high-impact systems.',
    tags:['System Design','Scale','Product']
  },
  {
    year:'2025', side:'past', icon:'code-2',
    title:'Full Stack Developer',
    org:'Freelance · Self-initiated',
    desc:'Delivered multiple web projects end-to-end — MERN stack, auth, dashboards and REST APIs.',
    tags:['React','Node.js','MongoDB','Express']
  },
  {
    year:'2024', side:'past', icon:'layout',
    title:'Frontend Developer',
    org:'Personal projects',
    desc:'Deep-dived into React, component design, animations and modern UI patterns.',
    tags:['React','Tailwind','Motion']
  },
  {
    year:'2023', side:'past', icon:'graduation-cap',
    title:'Started Programming · B.Tech CSE',
    org:'Meerut Institute of Engineering & Technology',
    desc:'Began my engineering journey — foundations in C++, Python, DSA and computer science core.',
    tags:['C++','Python','DSA','CS Core']
  },
];
document.getElementById('timeline-items').innerHTML = timeline.map((t,i)=>`
  <div class="xp-item reveal" style="--i:${i}">
    <div class="xp-node"><i data-lucide="${t.icon}"></i></div>
    <div class="xp-card">
      <div class="xp-card-top">
        <span class="xp-year mono">${t.year}</span>
        ${t.side==='now' ? '<span class="xp-badge"><span class="xp-badge-dot"></span> current focus</span>' : ''}
      </div>
      <div class="xp-title">${t.title}</div>
      <div class="xp-org mono small">${t.org}</div>
      <p class="xp-desc">${t.desc}</p>
      <div class="xp-tags">${t.tags.map(x=>`<span>${x}</span>`).join('')}</div>
    </div>
  </div>
`).join('');


// ==== Re-observe newly-injected .reveal ====
document.querySelectorAll('.reveal:not(.in)').forEach(el=>rObs.observe(el));

if(window.lucide) lucide.createIcons();

// ==== Toast ====
const toast = document.getElementById('toast');
let toastT;
function showToast(msg){
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastT);
  toastT = setTimeout(()=>toast.classList.remove('show'), 2200);
}

// ==== Copy email ====
document.getElementById('copy-email').addEventListener('click', async ()=>{
  try{
    await navigator.clipboard.writeText('aryantaliyan2004@gmail.com');
    const ic=document.getElementById('copy-icon'); if(ic){ic.setAttribute('data-lucide','check');ic.style.color='#22C55E';if(window.lucide)lucide.createIcons();setTimeout(()=>{ic.setAttribute('data-lucide','copy');ic.style.color='';if(window.lucide)lucide.createIcons();},1500);}
    showToast('Email copied to clipboard');
  }catch{ showToast('Could not copy email'); }
});

// ==== Contact form ====
document.getElementById('contact-form').addEventListener('submit', (e)=>{
  e.preventDefault();
  e.target.reset();
  showToast("Message sent! I'll reply soon.");
});
