import http from 'node:http';import handler from './api/site.mjs';
const port=Number(process.env.PORT||4180);http.createServer(handler).listen(port,'127.0.0.1',()=>console.log(`Darna deployment preview: http://127.0.0.1:${port}`));
