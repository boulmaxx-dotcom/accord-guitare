// Vérifie, sans navigateur : chaque forme d'accord contient bien ses notes, la lecture des grilles, et le placement d'un MIDI sur le manche.
const fs=require('fs'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8'),cut=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)));
const code=cut('const NM=','const store=')+cut('const TUNING','/* ---------- morceaux')+'const CH_WIN=.05;'+cut('function placeNotes','function midiSong')+'return {chordOf,parseGrid,placeNotes,EN,TUNING,SHAPES,PCS}';
const A=new Function(code)();
let bad=0;const ko=(...a)=>{bad++;console.log('ERREUR',...a)};
for(const r of A.EN)for(const q of ['','m','7','m7','maj7','sus4','sus2','5','dim','m7b5']){
  const c=A.chordOf(r+q);if(!c){ko(r+q,'introuvable');continue}
  const got=new Set(c.pos.map(p=>(A.TUNING[p.s-1]+p.f)%12));
  for(const p of got)if(!c.pcs.includes(p))ko(r+q,'note étrangère',A.EN[p]);
  const need=c.pcs.length>3?c.pcs.filter((_,i)=>i!==2):c.pcs;for(const p of need)if(!got.has(p))ko(r+q,'note absente',A.EN[p]);
  const f=c.pos.filter(p=>p.f);if(f.length&&Math.max(...f.map(p=>p.f))-Math.min(...f.map(p=>p.f))>3)ko(r+q,'trop large');
  if(new Set(f.map(p=>p.fi)).has(0))ko(r+q,'doigt manquant');
  for(const a of f)for(const b of f)if(a.fi===b.fi&&a.f!==b.f)ko(r+q,'même doigt sur deux cases');
  if(c.pos[0].s>4&&(A.TUNING[c.pos[0].s-1]+c.pos[0].f)%12!==c.r)ko(r+q,'la basse n\'est pas la fondamentale');
}
const eq=(t,w)=>{const g=JSON.stringify(A.parseGrid(t).bars);if(g!==JSON.stringify(w))ko(JSON.stringify(t),g)};
eq('Em | G | C D | % |',[['Em'],['G'],['C','D'],['C','D']]);
eq('|: Am / / / | F#m7 | Bb/D :|',[['Am'],['F#m7'],['Bb/D']]);
eq('[Verse 1]\nAm        F\nLa la la la je chante\nC   G\nDo re mi fa',[['Am'],['F'],['C'],['G'],['Do'],['Fa']].slice(0,4));
eq('{title: x}\n[Am]Salut [F]toi',[['Am'],['F']]);
eq('Mi m  Do  Sol  Ré',[['Mim'],['Do'],['Sol'],['Ré']]);
for(const [n,id] of [['Lam','Am'],['Sol7','G7'],['Sib','Bb'],['D#','Eb'],['C6','C'],['Cb','B'],['Dadd9','D'],['A9','A7']])if(A.chordOf(n)?.id!==id)ko(n,A.chordOf(n)?.id);
for(const n of ['Bonjour','Hm','','Cxyz','Allez'])if(A.chordOf(n))ko(n,'pris pour un accord');
// une gamme et un accord : mêmes hauteurs après placement, main presque immobile
const it=[...[45,48,50,52,55,57,60,62,64,67,69,72].map((m,i)=>({m,b:i,d:1})),...[40,47,52,55,59,64].map(m=>({m,b:20,d:1}))];
const pl=A.placeNotes(it.map(x=>({...x})));if(pl.lost)ko('notes perdues',pl.lost);
if(pl.notes.map(([s,f])=>A.TUNING[s-1]+f).sort().join()!==it.map(x=>x.m).sort().join())ko('hauteurs changées');
console.log('positions de la gamme (corde.case) :',pl.notes.slice(0,12).map(n=>n[0]+'.'+n[1]).join(' '));
console.log(bad?bad+' erreur(s)':'tout est bon');process.exit(bad?1:0);
