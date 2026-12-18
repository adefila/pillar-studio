/* Signet site-wide: templates strip, FAQ index, nav underline */
(function(){
// Templates marquee content (built before icons render)
const T=[['Brand identity','#E2462B','Branding'],['Website redesign','#1B1815','Web design'],['Wedding coverage','#C08A2B','Photography'],['Brand film','#2F5D50','Video'],['Kitchen extension','#5A6B8C','Architecture'],['Growth strategy','#8C4A6B','Consulting'],['Product launch','#B5562E','Marketing'],['Podcast season','#3D4E7A','Audio']];
const html=T.map(([t,c,k])=>`<div class="tpl"><div class="cv" style="background:${c}">${t}</div><div class="ln"></div><div class="ln s"></div><div class="mt"><span>${k}</span><span>Used 2.4k times</span></div></div>`).join('');
const tp=document.getElementById('tpls');if(tp)tp.innerHTML=html+html;
// FAQ index + answer card
const F=[['Can clients sign on their phone?','Yes. Proposals and contracts open in any browser, and signing takes two taps. Every signature is legally binding in the US, UK, EU and Canada, with a full audit trail.'],
['What does it cost to take payments?','Signet adds no fees. You pay standard Stripe rates for cards, or nothing at all for bank transfers that go straight to your account.'],
['Can I use my own contract?','Of course. Upload your own, or start from our lawyer reviewed library and edit any clause. Fields like fees and dates fill in from the proposal.'],
['Does it work with my accounting tool?','Studio and Agency plans sync invoices and payments with QuickBooks and Xero, so your books stay up to date without exports.'],
['Can I bring my old proposals?','Paste or upload past proposals and Signet turns them into reusable templates, with your pricing and branding kept.']];
const qi=document.getElementById('qidx'),ab=document.getElementById('ansBody');if(qi&&ab){
const show=i=>{qi.querySelectorAll('button').forEach((b,j)=>b.classList.toggle('on',i===j));ab.classList.add('out');setTimeout(()=>{ab.innerHTML=`<span class="k">Question ${String(i+1).padStart(2,'0')}</span><h3>${F[i][0]}</h3><p>${F[i][1]}</p>`;ab.classList.remove('out')},200)};
F.forEach(([q],i)=>{const b=document.createElement('button');b.innerHTML=q+'<svg class="lucide" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m9 18 6-6-6-6"/></svg>';b.onclick=()=>show(i);qi.appendChild(b)});
show(0);}
const nav=document.getElementById('nav'),ul=nav.querySelector('.ul');
// Nav underline follows hover

const place=a=>{ul.style.left=a.offsetLeft+14+'px';ul.style.width=a.offsetWidth-28+'px'};
const cur=()=>nav.querySelector('[aria-current]');if(cur())place(cur());else ul.style.opacity=0;
nav.querySelectorAll('a:not(.mcta)').forEach(a=>a.addEventListener('mouseenter',()=>{ul.style.opacity=1;place(a)}));
nav.addEventListener('mouseleave',()=>{if(cur())place(cur());else ul.style.opacity=0});
})();
