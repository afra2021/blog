(() => {
 const hour=new Date().getHours();
 const period=hour<11?'morning':hour<16?'day':hour<20?'evening':'night';
 document.documentElement.dataset.time=period;
 const greetings={morning:'صبح بخیر. روزت را با یک ایده تازه شروع کن.',day:'وقت کشف یک فکر تازه است.',evening:'عصر بخیر. کمی مکث، کمی خواندن.',night:'به خلوت شبانه Real Blog خوش آمدی.'};
 const quotes=[
  {q:'هر سفر بزرگی با یک پرسش کوچک آغاز می‌شود.',a:'Real Blog'},
  {q:'گاهی بهترین کشف، دیدن یک چیز آشنا از زاویه‌ای تازه است.',a:'Real Blog'},
  {q:'ایده‌ها وقتی جان می‌گیرند که نوشته شوند.',a:'Real Blog'},
  {q:'قرار نیست هر نوشته جواب باشد؛ بعضی نوشته‌ها پرسش بهتری می‌سازند.',a:'Real Blog'},
  {q:'آرام‌تر بخوان؛ بعضی فکرها به زمان نیاز دارند.',a:'Real Blog'},
  {q:'یک صفحه تازه، فرصتی تازه برای فکر کردن است.',a:'Real Blog'}
 ];
 function quote(){const item=quotes[Math.floor(Math.random()*quotes.length)];const q=document.querySelector('[data-rb-quote]');if(q){q.querySelector('blockquote').textContent='“'+item.q+'”';q.querySelector('small').textContent='— '+item.a;}}
 const greeting=document.querySelector('[data-rb-greeting]');if(greeting)greeting.textContent=greetings[period];
 quote();document.querySelector('[data-rb-another]')?.addEventListener('click',quote);
 const links=[['Timeline','timeline.html'],['The Wall','wall.html'],['Universe','universe.html'],['The Void','void.html']];
 const nav=document.querySelector('[data-rb-explore]');if(nav&&!nav.dataset.ready){links.forEach(([label,url])=>{const a=document.createElement('a');a.href=url;a.textContent=label;nav.appendChild(a)});nav.dataset.ready='1'}
 // A tiny, discoverable easter egg: the R in the footer reveals The Void.
 document.querySelectorAll('footer').forEach(f=>{if(f.querySelector('[data-rb-void]'))return;const a=document.createElement('a');a.href='void.html';a.textContent='R';a.title='';a.setAttribute('aria-label','فضای مخفی');a.dataset.rbVoid='1';a.style.cssText='display:inline-block;margin:0 5px;color:inherit;opacity:.22;text-decoration:none;font:700 11px sans-serif';f.appendChild(a)});
})();
