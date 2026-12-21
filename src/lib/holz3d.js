import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
const V=T.Vector3
const usage={
Rinnenwulst:'Gerundeter Abschluss am vorderen Rinnenrand.',First:'Deckt die oberste Schnittlinie der Dachflächen ab.',Hängestrebe:'Leitet die Kraft vom oberen Knoten zu den äußeren Auflagern.',Sprengstrebe:'Stützt den Träger schräg von unten ab.',Kopfstrebe:'Stützt die Ecke zwischen dem senkrechten und dem waagerechten Holz.',Auflager:'Nimmt die Reaktion des aufliegenden Bauteils auf.',Gegenstück:'Die Zwischenräume nehmen die Finger des gegenüberliegenden Bretts auf.',Stirnbrett:'Schließt die Stirnseite der Dachkante ab.',Schalung:'Bildet eine flächige Unterlage für die darüberliegenden Schichten.',Baukörper:'Zeigt die Lage der Dachform über den Außenwänden.',Sockel:'Markiert den unteren Gebäudeabschluss.',Bolzenkopf:'Bildet den äußeren Abschluss des Bolzens.',Bügel:'Umfasst den aufgehängten Balken.',Giebelprofil:'Zeigt den Abschluss an der Giebelseite.',Geschwungene:'Bildet die vordere Kontur der Fledermausgaube.',Fensterbank:'Unterer Abschluss der Fensteröffnung.',Griff:'Markiert die Bedienseite der Öffnung.',Tür:'Markiert den Zugang zum Gebäude.',Halter:'Fixiert das angeschlossene Bauteil am Untergrund.',
Firstpfette:'Unterstützt die Sparren an der Dachspitze und leitet Lasten zu den Stützen.',Mittelpfette:'Verkürzt den freien Abschnitt der Sparren zwischen Fuß und First.',Fußpfette:'Nimmt die unteren Sparrenenden auf.',Druckstrebe:'Gibt ihre Druckkraft an der Anschlussfläche an das Gegenholz weiter.',Stuhlrähm:'Verbindet die Stuhlsäulen in Längsrichtung und trägt die darüberliegenden Hölzer.',Rinnenhalter:'Hält die Rinne am Dachrand.',Rinneneinlaufblech:'Führt Wasser über den Rand in die Rinne.',Unterdeckbahn:'Bildet unter der Deckung eine weitere wasserführende Ebene.',Ortgangbrett:'Schließt den Dachrand am Giebel seitlich ab.',Mauerkrone:'Oberer Abschluss der Wand unter dem Auflager.',Trennlage:'Trennt die Fußpfette von der Mauerkrone.',Gaubenkörper:'Erweitert den Raum entlang der Dachschräge.',Rahmen:'Fasst die Verglasung an den Rändern ein.',Flächenziegel:'Überdeckt den nächsten Ziegel in Richtung Traufe.',Traufbohle:'Bildet den unteren Abschluss der Dachfläche.',Hängeeisen:'Verbindet den Balken mit der Hängesäule.',Widerlager:'Nimmt die Reaktion der schrägen Strebe auf.',Spannriegel:'Hält die beiden Strebenköpfe im Binder auseinander.',
Sparren:'Trägt den Dachaufbau in Richtung der Dachneigung.',Pfette:'Unterstützt Sparren in Längsrichtung des Daches.',Kehlbalken:'Verbindet gegenüberliegende Sparren oberhalb des Dachbalkens.',Stuhlsäule:'Leitet Lasten aus dem Längsholz zum Auflager.',Kopfband:'Versteift die Ecke zwischen Stütze und Längsholz.',Holznagel:'Sichert die ineinandergreifenden Hölzer quer zur Fuge.',Keil:'Verspannt die Blätter im Schloss.',Zapfen:'Greift in die Aussparung des Gegenstücks.',Schlitz:'Seine Wangen umfassen den Zapfen.',Schwelle:'Nimmt das anschließende Holz am Fußpunkt auf.',Stiel:'Steht auf der Schwelle und greift mit seinem Zapfen ein.',Strebe:'Überträgt Kräfte schräg zum anschließenden Holz.',Blatt:'Überdeckt den abgesetzten Teil des Gegenstücks.',Dachbalken:'Verbindet die Fußpunkte des Gespärres.',Hängesäule:'Hängt den unteren Balken am oberen Knoten auf.',Dachdeckung:'Leitet Niederschlag zur Traufe ab.',Konterlatte:'Schafft Abstand zwischen Unterdeckung und Traglatten.',Traglatte:'Unterstützt die Dachziegel.',Dachrinne:'Sammelt ablaufendes Wasser an der Traufe.',Nutbrett:'Nimmt die vorstehende Feder entlang der Brettkante auf.',Federbrett:'Greift mit der schmalen Feder in das Nachbarbrett.',Glas:'Lässt Licht ins Gebäude.',Ortgangziegel:'Schließt die Deckung an der Giebelseite ab.',Zinkenbrett:'Greift mit seinen Zinken in die Zwischenräume des zweiten Bretts.',Schwalbenbrett:'Die ausgestellten Flanken sperren den Auszug quer zur Fügerichtung.'}
function timber(mat,axis,scale){
 mat.onBeforeCompile=s=>{
 s.uniforms.grain={value:new V(...axis).normalize()}
 s.uniforms.factor={value:scale}
 s.vertexShader='varying vec3 localPos;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlocalPos=position;')
 s.fragmentShader='varying vec3 localPos;uniform vec3 grain;uniform float factor;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 vec3 p=localPos*factor;
 float along=dot(p,grain);
 vec3 crossCut=p-along*grain+vec3(.17,.13,.09);
 float r=length(crossCut)+.006*sin(along*4.+p.x*8.)+.002*sin(p.y*24.+p.z*16.);
 float wave=r*490.+sin(r*94.)*2.;
 float stripe=pow(.5+.5*cos(wave),5.)*(1.-smoothstep(.6,3.,fwidth(wave)));
 diffuseColor.rgb*=1.08-.25*stripe+.052*sin(79.*r)+.022*sin(913.*r+along*6.);`)
 }
}
export async function mount(root,m,sync){
 const $=q=>root.querySelector(q), stage=$('.stage'),canvas=$('canvas')
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
 const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.01,1000)
 const controls=new OrbitControls(camera,canvas)
 controls.minZoom=.4;controls.maxZoom=8;controls.autoRotateSpeed=1.2
 const model=(await new GLTFLoader().loadAsync('/holzmodelle/'+m.slug+'.glb')).scene
 scene.add(model,new T.HemisphereLight(0xfff8ec,0xb7aea1,1.8))
 const box=new T.Box3().setFromObject(model),center=box.getCenter(new V()),radius=box.getSize(new V()).length()/2
 model.position.copy(center).negate()
 camera.far=radius*20
 const key=new T.DirectionalLight(0xffecd4,2.1)
 key.position.set(4,8,5).normalize().multiplyScalar(radius*4)
 key.castShadow=true;key.shadow.mapSize.set(1024,1024)
 Object.assign(key.shadow.camera,{left:-radius*2,right:radius*2,top:radius*2,bottom:-radius*2,far:radius*10})
 key.shadow.normalBias=radius*.003;key.shadow.radius=4;renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap
 scene.add(key)
 const floor=new T.Mesh(new T.PlaneGeometry(radius*6,radius*6),new T.ShadowMaterial({opacity:.16}))
 floor.rotation.x=-Math.PI/2;floor.position.y=box.min.y-center.y-.01*radius;floor.receiveShadow=true;scene.add(floor)
 const pieces=[],labels=[],mats=[],sel=$('select.parts')
 let active=-1,technical=false,auto=false,anim=null,frame=0,dead=false,quiet=false,visible=true
 model.traverse(o=>{if(o.isMesh)pieces.push(o)})
 if(pieces.length!==m.parts.length)throw Error('Bauteile')
 const bounds=new T.Box3()
 pieces.forEach((o,i)=>{
 const p=m.parts[i],wood=p.mat?p.mat==="wood":!/Glas|Ziegel|deckung|Rinn|blech|Halter|Eisen|eisen|Bügel|Tür|Baukörper|Sockel|Bolzen|Mauer|Trennlage|bahn|Griff/i.test(p.name)
 o.castShadow=o.receiveShadow=true
 o.geometry.computeBoundingBox()
 o.userData.mid=o.geometry.boundingBox.getCenter(new V())
 o.userData.delta=new V(...(p.move||[0,0,0])).negate()
 for(const f of [0,1])bounds.union(o.geometry.boundingBox.clone().translate(o.userData.delta.clone().multiplyScalar(f)))
 const mat=new T.MeshStandardMaterial({roughness:.72,color:wood?[0xc99057,0xe6b579,0xd7a268,0xecc28e][i%4]:o.material.color,flatShading:true})
 if(wood)timber(mat,p.axis,.55/radius)
 o.material.dispose();mats.push([mat,new T.MeshStandardMaterial({color:i%2?0xa9bbc0:0xcdd4d2,flatShading:true})]);o.material=mat
 sel.add(new Option(p.name,String(i)))
 const tag=document.createElement('span');tag.textContent=p.name;tag.hidden=true;stage.append(tag);labels.push(tag)
 })
 const span=bounds.getSize(new V()).length()*.54,lock=m.parts.some(p=>p.fast)
 function paint(){
 frame=0;if(dead||!visible)return
 if(anim){
 let f=Math.min(1,(performance.now()-anim.time)/900)
 move(anim.start+(anim.end-anim.start)*(.5-.5*Math.cos(Math.PI*f)))
 if(f===1)anim=null
 }
 if(auto)controls.update()
 renderer.render(scene,camera)
 let taken=[]
 labels.forEach((tag,i)=>{
 let o=pieces[i];tag.hidden=true
 if(!o.visible||!$('#labels-'+root.dataset.slot).checked||active>=0&&active!==i)return
 let v=o.localToWorld(o.userData.mid.clone()).project(camera),x=(v.x+1)*stage.clientWidth/2,y=(1-v.y)*stage.clientHeight/2
 x=Math.max(68,Math.min(stage.clientWidth-68,x))
 if(y<18||y>stage.clientHeight-18||taken.some(([a,b])=>Math.abs(a-x)<132&&Math.abs(b-y)<30))return
 taken.push([x,y]);tag.hidden=false;tag.style.left=x+'px';tag.style.top=y+'px'
 })
 if(auto||anim)draw()
 }
 function draw(){if(!frame&&!dead)frame=requestAnimationFrame(paint)}
 function resize(){
 let w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return
 renderer.setPixelRatio(Math.min(w<650?1.5:2,devicePixelRatio));renderer.setSize(w,h,false)
 const a=w/h;camera.right=span*Math.max(1,a);camera.left=-camera.right;camera.top=span*Math.max(1,1/a);camera.bottom=-camera.top;camera.updateProjectionMatrix();draw()
 }
 function view(dir){
 camera.position.set(...dir).normalize().multiplyScalar(radius*5);controls.target.set(0,0,0);camera.zoom=1;camera.updateProjectionMatrix();controls.update();draw()
 }
 function move(q){
 const slider=$('input[type=range]');if(slider)slider.value=String(Math.round(q*100))
 pieces.forEach((o,i)=>o.position.copy(o.userData.delta).multiplyScalar(lock?(m.parts[i].fast?Math.min(1,q*2):Math.max(0,2*q-1)):q))
 const middle=new T.Box3().setFromObject(model).getCenter(new V());model.position.sub(middle)
 floor.position.y=new T.Box3().setFromObject(model).min.y-radius*.008;draw()
 }
 function choose(i){
 active=i;sel.value=String(i)
 pieces.forEach((o,j)=>{o.material=mats[j][+technical];o.material.emissive.setHex(i===j?0xa33b0b:0)})
 const name=m.parts[i]?.name||'',key=Object.keys(usage).find(k=>name.toLowerCase().includes(k.toLowerCase()))
 $('.info').textContent=name?name+' · '+(m.parts[i]?.info||usage[key]||m.description):'Bauteil im Modell oder in der Liste auswählen.'
 $('.hidepart').disabled=i<0;$('.hidepart').textContent=pieces[i]?.visible===false?'Einblenden':'Ausblenden';draw()
 }
 sel.onchange=()=>choose(+sel.value)
 const slider=$('input[type=range]')
 if(slider)slider.oninput=()=>{anim=null;move(slider.value/100)}
 $('.tools').onchange=e=>{
 const a=e.target.dataset.act
 if(a==='neutral'){technical=e.target.checked;choose(active)}
 if(a==='spin'){auto=controls.autoRotate=e.target.checked;draw()}
 draw()
 }
 $('.tools').onclick=e=>{
 const a=e.target.dataset.act
 if(a==='hide'&&active>=0){pieces[active].visible=!pieces[active].visible;choose(active)}
 if(a==='show'){pieces.forEach(o=>o.visible=true);choose(-1)}
 if(a==='play'){
 const start=slider.value/100,end=start>.5?0:1
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)move(end)
 else anim={time:performance.now(),start,end}
 draw()
 }
 if(a==='step'){anim=null;move((+slider.value>=100?0:Math.min(100,+slider.value+25))/100)}
 if(a==='reset'){$('.views').value='0';anim=null;move(0);pieces.forEach(o=>o.visible=true);choose(-1);auto=controls.autoRotate=$('[data-act=spin]').checked=false;view(m.camera)}
 if(a==='zoom'||a==='out'){camera.zoom=T.MathUtils.clamp(camera.zoom*(a==='zoom'?1.25:.8),.4,8);camera.updateProjectionMatrix();controls.update();draw()}
 }
 $('.views').onchange=e=>view([m.camera,[0,0,1],[1,0,0],[0,1,.00001],[1,1,1]][e.target.value])
 let start
 canvas.onpointerdown=e=>start=[e.clientX,e.clientY]
 canvas.onpointerup=e=>{
 if(!start||Math.hypot(e.clientX-start[0],e.clientY-start[1])>5)return
 const b=canvas.getBoundingClientRect(),ray=new T.Raycaster()
 ray.setFromCamera({x:2*(e.clientX-b.left)/b.width-1,y:1-2*(e.clientY-b.top)/b.height},camera)
 choose(pieces.indexOf(ray.intersectObjects(pieces.filter(o=>o.visible),false)[0]?.object))
 }
 canvas.onkeydown=e=>{
 if(!e.key.startsWith('Arrow'))return;e.preventDefault()
 if(e.shiftKey){
 const step=new V(e.key==='ArrowRight'?.07:e.key==='ArrowLeft'?-.07:0,e.key==='ArrowUp'?.07:e.key==='ArrowDown'?-.07:0,0).applyQuaternion(camera.quaternion).multiplyScalar(radius/camera.zoom)
 camera.position.add(step);controls.target.add(step);controls.update();return
 }
 const v=new T.Spherical().setFromVector3(camera.position.clone().sub(controls.target))
 v.theta+=e.key==='ArrowLeft'?-.13:e.key==='ArrowRight'?.13:0
 v.phi+=e.key==='ArrowUp'?-.13:e.key==='ArrowDown'?.13:0
 camera.position.setFromSpherical(v.makeSafe()).add(controls.target);controls.update()
 }
 controls.addEventListener('change',()=>{draw();if(!quiet)sync(camera.position.clone().divideScalar(radius),controls.target.clone().divideScalar(radius),camera.zoom)})
 if(slider)slider.value='0'
 const ro=new ResizeObserver(resize);ro.observe(stage)
 const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;draw()});io.observe(canvas)
 view(m.camera);resize();choose(-1)
 return {receive(pos,target,z){quiet=true;camera.position.copy(pos).multiplyScalar(radius);controls.target.copy(target).multiplyScalar(radius);camera.zoom=z;camera.updateProjectionMatrix();controls.update();quiet=false;draw()},
 dispose(){dead=true;cancelAnimationFrame(frame);io.disconnect();ro.disconnect();controls.dispose();pieces.forEach(o=>o.geometry.dispose());mats.flat().forEach(m=>m.dispose());labels.forEach(t=>t.remove());floor.geometry.dispose();floor.material.dispose();key.shadow.dispose();renderer.dispose();sel.length=1}}
}
