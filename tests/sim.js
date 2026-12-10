// Persona simulation run INSIDE the app page: uses the app's own score(), quality(), item keys.
// Returns JSON with recovery, convergent validity vs. published benchmarks, classification,
// response-style bias by region, demographic recovery and careless-response detection.
(opts)=>{const {B5K,ASP,ASPK,MBK,DIM,CK,GRK,MOK,T,itemKey,score,band,quality}=window.__PC;
const N=opts.n||4000, SEED=opts.seed||42, LEFT=opts.leftBias||0.25;
let s=SEED>>>0;const rnd=()=>{s+=0x6D2B79F5;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296};
const nrm=()=>{let u=0,v=0;while(!u)u=rnd();v=rnd();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
const gum=()=>-Math.log(-Math.log(rnd()||1e-9));
const clip=x=>Math.max(1,Math.min(5,Math.round(x)));
const corr=(a,b)=>{const n=a.length,ma=a.reduce((x,y)=>x+y,0)/n,mb=b.reduce((x,y)=>x+y,0)/n;let sab=0,saa=0,sbb=0;for(let i=0;i<n;i++){sab+=(a[i]-ma)*(b[i]-mb);saa+=(a[i]-ma)**2;sbb+=(b[i]-mb)**2}return sab/Math.sqrt(saa*sbb)};
const mean=a=>a.reduce((x,y)=>x+y,0)/a.length,sd=a=>{const m=mean(a);return Math.sqrt(a.reduce((x,y)=>x+(y-m)**2,0)/(a.length-1))};
// ---- regions: response-style parameters (stylised from cross-cultural response-style literature)
const REG=opts.regions;
// ---- benchmark structures (published correlations used to generate latent constructs)
// MBTI (McCrae & Costa 1989): E-I vs E -.74, S-N vs O .72, T-F vs A .44, J-P vs C -.49
// DISC (123test, n>9000): D: O .19 E .34 A -.39 | I: O .16 E .54 | S: O -.17 E -.28 A .43 | C: O -.20 E -.62
// RIASEC (Larson et al. 2002; Barrick et al. 2003): A-O .48, E-E .41, I-O .28, S-E .29/S-A .19, C-C .25, R ~ 0
const DISCW={R:{O:.19,E:.34,A:-.39},Y:{O:.16,E:.54},G:{O:-.17,E:-.28,A:.43},B:{O:-.20,E:-.62}};
const RIAW={R:{},I:{O:.28},A:{O:.48},S:{E:.29,A:.19},E:{E:.41},C:{C:.25}};
const lin=(w,z)=>{let v=0,ss=0;for(const k in w){v+=w[k]*z[k];ss+=w[k]**2}return v+Math.sqrt(Math.max(.05,1-ss))*nrm()};
function persona(reg,sex,age){
 const z={};for(const k of 'OCEAN')z[k]=nrm();
 // demographic mean shifts (Schmitt et al. 2008 sex differences; Srivastava et al. 2003 / Soto et al. 2011 age trends)
 if(sex==='f'){z.N+=.40;z.A+=.25;z.E+=.10;z.C+=.10}
 const dec=(age-20)/10;z.C+=.10*dec;z.A+=.08*dec;z.N-=.06*dec;z.O-=.03*dec;z.E-=.03*dec;
 const mb={EI:.74*z.E+.67*nrm(),SN:-(.72*z.O+.69*nrm()),TF:-(.44*z.A+.90*nrm()),JP:.49*z.C+.87*nrm()};
 const disc={};for(const k in DISCW)disc[k]=lin(DISCW[k],z);
 const ria={};for(const k in RIAW)ria[k]=lin(RIAW[k],z);
 const gr={};for(const k in GRK)gr[k]=nrm();const mo={};for(const k in MOK)mo[k]=nrm();
 const asp={};const AP={VOL:'N',WIT:'N',COMP:'A',POL:'A',INDU:'C',ORDL:'C',ENTH:'E',ASSR:'E',INTL:'O',AEST:'O'};for(const k in AP)asp[k]=.8*z[AP[k]]+.6*nrm();
 const st={acq:reg.acq+.15*nrm(),ext:reg.ext+.2*nrm(),mid:Math.max(0,Math.min(.6,reg.mid+.05*nrm())),left:LEFT*Math.abs(nrm())*(rnd()<.5?1:.3)};
 return {reg:reg.id,sex,age,z,mb,disc,ria,gr,mo,asp,st};
}
const LOAD=1.0,ERR=.85;
let BANK=null,BI=0;const bn=()=>{if(BANK){if(BI>=BANK.length)BANK.push(nrm());return BANK[BI++]}return nrm()};const bu=()=>{if(BANK){if(BI>=BANK.length)BANK.push(rnd());return BANK[BI++]}return rnd()};const bg=()=>-Math.log(-Math.log(bu()||1e-9));
function lik(lat,sign,st,useStyle=true){let x=3+LOAD*sign*lat+ERR*bn();const u=bu();if(useStyle){x+=st.acq;x=3+(x-3)*(1+st.ext);if(u<st.mid)return 3}return clip(x)}
function answers(p,useStyle=true,bank=null){const st=p.st,A={};BANK=bank;BI=0;
 A.big5=B5K.map(([k,sg])=>lik(p.z[k],sg,st,useStyle));
 A.aspects=ASP.map(([k,j])=>lik(p.asp[k],ASPK[k][j],st,useStyle));
 A.mbti=MBK.map(([l0],i)=>{const d=DIM[l0];const L=(l0===d[0]?1:-1)*p.mb[d];let v=3-LOAD*L+ERR*bn();const u=bu();const fl=(window.__PC.MBFLIP||[]).includes(i);if(useStyle){v=3+(v-3)*(1+st.ext);if(u<st.mid)v=3;else v=fl?v+st.left:v-st.left}const c=clip(v);return c});
 A.colour=[...Array(12)].map(()=>{const u=[0,1,2,3].map(k=>p.disc[CK[k]]+.8*bg());const m=u.indexOf(Math.max(...u));let l=-1,lv=1e9;u.forEach((x,k)=>{if(k!==m&&x<lv){lv=x;l=k}});return {m,l}});
 for(const id of ['graves','motive','riasec']){const lat=id==='graves'?p.gr:id==='motive'?p.mo:p.ria;A[id]=[...Array(T[id].n)].map((_,i)=>lik(lat[itemKey(id,i)],1,st,useStyle))}
 BANK=null;return A}
function scoreAll(A){const S={};for(const id in A)S[id]=score(id,A[id]);return S}
// ---------- build population
const ppl=[];const W=REG.map(r=>r.w),Wt=W.reduce((a,b)=>a+b,0);
for(let i=0;i<N;i++){let x=rnd()*Wt,ri=0;while(x>W[ri]){x-=W[ri];ri++}const reg=REG[ri];const sex=rnd()<.5?'f':'m';const age=Math.round(18+57*rnd());const p=persona(reg,sex,age);p.bank=[];p.A=answers(p,true,p.bank);p.S=scoreAll(p.A);ppl.push(p)}
const out={n:N,regions:REG.map(r=>r.id)};
// ---------- 1. recovery: latent vs app score
const rec={};for(const k of 'OCEAN')rec['B5 '+k]=corr(ppl.map(p=>p.z[k]),ppl.map(p=>p.S.big5[k]));
for(const d of ['EI','SN','TF','JP'])rec['MBTI '+d]=corr(ppl.map(p=>p.mb[d]),ppl.map(p=>p.S.mbti[d]));
for(const k of CK)rec['Colour '+k]=corr(ppl.map(p=>p.disc[k]),ppl.map(p=>p.S.colour[k]));
for(const k of 'RIASEC')rec['RIASEC '+k]=corr(ppl.map(p=>p.ria[k]),ppl.map(p=>p.S.riasec[k]));
rec['Aspects (mean)']=mean(Object.keys(ASPK).map(k=>corr(ppl.map(p=>p.asp[k]),ppl.map(p=>p.S.aspects[k]))));
rec['Graves (mean)']=mean(Object.keys(GRK).map(k=>corr(ppl.map(p=>p.gr[k]),ppl.map(p=>p.S.graves[k]))));
rec['Motives (mean)']=mean(Object.keys(MOK).map(k=>corr(ppl.map(p=>p.mo[k]),ppl.map(p=>p.S.motive[k]))));
out.recovery=rec;
// ---------- 2. convergent validity vs published benchmarks (app score vs app score)
const conv=[];const B=k=>ppl.map(p=>p.S.big5[k]);
const add=(name,a,b,target,src)=>conv.push({name,r:corr(a,b),target,src});
add('MBTI E% × Big Five E',ppl.map(p=>p.S.mbti.EI),B('E'),.74,'McCrae & Costa 1989');
add('MBTI S% × Big Five O',ppl.map(p=>p.S.mbti.SN),B('O'),-.72,'McCrae & Costa 1989');
add('MBTI T% × Big Five A',ppl.map(p=>p.S.mbti.TF),B('A'),-.44,'McCrae & Costa 1989');
add('MBTI J% × Big Five C',ppl.map(p=>p.S.mbti.JP),B('C'),.49,'McCrae & Costa 1989');
for(const [k,w] of Object.entries(DISCW))for(const [f,v] of Object.entries(w))add('Colour '+k+' × Big Five '+f,ppl.map(p=>p.S.colour[k]),B(f),v,'123test DISC–Big Five (n>9,000)');
for(const [k,w] of Object.entries(RIAW))for(const [f,v] of Object.entries(w))add('RIASEC '+k+' × Big Five '+f,ppl.map(p=>p.S.riasec[k]),B(f),v,'Larson et al. 2002');
out.convergent=conv;
// ---------- 3. classification & distributions
const bandDist={};for(const k of 'OCEAN'){const c={hi:0,mid:0,lo:0};ppl.forEach(p=>c[band(p.S.big5[k])]++);bandDist[k]=Object.fromEntries(Object.entries(c).map(([a,b])=>[a,+(b/N*100).toFixed(1)]))}
out.bandDist=bandDist;
const letter={};for(const d of ['EI','SN','TF','JP']){let agree=0,first=0,near=0;ppl.forEach(p=>{const app=p.S.mbti.type.includes(d[0]),tru=p.mb[d]>=0;if(app===tru)agree++;if(app)first++;if(Math.abs(p.S.mbti[d]-50)<=6)near++});letter[d]={agree:+(agree/N*100).toFixed(1),firstLetterShare:+(first/N*100).toFixed(1),nearTie:+(near/N*100).toFixed(1)}}
out.mbtiLetters=letter;
let colAgree=0;ppl.forEach(p=>{const tp=CK.split('').sort((a,b)=>p.disc[b]-p.disc[a])[0];if(tp===p.S.colour.pri)colAgree++});out.colourPrimaryAgree=+(colAgree/N*100).toFixed(1);
// ---------- 4. response-style bias: same latent person, own style vs neutral style
const bias={};for(const r of REG){const grp=ppl.filter(p=>p.reg===r.id).slice(0,250);const d={b5:[],mbFlip:0,bandFlip:0,motHi:[],motHiN:[],grPriFlip:0,riaCodeFlip:0,qFlag:0,qFlagN:0,b5byTrait:{O:[],C:[],E:[],A:[],N:[]}};
 grp.forEach(p=>{const An=answers(p,false,p.bank),Sn=scoreAll(An);
  for(const k of 'OCEAN'){d.b5.push(Math.abs(p.S.big5[k]-Sn.big5[k]));d.b5byTrait[k].push(p.S.big5[k]-Sn.big5[k]);if(band(p.S.big5[k])!==band(Sn.big5[k]))d.bandFlip++}
  if(p.S.mbti.type!==Sn.mbti.type)d.mbFlip++;
  const hiCount=S=>{const r=window.__PC.relScores(S.motive,Object.keys(MOK));return Object.keys(MOK).filter(k=>r[k]>=67).length};const hiAbs=S=>Object.keys(MOK).filter(k=>S.motive[k]>=67).length;d.motAbs=d.motAbs||[];d.motAbsN=d.motAbsN||[];d.motAbs.push(hiAbs(p.S));d.motAbsN.push(hiAbs(Sn));d.motHi.push(hiCount(p.S));d.motHiN.push(hiCount(Sn));
  if(p.S.graves.pri!==Sn.graves.pri)d.grPriFlip++;if(p.S.riasec.code!==Sn.riasec.code)d.riaCodeFlip++;
  const q=(A,id)=>quality({test:id,ans:A[id],tm:[]}).length>0;if(q(p.A,'big5')||q(p.A,'motive'))d.qFlag++;if(q(An,'big5')||q(An,'motive'))d.qFlagN++});
 const n=grp.length;bias[r.id]={label:r.label,n,meanAbsShiftB5:+mean(d.b5).toFixed(1),shiftByTrait:Object.fromEntries(Object.entries(d.b5byTrait).map(([k,a])=>[k,+mean(a).toFixed(1)])),bandFlipPct:+(d.bandFlip/(n*5)*100).toFixed(1),mbtiTypeFlipPct:+(d.mbFlip/n*100).toFixed(1),strongMotivesOwnVsNeutral:[+mean(d.motHi).toFixed(1),+mean(d.motHiN).toFixed(1)],strongMotivesAbsoluteRule:[+mean(d.motAbs).toFixed(1),+mean(d.motAbsN).toFixed(1)],gravesPrimaryFlipPct:+(d.grPriFlip/n*100).toFixed(1),riasecCodeFlipPct:+(d.riaCodeFlip/n*100).toFixed(1),qualityWarnPct:+(d.qFlag/n*100).toFixed(1),qualityWarnNeutralPct:+(d.qFlagN/n*100).toFixed(1)}}
out.styleBias=bias;
{const K=Math.min(1500,N);let ty=0,bandS=0,col=0,gr=0,ria=0,ties=0;const dl={EI:0,SN:0,TF:0,JP:0};for(let i=0;i<K;i++){const p=ppl[i];const a1=scoreAll(answers(p,false)),a2=scoreAll(answers(p,false));if(a1.mbti.type===a2.mbti.type)ty++;for(const d in dl)if((a1.mbti[d]>=50)===(a2.mbti[d]>=50))dl[d]++;for(const k of 'OCEAN')if(band(a1.big5[k])===band(a2.big5[k]))bandS++;if(a1.colour.pri===a2.colour.pri)col++;if(a1.graves.pri===a2.graves.pri)gr++;if(a1.riasec.code===a2.riasec.code)ria++;for(const d in dl)if(a1.mbti[d]===50)ties++}
 out.retest={sameType:+(ty/K*100).toFixed(1),sameLetter:Object.fromEntries(Object.entries(dl).map(([d,v])=>[d,+(v/K*100).toFixed(1)])),sameB5Band:+(bandS/K/5*100).toFixed(1),sameColourPrimary:+(col/K*100).toFixed(1),sameGravesPrimary:+(gr/K*100).toFixed(1),sameRiasecCode:+(ria/K*100).toFixed(1),exactTiePctPerDim:+(ties/K/4*100).toFixed(1)}}
// ---------- 5. demographics recovered by the app (Cohen d female-male; slope per decade)
const demo={};for(const k of 'OCEAN'){const f=ppl.filter(p=>p.sex==='f').map(p=>p.S.big5[k]),m=ppl.filter(p=>p.sex==='m').map(p=>p.S.big5[k]);const pooled=Math.sqrt((sd(f)**2+sd(m)**2)/2);const ages=ppl.map(p=>p.age),sc=ppl.map(p=>p.S.big5[k]);const ma=mean(ages),ms=mean(sc);let num=0,den=0;ages.forEach((a,i)=>{num+=(a-ma)*(sc[i]-ms);den+=(a-ma)**2});demo[k]={sex_d:+((mean(f)-mean(m))/pooled).toFixed(2),age_slope_per_decade_pts:+(num/den*10).toFixed(1),sdPts:+sd(sc).toFixed(1)}}
out.demographics=demo;
// ---------- 6. careless responders
const det={random:0,straight:0,mid:0};const K=300;for(let i=0;i<K;i++){const rA=B5K.map(()=>1+Math.floor(rnd()*5));const sA=B5K.map(()=>4);const mA=B5K.map(()=>3);if(quality({test:'big5',ans:rA,tm:[]}).length)det.random++;if(quality({test:'big5',ans:sA,tm:[]}).length)det.straight++;if(quality({test:'big5',ans:mA,tm:[]}).length)det.mid++}
out.carelessDetect={randomPct:+(det.random/K*100).toFixed(1),straightAgreePct:+(det.straight/K*100).toFixed(1),allMidpointPct:+(det.mid/K*100).toFixed(1)};
return out}
