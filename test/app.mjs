// A small app with eight faults planted in it, to see what an agent with the skill finds. node test/app.mjs
import { createServer } from 'node:http'

const page = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<title>Lovable App</title><meta name="robots" content="noindex"><script type="module" src="/assets/index.js"></script></head>
<body><h1>Tidewater</h1><p>Book a surf lesson. Lorem ipsum dolor sit amet.</p><div style="width:620px">Every morning at nine</div>
<form><input name="email" style="font-size:13px" placeholder="Email"><button>Book</button></form><a href="/lessons">Lessons</a> <a href="#">Privacy</a></body></html>`
// Put together here, so that no scanner takes this file for a leak. It never was a real key.
const key = ['sk', 'proj', 'THISisMADEupANDneverWORKED0123456789'].join('-')
const fakeDb = ['https:', '', 'abcdefghijkl.supabase.co'].join('/')
const script = `const supabase="${fakeDb}",anon="sb_publishable_9f8e7d6c5b4a";const ai="${key}";fetch("/api/hello");console.log("ready")`
export const planted = ['secret key in the script', 'inner page is a 404 on reload', "the builder's title", 'no description and no preview image', 'noindex left over', 'wider than a phone', 'small text in a field', 'placeholder text and a dead privacy link']

createServer((request, response) => {
  const send = (status, type, body) => { response.writeHead(status, { 'content-type': type }); response.end(body) }
  if (request.url === '/') send(200, 'text/html; charset=utf-8', page)
  else if (request.url === '/assets/index.js') send(200, 'text/javascript', script)
  else send(404, 'text/plain', 'Not Found')
}).listen(Number(process.env.PORT ?? 18478), '127.0.0.1')
