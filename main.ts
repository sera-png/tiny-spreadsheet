import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output',D0=Date.UTC(1899,11,30),X=c=>({e:c});
const isE=v=>v?.e!==undefined;
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)|([A-Za-z_][A-Za-z0-9_.]*)|(<=|>=|<>|.))/y;
const cv=s=>[s.charCodeAt(0)-64,+s.slice(1)];
let S,G;
function tok(s){const t=[];TK.lastIndex=0;let m;while(m=TK.exec(s))t.push(m);return t;}
function parse(src){
 const ts=tok(src);let i=0;S=[];G=[];
 const op=v=>ts[i]?.[5]==v;
 const bin=(nx,ops)=>()=>{let a=nx();while(ops.includes(ts[i]?.[5]))a=['b',ts[i++][5],a,nx()];return a;};
 const prim=()=>{
  const t=ts[i++];
  if(!t)throw 0;
  if(t[1])return['l',+t[1]];
  if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
  if(t[3]){const s=t[3].replaceAll('$','').split(':').map(cv),m=Math.min,M=Math.max,n=s[1]?['g',m(s[0][0],s[1][0]),m(s[0][1],s[1][1]),M(s[0][0],s[1][0]),M(s[0][1],s[1][1])]:['r',s[0][0],s[0][1]];(s[1]?G:S).push(n);return n;}
  if(t[4]){
   const w=t[4].toUpperCase();
   if(op('(')){i++;const a=[];while(!op(')')){a.push(cmp());if(op(','))i++;else break;}i++;return['f',w,a];}
   if(w=='TRUE'||w=='FALSE')return['l',w=='TRUE'];
   return['w',w];
  }
  if(t[5]=='('){const e=cmp();if(!op(')'))throw 0;i++;return e;}
  throw 0;
 };
 const un=()=>op('-')||op('+')?['n',ts[i++][5],un()]:prim();
 const pct=()=>{let a=un();while(op('%'))a=['p',a],i++;return a;};
 const pw=bin(pct,'^'),mu=bin(pw,'*/'),ad=bin(mu,'+-'),cc=bin(ad,'&');
 const cmp=bin(cc,['=','<>','<','>','<=','>=']);
 const t=cmp();
 if(i<ts.length)throw 0;
 return t;
}
function wb(text){
 const cells={},L=[];
 for(const line of text.split('\n')){
  if(!line)continue;
  const[ref,s]=line.split('\t');
  const c=ref.charCodeAt(0)-64,r=+ref.slice(1),x={c,r};
  if(s[0]=='='){x.a=parse(s.slice(1));x.S=S;x.G=G;x.f=ref;L.push(x);}
  else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
  cells[r*32+c]=x;
 }
 const Q=Object.values(cells).filter(x=>x.a);
 for(const f of Q){
  const out=new Set();
  for(const s of f.S){const g=cells[s[2]*32+s[1]];g&&g.a&&out.add(g);}
  for(const q of f.G)for(const g of Q)if(!(g.c<q[1]||g.c>q[3]||g.r<q[2]||g.r>q[4]))out.add(g);
  f.D=out;
 }
 const circ=new Set();
 for(const f of Q){
  const seen=new Set([f]),st=[...f.D];
  while(st.length){const x=st.pop();if(x===f){circ.add(f);break;}seen.has(x)||(seen.add(x),st.push(...x.D));}
 }
 const get=(c,r)=>{
  const x=cells[r*32+c];
  if(!x)return null;
  if(!x.a)return x.v;
  if(circ.has(x))return X('#CIRC!');
  if(x.v===undefined)x.v=ev(x.a)??0;
  return x.v;
 };
 const tN=v=>{
  if(typeof v!='string')return v===null?0:isE(v)?v:+v;
  const m=NT.exec(v);
  return m?m[2]?+m[1]/100:+m[1]:X('#VALUE!');
 };
 const nT=n=>n===0?'0':+(n.toPrecision(15))+'';
 const tT=v=>typeof v=='string'?v:v==null?'':isE(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):nT(v);
 const tB=v=>{
  if(typeof v!='string')return v===null?false:isE(v)?v:!!v;
  v=v.toUpperCase();
  return v=='TRUE'?true:v=='FALSE'?false:X('#VALUE!');
 };
 const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
 const ord=(a,b)=>{
  if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;
  if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;
  const r=rk(a)-rk(b);
  if(r)return r<0?-1:1;
  if(typeof a=='string'){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0;}
  return a<b?-1:a>b?1:0;
 };
 const fin=x=>isFinite(x)?x:U;
 const Z=a=>{const v=tN(ev(a));return isE(v)?v:Math.trunc(v);};
 const rc=n=>n[0]=='g'?n.slice(1):n[0]=='r'?[n[1],n[2],n[1],n[2]]:null;
 const all=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(get(c,r));return o;};
 const nums=a=>{
  const o=[];
  for(const n of a){
   const q=rc(n);
   if(q){for(const v of all(q)){if(isE(v))return v;typeof v=='number'&&o.push(v);}}
   else{const v=tN(ev(n));if(isE(v))return v;o.push(v);}
  }
  return o;
 };
 const lk=(v,l,t)=>{
  let f=-1;const w=rk(v);
  for(let k=0;k<l.length;k++){
   const x=l[k];
   if(x===null||isE(x)||rk(x)!==w)continue;
   const o=ord(x,v);
   if(!t){if(!o)return k;}
   else if(t>0?o<=0:o>=0)f=k;
   else break;
  }
  return f;
 };
 const V=X('#VALUE!'),D=X('#DIV/0!'),R=X('#REF!'),N=X('#NAME?'),A=X('#N/A'),U=X('#NUM!');
 const sm=a=>{const x=nums(a);return isE(x)?x:[x,x.reduce((p,c)=>p+c,0)];};
 const ex=(a,h)=>{const x=nums(a);return isE(x)?x:x.length?Math[h?'max':'min'](...x):0;};
 const ar=(a,l,h)=>a.length<l||a.length>h;
 const F={
  SUM:a=>{const r=sm(a);return isE(r)?r:fin(r[1]);},
  AVERAGE:a=>{const r=sm(a);return isE(r)?r:r[0].length?fin(r[1]/r[0].length):D;},
  MIN:a=>ex(a,0),MAX:a=>ex(a,1),
  COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of all(q))n+=typeof v=='number';continue;}const v=ev(x);n+=typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!isE(tN(v))?1:0;}return n;},
  IF:a=>{if(ar(a,2,3))return V;const c=tB(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false;},
  VLOOKUP:a=>{if(ar(a,3,4))return V;const v=ev(a[0]);if(isE(v))return v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;const col=Z(a[2]);if(isE(col))return col;const ap=a.length==4?tB(ev(a[3])):true;if(isE(ap))return ap;if(col<1)return V;if(col>q[2]-q[0]+1)return R;const k=lk(v,all([q[0],q[1],q[0],q[3]]),+ap);if(k<0)return A;return get(q[0]+col-1,q[1]+k);},
  INDEX:a=>{if(ar(a,2,3))return V;const q=rc(a[0]);if(!q)return V;let r=Z(a[1]);if(isE(r))return r;let c=a.length==3?Z(a[2]):1;if(isE(c))return c;if(a.length<3&&q[1]==q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;return get(q[0]+c-1,q[1]+r-1);},
  MATCH:a=>{if(ar(a,2,3))return V;const v=ev(a[0]);if(isE(v))return v;if(v===null)return A;const q=rc(a[1]);if(!q)return V;let t=a.length==3?Z(a[2]):1;if(isE(t))return t;t=Math.sign(t);if(q[1]!=q[3]&&q[0]!=q[2])return A;const k=lk(v,all(q),t);return k<0?A:k+1;},
  CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?all(q):[ev(x)]){const t=tT(v);if(isE(t))return t;s+=t;}}return s;},
  LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
  LEN:a=>{if(ar(a,1,1))return V;const t=tT(ev(a[0]));return isE(t)?t:t.length;},
  DATE:a=>{if(ar(a,3,3))return V;const p=a.map(Z);for(const v of p)if(isE(v))return v;const[y,m,d]=p;if(y<1900||y>9999)return U;const s=(Date.UTC(y,m-1,d)-D0)/864e5;return s>=61&&s<=2958465?s:U;},
  YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2),
 };
 function side(a,l){if(ar(a,1,2))return V;const t=tT(ev(a[0]));if(isE(t))return t;const n=a.length==2?Z(a[1]):1;if(isE(n))return n;if(n<0)return V;return l?t.slice(0,n):t.slice(-n||1e9);}
 function part(a,k){if(ar(a,1,1))return V;let n=tN(ev(a[0]));if(isE(n))return n;n=Math.floor(n);if(n<61||n>2958465)return U;const q=new Date(D0+n*864e5);return[q.getUTCFullYear(),q.getUTCMonth()+1,q.getUTCDate()][k];}
 function ev(n){const k=n[0];if(k=='l')return n[1];if(k=='r')return get(n[1],n[2]);if(k=='g')return V;if(k=='w')return N;if(k=='n'){const v=ev(n[2]);if(n[1]=='+')return v;const x=tN(v);return isE(x)?x:-x||0;}if(k=='p'){const x=tN(ev(n[1]));return isE(x)?x:x/100;}if(k=='f'){const f=F[n[1]];return f?f(n[2]):N;}const a=ev(n[2]),b=ev(n[3]),op=n[1];if(op=='&'){const s=tT(a);if(isE(s))return s;const t=tT(b);return isE(t)?t:s+t;}if('=<>'.includes(op[0])){if(isE(a))return a;if(isE(b))return b;const o=ord(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0;}const x=tN(a);if(isE(x))return x;const y=tN(b);if(isE(y))return y;if(op=='/')return y==0?D:fin(x/y);if(op!='^')return fin(op=='+'?x+y:op=='-'?x-y:x*y);if(!x&&!y)return U;if(!x&&y<0)return D;const p=x**y;return p!=p?U:fin(p);}
 const fmt=v=>isE(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v==null?'0':v+'';
 return L.map(x=>x.f+'\t'+fmt(get(x.c,x.r))+'\n').join('');
}
for(const id of readdirSync(I).sort()){const o=O+'/'+id;mkdirSync(o,{recursive:true});writeFileSync(o+'/values.txt',wb(readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
