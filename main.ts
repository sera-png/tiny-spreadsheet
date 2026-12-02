import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const V={e:'#VALUE!'},W={e:'#DIV/0!'},X={e:'#NUM!'},Y={e:'#N/A'},Z={e:'#REF!'},BL=null,isE=v=>v&&typeof v=='object';
function n(v){if(typeof v=='string'){let s=v.trim();return/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?%?$/.test(s)?s.endsWith('%')?+s.slice(0,-1)/100:+s:V}return typeof v=='number'?v:typeof v=='boolean'?+v:v==BL?0:v}
function tx(v){if(typeof v=='string')return v;return v==BL?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):isE(v)?v:''+(+v.toPrecision(15))}
function bl(v){if(isE(v))return v;if(typeof v!='string')return typeof v=='boolean'?v:v==BL?false:v!=0;let s=v.toLowerCase();return s=='true'?true:s=='false'?false:V}
function it(v){let x=n(v);return isE(x)?x:Math.trunc(x)}
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
function cm(a,b){a=a==BL?(typeof b=='number'?0:typeof b=='string'?'':false):a;b=b==BL?(typeof a=='number'?0:typeof a=='string'?'':false):b;let x=R(a),y=R(b);if(x!=y)return x-y;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return x<2?a<b?-1:a>b?1:0:(a?1:0)-(b?1:0)}
function ar(o,a,b){a=n(a);if(isE(a))return a;b=n(b);if(isE(b))return b;let r={'+':a+b,'-':a-b,'*':a*b,'/':a/b,'^':Math.pow(a,b)}[o];if(o=='^'){if(!a&&b<0)return W;if(!a&&!b||r!=r)return X}else if(o=='/'&&!b)return W;if(!isFinite(r))return X;return r}
function lx(s){let o=[];s.replace(/"(?:""|[^"])*"|\$?[A-Z]\$?\d+|[A-Za-z]\w*|\d+\.?\d*|<=|>=|<>|./g,m=>{let c=m[0];if(c=='"')o.push({k:'s',v:m.slice(1,-1).replace(/""/g,'"')});else if(/^\$?[A-Z]\$?\d+$/.test(m)){let r=m.replace(/\$/g,'');o.push({k:'r',v:r})}else if(c>='0'&&c<='9')o.push({k:'n',v:+m});else if(c==' ');else o.push({k:/[A-Za-z]/.test(c)?'w':'o',v:m});return''});return o}
let T=[],P=0,RS=new Set();
const pk=()=>T[P],nx=()=>T[P++];
const BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function ex(mn){let a=at();for(;;){let k=pk(),p=k?.k=='o'?BP[k.v]|0:0;if(p<mn)break;let o=nx().v;a={t:'b',o,a,b:ex(p+1)}}return a}
function at(){let s=0;while(pk()?.k=='o'&&/[-+]/.test(pk().v))s+=nx().v=='-'?1:0;let a=pr();if(s%2)a={t:'u',o:'-',x:a};while(pk()?.k=='o'&&pk().v=='%'){nx();a={t:'u',o:'%',x:a}}return a}
function pr(){let k=nx();if(!k)return{t:'e',v:V};if(k.k=='n'||k.k=='s')return{t:'v',v:k.v};if(k.k=='o'&&k.v=='('){let e=ex(1);return nx(),e}if(k.k=='r'){RS.add(k.v);if(pk()?.k=='o'&&pk().v==':'){nx();let q=nx();for(let[c,r]of CL({t:'g',a:k,b:q}))RS.add(c+r);return{t:'g',a:k,b:q}}return{t:'r',v:k.v}}if(k.k=='w'){let w=k.v.toUpperCase();if(w=='TRUE'||w=='FALSE')return{t:'v',v:w=='TRUE'};if(pk()?.k=='o'&&pk().v=='('){nx();let a=[];while(pk()&&!(pk().k=='o'&&pk().v==')')){a.push(ex(1));if(pk()?.k=='o'&&pk().v==',')nx();else break}if(pk())nx();return{t:'c',f:w,a}}return{t:'e',v:{e:'#NAME?'}} }return{t:'e',v:V}}
let C,CY,mm;const SC=String.fromCharCode;
function cl(c,r){let k=c+r,e=C.get(k);if(e===undefined)return BL;if(typeof e!='object')return e;if(CY.includes(k))return{e:'#CIRC!'};if(mm.has(k))return mm.get(k);return mm.set(k,ev(e)).get(k)}
function ev(x){switch(x.t){case'v':case'e':return x.v;case'r':return cl(x.v[0],+x.v.slice(1));case'g':return V;case'u':{if(x.o=='+')return ev(x.x);let v=n(ev(x.x));return isE(v)?v:x.o=='%'?v/100:-v}case'b':{let a=ev(x.a),b=isE(a)?a:ev(x.b);if(isE(a))return a;if(isE(b))return b;if(x.o=='&')return tx(a)+tx(b);if(/[<=>]/.test(x.o[0])){let r=cm(a,b);return{'=':r==0,'<>':r!=0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[x.o]}return ar(x.o,a,b)}case'c':return fn(x)}}
function G(g){if(g.t!='r'&&g.t!='g')return null;let A=(g.t=='r'?g:g.a).v,B=(g.t=='r'?g:g.b).v,a=A.charCodeAt(0),b=B.charCodeAt(0),c=+A.slice(1),d=+B.slice(1);return[a<b?a:b,c<d?c:d,a>b?a:b,c>d?c:d]}
function CL(g){let[c1,r1,c2,r2]=G(g),o=[];for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)o.push([SC(c),r]);return o}
function ra(a){return a.t=='r'||a.t=='g'?CL(a).map(([c,r])=>cl(c,r)):ev(a)}
function lk(v,L,t){let b=-1;for(let k=0;k<L.length;k++){let c=L[k];if(c==BL||isE(c)||typeof c!=typeof v)continue;let r=cm(c,v);if(!t){if(!r)return k}else if(r*t>0)break;else b=k}return b}
function fn(x){let f=x.f,a=x.a;switch(f){
case'SUM':case'AVERAGE':case'MIN':case'MAX':case'COUNT':{if(!a.length)return V;let s=0,c=0,lo=1/0,hi=-1/0,ct=f=='COUNT',ac=v=>{s+=v;c++;if(v<lo)lo=v;if(v>hi)hi=v};for(let x of a){let r=ra(x);if(Array.isArray(r))for(let v of r){if(isE(v)){if(ct)continue;return v}if(typeof v=='number')ac(v)}else{let v=r;if(ct){if(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&!isE(n(v)))c++;continue}if(isE(v))return v;let y=n(v);if(isE(y))return y;ac(y)}}if(f=='SUM')return isFinite(s)?s:X;if(f=='AVERAGE'){if(!c)return W;let z=s/c;return isFinite(z)?z:X}if(f=='MIN')return c?lo:0;if(f=='MAX')return c?hi:0;return c}
case'CONCAT':{if(!a.length)return V;let o='';for(let x of a){let r=ra(x),L=Array.isArray(r)?r:[r];for(let v of L){let y=tx(v);if(isE(y))return y;o+=y}}return o}
case'IF':{if(a.length<2||a.length>3)return V;let c=bl(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false}
case'VLOOKUP':{if(a.length<3||a.length>4)return V;let v=ev(a[0]);if(isE(v))return v;if(v==BL)return Y;let g=G(a[1]);if(!g)return V;let col=it(ev(a[2]));if(isE(col))return col;let ap=a.length==4?bl(ev(a[3])):true;if(isE(ap))return ap;let[c1,r1,,r2]=g;if(col<1||col>g[2]-g[0]+1)return col<1?V:Z;let L=[];for(let r=r1;r<=r2;r++)L.push(cl(SC(c1),r));let p=lk(v,L,ap?1:0);return p<0?Y:cl(SC(c1+col-1),r1+p)}
case'INDEX':{if(a.length<2||a.length>3)return V;let g=G(a[0]);if(!g)return V;let[c1,r1,c2,r2]=g,row,col;if(a.length==2){let q=it(ev(a[1]));if(isE(q))return q;let w=r1==r2&&c2>c1;row=w?1:q;col=w?q:1}else{row=it(ev(a[1]));if(isE(row))return row;col=it(ev(a[2]));if(isE(col))return col}if(row<1||col<1||row>r2-r1+1||col>c2-c1+1)return row<1||col<1?V:Z;return cl(SC(c1+col-1),r1+row-1)}
case'MATCH':{if(a.length<2||a.length>3)return V;let v=ev(a[0]);if(isE(v))return v;if(v==BL)return Y;let g=G(a[1]);if(!g)return V;let z=a.length==3?it(ev(a[2])):1,ty=z?z>0?1:-1:0;if(isE(z))return z;if(g[3]>g[1]&&g[2]>g[0])return Y;let p=lk(v,ra(a[1]),ty);return p<0?Y:p+1}
case'LEFT':case'RIGHT':{if(a.length<1||a.length>2)return V;let s=tx(ev(a[0]));if(isE(s))return s;let q=a.length==2?it(ev(a[1])):1;if(isE(q))return q;if(q<0)return V;return f=='LEFT'?s.slice(0,q):q?s.slice(-q):''}
case'LEN':{if(a.length!=1)return V;let s=tx(ev(a[0]));return isE(s)?s:s.length}
case'DATE':{if(a.length!=3)return V;let J=a.map(z=>it(ev(z)));for(let v of J)if(isE(v))return v;let[y,m,d]=J;if(y<1900||y>9999)return X;let u=Date.UTC(y,m-1,d),s=(u+2203891200000)/864e5+61;return s<61||s>2958465?X:s}
case'YEAR':case'MONTH':case'DAY':{if(a.length!=1)return V;let s=n(ev(a[0]));if(isE(s))return s;if((s=Math.floor(s))<61||s>2958465)return X;let d=new Date((s-61)*864e5-2203891200000);return f=='YEAR'?d.getUTCFullYear():f=='MONTH'?d.getUTCMonth()+1:d.getUTCDate()}
default:return{e:'#NAME?'}}}
function cv(co){if(co[0]=="'")return co.slice(1);return co=='TRUE'?true:co=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(co)?+co:co}
for(let id of readdirSync(I)){C=new Map();let RF=new Map(),od=[];for(let ln of readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){if(!ln)continue;let[q,co]=ln.split('\t');if(co[0]=='='){T=lx(co.slice(1));P=0;RS=new Set();C.set(q,ex(1));RF.set(q,RS);od.push(q)}else C.set(q,cv(co))}
CY=[];for(let f of RF.keys()){let s=new Set([f]),q=[...RF.get(f)];while(q.length){let u=q.pop();if(u==f){CY.push(f);break}if(RF.has(u)&&!s.has(u)){s.add(u);q.push(...RF.get(u))}}}
mm=new Map();let o='';for(let r of od){let v=cl(r[0],+r.slice(1));o+=r+'\t'+(isE(v)?v.e:v==BL?0:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='number'?v:JSON.stringify(v))+'\n'}mkdirSync(O+'/'+id,{recursive:true});writeFileSync(O+'/'+id+'/values.txt',o)}
