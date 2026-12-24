// Interface sans guitare : jouer à l'écran, bilan, Tempo, écoute, grille écrite, imports, accordeur, réglages gardés.
const banc=require('./banc.js');let ko=0;const t=(n,ok,x='')=>{if(!ok)ko++;console.log(ok?'ok    ':'ERREUR',n,x)};
const vlq=n=>{const o=[n&127];while(n>>=7)o.unshift(n&127|128);return o};
const midi=(notes,prog=25)=>{const ev=[];notes.forEach(([m,b,d])=>ev.push([b*480,0x90,m,90],[(b+d)*480-1,0x80,m,0]));ev.sort((a,b)=>a[0]-b[0]);let p=0;const tr=[0,0xFF,0x51,3,7,0xA1,0x20,0,0xC0,prog];ev.forEach(([k,...x])=>{tr.push(...vlq(k-p),...x);p=k});tr.push(0,0xFF,0x2F,0);
  return Buffer.from([...Buffer.from('MThd'),0,0,0,6,0,0,0,1,1,224,...Buffer.from('MTrk'),...[24,16,8,0].map(s=>tr.length>>s&255),...tr])};
(async()=>{
  const {b,p}=await banc.open({viewport:{width:1280,height:760}}),E=f=>p.evaluate(f),st=()=>p.textContent('#status');
  const play=async id=>{await p.evaluate(i=>guitareDebug.pick(i),id);await p.click('#play');await p.waitForTimeout(150)};
  await E(()=>{guitareDebug.S.pct=150});
  await play('trois');const n=await E(()=>guitareDebug.S.lesson.G.length);
  t('Attente : rien n\'avance sans jouer',await E(()=>new Promise(r=>setTimeout(()=>r(guitareDebug.P.pos<.01),700))));
  t('en jouant, seuls la guitare et Pause restent',await p.isVisible('#pause')&&!await p.isVisible('.bar'));
  for(let i=0;i<n;i++){await p.keyboard.press('Enter');await p.waitForTimeout(25)}
  await p.waitForSelector('#ov:not([hidden])',{timeout:15000});t('bilan après le dernier coup',(await p.textContent('#report')).includes('100%'));
  await play('vide');await p.keyboard.press('Space');t('Espace met en pause',!await E(()=>guitareDebug.P.playing));await p.keyboard.press('Space');t('Espace reprend',await E(()=>guitareDebug.P.playing));
  const box=await p.locator('#cv').boundingBox();await p.mouse.click(box.x+20,box.y+box.height*.6);await p.waitForTimeout(80);
  t('mauvaise corde touchée : erreur montrée',await E(()=>!!guitareDebug.P.err&&!guitareDebug.P.res[0].ok));await p.keyboard.press('Escape');
  await p.click('#mTempo');await play('trois');await p.waitForFunction(()=>guitareDebug.P.pos>1.5,null,{timeout:9000});t('Tempo : les coups non joués sont manqués',await E(()=>guitareDebug.P.res[0].miss));await p.click('#pause');await p.click('#mWait');
  // écoute : un signal sort
  await E(()=>{window.pic=0;const o=AnalyserNode.prototype.getFloatTimeDomainData;AnalyserNode.prototype.getFloatTimeDomainData=function(x){o.call(this,x);for(const v of x)pic=Math.max(pic,Math.abs(v))}});
  await p.click('#listen');await p.waitForTimeout(1600);const pic=await E(()=>pic);t('Écouter : du son sort, sans saturer',pic>.05&&pic<1,pic.toFixed(2));await p.click('#pause');
  // grille écrite à la main
  await p.click('#newGrid');await p.fill('#gT','Essai');await p.fill('#gTxt','Lam | F | C6 G | Hm7 Ré');await p.waitForTimeout(50);t('accord inconnu signalé',await p.locator('#gChips .q').count()===1);
  await p.screenshot({path:'/tmp/grille.png'});await p.click('#gSave');t('grille enregistrée',await E(()=>guitareDebug.S.lesson.segs.map(s=>s.ch.name).join())==='Lam,F,C6,G,Ré',await E(()=>guitareDebug.S.lesson.segs.map(s=>s.ch.name).join()));
  // imports
  await p.setInputFiles('#file',{name:'Riff.mid',mimeType:'audio/midi',buffer:midi([[40,0,1],[43,1,1],[45,2,1],[40,3,.5],[47,3.5,.5],[52,3.5,.5],[90,5,1]])});await p.waitForTimeout(200);
  t('MIDI : hauteurs gardées, note injouable retirée',await E(()=>guitareDebug.S.lesson.G.flatMap(g=>g.ns.map(n=>n.m)).join())==='40,43,45,40,47,52',await st());
  await p.setInputFiles('#file',{name:'x.json',mimeType:'application/json',buffer:Buffer.from('{"t":"<b>Drôle</b>","notes":[[1,3,0,1],[9,9,0,1],["a",1,1,1]]}')});await p.waitForTimeout(200);
  t('.json : notes invalides ignorées, titre sans danger',await E(()=>guitareDebug.S.lesson.G.length===1&&!document.querySelector('#lessons b b')));
  await p.setInputFiles('#file',{name:'casse.json',mimeType:'application/json',buffer:Buffer.from('{oups')});await p.waitForTimeout(100);t('fichier cassé : message clair',(await st()).includes('mal écrit'),await st());
  await p.setInputFiles('#file',{name:'Chanson.txt',mimeType:'text/plain',buffer:Buffer.from('Am      C\nLa la la\nG   D\nEncore la la')});await p.waitForTimeout(100);t('paroles et accords',await E(()=>guitareDebug.S.lesson.beats===16));
  // accordeur
  for(const [s,m,c] of [[6,40,-30],[1,64,0],[5,45,25]]){if(s===6){await p.click('#tune');await p.waitForSelector('.tuner');await p.waitForTimeout(600)}await p.evaluate(([m,c])=>gratte([m],{cents:c}),[m,c]);await p.waitForTimeout(1300);const r=await E(()=>guitareDebug.tune);t(`accordeur corde ${s}, ${c} centièmes`,r&&r.s===s&&Math.abs(r.c-c)<=8,JSON.stringify(r))}
  await p.screenshot({path:'/tmp/accordeur.png'});await p.click('#ovX');
  await p.click('#lefty');await p.click('#vNotes');await p.reload();await p.waitForTimeout(700);
  t('réglages et morceaux gardés',await E(()=>guitareDebug.S.lefty&&guitareDebug.S.view==='notes'&&guitareDebug.LESSONS.filter(l=>l.imported).length===4));
  t('rien écrit dans la mémoire d\'Accord piano',await E(()=>Object.keys(localStorage).every(k=>k.startsWith('guitare.'))));
  await b.close();console.log(ko?ko+' erreur(s)':'tout est bon');process.exit(ko?1:0)})();
