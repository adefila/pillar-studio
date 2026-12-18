/* Signet site-wide: templates strip, FAQ index, nav underline */
(function(){
// Templates marquee content (built before icons render)
const T=[['Brand identity','#E2462B','Branding','6,800','3.1k',['Strategy','Logo system']],['Website redesign','#1B1815','Web design','9,500','2.7k',['Discovery','Six pages']],['Wedding coverage','#C08A2B','Photography','4,100','1.9k',['Full day','Album']],['Brand film','#2F5D50','Video','12,800','1.2k',['Shoot day','Edit']],['Kitchen extension','#5A6B8C','Architecture','7,400','860',['Survey','Drawings']],['Growth strategy','#8C4A6B','Consulting','5,600','1.4k',['Audit','Roadmap']],['Product launch','#B5562E','Marketing','8,200','2.2k',['Campaign','Launch kit']],['Podcast season','#3D4E7A','Audio','3,900','740',['Ten episodes','Mixing']]];
const html=T.map(([t,c,k,tot,u,li],n)=>`<a class="tpl" href="templates" aria-label="${t} proposal template"><div class="cv" style="--c:${c}" aria-hidden="true"><div class="sh"><div class="dh"><b>Proposal</b><em>No. ${141+n}</em><span class="seal">S</span></div><strong>${t}</strong><span class="li"><em>${li[0]}</em><i></i></span><span class="li"><em>${li[1]}</em><i></i></span><div class="dt"><span>Total</span><b>$${tot}</b></div></div></div><div class="mt"><span>${k}</span><span>Used ${u} times</span></div></a>`).join('');
const tp=document.getElementById('tpls');if(tp)tp.innerHTML=html+html;
// FAQ index + answer card
const F=[['Can clients sign on their phone?','Yes. Proposals and contracts open in any browser, and signing takes two taps. Every signature is legally binding in the US, UK, EU and Canada, with a full audit trail.'],
['What does it cost to take payments?','Signet adds no fees. You pay standard Stripe rates for cards, or nothing at all for bank transfers that go straight to your account.'],
['Can I use my own contract?','Of course. Upload your own, or start from our lawyer reviewed library and edit any clause. Fields like fees and dates fill in from the proposal.'],
['Does it work with my accounting tool?','Studio and Agency plans sync invoices and payments with QuickBooks and Xero, so your books stay up to date without exports.'],
['Can I bring my old proposals?','Paste or upload past proposals and Signet turns them into reusable templates, with your pricing and branding kept.']];
const qi=document.getElementById('qidx'),ab=document.getElementById('ansBody');if(qi&&ab){
const box=ab.closest('.ans'),home=box.parentNode,narrow=matchMedia('(max-width:560px)');
const show=i=>{const bs=qi.querySelectorAll('button');bs.forEach((b,j)=>b.classList.toggle('on',i===j));if(narrow.matches){bs[i].after(box)}else if(box.parentNode!==home){home.appendChild(box)}ab.classList.add('out');setTimeout(()=>{ab.innerHTML=`<span class="k">Question ${String(i+1).padStart(2,'0')}</span><h3>${F[i][0]}</h3><p>${F[i][1]}</p>`;ab.classList.remove('out')},200)};
F.forEach(([q],i)=>{const b=document.createElement('button');b.innerHTML=q+'<svg class="lucide" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m9 18 6-6-6-6"/></svg>';b.onclick=()=>show(i);qi.appendChild(b)});
show(0);}
const nav=document.getElementById('nav'),ul=nav.querySelector('.ul');
// Nav underline follows hover

const place=a=>{ul.style.left=a.offsetLeft+14+'px';ul.style.width=a.offsetWidth-28+'px'};
const cur=()=>nav.querySelector('[aria-current]');if(cur())place(cur());else ul.style.opacity=0;
nav.querySelectorAll('a:not(.mcta)').forEach(a=>a.addEventListener('mouseenter',()=>{ul.style.opacity=1;place(a)}));
nav.addEventListener('mouseleave',()=>{if(cur())place(cur());else ul.style.opacity=0});
})();
