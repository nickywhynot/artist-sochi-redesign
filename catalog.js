'use strict';
(() => {
 const data = [
   {id:'theater', name:'Театр «БимБомка»', city:'Санкт-Петербург', type:'Кукольный спектакль', tag:'theater', price:'от 10 000 ₽', photo:'theater', copy:'Выездные спектакли и концертные куклы', url:'https://st-peterburg.artist.ru/Kukolny_teatr_BimBomka/'},
   {id:'gallery', name:'«Сказочная Галерея»', city:'Санкт-Петербург', type:'Аниматоры и шоу', tag:'animation', price:'от 6 000 ₽', photo:'gallery', copy:'Аниматоры, ростовые куклы и шоу-программы', url:'https://st-peterburg.artist.ru/Skazochnaya_Galereya/'},
   {id:'magic', name:'Алёна Козлова', city:'Москва', type:'Фокусы', tag:'magic', price:'от 10 000 ₽', photo:'magic', copy:'«Школа магии Гермионы» и «Волшебство на ладони»', url:'https://moskva.artist.ru/Alena_Kozlova/'},
   {id:'zazou', name:'Арт-дуэт ZAZOU', city:'Санкт-Петербург', type:'Театральное шоу', tag:'theater', price:'По запросу', copy:'Актёрский дуэт для детских и взрослых мероприятий', url:'https://sochi.artist.ru/Detskie_prazdniki/den_rozhdeniya/6/', sourcePage:true}
 ];
 const $=id=>document.getElementById(id);
 const bar=document.querySelector('.filter'), query=$('query');
 let filter='all', active=data[0].id;
 const make=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n;};
 const pic=k=>globalThis.ARTIST_PHOTOS?.[k]||('assets/'+k+'.jpg');
 const words=s=>s.toLowerCase().replace(/ё/g,'е').trim();
 function newRow(d){
   const b=make('button','row'+(active===d.id?' active':''));b.type='button';b.dataset.row=d.id;b.setAttribute('aria-pressed',String(active===d.id));
   if(d.photo){const img=make('img');img.src=pic(d.photo);img.alt='';b.append(img);}
   else b.append(make('span','noimg','А'));
   const fields=make('div');fields.append(make('strong','',d.name),make('small','',d.city+' · '+d.type));
   b.append(fields,make('span','price',d.price));
   return b;
 }
 function details(d){
   $('profile').hidden=!d;$('noprof').hidden=!!d;
   if(!d)return;
   $('profile-type').textContent=d.type.toUpperCase();
   $('profile-name').textContent=d.name;
   $('profile-copy').textContent=d.city+' · '+d.copy;
   $('photo').classList.toggle('fallback',!d.photo);
   if(d.photo){$('image').src=pic(d.photo);$('image').alt='Фото из анкеты: '+d.name;}else{$('image').removeAttribute('src');$('photo-fallback').textContent='ZAZOU';}
   $('official').href=d.url;
   if(d.sourcePage){$('official').textContent='Открыть исходную выдачу →';}else{$('official').textContent='Открыть анкету на Artist.ru →';}
   $('brief').href='brief.html?format='+encodeURIComponent(d.tag);
 }
 function render(){
   const q=words(query.value).split(/\s+/).filter(Boolean);
   const seen=data.filter(d=>(filter==='all'||d.tag===filter)&&q.every(w=>words(d.name+' '+d.city+' '+d.type+' '+d.copy).includes(w)));
   if(!seen.some(d=>d.id===active))active=seen[0]?.id;
   $('rows').replaceChildren(...seen.map(newRow));
   $('noresult').hidden=seen.length>0;
   $('count').textContent=seen.length+' '+(['анкет','анкета','анкеты','анкеты','анкеты'][seen.length]);
   details(seen.find(d=>d.id===active));
 }
 bar.addEventListener('click',e=>{const b=e.target.closest('button[data-filter]');if(!b)return;filter=b.dataset.filter;bar.querySelectorAll('button').forEach(n=>n.setAttribute('aria-pressed',String(n===b)));render();});
 query.addEventListener('input',render);
 $('rows').addEventListener('click',e=>{const b=e.target.closest('[data-row]');if(!b)return;active=b.dataset.row;for(const row of $('rows').children){const on=row===b;row.classList.toggle('active',on);row.setAttribute('aria-pressed',String(on));}details(data.find(x=>x.id===active));if(matchMedia('(max-width:850px)').matches)$('profile').scrollIntoView({block:'start'});});
 render();
})();
