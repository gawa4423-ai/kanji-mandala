// 使い方: node tools/build-data.js <入力フォルダ> data
// 入力フォルダには cjkvi-ids の ids.txt と、npm パッケージ kanji の dist/data/kanjidic/(KANJIDIC2 を1字1ファイルの JSON にしたもの)を置く。
const fs=require('fs'),path=require('path');
const D=process.argv[2] /* 入力フォルダ: ids.txt と kanjidic/ */;
const KD=D+'/kanjidic/';
const ids={};
for(const line of fs.readFileSync(D+'/ids.txt','utf8').split('\n')){
  if(!line||line[0]==='#')continue;const p=line.split('\t');
  const pick=p.slice(2).find(a=>/\[[A-Z]*J[A-Z]*\]/.test(a))||p[2];ids[p[1]]=pick.replace(/\[[A-Z]+\]$/,'');
}
Object.assign(ids,JSON.parse(fs.readFileSync(path.join(__dirname,'..','data','parts-overrides.json'),'utf8')));
const isIDC=c=>c>='⿰'&&c<='⿿';const memo={};
function comps(ch,d=0){if(memo[ch])return memo[ch];const s=new Set([ch]);const x=ids[ch];
  if(x&&x!==ch&&d<20)for(const c of [...x]){if(isIDC(c))continue;for(const y of comps(c,d+1))s.add(y)}return memo[ch]=s}
const bad=c=>/[①-⓿㇀-㇯゠-ヿ]/.test(c)||c.codePointAt(0)>=0x20000;
const out=[];
for(const f of fs.readdirSync(KD)){if(!f.endsWith('.json'))continue;
  const j=JSON.parse(fs.readFileSync(KD+f));const k=j.literal[0];
  const cp=j.codepoint[0].cp_value;const jis=cp.find(x=>x.cp_type==='jis208');
  const m=j.misc[0];const gr=+((m.grade||[])[0]||0);
  let g;if(gr>=1&&gr<=6)g=gr;else if(gr===8)g=8;else if(gr>=9)g=9;else if(jis&&+jis.$t.split('-')[0]>=16)g=10;else g=11;
  const rad=+j.radical[0].rad_value.find(r=>r.rad_type==='classical').$t;
  const rd=(((j.reading_meaning||[])[0]||{}).rmgroup||[{}])[0].reading||[];
  const on=(rd.find(r=>r.r_type==='ja_on')||{}).$t||'';const kun=((rd.find(r=>r.r_type==='ja_kun')||{}).$t||'').replace(/[.\-]/g,'');
  const fq=+((m.freq||[])[0]||9999),sc=+((m.stroke_count||[])[0]||30);
  const c=[...comps(k)].filter(x=>x!==k&&!bad(x)).sort().join('');
  out.push({k,g,rad,on,kun,c,fq,sc});
}
out.sort((a,b)=>a.g-b.g||a.fq-b.fq||a.sc-b.sc);
const cnt={};out.forEach(o=>cnt[o.g]=(cnt[o.g]||0)+1);console.error(cnt,out.length);
/* KANJIDIC2 由来(CC BY-SA)と CHISE IDS 由来(GPL)は別ファイルに書く */
fs.writeFileSync(process.argv[3]+'/kanjidic.txt',out.map(o=>[o.k,o.g,o.rad,o.on,o.kun].join(',')).join('\n')+'\n');
fs.writeFileSync(process.argv[3]+'/parts.txt',out.map(o=>o.k+','+o.c).join('\n')+'\n');
