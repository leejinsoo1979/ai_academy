// Generate independently addressable static documents for GitHub Pages.
const fs=require('node:fs');
const {academyDirectory,servicePages,academyLink}=require('./menu.js');
const source=fs.readFileSync('index.html','utf8');
const root=source.match(/rel="canonical" href="([^"]+)"/)[1];
fs.mkdirSync('academy',{recursive:true});
for(const [id,name,description] of [...academyDirectory,...servicePages]){
 const file=academyLink(id);
 const title=name+' | NEXT:LABS 아카데미';
 const html=source.replace('<head>','<head>\n  <base href="../">')
  .replace(/  <link rel="preload"[^>]+>\n/g,'')
  .replace('rel="canonical" href="'+root+'"','rel="canonical" href="'+root+file+'"')
  .replace('property="og:url" content="'+root+'"','property="og:url" content="'+root+file+'"')
  .replace(/<title>.*?<\/title>/,'<title>'+title+'</title>')
  .replace(/og:title" content="[^"]+"/,'og:title" content="'+title+'"')
  .replace(/description" content="[^"]+"/g,'description" content="'+description+'"')
  .replace('<body>','<body data-academy="'+id+'">')
  .replace(/<h1>.*?<\/p>/s,'<h1>'+name+'</h1>\n      <p>'+description+'</p>');
 fs.writeFileSync(file,html);
}
