const photos=ids=>(ids||[]).map(id=>(window.dpMedia||{})[id]).filter(s=>s&&s.startsWith('data:image/'));
const spots={hero:'#home',about:'#about',services:'#services',impact:'#impact',gallery:'.gallery'};
const tags=list=>list.map(s=>`<img src="${safe(s)}" alt="" loading="lazy">`).join('');
const baseRender=render;
render=function(){baseRender();
for(const [key,sel] of Object.entries(spots)){const box=document.querySelector(sel);if(!box)continue;let strip=box.querySelector('.photo-strip');if(!strip){strip=document.createElement('div');strip.className='photo-strip';box.append(strip)}strip.innerHTML=tags(photos(data.photos?.[key]))}
let cap=$('.gallery-caption');if(!cap){cap=document.createElement('p');cap.className='gallery-caption';document.querySelector('.gallery-grid').after(cap)}cap.textContent=data.galleryCaption??'Emmanuel Akachukwu, the person behind the brand. Storyteller, student entrepreneur and digital marketing coach, helping people move ahead with practical skills.';
$('#heroLogo').src=data.logo||'assets/logo.webp';
const real=(data.testimonials||[]).filter(t=>t.quote?.trim()&&t.quote!=='Add the exact approved testimonial here.');
$('#testimonials').hidden=!real.length;
$('#testimonialGrid').innerHTML=real.map(t=>`<article class="testimonial-card"><div class="quote">“</div><p>${safe(t.quote)}</p><b>${safe(t.name)}</b><small>${safe(t.role||'')}</small></article>`).join('');
if(!(data.services||[]).length)$('#serviceGrid').innerHTML='<p>Services coming soon.</p>';
if(!(data.products||[]).length)$('#productGrid').innerHTML='<p>Digital products coming soon.</p>';
document.querySelectorAll('#productGrid .product-card').forEach((card,i)=>{const list=photos(data.products[i]?.photos);if(!list.length)return;const strip=document.createElement('div');strip.className='photo-strip product-strip';strip.innerHTML=tags(list);card.querySelector('img').replaceWith(strip)})};
render();
