const fs=require("fs");
const I=process.env.MAKEFUN_INPUT_DIR||"/input",O=process.env.MAKEFUN_OUTPUT_DIR||"/output";
function E(c){throw{e:c||"#VALUE!"}}
const J="#N/A",U="#NUM!",R="#REF!",D="#DIV/0!",M="#NAME?",W="#CIRC!";
const N=v=>v===+v,S=v=>!!v?.charAt,B=v=>typeof v=="boolean";
function tn(v){if(!S(v))return N(v)?v:+B(v);let s=v.trim();if(!/^[+-]?(\d*\.?\d+)(e[+-]?\d+)?%?$/i.test(s))E();return s.endsWith("%")?+s.slice(0,-1)/100:+s}
function ts(v){if(S(v))return v;if(v===null)return"";if(B(v))return v?"TRUE":"FALSE";return""+(+v.toPrecision(15))}
function tb(v){if(!S(v))return N(v)?v!==0:v===null?false:v;let s=v.toLowerCase();return s=="true"||s=="false"?s=="true":E()}
function rf(s){s=s.replace(/\$/g,"");return[(s.charCodeAt(0)%32)-1,+s.slice(1)]}
function lx(s){let t=[],m,r=/([\d.]+)|"((?:""|[^"])*)"|(\$?[A-Za-z]\$?\d+)(?::(\$?[A-Za-z]\$?\d+))?|([A-Za-z][A-Za-z0-9.]*)|(<>|<=|>=|[=<>&+*/^%(),-])/g;while((m=r.exec(s))){let x=m[0];if(m[1]||m[2]!=null)t.push([0,m[1]?+x:m[2].replace(/""/g,'"')]);else if(m[3]){let a=rf(m[3]);if(m[4]){let b=rf(m[4]);t.push([2,Math.min(a[0],b[0]),Math.max(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[1],b[1])])}else t.push([1,a[0],a[0],a[1],a[1]])}else if(m[5])t.push([9,m[5]]);else t.push([8,x])}return t}
const PR={"=":0,"<>":0,"<":0,">":0,"<=":0,">=":0,"&":1,"+":2,"-":2,"*":3,"/":3,"^":4,"u-":5};
function ps(f){let T=lx(f),V=[],K=[],w=1,G=[];
function rd(p){while(K.length){let o=K.pop();if(typeof o!="string"||!(o in PR)||PR[o]<p){K.push(o);break}if(o=="u-")V.push([3,V.pop()]);else{let r=V.pop(),l=V.pop();V.push([5,o,l,r])}}}
for(let i=0;i<T.length;i++){let t=T[i],k=t[0],x=t[1];
if(k<3){V.push(t);if(k>0)G.push(t);w=0}
else if(k==9){let u=x.toUpperCase();if(T[i+1]?.[1]=="("){K.push([u,V.length]);i++;w=1}else if(u=="TRUE"||u=="FALSE"){V.push([0,u=="TRUE"]);w=0}else{V.push([7,u]);w=0}}
else if(x=="("){K.push("(");w=1}
else if(x==")"){rd(0);let g=K.pop();if(typeof g=="object")V.push([6,g[0],V.splice(g[1])]);w=0}
else if(x==","){rd(0);w=1}
else if(x=="%"){V.push([4,V.pop()]);w=0}
else if(w&&(x=="-"||x=="+")){if(x=="-")K.push("u-")}
else{rd(PR[x]);K.push(x);w=1}}
rd(0);V[0].g=G;return V[0]}
function cp(a,b){if(a===null)a=N(b)?0:S(b)?"":false;if(b===null)b=N(a)?0:S(a)?"":false;let x=N(a)?0:S(a)?1:2,y=N(b)?0:S(b)?1:2;if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
let C={};
function id(c,r){return r*26+c-26}
function raw(i){let c=C[i];if(!c)return null;if("l"in c||"v"in c)return c.l??c.v;try{return c.v=ev(c)}catch(e){if(e?.e)return c.v=e;throw e}}
function val(i){let v=raw(i);if(v?.e)throw v;return v}
function rc(n){return n.slice(1)}
function ai(A,i){return Math.trunc(tn(ev(A[i])))}
function RR(n){if(n[0]<1||n[0]>2)E();return rc(n)}
function ev(n){let k=n[0];if(k==0)return n[1];if(k==1)return val(id(n[1],n[3]));if(k==2)E();if(k==3||k==4)return k==3?-tn(ev(n[1])):tn(ev(n[1]))/100;if(k==6)return cl(n[1],n[2]);if(k!=5)E(M);let o=n[1];if(o=="&")return ts(ev(n[2]))+ts(ev(n[3]));if(PR[o]==0){let d=cp(ev(n[2]),ev(n[3]));return o=="="?d==0:o=="<>"?d!=0:o=="<"?d<0:o==">"?d>0:o=="<="?d<=0:d>=0}let x=tn(ev(n[2])),y=tn(ev(n[3]));if(o=="/"&&!y||o=="^"&&x==0&&y<0)E(D);let z={"+":x+y,"-":x-y,"*":x*y,"/":x/y,"^":Math.pow(x,y)}[o];if(o=="^"&&x==0&&y==0||!isFinite(z))E(U);return z}
function lk(v,q,t,f){let l=-1,i=-1;for(let r=q[2];r<=q[3];r++)for(let c=q[0];c<=q[1];c++){if(f&&c>q[0])continue;i++;let x=raw(id(c,r));if(x==null||x.e||typeof x!=typeof v)continue;let d=cp(x,v);if(t){if(t*d>0)return l;l=i}else if(!d)return i}return l}
function wk(A,fn,ct){for(let a of A){if(a[0]<3&&a[0]){let q=rc(a);for(let r=q[2];r<=q[3];r++)for(let c=q[0];c<=q[1];c++)fn(raw(id(c,r)),1)}else{try{fn(ev(a),0)}catch(e){if(!ct)throw e}}}}
function AC(A,a,b){if(A.length<a||A.length>b)E()}
function cl(f,A){
if(f=="IF"){AC(A,2,3);return tb(ev(A[0]))?ev(A[1]):A[2]?ev(A[2]):false}
if(/^(SUM|AVERAGE|MIN|MAX|COUNT|CONCAT)$/.test(f)){if(!A.length)E();
if(f=="COUNT"){let n=0;wk(A,(v,r)=>{if(N(v))n++;else if(!r)try{if(B(v)||S(v))tn(v),n++}catch(_){}},1);return n}
if(f=="CONCAT"){let s="";wk(A,v=>{if(v?.e)throw v;s+=ts(v)});return s}
let s=0,c=0,mn=1/0,mx=-1/0;wk(A,(v,r)=>{if(v?.e)throw v;if(r&&!N(v))return;let x=r?v:tn(v);s+=x;c++;if(x<mn)mn=x;if(x>mx)mx=x});
if(f[0]=="S"||f[0]=="A"){if(!isFinite(s))E(U);if(f[0]=="S")return s;if(!c)E(D);return s/c}
return c?(f=="MIN"?mn:mx):0}
if(/^(LEFT|RIGHT|LEN)$/.test(f)){AC(A,1,f=="LEN"?1:2);let s=ts(ev(A[0]));if(f=="LEN")return s.length;let n=A[1]?ai(A,1):1;if(n<0)E();return f=="LEFT"?s.slice(0,n):n?s.slice(-n):""}
if(f=="DATE"){AC(A,3,3);let y=ai(A,0),m=ai(A,1),d=ai(A,2);if(y<1900||y>9999)E("#NUM!");let s=Date.UTC(y,m-1,d)/864e5+25569;if(!(s>=61&&s<=2958465))E(U);return s}
if(/^(YEAR|MONTH|DAY)$/.test(f)){AC(A,1,1);let n=ai(A,0);if(!(n>=61&&n<=2958465))E(U);let d=new Date((n-25569)*864e5);return d["getUTC"+(f=="YEAR"?"FullYear":f=="MONTH"?"Month":"Date")]()+(f=="MONTH"?1:0)}
if(f=="VLOOKUP"){AC(A,3,4);let v=ev(A[0]);if(v===null)E(J);let q=RR(A[1]),cn=ai(A,2),ap=A[3]?tb(ev(A[3])):true;if(cn<1)E();if(cn>q[1]-q[0]+1)E(R);let i=lk(v,q,ap?1:0,1);if(i<0)E(J);return val(id(q[0]+cn-1,q[2]+i))}
if(f=="INDEX"){AC(A,2,3);let q=RR(A[0]),w=q[1]-q[0]+1,h=q[3]-q[2]+1,n=ai(A,1),row=n,col=1;if(A.length==2){if(h==1&&w>1){col=n;row=1}}else col=ai(A,2);if(row<1||col<1)E();if(row>h||col>w)E(R);return val(id(q[0]+col-1,q[2]+row-1))}
if(f=="MATCH"){AC(A,2,3);let v=ev(A[0]);if(v===null)E(J);let q=RR(A[1]),ty=A[2]?Math.sign(ai(A,2)):1;if(q[3]>q[2]&&q[1]>q[0])E("#N/A");let i=lk(v,q,ty);if(i<0)E(J);return i+1}
E(M)}
function solve(t){C={};let F=[],out=[];
for(let ln of t.split("\n").filter(x=>x)){let q=ln.split("\t"),c=rf(q[0]),i=id(c[0],c[1]);
if(q[1][0]=="="){C[i]=ps(q[1].slice(1));F.push(i);out.push([q[0],i])}
else C[i]={l:q[1][0]=="'"?q[1].slice(1):{"TRUE":true,"FALSE":false}[q[1]]??(/^-?\d+(\.\d+)?$/.test(q[1])?+q[1]:q[1])}}
function sc(v){let o=[];for(let g of C[v].g){let q=rc(g);for(let r=q[2];r<=q[3];r++)for(let c=q[0];c<=q[1];c++){let j=id(c,r);C[j]?.g&&o.push(j)}}return o}
for(let s of F){let Y={},t=2,st=sc(s);Y[s]=1;while(st.length){let v=st.pop();if(v==s){C[s].v={e:W};break}if(!Y[v]){Y[v]=t++;st.push(...sc(v))}}}
return out.map(e=>{let v=raw(e[1]);return e[0]+"\t"+(v===null?"0":v?.e?v.e:N(v)?v:S(v)?JSON.stringify(v):v?"TRUE":"FALSE")}).join("\n")+"\n"}
for(let d of fs.readdirSync(I)){let w=I+"/"+d+"/workbook.txt",o=O+"/"+d;try{fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+"/values.txt",solve(fs.readFileSync(w,"utf8")))}catch(e){}}
