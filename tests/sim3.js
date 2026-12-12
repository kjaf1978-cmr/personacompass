// Certainty calibration (v2.9): are results the app states as ≥99 % certain really right ≥99 % of the time?
// Realistic population (IPIP norms), full adaptive procedure using the app's own refine0()/nextAd().
(opts)=>{const P=window.__PC;const {B5K,MBK,DIM,CK,GRK,MOK,T,itemKey,score,refine0,nextAd,B5X,MBX,MBFLIP,GRP,RIP,MOXK,MOT2,MOT}=P;
const N=opts.n||800;let s=(opts.seed||11)>>>0;const rnd=()=>{s+=0x6D2B79F5;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
const nrm=()=>{let u=0;while(!u)u=rnd();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*rnd())};const gum=()=>-Math.log(-Math.log(rnd()||1e-9));const clip=x=>Math.max(1,Math.min(5,Math.round(x)));
const NORM={E:[3.03,.92,.89],A:[3.87,.71,.83],C:[3.37,.73,.81],N:[3.08,.86,.87],O:[3.91,.62,.80]};
const IM={};for(const k in NORM){const [m,sdv,al]=NORM[k];const r=al/(10-9*al);const lam=sdv/Math.sqrt(r+(1-r)/10)*Math.sqrt(r);IM[k]={m,lam,err:lam*Math.sqrt((1-r)/r)}}
const DISCW={R:{O:.19,E:.34,A:-.39},Y:{O:.16,E:.54},G:{O:-.17,E:-.28,A:.43},B:{O:-.20,E:-.62}};
const lin=(w,z)=>{let v=0,ss=0;for(const k in w){v+=w[k]*z[k];ss+=w[k]**2}return v+Math.sqrt(Math.max(.05,1-ss))*nrm()};
const pc=(a,b)=>b?+(a/b*100).toFixed(2):null;
const st={b5:{claims:0,right:0,tot:0,rngRight:0},b5x:{claims:0,right:0,tot:0,rngRight:0},mb:{claims:0,right:0,tot:0},mbx:{claims:0,right:0,tot:0},col:{claims:0,right:0,tot:0},colx:{claims:0,right:0,tot:0},gr:{claims:0,right:0,tot:0},ria:{claims:0,right:0,tot:0},mot:{claims:0,right:0,tot:0}};
let xItems={b5x:0,mbx:0,colx:0,grx:0,rio:0,mox:0};st.mox={claims:0,right:0,tot:0};st.grx={claims:0,right:0,tot:0};st.rix={claims:0,right:0,tot:0};
const LS={};const AG=[];const lead=(key,Rr,truth)=>{const w=Rr.post.w,o=Rr.post.wo;const cum=n=>o.slice(0,n).reduce((x,k)=>x+w[k],0);let n,l;if(cum(1)>=.99){n=1;l='cert'}else if(cum(1)>=.75){n=1;l='lik'}else if(cum(2)>=.99){n=2;l='cert'}else if(cum(2)>=.75){n=2;l='lik'}else{n=3;l=cum(3)>=.99?'cert':cum(3)>=.75?'lik':'open'}
 const S=LS[key]=LS[key]||{tot:0,single:0,singleRight:0,cert:0,certRight:0,lik:0,likRight:0,open:0,sz:{1:0,2:0,3:0}};S.tot++;S.sz[n]++;const ok=o.slice(0,n).includes(truth);S[l]++;if(l!=='open')S[l+'Right']+=ok;if(n===1&&l==='cert'){S.single++;S.singleRight+=ok}};const tb=z=>z<-.385?'lo':z>.385?'hi':'mid';const ord=['lo','mid','hi'];
for(let i=0;i<N;i++){const z={};for(const k of 'OCEAN')z[k]=nrm();
 const mb={EI:.74*z.E+.67*nrm(),SN:-(.72*z.O+.69*nrm()),TF:-(.44*z.A+.90*nrm()),JP:.49*z.C+.87*nrm()};const disc={};for(const k in DISCW)disc[k]=lin(DISCW[k],z);
 const gr={};for(const k in GRK)gr[k]=nrm();const ri={};for(const k of 'RIASEC')ri[k]=nrm();const mo={};for(const k in MOK)mo[k]=nrm();if(opts.agree)mo.ORD=.5*z.C+.87*nrm();const acq=.15*nrm(),ext=.15*nrm();
 const lik=(k,sg)=>{const I=IM[k];let x=I.m+I.lam*z[k]+I.err*nrm()+acq;x=clip(3+(x-3)*(1+ext));return sg>0?x:6-x};
 const mbi=(d,first)=>{const L=(first?1:-1)*mb[d];return clip(3+(-1.0*L+.85*nrm())*(1+ext))};
 const fr=()=>{const u=[0,1,2,3].map(k=>disc[CK[k]]+.8*gum());const o=[0,1,2,3].sort((a,b)=>u[b]-u[a]);return {m:o[0],l:o[3]}};
 const gen=(lat,n,id)=>[...Array(n)].map((_,j)=>clip(3+.9*lat[itemKey(id,j)]+.85*nrm()+acq));
 const R=[];const add=(test,ans,base)=>{const r={id:test+i,test,ts:1,ans,scores:score(test,ans)};if(base)r.base=base;R.push(r);return r};
 const b5=add('big5',B5K.map(([k,sg])=>lik(k,sg)));const mbt=add('mbti',MBK.map(([l0])=>{const d=DIM[l0];return mbi(d,l0===d[0])}));const col=add('colour',[...Array(20)].map(fr));
 const g=add('graves',gen(gr,T.graves.n,'graves')),ria=add('riasec',gen(ri,T.riasec.n,'riasec')),mot=opts.mv2?(()=>{const a=MOT2.map(([k])=>Math.max(0,Math.min(5,Math.round(2.5+1.1*mo[k]+1.0*nrm()+acq)))+1);const r={id:'motive'+i,test:'motive',ts:1,ans:a,mv:2,scores:score('motive2',a)};R.push(r);return r})():add('motive',gen(mo,64,'motive'));
 const u={results:R};
 const evalB5=(key)=>{const B=refine0(u,b5);for(const k of 'OCEAN'){const p=B.post[k],tr=tb(z[k]);st[key].tot++;if(p.cert){st[key].claims++;if(p.cert===tr)st[key].right++}const a=ord.indexOf(p.rng[0]),b=ord.indexOf(p.rng[1]);if(ord.indexOf(tr)>=a&&ord.indexOf(tr)<=b)st[key].rngRight++}};
 const evalMB=(key)=>{const J=refine0(u,mbt);for(const d of ['EI','SN','TF','JP']){st[key].tot++;if(J.post[d].cert){st[key].claims++;if((J.type[['EI','SN','TF','JP'].indexOf(d)]===d[0])===(mb[d]>=0))st[key].right++}}};
 const truePri=[...CK].sort((a,b)=>disc[b]-disc[a])[0];
 const evalCol=(key)=>{const C=refine0(u,col);st[key].tot++;if(C.post.cert){st[key].claims++;if(C.post.cert===truePri)st[key].right++}};
 evalB5('b5');evalMB('mb');evalCol('col');
 {const G=refine0(u,g),gt=Object.keys(GRK).sort((a,b)=>gr[b]-gr[a])[0];st.gr.tot++;if(G.post.w[G.post.wo[0]]>=.99){st.gr.claims++;if(G.post.wo[0]===gt)st.gr.right++}lead('gr',G,gt)}
 {const Q=refine0(u,ria),rt=[...'RIASEC'].sort((a,b)=>ri[b]-ri[a])[0];st.ria.tot++;if(Q.post.w[Q.post.wo[0]]>=.99){st.ria.claims++;if(Q.post.wo[0]===rt)st.ria.right++}lead('ria',Q,rt)}
 {const M=refine0(u,mot);const ks=Object.keys(MOK),av=ks.reduce((x,k)=>x+mo[k],0)/ks.length,rl=P.relScores(M,ks);ks.forEach(k=>{st.mot.tot++;if(M.post.above[k]>=.99&&rl[k]>=67){st.mot.claims++;if(mo[k]>av)st.mot.right++}})}
 // adaptive rounds using the app's own item selection
 if(opts.adaptive!==false){
  for(const [xid,base] of [['b5x',b5],['mbx',mbt],['colx',col],['grx',g],['rio',ria],['mox',mot]]){const d={order:[],ans:{[xid]:[]}};let nx=nextAd(u,xid,d);while(nx!=null&&d.order.length<T[xid].n){d.order.push(nx);let v;if(xid==='b5x'){const [k,sg]=B5X[nx];v=lik(k,sg)}else if(xid==='mbx'){const [l0,l1]=MBX[nx];v=mbi(l0+l1,true)}else if(xid==='grx'){const [a,b]=GRP[nx%GRP.length];v=6-clip(3+.9*(gr[a]-gr[b])+.85*nrm())}else if(xid==='mox'&&opts.mv2){v=clip(3+.9*mo[MOT[nx][0]]+.85*nrm()+acq)}else if(xid==='mox'){v=Math.max(0,Math.min(5,Math.round(2.5+1.1*mo[MOXK[nx]]+1.0*nrm()+acq)))+1}else if(xid==='rio'){v=clip(3+.9*ri['RIASEC'[Math.floor(nx/10)]]+.85*nrm()+acq)}else v=fr();d.ans[xid][nx]=v;nx=nextAd(u,xid,d)}
   xItems[xid]+=d.order.length;if(d.order.length)add(xid,d.ans[xid],base.id)}
  evalB5('b5x');evalMB('mbx');evalCol('colx');{const G=refine0(u,g),gt=Object.keys(GRK).sort((a,b)=>gr[b]-gr[a])[0];st.grx.tot++;if(G.post.w[G.post.wo[0]]>=.99){st.grx.claims++;if(G.post.wo[0]===gt)st.grx.right++}lead('grx',G,gt)}
  {const M=refine0(u,mot);const ks=Object.keys(MOK),av=ks.reduce((x,k)=>x+mo[k],0)/ks.length,rl=P.relScores(M,ks);ks.forEach(k=>{st.mox.tot++;if(M.post.above[k]>=.99&&rl[k]>=67){st.mox.claims++;if(mo[k]>av)st.mox.right++}})}
  {const Q=refine0(u,ria),rt=[...'RIASEC'].sort((a,b)=>ri[b]-ri[a])[0];st.rix.tot++;if(Q.post.w[Q.post.wo[0]]>=.99){st.rix.claims++;if(Q.post.wo[0]===rt)st.rix.right++}lead('rix',Q,rt)}}
 if(opts.agree){const rs=r=>P.refineScores(u,r);const D=P.agreement(rs(b5),rs(mbt),rs(col),rs(mot));AG.push({app:D.map(x=>({k:x.key,z:x.a.map(a=>P.PhiInv(Math.min(.999,Math.max(.001,a[1]/100)))),cat:x.cat,best:x.best,lvl:x.lvl,zc:x.z})),lat:{soc:[z.E,mb.EI,(disc.R+disc.Y)/2],open:[z.O,-mb.SN],peo:[z.A,-mb.TF,(disc.Y+disc.G)/2],str:[z.C,mb.JP,mo.ORD]}})}}
const out={n:N,avgExtraItems:Object.fromEntries(Object.entries(xItems).map(([k,v])=>[k,+(v/N).toFixed(1)]))};
for(const k in st){const x=st[k];out[k]={statedCertainPct:pc(x.claims,x.tot),accuracyOfCertain:pc(x.right,x.claims),...(x.rngRight!=null?{rangeContainsTruth:pc(x.rngRight,x.tot)}:{})}}
out.lead={};for(const k in LS){const S=LS[k],f=(a,b)=>b?+(a/b*100).toFixed(1):null;out.lead[k]={singleCertainPct:f(S.single,S.tot),singleAcc:f(S.singleRight,S.single),certPct:f(S.cert,S.tot),certAcc:f(S.certRight,S.cert),likPct:f(S.lik,S.tot),likAcc:f(S.likRight,S.lik),openPct:f(S.open,S.tot),setSize:S.sz}}
if(opts.agree){const W={soc:[1,.9,.6],open:[1,.9],peo:[1,.7,.5],str:[1,.8,.5]};const dims=['soc','open','peo','str'];
 const sdv={};dims.forEach(d=>{sdv[d]=W[d].map((_,j)=>{const v=AG.map(g=>g.lat[d][j]),m=v.reduce((a,b)=>a+b,0)/v.length;return Math.sqrt(v.reduce((a,b)=>a+(b-m)**2,0)/v.length)})});
 const cat=(zs,hiT=.5,spM=1.2,spO=1.0)=>{const hi=zs.some(z=>z>hiT),lo=zs.some(z=>z<-hiT),sp=Math.max(...zs)-Math.min(...zs);return hi&&lo&&sp>spM?'mix':sp<spO&&!(hi&&lo)?'ok':'part'};
 const res={};const tally=f=>{const c={ok:0,part:0,mix:0};let n=0;AG.forEach(g=>dims.forEach((d,i)=>{const x=f(g,d,i);if(x){c[x]++;n++}}));return Object.fromEntries(Object.entries(c).map(([a,b])=>[a,pc(b,n)]))};
 res.app=tally((g,d,i)=>g.app[i]&&g.app[i].k===d?g.app[i].cat:null);
 res.trueLatent=tally((g,d)=>cat(g.lat[d].map((v,j)=>v/sdv[d][j])));
 // agreement of app verdict with the error-free verdict, and rules with shrinkage
 const cmp=(sh,hiT,spM,spO)=>{let n=0,same=0,fmix=0,mixApp=0,mixTrue=0,okApp=0,okTrue=0;AG.forEach(g=>dims.forEach((d,i)=>{const a=g.app[i];if(!a||a.k!==d)return;const t=cat(g.lat[d].map((v,j)=>v/sdv[d][j]));const c=cat(a.z.map(z=>z*sh),hiT,spM,spO);n++;same+=c===t;if(c==='mix'){mixApp++;if(t==='ok')fmix++}if(t==='mix')mixTrue++;if(c==='ok')okApp++;if(t==='ok')okTrue++}));return {sameAsTrue:pc(same,n),mix:pc(mixApp,n),mixWhereTrueOk:pc(fmix,mixApp),ok:pc(okApp,n)}};
 res.rules={current:cmp(1,.5,1.2,1.0)};for(const sh of [.9,.8,.7])res.rules['shrink'+sh]=cmp(sh,.5,1.2,1.0);
 res.byDimApp={};dims.forEach((d,i)=>{const c={ok:0,part:0,mix:0};AG.forEach(g=>{if(g.app[i])c[g.app[i].cat]++});res.byDimApp[d]=c});
 res.byDimTrue={};dims.forEach(d=>{const c={ok:0,part:0,mix:0};AG.forEach(g=>c[cat(g.lat[d].map((v,j)=>v/sdv[d][j]))]++);res.byDimTrue[d]=c});
 // correlations between methods: app scores vs latent
 const corr=(x,y)=>{const n=x.length,mx=x.reduce((a,b)=>a+b)/n,my=y.reduce((a,b)=>a+b)/n;let a=0,b=0,c=0;for(let i=0;i<n;i++){a+=(x[i]-mx)*(y[i]-my);b+=(x[i]-mx)**2;c+=(y[i]-my)**2}return +(a/Math.sqrt(b*c)).toFixed(3)};
 res.corrApp={};res.corrTrue={};dims.forEach((d,i)=>{const m=AG[0].app[i].z.length;for(let j=1;j<m;j++){res.corrApp[d+'0_'+j]=corr(AG.map(g=>g.app[i].z[0]),AG.map(g=>g.app[i].z[j]));res.corrTrue[d+'0_'+j]=corr(AG.map(g=>g.lat[d][0]),AG.map(g=>g.lat[d][j]))}});
 res.corrObsTrue={};dims.forEach((d,i)=>{AG[0].app[i].z.forEach((_,j)=>{res.corrObsTrue[d+j]=corr(AG.map(g=>g.app[i].z[j]),AG.map(g=>g.lat[d][j]))})});
 {const L2={cert:[0,0],lik:[0,0],open:[0,0]};let n=0,bestRight=0;AG.forEach(g=>dims.forEach((d,i)=>{const a=g.app[i];if(!a||a.k!==d)return;const t=cat(g.lat[d].map((v,j)=>v/sdv[d][j]));n++;bestRight+=a.best===t;L2[a.lvl][0]++;L2[a.lvl][1]+=a.best===t}));res.prob={bestSameAsTrue:pc(bestRight,n)};for(const k in L2)res.prob[k]={pct:pc(L2[k][0],n),acc:pc(L2[k][1],L2[k][0])}}
 res.combVsTrue={};dims.forEach((d,i)=>{const w=W[d];const tl=AG.map(g=>g.lat[d].reduce((x,v,j)=>x+w[j]*v/sdv[d][j],0));res.combVsTrue[d]={comb:corr(AG.map(g=>g.app[i].zc),tl),best1:Math.max(...AG[0].app[i].z.map((_,j)=>corr(AG.map(g=>g.app[i].z[j]),tl)))}});
 out.agree=res}
return out}