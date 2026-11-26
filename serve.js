// node serve.js  → http://localhost:5173 (e no telemóvel: http://<IP-do-PC>:5173)
const http=require('http'),fs=require('fs'),path=require('path');
const T={'.html':'text/html; charset=utf-8','.png':'image/png','.svg':'image/svg+xml','.ttf':'font/ttf','.js':'text/javascript'};
http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';
  const f=path.join(__dirname,path.normalize(p).split(/[\\/]/).filter(s=>s&&s!=='..').join('/'));
  fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end('404')}r.writeHead(200,{'Content-Type':T[path.extname(f).toLowerCase()]||'application/octet-stream'});r.end(d)})
}).listen(5173,'0.0.0.0',()=>console.log('MighT em http://localhost:5173'));
