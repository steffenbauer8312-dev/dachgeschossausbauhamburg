import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
const base='https://www.dachgeschossausbauhamburg.de/';
const entries=readdirSync('dist',{recursive:true}).map(s=>s.replaceAll('\\','/')).filter(p=>p.endsWith('index.html')).sort().flatMap(path=>{
 const html=readFileSync('dist/'+path,'utf8');
 if(/<meta[^>]+name="robots"[^>]+noindex/i.test(html))return [];
 const url=html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
 if(!url||decodeURI(url)!==base+path.slice(0,-10))throw new Error('Canonical: '+path);
 const images = new Set(Array.from(html.matchAll(/<img\b[^>]*?\ssrc="(\/(?:bilder|holzmodelle)\/[a-z0-9-]+\.webp)"/g), m => m[1]));
 const tags = Array.from(images, src => '<image:image><image:loc>'+new URL(src,base).href+'</image:loc></image:image>');
 return ['  <url><loc>'+url+'</loc>'+tags.join('')+'</url>'];
});
const xml=(tag,items)=>'<?xml version="1.0" encoding="UTF-8"?>\n<'+tag+' xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"'+(tag==='urlset'?' xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"':'')+'>\n'+items.join('\n')+'\n</'+tag+'>\n';
writeFileSync('dist/sitemap-0.xml',xml('urlset',entries));
for(const file of ['sitemap-index.xml','sitemap.xml'])writeFileSync('dist/'+file,xml('sitemapindex',['  <sitemap><loc>'+base+'sitemap-0.xml</loc></sitemap>']));
console.log(entries.length+' URLs in der Sitemap');
