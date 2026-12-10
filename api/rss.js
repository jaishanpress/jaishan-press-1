import fs from 'fs';
import path from 'path';
function esc(s){ return (s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
export default function handler(req, res){
  const file = path.join(process.cwd(), 'news.json');
  const data = JSON.parse(fs.readFileSync(file,'utf-8'));
  const news = (data.news || data).filter(n=>n.title).sort((a,b)=>b.time-a.time).slice(0,30);
  const items = news.map(n=>{
    const date = new Date(n.time).toUTCString();
    const desc = (n.text||'').slice(0,500).replace(/\n/g,' ');
    return `<item><title>${esc(n.title)}</title><link>https://jaishan-press-1.vercel.app/?news=${n.time}</link><guid isPermaLink="false">${n.time}</guid><pubDate>${date}</pubDate><category>${esc(n.cat||'')}</category><description>${esc(desc)}</description></item>`;
  }).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>جيشان برس</title><link>https://jaishan-press-1.vercel.app/</link><description>اخبار الجنوب - جيشان برس</description><language>ar</language>${items}</channel></rss>`;
  res.setHeader('Content-Type','application/rss+xml; charset=utf-8');
  res.send(xml);
}
