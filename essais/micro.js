// node essais/micro.js morceau [attente|suivi|tempo] [fausses 0|1, 2 = bruits] [écart entre cordes, s] [coups]
// Joue le morceau coup par coup au faux micro : reconnus, avances à tort, faux accords nommés, latence.
const banc=require('./banc.js');(async()=>{
  const [,,id='quatre',mode='attente',faux='0',ecart='.012',max='16']=process.argv,{b,p}=await banc.open();
  await p.evaluate(i=>guitareDebug.pick(i),id);await p.click({attente:'#mWait',suivi:'#mFollow',tempo:'#mTempo'}[mode]);await p.click('#srcMic');await p.waitForFunction(()=>guitareDebug.S.src==='mic');await p.waitForTimeout(500);await p.click('#play');
  const fin=async()=>{if(process.env.LOG)console.log(JSON.stringify(await p.evaluate(()=>guitareDebug.hits)).replace(/\},/g,'},\n'))};
  const st=()=>p.evaluate(()=>{const {P,S}=guitareDebug;return {on:P.playing,ok:P.res.filter(r=>r.ok).length,pos:P.pos,count:!!P.count,errs:P.errs.map(e=>e.id||e.m)}});
  const G=await p.evaluate(()=>guitareDebug.S.lesson.G.map(g=>({b:g.b,ch:g.ch?.id,ns:(g.up?[...g.ns].reverse():g.ns).map(n=>n.m)})));
  let ok=0,early=0,named=0,nf=0,say=[],lat=[],falseAcc=0;const n=Math.min(+max,G.length);
  if(mode==='tempo'){
    const bps=await p.evaluate(()=>guitareDebug.S.lesson.bpm*guitareDebug.S.pct/6000);
    for(let k=0;k<n;k++){await p.waitForFunction(x=>guitareDebug.P.pos>=x&&!guitareDebug.P.count,G[k].b-.02,{polling:'raf'});await p.evaluate(([m,e])=>gratte(m,{ecart:e}),[G[k].ns,+ecart])}
    await p.waitForTimeout(500);const r=await p.evaluate(n=>guitareDebug.P.res.slice(0,n).map(r=>r.ok?Math.round(r.off*1000):r.miss?'manqué':'?'),n);console.log(id,mode,'reconnus',r.filter(x=>typeof x==='number').length+'/'+n,'décalages ms',r.join(' '));
    await fin();await b.close();return;
  }
  for(let k=0;k<n;k++){
    await p.waitForTimeout(420);let s=await st();if(s.ok>k){early+=s.ok-k;say.push(`avance à tort avant ${k}`);k=s.ok;if(k>=n)break}
    if(+faux===2&&k){ // l'accord d'avant résonne encore : deux chocs et un frottement de corde ne doivent rien valider
      for(const f of [200,900,2500]){await p.evaluate(f=>choc(f),f);await p.waitForTimeout(500)}s=await st();if(s.ok>k){early+=s.ok-k;say.push(`bruit accepté avant ${k}`);k=s.ok;if(k>=n)break}
    }
    if(+faux===1&&k%3===1){ // un autre accord, ou une case voisine, qui n'est pas dans la suite proche (Suivi irait l'y chercher)
      nf++;const w=G[k].ch?await p.evaluate(c=>{const L=['E','A','D','G','C','Am','Em','Dm','F'].filter(x=>!c.includes(x)),x=L[Math.floor(Math.random()*L.length)],a=guitareDebug.chordOf(x);return {id:x,m:a.pos.map(q=>[0,64,59,55,50,45,40][q.s]+q.f)}},G.slice(k,k+16).map(g=>g.ch)):(()=>{const near=G.slice(k,k+4).flatMap(g=>g.ns),m=[2,1,3,-1,-2,4,6].map(d=>G[k].ns[0]+d).find(m=>!near.includes(m));return {id:m,m:[m]}})();
      const e0=s.errs.length;await p.evaluate(([m,e])=>gratte(m,{ecart:e}),[w.m,+ecart]);await p.waitForTimeout(800);s=await st();
      if(s.ok>k){falseAcc++;say.push(`${w.id} accepté pour ${G[k].ch||G[k].ns}`);continue}
      const e=s.errs.slice(e0);if(e.includes(w.id))named++;else say.push(`${w.id} joué, dit ${e[0]??'rien'}`);
    }
    const e0=(await st()).errs.length;await p.evaluate(([m,e])=>gratte(m,{ecart:e}),[G[k].ns,+ecart]);const t=Date.now();let d=false;
    while(Date.now()-t<700){s=await st();if(s.ok>k){d=true;break}await p.waitForTimeout(10)}
    if(d){ok++;lat.push(Date.now()-t)}else{say.push(`${G[k].ch||G[k].ns.join('+')} non reconnu`);await p.evaluate(()=>guitareDebug.P.res.find(r=>!r.ok).ok=true)}
    if(s.errs.length>e0)say.push(`${G[k].ch||G[k].ns} accusé ${s.errs.slice(e0)}`);
  }
  lat.sort((a,b)=>a-b);console.log(id,mode,'écart',ecart,'| reconnus',ok+'/'+(n-early-falseAcc),'| avances à tort',early,'| faux nommés',named+'/'+nf,'| latence',lat[lat.length>>1],'ms',say.length?'| '+say.join(' ; '):'');
  await fin();
  await b.close()})();
