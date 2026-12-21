import fs from 'node:fs'
import sharp from 'sharp'
import * as T from 'three'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {STLExporter} from 'three/addons/exporters/STLExporter.js'
globalThis.FileReader=class{async readAsArrayBuffer(blob){this.result=await blob.arrayBuffer();this.onloadend?.()}}
const out=process.env.MODEL_OUT||'dist/holzmodelle/'
fs.mkdirSync(out,{recursive:true})
const V=T.Vector3, rgb={wool:0xe6bb61,roof:0x516875,metal:0x78949a,plaster:0xe0ded4,sand:0xb49778,foil:0x548987,stone:0xa8a7a0}
function render(meshes,m,spread,W){
 const H=W*.75,dir=new V(...m.camera).normalize(),right=new V().crossVectors(new V(0,1,0),dir).normalize(),up=new V().crossVectors(dir,right)
 const faces=[],bb=new T.Box3()
 for(const o of meshes.children){
  let g=o.geometry,v=g.attributes.position,points=[]
  for(let i=0;i<v.count;i++){
   let x=new V().fromBufferAttribute(v,i).addScaledVector(new V(...o.userData.move),-spread)
   let p=new V(x.dot(right),-x.dot(up),x.dot(dir));bb.expandByPoint(p);points.push(p)
  }
  for(let i=0;i<36;i+=6){
   let a=points[g.index.array[i]],b=points[g.index.array[i+1]],c=points[g.index.array[i+2]]
   let u=b.clone().sub(a),v=c.clone().sub(a),normal=new V().crossVectors(u,v).normalize()
   if(normal.z>=0)continue
   faces.push({a,u,v,col:o.userData.color,wood:o.userData.mat==='wood',shade:.76-.24*normal.y-.11*normal.x})
  }
 }
 const size=bb.getSize(new V()),center=bb.getCenter(new V()),k=.92*Math.min(W/size.x,H/size.y)
 const buf=Buffer.alloc(W*H*4),zbuf=new Float32Array(W*H).fill(-Infinity)
 for(let {a,u,v,col,wood,shade} of faces){
  let X=(a.x-center.x)*k+W/2,Y=(a.y-center.y)*k+H/2
  u.multiplyScalar(k);v.multiplyScalar(k)
  if(v.length()>u.length())[u,v]=[v,u]
  let det=u.x*v.y-v.x*u.y
  let x0=Math.floor(X+Math.min(0,u.x)+Math.min(0,v.x)),x1=X+Math.max(0,u.x)+Math.max(0,v.x)
  let y0=Math.floor(Y+Math.min(0,u.y)+Math.min(0,v.y)),y1=Y+Math.max(0,u.y)+Math.max(0,v.y)
  const l=u.length(),h=v.length(),r=col>>16,g=(col>>8)&255,b=col&255
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
   let s=((x-X)*v.y-(y-Y)*v.x)/det,t=((y-Y)*u.x-(x-X)*u.y)/det
   if(s<0||t<0||s>1||t>1)continue
   let z=a.z*k+s*u.z+t*v.z,idx=y*W+x
   if(z<=zbuf[idx])continue
   zbuf[idx]=z
   let edge=Math.min(Math.min(s,1-s)*l,Math.min(t,1-t)*h)
   let grain=t*h*.26+Math.sin(7*s+3*t)*.55+Math.sin(t*33+s*6)*.18
   let light=shade*(edge<1.6?.66:wood?1+.034*Math.sin(grain)+.017*Math.sin(grain*3.1):1)
   idx*=4;buf[idx]=Math.min(255,r*light);buf[idx+1]=Math.min(255,g*light);buf[idx+2]=Math.min(255,b*light);buf[idx+3]=255
  }
 }
 return sharp(buf,{raw:{width:W,height:H,channels:4}})
}
const models=JSON.parse(fs.readFileSync(process.env.MODEL_INPUT||'src/data/aufbauten.json','utf8'))
for(const m of models){
 let scene=new T.Scene()
 for(const [i,p] of m.parts.entries()){
  let [x,y,z,w,h,d,rx,rz]=p.box,color=rgb[p.mat]||[0xd7a471,0xe8b981,0xd39860,0xe7ba8d][i%4]
  let g=new T.BoxGeometry(w,h,d).rotateZ(rz).rotateX(rx).translate(x,y,z)
  let mesh=new T.Mesh(g,new T.MeshStandardMaterial({color}))
  mesh.userData={...p,color};mesh.name=p.name;scene.add(mesh)
 }
 if(process.env.PARTS_ONLY){
  for(const [index,child] of scene.children.entries()){
   const path=out+m.id+'-'+String(index+1).padStart(2,'0')+'.png'
   await render({children:[child]},m,0,960).png({compressionLevel:3}).toFile(path)
  }
  console.log(m.id);continue
 }
 let binary=await new GLTFExporter().parseAsync(scene,{binary:true})
 fs.writeFileSync(out+m.slug+'.glb',Buffer.from(binary))
 fs.writeFileSync(out+m.slug+'.stl',Buffer.from(new STLExporter().parse(scene,{binary:true}).buffer))
 for(let i=0;i<2;i++){
  const path=out+m.images[i].file
  let png=await render(scene,m,i,2400).png({compressionLevel:4}).toBuffer()
  fs.writeFileSync(path+'.png',png)
  await Promise.all([480,960,1600].map(w=>sharp(png).resize(w).webp({quality:86}).toFile(path+'-'+w+'.webp')))
 }
 console.log(m.id)
}
