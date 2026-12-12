// usage: node gen.js xx  -> writes /home/claude/repo/i18n/xx8.js from /tmp/tr/xx.json after checking it against en.json
const fs=require('fs');const l=process.argv[2];const E=JSON.parse(fs.readFileSync('/tmp/tr/en.json'));const T=JSON.parse(fs.readFileSync('/tmp/tr/'+l+'.json'));
const skip=l==='de'?new Set(['ui.motHow2','tests.mox','motiveSrc','mrsI','scales.mrs']):new Set();const errs=[];
const ph=s=>(s.match(/\{[a-z0-9]+\}/gi)||[]).sort().join();
const cmp=(e,t,p)=>{if(skip.has(p))return;if(t===undefined){errs.push('missing '+p);return}
 if(typeof e==='string'){if(typeof t!=='string')errs.push('type '+p);else{if(ph(e)!==ph(t))errs.push('placeholders '+p+': '+ph(e)+' vs '+ph(t));if(!t.trim())errs.push('empty '+p)}return}
 if(Array.isArray(e)){if(!Array.isArray(t)||t.length!==e.length){errs.push('length '+p+' '+e.length+' vs '+(t&&t.length));return}e.forEach((x,i)=>cmp(x,t[i],p+'['+i+']'));return}
 for(const k in e)cmp(e[k],t[k],p?p+'.'+k:k);for(const k in t)if(!(k in e))errs.push('extra '+p+'.'+k)};
cmp(E,T,'');
if(errs.length){console.log(l,'ERRORS\n'+errs.join('\n'));process.exit(1)}
const J=JSON.stringify;const ui={...T.ui};if(l==='de')delete ui.motHow2;
let s=`/* v2.19 – translation of the additions of v2.9–v2.18 (see en7.js for sources and licences). Item translations are not psychometrically validated${l==='de'?' (except the 16mrs items in de7.js, validated German original)':''}. */\n(function(){const X=window.I18N.${l};if(!X)return;\n`;
s+=`Object.assign(X.ui,${J(ui)});\nX.solo=${J(T.solo)};\n`;
for(const k of ['rix','grx','rio'])s+=`X.tests.${k}={name:${J(T.tests[k].name)},instr:${J(T.tests[k].instr)},what:'',src:''};\n`;
s+=`X.tests.values=${J(T.tests.values)};\n`;
if(l!=='de')s+=`X.tests.mox={name:${J(T.tests.mox.name)},instr:${J(T.tests.mox.instr)},what:'',src:''};\n`;
s+=`X.tests.moxO={name:X.tests.mox.name,instr:${J(T.tests.moxO.instr)}};\n`;
for(const k of ['big5','riasec','mbti'])s+=`X.tests.${k}.src=X.tests.${k}.src+${J(T.srcAdd[k])};\n`;
if(l!=='de')s+=`X.tests.motive.src=${J(T.motiveSrc)};\n`;
s+=`X.b5x=X.b5x.slice(0,40).concat(${J(T.b5x)});\nX.rioI=${J(T.rioI)};\nX.twivi=${J(T.twivi)};\nX.vali=${J(T.vali)};\nX.scales.pvq=${J(T.scales.pvq)};\n`;
if(l!=='de')s+=`X.scales.mrs=${J(T.scales.mrs)};\nX.mrsI=${J(T.mrsI)};\n`;
s+=`X.mbxI=X.mbxI.slice(0,24).concat(${J(T.mbxI)});\n})();\n`;
fs.writeFileSync('/home/claude/repo/i18n/'+l+'8.js',s);console.log(l,'ok',s.length,'bytes')
