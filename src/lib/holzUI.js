const viewers=new Map()
const sync=document.querySelector('#sync')
function init(root){
 const $=q=>root.querySelector(q),model=JSON.parse(root.dataset.model)
 const launch=$('.launch'),flat=$('.flat'),full=$('.full'),img=$('img'),canvas=$('canvas'),tools=$('.tools')
 function show(open){
 launch.hidden=img.hidden=open;flat.hidden=tools.hidden=canvas.hidden=!open
 if(!open){viewers.get(root)?.dispose();viewers.delete(root);tools.querySelectorAll('input[type=checkbox]').forEach(x=>x.checked=false);const slider=tools.querySelector('input[type=range]');if(slider)slider.value='0';$('.views').value='0'}
 }
 launch.hidden=full.hidden=false
 launch.onclick=async()=>{
 launch.disabled=true;launch.textContent='Lädt …'
 try{
 const lib=await import('./holz3d.js')
 show(true)
 const viewer=await lib.mount(root,model,(...args)=>{if(sync?.checked)for(const [r,v]of viewers)if(root!==r)v.receive(...args)})
 if(!root.isConnected||canvas.hidden)viewer.dispose()
 else viewers.set(root,viewer)
 }catch(e){show(false);launch.hidden=true;$('.fallback').textContent='3D ist hier nicht verfügbar. Die Illustration bleibt sichtbar.';console.warn(e)}
 finally{launch.disabled=false;launch.textContent='3D öffnen'}
 }
 flat.onclick=()=>show(false)
 full.onclick=async()=>{
 if(document.fullscreenElement){await document.exitFullscreen();return}
 if(root.classList.contains('large')){root.classList.remove('large');full.textContent='Vollbild';return}
 try{await root.requestFullscreen()}catch{root.classList.add('large')}
 full.textContent='Verkleinern'
 }
 root.onfullscreenchange=()=>full.textContent=document.fullscreenElement?'Verkleinern':'Vollbild'
 root.onkeydown=e=>{if(e.key==='Escape'&&root.classList.contains('large'))full.click()}
 canvas.onwebglcontextlost=()=>{show(false);$('.fallback').textContent='Grafikverbindung unterbrochen.'}
}
document.querySelectorAll('.viewer').forEach(init)
window.addEventListener('pagehide',e=>{if(!e.persisted)viewers.forEach(v=>v.dispose())})
const pick=document.querySelector('#second')
if(pick){
 const select=document.querySelector('#partner'),button=document.querySelector('#compare'),pair=document.querySelector('.pair')
 async function update(){
 const dest=select.value
 const page=new DOMParser().parseFromString(await (await fetch(dest)).text(),'text/html')
 if(dest!==select.value)return
 const other=page.querySelector('.viewer')
 if(!other)throw Error()
 document.querySelector('#table thead th:last-child').textContent=page.querySelector('h1').textContent
 other.querySelector('.stage img').src=page.querySelector('.stage img').getAttribute('src')
 const existing=pick.querySelector('.viewer')
 viewers.get(existing)?.dispose();viewers.delete(existing)
 other.dataset.slot='b';other.querySelector('input[id]').id='labels-b'
 other.querySelector('img').loading='lazy'
 const a=document.createElement('a');a.textContent=page.querySelector('h1').textContent;a.href=dest
 pick.replaceChildren(a,other);init(other)
 document.querySelectorAll('[data-row]').forEach(row=>row.lastElementChild.textContent=page.querySelector('[data-fact="'+row.dataset.row+'"]').textContent)
 const common=document.querySelector('#common')
 const same=document.querySelector('[data-fact="0"]').textContent===page.querySelector('[data-fact="0"]').textContent
 common.textContent=same?'Gemeinsame Gruppe · '+page.querySelector('[data-fact="0"]').textContent:'Vergleichen Sie insbesondere die Funktion der markierten Bauteile.'
 pair.classList.add('duo');pick.hidden=false;document.querySelector('#table').hidden=false
 button.textContent='Vergleich schließen'
 }
 function load(){update().catch(()=>pick.textContent='Vergleich konnte nicht geladen werden.')}
 button.onclick=()=>{
 if(!pair.classList.contains('duo'))return load()
 pick.querySelector('.flat')?.click();pick.hidden=true;pair.classList.remove('duo');document.querySelector('#table').hidden=true;button.textContent='Vergleichen'
 }
 select.onchange=load
}
const copy=document.querySelector('#credit')
if(copy)copy.onclick=async()=>{try{await navigator.clipboard.writeText(copy.dataset.credit);copy.textContent='Quellenangabe kopiert'}catch{prompt('Quellenangabe',copy.dataset.credit)}}
const filters=document.querySelector('.filters')
if(filters){
 const cards=[...document.querySelectorAll('.lexitem')],norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ß/g,'ss')
 const search=filters.querySelector('input'),group=filters.querySelector('select'),letter=filters.querySelector('#letter'),use=filters.querySelector('#use')
 function run(){
 let count=0
 cards.forEach(el=>{
 const data=el.dataset
 el.hidden=!(norm(search.value).split(/\s+/).every(w=>norm(data.search).includes(w))&&(!group.value||group.value===data.group)&&(!letter.value||data.letter===letter.value)&&(!use.value||data.use===use.value))
 if(!el.hidden)count++
 })
 filters.querySelector('output').textContent=count+' Treffer'
 }
 filters.hidden=false;filters.oninput=run;filters.querySelector('button').onclick=()=>{search.value=group.value=letter.value=use.value='';run()};run()
}
