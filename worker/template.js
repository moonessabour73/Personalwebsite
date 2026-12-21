const html=HTML_DATA;
const digest=async key=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(key))),b=>b.toString(16).padStart(2,'0')).join('');
export default {async fetch(req,env){const u=new URL(req.url),p=u.pathname;
if(p==='/api/content'&&req.method==='GET'){let content=await env.BUCKET.get('portfolio.json');return new Response(content?.body||'null',{headers:{'Content-Type':'application/json','Cache-Control':'no-store'}})}
if(p.startsWith('/api/')){if(req.headers.get('Origin')!==u.origin||!env.EDITOR_KEY || await digest(req.headers.get('X-Editor-Key')||'')!==await digest(env.EDITOR_KEY))return new Response('Forbidden',{status:403});if(p==='/api/check'&&req.method==='POST')return new Response('OK');
if(p==='/api/content'&&req.method==='PUT'){let body=await req.text();if(body.length>2000000)return new Response(null,{status:413});try{JSON.parse(body)}catch{return new Response(null,{status:400})}await env.BUCKET.put('portfolio.json',body);return new Response('OK')}
if(p==='/api/upload'&&req.method==='POST'){let type=req.headers.get('Content-Type')||'';if(!/^(image\/(png|jpeg|webp|gif)|video\/(mp4|webm|quicktime)|audio\/(mpeg|mp4|ogg|wav|x-wav)|application\/pdf)$/.test(type))return new Response(null,{status:415});let path='media/'+crypto.randomUUID();await env.BUCKET.put(path,req.body,{httpMetadata:{contentType:type}});return new Response('/'+path)}return new Response(null,{status:404})}
if(/^\/media\/[a-f0-9-]+$/.test(p)){let file=await env.BUCKET.get(p.slice(1));return file?new Response(file.body,{headers:{'Content-Type':file.httpMetadata.contentType,'X-Content-Type-Options':'nosniff'}}):new Response(null,{status:404})}
return new Response(html,{headers:{'Content-Type':'text/html;charset=utf-8'}})}};
