const fs = require('node:fs');
process.chdir(__dirname);
const data = JSON.parse(fs.readFileSync('data/catalog.json','utf8'));
const template = fs.readFileSync('index.html','utf8');
const escape = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const topics = {ai:'AI 시장',business:'비즈니스 모델',capital:'자본 흐름',opensource:'오픈소스·오픈모델'};
const ids = new Set();
for(const file of fs.readdirSync('posts').filter(f=>f.endsWith('.json'))){
  const {topic,date,title,summary,body} = JSON.parse(fs.readFileSync('posts/'+file,'utf8'));
  const id = file.slice(0,-5);
  if(!Object.hasOwn(topics,topic)||!/^\d{4}-\d\d-\d\d$/.test(date)||!id.startsWith(topic+'-'+date+'-')||!/^[a-z0-9-]+$/.test(id)||![title,summary,body].every(v=>typeof v==='string'&&v.trim())||ids.has(id)) throw Error(file);
  ids.add(id);
  const html = template.replace(/<title>.*?<\/title>/,()=>'<title data-local>'+escape(title)+'</title>')
    .replace('./style.css','../style.css').replace('./archive.js','../reader.js')
    .replace(/<div id="post-stage"[\s\S]*?<\/main>/,()=>'<article class="reader" data-letter data-local><header class="reader-header"><a class="back-link" data-back href="../#archive">← 뉴스레터 목록</a><p class="reader-meta">'+date+' · '+topics[topic]+'</p><h2 class="post-title">'+escape(title)+'</h2></header><div class="report-body" style="white-space:pre-wrap;overflow-wrap:anywhere">'+escape(body)+'</div></article></main>');
  fs.writeFileSync('letters/'+id+'.html',html);
  data.editions=data.editions.filter(e=>e.id!==id);
  data.editions.push({id,topic,date,title,summary,searchText:body,koOnly:true});
}
data.editions.sort((a,b)=>b.date.localeCompare(a.date));
fs.writeFileSync('data/catalog.json',JSON.stringify(data));
