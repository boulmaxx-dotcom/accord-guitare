// Faux micro : gratte de vrais sons de guitare dans l'entrée de l'appli. SONS=dossier utilise d'autres sons que ceux du dépôt.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
exports.open=async(o={})=>{
  const port=process.env.PORT||8000,dir=process.env.SONS||path.join(__dirname,'../sons');
  const SEMI={C:0,Cs:1,D:2,Ds:3,E:4,F:5,Fs:6,G:7,Gs:8,A:9,As:10,B:11},files={};
  for(const f of fs.readdirSync(dir)){const m=f.match(/^([A-G]s?)(\d)\.mp3$/);if(m)files[SEMI[m[1]]+12*(+m[2]+1)]=f}
  const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']}),p=await b.newPage({viewport:{width:844,height:600},...o});
  p.on('pageerror',e=>console.log('ERREUR PAGE',e.message));p.on('console',m=>m.type()==='error'&&!/ERR_|Failed to load/.test(m.text())&&console.log('CONSOLE',m.text().slice(0,200)));
  await p.route('**/essai-son/*',r=>r.fulfill({body:fs.readFileSync(path.join(dir,path.basename(new URL(r.request().url()).pathname))),contentType:'audio/mpeg'}));
  await p.addInitScript(files=>{
    let c,d,on=[];const bufs={},keys=Object.keys(files).map(Number);
    navigator.mediaDevices.getUserMedia=async()=>{c=new AudioContext();await c.resume();d=c.createMediaStreamDestination();
      const n=c.createBuffer(1,c.sampleRate*2,c.sampleRate),x=n.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*.0008;const s=c.createBufferSource();s.buffer=n;s.loop=true;s.connect(d);s.start();
      await Promise.all(keys.map(async k=>bufs[k]=await c.decodeAudioData(await(await fetch('/essai-son/'+files[k])).arrayBuffer())));return d.stream};
    // ms : hauteurs dans l'ordre où la main les touche ; ecart : secondes entre deux cordes ; les cordes d'avant sont étouffées
    window.gratte=(ms,{gain=.1,ecart=.012,garde=false,cents=0}={})=>{const t=c.currentTime+.02;
      if(!garde){on.forEach(v=>{v.g.gain.cancelScheduledValues(t);v.g.gain.setTargetAtTime(0,t,.02);v.s.stop(t+.3)});on=[]}
      ms.forEach((m,i)=>{const k=keys.reduce((a,b)=>Math.abs(b-m)<Math.abs(a-m)?b:a),s=c.createBufferSource(),g=c.createGain();s.buffer=bufs[k];s.playbackRate.value=2**((m-k+cents/100)/12);g.gain.value=gain*(.75+Math.random()*.5);s.connect(g).connect(d);s.start(t+i*ecart*(.7+Math.random()*.6));on.push({s,g})})};
    // choc sur la caisse ou frottement : bruit bref autour de f hertz
    window.choc=(f,gain=.25)=>{const n=c.createBuffer(1,c.sampleRate*.12,c.sampleRate),x=n.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*Math.exp(-i/c.sampleRate*35);const s=c.createBufferSource(),q=c.createBiquadFilter(),g=c.createGain();q.type='bandpass';q.frequency.value=f;q.Q.value=1;g.gain.value=gain;s.buffer=n;s.connect(q).connect(g).connect(d);s.start()};
  },files);
  await p.goto(`http://localhost:${port}/`);await p.waitForTimeout(500);return {b,p};
};
