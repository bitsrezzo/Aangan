const http=require('node:http'),fs=require('node:fs'),path=require('node:path')
const root=path.resolve(__dirname,'out')
http.createServer((req,res)=>{
 const file=path.resolve(root,'.'+(req.url==='/'?'/index.html':req.url.split('?')[0]))
 if(!file.startsWith(root+path.sep)||file.includes(':',2)){res.writeHead(403);return res.end()}
 fs.readFile(file,(err,data)=>{
 if(err){res.writeHead(404);return res.end()}
 res.setHeader('Content-Type',({'.html':'text/html; charset=utf-8','.css':'text/css','.js':'application/javascript','.webp':'image/webp','.woff2':'font/woff2'})[path.extname(file)]||'application/octet-stream')
 res.end(data)
 })
}).listen(3278,'127.0.0.1',()=>console.log('http://127.0.0.1:3278'))
