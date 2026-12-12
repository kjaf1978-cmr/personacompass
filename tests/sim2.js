// Agreement simulation (v2.8): realistic population answers (published IPIP-50 norms), comparison with
// simulated external apps, and cross-method agreement. Runs inside the app page; prototype functions can be
// passed in opts.proto (string) to test candidate algorithms before porting them.
(opts)=>{const P=window.__PC;const {B5K,MBK,DIM,CK,score,band}=P;
const N=opts.n||3000;let s=(opts.seed||7)>>>0;const rnd=()=>{s+=0x6D2B79F5;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
const nrm=()=>{let u=0;while(!u)u=rnd();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*rnd())};
const gum=()=>-Math.log(-Math.log(rnd()||1e-9));const clip=x=>Math.max(1,Math.min(5,Math.round(x)));
const Phi=z=>{const t=1/(1+.2316419*Math.abs(z)),d=.3989423*Math.exp(-z*z/2),p=d*t*(.3193815+t*(-.3565638+t*(1.781478+t*(-1.821256+t*1.330274))));return z>0?1-p:p};
const corr=(a,b)=>{const n=a.length,ma=a.reduce((x,y)=>x+y,0)/n,mb=b.reduce((x,y)=>x+y,0)/n;let sab=0,saa=0,sbb=0;for(let i=0;i<n;i++){sab+=(a[i]-ma)*(b[i]-mb);saa+=(a[i]-ma)**2;sbb+=(b[i]-mb)**2}return sab/Math.sqrt(saa*sbb)};
const mean=a=>a.reduce((x,y)=>x+y,0)/a.length,sd=a=>{const m=mean(a);return Math.sqrt(a.reduce((x,y)=>x+(y-m)**2,0)/(a.length-1))};
const pc=(x,n=N)=>+(x/n*100).toFixed(1);
// published IPIP-50 item-mean norms (Open-Source Psychometrics, n=18,062) and alphas
const NORM={E:[3.03,.92,.89],A:[3.87,.71,.83],C:[3.37,.73,.81],N:[3.08,.86,.87],O:[3.91,.62,.80]};
// item model reproducing those norms: keyed item = mu + lam*z + e ; reversed item = 6 - (...)
const IM={};for(const k in NORM){const [m,sdv,al]=NORM[k];const r=al/(10-9*al);/* mean inter-item r */const lam=sdv/Math.sqrt(r+(1-r)/10)*Math.sqrt(r);const err=lam*Math.sqrt((1-r)/r);IM[k]={m,lam,err}}
// latent structure (published correlations; see VALIDATION.md)
const DISCW={R:{O:.19,E:.34,A:-.39},Y:{O:.16,E:.54},G:{O:-.17,E:-.28,A:.43},B:{O:-.20,E:-.62}};
const lin=(w,z)=>{let v=0,ss=0;for(const k in w){v+=w[k]*z[k];ss+=w[k]**2}return v+Math.sqrt(Math.max(.05,1-ss))*nrm()};
function person(){const z={};for(const k of 'OCEAN')z[k]=nrm();
 const mb={EI:.74*z.E+.67*nrm(),SN:-(.72*z.O+.69*nrm()),TF:-(.44*z.A+.90*nrm()),JP:.49*z.C+.87*nrm()};
 const disc={};for(const k in DISCW)disc[k]=lin(DISCW[k],z);const ord=.5*z.C+.87*nrm();
 const st={acq:.15*nrm(),ext:.15*nrm(),mid:.05};return {z,mb,disc,ord,st}}
function b5ans(p){return B5K.map(([k,sg])=>{const I=IM[k];let x=I.m+I.lam*p.z[k]+I.err*nrm();x+=p.st.acq;x=3+(x-3)*(1+p.st.ext);x=clip(x);return sg>0?x:6-x})}
function mbans(p){return MBK.map(([l0],i)=>{const d=DIM[l0];const L=(l0===d[0]?1:-1)*p.mb[d];let v=3-1.0*L+.85*nrm();v=3+(v-3)*(1+p.st.ext);if(rnd()<p.st.mid)v=3;return clip(v)})}
function colans(p,n=12,full=false){return [...Array(n)].map(()=>{const u=[0,1,2,3].map(k=>p.disc[CK[k]]+.8*gum());const o=[0,1,2,3].sort((a,b)=>u[b]-u[a]);return full?{m:o[0],s:o[1],l:o[3]}:{m:o[0],l:o[3]}})}
function colScore(A,full){const s={R:0,Y:0,G:0,B:0};A.forEach(a=>{for(let k=0;k<4;k++)s[CK[k]]+=k===a.m?(full?3:2):k===a.l?0:full?(k===a.s?2:1):1});const mx=(full?3:2)*A.length;const r={};for(const k of CK)r[k]=s[k]/mx*100;r.pri=[...CK].sort((a,b)=>r[b]-r[a])[0];return r}
function ordAns(p){return [0,1,2].map(()=>clip(3.2+.9*p.ord+.85*nrm()+p.st.acq))}
const ppl=[];for(let i=0;i<N;i++){const p=person();p.A={big5:b5ans(p),mbti:mbans(p),colour:colans(p,20),c20:colans(p,20),cfull:colans(p,12,true),ord:ordAns(p)};p.S={big5:score('big5',p.A.big5),mbti:score('mbti',p.A.mbti),colour:score('colour',p.A.colour)};p.S.ord=(mean(p.A.ord)-1)/4*100;
 // external apps: (1) another norm-referenced IPIP-50 app (independent answers, percentile vs norm)
 const ext=b5ans(p),xs={};for(const k of 'OCEAN'){let sm=0,c=0;B5K.forEach(([f,sg],j)=>{if(f!==k)return;sm+=sg>0?ext[j]:6-ext[j];c++});xs[k]=Phi((sm/c-NORM[k][0])/NORM[k][1])*100}p.ext=xs;
 // (2) 16Personalities-style type: letters from Big Five percentiles of an independent administration
 p.ext16=(xs.E>=50?'E':'I')+(xs.O>=50?'N':'S')+(xs.A>=50?'F':'T')+(xs.C>=50?'J':'P');
 // (3) MBTI-style instrument (longer, more reliable): latent type preference + small error
 p.extMB=(p.mb.EI+.35*nrm()>=0?'E':'I')+(p.mb.SN+.35*nrm()>=0?'S':'N')+(p.mb.TF+.35*nrm()>=0?'T':'F')+(p.mb.JP+.35*nrm()>=0?'J':'P');
 // (4) Insights-style colour (25 frames, ranked)
 p.extCol=colScore(colans(p,25,true),true).pri;
 ppl.push(p)}
const out={n:N};
// ---- scale distributions of app scores (used to standardise for agreement)
out.dist={};for(const k of 'OCEAN')out.dist['B5 '+k]=[+mean(ppl.map(p=>p.S.big5[k])).toFixed(1),+sd(ppl.map(p=>p.S.big5[k])).toFixed(1)];
for(const d of ['EI','SN','TF','JP'])out.dist['MB '+d]=[+mean(ppl.map(p=>p.S.mbti[d])).toFixed(1),+sd(ppl.map(p=>p.S.mbti[d])).toFixed(1)];
out.dist['Col R+Y']=[+mean(ppl.map(p=>(p.S.colour.R+p.S.colour.Y)/2)).toFixed(1),+sd(ppl.map(p=>(p.S.colour.R+p.S.colour.Y)/2)).toFixed(1)];
out.dist['Col Y+G']=[+mean(ppl.map(p=>(p.S.colour.Y+p.S.colour.G)/2)).toFixed(1),+sd(ppl.map(p=>(p.S.colour.Y+p.S.colour.G)/2)).toFixed(1)];
out.dist['Ord']=[+mean(ppl.map(p=>p.S.ord)).toFixed(1),+sd(ppl.map(p=>p.S.ord)).toFixed(1)];
// ---- 1. Big Five bands: app vs external norm-referenced app
const bandP=v=>v>=65?'hi':v<35?'lo':'mid';
const b5={};for(const k of 'OCEAN'){const c={hi:0,mid:0,lo:0};let ag=0;ppl.forEach(p=>{c[band(p.S.big5[k])]++;if(band(p.S.big5[k])===bandP(p.ext[k]))ag++});b5[k]={appBands:Object.fromEntries(Object.entries(c).map(([a,b])=>[a,pc(b)])),agreeWithNormApp:pc(ag),meanGap:+mean(ppl.map(p=>p.S.big5[k]-p.ext[k])).toFixed(1)}}
out.bigFive=b5;out.bigFiveAgreeMean=+mean(Object.values(b5).map(x=>x.agreeWithNormApp)).toFixed(1);
// ---- 1b. Big Five refined with the 40 aspect items (as the app does when both tests exist)
if(P.refineScores){const ASPD={VOL:'N',WIT:'N',COMP:'A',POL:'A',INDU:'C',ORDL:'C',ENTH:'E',ASSR:'E',INTL:'O',AEST:'O'};let ag=0,ag0=0,n5=0;const r0=[],r1=[],tz=[];
 ppl.forEach(p=>{const asl={};for(const k in ASPD)asl[k]=.85*p.z[ASPD[k]]+.53*nrm();const aa=P.ASP.map(([k,j])=>{const I=IM[ASPD[k]],sg=P.ASPK?1:1;const key=window.__PC.ASPK[k][j];let x=I.m+I.lam*asl[k]+I.err*nrm();x+=p.st.acq;x=clip(3+(x-3)*(1+p.st.ext));return key>0?x:6-x});
  const u={results:[{id:'a',test:'big5',ts:1,scores:p.S.big5},{id:'b',test:'aspects',ts:1,scores:score('aspects',aa)}]};const R=P.refineScores(u,u.results[0]);
  for(const k of 'OCEAN'){n5++;if(band(R[k])===bandP(p.ext[k]))ag++;if(band(p.S.big5[k])===bandP(p.ext[k]))ag0++;r0.push(p.S.big5[k]);r1.push(R[k]);tz.push(p.z[k])}});
 out.bigFiveRefined={agreeWithNormApp_b5only:pc(ag0,n5),agreeWithNormApp_refined:pc(ag,n5),recovery_b5only:+corr(tz,r0).toFixed(3),recovery_refined:+corr(tz,r1).toFixed(3)}}
// ---- 2. type vs external type apps
const ty=p=>opts.typeFn?eval(opts.typeFn)(p.S.mbti,p.S.big5):p.S.mbti.type;
const letters=(a,b)=>[0,1,2,3].filter(i=>a[i]===b[i]).length;
out.type={vs16P_full:pc(ppl.filter(p=>ty(p)===p.ext16).length),vs16P_letters:+(mean(ppl.map(p=>letters(ty(p),p.ext16)))/4*100).toFixed(1),vsMBTI_full:pc(ppl.filter(p=>ty(p)===p.extMB).length),vsMBTI_letters:+(mean(ppl.map(p=>letters(ty(p),p.extMB)))/4*100).toFixed(1)};
if(opts.typeFn)out.type.itemsOnly_vs16P_letters=+(mean(ppl.map(p=>letters(p.S.mbti.type,p.ext16)))/4*100).toFixed(1),out.type.itemsOnly_vsMBTI_letters=+(mean(ppl.map(p=>letters(p.S.mbti.type,p.extMB)))/4*100).toFixed(1);
// ---- 3. colour primary vs Insights-style; options: 20 frames, full ranking
const truePri=p=>[...CK].sort((a,b)=>p.disc[b]-p.disc[a])[0];
if(opts.colW!=null){const PR={R:{O:.19,E:.34,A:-.39},Y:{O:.16,E:.54},G:{O:-.17,E:-.28,A:.43},B:{O:-.20,E:-.62}};const res={};for(const w of opts.colW){let ok=0;ppl.forEach(p=>{const B=p.S.big5,C=p.S.colour;const sc={};for(const k of CK){let pr=0;for(const f in PR[k])pr+=PR[k][f]*P.PhiInv(B[f]/100);sc[k]=(C[k]-50)/12+w*pr}const pri=[...CK].sort((a,b)=>sc[b]-sc[a])[0];if(pri===truePri(p))ok++});res['w'+w]=pc(ok)}out.colourComb=res}
out.colour={appVsInsights:pc(ppl.filter(p=>p.S.colour.pri===p.extCol).length),appVsTrue:pc(ppl.filter(p=>p.S.colour.pri===truePri(p)).length),
 frames20VsTrue:pc(ppl.filter(p=>colScore(p.A.c20).pri===truePri(p)).length),fullRank12VsTrue:pc(ppl.filter(p=>colScore(p.A.cfull,true).pri===truePri(p)).length),
 recovery12:+mean(CK.split('').map(k=>corr(ppl.map(p=>p.disc[k]),ppl.map(p=>p.S.colour[k])))).toFixed(3),recovery20:+mean(CK.split('').map(k=>corr(ppl.map(p=>p.disc[k]),ppl.map(p=>colScore(p.A.c20)[k])))).toFixed(3),recoveryFull12:+mean(CK.split('').map(k=>corr(ppl.map(p=>p.disc[k]),ppl.map(p=>colScore(p.A.cfull,true)[k])))).toFixed(3)};
// ---- 4. cross-method agreement: old rule (raw spread) and, if provided, the app's new agreement()
const oldCons=p=>{const B=p.S.big5,J=p.S.mbti,C=p.S.colour;const dims=[[B.E,J.EI,(C.R+C.Y)/2],[B.A,100-J.TF,(C.Y+C.G)/2],[B.C,J.JP,p.S.ord]];return dims.map(a=>{const sp=Math.max(...a)-Math.min(...a);return sp<20?'ok':sp<35?'part':'mix'})};
const tally=f=>{const c={ok:0,part:0,mix:0};let n=0;ppl.forEach(p=>f(p).forEach(x=>{c[x]++;n++}));return Object.fromEntries(Object.entries(c).map(([a,b])=>[a,pc(b,n)]))};
out.agreeOld=tally(oldCons);
if(P.agreement){const M=p=>({ORD:p.S.ord});out.agreeNew=tally(p=>P.agreement(p.S.big5,p.S.mbti,p.S.colour,null,p.S.ord).map(x=>x.cat));
 const dims=P.agreement(ppl[0].S.big5,ppl[0].S.mbti,ppl[0].S.colour,null,ppl[0].S.ord).map(x=>x.key);out.agreeNewByDim={};dims.forEach((d,i)=>{const c={ok:0,part:0,mix:0};ppl.forEach(p=>c[P.agreement(p.S.big5,p.S.mbti,p.S.colour,null,p.S.ord)[i].cat]++);out.agreeNewByDim[d]=Object.fromEntries(Object.entries(c).map(([a,b])=>[a,pc(b)]))})}
out.ppl=opts.dump?ppl.slice(0,5).map(p=>({S:p.S,ext:p.ext,ext16:p.ext16})):undefined;
return out}
