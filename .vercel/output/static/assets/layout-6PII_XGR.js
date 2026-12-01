const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/Render-DQXAYUBI-Bpy7RtFy.js","assets/react-DK-MTtD8.js","assets/jsx-runtime-BucyYGg8.js","assets/chunk-Y2EFNT5P-DcqvSapG.js","assets/dist-CzpS1-Nc.js","assets/chunk-2CNEFIQP-udDidin0.js","assets/chunk-H635BA2V-BT-Fch7r.js","assets/Editor-44C53YAG-B6xXZB7d.js","assets/chunk-K2LNXU54-Dx4Q5Bgp.js","assets/dist-B4iLNW7I.js","assets/dist-Ds0hn33u.js","assets/vanilla-DZJGj1NY.js","assets/chunk-67Y7M4OJ-CqSO4G2V.js","assets/chunk-4P4VZS4P-DckN19Tf.js","assets/chunk-NJTGWYYH-DgPCgyQS.js","assets/chunk-GNR2HNTB-CHKJci6-.js","assets/preload-helper-Czpn1I53.js","assets/index.module-DfegZeVk.js","assets/dist-CJ-LkLvT.js","assets/with-selector-DErhjSe3.js"])))=>i.map(i=>d[i]);
import{a as e,i as t,n,t as r}from"./react-DK-MTtD8.js";import{l as i}from"./dist-B4iLNW7I.js";import{n as a,t as o}from"./createServerFn-St2Lgl1f.js";import{i as s}from"./matchContext-FMNsh70R.js";import{t as c}from"./jsx-runtime-BucyYGg8.js";import{t as l}from"./preload-helper-Czpn1I53.js";import{a as u}from"./site-CVjPHL7n.js";import{t as d}from"./middleware-r6oMfUZq.js";import{i as f,o as p}from"./public-nNlPq_UN.js";import{a as m,h,m as g,p as _}from"./index-BvxEJiA8.js";import{a as v,i as y,n as b,o as x,r as S,t as C}from"./chunk-Y2EFNT5P-DcqvSapG.js";import{t as w}from"./chunk-H635BA2V-BT-Fch7r.js";import{At as T,B as E,Bt as D,Ct as O,Dt as k,Et as A,Ft as ee,G as te,Gt as ne,H as re,Ht as ie,I as ae,It as oe,J as se,Kt as ce,L as j,Lt as M,M as le,Mt as ue,N as de,Nt as fe,Ot as pe,P as me,Pt as he,Q as ge,R as _e,Rt as ve,St as ye,Tt as be,U as xe,Ut as Se,Vt as Ce,W as we,Wt as Te,Y as Ee,Z as De,_ as Oe,_t as N,b as ke,bt as P,c as Ae,ct as je,d as Me,dt as Ne,f as Pe,ft as Fe,g as Ie,gt as F,h as Le,ht as Re,it as ze,j as Be,jt as Ve,k as He,kt as Ue,l as We,lt as Ge,mt as Ke,n as qe,nt as Je,ot as Ye,pt as Xe,q as Ze,rt as Qe,st as $e,tt as et,u as tt,ut as nt,v as rt,wt as it,x as at,xt as ot,y as st,yt as ct,z as lt,zt as ut}from"./chunk-K2LNXU54-Dx4Q5Bgp.js";import{t as dt}from"./vanilla-DZJGj1NY.js";import"./chunk-67Y7M4OJ-CqSO4G2V.js";import"./chunk-4P4VZS4P-DckN19Tf.js";import"./chunk-NJTGWYYH-DgPCgyQS.js";import{t as ft}from"./chunk-GNR2HNTB-CHKJci6-.js";import{i as pt,r as mt,t as ht}from"./index.module-DfegZeVk.js";var I=e(r(),1);function gt(e,t){if(e===void 0)return{shouldBlockFn:()=>!0,withResolver:!1};if(`shouldBlockFn`in e)return e;if(typeof e==`function`){let n=!!(t??!0);return{shouldBlockFn:async()=>n?await e():!1,enableBeforeUnload:n,withResolver:!1}}let n=!!(e.condition??!0),r=e.blockerFn;return{shouldBlockFn:async()=>n&&r!==void 0?await r():n,enableBeforeUnload:n,withResolver:r===void 0}}function _t(e,t){let{shouldBlockFn:n,enableBeforeUnload:r=!0,disabled:i=!1,withResolver:a=!1}=gt(e,t),o=s(),{history:c}=o,[l,u]=I.useState({status:`idle`,current:void 0,next:void 0,action:void 0,proceed:void 0,reset:void 0});return I.useEffect(()=>i?void 0:c.block({blockerFn:async e=>{function t(e){let t=o.parseLocation(e),[,n,r]=o.getMatchedRoutes(t.pathname);return r===void 0?{routeId:`__notFound__`,fullPath:t.pathname,pathname:t.pathname,params:n,search:o.options.parseSearch(e.search)}:{routeId:r.id,fullPath:r.fullPath,pathname:t.pathname,params:n,search:o.options.parseSearch(e.search)}}let r=t(e.currentLocation),i=t(e.nextLocation);if(r.routeId===`__notFound__`&&i.routeId!==`__notFound__`)return!1;let s=await n({action:e.action,current:r,next:i});if(!a)return s;if(!s)return!1;let c=await new Promise(t=>{u({status:`blocked`,current:r,next:i,action:e.action,proceed:()=>t(!1),reset:()=>t(!0)})});return u({status:`idle`,current:void 0,next:void 0,action:void 0,proceed:void 0,reset:void 0}),c},enableBeforeUnload:r}),[n,r,i,a,c,o]),l}var L=c(),vt=e=>Symbol.iterator in e,yt=e=>`entries`in e,bt=(e,t)=>{let n=e instanceof Map?e:new Map(e.entries()),r=t instanceof Map?t:new Map(t.entries());if(n.size!==r.size)return!1;for(let[e,t]of n)if(!r.has(e)||!Object.is(t,r.get(e)))return!1;return!0},xt=(e,t)=>{let n=e[Symbol.iterator](),r=t[Symbol.iterator](),i=n.next(),a=r.next();for(;!i.done&&!a.done;){if(!Object.is(i.value,a.value))return!1;i=n.next(),a=r.next()}return!!i.done&&!!a.done};function St(e,t){return Object.is(e,t)?!0:typeof e!=`object`||!e||typeof t!=`object`||!t||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t)?!1:vt(e)&&vt(t)?yt(e)&&yt(t)?bt(e,t):xt(e,t):bt({entries:()=>Object.entries(e)},{entries:()=>Object.entries(t)})}function Ct(e){let t=I.useRef(void 0);return n=>{let r=e(n);return St(t.current,r)?t.current:t.current=r}}x(),x(),x(),x(),x(),x();var wt=(e,t=e)=>({slot:({value:n,propName:r,field:i,isReadOnly:a})=>{let o=a?t:e;return e=>o(y(v({allow:i?.type===`slot`?i.allow:[],disallow:i?.type===`slot`?i.disallow:[]},e),{zone:r,content:n}))}});x(),x(),x();function Tt(e,t,n){let r={};return Object.keys(e).forEach(i=>{let a=i;r[a]=r=>{var i=r,{parentId:o}=i,s=S(i,[`parentId`]);let c=s.propPath.replace(/\[\d+\]/g,`[*]`),l=t?.[s.propPath]||t?.[c]||n||!1,u=e[a];return u?.(y(v({},s),{field:s.field,isReadOnly:l,componentId:o}))}}),r}function Et(e,t,n,r,i){let a=(0,I.useMemo)(()=>Tt(n,r,i),[n,r,i]),o=(0,I.useMemo)(()=>ut(t,a,e).props,[e,t,a]);return(0,I.useMemo)(()=>v(v({},t.props),o),[t.props,o])}function Dt(e,t,n,r=n,i,a){return Et(e,t,wt(n,r),i,a)}x(),x();var Ot=C(`RichTextEditor`,w);function kt({content:e}){return(0,L.jsx)(`div`,{className:Ot(),children:(0,L.jsx)(`div`,{className:`rich-text`,dangerouslySetInnerHTML:{__html:e}})})}x();var At=(e,t,n)=>{if(!e)return null;if(t.length===0)return n(e);let[r,...i]=t;return Array.isArray(e)?e.map(e=>At(e,t,n)):y(v({},e),{[r]:At(e[r],i,n)})},jt=(0,I.lazy)(()=>l(()=>import(`./Render-DQXAYUBI-Bpy7RtFy.js`).then(e=>({default:e.RichTextRender})),__vite__mapDeps([0,1,2,3,4,5,6])));function Mt(e,t){let n=(e,t=[])=>{if(!e)return[];let r=[];for(let[i,a]of Object.entries(e)){let e=[...t,i];a.type===`richtext`&&r.push({path:e,field:a}),a.type===`array`&&`arrayFields`in a&&r.push(...n(a.arrayFields,e)),a.type===`object`&&`objectFields`in a&&r.push(...n(a.objectFields,e))}return r},r=(0,I.useMemo)(()=>n(e),[e]);return(0,I.useMemo)(()=>{if(!r?.length)return{};let e=v({},t);for(let{path:t,field:n}of r)e=At(e,t,e=>(0,L.jsx)(I.Suspense,{fallback:(0,L.jsx)(kt,{content:e}),children:(0,L.jsx)(jt,{content:e,field:n})},t.join(`.`)));return e},[r,t,e])}x();var Nt=e=>(0,L.jsx)(Ft,v({},e)),Pt=({config:e,item:t,metadata:n})=>{let r=e.components[t.type],i=Dt(e,t,t=>(0,L.jsx)(Nt,y(v({},t),{config:e,metadata:n}))),a=Mt(r.fields,i);return(0,L.jsx)(r.render,y(v(v({},i),a),{puck:y(v({},i.puck),{metadata:n||{}})}))},Ft=(0,I.forwardRef)(function({className:e,style:t,content:n,config:r,metadata:i,as:a},o){return(0,L.jsx)(a??`div`,{className:e,style:t,ref:o,children:n.map(e=>r.components[e.type]?(0,L.jsx)(Pt,{config:r,item:e,metadata:i},e.props.id):null)})}),It=Symbol.for(`preact-signals`);function Lt(){if(Bt>1)Bt--;else{var e,t=!1;for((function(){var e=Wt;for(Wt=void 0;e!==void 0;){var t=e.S;if(t.v===e.v)for(var n=t.t;n!==void 0;n=n.x)n.i===e.i&&(n.i=t.i);e=e.o}})();zt!==void 0;){var n=zt;for(zt=void 0,Vt++;n!==void 0;){var r=n.u;if(n.u=void 0,n.f&=-3,!(8&n.f)&&Yt(n))try{n.c()}catch(n){t||=(e=n,!0)}n=r}}if(Vt=0,Bt--,t)throw e}}function R(e){if(Bt>0)return e();Ut=++Ht,Bt++;try{return e()}finally{Lt()}}var Rt,z=void 0;function B(e){var t=z,n=Rt;z=void 0,Rt=void 0;try{return e()}finally{z=t,Rt=n}}var zt=void 0,Bt=0,Vt=0,Ht=0,Ut=0,Wt=void 0,Gt=0;function Kt(e){if(z!==void 0){var t=e.n;if(t===void 0||t.t!==z)return t={i:0,S:e,p:z.s,n:void 0,t:z,e:void 0,x:void 0,r:t},z.s!==void 0&&(z.s.n=t),z.s=t,e.n=t,32&z.f&&e.S(t),t;if(t.i===-1)return t.i=0,t.n!==void 0&&(t.n.p=t.p,t.p!==void 0&&(t.p.n=t.n),t.p=z.s,t.n=void 0,z.s.n=t,z.s=t),t}}function qt(e,t){this.v=e,this.i=0,this.n=void 0,this.t=void 0,this.l=0,this.W=t?.watched,this.Z=t?.unwatched,this.name=t?.name}qt.prototype.brand=It,qt.prototype.h=function(){return!0},qt.prototype.S=function(e){var t=this,n=this.t;n!==e&&e.e===void 0&&(e.x=n,this.t=e,n===void 0?B(function(){var e;(e=t.W)==null||e.call(t)}):n.e=e)},qt.prototype.U=function(e){var t=this;if(this.t!==void 0){var n=e.e,r=e.x;n!==void 0&&(n.x=r,e.e=void 0),r!==void 0&&(r.e=n,e.x=void 0),e===this.t&&(this.t=r,r===void 0&&B(function(){var e;(e=t.Z)==null||e.call(t)}))}},qt.prototype.subscribe=function(e){var t=this;return an(function(){var n=t.value;B(function(){return e(n)})},{name:`sub`})},qt.prototype.valueOf=function(){return this.value},qt.prototype.toString=function(){return this.value+``},qt.prototype.toJSON=function(){return this.value},qt.prototype.peek=function(){var e=this;return B(function(){return e.value})},Object.defineProperty(qt.prototype,"value",{get:function(){var e=Kt(this);return e!==void 0&&(e.i=this.i),this.v},set:function(e){if(e!==this.v){if(Vt>100)throw Error(`Cycle detected`);(function(e){Bt!==0&&Vt===0&&e.l!==Ut&&(e.l=Ut,Wt={S:e,v:e.v,i:e.i,o:Wt})})(this),this.v=e,this.i++,Gt++,Bt++;try{for(var t=this.t;t!==void 0;t=t.x)t.t.N()}finally{Lt()}}}});function Jt(e,t){return new qt(e,t)}function Yt(e){for(var t=e.s;t!==void 0;t=t.n)if(t.S.i!==t.i||!t.S.h()||t.S.i!==t.i)return!0;return!1}function Xt(e){for(var t=e.s;t!==void 0;t=t.n){var n=t.S.n;if(n!==void 0&&(t.r=n),t.S.n=t,t.i=-1,t.n===void 0){e.s=t;break}}}function Zt(e){for(var t=e.s,n=void 0;t!==void 0;){var r=t.p;t.i===-1?(t.S.U(t),r!==void 0&&(r.n=t.n),t.n!==void 0&&(t.n.p=r)):n=t,t.S.n=t.r,t.r!==void 0&&(t.r=void 0),t=r}e.s=n}function Qt(e,t){qt.call(this,void 0,t),this.x=e,this.s=void 0,this.g=Gt-1,this.f=4}Qt.prototype=new qt,Qt.prototype.h=function(){if(this.f&=-3,1&this.f)return!1;if((36&this.f)==32||(this.f&=-5,this.g===Gt))return!0;if(this.g=Gt,this.f|=1,this.i>0&&!Yt(this))return this.f&=-2,!0;var e=z;try{Xt(this),z=this;var t=this.x();(16&this.f||this.v!==t||this.i===0)&&(this.v=t,this.f&=-17,this.i++)}catch(e){this.v=e,this.f|=16,this.i++}return z=e,Zt(this),this.f&=-2,!0},Qt.prototype.S=function(e){if(this.t===void 0){this.f|=36;for(var t=this.s;t!==void 0;t=t.n)t.S.S(t)}qt.prototype.S.call(this,e)},Qt.prototype.U=function(e){if(this.t!==void 0&&(qt.prototype.U.call(this,e),this.t===void 0)){this.f&=-33;for(var t=this.s;t!==void 0;t=t.n)t.S.U(t)}},Qt.prototype.N=function(){if(!(2&this.f)){this.f|=6;for(var e=this.t;e!==void 0;e=e.x)e.t.N()}},Object.defineProperty(Qt.prototype,"value",{get:function(){if(1&this.f)throw Error(`Cycle detected`);var e=Kt(this);if(this.h(),e!==void 0&&(e.i=this.i),16&this.f)throw this.v;return this.v}});function $t(e,t){return new Qt(e,t)}function en(e){var t=e.m;if(e.m=void 0,typeof t==`function`){Bt++;var n=z;z=void 0;try{t()}catch(t){throw e.f&=-2,e.f|=8,tn(e),t}finally{z=n,Lt()}}}function tn(e){for(var t=e.s;t!==void 0;t=t.n)t.S.U(t);e.x=void 0,e.s=void 0,en(e)}function nn(e){if(z!==this)throw Error(`Out-of-order effect`);Zt(this),z=e,this.f&=-2,8&this.f&&tn(this),Lt()}function rn(e,t){this.x=e,this.m=void 0,this.s=void 0,this.u=void 0,this.f=32,this.name=t?.name,Rt&&Rt.push(this)}rn.prototype.c=function(){var e=this.S();try{if(8&this.f||this.x===void 0)return;var t=this.x();typeof t==`function`&&(this.m=t)}finally{e()}},rn.prototype.S=function(){if(1&this.f)throw Error(`Cycle detected`);this.f|=1,this.f&=-9,en(this),Xt(this),Bt++;var e=z;return z=this,nn.bind(this,e)},rn.prototype.N=function(){2&this.f||(this.f|=2,this.u=zt,zt=this)},rn.prototype.d=function(){this.f|=8,1&this.f||tn(this)},rn.prototype.dispose=function(){this.d()};function an(e,t){var n=new rn(e,t);try{n.c()}catch(e){throw n.d(),e}var r=n.d.bind(n);return r[Symbol.dispose]=r,r}var on=Object.create,sn=Object.defineProperty,cn=Object.defineProperties,ln=Object.getOwnPropertyDescriptor,un=Object.getOwnPropertyDescriptors,dn=Object.getOwnPropertySymbols,fn=Object.prototype.hasOwnProperty,pn=Object.prototype.propertyIsEnumerable,mn=(e,t)=>(t=Symbol[e])?t:Symbol.for(`Symbol.`+e),hn=e=>{throw TypeError(e)},gn=(e,t,n)=>t in e?sn(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,_n=(e,t)=>{for(var n in t||={})fn.call(t,n)&&gn(e,n,t[n]);if(dn)for(var n of dn(t))pn.call(t,n)&&gn(e,n,t[n]);return e},vn=(e,t)=>cn(e,un(t)),yn=(e,t)=>sn(e,`name`,{value:t,configurable:!0}),bn=e=>[,,,on(e?.[mn(`metadata`)]??null)],xn=[`class`,`method`,`getter`,`setter`,`accessor`,`field`,`value`,`get`,`set`],Sn=e=>e!==void 0&&typeof e!=`function`?hn(`Function expected`):e,Cn=(e,t,n,r,i)=>({kind:xn[e],name:t,metadata:r,addInitializer:e=>n._?hn(`Already initialized`):i.push(Sn(e||null))}),wn=(e,t)=>gn(t,mn(`metadata`),e[3]),Tn=(e,t,n,r)=>{for(var i=0,a=e[t>>1],o=a&&a.length;i<o;i++)t&1?a[i].call(n):r=a[i].call(n,r);return r},En=(e,t,n,r,i,a)=>{var o,s,c,l,u,d=t&7,f=!!(t&8),p=!!(t&16),m=d>3?e.length+1:d?f?1:2:0,h=xn[d+5],g=d>3&&(e[m-1]=[]),_=e[m]||(e[m]=[]),v=d&&(!p&&!f&&(i=i.prototype),d<5&&(d>3||!p)&&ln(d<4?i:{get[n](){return kn(this,a)},set[n](e){return jn(this,a,e)}},n));d?p&&d<4&&yn(a,(d>2?`set `:d>1?`get `:``)+n):yn(i,n);for(var y=r.length-1;y>=0;y--)l=Cn(d,n,c={},e[3],_),d&&(l.static=f,l.private=p,u=l.access={has:p?e=>On(i,e):e=>n in e},d^3&&(u.get=p?e=>(d^1?kn:Mn)(e,i,d^4?a:v.get):e=>e[n]),d>2&&(u.set=p?(e,t)=>jn(e,i,t,d^4?a:v.set):(e,t)=>e[n]=t)),s=(0,r[y])(d?d<4?p?a:v[h]:d>4?void 0:{get:v.get,set:v.set}:i,l),c._=1,d^4||s===void 0?Sn(s)&&(d>4?g.unshift(s):d?p?a=s:v[h]=s:i=s):typeof s!=`object`||!s?hn(`Object expected`):(Sn(o=s.get)&&(v.get=o),Sn(o=s.set)&&(v.set=o),Sn(o=s.init)&&g.unshift(o));return d||wn(e,i),v&&sn(i,n,v),p?d^4?a:v:i},Dn=(e,t,n)=>t.has(e)||hn(`Cannot `+n),On=(e,t)=>Object(t)===t?e.has(t):hn(`Cannot use the "in" operator on this value`),kn=(e,t,n)=>(Dn(e,t,`read from private field`),n?n.call(e):t.get(e)),An=(e,t,n)=>t.has(e)?hn(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),jn=(e,t,n,r)=>(Dn(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),Mn=(e,t,n)=>(Dn(e,t,`access private method`),n);function Nn(e,t){if(t){let n;return $t(()=>{let r=e();return r&&n&&t(n,r)?n:(n=r,r)})}return $t(e)}function Pn(e,t){if(Object.is(e,t))return!0;if(e===null||t===null)return!1;if(typeof e==`function`&&typeof t==`function`)return e===t;if(e instanceof Set&&t instanceof Set){if(e.size!==t.size)return!1;for(let n of e)if(!t.has(n))return!1;return!0}if(Array.isArray(e))return!Array.isArray(t)||e.length!==t.length?!1:!e.some((e,n)=>!Pn(e,t[n]));if(typeof e==`object`&&typeof t==`object`){let n=Object.keys(e),r=Object.keys(t);return n.length===r.length&&!n.some(n=>!Pn(e[n],t[n]))}return!1}function V({get:e},t){return{init(e){return Jt(e)},get(){return e.call(this).value},set(t){let n=e.call(this);n.peek()!==t&&(n.value=t)}}}function H(e,t){let n=new WeakMap;return function(){let t=n.get(this);return t||(t=Nn(e.bind(this)),n.set(this,t)),t.value}}function Fn(e=!0){return function(t,n){n.addInitializer(function(){let t=n.kind===`field`||n.static?this:Object.getPrototypeOf(this),r=Object.getOwnPropertyDescriptor(t,n.name);r&&Object.defineProperty(t,n.name,vn(_n({},r),{enumerable:e}))})}}function In(...e){let t=e.map(e=>an(e));return()=>t.forEach(e=>e())}var Ln,Rn,zn,Bn,Vn,Hn=[V],Un,Wn,Gn,Kn,qn,Jn,Yn,Xn,Zn,Qn,$n,er,tr,nr;Vn=[V],Bn=[V],zn=[Fn()],Rn=[Fn()],Ln=[Fn()];var rr=class{constructor(e,t=Object.is){this.defaultValue=e,this.equals=t,Tn(Un,5,this),An(this,Jn),An(this,Wn,Tn(Un,8,this)),Tn(Un,11,this),An(this,Yn,Tn(Un,12,this)),Tn(Un,15,this),An(this,$n,Tn(Un,16,this)),Tn(Un,19,this),this.reset=this.reset.bind(this),this.reset()}get current(){return kn(this,Jn,tr)}get initial(){return kn(this,Jn,Kn)}get previous(){return kn(this,Jn,Zn)}set current(e){let t=B(()=>kn(this,Jn,tr));e&&t&&this.equals(t,e)||R(()=>{kn(this,Jn,Kn)||jn(this,Jn,e,qn),jn(this,Jn,t,Qn),jn(this,Jn,e,nr)})}reset(e=this.defaultValue){R(()=>{jn(this,Jn,void 0,Qn),jn(this,Jn,e,qn),jn(this,Jn,e,nr)})}};Un=bn(null),Wn=new WeakMap,Jn=new WeakSet,Yn=new WeakMap,$n=new WeakMap,Gn=En(Un,20,`#initial`,Hn,Jn,Wn),Kn=Gn.get,qn=Gn.set,Xn=En(Un,20,`#previous`,Vn,Jn,Yn),Zn=Xn.get,Qn=Xn.set,er=En(Un,20,`#current`,Bn,Jn,$n),tr=er.get,nr=er.set,En(Un,2,`current`,zn,rr),En(Un,2,`initial`,Rn,rr),En(Un,2,`previous`,Ln,rr),wn(Un,rr);function ir(e){return B(()=>{let t={};for(let n in e)t[n]=e[n];return t})}var ar,or=class{constructor(){An(this,ar,new WeakMap)}get(e,t){return e?kn(this,ar).get(e)?.get(t):void 0}set(e,t,n){if(e)return kn(this,ar).has(e)||kn(this,ar).set(e,new Map),kn(this,ar).get(e)?.set(t,n)}clear(e){return e?kn(this,ar).get(e)?.clear():void 0}};ar=new WeakMap;var sr=Object.create,cr=Object.defineProperty,lr=Object.getOwnPropertyDescriptor,ur=Object.getOwnPropertySymbols,dr=Object.prototype.hasOwnProperty,fr=Object.prototype.propertyIsEnumerable,pr=(e,t)=>(t=Symbol[e])?t:Symbol.for(`Symbol.`+e),mr=e=>{throw TypeError(e)},hr=Math.pow,gr=(e,t,n)=>t in e?cr(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,_r=(e,t)=>{for(var n in t||={})dr.call(t,n)&&gr(e,n,t[n]);if(ur)for(var n of ur(t))fr.call(t,n)&&gr(e,n,t[n]);return e},vr=(e,t)=>cr(e,`name`,{value:t,configurable:!0}),yr=e=>[,,,sr(e?.[pr(`metadata`)]??null)],br=[`class`,`method`,`getter`,`setter`,`accessor`,`field`,`value`,`get`,`set`],xr=e=>e!==void 0&&typeof e!=`function`?mr(`Function expected`):e,Sr=(e,t,n,r,i)=>({kind:br[e],name:t,metadata:r,addInitializer:e=>n._?mr(`Already initialized`):i.push(xr(e||null))}),Cr=(e,t)=>gr(t,pr(`metadata`),e[3]),wr=(e,t,n,r)=>{for(var i=0,a=e[t>>1],o=a&&a.length;i<o;i++)t&1?a[i].call(n):r=a[i].call(n,r);return r},Tr=(e,t,n,r,i,a)=>{var o,s,c,l,u,d=t&7,f=!!(t&8),p=!!(t&16),m=d>3?e.length+1:d?f?1:2:0,h=br[d+5],g=d>3&&(e[m-1]=[]),_=e[m]||(e[m]=[]),v=d&&(!p&&!f&&(i=i.prototype),d<5&&(d>3||!p)&&lr(d<4?i:{get[n](){return Or(this,a)},set[n](e){return Ar(this,a,e)}},n));d?p&&d<4&&vr(a,(d>2?`set `:d>1?`get `:``)+n):vr(i,n);for(var y=r.length-1;y>=0;y--)l=Sr(d,n,c={},e[3],_),d&&(l.static=f,l.private=p,u=l.access={has:p?e=>Dr(i,e):e=>n in e},d^3&&(u.get=p?e=>(d^1?Or:jr)(e,i,d^4?a:v.get):e=>e[n]),d>2&&(u.set=p?(e,t)=>Ar(e,i,t,d^4?a:v.set):(e,t)=>e[n]=t)),s=(0,r[y])(d?d<4?p?a:v[h]:d>4?void 0:{get:v.get,set:v.set}:i,l),c._=1,d^4||s===void 0?xr(s)&&(d>4?g.unshift(s):d?p?a=s:v[h]=s:i=s):typeof s!=`object`||!s?mr(`Object expected`):(xr(o=s.get)&&(v.get=o),xr(o=s.set)&&(v.set=o),xr(o=s.init)&&g.unshift(o));return d||Cr(e,i),v&&cr(i,n,v),p?d^4?a:v:i},Er=(e,t,n)=>t.has(e)||mr(`Cannot `+n),Dr=(e,t)=>Object(t)===t?e.has(t):mr(`Cannot use the "in" operator on this value`),Or=(e,t,n)=>(Er(e,t,`read from private field`),n?n.call(e):t.get(e)),kr=(e,t,n)=>t.has(e)?mr(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),Ar=(e,t,n,r)=>(Er(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),jr=(e,t,n)=>(Er(e,t,`access private method`),n),Mr=class e{constructor(e,t){this.x=e,this.y=t}static delta(t,n){return new e(t.x-n.x,t.y-n.y)}static distance(e,t){return Math.hypot(e.x-t.x,e.y-t.y)}static equals(e,t){return e.x===t.x&&e.y===t.y}static from({x:t,y:n}){return new e(t,n)}},Nr=class e{constructor(e,t,n,r){this.left=e,this.top=t,this.width=n,this.height=r,this.scale={x:1,y:1}}get inverseScale(){return{x:1/this.scale.x,y:1/this.scale.y}}translate(t,n){let{top:r,left:i,width:a,height:o,scale:s}=this,c=new e(i+t,r+n,a,o);return c.scale=_r({},s),c}get boundingRectangle(){let{width:e,height:t,left:n,top:r,right:i,bottom:a}=this;return{width:e,height:t,left:n,top:r,right:i,bottom:a}}get center(){let{left:e,top:t,right:n,bottom:r}=this;return new Mr((e+n)/2,(t+r)/2)}get area(){let{width:e,height:t}=this;return e*t}equals(t){if(!(t instanceof e))return!1;let{left:n,top:r,width:i,height:a}=this;return n===t.left&&r===t.top&&i===t.width&&a===t.height}containsPoint(e){let{top:t,left:n,bottom:r,right:i}=this;return t<=e.y&&e.y<=r&&n<=e.x&&e.x<=i}intersectionArea(t){return t instanceof e?Pr(this,t):0}intersectionRatio(e){let{area:t}=this,n=this.intersectionArea(e);return n/(e.area+t-n)}get bottom(){let{top:e,height:t}=this;return e+t}get right(){let{left:e,width:t}=this;return e+t}get aspectRatio(){let{width:e,height:t}=this;return e/t}get corners(){return[{x:this.left,y:this.top},{x:this.right,y:this.top},{x:this.left,y:this.bottom},{x:this.right,y:this.bottom}]}static from({top:t,left:n,width:r,height:i}){return new e(n,t,r,i)}static delta(e,t,n={x:`center`,y:`center`}){let r=(e,t)=>{let r=n[t],i=t===`x`?e.left:e.top,a=t===`x`?e.width:e.height;return r==`start`?i:r==`end`?i+a:i+a/2};return Mr.delta({x:r(e,`x`),y:r(e,`y`)},{x:r(t,`x`),y:r(t,`y`)})}static intersectionRatio(t,n){return e.from(t).intersectionRatio(e.from(n))}};function Pr(e,t){let n=Math.max(t.top,e.top),r=Math.max(t.left,e.left),i=Math.min(t.left+t.width,e.left+e.width),a=Math.min(t.top+t.height,e.top+e.height),o=i-r,s=a-n;return r<i&&n<a?o*s:0}var Fr,Ir,Lr,Rr,zr,Br=class extends (Lr=rr,Ir=[H],Fr=[H],Lr){constructor(e){let t=Mr.from(e);super(t,(e,t)=>Mr.equals(e,t)),wr(zr,5,this),kr(this,Rr,0),this.velocity={x:0,y:0}}get delta(){return Mr.delta(this.current,this.initial)}get direction(){let{current:e,previous:t}=this;if(!t)return null;let n={x:e.x-t.x,y:e.y-t.y};return!n.x&&!n.y?null:Math.abs(n.x)>Math.abs(n.y)?n.x>0?`right`:`left`:n.y>0?`down`:`up`}get current(){return super.current}set current(e){let{current:t}=this,n=Mr.from(e),r={x:n.x-t.x,y:n.y-t.y},i=Date.now(),a=i-Or(this,Rr),o=e=>Math.round(e/a*100);R(()=>{Ar(this,Rr,i),this.velocity={x:o(r.x),y:o(r.y)},super.current=n})}reset(e=this.defaultValue){super.reset(Mr.from(e)),this.velocity={x:0,y:0}}};zr=yr(Lr),Rr=new WeakMap,Tr(zr,2,`delta`,Ir,Br),Tr(zr,2,`direction`,Fr,Br),Cr(zr,Br);function Vr({x:e,y:t},n){let r=Math.abs(e),i=Math.abs(t);return typeof n==`number`?Math.sqrt(hr(r,2)+hr(i,2))>n:`x`in n&&`y`in n?r>n.x&&i>n.y:`x`in n?r>n.x:`y`in n&&i>n.y}var Hr=(e=>(e.Horizontal=`x`,e.Vertical=`y`,e))(Hr||{}),Ur=Object.values(Hr),Wr=Object.create,Gr=Object.defineProperty,Kr=Object.defineProperties,qr=Object.getOwnPropertyDescriptor,Jr=Object.getOwnPropertyDescriptors,Yr=Object.getOwnPropertySymbols,Xr=Object.prototype.hasOwnProperty,Zr=Object.prototype.propertyIsEnumerable,Qr=(e,t)=>(t=Symbol[e])?t:Symbol.for(`Symbol.`+e),$r=e=>{throw TypeError(e)},ei=(e,t,n)=>t in e?Gr(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,ti=(e,t)=>{for(var n in t||={})Xr.call(t,n)&&ei(e,n,t[n]);if(Yr)for(var n of Yr(t))Zr.call(t,n)&&ei(e,n,t[n]);return e},ni=(e,t)=>Kr(e,Jr(t)),ri=(e,t)=>Gr(e,`name`,{value:t,configurable:!0}),ii=(e,t)=>{var n={};for(var r in e)Xr.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);if(e!=null&&Yr)for(var r of Yr(e))t.indexOf(r)<0&&Zr.call(e,r)&&(n[r]=e[r]);return n},ai=e=>[,,,Wr(e?.[Qr(`metadata`)]??null)],oi=[`class`,`method`,`getter`,`setter`,`accessor`,`field`,`value`,`get`,`set`],si=e=>e!==void 0&&typeof e!=`function`?$r(`Function expected`):e,ci=(e,t,n,r,i)=>({kind:oi[e],name:t,metadata:r,addInitializer:e=>n._?$r(`Already initialized`):i.push(si(e||null))}),li=(e,t)=>ei(t,Qr(`metadata`),e[3]),U=(e,t,n,r)=>{for(var i=0,a=e[t>>1],o=a&&a.length;i<o;i++)t&1?a[i].call(n):r=a[i].call(n,r);return r},W=(e,t,n,r,i,a)=>{var o,s,c,l,u,d=t&7,f=!!(t&8),p=!!(t&16),m=d>3?e.length+1:d?f?1:2:0,h=oi[d+5],g=d>3&&(e[m-1]=[]),_=e[m]||(e[m]=[]),v=d&&(!p&&!f&&(i=i.prototype),d<5&&(d>3||!p)&&qr(d<4?i:{get[n](){return G(this,a)},set[n](e){return fi(this,a,e)}},n));d?p&&d<4&&ri(a,(d>2?`set `:d>1?`get `:``)+n):ri(i,n);for(var y=r.length-1;y>=0;y--)l=ci(d,n,c={},e[3],_),d&&(l.static=f,l.private=p,u=l.access={has:p?e=>di(i,e):e=>n in e},d^3&&(u.get=p?e=>(d^1?G:pi)(e,i,d^4?a:v.get):e=>e[n]),d>2&&(u.set=p?(e,t)=>fi(e,i,t,d^4?a:v.set):(e,t)=>e[n]=t)),s=(0,r[y])(d?d<4?p?a:v[h]:d>4?void 0:{get:v.get,set:v.set}:i,l),c._=1,d^4||s===void 0?si(s)&&(d>4?g.unshift(s):d?p?a=s:v[h]=s:i=s):typeof s!=`object`||!s?$r(`Object expected`):(si(o=s.get)&&(v.get=o),si(o=s.set)&&(v.set=o),si(o=s.init)&&g.unshift(o));return d||li(e,i),v&&Gr(i,n,v),p?d^4?a:v:i},ui=(e,t,n)=>t.has(e)||$r(`Cannot `+n),di=(e,t)=>Object(t)===t?e.has(t):$r(`Cannot use the "in" operator on this value`),G=(e,t,n)=>(ui(e,t,`read from private field`),n?n.call(e):t.get(e)),K=(e,t,n)=>t.has(e)?$r(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),fi=(e,t,n,r)=>(ui(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),pi=(e,t,n)=>(ui(e,t,`access private method`),n);function mi(e,t){return{plugin:e,options:t}}function hi(e){return t=>mi(e,t)}function gi(e){return typeof e==`function`?{plugin:e,options:void 0}:e}var _i=[V],vi,yi,bi,xi=class{constructor(e,t){this.manager=e,this.options=t,K(this,yi,U(vi,8,this,!1)),U(vi,11,this),K(this,bi,new Set)}enable(){this.disabled=!1}disable(){this.disabled=!0}isDisabled(){return B(()=>this.disabled)}configure(e){this.options=e}registerEffect(e){let t=an(e.bind(this));return G(this,bi).add(t),t}destroy(){G(this,bi).forEach(e=>e())}static configure(e){return mi(this,e)}};vi=ai(null),yi=new WeakMap,bi=new WeakMap,W(vi,4,`disabled`,_i,xi,yi),li(vi,xi);var Si=class extends xi{},Ci,wi=class{constructor(e){this.manager=e,this.instances=new Map,K(this,Ci,[])}get values(){return Array.from(this.instances.values())}set values(e){let t=e.map(gi).reduce((e,t)=>{let n=e.find(({plugin:e})=>e===t.plugin);return n?(n.options=t.options,e):[...e,t]},[]),n=t.map(({plugin:e})=>e);for(let e of G(this,Ci))if(!n.includes(e)){if(e.prototype instanceof Si)continue;this.unregister(e)}for(let{plugin:e,options:n}of t)this.register(e,n);fi(this,Ci,n)}get(e){return this.instances.get(e)}register(e,t){let n=this.instances.get(e);if(n)return n.options!==t&&(n.options=t),n;let r=new e(this.manager,t);return this.instances.set(e,r),r}unregister(e){let t=this.instances.get(e);t&&(t.destroy(),this.instances.delete(e))}destroy(){for(let e of this.instances.values())e.destroy();this.instances.clear()}};Ci=new WeakMap;function Ti(e,t){return e.priority===t.priority?e.type===t.type?t.value-e.value:t.type-e.type:t.priority-e.priority}var Ei=[],Di,Oi,ki=class extends xi{constructor(e){super(e),K(this,Di),K(this,Oi),this.computeCollisions=this.computeCollisions.bind(this),fi(this,Oi,Jt(Ei)),this.destroy=In(()=>{let e=this.computeCollisions(),t=B(()=>this.manager.dragOperation.position.current);if(e!==Ei){let e=G(this,Di);if(fi(this,Di,t),e&&t.x==e.x&&t.y==e.y)return}else fi(this,Di,void 0);G(this,Oi).value=e},()=>{let{dragOperation:e}=this.manager;e.status.initialized&&this.forceUpdate()})}forceUpdate(e=!0){B(()=>{e?G(this,Oi).value=this.computeCollisions():fi(this,Di,void 0)})}computeCollisions(e,t){let{registry:n,dragOperation:r}=this.manager,{source:i,shape:a,status:o}=r;if(!o.initialized||!a)return Ei;let s=[],c=[];for(let a of e??n.droppables){if(a.disabled||i&&!a.accepts(i))continue;let e=t??a.collisionDetector;if(!e)continue;c.push(a),a.shape;let n=B(()=>e({droppable:a,dragOperation:r}));n&&(a.collisionPriority!=null&&(n.priority=a.collisionPriority),s.push(n))}return c.length===0?Ei:(s.sort(Ti),s)}get collisions(){return G(this,Oi).value}};Di=new WeakMap,Oi=new WeakMap;var Ai,ji,Mi=[V],Ni,Pi,Fi,Ii,Li,Ri,zi;ji=[V],Ai=[V];var Bi=class e{constructor(e,t){K(this,Ii,U(Fi,8,this)),U(Fi,11,this),K(this,Li),K(this,Ri,U(Fi,12,this)),U(Fi,15,this),K(this,zi,U(Fi,16,this)),U(Fi,19,this);let{effects:n,id:r,data:i={},disabled:a=!1,register:o=!0}=e,s=r;fi(this,Li,Jt(r)),this.manager=t,this.data=i,this.disabled=a,this.effects=()=>[()=>{let{id:e,manager:t}=this;if(e!==s)return s=e,t?.registry.register(this),()=>t?.registry.unregister(this)},...n?.()??[]],this.register=this.register.bind(this),this.unregister=this.unregister.bind(this),this.destroy=this.destroy.bind(this),t&&o&&queueMicrotask(this.register)}get id(){let t=G(this,Li).value;return e.pendingIdChanges?.get(this)??t}set id(t){t!==(e.pendingIdChanges?.get(this)??G(this,Li).peek())&&(e.pendingIdChanges||(e.pendingIdChanges=new Map,queueMicrotask(()=>{var t;return pi(t=e,Ni,Pi).call(t)})),e.pendingIdChanges.set(this,t))}register(){return this.manager?.registry.register(this)}unregister(){var e;(e=this.manager)==null||e.registry.unregister(this)}destroy(){var e;(e=this.manager)==null||e.registry.unregister(this)}};Fi=ai(null),Ni=new WeakSet,Pi=function(){let e=Bi.pendingIdChanges;Bi.pendingIdChanges=null,e&&R(()=>{for(let[t,n]of e)G(t,Li).value=n})},Ii=new WeakMap,Li=new WeakMap,Ri=new WeakMap,zi=new WeakMap,W(Fi,4,`manager`,Mi,Bi,Ii),W(Fi,4,`data`,ji,Bi,Ri),W(Fi,4,`disabled`,Ai,Bi,zi),K(Bi,Ni),li(Fi,Bi),Bi.pendingIdChanges=null;var Vi=Bi,Hi=class{constructor(){this.map=Jt(new Map),this.cleanupFunctions=new WeakMap,this.register=(e,t)=>{let n=this.map.peek(),r=n.get(e),i=()=>this.unregister(e,t);if(r===t)return i;r&&r.id===e&&(this.cleanupFunctions.get(r)?.(),this.cleanupFunctions.delete(r));let a=new Map(n);for(let[r,i]of n)if(i===t&&r!==e){a.delete(r);break}a.set(e,t),this.map.value=a;let o=In(...t.effects());return this.cleanupFunctions.set(t,o),i},this.unregister=(e,t)=>{let n=this.map.peek();if(n.get(e)!==t)return;this.cleanupFunctions.get(t)?.(),this.cleanupFunctions.delete(t);let r=new Map(n);r.delete(e),this.map.value=r}}[Symbol.iterator](){return this.map.peek().values()}get value(){return this.map.value.values()}has(e){return this.map.value.has(e)}get(e){return this.map.value.get(e)}destroy(){for(let e of this)this.cleanupFunctions.get(e)?.(),e.destroy();this.map.value=new Map}},Ui,Wi,Gi,Ki,qi,Ji,Yi,Xi,Zi,Qi,$i,ea=class extends (Yi=Vi,Ji=[V],qi=[V],Ki=[V],Gi=[H],Wi=[H],Ui=[H],Yi){constructor(e,t){var n=e,{modifiers:r,type:i,sensors:a,plugins:o,effects:s}=n,c=ii(n,[`modifiers`,`type`,`sensors`,`plugins`,`effects`]);super(ni(ti({},c),{effects:()=>[...s?.()??[],()=>{let{manager:e,plugins:t}=this;if(e&&t)for(let n of t){let{plugin:t}=gi(n);e.registry.plugins.register(t)}}]}),t),U(Xi,5,this),K(this,Zi,U(Xi,8,this)),U(Xi,11,this),K(this,Qi,U(Xi,12,this)),U(Xi,15,this),K(this,$i,U(Xi,16,this,this.isDragSource?`dragging`:`idle`)),U(Xi,19,this),this.type=i,this.sensors=a,this.modifiers=r,this.alignment=c.alignment,this.plugins=o}pluginConfig(e){if(this.plugins)for(let t of this.plugins){let n=gi(t);if(n.plugin===e)return n.options}}get isDropping(){return this.status===`dropping`&&this.isDragSource}get isDragging(){return this.status===`dragging`&&this.isDragSource}get isDragSource(){return this.manager?.dragOperation.source?.id===this.id}};Xi=ai(Yi),Zi=new WeakMap,Qi=new WeakMap,$i=new WeakMap,W(Xi,4,`type`,Ji,ea,Zi),W(Xi,4,`modifiers`,qi,ea,Qi),W(Xi,4,`status`,Ki,ea,$i),W(Xi,2,`isDropping`,Gi,ea),W(Xi,2,`isDragging`,Wi,ea),W(Xi,2,`isDragSource`,Ui,ea),li(Xi,ea);var ta,na,ra,ia,aa,oa,sa,ca,la,ua,da,fa,pa,ma=class extends (sa=Vi,oa=[V],aa=[V],ia=[V],ra=[V],na=[V],ta=[H],sa){constructor(e,t){var n=e,{accept:r,collisionDetector:i,collisionPriority:a,type:o}=n,s=ii(n,[`accept`,`collisionDetector`,`collisionPriority`,`type`]);super(s,t),U(ca,5,this),K(this,la,U(ca,8,this)),U(ca,11,this),K(this,ua,U(ca,12,this)),U(ca,15,this),K(this,da,U(ca,16,this)),U(ca,19,this),K(this,fa,U(ca,20,this)),U(ca,23,this),K(this,pa,U(ca,24,this)),U(ca,27,this),this.accept=r,this.collisionDetector=i,this.collisionPriority=a,this.type=o}accepts(e){let{accept:t}=this;return t?typeof t==`function`?t(e):e.type?Array.isArray(t)?t.includes(e.type):e.type===t:!1:!0}get isDropTarget(){return this.manager?.dragOperation.target?.id===this.id}};ca=ai(sa),la=new WeakMap,ua=new WeakMap,da=new WeakMap,fa=new WeakMap,pa=new WeakMap,W(ca,4,`accept`,oa,ma,la),W(ca,4,`type`,aa,ma,ua),W(ca,4,`collisionDetector`,ia,ma,da),W(ca,4,`collisionPriority`,ra,ma,fa),W(ca,4,`shape`,na,ma,pa),W(ca,2,`isDropTarget`,ta,ma),li(ca,ma);var ha=class{constructor(){this.registry=new Map}addEventListener(e,t){let{registry:n}=this,r=new Set(n.get(e));return r.add(t),n.set(e,r),()=>this.removeEventListener(e,t)}removeEventListener(e,t){let{registry:n}=this,r=new Set(n.get(e));r.delete(t),n.set(e,r)}dispatch(e,...t){let{registry:n}=this,r=n.get(e);if(r)for(let e of r)e(...t)}},ga=class extends ha{constructor(e){super(),this.manager=e}dispatch(e,t){let n=[t,this.manager];super.dispatch(e,...n)}};function _a(e,t=!0){let n=!1;return ni(ti({},e),{cancelable:t,get defaultPrevented(){return n},preventDefault(){t&&(n=!0)}})}var va=class extends Si{constructor(e){super(e);let t=(e,t)=>e.map(({id:e})=>e).join(``)===t.map(({id:e})=>e).join(``),n=[];this.destroy=In(()=>{let{dragOperation:t,collisionObserver:r}=e;t.status.initializing&&(n=[],r.enable())},()=>{let{collisionObserver:r,monitor:i}=e,{collisions:a}=r;if(r.isDisabled()||Vi.pendingIdChanges)return;let o=_a({collisions:a});if(i.dispatch(`collision`,o),o.defaultPrevented||t(a,n))return;n=a;let[s]=a;B(()=>{s?.id!==e.dragOperation.target?.id&&(r.disable(),e.actions.setDropTarget(s?.id).then(()=>{r.enable()}))})})}},ya=(e=>(e[e.Lowest=0]=`Lowest`,e[e.Low=1]=`Low`,e[e.Normal=2]=`Normal`,e[e.High=3]=`High`,e[e.Highest=4]=`Highest`,e))(ya||{}),ba=(e=>(e[e.Collision=0]=`Collision`,e[e.ShapeIntersection=1]=`ShapeIntersection`,e[e.PointerIntersection=2]=`PointerIntersection`,e))(ba||{}),xa,Sa,Ca,wa,Ta,Ea,Da=[V],Oa,ka;Ea=[H],Ta=[H],wa=[H],Ca=[H],Sa=[H],xa=[H];var Aa=class{constructor(){U(Oa,5,this),K(this,ka,U(Oa,8,this,`idle`)),U(Oa,11,this)}get current(){return this.value}get idle(){return this.value===`idle`}get initializing(){return this.value===`initializing`}get initialized(){let{value:e}=this;return e!==`idle`&&e!==`initialization-pending`}get dragging(){return this.value===`dragging`}get dropped(){return this.value===`dropped`}set(e){this.value=e}};Oa=ai(null),ka=new WeakMap,W(Oa,4,`value`,Da,Aa,ka),W(Oa,2,`current`,Ea,Aa),W(Oa,2,`idle`,Ta,Aa),W(Oa,2,`initializing`,wa,Aa),W(Oa,2,`initialized`,Ca,Aa),W(Oa,2,`dragging`,Sa,Aa),W(Oa,2,`dropped`,xa,Aa),li(Oa,Aa);var ja=class{constructor(e){this.manager=e}setDragSource(e){let{dragOperation:t}=this.manager;t.sourceIdentifier=typeof e==`string`||typeof e==`number`?e:e.id}setDropTarget(e){return B(()=>{let{dragOperation:t}=this.manager,n=e??null;if(t.targetIdentifier===n)return Promise.resolve(!1);t.targetIdentifier=n;let r=_a({operation:t.snapshot()});return t.status.dragging&&this.manager.monitor.dispatch(`dragover`,r),this.manager.renderer.rendering.then(()=>r.defaultPrevented)})}start(e){return B(()=>{let{dragOperation:t}=this.manager;if(e.source!=null&&this.setDragSource(e.source),!t.source)throw Error(`Cannot start a drag operation without a drag source`);if(!t.status.idle)throw Error(`Cannot start a drag operation while another is active`);let n=new AbortController,{event:r,coordinates:i}=e;R(()=>{t.status.set(`initialization-pending`),t.shape=null,t.canceled=!1,t.activatorEvent=r??null,t.position.reset(i)});let a=_a({operation:t.snapshot()});return this.manager.monitor.dispatch(`beforedragstart`,a),a.defaultPrevented?(t.reset(),n.abort(),n):(t.status.set(`initializing`),t.controller=n,this.manager.renderer.rendering.then(()=>{if(n.signal.aborted)return;let{status:e}=t;e.current===`initializing`&&R(()=>{t.status.set(`dragging`),this.manager.monitor.dispatch(`dragstart`,{nativeEvent:r,operation:t.snapshot(),cancelable:!1})})}),n)})}move(e){return B(()=>{let{dragOperation:t}=this.manager,{status:n,controller:r}=t;if(!n.dragging||!r||r.signal.aborted)return;let i=_a({nativeEvent:e.event,operation:t.snapshot(),by:e.by,to:e.to},e.cancelable??!0);(e.propagate??!0)&&this.manager.monitor.dispatch(`dragmove`,i),queueMicrotask(()=>{if(i.defaultPrevented)return;let n=e.to??{x:t.position.current.x+(e.by?.x??0),y:t.position.current.y+(e.by?.y??0)};t.position.current=n})})}stop(e={}){return B(()=>{let{dragOperation:t}=this.manager,{controller:n}=t;if(!n||n.signal.aborted)return;let r,i=()=>{let e={resume:()=>{},abort:()=>{}};return r=new Promise((t,n)=>{e.resume=t,e.abort=n}),e};n.abort();let a=()=>{this.manager.renderer.rendering.then(()=>{t.status.set(`dropped`);let e=B(()=>t.source?.status===`dropping`),r=()=>{t.controller===n&&(t.controller=void 0),t.reset()};if(e){let{source:e}=t,n=an(()=>{e?.status===`idle`&&(n(),r())})}else this.manager.renderer.rendering.then(r)})};t.canceled=e.canceled??!1,this.manager.monitor.dispatch(`dragend`,{nativeEvent:e.event,operation:t.snapshot(),canceled:e.canceled??!1,suspend:i}),r?r.then(a).catch(()=>t.reset()):a()})}},Ma=class extends xi{constructor(e,t){super(e,t),this.manager=e,this.options=t}},Na=class extends AbortController{constructor(e,t){super(),this.constraints=e,this.onActivate=t,this.activated=!1;for(let t of e??[])t.controller=this}onEvent(e){if(!this.activated){if(this.constraints?.length)for(let t of this.constraints)t.onEvent(e);else this.activate(e)}}activate(e){this.activated||(this.activated=!0,this.onActivate(e))}abort(e){this.activated=!1,super.abort(e)}},Pa,Fa=class{constructor(e){this.options=e,K(this,Pa)}set controller(e){fi(this,Pa,e),e.signal.addEventListener(`abort`,()=>this.abort())}activate(e){var t;(t=G(this,Pa))==null||t.activate(e)}};Pa=new WeakMap;var Ia=class extends xi{constructor(e,t){super(e,t),this.manager=e,this.options=t}apply(e){return e.transform}},La=class{constructor(e){this.draggables=new Hi,this.droppables=new Hi,this.plugins=new wi(e),this.sensors=new wi(e),this.modifiers=new wi(e)}register(e,t){if(e instanceof ea)return this.draggables.register(e.id,e);if(e instanceof ma)return this.droppables.register(e.id,e);if(e.prototype instanceof Ia)return this.modifiers.register(e,t);if(e.prototype instanceof Ma)return this.sensors.register(e,t);if(e.prototype instanceof xi)return this.plugins.register(e,t);throw Error(`Invalid instance type`)}unregister(e){if(e instanceof Vi)return e instanceof ea?this.draggables.unregister(e.id,e):e instanceof ma?this.droppables.unregister(e.id,e):()=>{};if(e.prototype instanceof Ia)return this.modifiers.unregister(e);if(e.prototype instanceof Ma)return this.sensors.unregister(e);if(e.prototype instanceof xi)return this.plugins.unregister(e);throw Error(`Invalid instance type`)}destroy(){this.draggables.destroy(),this.droppables.destroy(),this.plugins.destroy(),this.sensors.destroy(),this.modifiers.destroy()}},Ra,za,Ba,Va,Ha,Ua,Wa,Ga,Ka=[H],qa,Ja,Ya,q,Xa,Za,Qa,$a,eo,to;Ga=[V],Wa=[V],Ua=[V],Ha=[V],Va=[V],Ba=[H],za=[H],Ra=[H];var no=class{constructor(e){U(q,5,this),K(this,qa),K(this,Ja),K(this,Ya,new rr(void 0,(e,t)=>e&&t?e.equals(t):e===t)),this.status=new Aa,K(this,Xa,U(q,8,this,!1)),U(q,11,this),K(this,Za,U(q,12,this,null)),U(q,15,this),K(this,Qa,U(q,16,this,null)),U(q,19,this),K(this,$a,U(q,20,this,null)),U(q,23,this),K(this,eo,U(q,24,this,[])),U(q,27,this),this.position=new Br({x:0,y:0}),K(this,to,{x:0,y:0}),fi(this,qa,e)}get shape(){let{current:e,initial:t,previous:n}=G(this,Ya);return!e||!t?null:{current:e,initial:t,previous:n}}set shape(e){e?G(this,Ya).current=e:G(this,Ya).reset()}get source(){let e=this.sourceIdentifier;if(e==null)return null;let t=G(this,qa).registry.draggables.get(e);return t&&fi(this,Ja,t),t??G(this,Ja)??null}get target(){let e=this.targetIdentifier;return e==null?null:G(this,qa).registry.droppables.get(e)??null}get transform(){let{x:e,y:t}=this.position.delta,n={x:e,y:t};for(let e of this.modifiers)n=e.apply(ni(ti({},this.snapshot()),{transform:n}));return fi(this,to,n),n}snapshot(){return B(()=>({source:this.source,target:this.target,activatorEvent:this.activatorEvent,transform:G(this,to),shape:this.shape?ir(this.shape):null,position:ir(this.position),status:ir(this.status),canceled:this.canceled}))}reset(){R(()=>{this.status.set(`idle`),this.sourceIdentifier=null,this.targetIdentifier=null,G(this,Ya).reset(),this.position.reset({x:0,y:0}),fi(this,to,{x:0,y:0}),this.modifiers=[]})}};q=ai(null),qa=new WeakMap,Ja=new WeakMap,Ya=new WeakMap,Xa=new WeakMap,Za=new WeakMap,Qa=new WeakMap,$a=new WeakMap,eo=new WeakMap,to=new WeakMap,W(q,2,`shape`,Ka,no),W(q,4,`canceled`,Ga,no,Xa),W(q,4,`activatorEvent`,Wa,no,Za),W(q,4,`sourceIdentifier`,Ua,no,Qa),W(q,4,`targetIdentifier`,Ha,no,$a),W(q,4,`modifiers`,Va,no,eo),W(q,2,`source`,Ba,no),W(q,2,`target`,za,no),W(q,2,`transform`,Ra,no),li(q,no);var ro={get rendering(){return Promise.resolve()}};function io(e,t){return typeof e==`function`?e(t):e??t}var ao=class{constructor(e){this.destroy=()=>{this.dragOperation.status.idle||this.actions.stop({canceled:!0}),this.dragOperation.modifiers.forEach(e=>e.destroy()),this.registry.destroy(),this.collisionObserver.destroy()};let t=e??{},n=io(t.plugins,[]),r=io(t.sensors,[]),i=io(t.modifiers,[]),a=t.renderer??ro,o=new ga(this),s=new La(this);this.registry=s,this.monitor=o,this.renderer=a,this.actions=new ja(this),this.dragOperation=new no(this),this.collisionObserver=new ki(this),this.plugins=[va,...n],this.modifiers=i,this.sensors=r;let{destroy:c}=this,l=In(()=>{let e=B(()=>this.dragOperation.modifiers),t=this.modifiers;for(let n of e)t.includes(n)||n.destroy();this.dragOperation.modifiers=(this.dragOperation.source?.modifiers)?.map(e=>{let{plugin:t,options:n}=gi(e);return new t(this,n)})??t});this.destroy=()=>{l(),c()}}get plugins(){return this.registry.plugins.values}set plugins(e){this.registry.plugins.values=e}get modifiers(){return this.registry.modifiers.values}set modifiers(e){this.registry.modifiers.values=e}get sensors(){return this.registry.sensors.values}set sensors(e){this.registry.sensors.values=e}},oo=e=>{throw TypeError(e)},so=(e,t,n)=>t.has(e)||oo(`Cannot `+n),J=(e,t,n)=>(so(e,t,`read from private field`),t.get(e)),co=(e,t,n)=>t.has(e)?oo(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),lo=(e,t,n,r)=>(so(e,t,`write to private field`),t.set(e,n),n),uo=(e,t,n)=>(so(e,t,`access private method`),n);function fo(e){return e?e instanceof KeyframeEffect||`getKeyframes`in e&&typeof e.getKeyframes==`function`:!1}function po(e,t){let n=e.getAnimations(),r=null;for(let e of n){if(e.playState!==`running`)continue;let{effect:n}=e,i=(fo(n)?n.getKeyframes():[]).filter(t);i.length>0&&(r=[i[i.length-1],e])}return r}function mo(e){let{width:t,height:n,top:r,left:i,bottom:a,right:o}=e.getBoundingClientRect();return{width:t,height:n,top:r,left:i,bottom:a,right:o}}function ho(e){let t=Object.prototype.toString.call(e);return t===`[object Window]`||t===`[object global]`}function go(e){return`nodeType`in e}function _o(e){return e?ho(e)?e:go(e)?`defaultView`in e?e.defaultView??window:e.ownerDocument?.defaultView??window:window:window}function vo(e){let{Document:t}=_o(e);return e instanceof t||`nodeType`in e&&e.nodeType===Node.DOCUMENT_NODE}function yo(e){return!e||ho(e)?!1:e instanceof _o(e).HTMLElement||`namespaceURI`in e&&typeof e.namespaceURI==`string`&&e.namespaceURI.endsWith(`html`)}function bo(e){return e instanceof _o(e).SVGElement||`namespaceURI`in e&&typeof e.namespaceURI==`string`&&e.namespaceURI.endsWith(`svg`)}function xo(e){return e?ho(e)?e.document:go(e)?vo(e)?e:yo(e)||bo(e)?e.ownerDocument:document:document:document}function So(e){let{documentElement:t}=xo(e),n=_o(e).visualViewport,r=n?.width??t.clientWidth,i=n?.height??t.clientHeight,a=n?.offsetTop??0,o=n?.offsetLeft??0;return{top:a,left:o,right:o+r,bottom:a+i,width:r,height:i}}function Co(e,t){if(wo(e)&&e.open===!1)return!1;let{overflow:n,overflowX:r,overflowY:i}=getComputedStyle(e);return n===`visible`&&r===`visible`&&i===`visible`}function wo(e){return e.tagName===`DETAILS`}function To(e,t=e.getBoundingClientRect(),n=0){let r=t,{ownerDocument:i}=e,a=i.defaultView??window,o=e.parentElement;for(;o&&o!==i.documentElement;){if(!Co(o)){let e=o.getBoundingClientRect(),t=n*(e.bottom-e.top),i=n*(e.right-e.left),a=n*(e.bottom-e.top),s=n*(e.right-e.left);r={top:Math.max(r.top,e.top-t),right:Math.min(r.right,e.right+i),bottom:Math.min(r.bottom,e.bottom+a),left:Math.max(r.left,e.left-s),width:0,height:0},r.width=r.right-r.left,r.height=r.bottom-r.top}o=o.parentElement}let s=a.visualViewport,c=s?.offsetTop??0,l=s?.offsetLeft??0,u=s?.width??a.innerWidth,d=s?.height??a.innerHeight,f=n*d,p=n*u;return r={top:Math.max(r.top,c-f),right:Math.min(r.right,l+u+p),bottom:Math.min(r.bottom,c+d+f),left:Math.max(r.left,l-p),width:0,height:0},r.width=r.right-r.left,r.height=r.bottom-r.top,r.width<0&&(r.width=0),r.height<0&&(r.height=0),r}function Eo(e){return{x:e.clientX,y:e.clientY}}var Do=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;function Oo(e=document,t=new Set){if(t.has(e))return[];t.add(e);let n=[e];for(let r of Array.from(e.querySelectorAll(`iframe, frame`)))try{let e=r.contentDocument;e&&!t.has(e)&&n.push(...Oo(e,t))}catch{}try{let r=e.defaultView;if(r&&r!==window.top){let i=r.parent;i&&i.document&&i.document!==e&&n.push(...Oo(i.document,t))}}catch{}return n}function ko(){return/^((?!chrome|android).)*safari/i.test(navigator.userAgent)}function Ao(){let e=ko()?window.visualViewport:null;return{x:e?.offsetLeft??0,y:e?.offsetTop??0}}function jo(e){return!e||!go(e)?!1:e instanceof _o(e).ShadowRoot}function Mo(e){if(e&&go(e)){let t=e.getRootNode();if(jo(t)||t instanceof Document)return t}return xo(e)}function No(e){return e.matchMedia(`(prefers-reduced-motion: reduce)`).matches}function Po(e){let t=`input, textarea, select, canvas, [contenteditable]`,n=e.cloneNode(!0),r=Array.from(e.querySelectorAll(t));return Array.from(n.querySelectorAll(t)).forEach((e,t)=>{let n=r[t];Fo(e)&&Fo(n)&&(e.type!==`file`&&(e.value=n.value),e.type===`radio`&&e.name&&(e.name=`Cloned__${e.name}`)),Io(e)&&Io(n)&&n.width>0&&n.height>0&&e.getContext(`2d`)?.drawImage(n,0,0)}),n}function Fo(e){return`value`in e}function Io(e){return e.tagName===`CANVAS`}function Lo(e,{x:t,y:n}){let r=e.elementFromPoint(t,n);if(Ro(r)){let{contentDocument:e}=r;if(e){let{left:i,top:a}=r.getBoundingClientRect();return Lo(e,{x:t-i,y:n-a})}}return r}function Ro(e){return e?.tagName===`IFRAME`}var zo=new WeakMap;function Bo(e){return!!e.closest(`
      input:not([disabled]),
      select:not([disabled]),
      textarea:not([disabled]),
      button:not([disabled]),
      a[href],
      [contenteditable]:not([contenteditable="false"])
    `)}var Vo=class{constructor(){this.entries=new Set,this.clear=()=>{for(let e of this.entries){let[t,{type:n,listener:r,options:i}]=e;t.removeEventListener(n,r,i)}this.entries.clear()}}bind(e,t){let n=Array.isArray(e)?e:[e],r=Array.isArray(t)?t:[t],i=[];for(let e of n)for(let t of r){let{type:n,listener:r,options:a}=t,o=[e,t];e.addEventListener(n,r,a),this.entries.add(o),i.push(o)}let a=this.entries;return function(){for(let e of i){let[t,{type:n,listener:r,options:i}]=e;t.removeEventListener(n,r,i),a.delete(e)}}}};function Ho(e){let t=e?.ownerDocument.defaultView;if(t&&t.self!==t.parent)return t.frameElement}function Uo(e){let t=new Set,n=Ho(e);for(;n;)t.add(n),n=Ho(n);return t}function Wo(e,t){let n=setTimeout(e,t);return()=>clearTimeout(n)}function Go(e,t){let n=()=>performance.now(),r,i;return function(...a){let o=this;i?(r?.(),r=Wo(()=>{e.apply(o,a),i=n()},t-(n()-i))):(e.apply(o,a),i=n())}}function Ko(e,t){return e===t?!0:!e||!t?!1:e.top==t.top&&e.left==t.left&&e.right==t.right&&e.bottom==t.bottom}function qo(e,t=e.getBoundingClientRect()){let{width:n,height:r}=To(e,t);return n>0&&r>0}var Jo=Do?ResizeObserver:class{observe(){}unobserve(){}disconnect(){}},Yo,Xo=class extends Jo{constructor(e){super(t=>{if(!J(this,Yo)){lo(this,Yo,!0);return}e(t,this)}),co(this,Yo,!1)}};Yo=new WeakMap;var Zo=Array.from({length:100},(e,t)=>t/100),Qo=75,$o,es,ts,ns,rs,is,as,os,ss,cs,ls,us=class{constructor(e,t,n={debug:!1,skipInitial:!1}){this.element=e,this.callback=t,co(this,ss),this.disconnect=()=>{var e,t,n;lo(this,as,!0),(e=J(this,ts))==null||e.disconnect(),(t=J(this,ns))==null||t.disconnect(),J(this,rs).disconnect(),(n=J(this,is))==null||n.remove()},co(this,$o,!0),co(this,es),co(this,ts),co(this,ns),co(this,rs),co(this,is),co(this,as,!1),co(this,os,Go(()=>{var e;let{element:t}=this;if((e=J(this,ns))==null||e.disconnect(),J(this,as)||!J(this,$o)||!t.isConnected)return;let n=t.ownerDocument??document,{innerHeight:r,innerWidth:i}=n.defaultView??window,a=t.getBoundingClientRect(),{top:o,left:s,bottom:c,right:l}=To(t,a),u=-Math.floor(o),d=-Math.floor(s),f=`${u}px ${-Math.floor(i-l)}px ${-Math.floor(r-c)}px ${d}px`;this.boundingClientRect=a,lo(this,ns,new IntersectionObserver(e=>{let[n]=e,{intersectionRect:r}=n;(n.intersectionRatio===1?Nr.intersectionRatio(r,To(t)):n.intersectionRatio)!==1&&J(this,os).call(this)},{threshold:Zo,rootMargin:f,root:n})),J(this,ns).observe(t),uo(this,ss,cs).call(this)},Qo)),this.boundingClientRect=e.getBoundingClientRect(),lo(this,$o,qo(e,this.boundingClientRect));let r=!0;this.callback=e=>{r&&(r=!1,n.skipInitial)||t(e)};let i=e.ownerDocument;n?.debug&&(lo(this,is,document.createElement(`div`)),J(this,is).style.background=`rgba(0,0,0,0.15)`,J(this,is).style.position=`fixed`,J(this,is).style.pointerEvents=`none`,i.body.appendChild(J(this,is))),lo(this,rs,new IntersectionObserver(t=>{var n,r;let{boundingClientRect:i,isIntersecting:a}=t[t.length-1],{width:o,height:s}=i,c=J(this,$o);lo(this,$o,a),(o||s)&&(c&&!a?((n=J(this,ns))==null||n.disconnect(),this.callback(null),(r=J(this,ts))==null||r.disconnect(),lo(this,ts,void 0),J(this,is)&&(J(this,is).style.visibility=`hidden`)):J(this,os).call(this),a&&!J(this,ts)&&(lo(this,ts,new Xo(J(this,os))),J(this,ts).observe(e)))},{threshold:Zo,root:i})),J(this,$o)&&!n.skipInitial&&this.callback(this.boundingClientRect),J(this,rs).observe(e)}};$o=new WeakMap,es=new WeakMap,ts=new WeakMap,ns=new WeakMap,rs=new WeakMap,is=new WeakMap,as=new WeakMap,os=new WeakMap,ss=new WeakSet,cs=function(){J(this,as)||(uo(this,ss,ls).call(this),!Ko(this.boundingClientRect,J(this,es))&&(this.callback(this.boundingClientRect),lo(this,es,this.boundingClientRect)))},ls=function(){if(J(this,is)){let{top:e,left:t,width:n,height:r}=To(this.element);J(this,is).style.overflow=`hidden`,J(this,is).style.visibility=`visible`,J(this,is).style.top=`${Math.floor(e)}px`,J(this,is).style.left=`${Math.floor(t)}px`,J(this,is).style.width=`${Math.floor(n)}px`,J(this,is).style.height=`${Math.floor(r)}px`}};var ds=new WeakMap,fs=new WeakMap;function ps(e,t){let n=ds.get(e);return n||={disconnect:new us(e,t=>{let n=ds.get(e);n&&n.callbacks.forEach(e=>e(t))},{skipInitial:!0}).disconnect,callbacks:new Set},n.callbacks.add(t),ds.set(e,n),()=>{n.callbacks.delete(t),n.callbacks.size===0&&(ds.delete(e),n.disconnect())}}function ms(e,t){let n=new Set;for(let r of e){let e=ps(r,t);n.add(e)}return()=>n.forEach(e=>e())}function hs(e,t){let n=e.ownerDocument;if(!fs.has(n)){let e=new AbortController,t=new Set;document.addEventListener(`scroll`,e=>t.forEach(t=>t(e)),{capture:!0,passive:!0,signal:e.signal}),fs.set(n,{disconnect:()=>e.abort(),listeners:t})}let{listeners:r,disconnect:i}=fs.get(n)??{};return!r||!i?()=>{}:(r.add(t),()=>{r.delete(t),r.size===0&&(i(),fs.delete(n))})}var gs,_s,vs,ys,bs=class{constructor(e,t,n){this.callback=t,co(this,gs),co(this,_s,!1),co(this,vs),co(this,ys,Go(e=>{if(!J(this,_s)&&e.target&&`contains`in e.target&&typeof e.target.contains==`function`){for(let t of J(this,vs))if(e.target.contains(t)){this.callback(J(this,gs).boundingClientRect);break}}},Qo));let r=Uo(e),i=ms(r,t),a=hs(e,J(this,ys));lo(this,vs,r),lo(this,gs,new us(e,t,n)),this.disconnect=()=>{J(this,_s)||(lo(this,_s,!0),i(),a(),J(this,gs).disconnect())}}};gs=new WeakMap,_s=new WeakMap,vs=new WeakMap,ys=new WeakMap;function xs(e){return`showPopover`in e&&`hidePopover`in e&&typeof e.showPopover==`function`&&typeof e.hidePopover==`function`}function Ss(e){try{xs(e)&&e.isConnected&&e.hasAttribute(`popover`)&&!e.matches(`:popover-open`)&&e.showPopover()}catch{}}function Cs(e){return!Do||!e?!1:e===xo(e).scrollingElement}function ws(e){let t=_o(e),n=Cs(e)?So(e):mo(e),r=t.visualViewport,i=Cs(e)?{height:r?.height??t.innerHeight,width:r?.width??t.innerWidth}:{height:e.clientHeight,width:e.clientWidth},a={current:{x:e.scrollLeft,y:e.scrollTop},max:{x:e.scrollWidth-i.width,y:e.scrollHeight-i.height}};return{rect:n,position:a,isTop:a.current.y<=0,isLeft:a.current.x<=0,isBottom:a.current.y>=a.max.y,isRight:a.current.x>=a.max.x}}function Ts(e,t){let{isTop:n,isBottom:r,isLeft:i,isRight:a,position:o}=ws(e),{x:s,y:c}=t??{x:0,y:0},l=!n&&o.current.y+c>0,u=!r&&o.current.y+c<o.max.y,d=!i&&o.current.x+s>0,f=!a&&o.current.x+s<o.max.x;return{top:l,bottom:u,left:d,right:f,x:d||f,y:l||u}}var Es=class{constructor(e){this.scheduler=e,this.pending=!1,this.tasks=new Set,this.resolvers=new Set,this.flush=()=>{let{tasks:e,resolvers:t}=this;this.pending=!1,this.tasks=new Set,this.resolvers=new Set;for(let t of e)t();for(let e of t)e()}}schedule(e){return this.tasks.add(e),this.pending||(this.pending=!0,this.scheduler(this.flush)),new Promise(e=>this.resolvers.add(e))}},Ds=new Es(e=>{typeof requestAnimationFrame==`function`?requestAnimationFrame(e):e()}),Os=new Es(e=>setTimeout(e,50)),ks=new Map,As=ks.clear.bind(ks);function js(e,t=!1){if(!t)return Ms(e);let n=ks.get(e);return n||(n=Ms(e),ks.set(e,n),Os.schedule(As),n)}function Ms(e){return _o(e).getComputedStyle(e)}function Ns(e,t=js(e,!0)){return t.position===`fixed`||t.position===`sticky`}function Ps(e,t=js(e,!0)){let n=/(auto|scroll|overlay)/;return[`overflow`,`overflowX`,`overflowY`].some(e=>{let r=t[e];return typeof r==`string`&&n.test(r)})}var Fs={excludeElement:!0,escapeShadowDOM:!0};function Is(e,t=Fs){let{limit:n,excludeElement:r,escapeShadowDOM:i}=t,a=new Set;function o(t){if(n!=null&&a.size>=n||!t)return a;if(vo(t)&&t.scrollingElement!=null&&!a.has(t.scrollingElement))return a.add(t.scrollingElement),a;if(i&&jo(t))return o(t.host);if(!yo(t))return bo(t)?o(t.parentElement):a;if(a.has(t))return a;let s=js(t,!0);if(r&&t===e||Ps(t,s)&&a.add(t),Ns(t,s)){let{scrollingElement:e}=t.ownerDocument;return e&&a.add(e),a}return o(t.parentNode)}return e?o(e):a}function Ls(e,t=window.frameElement){let n={x:0,y:0,scaleX:1,scaleY:1};if(!e)return n;let r=Ho(e);for(;r;){if(r===t)return n;let e=mo(r),{x:i,y:a}=Rs(r,e);n.x+=e.left,n.y+=e.top,n.scaleX*=i,n.scaleY*=a,r=Ho(r)}return n}function Rs(e,t=mo(e)){let n=Math.round(t.width),r=Math.round(t.height);if(yo(e))return{x:n/e.offsetWidth,y:r/e.offsetHeight};let i=js(e,!0);return{x:(parseFloat(i.width)||n)/n,y:(parseFloat(i.height)||r)/r}}function zs(e){if(e===`none`)return null;let t=e.split(` `),n=parseFloat(t[0]),r=parseFloat(t[1]);return isNaN(n)&&isNaN(r)?null:{x:isNaN(n)?r:n,y:isNaN(r)?n:r}}function Bs(e){if(e===`none`)return null;let[t,n,r=`0`]=e.split(` `),i={x:parseFloat(t),y:parseFloat(n),z:parseInt(r,10)};return isNaN(i.x)&&isNaN(i.y)?null:{x:isNaN(i.x)?0:i.x,y:isNaN(i.y)?0:i.y,z:isNaN(i.z)?0:i.z}}function Vs(e){let{scale:t,transform:n,translate:r}=e,i=zs(t),a=Bs(r),o=Hs(n);if(!o&&!i&&!a)return null;let s={x:i?.x??1,y:i?.y??1},c={x:a?.x??0,y:a?.y??0},l={x:o?.x??0,y:o?.y??0,scaleX:o?.scaleX??1,scaleY:o?.scaleY??1};return{x:c.x+l.x,y:c.y+l.y,z:a?.z??0,scaleX:s.x*l.scaleX,scaleY:s.y*l.scaleY}}function Hs(e){if(e.startsWith(`matrix3d(`)){let t=e.slice(9,-1).split(/, /);return{x:+t[12],y:+t[13],scaleX:+t[0],scaleY:+t[5]}}if(e.startsWith(`matrix(`)){let t=e.slice(7,-1).split(/, /);return{x:+t[4],y:+t[5],scaleX:+t[0],scaleY:+t[3]}}return null}var Us=(e=>(e[e.Idle=0]=`Idle`,e[e.Forward=1]=`Forward`,e[e.Reverse=-1]=`Reverse`,e))(Us||{}),Ws={x:.2,y:.2},Gs={x:10,y:10};function Ks(e,t,n,r=25,i=Ws,a=Gs){let{x:o,y:s}=t,{rect:c,isTop:l,isBottom:u,isLeft:d,isRight:f}=ws(e),p=Ls(e),m=Vs(js(e,!0)),h=m!==null&&m?.scaleX<0,g=m!==null&&m?.scaleY<0,_=new Nr(c.left*p.scaleX+p.x,c.top*p.scaleY+p.y,c.width*p.scaleX,c.height*p.scaleY),v={x:0,y:0},y={x:0,y:0},b={height:_.height*i.y,width:_.width*i.x};return b.height>0&&(!l||g&&!u)&&s<=_.top+b.height&&n?.y!==1&&o>=_.left-a.x&&o<=_.right+a.x?(v.y=g?1:-1,y.y=r*Math.abs((_.top+b.height-s)/b.height)):b.height>0&&(!u||g&&!l)&&s>=_.bottom-b.height&&n?.y!==-1&&o>=_.left-a.x&&o<=_.right+a.x&&(v.y=g?-1:1,y.y=r*Math.abs((_.bottom-b.height-s)/b.height)),b.width>0&&(!f||h&&!d)&&o>=_.right-b.width&&n?.x!==-1&&s>=_.top-a.y&&s<=_.bottom+a.y?(v.x=h?-1:1,y.x=r*Math.abs((_.right-b.width-o)/b.width)):b.width>0&&(!d||h&&!f)&&o<=_.left+b.width&&n?.x!==1&&s>=_.top-a.y&&s<=_.bottom+a.y&&(v.x=h?1:-1,y.x=r*Math.abs((_.left+b.width-o)/b.width)),{direction:v,speed:y}}function qs(e,{block:t=`nearest`,inline:n=`nearest`}={}){if(!yo(e))return;let r=Is(e),i=[];for(let a of r){if(!yo(a))continue;let{top:r,left:o}=Ys(e,a),s=r,c=o;for(let e of i)s-=e.scrollTop,c-=e.scrollLeft;if(t!==`none`){let n=s<a.scrollTop;n!==s+e.offsetHeight>a.scrollTop+a.clientHeight&&(a.scrollTop=t===`center`?s-a.clientHeight/2+e.offsetHeight/2:n?s:s+e.offsetHeight-a.clientHeight)}if(n!==`none`){let t=c<a.scrollLeft;t!==c+e.offsetWidth>a.scrollLeft+a.clientWidth&&(a.scrollLeft=n===`center`?c-a.clientWidth/2+e.offsetWidth/2:t?c:c+e.offsetWidth-a.clientWidth)}i.push(a)}}function Js(e){let t=0,n=0,r=e;for(;r;){t+=r.offsetTop,n+=r.offsetLeft;let e=r.offsetParent;if(!yo(e))break;t+=e.clientTop,n+=e.clientLeft,r=e}return{top:t,left:n}}function Ys(e,t){let n=Js(e),r=Js(t);return{top:n.top-r.top-t.clientTop,left:n.left-r.left-t.clientLeft}}function Xs(e,t,n){let{scaleX:r,scaleY:i,x:a,y:o}=t,s=e.left+a+(1-r)*parseFloat(n),c=e.top+o+(1-i)*parseFloat(n.slice(n.indexOf(` `)+1)),l=r?e.width*r:e.width,u=i?e.height*i:e.height;return{width:l,height:u,top:c,right:s+l,bottom:c+u,left:s}}function Zs(e,t,n){let{scaleX:r,scaleY:i,x:a,y:o}=t,s=e.left-a-(1-r)*parseFloat(n),c=e.top-o-(1-i)*parseFloat(n.slice(n.indexOf(` `)+1)),l=r?e.width/r:e.width,u=i?e.height/i:e.height;return{width:l,height:u,top:c,right:s+l,bottom:c+u,left:s}}function Qs({element:e,keyframes:t,options:n}){return e.animate(t,n).finished}function $s(e,t=js(e).translate,n=!0){if(n){let t=po(e,e=>`translate`in e);if(t){let{translate:e=``}=t[0];if(typeof e==`string`){let t=Bs(e);if(t)return t}}}if(t){let e=Bs(t);if(e)return e}return{x:0,y:0,z:0}}var ec=new Es(e=>setTimeout(e,0)),tc=new Map,nc=tc.clear.bind(tc);function rc(e){let t=e.ownerDocument,n=tc.get(t);if(n)return n;n=t.getAnimations(),tc.set(t,n),ec.schedule(nc);let r=n.filter(t=>fo(t.effect)&&t.effect.target===e);return tc.set(e,r),n}function ic(e,t){let n=rc(e).filter(e=>{if(fo(e.effect)){let{target:n}=e.effect;if((n&&t.isValidTarget?.call(t,n))??!0)return e.effect.getKeyframes().some(e=>{for(let n of t.properties)if(e[n])return!0})}}).map(e=>{let{effect:t,currentTime:n}=e,r=t?.getComputedTiming().duration;if(!(e.pending||e.playState===`finished`)&&typeof r==`number`&&typeof n==`number`&&n<r)return e.currentTime=r,()=>{e.currentTime=n}});if(n.length>0)return()=>n.forEach(e=>e?.())}var ac=class extends Nr{constructor(e,t={}){let{frameTransform:n=Ls(e),ignoreTransforms:r,getBoundingClientRect:i=mo}=t,a=ic(e,{properties:[`transform`,`translate`,`scale`,`width`,`height`],isValidTarget:t=>(t!==e||ko())&&t.contains(e)}),o=i(e),{top:s,left:c,width:l,height:u}=o,d,f=js(e),p=Vs(f),m={x:p?.scaleX??1,y:p?.scaleY??1},h=oc(e,f);a?.(),p&&(d=Zs(o,p,f.transformOrigin),(r||h)&&(s=d.top,c=d.left,l=d.width,u=d.height));let g={width:d?.width??l,height:d?.height??u};if(h&&!r&&d){let e=Xs(d,h,f.transformOrigin);s=e.top,c=e.left,l=e.width,u=e.height,m.x=h.scaleX,m.y=h.scaleY}n&&(r||(c*=n.scaleX,l*=n.scaleX,s*=n.scaleY,u*=n.scaleY),c+=n.x,s+=n.y),super(c,s,l,u),this.scale=m,this.intrinsicWidth=g.width,this.intrinsicHeight=g.height}};function oc(e,t){let n=e.getAnimations();if(!n.length)return null;let r,i,a,o=!1;for(let e of n){if(e.playState!==`running`)continue;let t=fo(e.effect)?e.effect.getKeyframes():[],n=t[t.length-1];if(!n)continue;let{transform:s,translate:c,scale:l}=n;typeof s==`string`&&s&&(r=s,o=!0),typeof c==`string`&&c&&(i=c,o=!0),typeof l==`string`&&l&&(a=l,o=!0)}return o?Vs({transform:r??t.transform,translate:i??t.translate,scale:a??t.scale}):null}function sc(e){return`style`in e&&typeof e.style==`object`&&e.style!==null&&`setProperty`in e.style&&`removeProperty`in e.style&&typeof e.style.setProperty==`function`&&typeof e.style.removeProperty==`function`}var cc=class{constructor(e){this.element=e,this.initial=new Map}set(e,t=``){let{element:n}=this;if(sc(n))for(let[r,i]of Object.entries(e)){let e=`${t}${r}`;this.initial.has(e)||this.initial.set(e,n.style.getPropertyValue(e)),n.style.setProperty(e,typeof i==`string`?i:`${i}px`)}}remove(e,t=``){let{element:n}=this;if(sc(n))for(let r of e){let e=`${t}${r}`;n.style.removeProperty(e)}}reset(){let{element:e}=this;if(sc(e)){for(let[t,n]of this.initial)e.style.setProperty(t,n);e.getAttribute(`style`)===``&&e.removeAttribute(`style`)}}};function lc(e){return e?e instanceof _o(e).Element||go(e)&&e.nodeType===Node.ELEMENT_NODE:!1}function uc(e){if(!e)return!1;let{KeyboardEvent:t}=_o(e.target);return e instanceof t}function dc(e){if(!e)return!1;let{PointerEvent:t}=_o(e.target);return e instanceof t}function fc(e){if(!lc(e))return!1;let{tagName:t}=e;return t===`INPUT`||t===`TEXTAREA`||pc(e)}function pc(e){return e.hasAttribute(`contenteditable`)&&e.getAttribute(`contenteditable`)!==`false`}var mc={};function hc(e){let t=mc[e]==null?0:mc[e]+1;return mc[e]=t,`${e}-${t}`}var gc=({dragOperation:e,droppable:t})=>{let n=e.position.current;if(!n)return null;let{id:r}=t;return t.shape&&t.shape.containsPoint(n)?{id:r,value:1/Mr.distance(t.shape.center,n),type:ba.PointerIntersection,priority:ya.High}:null},_c=({dragOperation:e,droppable:t})=>{let{shape:n}=e;if(!t.shape||!n?.current)return null;let r=n.current.intersectionArea(t.shape);if(r){let{position:i}=e,a=Mr.distance(t.shape.center,i.current),o=r/(n.current.area+t.shape.area-r)/a;return{id:t.id,value:o,type:ba.ShapeIntersection,priority:ya.Normal}}return null},vc=e=>gc(e)??_c(e),yc=e=>{let{dragOperation:t,droppable:n}=e,{shape:r,position:i}=t;if(!n.shape)return null;let a=r?Nr.from(r.current.boundingRectangle).corners:void 0,o=Nr.from(n.shape.boundingRectangle).corners.reduce((e,t,n)=>e+Mr.distance(Mr.from(t),a?.[n]??i.current),0)/4;return{id:n.id,value:1/o,type:ba.Collision,priority:ya.Normal}},bc=Object.create,xc=Object.defineProperty,Sc=Object.defineProperties,Cc=Object.getOwnPropertyDescriptor,wc=Object.getOwnPropertyDescriptors,Tc=Object.getOwnPropertySymbols,Ec=Object.prototype.hasOwnProperty,Dc=Object.prototype.propertyIsEnumerable,Oc=(e,t)=>(t=Symbol[e])?t:Symbol.for(`Symbol.`+e),kc=e=>{throw TypeError(e)},Ac=(e,t,n)=>t in e?xc(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,jc=(e,t)=>{for(var n in t||={})Ec.call(t,n)&&Ac(e,n,t[n]);if(Tc)for(var n of Tc(t))Dc.call(t,n)&&Ac(e,n,t[n]);return e},Mc=(e,t)=>Sc(e,wc(t)),Nc=(e,t)=>xc(e,`name`,{value:t,configurable:!0}),Pc=(e,t)=>{var n={};for(var r in e)Ec.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);if(e!=null&&Tc)for(var r of Tc(e))t.indexOf(r)<0&&Dc.call(e,r)&&(n[r]=e[r]);return n},Fc=e=>[,,,bc(e?.[Oc(`metadata`)]??null)],Ic=[`class`,`method`,`getter`,`setter`,`accessor`,`field`,`value`,`get`,`set`],Lc=e=>e!==void 0&&typeof e!=`function`?kc(`Function expected`):e,Rc=(e,t,n,r,i)=>({kind:Ic[e],name:t,metadata:r,addInitializer:e=>n._?kc(`Already initialized`):i.push(Lc(e||null))}),zc=(e,t)=>Ac(t,Oc(`metadata`),e[3]),Bc=(e,t,n,r)=>{for(var i=0,a=e[t>>1],o=a&&a.length;i<o;i++)t&1?a[i].call(n):r=a[i].call(n,r);return r},Vc=(e,t,n,r,i,a)=>{var o,s,c,l,u,d=t&7,f=!!(t&8),p=!!(t&16),m=d>3?e.length+1:d?f?1:2:0,h=Ic[d+5],g=d>3&&(e[m-1]=[]),_=e[m]||(e[m]=[]),v=d&&(!p&&!f&&(i=i.prototype),d<5&&(d>3||!p)&&Cc(d<4?i:{get[n](){return Y(this,a)},set[n](e){return Wc(this,a,e)}},n));d?p&&d<4&&Nc(a,(d>2?`set `:d>1?`get `:``)+n):Nc(i,n);for(var y=r.length-1;y>=0;y--)l=Rc(d,n,c={},e[3],_),d&&(l.static=f,l.private=p,u=l.access={has:p?e=>Uc(i,e):e=>n in e},d^3&&(u.get=p?e=>(d^1?Y:Gc)(e,i,d^4?a:v.get):e=>e[n]),d>2&&(u.set=p?(e,t)=>Wc(e,i,t,d^4?a:v.set):(e,t)=>e[n]=t)),s=(0,r[y])(d?d<4?p?a:v[h]:d>4?void 0:{get:v.get,set:v.set}:i,l),c._=1,d^4||s===void 0?Lc(s)&&(d>4?g.unshift(s):d?p?a=s:v[h]=s:i=s):typeof s!=`object`||!s?kc(`Object expected`):(Lc(o=s.get)&&(v.get=o),Lc(o=s.set)&&(v.set=o),Lc(o=s.init)&&g.unshift(o));return d||zc(e,i),v&&xc(i,n,v),p?d^4?a:v:i},Hc=(e,t,n)=>t.has(e)||kc(`Cannot `+n),Uc=(e,t)=>Object(t)===t?e.has(t):kc(`Cannot use the "in" operator on this value`),Y=(e,t,n)=>(Hc(e,t,`read from private field`),n?n.call(e):t.get(e)),X=(e,t,n)=>t.has(e)?kc(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),Wc=(e,t,n,r)=>(Hc(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),Gc=(e,t,n)=>(Hc(e,t,`access private method`),n),Kc={role:`button`,roleDescription:`draggable`},qc=`dnd-kit-description`,Jc=`dnd-kit-announcement`,Yc={draggable:`To pick up a draggable item, press the space bar. While dragging, use the arrow keys to move the item in a given direction. Press space again to drop the item in its new position, or press escape to cancel.`},Xc={dragstart({operation:{source:e}}){if(e)return`Picked up draggable item ${e.id}.`},dragover({operation:{source:e,target:t}}){if(e&&e.id!==t?.id)return t?`Draggable item ${e.id} was moved over droppable target ${t.id}.`:`Draggable item ${e.id} is no longer over a droppable target.`},dragend({operation:{source:e,target:t},canceled:n}){if(e)return n?`Dragging was cancelled. Draggable item ${e.id} was dropped.`:t?`Draggable item ${e.id} was dropped over droppable target ${t.id}`:`Draggable item ${e.id} was dropped.`}};function Zc(e){let t=e.tagName.toLowerCase();return[`input`,`select`,`textarea`,`a`,`button`].includes(t)}function Qc(e,t){let n=document.createElement(`div`);return n.id=e,n.style.setProperty(`display`,`none`),n.textContent=t,n}function $c(e){let t=document.createElement(`div`);return t.id=e,t.setAttribute(`role`,`status`),t.setAttribute(`aria-live`,`polite`),t.setAttribute(`aria-atomic`,`true`),t.style.setProperty(`position`,`fixed`),t.style.setProperty(`width`,`1px`),t.style.setProperty(`height`,`1px`),t.style.setProperty(`margin`,`-1px`),t.style.setProperty(`border`,`0`),t.style.setProperty(`padding`,`0`),t.style.setProperty(`overflow`,`hidden`),t.style.setProperty(`clip`,`rect(0 0 0 0)`),t.style.setProperty(`clip-path`,`inset(100%)`),t.style.setProperty(`white-space`,`nowrap`),t}var el=[`dragover`,`dragmove`],tl=class extends xi{constructor(e,t){super(e);let{id:n,idPrefix:{description:r=qc,announcement:i=Jc}={},announcements:a=Xc,screenReaderInstructions:o=Yc,debounce:s=500}=t??{},c=n?`${r}-${n}`:hc(r),l=n?`${i}-${n}`:hc(i),u,d,f,p,m=(e=p)=>{f&&e&&f?.nodeValue!==e&&(f.nodeValue=e)},h=()=>Ds.schedule(m),g=nl(h,s),_=Object.entries(a).map(([e,t])=>this.manager.monitor.addEventListener(e,(n,r)=>{let i=f;if(!i)return;let a=t?.(n,r);a&&i.nodeValue!==a&&(p=a,el.includes(e)?g():(h(),g.cancel()))})),v=()=>{let e=[];u?.isConnected||(u=Qc(c,o.draggable),e.push(u)),d?.isConnected||(d=$c(l),f=document.createTextNode(``),d.appendChild(f),e.push(d)),e.length>0&&document.body.append(...e)},y=new Set;function b(){for(let e of y)e()}this.registerEffect(()=>{y.clear();for(let e of this.manager.registry.draggables.value){let t=e.handle??e.element;if(t){(!u||!d)&&y.add(v),(!Zc(t)||ko())&&!t.hasAttribute(`tabindex`)&&y.add(()=>t.setAttribute(`tabindex`,`0`)),!t.hasAttribute(`role`)&&t.tagName.toLowerCase()!==`button`&&y.add(()=>t.setAttribute(`role`,Kc.role)),t.hasAttribute(`aria-roledescription`)||y.add(()=>t.setAttribute(`aria-roledescription`,Kc.roleDescription)),t.hasAttribute(`aria-describedby`)||y.add(()=>t.setAttribute(`aria-describedby`,c));for(let n of[`aria-pressed`,`aria-grabbed`]){let r=String(e.isDragging);t.getAttribute(n)!==r&&y.add(()=>t.setAttribute(n,r))}let n=String(e.disabled);t.getAttribute(`aria-disabled`)!==n&&y.add(()=>t.setAttribute(`aria-disabled`,n))}}y.size>0&&Ds.schedule(b)}),this.destroy=()=>{super.destroy(),u?.remove(),d?.remove(),_.forEach(e=>e())}}};function nl(e,t){let n,r=()=>{clearTimeout(n),n=setTimeout(e,t)};return r.cancel=()=>clearTimeout(n),r}var rl=new Map,il,al,ol,sl,cl,ll,ul,dl,fl,pl,ml,hl,gl,_l=class extends (cl=Si,sl=[V],ol=[H],al=[H],il=[H],cl){constructor(e,t){super(e,t),Bc(ul,5,this),X(this,fl),X(this,ll,new Set),X(this,dl,Bc(ul,8,this,new Set)),Bc(ul,11,this),this.registerEffect(Gc(this,fl,pl))}register(e){return Y(this,ll).add(e),()=>{Y(this,ll).delete(e)}}addRoot(e){return B(()=>{let t=new Set(this.additionalRoots);t.add(e),this.additionalRoots=t}),()=>{B(()=>{let t=new Set(this.additionalRoots);t.delete(e),this.additionalRoots=t})}}get sourceRoot(){let{source:e}=this.manager.dragOperation;return Mo(e?.element??null)}get targetRoot(){let{target:e}=this.manager.dragOperation;return Mo(e?.element??null)}get roots(){let{status:e}=this.manager.dragOperation;if(e.initializing||e.initialized){let e=[this.sourceRoot,this.targetRoot].filter(e=>e!=null);return new Set([...e,...this.additionalRoots])}return new Set}};ul=Fc(cl),ll=new WeakMap,dl=new WeakMap,fl=new WeakSet,pl=function(){let{roots:e}=this,t=[];for(let n of e)for(let e of Y(this,ll))t.push(Gc(this,fl,ml).call(this,n,e));return()=>{for(let e of t)e()}},ml=function(e,t){let n=rl.get(e);n||(n=new Map,rl.set(e,n));let r=n.get(t);if(!r){let i=vo(e)?Gc(this,fl,hl).call(this,e,n,t):Gc(this,fl,gl).call(this,e,n,t);if(!i)return()=>{};r=i,n.set(t,r)}r.refCount++;let i=!1;return()=>{i||(i=!0,r.refCount--,r.refCount===0&&r.cleanup())}},hl=function(e,t,n){let r=e.createElement(`style`),{nonce:i}=this.options??{};i&&r.setAttribute(`nonce`,i),r.textContent=n,e.head.prepend(r);let a=new MutationObserver(t=>{for(let n of t)for(let t of Array.from(n.removedNodes))if(t===r){e.head.prepend(r);return}});return a.observe(e.head,{childList:!0}),{refCount:0,cleanup:()=>{a.disconnect(),r.remove(),t.delete(n),t.size===0&&rl.delete(e)}}},gl=function(e,t,n){`adoptedStyleSheets`in e&&Array.isArray(e.adoptedStyleSheets);let{CSSStyleSheet:r}=e.ownerDocument.defaultView??{};if(!r)return null;let i=new r;return i.replaceSync(n),e.adoptedStyleSheets.push(i),{refCount:0,cleanup:()=>{if(jo(e)&&e.host?.isConnected){let t=e.adoptedStyleSheets.indexOf(i);t!==-1&&e.adoptedStyleSheets.splice(t,1)}t.delete(n),t.size===0&&rl.delete(e)}}},Vc(ul,4,`additionalRoots`,sl,_l,dl),Vc(ul,2,`sourceRoot`,ol,_l),Vc(ul,2,`targetRoot`,al,_l),Vc(ul,2,`roots`,il,_l),zc(ul,_l),_l.configure=hi(_l);var vl=_l,yl=class extends xi{constructor(e,t){super(e,t),this.manager=e;let{cursor:n=`grabbing`}=t??{},r=e.registry.plugins.get(vl)?.register(`* { cursor: ${n} !important; }`);if(r){let e=this.destroy.bind(this);this.destroy=()=>{r(),e()}}}},bl=`data-dnd-`,xl=`${bl}dropping`,Sl=`--dnd-`,Cl=`${bl}dragging`,wl=`${bl}placeholder`,Tl=[Cl,wl,`popover`,`aria-pressed`,`aria-grabbing`],El=[`view-transition-name`],Dl=`
  :is(:root,:host) [${Cl}] {
    position: fixed !important;
    pointer-events: none !important;
    touch-action: none;
    z-index: calc(infinity);
    will-change: translate;
    top: var(${Sl}top, 0px) !important;
    left: var(${Sl}left, 0px) !important;
    right: unset !important;
    bottom: unset !important;
    width: var(${Sl}width, auto);
    max-width: var(${Sl}width, auto);
    height: var(${Sl}height, auto);
    max-height: var(${Sl}height, auto);
    transform: var(${Sl}transform, none) !important;
    transition: var(${Sl}transition) !important;
  }

  :is(:root,:host) [${wl}] {
    transition: none;
  }

  :is(:root,:host) [${wl}='hidden'] {
    visibility: hidden;
  }

  [${Cl}] * {
    pointer-events: none !important;
  }

  [${Cl}]:not([${xl}]) {
    translate: var(${Sl}translate) !important;
  }

  [${Cl}][style*='${Sl}scale'] {
    scale: var(${Sl}scale) !important;
    transform-origin: var(${Sl}transform-origin) !important;
  }

  @layer dnd-kit {
    :where([${Cl}][popover]) {
      overflow: visible;
      background: unset;
      border: unset;
      margin: unset;
      padding: unset;
      color: inherit;

      &:is(input, button) {
        border: revert;
        background: revert;
      }
    }
  }
  [${Cl}]::backdrop, [${bl}overlay]:not([${Cl}]) {
    display: none;
    visibility: hidden;
  }
`.replace(/\n+/g,` `).replace(/\s+/g,` `).trim();function Ol(e,t=`hidden`){return B(()=>{let{element:n,manager:r}=e;if(!n||!r)return;let i=kl(n,r.registry.droppables),a=[],o=Po(n),{remove:s}=o;return Al(i,o,a),jl(o,t),o.remove=()=>{a.forEach(e=>e()),s.call(o)},o})}function kl(e,t){let n=new Map;for(let r of t)if(r.element&&(e===r.element||e.contains(r.element))){let e=`${bl}${hc(`dom-id`)}`;r.element.setAttribute(e,``),n.set(r,e)}return n}function Al(e,t,n){for(let[r,i]of e){if(!r.element)continue;let e=`[${i}]`,a=t.matches(e)?t:t.querySelector(e);if(r.element.removeAttribute(i),!a)continue;let o=r.element;r.proxy=a,a.removeAttribute(i),zo.set(o,a),n.push(()=>{zo.delete(o),r.proxy=void 0})}}function jl(e,t=`hidden`){e.setAttribute(`inert`,`true`),e.setAttribute(`tab-index`,`-1`),e.setAttribute(`aria-hidden`,`true`),e.setAttribute(wl,t)}function Ml(e,t){return e===t||Ho(e)===Ho(t)}function Nl(e){let{target:t}=e;`newState`in e&&e.newState===`closed`&&lc(t)&&t.hasAttribute(`popover`)&&requestAnimationFrame(()=>Ss(t))}function Pl(e){return e.tagName===`TR`}function Fl(e,t,n){let r=new MutationObserver(r=>{let i=!1;for(let n of r){if(n.target!==e){i=!0;continue}if(n.type!==`attributes`)continue;let r=n.attributeName;if(r.startsWith(`aria-`)||Tl.includes(r))continue;let a=e.getAttribute(r);if(r===`style`){if(sc(e)&&sc(t)){let n=e.style;for(let e of Array.from(t.style))n.getPropertyValue(e)===``&&t.style.removeProperty(e);for(let e of Array.from(n)){if(El.includes(e)||e.startsWith(Sl))continue;let r=n.getPropertyValue(e);t.style.setProperty(e,r)}}}else a===null?t.removeAttribute(r):t.setAttribute(r,a)}i&&n&&t.replaceChildren(...e.cloneNode(!0).childNodes)});return r.observe(e,{attributes:!0,subtree:!0,childList:!0}),r}function Il(e,t,n){let r=new MutationObserver(r=>{for(let i of r)if(i.addedNodes.length!==0)for(let r of Array.from(i.addedNodes)){if(r.contains(e)&&e.nextElementSibling!==t){e.insertAdjacentElement(`afterend`,t),Ss(n);return}if(r.contains(t)&&t.previousElementSibling!==e){t.insertAdjacentElement(`beforebegin`,e),Ss(n);return}}e.isConnected&&t.isConnected&&e.nextElementSibling!==t&&(e.insertAdjacentElement(`afterend`,t),Ss(n))});return r.observe(e.ownerDocument.body,{childList:!0,subtree:!0}),r}function Ll(e){return new ResizeObserver(()=>{var t;let n=new ac(e.placeholder,{frameTransform:e.frameTransform,ignoreTransforms:!0}),r=e.transformOrigin??{x:1,y:1},i=(e.width-n.width)*r.x+e.delta.x,a=(e.height-n.height)*r.y+e.delta.y,o=Ao();if(e.styles.set({width:n.width-e.widthOffset,height:n.height-e.heightOffset,top:e.top+a+o.y,left:e.left+i+o.x},Sl),(t=e.getElementMutationObserver())==null||t.takeRecords(),Pl(e.element)&&Pl(e.placeholder)){let t=Array.from(e.element.cells),n=Array.from(e.placeholder.cells);e.getSavedCellWidths()||e.setSavedCellWidths(t.map(e=>e.style.width));for(let[e,r]of t.entries()){let t=n[e];r.style.width=`${t.getBoundingClientRect().width}px`}}let s=e.getTranslate()??{x:0,y:0},c=e.left+i+o.x+s.x,l=e.top+a+o.y+s.y,u=n.width-e.widthOffset,d=n.height-e.heightOffset,f=e.frameTransform;e.dragOperation.shape=new Nr(c*f.scaleX+f.x,l*f.scaleY+f.y,u*f.scaleX,d*f.scaleY)})}var Rl=250,zl=`ease`;function Bl(e){var t;let{animation:n}=e;if(typeof n==`function`){let t=n({source:e.source,element:e.element,feedbackElement:e.feedbackElement,placeholder:e.placeholder,translate:e.translate,moved:e.moved});Promise.resolve(t).then(()=>{e.cleanup(),requestAnimationFrame(e.restoreFocus)});return}let{duration:r=Rl,easing:i=zl}=n??{};Ss(e.feedbackElement);let[,a]=po(e.feedbackElement,e=>`translate`in e)??[];a?.pause();let o=e.placeholder??e.element,s={frameTransform:Ml(e.feedbackElement,o)?null:void 0},c=new ac(e.feedbackElement,s),l=Bs(js(e.feedbackElement).translate)??e.translate,u=new ac(o,s),d=Nr.delta(c,u,e.alignment),f={x:l.x-d.x,y:l.y-d.y},p=Math.round(c.intrinsicHeight)===Math.round(u.intrinsicHeight)?{}:{minHeight:[`${c.intrinsicHeight}px`,`${u.intrinsicHeight}px`],maxHeight:[`${c.intrinsicHeight}px`,`${u.intrinsicHeight}px`]},m=Math.round(c.intrinsicWidth)===Math.round(u.intrinsicWidth)?{}:{minWidth:[`${c.intrinsicWidth}px`,`${u.intrinsicWidth}px`],maxWidth:[`${c.intrinsicWidth}px`,`${u.intrinsicWidth}px`]};e.styles.set({transition:e.transition},Sl),e.feedbackElement.setAttribute(xl,``),(t=e.getElementMutationObserver())==null||t.takeRecords(),Qs({element:e.feedbackElement,keyframes:Mc(jc(jc({},p),m),{translate:[`${l.x}px ${l.y}px 0`,`${f.x}px ${f.y}px 0`]}),options:{duration:No(_o(e.feedbackElement))?0:e.moved||e.feedbackElement!==e.element?r:0,easing:i}}).then(()=>{e.feedbackElement.removeAttribute(xl),a?.finish(),e.cleanup(),requestAnimationFrame(e.restoreFocus)})}var Vl,Hl,Ul,Wl,Gl,Kl,ql,Jl=class extends (Hl=xi,Vl=[V],Hl){constructor(e,t){super(e,t),X(this,Gl),X(this,Wl,Bc(Ul,8,this)),Bc(Ul,11,this),this.state={initial:{},current:{}};let n=e.registry.plugins.get(vl),r=n?.register(Dl);if(r){let e=this.destroy.bind(this);this.destroy=()=>{r(),e()}}this.registerEffect(Gc(this,Gl,Kl).bind(this,n)),this.registerEffect(Gc(this,Gl,ql))}};Ul=Fc(Hl),Wl=new WeakMap,Gl=new WeakSet,Kl=function(e){let{overlay:t}=this;if(!t||!e)return;let n=Mo(t);if(n)return e.addRoot(n)},ql=function(){let{state:e,manager:t,options:n}=this,{dragOperation:r}=t,{position:i,source:a,status:o}=r;if(o.idle){e.current={},e.initial={};return}if(!a)return;let{element:s}=a,c=a.pluginConfig(Jl),l=c?.feedback??n?.feedback??`default`,u=typeof l==`function`?l(a,t):l;if(!s||u===`none`||!o.initialized||o.initializing)return;let{initial:d}=e,f=this.overlay??s,p=Ls(f),m=Ls(s),h=!Ml(s,f),g=new ac(s,{frameTransform:h?m:null,ignoreTransforms:!h}),_={x:m.scaleX/p.scaleX,y:m.scaleY/p.scaleY},{width:v,height:y,top:b,left:x}=g;h&&(v/=_.x,y/=_.y);let S=new cc(f),C=js(s),{transition:w,translate:T,boxSizing:E,paddingBlockStart:D,paddingBlockEnd:O,paddingInlineStart:k,paddingInlineEnd:A,borderInlineStartWidth:ee,borderInlineEndWidth:te,borderBlockStartWidth:ne,borderBlockEndWidth:re}=C,ie=w.split(`,`).filter(e=>!/^\s*(transform|translate|scale)\b/.test(e)).join(`,`),ae=Vs(C),oe=C.transform,se=u===`clone`,ce=E===`content-box`,j=ce?parseInt(k)+parseInt(A)+parseInt(ee)+parseInt(te):0,M=ce?parseInt(D)+parseInt(O)+parseInt(ne)+parseInt(re):0,le=u!==`move`&&!this.overlay?Ol(a,se?`clone`:`hidden`):null,ue=B(()=>uc(t.dragOperation.activatorEvent));if(!d.translate){if(this.overlay&&ae)d.translate={x:ae.x,y:ae.y};else if(T!==`none`){let e=Bs(T);e&&(d.translate=e)}}if(!d.transformOrigin){let e=B(()=>i.current),t=x+(ae?.x??0),n=b+(ae?.y??0);d.transformOrigin={x:(e.x-t*p.scaleX-p.x)/(v*p.scaleX),y:(e.y-n*p.scaleY-p.y)/(y*p.scaleY)}}let{transformOrigin:de}=d,fe=b*p.scaleY+p.y,pe=x*p.scaleX+p.x;if(!d.coordinates&&(d.coordinates={x:pe,y:fe},_.x!==1||_.y!==1)){let{scaleX:e,scaleY:t}=m,{x:n,y:r}=de;d.coordinates.x+=(v*e-v)*n,d.coordinates.y+=(y*t-y)*r}d.dimensions||={width:v,height:y},d.frameTransform||=p;let me={x:d.coordinates.x-pe,y:d.coordinates.y-fe},he={width:(d.dimensions.width*d.frameTransform.scaleX-v*p.scaleX)*de.x,height:(d.dimensions.height*d.frameTransform.scaleY-y*p.scaleY)*de.y},ge={x:me.x/p.scaleX+he.width,y:me.y/p.scaleY+he.height},_e={left:x+ge.x,top:b+ge.y};f.setAttribute(Cl,`true`);let ve=B(()=>r.transform),ye=d.translate??{x:0,y:0},be=ve.x*p.scaleX+ye.x,xe=ve.y*p.scaleY+ye.y,Se=Ao();S.set({width:v-j,height:y-M,top:_e.top+Se.y,left:_e.left+Se.x,translate:`${be}px ${xe}px 0`,transform:this.overlay?`none`:oe,transition:ie?`${ie}, translate 0ms linear`:`translate 0ms linear`,scale:h?`${_.x} ${_.y}`:``,"transform-origin":`${de.x*100}% ${de.y*100}%`},Sl),le&&(s.insertAdjacentElement(`afterend`,le),n?.rootElement&&(typeof n.rootElement==`function`?n.rootElement(a):n.rootElement).appendChild(s)),xs(f)&&(f.hasAttribute(`popover`)||f.setAttribute(`popover`,`manual`),Ss(f),f.addEventListener(`beforetoggle`,Nl));let Ce,we,Te,Ee=Ll({placeholder:le,element:s,feedbackElement:f,frameTransform:p,transformOrigin:de,width:v,height:y,top:b,left:x,widthOffset:j,heightOffset:M,delta:ge,styles:S,dragOperation:r,getTranslate:()=>e.current.translate,getElementMutationObserver:()=>Ce,getSavedCellWidths:()=>Te,setSavedCellWidths:e=>{Te=e}}),De=new ac(f);B(()=>r.shape=De);let Oe=_o(f),N=e=>{this.manager.actions.stop({event:e})},ke=No(Oe);ue&&Oe.addEventListener(`resize`,N),B(()=>a.status)===`idle`&&requestAnimationFrame(()=>a.status=`dragging`),le&&(Ee.observe(le),Ce=Fl(s,le,se),we=Il(s,le,f));let P=t.dragOperation.source?.id,Ae=()=>{if(!ue||P==null)return;let e=t.registry.draggables.get(P),n=e?.handle??e?.element;yo(n)&&n.focus()},je=()=>{if(Ce?.disconnect(),we?.disconnect(),Ee.disconnect(),Oe.removeEventListener(`resize`,N),xs(f)&&(f.removeEventListener(`beforetoggle`,Nl),f.removeAttribute(`popover`)),f.removeAttribute(Cl),S.reset(),Te&&Pl(s)){let e=Array.from(s.cells);for(let[t,n]of e.entries())n.style.width=Te[t]??``}a.status=`idle`;let t=e.current.translate!=null,n=r.status.dragging;le&&(!n&&t||le.parentElement!==f.parentElement)&&f.isConnected&&le.replaceWith(f),le?.remove()},Me=n?.dropAnimation,Ne=this,Pe=In(()=>{let{transform:t,status:i}=r;if((t.x||t.y||e.current.translate)&&i.dragging){let i=d.translate??{x:0,y:0},a={x:t.x/p.scaleX+i.x,y:t.y/p.scaleY+i.y},o=e.current.translate,s=B(()=>r.modifiers),c=B(()=>r.shape?.current),l=n?.keyboardTransition,u=ue&&!ke&&l!==null?`${l?.duration??250}ms ${l?.easing??`cubic-bezier(0.25, 1, 0.5, 1)`}`:`0ms linear`;if(S.set({transition:ie?`${ie}, translate ${u}`:`translate ${u}`,translate:`${a.x}px ${a.y}px 0`},Sl),Ce?.takeRecords(),c&&c!==De&&o&&!s.length){let e=Mr.delta(a,o);r.shape=Nr.from(c.boundingRectangle).translate(e.x*p.scaleX,e.y*p.scaleY)}else r.shape=new ac(f);e.current.translate=a}},function(){if(r.status.dropped){this.dispose(),a.status=`dropping`;let n=c?.dropAnimation===void 0?Ne.dropAnimation===void 0?Me:Ne.dropAnimation:c.dropAnimation,r=e.current.translate,i=r!=null;if(!r&&s!==f&&(r={x:0,y:0}),!r||n===null){je();return}t.renderer.rendering.then(()=>{Bl({source:a,element:s,feedbackElement:f,placeholder:le,translate:r,moved:i,transition:w,alignment:a.alignment,styles:S,animation:n??void 0,getElementMutationObserver:()=>Ce,cleanup:je,restoreFocus:Ae})})}});return()=>{je(),Pe()}},Vc(Ul,4,`overlay`,Vl,Jl,Wl),zc(Ul,Jl),Jl.configure=hi(Jl);var Yl=Jl,Xl=!0,Zl=!1,Ql,$l,eu=[V],tu=Us.Forward,nu,ru,iu;$l=(Ql=[V],Us.Reverse);var au=class{constructor(){X(this,ru,Bc(nu,8,this,Xl)),Bc(nu,11,this),X(this,iu,Bc(nu,12,this,Xl)),Bc(nu,15,this)}isLocked(e){return e===Us.Idle?!1:e==null?this[Us.Forward]===Xl&&this[Us.Reverse]===Xl:this[e]===Xl}unlock(e){e!==Us.Idle&&(this[e]=Zl)}};nu=Fc(null),ru=new WeakMap,iu=new WeakMap,Vc(nu,4,tu,eu,au,ru),Vc(nu,4,$l,Ql,au,iu),zc(nu,au);var ou=[Us.Forward,Us.Reverse],su=class{constructor(){this.x=new au,this.y=new au}isLocked(){return this.x.isLocked()&&this.y.isLocked()}},cu=class extends xi{constructor(e){super(e);let t=Jt(new su),n=null;this.signal=t,an(()=>{let{status:r}=e.dragOperation;if(!r.initialized){n=null,t.value=new su;return}let{delta:i}=e.dragOperation.position;if(n){let e={x:lu(i.x,n.x),y:lu(i.y,n.y)},r=t.peek();R(()=>{for(let t of Ur)for(let n of ou)e[t]===n&&r[t].unlock(n);t.value=r})}n=i})}get current(){return this.signal.peek()}};function lu(e,t){return Math.sign(e-t)}var uu,du,fu,pu,mu,hu,gu=class extends (du=Si,uu=[V],du){constructor(e){super(e),X(this,pu,Bc(fu,8,this,!1)),Bc(fu,11,this),X(this,mu),X(this,hu,()=>{if(!Y(this,mu))return;let{element:e,by:t}=Y(this,mu);t.y&&(e.scrollTop+=t.y),t.x&&(e.scrollLeft+=t.x)}),this.scroll=(e,t)=>{if(this.disabled)return!1;let n=this.getScrollableElements();if(!n)return Wc(this,mu,void 0),!1;let{position:r}=this.manager.dragOperation,i=r?.current;if(i){let{by:r}=e??{},a=r?{x:_u(r.x),y:_u(r.y)}:void 0,o=a?void 0:this.scrollIntentTracker.current;if(o?.isLocked())return!1;for(let e of n){let n=Ts(e,r);if(n.x||n.y){let{speed:n,direction:s}=Ks(e,i,a,t?.acceleration,t?.threshold);if(o)for(let e of Ur)o[e].isLocked(s[e])&&(n[e]=0,s[e]=0);if(s.x||s.y){let{x:t,y:i}=r??s,a=t*n.x,o=i*n.y;if(a||o){let t=Y(this,mu)?.by;if(this.autoScrolling&&t&&(t.x&&!a||t.y&&!o))continue;return Wc(this,mu,{element:e,by:{x:a,y:o}}),Ds.schedule(Y(this,hu)),!0}}}}}return Wc(this,mu,void 0),!1};let t=null,n=null,r=Nn(()=>{let{position:n,source:r}=e.dragOperation;if(!n)return null;let i=Lo(Mo(r?.element),n.current);return i&&(t=i),i??t}),i=Nn(()=>{let t=r.value,{documentElement:i}=xo(t);if(!t||t===i){let{target:t}=e.dragOperation,r=t?.element;if(r){let e=Is(r,{excludeElement:!1});return n=e,e}}if(t){let e=Is(t,{excludeElement:!1});return this.autoScrolling&&n&&e.size<n?.size?n:(n=e,e)}return n=null,null},Pn);this.getScrollableElements=()=>i.value,this.scrollIntentTracker=new cu(e),this.destroy=e.monitor.addEventListener(`dragmove`,t=>{!this.disabled&&!t.defaultPrevented&&uc(e.dragOperation.activatorEvent)&&t.by&&this.scroll({by:t.by})&&t.preventDefault()})}};fu=Fc(du),pu=new WeakMap,mu=new WeakMap,hu=new WeakMap,Vc(fu,4,`autoScrolling`,uu,gu,pu),zc(fu,gu);function _u(e){return e>0?Us.Forward:e<0?Us.Reverse:Us.Idle}var vu=new class{constructor(e){this.scheduler=e,this.pending=!1,this.tasks=new Set,this.resolvers=new Set,this.flush=()=>{let{tasks:e,resolvers:t}=this;this.pending=!1,this.tasks=new Set,this.resolvers=new Set;for(let t of e)t();for(let e of t)e()}}schedule(e){return this.tasks.add(e),this.pending||(this.pending=!0,this.scheduler(this.flush)),new Promise(e=>this.resolvers.add(e))}}(e=>{typeof requestAnimationFrame==`function`?requestAnimationFrame(e):e()}),yu=10,bu=class extends xi{constructor(e,t){super(e,t);let n=e.registry.plugins.get(gu);if(!n)throw Error(`AutoScroller plugin depends on Scroller plugin`);this.destroy=an(()=>{if(this.disabled)return;let{position:t,status:r}=e.dragOperation;if(r.dragging){let e={acceleration:this.options?.acceleration,threshold:typeof this.options?.threshold==`number`?{x:this.options.threshold,y:this.options.threshold}:this.options?.threshold};if(n.scroll(void 0,e)){n.autoScrolling=!0;let t=setInterval(()=>vu.schedule(()=>n.scroll(void 0,e)),yu);return()=>{clearInterval(t)}}n.autoScrolling=!1}})}};bu.configure=hi(bu);var xu=bu,Su={capture:!0,passive:!0},Cu,wu=class extends Si{constructor(e){super(e),X(this,Cu),this.handleScroll=()=>{Y(this,Cu)??Wc(this,Cu,setTimeout(()=>{this.manager.collisionObserver.forceUpdate(!1),Wc(this,Cu,void 0)},50))};let{dragOperation:t}=this.manager;this.destroy=an(()=>{if(t.status.dragging){let e=t.source?.element?.ownerDocument??document;return e.addEventListener(`scroll`,this.handleScroll,Su),()=>{e.removeEventListener(`scroll`,this.handleScroll,Su)}}})}};Cu=new WeakMap;var Tu=`* { user-select: none !important; -webkit-user-select: none !important; }`,Eu=class extends xi{constructor(e){super(e),this.manager=e;let t=e.registry.plugins.get(vl)?.register(Tu);if(this.destroy=an(()=>{let{dragOperation:e}=this.manager;if(e.status.initialized)return Du(),document.addEventListener(`selectionchange`,Du,{capture:!0}),()=>{document.removeEventListener(`selectionchange`,Du,{capture:!0})}}),t){let e=this.destroy.bind(this);this.destroy=()=>{t(),e()}}}};function Du(){var e;(e=document.getSelection())==null||e.removeAllRanges()}var Ou=Object.freeze({offset:10,keyboardCodes:{start:[`Space`,`Enter`],cancel:[`Escape`],end:[`Space`,`Enter`,`Tab`],up:[`ArrowUp`],down:[`ArrowDown`],left:[`ArrowLeft`],right:[`ArrowRight`]},preventActivation(e,t){let n=t.handle??t.element;return e.target!==n}}),ku,Au=class extends Ma{constructor(e,t){super(e),this.manager=e,this.options=t,X(this,ku,[]),this.listeners=new Vo,this.handleSourceKeyDown=(e,t,n)=>{if(this.disabled||e.defaultPrevented||!lc(e.target)||t.disabled)return;let{keyboardCodes:r=Ou.keyboardCodes,preventActivation:i=Ou.preventActivation}=n??{};r.start.includes(e.code)&&this.manager.dragOperation.status.idle&&(i?.(e,t)||this.handleStart(e,t,n))}}bind(e,t=this.options){return an(()=>{let n=e.handle??e.element,r=n=>{uc(n)&&this.handleSourceKeyDown(n,e,t)};if(n)return n.addEventListener(`keydown`,r),()=>{n.removeEventListener(`keydown`,r)}})}handleStart(e,t,n){let{element:r}=t;if(!r)throw Error(`Source draggable does not have an associated element`);e.preventDefault(),e.stopImmediatePropagation(),qs(r);let{center:i}=new ac(r);if(this.manager.actions.start({event:e,coordinates:{x:i.x,y:i.y},source:t}).signal.aborted)return this.cleanup();this.sideEffects();let a=xo(r),o=[this.listeners.bind(a,[{type:`keydown`,listener:e=>this.handleKeyDown(e,t,n),options:{capture:!0}}])];Y(this,ku).push(...o)}handleKeyDown(e,t,n){let{keyboardCodes:r=Ou.keyboardCodes}=n??{};if(Mu(e,[...r.end,...r.cancel])){e.preventDefault();let t=Mu(e,r.cancel);this.handleEnd(e,t);return}Mu(e,r.up)?this.handleMove(`up`,e):Mu(e,r.down)&&this.handleMove(`down`,e),Mu(e,r.left)?this.handleMove(`left`,e):Mu(e,r.right)&&this.handleMove(`right`,e)}handleEnd(e,t){this.manager.actions.stop({event:e,canceled:t}),this.cleanup()}handleMove(e,t){let{shape:n}=this.manager.dragOperation,r=t.shiftKey?5:1,i={x:0,y:0},a=this.options?.offset??Ou.offset;if(typeof a==`number`&&(a={x:a,y:a}),n){switch(e){case`up`:i={x:0,y:-a.y*r};break;case`down`:i={x:0,y:a.y*r};break;case`left`:i={x:-a.x*r,y:0};break;case`right`:i={x:a.x*r,y:0}}(i.x||i.y)&&(t.preventDefault(),this.manager.actions.move({event:t,by:i}))}}sideEffects(){let e=this.manager.registry.plugins.get(xu);e?.disabled===!1&&(e.disable(),Y(this,ku).push(()=>{e.enable()}))}cleanup(){Y(this,ku).forEach(e=>e()),Wc(this,ku,[])}destroy(){this.cleanup(),this.listeners.clear()}};ku=new WeakMap,Au.configure=hi(Au),Au.defaults=Ou;var ju=Au;function Mu(e,t){return t.includes(e.code)}var Nu,Pu=class extends Fa{constructor(){super(...arguments),X(this,Nu)}onEvent(e){switch(e.type){case`pointerdown`:Wc(this,Nu,Eo(e));break;case`pointermove`:if(!Y(this,Nu))return;let{x:t,y:n}=Eo(e),r={x:t-Y(this,Nu).x,y:n-Y(this,Nu).y},{tolerance:i}=this.options;if(i&&Vr(r,i)){this.abort();return}Vr(r,this.options.value)&&this.activate(e);break;case`pointerup`:this.abort()}}abort(){Wc(this,Nu,void 0)}};Nu=new WeakMap;var Fu,Iu,Lu=class extends Fa{constructor(){super(...arguments),X(this,Fu),X(this,Iu)}onEvent(e){switch(e.type){case`pointerdown`:Wc(this,Iu,Eo(e)),Wc(this,Fu,setTimeout(()=>this.activate(e),this.options.value));break;case`pointermove`:if(!Y(this,Iu))return;let{x:t,y:n}=Eo(e);Vr({x:t-Y(this,Iu).x,y:n-Y(this,Iu).y},this.options.tolerance)&&this.abort();break;case`pointerup`:this.abort()}}abort(){Y(this,Fu)&&(clearTimeout(Y(this,Fu)),Wc(this,Iu,void 0),Wc(this,Fu,void 0))}};Fu=new WeakMap,Iu=new WeakMap;var Ru=class{};Ru.Delay=Lu,Ru.Distance=Pu;var zu=Object.freeze({activationConstraints(e,t){let{pointerType:n,target:r}=e;if(n!==`mouse`||!lc(r)||t.handle!==r&&!t.handle?.contains(r))return n===`touch`?[new Ru.Delay({value:250,tolerance:5})]:fc(r)&&!e.defaultPrevented?[new Ru.Delay({value:200,tolerance:0})]:[new Ru.Delay({value:200,tolerance:10}),new Ru.Distance({value:5})]},preventActivation(e,t){let{target:n}=e;return n===t.element||n===t.handle||!lc(n)||t.handle?.contains(n)?!1:Bo(n)}}),Bu,Vu=class extends Ma{constructor(e,t){super(e),this.manager=e,this.options=t,X(this,Bu,new Set),this.listeners=new Vo,this.latest={event:void 0,coordinates:void 0},this.handleMove=()=>{let{event:e,coordinates:t}=this.latest;e&&t&&this.manager.actions.move({event:e,to:t})},this.handleCancel=this.handleCancel.bind(this),this.handlePointerUp=this.handlePointerUp.bind(this),this.handleKeyDown=this.handleKeyDown.bind(this)}activationConstraints(e,t,n=this.options){let{activationConstraints:r=zu.activationConstraints}=n??{};return typeof r==`function`?r(e,t):r}bind(e,t=this.options){return an(()=>{let n=new AbortController,{signal:r}=n,i=n=>{dc(n)&&this.handlePointerDown(n,e,t)},a=[e.handle??e.element];t?.activatorElements&&(a=Array.isArray(t.activatorElements)?t.activatorElements:t.activatorElements(e));for(let e of a)e&&(qu(e.ownerDocument.defaultView),e.addEventListener(`pointerdown`,i,{signal:r}));return()=>n.abort()})}handlePointerDown(e,t,n){if(this.disabled||!e.isPrimary||e.button!==0||!lc(e.target)||t.disabled||Uu(e)||!this.manager.dragOperation.status.idle)return;let{preventActivation:r=zu.preventActivation}=n??{};if(r?.(e,t))return;let{target:i}=e,a=yo(i)&&i.draggable&&i.getAttribute(`draggable`)===`true`,o=Ls(t.element),{x:s,y:c}=Eo(e);this.initialCoordinates={x:s*o.scaleX+o.x,y:c*o.scaleY+o.y};let l=this.activationConstraints(e,t,n);e.sensor=this;let u=new Na(l,e=>this.handleStart(t,e));u.signal.onabort=()=>this.handleCancel(e),u.onEvent(e),this.controller=u;let d=Oo(),f=this.listeners.bind(d,[{type:`pointermove`,listener:e=>this.handlePointerMove(e,t)},{type:`pointerup`,listener:this.handlePointerUp,options:{capture:!0}},{type:`pointercancel`,listener:this.handleCancel},{type:`dragstart`,listener:a?this.handleCancel:Wu,options:{capture:!0}}]);Y(this,Bu).add(()=>{f(),this.initialCoordinates=void 0})}handlePointerMove(e,t){var n;if(this.controller?.activated===!1){(n=this.controller)==null||n.onEvent(e);return}if(this.manager.dragOperation.status.dragging){let n=Eo(e),r=Ls(t.element);n.x=n.x*r.scaleX+r.x,n.y=n.y*r.scaleY+r.y,e.preventDefault(),e.stopPropagation(),this.latest.event=e,this.latest.coordinates=n,Ds.schedule(this.handleMove)}}handlePointerUp(e){let{status:t}=this.manager.dragOperation;if(!t.idle){e.preventDefault(),e.stopPropagation();let n=!t.initialized;this.manager.actions.stop({event:e,canceled:n})}this.cleanup()}handleKeyDown(e){e.key===`Escape`&&(e.preventDefault(),this.handleCancel(e))}handleStart(e,t){let{manager:n,initialCoordinates:r}=this;if(!r||!n.dragOperation.status.idle||t.defaultPrevented)return;if(n.actions.start({coordinates:r,event:t,source:e}).signal.aborted)return this.cleanup();t.preventDefault();let i=xo(t.target).body;try{i.setPointerCapture(t.pointerId)}catch{this.handleCancel(t);return}let a=lc(t.target)?[t.target,i]:i,o=this.listeners.bind(a,[{type:`touchmove`,listener:Wu,options:{passive:!1}},{type:`click`,listener:Wu},{type:`contextmenu`,listener:Wu},{type:`keydown`,listener:this.handleKeyDown}]);Y(this,Bu).add(o)}handleCancel(e){let{dragOperation:t}=this.manager;t.status.initialized&&this.manager.actions.stop({event:e,canceled:!0}),this.cleanup()}cleanup(){let{controller:e}=this;this.controller=void 0,e&&!e.signal.aborted&&e.abort(),this.latest={event:void 0,coordinates:void 0},Y(this,Bu).forEach(e=>e()),Y(this,Bu).clear()}destroy(){this.cleanup(),this.listeners.clear()}};Bu=new WeakMap,Vu.configure=hi(Vu),Vu.defaults=zu;var Hu=Vu;function Uu(e){return`sensor`in e}function Wu(e){e.preventDefault()}function Gu(){}var Ku=new WeakSet;function qu(e){e&&!Ku.has(e)&&(e.addEventListener(`touchmove`,Gu,{capture:!1,passive:!1}),Ku.add(e))}var Ju={modifiers:[],plugins:[tl,xu,yl,Yl,Eu],sensors:[Hu,ju]},Yu=class extends ao{constructor(e={}){let t=io(e.plugins,Ju.plugins),n=io(e.sensors,Ju.sensors),r=io(e.modifiers,Ju.modifiers);super(Mc(jc({},e),{plugins:[wu,gu,vl,...t],sensors:n,modifiers:r}))}},Xu,Zu,Qu,$u,ed,td,nd=class extends (Qu=ea,Zu=[V],Xu=[V],Qu){constructor(e,t){var n=e,{element:r,effects:i=()=>[],handle:a}=n,o=Pc(n,[`element`,`effects`,`handle`]);super(jc({effects:()=>[...i(),()=>{let{manager:e}=this;if(!e)return;let t=(this.sensors?.map(gi)??[...e.sensors]).map(t=>{let n=t instanceof Ma?t:e.registry.register(t.plugin),r=t instanceof Ma?void 0:t.options;return n.bind(this,r)});return function(){t.forEach(e=>e())}}]},o),t),X(this,ed,Bc($u,8,this)),Bc($u,11,this),X(this,td,Bc($u,12,this)),Bc($u,15,this),this.element=r,this.handle=a}};$u=Fc(Qu),ed=new WeakMap,td=new WeakMap,Vc($u,4,`handle`,Zu,nd,ed),Vc($u,4,`element`,Xu,nd,td),zc($u,nd);var rd,id,ad,od,sd,cd,ld,ud,dd,fd,pd=class extends (ad=ma,id=[V],rd=[V],ad){constructor(e,t){var n=e,{element:r,effects:i=()=>[]}=n,a=Pc(n,[`element`,`effects`]);let{collisionDetector:o=vc}=a,s=e=>{let{manager:t,element:n}=this;if(!n||e===null){this.shape=void 0;return}if(!t)return;let r=new ac(n),i=B(()=>this.shape);return r&&i?.equals(r)?i:(this.shape=r,r)},c=Jt(!1);super(Mc(jc({},a),{collisionDetector:o,effects:()=>[...i(),()=>{let{element:e,manager:t}=this;if(!t)return;let{dragOperation:n}=t,{source:r}=n;c.value=!!(r&&n.status.initialized&&e&&!this.disabled&&this.accepts(r))},()=>{let{element:e}=this;if(c.value&&e){let t=new bs(e,s);return()=>{t.disconnect(),this.shape=void 0}}},()=>{if(this.manager?.dragOperation.status.initialized)return()=>{this.shape=void 0}}]}),t),X(this,dd),X(this,sd,Bc(od,8,this)),Bc(od,11,this),X(this,fd,Bc(od,12,this)),Bc(od,15,this),this.element=r,this.refreshShape=()=>s()}set element(e){Wc(this,dd,e,ud)}get element(){return this.proxy??Y(this,dd,ld)}};od=Fc(ad),sd=new WeakMap,dd=new WeakSet,fd=new WeakMap,cd=Vc(od,20,`#element`,id,dd,sd),ld=cd.get,ud=cd.set,Vc(od,4,`proxy`,rd,pd,fd),zc(od,pd);var md=e(i(),1);function hd(e){return typeof e==`object`&&!!e&&`current`in e}function gd(e){if(e!=null)return hd(e)?e.current??void 0:e}var _d=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0?I.useLayoutEffect:I.useEffect;function vd(){let e=(0,I.useState)(0)[1];return(0,I.useCallback)(()=>{e(e=>e+1)},[e])}function yd(e,t){let n=(0,I.useRef)(new Map),r=vd();return _d(()=>{if(!e){n.current.clear();return}return an(()=>{let i=!1,a=!1;for(let r of n.current){let[o]=r,s=B(()=>r[1]),c=e[o];s!==c&&(i=!0,n.current.set(o,c),a=t?.(o,s,c)??!1)}i&&(a?queueMicrotask(()=>(0,md.flushSync)(r)):r())})},[e]),(0,I.useMemo)(()=>e&&new Proxy(e,{get(e,t){let r=e[t];return n.current.set(t,r),r}}),[e])}function bd(e,t){e()}function xd(e){let t=(0,I.useRef)(e);return _d(()=>{t.current=e},[e]),t}function Z(e,t,n=I.useEffect,r=Object.is){let i=(0,I.useRef)(e);n(()=>{let n=i.current;r(e,n)||(i.current=e,t(e,n))},[t,e])}function Sd(e,t){let n=(0,I.useRef)(gd(e));_d(()=>{let r=gd(e);r!==n.current&&(n.current=r,t(r))})}var Cd=Object.defineProperty,wd=Object.defineProperties,Td=Object.getOwnPropertyDescriptors,Ed=Object.getOwnPropertySymbols,Dd=Object.prototype.hasOwnProperty,Od=Object.prototype.propertyIsEnumerable,kd=(e,t,n)=>t in e?Cd(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,Ad=(e,t)=>{for(var n in t||={})Dd.call(t,n)&&kd(e,n,t[n]);if(Ed)for(var n of Ed(t))Od.call(t,n)&&kd(e,n,t[n]);return e},jd=(e,t)=>wd(e,Td(t)),Md=(e,t)=>{var n={};for(var r in e)Dd.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);if(e!=null&&Ed)for(var r of Ed(e))t.indexOf(r)<0&&Od.call(e,r)&&(n[r]=e[r]);return n},Nd=new Yu,Pd=(0,I.createContext)(Nd),Fd=(0,I.memo)((0,I.forwardRef)(({children:e},t)=>{let[n,r]=(0,I.useState)(0),i=(0,I.useRef)(null),a=(0,I.useRef)(null),o=(0,I.useMemo)(()=>({renderer:{get rendering(){return i.current??Promise.resolve()}},trackRendering(e){i.current||=new Promise(e=>{a.current=e}),(0,I.startTransition)(()=>{e(),r(e=>e+1)})}}),[]);return _d(()=>{var e;(e=a.current)==null||e.call(a),i.current=null},[e,n]),(0,I.useImperativeHandle)(t,()=>o),null})),Id=[void 0,Pn];function Ld(e){var t=e,{children:n,onCollision:r,onBeforeDragStart:i,onDragStart:a,onDragMove:o,onDragOver:s,onDragEnd:c}=t,l=Md(t,[`children`,`onCollision`,`onBeforeDragStart`,`onDragStart`,`onDragMove`,`onDragOver`,`onDragEnd`]);let u=(0,I.useRef)(null),{plugins:d,modifiers:f,sensors:p}=l,m=io(d,Ju.plugins),h=io(p,Ju.sensors),g=io(f,Ju.modifiers),_=xd(i),v=xd(a),y=xd(s),b=xd(o),x=xd(c),S=xd(r),C=Rd(()=>l.manager??new Yu(l));return(0,I.useEffect)(()=>{if(!u.current)throw Error(`Renderer not found`);let{renderer:e,trackRendering:t}=u.current,{monitor:n}=C;C.renderer=e;let r=[n.addEventListener(`beforedragstart`,e=>{let n=_.current;n&&t(()=>n(e,C))}),n.addEventListener(`dragstart`,e=>v.current?.call(v,e,C)),n.addEventListener(`dragover`,e=>{let n=y.current;n&&t(()=>n(e,C))}),n.addEventListener(`dragmove`,e=>{let n=b.current;n&&t(()=>n(e,C))}),n.addEventListener(`dragend`,e=>{let n=x.current;n&&t(()=>n(e,C))}),n.addEventListener(`collision`,e=>S.current?.call(S,e,C))];return()=>r.forEach(e=>e())},[C]),Z(m,()=>C&&(C.plugins=m),...Id),Z(h,()=>C&&(C.sensors=h),...Id),Z(g,()=>C&&(C.modifiers=g),...Id),(0,L.jsxs)(Pd.Provider,{value:C,children:[(0,L.jsx)(Fd,{ref:u,children:n}),n]})}function Rd(e){let t=(0,I.useRef)(null);return t.current||=e(),(0,I.useInsertionEffect)(()=>()=>t.current?.destroy(),[]),t.current}function zd(){return(0,I.useContext)(Pd)}function Bd(e){let t=zd()??void 0,[n]=(0,I.useState)(()=>e(t));return n.manager!==t&&(n.manager=t),_d(n.register,[t,n]),n}function Vd(e){let{disabled:t,data:n,element:r,handle:i,id:a,modifiers:o,sensors:s,plugins:c}=e,l=Bd(t=>new nd(jd(Ad({},e),{register:!1,handle:gd(i),element:gd(r)}),t)),u=yd(l,Hd);return Z(a,()=>l.id=a),Sd(i,e=>l.handle=e),Sd(r,e=>l.element=e),Z(n,()=>n&&(l.data=n)),Z(t,()=>l.disabled=t===!0),Z(s,()=>l.sensors=s),Z(o,()=>l.modifiers=o,void 0,Pn),Z(c,()=>l.plugins=c,void 0,Pn),Z(e.alignment,()=>l.alignment=e.alignment),{draggable:u,get isDragging(){return u.isDragging},get isDropping(){return u.isDropping},get isDragSource(){return u.isDragSource},handleRef:(0,I.useCallback)(e=>{l.handle=e??void 0},[l]),ref:(0,I.useCallback)(e=>{(e||!l.element?.isConnected||l.manager?.dragOperation.status.idle)&&(l.element=e??void 0)},[l])}}function Hd(e,t,n){return!(e!==`isDragSource`||n||!t)}var Ud=Object.create,Wd=Object.defineProperty,Gd=Object.getOwnPropertyDescriptor,Kd=(e,t)=>(t=Symbol[e])?t:Symbol.for(`Symbol.`+e),qd=e=>{throw TypeError(e)},Jd=(e,t,n)=>t in e?Wd(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,Yd=e=>[,,,Ud(e?.[Kd(`metadata`)]??null)],Xd=[`class`,`method`,`getter`,`setter`,`accessor`,`field`,`value`,`get`,`set`],Zd=e=>e!==void 0&&typeof e!=`function`?qd(`Function expected`):e,Qd=(e,t,n,r,i)=>({kind:Xd[e],name:t,metadata:r,addInitializer:e=>n._?qd(`Already initialized`):i.push(Zd(e||null))}),$d=(e,t)=>Jd(t,Kd(`metadata`),e[3]),ef=(e,t,n,r)=>{for(var i=0,a=e[t>>1],o=a&&a.length;i<o;i++)a[i].call(n);return r},tf=(e,t,n,r,i,a)=>{for(var o,s,c,l,u=t&7,d=!1,f=!1,p=2,m=Xd[u+5],h=e[p]||(e[p]=[]),g=(i=i.prototype,Gd(i,n)),_=r.length-1;_>=0;_--)c=Qd(u,n,s={},e[3],h),c.static=d,c.private=f,l=c.access={has:e=>n in e},l.get=e=>e[n],o=(0,r[_])(g[m],c),s._=1,Zd(o)&&(g[m]=o);return g&&Wd(i,n,g),i},nf=(e,t,n)=>t.has(e)||qd(`Cannot `+n),rf=(e,t,n)=>(nf(e,t,`read from private field`),t.get(e)),af=(e,t,n)=>t.has(e)?qd(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),of=(e,t,n,r)=>(nf(e,t,`write to private field`),t.set(e,n),n),sf=class e{constructor(e,t){this.x=e,this.y=t}static delta(t,n){return new e(t.x-n.x,t.y-n.y)}static distance(e,t){return Math.hypot(e.x-t.x,e.y-t.y)}static equals(e,t){return e.x===t.x&&e.y===t.y}static from({x:t,y:n}){return new e(t,n)}},cf,lf,uf,df,ff,pf=class extends (uf=rr,lf=[H],cf=[H],uf){constructor(e){let t=sf.from(e);super(t,(e,t)=>sf.equals(e,t)),ef(ff,5,this),af(this,df,0),this.velocity={x:0,y:0}}get delta(){return sf.delta(this.current,this.initial)}get direction(){let{current:e,previous:t}=this;if(!t)return null;let n={x:e.x-t.x,y:e.y-t.y};return!n.x&&!n.y?null:Math.abs(n.x)>Math.abs(n.y)?n.x>0?`right`:`left`:n.y>0?`down`:`up`}get current(){return super.current}set current(e){let{current:t}=this,n=sf.from(e),r={x:n.x-t.x,y:n.y-t.y},i=Date.now(),a=i-rf(this,df),o=e=>Math.round(e/a*100);R(()=>{of(this,df,i),this.velocity={x:o(r.x),y:o(r.y)},super.current=n})}reset(e=this.defaultValue){super.reset(sf.from(e)),this.velocity={x:0,y:0}}};ff=Yd(uf),df=new WeakMap,tf(ff,2,`delta`,lf,pf),tf(ff,2,`direction`,cf,pf),$d(ff,pf);var mf=(e=>(e.Horizontal=`x`,e.Vertical=`y`,e))(mf||{});Object.values(mf);var hf=({dragOperation:e,droppable:t})=>{let n=e.position.current;if(!n)return null;let{id:r}=t;return t.shape&&t.shape.containsPoint(n)?{id:r,value:1/sf.distance(t.shape.center,n),type:ba.PointerIntersection,priority:ya.High}:null},gf=({dragOperation:e,droppable:t})=>{let{shape:n}=e;if(!t.shape||!n?.current)return null;let r=n.current.intersectionArea(t.shape);if(r){let{position:i}=e,a=sf.distance(t.shape.center,i.current),o=r/(n.current.area+t.shape.area-r)/a;return{id:t.id,value:o,type:ba.ShapeIntersection,priority:ya.Normal}}return null},_f=e=>hf(e)??gf(e);function vf(e){let{collisionDetector:t,data:n,disabled:r,element:i,id:a,accept:o,type:s}=e,c=Bd(t=>new pd(jd(Ad({},e),{register:!1,element:gd(i)}),t)),l=yd(c);return Z(a,()=>c.id=a),Sd(i,e=>c.element=e),Z(o,()=>c.accept=o,void 0,Pn),Z(t,()=>c.collisionDetector=t??_f),Z(n,()=>n&&(c.data=n)),Z(r,()=>c.disabled=r===!0),Z(s,()=>c.type=s),{droppable:l,get isDropTarget(){return l.isDropTarget},ref:(0,I.useCallback)(e=>{(e||!c.element?.isConnected||c.manager?.dragOperation.status.idle)&&(c.element=e??void 0)},[c])}}var yf=Object.create,bf=Object.defineProperty,xf=Object.defineProperties,Sf=Object.getOwnPropertyDescriptor,Cf=Object.getOwnPropertyDescriptors,wf=Object.getOwnPropertySymbols,Tf=Object.prototype.hasOwnProperty,Ef=Object.prototype.propertyIsEnumerable,Df=(e,t)=>(t=Symbol[e])?t:Symbol.for(`Symbol.`+e),Of=e=>{throw TypeError(e)},kf=(e,t,n)=>t in e?bf(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,Af=(e,t)=>{for(var n in t||={})Tf.call(t,n)&&kf(e,n,t[n]);if(wf)for(var n of wf(t))Ef.call(t,n)&&kf(e,n,t[n]);return e},jf=(e,t)=>xf(e,Cf(t)),Mf=(e,t)=>{var n={};for(var r in e)Tf.call(e,r)&&t.indexOf(r)<0&&(n[r]=e[r]);if(e!=null&&wf)for(var r of wf(e))t.indexOf(r)<0&&Ef.call(e,r)&&(n[r]=e[r]);return n},Nf=e=>[,,,yf(null)],Pf=[`class`,`method`,`getter`,`setter`,`accessor`,`field`,`value`,`get`,`set`],Ff=e=>e!==void 0&&typeof e!=`function`?Of(`Function expected`):e,If=(e,t,n,r,i)=>({kind:Pf[e],name:t,metadata:r,addInitializer:e=>n._?Of(`Already initialized`):i.push(Ff(e||null))}),Lf=(e,t)=>kf(t,Df(`metadata`),e[3]),Rf=(e,t,n,r)=>{for(var i=0,a=e[t>>1],o=a&&a.length;i<o;i++)t&1?a[i].call(n):r=a[i].call(n,r);return r},zf=(e,t,n,r,i,a)=>{for(var o,s,c,l,u,d=t&7,f=!1,p=!1,m=e.length+1,h=Pf[d+5],g=e[m-1]=[],_=e[m]||(e[m]=[]),v=(i=i.prototype,Sf({get[n](){return Vf(this,a)},set[n](e){return Uf(this,a,e)}},n)),y=r.length-1;y>=0;y--)l=If(d,n,c={},e[3],_),l.static=f,l.private=p,u=l.access={has:e=>n in e},u.get=e=>e[n],u.set=(e,t)=>e[n]=t,s=(0,r[y])({get:v.get,set:v.set},l),c._=1,s===void 0?Ff(s)&&(v[h]=s):typeof s!=`object`||!s?Of(`Object expected`):(Ff(o=s.get)&&(v.get=o),Ff(o=s.set)&&(v.set=o),Ff(o=s.init)&&g.unshift(o));return v&&bf(i,n,v),i},Bf=(e,t,n)=>t.has(e)||Of(`Cannot `+n),Vf=(e,t,n)=>(Bf(e,t,`read from private field`),t.get(e)),Hf=(e,t,n)=>t.has(e)?Of(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),Uf=(e,t,n,r)=>(Bf(e,t,`write to private field`),t.set(e,n),n);function Wf(e){return e instanceof Tp||e instanceof wp}var Gf=10,Kf=class extends xi{constructor(e){super(e);let t=an(()=>{let{dragOperation:t}=e;if(uc(t.activatorEvent)&&Wf(t.source)&&t.status.initialized){let t=e.registry.plugins.get(gu);if(t)return t.disable(),()=>t.enable()}}),n=e.monitor.addEventListener(`dragmove`,(e,t)=>{queueMicrotask(()=>{if(this.disabled||e.defaultPrevented||!e.nativeEvent)return;let{dragOperation:n}=t;if(!uc(e.nativeEvent)||!Wf(n.source)||!n.shape)return;let{actions:r,collisionObserver:i,registry:a}=t,{by:o}=e;if(!o)return;let s=qf(o),{source:c,target:l}=n,{center:u}=n.shape.current,d=[],f=[];R(()=>{for(let e of a.droppables){let{id:t}=e;if(!e.accepts(c)||t===l?.id&&Wf(e)||!e.element)continue;let n=e.shape,r=new ac(e.element,{getBoundingClientRect:e=>To(e,void 0,.2)});r.height&&r.width&&(s==`down`&&u.y+Gf<r.center.y||s==`up`&&u.y-Gf>r.center.y||s==`left`&&u.x-Gf>r.center.x||s==`right`&&u.x+Gf<r.center.x)&&(d.push(e),e.shape=r,f.push(()=>e.shape=n))}}),e.preventDefault(),i.disable();let p=i.computeCollisions(d,yc);R(()=>f.forEach(e=>e()));let[m]=p;if(!m)return;let{id:h}=m,{index:g,group:_}=c.sortable;r.setDropTarget(h).then(()=>{let{source:e,target:t,shape:a}=n;if(!e||!Wf(e)||!a)return;let{index:o,group:s,target:c}=e.sortable,l=g!==o||_!==s,u=l?c:t?.element;if(!u)return;qs(u);let d=new ac(u);if(!d)return;let f=Nr.delta(d,Nr.from(a.current.boundingRectangle),e.alignment);r.move({by:f}),l?r.setDropTarget(e.id).then(()=>i.enable()):i.enable()})})});this.destroy=()=>{n(),t()}}};function qf(e){let{x:t,y:n}=e;if(t>0)return`right`;if(t<0)return`left`;if(n>0)return`down`;if(n<0)return`up`}var Jf=Object.defineProperty,Yf=Object.defineProperties,Xf=Object.getOwnPropertyDescriptors,Zf=Object.getOwnPropertySymbols,Qf=Object.prototype.hasOwnProperty,$f=Object.prototype.propertyIsEnumerable,ep=(e,t,n)=>t in e?Jf(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,tp=(e,t)=>{for(var n in t||={})Qf.call(t,n)&&ep(e,n,t[n]);if(Zf)for(var n of Zf(t))$f.call(t,n)&&ep(e,n,t[n]);return e},np=(e,t)=>Yf(e,Xf(t));function rp(e,t,n){if(t===n)return e;let r=e.slice();return r.splice(n,0,r.splice(t,1)[0]),r}function ip(e){return`initialIndex`in e&&typeof e.initialIndex==`number`&&`index`in e&&typeof e.index==`number`}function ap(e,t,n){let{source:r,target:i,canceled:a}=t.operation;if(!r||!i||a)return`preventDefault`in t&&t.preventDefault(),e;let o=(e,t)=>e===t||typeof e==`object`&&`id`in e&&e.id===t;if(Array.isArray(e)){let s=e.findIndex(e=>o(e,r.id)),c=e.findIndex(e=>o(e,i.id));if(s===-1||c===-1){if(ip(r)){let i=r.initialIndex,a=r.index;return i===a||i<0||i>=e.length?(`preventDefault`in t&&t.preventDefault(),e):n(e,i,a)}return e}if(!a&&`index`in r&&typeof r.index==`number`){let t=r.index;if(t!==s)return n(e,s,t)}return n(e,s,c)}let s=Object.entries(e),c=-1,l,u=-1,d;for(let[e,t]of s)if(c===-1&&(c=t.findIndex(e=>o(e,r.id)),c!==-1&&(l=e)),u===-1&&(u=t.findIndex(e=>o(e,i.id)),u!==-1&&(d=e)),c!==-1&&u!==-1)break;if(c===-1&&ip(r)){let i=r.initialGroup,a=r.initialIndex,o=r.group,s=r.index;if(i==null||o==null||!(i in e)||!(o in e)||i===o&&a===s)return`preventDefault`in t&&t.preventDefault(),e;if(i===o)return np(tp({},e),{[i]:n(e[i],a,s)});let c=e[i][a];return np(tp({},e),{[i]:[...e[i].slice(0,a),...e[i].slice(a+1)],[o]:[...e[o].slice(0,s),c,...e[o].slice(s)]})}if(!r.manager)return e;let{dragOperation:f}=r.manager,p=f.shape?.current.center??f.position.current;if(d==null&&i.id in e){let t=i.shape&&p.y>i.shape.center.y?e[i.id].length:0;d=i.id,u=t}if(l==null||d==null||l===d&&c===u){if(l!=null&&l===d&&c===u&&ip(r)){let t=r.group!=null&&r.group!==l,i=r.index!==c;if(t||i){let t=r.group??l;if(t in e){if(l===t)return np(tp({},e),{[l]:n(e[l],c,r.index)});let i=e[l][c];return np(tp({},e),{[l]:[...e[l].slice(0,c),...e[l].slice(c+1)],[t]:[...e[t].slice(0,r.index),i,...e[t].slice(r.index)]})}}}return`preventDefault`in t&&t.preventDefault(),e}if(l===d)return np(tp({},e),{[l]:n(e[l],c,u)});let m=i.shape&&Math.round(p.y)>Math.round(i.shape.center.y)?1:0,h=e[l][c];return np(tp({},e),{[l]:[...e[l].slice(0,c),...e[l].slice(c+1)],[d]:[...e[d].slice(0,u+m),h,...e[d].slice(u+m)]})}function op(e,t){return ap(e,t,rp)}var sp=`__default__`,cp=class extends xi{constructor(e){super(e);let t=()=>{let t=new Map;for(let n of e.registry.droppables)if(n instanceof Tp){let{sortable:e}=n,{group:r}=e,i=t.get(r);i||(i=new Set,t.set(r,i)),i.add(e)}for(let[e,n]of t)t.set(e,new Set(dp(n)));return t},n=[e.monitor.addEventListener(`dragover`,(e,n)=>{if(this.disabled)return;let{dragOperation:r}=n,{source:i,target:a}=r;if(!Wf(i)||!Wf(a)||i.sortable===a.sortable)return;let o=t(),s=i.sortable.group===a.sortable.group,c=o.get(i.sortable.group),l=s?c:o.get(a.sortable.group);c&&l&&queueMicrotask(()=>{e.defaultPrevented||n.renderer.rendering.then(()=>{let r=t();for(let[e,t]of o.entries()){let n=Array.from(t).entries();for(let[t,i]of n)if(i.index!==t||i.group!==e||!r.get(e)?.has(i))return}let u=i.sortable.element,d=a.sortable.element;if(!d||!u||!s&&a.id===i.sortable.group)return;let f=dp(c),p=s?f:dp(l),m=i.sortable.group??sp,h=a.sortable.group??sp,g={[m]:f,[h]:p},_=op(g,e);if(g===_)return;let v=_[h].indexOf(i.sortable),y=_[h].indexOf(a.sortable);n.collisionObserver.disable(),lp(u,v,d,y),R(()=>{for(let[e,t]of _[m].entries())t.index=e;if(!s)for(let[e,t]of _[h].entries())t.group=a.sortable.group,t.index=e}),n.actions.setDropTarget(i.id).then(()=>n.collisionObserver.enable())})})}),e.monitor.addEventListener(`dragend`,(e,n)=>{if(!e.canceled)return;let{dragOperation:r}=n,{source:i}=r;Wf(i)&&(i.sortable.initialIndex!==i.sortable.index||i.sortable.initialGroup!==i.sortable.group)&&queueMicrotask(()=>{let e=t(),r=e.get(i.sortable.initialGroup);r&&n.renderer.rendering.then(()=>{for(let[t,n]of e.entries()){let e=Array.from(n).entries();for(let[n,r]of e)if(r.index!==n||r.group!==t)return}let t=dp(r),n=i.sortable.element,a=t[i.sortable.initialIndex],o=a?.element;a&&o&&n&&(lp(n,a.index,o,i.index),R(()=>{for(let[t,n]of e.entries()){let e=Array.from(n).values();for(let t of e)t.index=t.initialIndex,t.group=t.initialGroup}}))})})})];this.destroy=()=>{for(let e of n)e()}}};function lp(e,t,n,r){let i=r<t?`afterend`:`beforebegin`;n.insertAdjacentElement(i,e)}function up(e,t){return e.index-t.index}function dp(e){return Array.from(e).sort(up)}var fp=[Kf,cp],pp={duration:250,easing:`cubic-bezier(0.25, 1, 0.5, 1)`,idle:!1},mp=new or,hp,gp=[V],_p,vp,yp,bp,xp,Sp;hp=[V];var Cp=class{constructor(e,t){Hf(this,vp,Rf(_p,8,this)),Rf(_p,11,this),Hf(this,yp),Hf(this,bp),Hf(this,xp,Rf(_p,12,this)),Rf(_p,15,this),Hf(this,Sp),this.register=()=>(R(()=>{var e,t;(e=this.manager)==null||e.registry.register(this.droppable),(t=this.manager)==null||t.registry.register(this.draggable)}),()=>this.unregister()),this.unregister=()=>{R(()=>{var e,t;(e=this.manager)==null||e.registry.unregister(this.droppable),(t=this.manager)==null||t.registry.unregister(this.draggable)})},this.destroy=()=>{R(()=>{this.droppable.destroy(),this.draggable.destroy()})};var n=e,{effects:r=()=>[],group:i,index:a,sensors:o,type:s,transition:c=pp,plugins:l}=n,u=Mf(n,[`effects`,`group`,`index`,`sensors`,`type`,`transition`,`plugins`]);let d=io(l,fp);this.droppable=new Tp(u,t,this),this.draggable=new wp(jf(Af({},u),{plugins:d,effects:()=>[()=>{let e=this.manager?.dragOperation.status;e?.initializing&&this.id===this.manager?.dragOperation.source?.id&&mp.clear(this.manager),e?.dragging&&mp.set(this.manager,this.id,B(()=>({initialIndex:this.index,initialGroup:this.group})))},()=>{let{index:e,group:t,manager:n}=this,r=Vf(this,bp),i=Vf(this,yp);(e!==r||t!==i)&&(Uf(this,bp,e),Uf(this,yp,t),this.animate())},()=>{let{target:e}=this,{isDragSource:t}=this.draggable;(this.draggable.pluginConfig(Yl)?.feedback??`default`)===`move`&&t&&(this.droppable.disabled=!e)},...r()],type:s,sensors:o}),t,this),Uf(this,Sp,u.element),this.manager=t,this.index=a,Uf(this,bp,a),this.group=i,Uf(this,yp,i),this.type=s,this.transition=c}get initialIndex(){return mp.get(this.manager,this.id)?.initialIndex??this.index}get initialGroup(){return mp.get(this.manager,this.id)?.initialGroup??this.group}animate(){B(()=>{let{manager:e,transition:t}=this,{shape:n}=this.droppable;if(!e)return;let{idle:r}=e.dragOperation.status;n&&t&&(!r||t.idle)&&e.renderer.rendering.then(()=>{let{element:r}=this;if(!r)return;for(let e of r.getAnimations())`transitionProperty`in e&&(e.transitionProperty===`transform`||e.transitionProperty===`translate`||e.transitionProperty===`scale`)&&e.cancel();let i=this.refreshShape();if(!i)return;let a={x:n.boundingRectangle.left-i.boundingRectangle.left,y:n.boundingRectangle.top-i.boundingRectangle.top},{translate:o}=js(r),s=$s(r,o,!1),c=$s(r,o);if(a.x||a.y){let n=No(_o(r))?jf(Af({},t),{duration:0}):t;Qs({element:r,keyframes:{translate:[`${s.x+a.x}px ${s.y+a.y}px ${s.z}`,`${c.x}px ${c.y}px ${c.z}`]},options:n}).then(()=>{e.dragOperation.status.dragging||(this.droppable.shape=void 0)})}})})}get manager(){return this.draggable.manager}set manager(e){R(()=>{this.draggable.manager=e,this.droppable.manager=e})}set element(e){R(()=>{let t=Vf(this,Sp),n=this.droppable.element,r=this.draggable.element;(!n||n===t)&&(this.droppable.element=e),(!r||r===t)&&(this.draggable.element=e),Uf(this,Sp,e)})}get element(){let e=Vf(this,Sp);if(e)return zo.get(e)??e??this.droppable.element}set target(e){this.droppable.element=e}get target(){return this.droppable.element}set source(e){this.draggable.element=e}get source(){return this.draggable.element}get disabled(){return this.draggable.disabled&&this.droppable.disabled}set plugins(e){this.draggable.plugins=io(e,fp)}set disabled(e){R(()=>{this.droppable.disabled=e,this.draggable.disabled=e})}set data(e){R(()=>{this.droppable.data=e,this.draggable.data=e})}set handle(e){this.draggable.handle=e}set id(e){this.droppable.id=e,this.draggable.id=e}get id(){return this.droppable.id}set sensors(e){this.draggable.sensors=e}set modifiers(e){this.draggable.modifiers=e}set collisionPriority(e){this.droppable.collisionPriority=e}set collisionDetector(e){this.droppable.collisionDetector=e??vc}set alignment(e){this.draggable.alignment=e}get alignment(){return this.draggable.alignment}set type(e){R(()=>{this.droppable.type=e,this.draggable.type=e})}get type(){return this.draggable.type}set accept(e){this.droppable.accept=e}get accept(){return this.droppable.accept}get isDropTarget(){return this.droppable.isDropTarget}get isDragSource(){return this.draggable.isDragSource}get isDragging(){return this.draggable.isDragging}get isDropping(){return this.draggable.isDropping}get status(){return this.draggable.status}refreshShape(){return this.droppable.refreshShape()}accepts(e){return this.droppable.accepts(e)}};_p=Nf(),vp=new WeakMap,yp=new WeakMap,bp=new WeakMap,xp=new WeakMap,Sp=new WeakMap,zf(_p,4,`index`,gp,Cp,vp),zf(_p,4,`group`,hp,Cp,xp),Lf(_p,Cp);var wp=class extends nd{constructor(e,t,n){super(e,t),this.sortable=n}get index(){return this.sortable.index}get initialIndex(){return this.sortable.initialIndex}get group(){return this.sortable.group}get initialGroup(){return this.sortable.initialGroup}},Tp=class extends pd{constructor(e,t,n){super(e,t),this.sortable=n}get index(){return this.sortable.index}get group(){return this.sortable.group}},Ep=Object.defineProperty,Dp=Object.defineProperties,Op=Object.getOwnPropertyDescriptors,kp=Object.getOwnPropertySymbols,Ap=Object.prototype.hasOwnProperty,jp=Object.prototype.propertyIsEnumerable,Mp=(e,t,n)=>t in e?Ep(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,Np=(e,t)=>{for(var n in t||={})Ap.call(t,n)&&Mp(e,n,t[n]);if(kp)for(var n of kp(t))jp.call(t,n)&&Mp(e,n,t[n]);return e},Pp=(e,t)=>Dp(e,Op(t));function Fp(e){let{accept:t,collisionDetector:n,collisionPriority:r,id:i,data:a,element:o,handle:s,index:c,group:l,disabled:u,modifiers:d,sensors:f,target:p,type:m,plugins:h}=e,g=Np(Np({},pp),e.transition),_=Bd(t=>new Cp(Pp(Np({},e),{transition:g,register:!1,handle:gd(s),element:gd(o),target:gd(p)}),t)),v=yd(_,Ip);return Z(i,()=>_.id=i),_d(()=>{R(()=>{_.group=l,_.index=c})},[_,l,c]),Z(m,()=>_.type=m),Z(t,()=>_.accept=t,void 0,Pn),Z(a,()=>a&&(_.data=a)),Z(c,()=>{_.manager?.dragOperation.status.idle&&g?.idle&&_.refreshShape()},bd),Sd(s,e=>_.handle=e),Sd(o,e=>_.element=e),Sd(p,e=>_.target=e),Z(u,()=>_.disabled=u===!0),Z(f,()=>_.sensors=f),Z(n,()=>_.collisionDetector=n),Z(r,()=>_.collisionPriority=r),Z(h,()=>_.plugins=h,void 0,Pn),Z(g,()=>_.transition=g,void 0,Pn),Z(d,()=>_.modifiers=d,void 0,Pn),Z(e.alignment,()=>_.alignment=e.alignment),{sortable:v,get isDragging(){return v.isDragging},get isDropping(){return v.isDropping},get isDragSource(){return v.isDragSource},get isDropTarget(){return v.isDropTarget},handleRef:(0,I.useCallback)(e=>{_.handle=e??void 0},[_]),ref:(0,I.useCallback)(e=>{(e||!_.element?.isConnected||_.manager?.dragOperation.status.idle)&&(_.element=e??void 0)},[_]),sourceRef:(0,I.useCallback)(e=>{(e||!_.source?.isConnected||_.manager?.dragOperation.status.idle)&&(_.source=e??void 0)},[_]),targetRef:(0,I.useCallback)(e=>{(e||!_.target?.isConnected||_.manager?.dragOperation.status.idle)&&(_.target=e??void 0)},[_])}}function Ip(e,t,n){return!(e!==`isDragSource`||n||!t)}function Lp(e){return typeof e==`object`?e.key:e}function Rp(e,t){let n=e.length;return new Proxy(e,{get(e,r,i){if(typeof r==`string`){let i=r.charCodeAt(0);if(i>=48&&i<=57){let i=+r;if(Number.isInteger(i)&&i>=0&&i<n){let n=e[i];if(typeof n!=`object`){let r=t[i*2];n=e[i]={index:i,key:n,start:r,size:t[i*2+1],end:r+t[i*2+1],lane:0}}return n}}if(r===`length`)return n}return Reflect.get(e,r,i)}})}function zp(e,t,n){let r=n.initialDeps??[],i,a=!0;function o(){let o=e();return o.length!==r.length||o.some((e,t)=>r[t]!==e)?(r=o,i=t(...o),n?.onChange&&!(a&&n.skipInitialOnChange)&&n.onChange(i),a=!1,i):i}return o.updateDeps=e=>{r=e},o}function Bp(e,t){if(e===void 0)throw Error(`Unexpected undefined${t?`: ${t}`:``}`);return e}var Vp=(e,t)=>Math.abs(e-t)<1.01,Hp=(e,t,n)=>{let r;return Object.assign(function(...i){e.clearTimeout(r),r=e.setTimeout(()=>t.apply(this,i),n)},{cancel:()=>{e.clearTimeout(r)}})},Up,Wp=()=>{if(Up!==void 0)return Up;if(typeof navigator>`u`)return Up=!1;if(/iP(hone|od|ad)/.test(navigator.userAgent))return Up=!0;let e=navigator.maxTouchPoints;return Up=navigator.platform===`MacIntel`&&e!==void 0&&e>0},Gp=e=>{let{offsetWidth:t,offsetHeight:n}=e;return{width:t,height:n}},Kp=e=>e,qp=e=>{let t=Math.max(e.startIndex-e.overscan,0),n=Math.min(e.endIndex+e.overscan,e.count-1)-t+1,r=Array(n);for(let e=0;e<n;e++)r[e]=t+e;return r},Jp=(e,t)=>{let n=e.scrollElement;if(!n)return;let r=e.targetWindow;if(!r)return;let i=e=>{let{width:n,height:r}=e;t({width:Math.round(n),height:Math.round(r)})};if(i(Gp(n)),!r.ResizeObserver)return()=>{};let a=new r.ResizeObserver(t=>{let r=()=>{let e=t[0];if(e?.borderBoxSize){let t=e.borderBoxSize[0];if(t){i({width:t.inlineSize,height:t.blockSize});return}}i(Gp(n))};e.options.useAnimationFrameWithResizeObserver?requestAnimationFrame(r):r()});return a.observe(n,{box:`border-box`}),()=>{a.unobserve(n)}},Yp={passive:!0},Xp=(e,t)=>{let n=e.scrollElement;if(!n)return;let r=()=>{t({width:n.innerWidth,height:n.innerHeight})};return r(),n.addEventListener(`resize`,r,Yp),()=>{n.removeEventListener(`resize`,r)}},Zp=typeof window>`u`||`onscrollend`in window,Qp=(e,t,n)=>{let r=e.scrollElement;if(!r)return;let i=e.targetWindow;if(!i)return;let a=e.options.useScrollendEvent&&Zp,o=0,s=a?null:Hp(i,()=>t(n(r),!1),e.options.isScrollingResetDelay),c=e=>()=>{o=n(r),s?.(),t(o,e)},l=c(!0),u=c(!1);return r.addEventListener(`scroll`,l,Yp),a&&r.addEventListener(`scrollend`,u,Yp),()=>{r.removeEventListener(`scroll`,l),a&&r.removeEventListener(`scrollend`,u),s?.cancel()}},$p=(e,t)=>Qp(e,t,t=>{let{horizontal:n,isRtl:r}=e.options;return n?t.scrollLeft*(r&&-1||1):t.scrollTop}),em=(e,t)=>Qp(e,t,t=>e.options.horizontal?t.scrollX:t.scrollY),tm=(e,t,n)=>{if(n.options.useCachedMeasurements){let t=n.indexFromElement(e),r=n.options.getItemKey(t);return n.itemSizeCache.get(r)??n.options.estimateSize(t)}if(t?.borderBoxSize){let e=t.borderBoxSize[0];if(e)return Math.round(e[n.options.horizontal?`inlineSize`:`blockSize`])}if(!t){let t=n.indexFromElement(e),r=n.options.getItemKey(t),i=n.itemSizeCache.get(r);if(i!==void 0)return i}return e[n.options.horizontal?`offsetWidth`:`offsetHeight`]},nm=(e,{adjustments:t=0,behavior:n},r)=>{var i,a;(a=(i=r.scrollElement)?.scrollTo)==null||a.call(i,{[r.options.horizontal?`left`:`top`]:e+t,behavior:n})},rm=nm,im=nm;function am(e,t,n,r){if(t===0)return!1;let i=r(0),a=new Set,o=0;for(;o<e;){let e=n(o);if(e===i)break;a.add(e),o++}let s=e-o;if(s===0||s>=t)return!1;for(let e=0;e<s;e++)if(r(e)!==n(o+e))return!1;for(let e=s;e<t;e++)if(a.has(r(e)))return!1;return!0}var om=class{constructor(e){this.unsubs=[],this.scrollElement=null,this.targetWindow=null,this.isScrolling=!1,this.scrollState=null,this.measurementsCache=[],this._singleLaneMeasurements=null,this.itemSizeCache=new Map,this.itemSizeCacheVersion=0,this.laneAssignments=new Map,this.pendingMin=null,this.prevLanes=void 0,this.lanesChangedFlag=!1,this.lanesSettling=!1,this.pendingScrollAnchor=null,this.scrollRect=null,this.scrollOffset=null,this.scrollDirection=null,this.scrollAdjustments=0,this._iosDeferredAdjustment=0,this._iosTouching=!1,this._iosJustTouchEnded=!1,this._iosTouchEndTimerId=null,this._intendedScrollOffset=null,this._clampedAdjustment=null,this.elementsCache=new Map,this.now=()=>{var e;return((e=this.targetWindow?.performance)?.now)?.call(e)??Date.now()},this.observer=(()=>{let e=null,t=()=>e||(!this.targetWindow||!this.targetWindow.ResizeObserver?null:e=new this.targetWindow.ResizeObserver(e=>{e.forEach(e=>{let t=()=>{let t=e.target,n=this.indexFromElement(t);if(!t.isConnected){this.observer.unobserve(t);for(let[e,n]of this.elementsCache)if(n===t){this.elementsCache.delete(e);break}return}this.isIndexInRange(n)&&this.shouldMeasureDuringScroll(n)&&this.resizeItem(n,this.options.measureElement(t,e,this))};this.options.useAnimationFrameWithResizeObserver?requestAnimationFrame(t):t()})}));return{disconnect:()=>{var n;(n=t())==null||n.disconnect(),e=null},observe:e=>t()?.observe(e,{box:`border-box`}),unobserve:e=>t()?.unobserve(e)}})(),this.range=null,this.setOptions=e=>{let t={debug:!1,initialOffset:0,overscan:1,paddingStart:0,paddingEnd:0,scrollPaddingStart:0,scrollPaddingEnd:0,horizontal:!1,getItemKey:Kp,rangeExtractor:qp,onChange:()=>{},measureElement:tm,initialRect:{width:0,height:0},scrollMargin:0,gap:0,indexAttribute:`data-index`,initialMeasurementsCache:[],lanes:1,anchorTo:`start`,followOnAppend:!1,scrollEndThreshold:1,isScrollingResetDelay:150,enabled:!0,isRtl:!1,useScrollendEvent:!1,useAnimationFrameWithResizeObserver:!1,laneAssignmentMode:`estimate`,useCachedMeasurements:!1};for(let n in e){let r=e[n];r!==void 0&&(t[n]=r)}let n=this.options,r=null,i=null,a=!1;if(n!==void 0&&n.enabled&&t.enabled&&t.anchorTo===`end`&&this.scrollElement!==null){let e=n.count,o=t.count,s=this.getMeasurements(),c=this._singleLaneMeasurements?.items??s,l=e=>Lp(c[e]),u=e>0?l(0):null,d=e>0?l(e-1):null;if(o!==e||e>0&&o>0&&(t.getItemKey(0)!==u||t.getItemKey(o-1)!==d)){a=!0;let c=e>0?this.getVirtualItemForOffset(this.getScrollOffset())??s[0]:null;c&&(r=[c.key,this.getScrollOffset()-c.start]);let u=t.followOnAppend===!0?`auto`:t.followOnAppend||null;u&&o>0&&this.isAtEnd(n.scrollEndThreshold)&&(e===0||t.getItemKey(o-1)!==d)&&(o>e||am(e,o,l,t.getItemKey))&&(i=u)}}this.options=t,a&&(this.pendingMin=0,this.itemSizeCacheVersion++);let o=!1,s=0;if(r&&this.scrollOffset!==null){let[e,t]=r,n=this.getMeasurements(),{count:a,getItemKey:c}=this.options,l=0;for(;l<a&&c(l)!==e;)l++;if(l<a){let e=n[l];if(e){let n=Math.max(0,e.start+t);!i&&n!==this.scrollOffset&&(s=n-this.scrollOffset,this.scrollOffset=n,o=!0)}}}(o||i)&&(this.pendingScrollAnchor=[o?r[0]:null,o?r[1]:0,i,s])},this.notify=e=>{var t,n;(n=(t=this.options).onChange)==null||n.call(t,this,e)},this.maybeNotify=zp(()=>(this.calculateRange(),[this.isScrolling,this.range?this.range.startIndex:null,this.range?this.range.endIndex:null]),e=>{this.notify(e)},{key:!1,debug:()=>this.options.debug,initialDeps:[this.isScrolling,this.range?this.range.startIndex:null,this.range?this.range.endIndex:null]}),this.cleanup=()=>{this.unsubs.filter(Boolean).forEach(e=>e()),this.unsubs=[],this.observer.disconnect(),this.rafId!=null&&this.targetWindow&&(this.targetWindow.cancelAnimationFrame(this.rafId),this.rafId=null),this.scrollState=null,this.isScrolling=!1,this.scrollDirection=null,this._iosDeferredAdjustment=0,this._iosTouching=!1,this._iosJustTouchEnded=!1,this._clampedAdjustment=null,this.scrollElement=null,this.targetWindow=null},this._didMount=()=>()=>{this.cleanup()},this._willUpdate=()=>{let e=this.options.enabled?this.options.getScrollElement():null;if(this.scrollElement!==e){if(this.cleanup(),!e){this.maybeNotify();return}if(this.scrollElement=e,this.targetWindow=this.scrollElement&&`ownerDocument`in this.scrollElement?this.scrollElement.ownerDocument.defaultView:this.scrollElement?.window??null,this.elementsCache.forEach(e=>{this.observer.observe(e)}),this.unsubs.push(this.options.observeElementRect(this,e=>{this.scrollRect=e,this.maybeNotify()})),this.unsubs.push(this.options.observeElementOffset(this,(e,t)=>{if(t&&this._intendedScrollOffset===null&&e===this.scrollOffset)return;this._intendedScrollOffset!==null&&Math.abs(e-this._intendedScrollOffset)<1.5&&(e=this._intendedScrollOffset),this._intendedScrollOffset=null,this._clampedAdjustment!==null&&Math.abs(e-this._clampedAdjustment.maxAtWrite)>=1.5&&(this._clampedAdjustment=null),this.scrollAdjustments=0;let n=this.getScrollOffset();this.scrollDirection=t?n===e?this.scrollDirection:n<e?`forward`:`backward`:null,this.scrollOffset=e,this.isScrolling=t,this._flushIosDeferredIfReady(),this.scrollState&&this.scheduleScrollReconcile(),this.maybeNotify()})),`addEventListener`in this.scrollElement){let e=this.scrollElement,t=()=>{this._iosTouching=!0,this._iosJustTouchEnded=!1,this._iosTouchEndTimerId!==null&&this.targetWindow!=null&&(this.targetWindow.clearTimeout(this._iosTouchEndTimerId),this._iosTouchEndTimerId=null)},n=()=>{this._iosTouching=!1,Wp()&&this.targetWindow!=null&&(this._iosJustTouchEnded=!0,this._iosTouchEndTimerId=this.targetWindow.setTimeout(()=>{this._iosJustTouchEnded=!1,this._iosTouchEndTimerId=null,this._flushIosDeferredIfReady()},150))};e.addEventListener(`touchstart`,t,Yp),e.addEventListener(`touchend`,n,Yp),this.unsubs.push(()=>{e.removeEventListener(`touchstart`,t),e.removeEventListener(`touchend`,n),this._iosTouchEndTimerId!==null&&this.targetWindow!=null&&(this.targetWindow.clearTimeout(this._iosTouchEndTimerId),this._iosTouchEndTimerId=null)})}this._scrollToOffset(this.getScrollOffset(),{adjustments:void 0,behavior:void 0})}let t=this.pendingScrollAnchor;if(this.pendingScrollAnchor=null,t&&this.scrollElement&&this.options.enabled){let[e,n,r,i]=t;e!==null&&!r&&(Wp()&&(this.isScrolling||this._iosTouching||this._iosJustTouchEnded)?i!==0&&(this._iosDeferredAdjustment+=i):this.scrollState?.behavior===`smooth`&&!Vp(this.getScrollOffset()-i,this.scrollState.lastTargetOffset)||this._scrollToOffset(this.getScrollOffset(),{adjustments:void 0,behavior:void 0})),r&&this.scrollToEnd({behavior:r})}this._retryClampedAdjustment()},this._retryClampedAdjustment=()=>{if(this._clampedAdjustment===null||!this.scrollElement||!this.options.enabled)return;let{target:e,maxAtWrite:t}=this._clampedAdjustment,n=this.getMaxScrollOffset();n>t+.5&&(this._clampedAdjustment=e>n+.5?{target:e,maxAtWrite:n}:null,this._scrollToOffset(e,{adjustments:void 0,behavior:void 0}))},this._flushIosDeferredIfReady=()=>{if(this._iosDeferredAdjustment===0||this.isScrolling||this._iosTouching||this._iosJustTouchEnded)return;let e=this.getScrollOffset(),t=this.getMaxScrollOffset();if(e<0||e>t)return;if(this._iosDeferredAdjustment<0&&e>=t-1){this._iosDeferredAdjustment=0;return}let n=this._iosDeferredAdjustment;this._iosDeferredAdjustment=0,this._scrollToOffset(e,{adjustments:this.scrollAdjustments+=n,behavior:void 0})},this.rafId=null,this.getSize=()=>this.options.enabled?(this.scrollRect=this.scrollRect??this.options.initialRect,this.scrollRect[this.options.horizontal?`width`:`height`]):(this.scrollRect=null,0),this.getScrollOffset=()=>this.options.enabled?(this.scrollOffset=this.scrollOffset??(typeof this.options.initialOffset==`function`?this.options.initialOffset():this.options.initialOffset),this.scrollOffset):(this.scrollOffset=null,0),this.getMeasurementOptions=zp(()=>[this.options.count,this.options.paddingStart,this.options.scrollMargin,this.options.getItemKey,this.options.enabled,this.options.lanes,this.options.laneAssignmentMode,this.options.gap],(e,t,n,r,i,a,o,s)=>(this.prevLanes!==void 0&&this.prevLanes!==a&&(this.lanesChangedFlag=!0),this.prevLanes=a,this.pendingMin=null,{count:e,paddingStart:t,scrollMargin:n,getItemKey:r,enabled:i,lanes:a,laneAssignmentMode:o,gap:s}),{key:!1}),this.isIndexInRange=e=>e>=0&&e<this.options.count,this.getMeasurements=zp(()=>[this.getMeasurementOptions(),this.itemSizeCacheVersion],({count:e,paddingStart:t,scrollMargin:n,getItemKey:r,enabled:i,lanes:a,laneAssignmentMode:o,gap:s},c)=>{let l=this.itemSizeCache;if(!i)return this.measurementsCache=[],this._singleLaneMeasurements=null,this.itemSizeCache.clear(),this.laneAssignments.clear(),[];if(this.laneAssignments.size>e)for(let t of this.laneAssignments.keys())t>=e&&this.laneAssignments.delete(t);this.lanesChangedFlag&&(this.lanesChangedFlag=!1,this.lanesSettling=!0,this.measurementsCache=[],this._singleLaneMeasurements=null,this.itemSizeCache.clear(),this.laneAssignments.clear(),this.pendingMin=null),this.measurementsCache.length===0&&!this.lanesSettling&&(this.measurementsCache=this.options.initialMeasurementsCache,this.measurementsCache.forEach(e=>{this.itemSizeCache.set(e.key,e.size)}));let u=this.lanesSettling?0:this.pendingMin??0;if(this.pendingMin=null,this.lanesSettling&&this.measurementsCache.length===e&&(this.lanesSettling=!1),a===1){let i=e*2,a=this._singleLaneMeasurements?.flat;if(!a||a.length<i){let e=new Float64Array(i);a&&u>0&&e.set(a.subarray(0,u*2)),a=e}let o=u===0?Array(e):this._singleLaneMeasurements.items.slice(),c;if(u===0)c=t+n;else{let e=u-1;c=a[e*2]+a[e*2+1]+s}for(let t=u;t<e;t++){let e=r(t);o[t]=e;let n=l.get(e),i=typeof n==`number`?n:this.options.estimateSize(t);a[t*2]=c,a[t*2+1]=i,c+=i+s}this._singleLaneMeasurements={flat:a,items:o};let d=Rp(o,a);return this.measurementsCache=d,d}let d=this.measurementsCache.slice(0,u),f=Array(a).fill(void 0),p=new Float64Array(a),m=0;for(let e=0;e<u;e++){let t=d[e];t&&(f[t.lane]===void 0&&m++,f[t.lane]=e,p[t.lane]=t.end)}for(let i=u;i<e;i++){let e=r(i),c=this.laneAssignments.get(i),u,h,g=o===`estimate`||l.has(e);if(c!==void 0&&this.options.lanes>1){u=c;let e=f[u],r=e===void 0?void 0:d[e];h=r?r.end+s:t+n}else if(m===a){let e=0,t=p[0],n=f[0];for(let r=1;r<a;r++){let i=p[r];(i<t||i===t&&f[r]<n)&&(e=r,t=i,n=f[r])}u=e,h=t+s,g&&this.laneAssignments.set(i,u)}else u=i%this.options.lanes,h=t+n,g&&this.laneAssignments.set(i,u);let _=l.get(e),v=typeof _==`number`?_:this.options.estimateSize(i),y=h+v;d[i]={index:i,start:h,size:v,end:y,key:e,lane:u},f[u]===void 0&&m++,f[u]=i,p[u]=y}return this.measurementsCache=d,d},{key:!1,debug:()=>this.options.debug}),this.calculateRange=zp(()=>[this.getMeasurements(),this.getSize(),this.getScrollOffset(),this.options.lanes],(e,t,n,r)=>e.length===0||t===0?(this.range=null,null):(this.range=lm(e,t,n,r,r===1&&this._singleLaneMeasurements!==null?this._singleLaneMeasurements.flat:null),this.range),{key:!1,debug:()=>this.options.debug}),this.getVirtualIndexes=zp(()=>{let e=null,t=null,n=this.calculateRange();return n&&(e=n.startIndex,t=n.endIndex),this.maybeNotify.updateDeps([this.isScrolling,e,t]),[this.options.rangeExtractor,this.options.overscan,this.options.count,e,t]},(e,t,n,r,i)=>r===null||i===null?[]:e({startIndex:r,endIndex:i,overscan:t,count:n}),{key:!1,debug:()=>this.options.debug}),this.indexFromElement=e=>{let t=this.options.indexAttribute,n=e.getAttribute(t);return n?parseInt(n,10):(console.warn(`Missing attribute name '${t}={index}' on measured element.`),-1)},this.shouldMeasureDuringScroll=e=>{if(!this.scrollState||this.scrollState.behavior!==`smooth`)return!0;let t=this.scrollState.index??this.getVirtualItemForOffset(this.scrollState.lastTargetOffset)?.index;if(t!==void 0&&this.range){let n=Math.max(this.options.overscan,Math.ceil((this.range.endIndex-this.range.startIndex)/2)),r=Math.max(0,t-n),i=Math.min(this.options.count-1,t+n);return e>=r&&e<=i}return!0},this.measureElement=e=>{if(!e){this.elementsCache.forEach((e,t)=>{e.isConnected||(this.observer.unobserve(e),this.elementsCache.delete(t))});return}let t=this.indexFromElement(e);if(!this.isIndexInRange(t))return;let n=this.options.getItemKey(t),r=this.elementsCache.get(n);r!==e&&(r&&this.observer.unobserve(r),this.observer.observe(e),this.elementsCache.set(n,e)),(!this.isScrolling||this.scrollState)&&this.shouldMeasureDuringScroll(t)&&this.resizeItem(t,this.options.measureElement(e,void 0,this))},this.resizeItem=(e,t)=>{if(!this.isIndexInRange(e))return;let n,r,i,a=this._singleLaneMeasurements?.flat;if(this.options.lanes===1&&a!=null)i=this.options.getItemKey(e),r=a[e*2],n=a[e*2+1];else{let t=this.measurementsCache[e];if(!t)return;i=t.key,r=t.start,n=t.size}let o=this.itemSizeCache.get(i)??n,s=t-o;if(s!==0){let a=this.options.anchorTo===`end`&&this.scrollState?.behavior!==`smooth`&&this.getVirtualDistanceFromEnd()<=this.options.scrollEndThreshold,c=a?this.getTotalSize():0,l=this.getScrollOffset()+this.scrollAdjustments,u=this.itemSizeCache.has(i)?r+o<=l&&this.scrollDirection!==`backward`:r<l,d=this.scrollState?.behavior!==`smooth`&&(this.shouldAdjustScrollPositionOnItemSizeChange===void 0?u:this.shouldAdjustScrollPositionOnItemSizeChange(this.measurementsCache[e]??{index:e,key:i,start:r,size:n,end:r+n,lane:0},s,this));(this.pendingMin===null||e<this.pendingMin)&&(this.pendingMin=e),this.itemSizeCache.set(i,t),this.itemSizeCacheVersion++;let f=!1;a?f=this.applyScrollAdjustment(this.getTotalSize()-c):d&&(f=this.applyScrollAdjustment(s)),this.notify(f),this._retryClampedAdjustment()}},this.getVirtualItems=zp(()=>[this.getVirtualIndexes(),this.getMeasurements()],(e,t)=>{let n=[];for(let r=0,i=e.length;r<i;r++){let i=t[e[r]];n.push(i)}return n},{key:!1,debug:()=>this.options.debug}),this.getVirtualItemForOffset=e=>{let t=this.getMeasurements();if(t.length===0)return;let n=this._singleLaneMeasurements?.flat,r=this.options.lanes===1&&n!=null;return Bp(t[sm(0,t.length-1,r?e=>n[e*2]:e=>Bp(t[e]).start,e)])},this.getMaxScrollOffset=()=>{if(!this.scrollElement)return 0;if(`scrollHeight`in this.scrollElement)return this.options.horizontal?this.scrollElement.scrollWidth-this.scrollElement.clientWidth:this.scrollElement.scrollHeight-this.scrollElement.clientHeight;{let e=this.scrollElement.document.documentElement;return this.options.horizontal?e.scrollWidth-this.scrollElement.innerWidth:e.scrollHeight-this.scrollElement.innerHeight}},this.getVirtualDistanceFromEnd=()=>Math.max(this.getTotalSize()-this.getSize()-this.getScrollOffset(),0),this.getDistanceFromEnd=()=>Math.max(this.getMaxScrollOffset()-this.getScrollOffset(),0),this.isAtEnd=(e=this.options.scrollEndThreshold)=>this.getDistanceFromEnd()<=e,this.getOffsetForAlignment=(e,t,n=0)=>{if(!this.scrollElement)return 0;let r=this.getSize(),i=this.getScrollOffset();t===`auto`&&(t=e>=i+r?`end`:`start`),t===`center`?e+=(n-r)/2:t===`end`&&(e-=r);let a=this.getMaxScrollOffset();return Math.max(Math.min(a,e),0)},this.getOffsetForIndex=(e,t=`auto`)=>{e=Math.max(0,Math.min(e,this.options.count-1));let n=this.getSize(),r=this.getScrollOffset(),i=this.measurementsCache[e];if(!i)return;if(t===`auto`){if(i.end>=r+n-this.options.scrollPaddingEnd)t=`end`;else if(i.start<=r+this.options.scrollPaddingStart)t=`start`;else return[r,t]}if(t===`end`&&e===this.options.count-1)return[this.getMaxScrollOffset(),t];let a=t===`end`?i.end+this.options.scrollPaddingEnd:i.start-this.options.scrollPaddingStart;return[this.getOffsetForAlignment(a,t,i.size),t]},this.scrollToOffset=(e,{align:t=`start`,behavior:n=`auto`}={})=>{this._iosDeferredAdjustment=0;let r=this.getOffsetForAlignment(e,t),i=this.now();this.scrollState={index:null,align:t,behavior:n,startedAt:i,lastTargetOffset:r,stableFrames:0},this._scrollToOffset(r,{adjustments:void 0,behavior:n}),this.scheduleScrollReconcile()},this.scrollToIndex=(e,{align:t=`auto`,behavior:n=`auto`}={})=>{this._iosDeferredAdjustment=0,e=Math.max(0,Math.min(e,this.options.count-1));let r=this.getOffsetForIndex(e,t);if(!r)return;let[i,a]=r,o=this.now();this.scrollState={index:e,align:a,behavior:n,startedAt:o,lastTargetOffset:i,stableFrames:0},this._scrollToOffset(i,{adjustments:void 0,behavior:n}),this.scheduleScrollReconcile()},this.scrollBy=(e,{behavior:t=`auto`}={})=>{let n=this.getScrollOffset()+e,r=this.now();this.scrollState={index:null,align:`start`,behavior:t,startedAt:r,lastTargetOffset:n,stableFrames:0},this._scrollToOffset(n,{adjustments:void 0,behavior:t}),this.scheduleScrollReconcile()},this.scrollToEnd=({behavior:e=`auto`}={})=>{if(this.options.count>0){this.scrollToIndex(this.options.count-1,{align:`end`,behavior:e});return}this.scrollToOffset(Math.max(this.getTotalSize()-this.getSize(),0),{behavior:e})},this.getTotalSize=()=>{let e=this.getMeasurements(),t;if(e.length===0)t=this.options.paddingStart;else if(this.options.lanes===1){let n=e.length-1,r=this._singleLaneMeasurements?.flat;t=r==null?e[n]?.end??0:r[n*2]+r[n*2+1]}else{let n=Array(this.options.lanes).fill(null),r=e.length-1;for(;r>=0&&n.some(e=>e===null);){let t=e[r];n[t.lane]===null&&(n[t.lane]=t.end),r--}t=Math.max(...n.filter(e=>e!==null))}return Math.max(t-this.options.scrollMargin+this.options.paddingEnd,0)},this.takeSnapshot=()=>{let e=[];if(this.itemSizeCache.size===0)return e;let t=this.getMeasurements();for(let n of t)n&&this.itemSizeCache.has(n.key)&&e.push({index:n.index,key:n.key,start:n.start,size:n.size,end:n.end,lane:n.lane});return e},this._scrollToOffset=(e,{adjustments:t,behavior:n})=>{this._intendedScrollOffset=e+(t??0),this.options.scrollToFn(e,{behavior:n,adjustments:t},this)},this.measure=()=>{this.pendingMin=null,this.itemSizeCache.clear(),this.laneAssignments.clear(),this.itemSizeCacheVersion++,this.notify(!1)},this.setOptions(e)}applyScrollAdjustment(e,t){if(e===0)return!1;if(Wp()&&(this.isScrolling||this._iosTouching||this._iosJustTouchEnded))return this._iosDeferredAdjustment+=e,!1;{let n=this.getScrollOffset()+this.scrollAdjustments+e,r=this.scrollElement,i=r!==null&&(`scrollHeight`in r||`document`in r)?this.getMaxScrollOffset():null;return this._clampedAdjustment=i!==null&&n>i+.5?{target:n,maxAtWrite:i}:null,this._scrollToOffset(this.getScrollOffset(),{adjustments:this.scrollAdjustments+=e,behavior:t}),this.scrollOffset!==null&&(this.scrollOffset+=this.scrollAdjustments,this.scrollOffset<0&&(this.scrollOffset=0),this.scrollAdjustments=0),!0}}scheduleScrollReconcile(){if(!this.targetWindow){this.scrollState=null;return}this.rafId??=this.targetWindow.requestAnimationFrame(()=>{this.rafId=null,this.reconcileScroll()})}reconcileScroll(){if(!this.scrollState||!this.scrollElement)return;if(this.now()-this.scrollState.startedAt>5e3){this.scrollState=null;return}let e=this.scrollState.index==null?void 0:this.getOffsetForIndex(this.scrollState.index,this.scrollState.align),t=e?e[0]:this.scrollState.lastTargetOffset,n=t!==this.scrollState.lastTargetOffset;if(!n&&Vp(t,this.getScrollOffset())){if(this.scrollState.stableFrames++,this.scrollState.stableFrames>=1){this.getScrollOffset()!==t&&this._scrollToOffset(t,{adjustments:void 0,behavior:`auto`}),this.scrollState=null;return}}else if(this.scrollState.stableFrames=0,n){let e=this.getSize()||600,n=Math.abs(t-this.getScrollOffset()),r=this.scrollState.behavior===`smooth`&&n>e;this.scrollState.lastTargetOffset=t,r||(this.scrollState.behavior=`auto`),this._scrollToOffset(t,{adjustments:void 0,behavior:r?`smooth`:`auto`})}this.scheduleScrollReconcile()}},sm=(e,t,n,r)=>{for(;e<=t;){let i=(e+t)/2|0,a=n(i);if(a<r)e=i+1;else if(a>r)t=i-1;else return i}return e>0?e-1:0};function cm(e,t,n){let r=0;for(;r<=t;){let i=(r+t)/2|0,a=e[i*2];if(a<n)r=i+1;else if(a>n)t=i-1;else return i}return r>0?r-1:0}function lm(e,t,n,r,i){let a=e.length-1;if(e.length<=r)return{startIndex:0,endIndex:a};if(r===1&&i!==null){let e=cm(i,a,n),r=e,o=n+t;for(;r<a&&i[r*2]+i[r*2+1]<o;)r++;return{startIndex:e,endIndex:r}}let o=sm(0,a,t=>e[t].start,n),s=o;if(r===1)for(;s<a&&e[s].end<n+t;)s++;else if(r>1){let i=Array(r).fill(0);for(;s<a&&i.some(e=>e<n+t);){let t=e[s];i[t.lane]=t.end,s++}let c=Array(r).fill(n+t);for(;o>=0&&c.some(e=>e>=n);){let t=e[o];c[t.lane]=t.start,o--}o=Math.max(0,o-o%r),s=Math.min(a,s+(r-1-s%r))}return{startIndex:o,endIndex:s}}var um=typeof document<`u`?I.useLayoutEffect:I.useEffect;function dm({useFlushSync:e=!0,directDomUpdates:t=!1,directDomUpdatesMode:n=`transform`,...r}){let i=I.useReducer(e=>e+1,0)[1],a=I.useRef({enabled:t,mode:n,container:null,lastSize:null,lastPositions:new WeakMap,prevRange:null});a.current.enabled=t,a.current.mode=n;let o=I.useRef(!1),s=e=>{let t=a.current;if(!t.enabled||!t.container)return;let n=e.getTotalSize();if(n!==t.lastSize){t.lastSize=n;let r=e.options.horizontal?`width`:`height`;t.container.style[r]=`${n}px`}},c=e=>{let t=a.current;if(!t.enabled||!t.container)return;s(e);let n=!!e.options.horizontal,r=t.mode===`transform`,i=n?`left`:`top`,o=e.options.scrollMargin,c=e.getVirtualItems();for(let a of c){let s=a.start-o,c=e.elementsCache.get(a.key);c&&t.lastPositions.get(c)!==s&&(t.lastPositions.set(c,s),r?c.style.transform=n?`translate3d(${s}px, 0, 0)`:`translate3d(0, ${s}px, 0)`:c.style[i]=`${s}px`)}},l={...r,onChange:(t,n)=>{var s;let l=a.current,u=!0;if(l.enabled){c(t);let e=t.range,n=l.prevRange;u=!n||n.isScrolling!==t.isScrolling||n.startIndex!==e?.startIndex||n.endIndex!==e?.endIndex,u&&(l.prevRange=e?{startIndex:e.startIndex,endIndex:e.endIndex,isScrolling:t.isScrolling}:null)}u&&(e&&n&&!o.current?(0,md.flushSync)(i):i()),(s=r.onChange)==null||s.call(r,t,n)}},[u]=I.useState(()=>{let e=new om(l),t=e.measureElement;return e.measureElement=e=>{o.current=!0;try{t(e)}finally{o.current=!1}},Object.assign(e,{containerRef:t=>{let n=a.current;if(n.container=t,n.lastSize=null,t&&n.enabled){let r=e.getTotalSize();n.lastSize=r;let i=e.options.horizontal?`width`:`height`;t.style[i]=`${r}px`}}})});return u.setOptions(l),um(()=>u._didMount(),[]),um(()=>(s(u),u._willUpdate())),um(()=>{c(u)}),u}function fm(e){return dm({observeElementRect:Jp,observeElementOffset:$p,scrollToFn:im,...e})}var pm=e(n(((e,n)=>{(function(t){var r;typeof e==`object`?n.exports=t():typeof define==`function`&&define.amd?define(t):(typeof window<`u`?r=window:typeof global<`u`?r=global:typeof self<`u`&&(r=self),r.objectHash=t())})(function(){return function e(n,r,i){function a(s,c){if(!r[s]){if(!n[s]){var l=typeof t==`function`&&t;if(!c&&l)return l(s,!0);if(o)return o(s,!0);throw Error(`Cannot find module '`+s+`'`)}c=r[s]={exports:{}},n[s][0].call(c.exports,function(e){var t=n[s][1][e];return a(t||e)},c,c.exports,e,n,r,i)}return r[s].exports}for(var o=typeof t==`function`&&t,s=0;s<i.length;s++)a(i[s]);return a}({1:[function(e,t,n){(function(r,i,a,o,s,c,l,u,d){var f=e(`crypto`);function p(e,t){t=g(e,t);var n;return(n=t.algorithm===`passthrough`?new y:f.createHash(t.algorithm)).write===void 0&&(n.write=n.update,n.end=n.update),v(t,n).dispatch(e),n.update||n.end(``),n.digest?n.digest(t.encoding===`buffer`?void 0:t.encoding):(e=n.read(),t.encoding===`buffer`?e:e.toString(t.encoding))}(n=t.exports=p).sha1=function(e){return p(e)},n.keys=function(e){return p(e,{excludeValues:!0,algorithm:`sha1`,encoding:`hex`})},n.MD5=function(e){return p(e,{algorithm:`md5`,encoding:`hex`})},n.keysMD5=function(e){return p(e,{algorithm:`md5`,encoding:`hex`,excludeValues:!0})};var m=f.getHashes?f.getHashes().slice():[`sha1`,`md5`],h=(m.push(`passthrough`),[`buffer`,`hex`,`binary`,`base64`]);function g(e,t){var n={};if(n.algorithm=(t||={}).algorithm||`sha1`,n.encoding=t.encoding||`hex`,n.excludeValues=!!t.excludeValues,n.algorithm=n.algorithm.toLowerCase(),n.encoding=n.encoding.toLowerCase(),n.ignoreUnknown=!0===t.ignoreUnknown,n.respectType=!1!==t.respectType,n.respectFunctionNames=!1!==t.respectFunctionNames,n.respectFunctionProperties=!1!==t.respectFunctionProperties,n.unorderedArrays=!0===t.unorderedArrays,n.unorderedSets=!1!==t.unorderedSets,n.unorderedObjects=!1!==t.unorderedObjects,n.replacer=t.replacer||void 0,n.excludeKeys=t.excludeKeys||void 0,e===void 0)throw Error(`Object argument required.`);for(var r=0;r<m.length;++r)m[r].toLowerCase()===n.algorithm.toLowerCase()&&(n.algorithm=m[r]);if(m.indexOf(n.algorithm)===-1)throw Error(`Algorithm "`+n.algorithm+`"  not supported. supported values: `+m.join(`, `));if(h.indexOf(n.encoding)===-1&&n.algorithm!==`passthrough`)throw Error(`Encoding "`+n.encoding+`"  not supported. supported values: `+h.join(`, `));return n}function _(e){if(typeof e==`function`)return/^function\s+\w*\s*\(\s*\)\s*{\s+\[native code\]\s+}$/i.exec(Function.prototype.toString.call(e))!=null}function v(e,t,n){n||=[];function r(e){return t.update?t.update(e,`utf8`):t.write(e,`utf8`)}return{dispatch:function(t){return this[`_`+((t=e.replacer?e.replacer(t):t)===null?`null`:typeof t)](t)},_object:function(t){var i,o=Object.prototype.toString.call(t),s=/\[object (.*)\]/i.exec(o);if(s=(s=s?s[1]:`unknown:[`+o+`]`).toLowerCase(),0<=(o=n.indexOf(t)))return this.dispatch(`[CIRCULAR:`+o+`]`);if(n.push(t),a!==void 0&&a.isBuffer&&a.isBuffer(t))return r(`buffer:`),r(t);if(s===`object`||s===`function`||s===`asyncfunction`)return o=Object.keys(t),e.unorderedObjects&&(o=o.sort()),!1===e.respectType||_(t)||o.splice(0,0,`prototype`,`__proto__`,`constructor`),e.excludeKeys&&(o=o.filter(function(t){return!e.excludeKeys(t)})),r(`object:`+o.length+`:`),i=this,o.forEach(function(n){i.dispatch(n),r(`:`),e.excludeValues||i.dispatch(t[n]),r(`,`)});if(!this[`_`+s]){if(e.ignoreUnknown)return r(`[`+s+`]`);throw Error(`Unknown object type "`+s+`"`)}this[`_`+s](t)},_array:function(t,i){i=i===void 0?!1!==e.unorderedArrays:i;var a=this;if(r(`array:`+t.length+`:`),!i||t.length<=1)return t.forEach(function(e){return a.dispatch(e)});var o=[],i=t.map(function(t){var r=new y,i=n.slice();return v(e,r,i).dispatch(t),o=o.concat(i.slice(n.length)),r.read().toString()});return n=n.concat(o),i.sort(),this._array(i,!1)},_date:function(e){return r(`date:`+e.toJSON())},_symbol:function(e){return r(`symbol:`+e.toString())},_error:function(e){return r(`error:`+e.toString())},_boolean:function(e){return r(`bool:`+e.toString())},_string:function(e){r(`string:`+e.length+`:`),r(e.toString())},_function:function(t){r(`fn:`),_(t)?this.dispatch(`[native]`):this.dispatch(t.toString()),!1!==e.respectFunctionNames&&this.dispatch(`function-name:`+String(t.name)),e.respectFunctionProperties&&this._object(t)},_number:function(e){return r(`number:`+e.toString())},_xml:function(e){return r(`xml:`+e.toString())},_null:function(){return r(`Null`)},_undefined:function(){return r(`Undefined`)},_regexp:function(e){return r(`regex:`+e.toString())},_uint8array:function(e){return r(`uint8array:`),this.dispatch(Array.prototype.slice.call(e))},_uint8clampedarray:function(e){return r(`uint8clampedarray:`),this.dispatch(Array.prototype.slice.call(e))},_int8array:function(e){return r(`int8array:`),this.dispatch(Array.prototype.slice.call(e))},_uint16array:function(e){return r(`uint16array:`),this.dispatch(Array.prototype.slice.call(e))},_int16array:function(e){return r(`int16array:`),this.dispatch(Array.prototype.slice.call(e))},_uint32array:function(e){return r(`uint32array:`),this.dispatch(Array.prototype.slice.call(e))},_int32array:function(e){return r(`int32array:`),this.dispatch(Array.prototype.slice.call(e))},_float32array:function(e){return r(`float32array:`),this.dispatch(Array.prototype.slice.call(e))},_float64array:function(e){return r(`float64array:`),this.dispatch(Array.prototype.slice.call(e))},_arraybuffer:function(e){return r(`arraybuffer:`),this.dispatch(new Uint8Array(e))},_url:function(e){return r(`url:`+e.toString())},_map:function(t){return r(`map:`),t=Array.from(t),this._array(t,!1!==e.unorderedSets)},_set:function(t){return r(`set:`),t=Array.from(t),this._array(t,!1!==e.unorderedSets)},_file:function(e){return r(`file:`),this.dispatch([e.name,e.size,e.type,e.lastModfied])},_blob:function(){if(e.ignoreUnknown)return r(`[blob]`);throw Error(`Hashing Blob objects is currently not supported
(see https://github.com/puleos/object-hash/issues/26)
Use "options.replacer" or "options.ignoreUnknown"
`)},_domwindow:function(){return r(`domwindow`)},_bigint:function(e){return r(`bigint:`+e.toString())},_process:function(){return r(`process`)},_timer:function(){return r(`timer`)},_pipe:function(){return r(`pipe`)},_tcp:function(){return r(`tcp`)},_udp:function(){return r(`udp`)},_tty:function(){return r(`tty`)},_statwatcher:function(){return r(`statwatcher`)},_securecontext:function(){return r(`securecontext`)},_connection:function(){return r(`connection`)},_zlib:function(){return r(`zlib`)},_context:function(){return r(`context`)},_nodescript:function(){return r(`nodescript`)},_httpparser:function(){return r(`httpparser`)},_dataview:function(){return r(`dataview`)},_signal:function(){return r(`signal`)},_fsevent:function(){return r(`fsevent`)},_tlswrap:function(){return r(`tlswrap`)}}}function y(){return{buf:``,write:function(e){this.buf+=e},end:function(e){this.buf+=e},read:function(){return this.buf}}}n.writeToStream=function(e,t,n){return n===void 0&&(n=t,t={}),v(t=g(e,t),n).dispatch(e)}}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/fake_9a5aa49d.js`,`/`)},{buffer:3,crypto:5,lYpoI2:11}],2:[function(e,t,n){(function(e,t,r,i,a,o,s,c,l){(function(e){var t=typeof Uint8Array<`u`?Uint8Array:Array,n=43,r=47,i=48,a=97,o=65,s=45,c=95;function l(e){return e=e.charCodeAt(0),e===n||e===s?62:e===r||e===c?63:e<i?-1:e<i+10?e-i+26+26:e<o+26?e-o:e<a+26?e-a+26:void 0}e.toByteArray=function(e){var n,r;if(0<e.length%4)throw Error(`Invalid string. Length must be a multiple of 4`);var i=e.length,i=e.charAt(i-2)===`=`?2:+(e.charAt(i-1)===`=`),a=new t(3*e.length/4-i),o=0<i?e.length-4:e.length,s=0;function c(e){a[s++]=e}for(n=0;n<o;n+=4)c((16711680&(r=l(e.charAt(n))<<18|l(e.charAt(n+1))<<12|l(e.charAt(n+2))<<6|l(e.charAt(n+3))))>>16),c((65280&r)>>8),c(255&r);return i==2?c(255&(r=l(e.charAt(n))<<2|l(e.charAt(n+1))>>4)):i==1&&(c((r=l(e.charAt(n))<<10|l(e.charAt(n+1))<<4|l(e.charAt(n+2))>>2)>>8&255),c(255&r)),a},e.fromByteArray=function(e){var t,n,r,i,a=e.length%3,o=``;function s(e){return`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/`.charAt(e)}for(t=0,r=e.length-a;t<r;t+=3)n=(e[t]<<16)+(e[t+1]<<8)+e[t+2],o+=s((i=n)>>18&63)+s(i>>12&63)+s(i>>6&63)+s(63&i);switch(a){case 1:o=(o+=s((n=e[e.length-1])>>2))+s(n<<4&63)+`==`;break;case 2:o=(o=(o+=s((n=(e[e.length-2]<<8)+e[e.length-1])>>10))+s(n>>4&63))+s(n<<2&63)+`=`}return o}})(n===void 0?this.base64js={}:n)}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/node_modules/gulp-browserify/node_modules/base64-js/lib/b64.js`,`/node_modules/gulp-browserify/node_modules/base64-js/lib`)},{buffer:3,lYpoI2:11}],3:[function(e,t,n){(function(t,r,i,a,o,s,c,l,u){var d=e(`base64-js`),f=e(`ieee754`);function i(e,t,n){if(!(this instanceof i))return new i(e,t,n);var r,a,o,s,c=typeof e;if(t===`base64`&&c==`string`)for(e=(s=e).trim?s.trim():s.replace(/^\s+|\s+$/g,``);e.length%4!=0;)e+=`=`;if(c==`number`)r=A(e);else if(c==`string`)r=i.byteLength(e,t);else{if(c!=`object`)throw Error(`First argument needs to be a number, array or string.`);r=A(e.length)}if(i._useTypedArrays?a=i._augment(new Uint8Array(r)):((a=this).length=r,a._isBuffer=!0),i._useTypedArrays&&typeof e.byteLength==`number`)a._set(e);else if(ee(s=e)||i.isBuffer(s)||s&&typeof s==`object`&&typeof s.length==`number`)for(o=0;o<r;o++)i.isBuffer(e)?a[o]=e.readUInt8(o):a[o]=e[o];else if(c==`string`)a.write(e,0,t);else if(c==`number`&&!i._useTypedArrays&&!n)for(o=0;o<r;o++)a[o]=0;return a}function p(e,t,n,r){return i._charsWritten=ie(function(e){for(var t=[],n=0;n<e.length;n++)t.push(255&e.charCodeAt(n));return t}(t),e,n,r)}function m(e,t,n,r){return i._charsWritten=ie(function(e){for(var t,n,r=[],i=0;i<e.length;i++)n=e.charCodeAt(i),t=n>>8,n%=256,r.push(n),r.push(t);return r}(t),e,n,r)}function h(e,t,n){var r=``;n=Math.min(e.length,n);for(var i=t;i<n;i++)r+=String.fromCharCode(e[i]);return r}function g(e,t,n,r){r||(j(typeof n==`boolean`,`missing or invalid endian`),j(t!=null,`missing offset`),j(t+1<e.length,`Trying to read beyond buffer length`));var i,r=e.length;if(!(r<=t))return n?(i=e[t],t+1<r&&(i|=e[t+1]<<8)):(i=e[t]<<8,t+1<r&&(i|=e[t+1])),i}function _(e,t,n,r){r||(j(typeof n==`boolean`,`missing or invalid endian`),j(t!=null,`missing offset`),j(t+3<e.length,`Trying to read beyond buffer length`));var i,r=e.length;if(!(r<=t))return n?(t+2<r&&(i=e[t+2]<<16),t+1<r&&(i|=e[t+1]<<8),i|=e[t],t+3<r&&(i+=e[t+3]<<24>>>0)):(t+1<r&&(i=e[t+1]<<16),t+2<r&&(i|=e[t+2]<<8),t+3<r&&(i|=e[t+3]),i+=e[t]<<24>>>0),i}function v(e,t,n,r){if(r||(j(typeof n==`boolean`,`missing or invalid endian`),j(t!=null,`missing offset`),j(t+1<e.length,`Trying to read beyond buffer length`)),!(e.length<=t))return r=g(e,t,n,!0),32768&r?-1*(65535-r+1):r}function y(e,t,n,r){if(r||(j(typeof n==`boolean`,`missing or invalid endian`),j(t!=null,`missing offset`),j(t+3<e.length,`Trying to read beyond buffer length`)),!(e.length<=t))return r=_(e,t,n,!0),2147483648&r?-1*(4294967295-r+1):r}function b(e,t,n,r){return r||(j(typeof n==`boolean`,`missing or invalid endian`),j(t+3<e.length,`Trying to read beyond buffer length`)),f.read(e,t,n,23,4)}function x(e,t,n,r){return r||(j(typeof n==`boolean`,`missing or invalid endian`),j(t+7<e.length,`Trying to read beyond buffer length`)),f.read(e,t,n,52,8)}function S(e,t,n,r,i){if(i||(j(t!=null,`missing value`),j(typeof r==`boolean`,`missing or invalid endian`),j(n!=null,`missing offset`),j(n+1<e.length,`trying to write beyond buffer length`),oe(t,65535)),i=e.length,!(i<=n))for(var a=0,o=Math.min(i-n,2);a<o;a++)e[n+a]=(t&255<<8*(r?a:1-a))>>>8*(r?a:1-a)}function C(e,t,n,r,i){if(i||(j(t!=null,`missing value`),j(typeof r==`boolean`,`missing or invalid endian`),j(n!=null,`missing offset`),j(n+3<e.length,`trying to write beyond buffer length`),oe(t,4294967295)),i=e.length,!(i<=n))for(var a=0,o=Math.min(i-n,4);a<o;a++)e[n+a]=t>>>8*(r?a:3-a)&255}function w(e,t,n,r,i){i||(j(t!=null,`missing value`),j(typeof r==`boolean`,`missing or invalid endian`),j(n!=null,`missing offset`),j(n+1<e.length,`Trying to write beyond buffer length`),se(t,32767,-32768)),e.length<=n||S(e,0<=t?t:65535+t+1,n,r,i)}function T(e,t,n,r,i){i||(j(t!=null,`missing value`),j(typeof r==`boolean`,`missing or invalid endian`),j(n!=null,`missing offset`),j(n+3<e.length,`Trying to write beyond buffer length`),se(t,2147483647,-2147483648)),e.length<=n||C(e,0<=t?t:4294967295+t+1,n,r,i)}function E(e,t,n,r,i){i||(j(t!=null,`missing value`),j(typeof r==`boolean`,`missing or invalid endian`),j(n!=null,`missing offset`),j(n+3<e.length,`Trying to write beyond buffer length`),ce(t,34028234663852886e22,-34028234663852886e22)),e.length<=n||f.write(e,t,n,r,23,4)}function D(e,t,n,r,i){i||(j(t!=null,`missing value`),j(typeof r==`boolean`,`missing or invalid endian`),j(n!=null,`missing offset`),j(n+7<e.length,`Trying to write beyond buffer length`),ce(t,17976931348623157e292,-17976931348623157e292)),e.length<=n||f.write(e,t,n,r,52,8)}n.Buffer=i,n.SlowBuffer=i,n.INSPECT_MAX_BYTES=50,i.poolSize=8192,i._useTypedArrays=function(){try{var e=new Uint8Array(new ArrayBuffer(0));return e.foo=function(){return 42},e.foo()===42&&typeof e.subarray==`function`}catch{return!1}}(),i.isEncoding=function(e){switch(String(e).toLowerCase()){case`hex`:case`utf8`:case`utf-8`:case`ascii`:case`binary`:case`base64`:case`raw`:case`ucs2`:case`ucs-2`:case`utf16le`:case`utf-16le`:return!0;default:return!1}},i.isBuffer=function(e){return!(e==null||!e._isBuffer)},i.byteLength=function(e,t){var n;switch(e+=``,t||`utf8`){case`hex`:n=e.length/2;break;case`utf8`:case`utf-8`:n=ne(e).length;break;case`ascii`:case`binary`:case`raw`:n=e.length;break;case`base64`:n=re(e).length;break;case`ucs2`:case`ucs-2`:case`utf16le`:case`utf-16le`:n=2*e.length;break;default:throw Error(`Unknown encoding`)}return n},i.concat=function(e,t){if(j(ee(e),`Usage: Buffer.concat(list, [totalLength])
list should be an Array.`),e.length===0)return new i(0);if(e.length===1)return e[0];if(typeof t!=`number`)for(a=t=0;a<e.length;a++)t+=e[a].length;for(var n=new i(t),r=0,a=0;a<e.length;a++){var o=e[a];o.copy(n,r),r+=o.length}return n},i.prototype.write=function(e,t,n,r){isFinite(t)?isFinite(n)||(r=n,n=void 0):(l=r,r=t,t=n,n=l),t=Number(t)||0;var a,o,s,c,l=this.length-t;switch((!n||l<(n=Number(n)))&&(n=l),r=String(r||`utf8`).toLowerCase()){case`hex`:a=function(e,t,n,r){n=Number(n)||0;var a=e.length-n;(!r||a<(r=Number(r)))&&(r=a),j((a=t.length)%2==0,`Invalid hex string`),a/2<r&&(r=a/2);for(var o=0;o<r;o++){var s=parseInt(t.substr(2*o,2),16);j(!isNaN(s),`Invalid hex string`),e[n+o]=s}return i._charsWritten=2*o,o}(this,e,t,n);break;case`utf8`:case`utf-8`:o=this,s=t,c=n,a=i._charsWritten=ie(ne(e),o,s,c);break;case`ascii`:case`binary`:a=p(this,e,t,n);break;case`base64`:o=this,s=t,c=n,a=i._charsWritten=ie(re(e),o,s,c);break;case`ucs2`:case`ucs-2`:case`utf16le`:case`utf-16le`:a=m(this,e,t,n);break;default:throw Error(`Unknown encoding`)}return a},i.prototype.toString=function(e,t,n){var r,i,a,o,s=this;if(e=String(e||`utf8`).toLowerCase(),t=Number(t)||0,(n=n===void 0?s.length:Number(n))===t)return``;switch(e){case`hex`:r=function(e,t,n){var r=e.length;(!t||t<0)&&(t=0),(!n||n<0||r<n)&&(n=r);for(var i=``,a=t;a<n;a++)i+=te(e[a]);return i}(s,t,n);break;case`utf8`:case`utf-8`:r=function(e,t,n){var r=``,i=``;n=Math.min(e.length,n);for(var a=t;a<n;a++)e[a]<=127?(r+=ae(i)+String.fromCharCode(e[a]),i=``):i+=`%`+e[a].toString(16);return r+ae(i)}(s,t,n);break;case`ascii`:case`binary`:r=h(s,t,n);break;case`base64`:i=s,o=n,r=(a=t)===0&&o===i.length?d.fromByteArray(i):d.fromByteArray(i.slice(a,o));break;case`ucs2`:case`ucs-2`:case`utf16le`:case`utf-16le`:r=function(e,t,n){for(var r=e.slice(t,n),i=``,a=0;a<r.length;a+=2)i+=String.fromCharCode(r[a]+256*r[a+1]);return i}(s,t,n);break;default:throw Error(`Unknown encoding`)}return r},i.prototype.toJSON=function(){return{type:`Buffer`,data:Array.prototype.slice.call(this._arr||this,0)}},i.prototype.copy=function(e,t,n,r){if(t||=0,(r=r||r===0?r:this.length)!==(n||=0)&&e.length!==0&&this.length!==0){j(n<=r,`sourceEnd < sourceStart`),j(0<=t&&t<e.length,`targetStart out of bounds`),j(0<=n&&n<this.length,`sourceStart out of bounds`),j(0<=r&&r<=this.length,`sourceEnd out of bounds`),r>this.length&&(r=this.length);var a=(r=e.length-t<r-n?e.length-t+n:r)-n;if(a<100||!i._useTypedArrays)for(var o=0;o<a;o++)e[o+t]=this[o+n];else e._set(this.subarray(n,n+a),t)}},i.prototype.slice=function(e,t){var n=this.length;if(e=k(e,n,0),t=k(t,n,n),i._useTypedArrays)return i._augment(this.subarray(e,t));for(var r=t-e,a=new i(r,void 0,!0),o=0;o<r;o++)a[o]=this[o+e];return a},i.prototype.get=function(e){return console.log(`.get() is deprecated. Access using array indexes instead.`),this.readUInt8(e)},i.prototype.set=function(e,t){return console.log(`.set() is deprecated. Access using array indexes instead.`),this.writeUInt8(e,t)},i.prototype.readUInt8=function(e,t){if(t||(j(e!=null,`missing offset`),j(e<this.length,`Trying to read beyond buffer length`)),!(e>=this.length))return this[e]},i.prototype.readUInt16LE=function(e,t){return g(this,e,!0,t)},i.prototype.readUInt16BE=function(e,t){return g(this,e,!1,t)},i.prototype.readUInt32LE=function(e,t){return _(this,e,!0,t)},i.prototype.readUInt32BE=function(e,t){return _(this,e,!1,t)},i.prototype.readInt8=function(e,t){if(t||(j(e!=null,`missing offset`),j(e<this.length,`Trying to read beyond buffer length`)),!(e>=this.length))return 128&this[e]?-1*(255-this[e]+1):this[e]},i.prototype.readInt16LE=function(e,t){return v(this,e,!0,t)},i.prototype.readInt16BE=function(e,t){return v(this,e,!1,t)},i.prototype.readInt32LE=function(e,t){return y(this,e,!0,t)},i.prototype.readInt32BE=function(e,t){return y(this,e,!1,t)},i.prototype.readFloatLE=function(e,t){return b(this,e,!0,t)},i.prototype.readFloatBE=function(e,t){return b(this,e,!1,t)},i.prototype.readDoubleLE=function(e,t){return x(this,e,!0,t)},i.prototype.readDoubleBE=function(e,t){return x(this,e,!1,t)},i.prototype.writeUInt8=function(e,t,n){n||(j(e!=null,`missing value`),j(t!=null,`missing offset`),j(t<this.length,`trying to write beyond buffer length`),oe(e,255)),t>=this.length||(this[t]=e)},i.prototype.writeUInt16LE=function(e,t,n){S(this,e,t,!0,n)},i.prototype.writeUInt16BE=function(e,t,n){S(this,e,t,!1,n)},i.prototype.writeUInt32LE=function(e,t,n){C(this,e,t,!0,n)},i.prototype.writeUInt32BE=function(e,t,n){C(this,e,t,!1,n)},i.prototype.writeInt8=function(e,t,n){n||(j(e!=null,`missing value`),j(t!=null,`missing offset`),j(t<this.length,`Trying to write beyond buffer length`),se(e,127,-128)),t>=this.length||(0<=e?this.writeUInt8(e,t,n):this.writeUInt8(255+e+1,t,n))},i.prototype.writeInt16LE=function(e,t,n){w(this,e,t,!0,n)},i.prototype.writeInt16BE=function(e,t,n){w(this,e,t,!1,n)},i.prototype.writeInt32LE=function(e,t,n){T(this,e,t,!0,n)},i.prototype.writeInt32BE=function(e,t,n){T(this,e,t,!1,n)},i.prototype.writeFloatLE=function(e,t,n){E(this,e,t,!0,n)},i.prototype.writeFloatBE=function(e,t,n){E(this,e,t,!1,n)},i.prototype.writeDoubleLE=function(e,t,n){D(this,e,t,!0,n)},i.prototype.writeDoubleBE=function(e,t,n){D(this,e,t,!1,n)},i.prototype.fill=function(e,t,n){if(t||=0,n||=this.length,j(typeof(e=typeof(e||=0)==`string`?e.charCodeAt(0):e)==`number`&&!isNaN(e),`value is not a number`),j(t<=n,`end < start`),n!==t&&this.length!==0){j(0<=t&&t<this.length,`start out of bounds`),j(0<=n&&n<=this.length,`end out of bounds`);for(var r=t;r<n;r++)this[r]=e}},i.prototype.inspect=function(){for(var e=[],t=this.length,r=0;r<t;r++)if(e[r]=te(this[r]),r===n.INSPECT_MAX_BYTES){e[r+1]=`...`;break}return`<Buffer `+e.join(` `)+`>`},i.prototype.toArrayBuffer=function(){if(typeof Uint8Array>`u`)throw Error(`Buffer.toArrayBuffer not supported in this browser`);if(i._useTypedArrays)return new i(this).buffer;for(var e=new Uint8Array(this.length),t=0,n=e.length;t<n;t+=1)e[t]=this[t];return e.buffer};var O=i.prototype;function k(e,t,n){return typeof e==`number`?t<=(e=~~e)?t:0<=e||0<=(e+=t)?e:0:n}function A(e){return(e=~~Math.ceil(+e))<0?0:e}function ee(e){return(Array.isArray||function(e){return Object.prototype.toString.call(e)===`[object Array]`})(e)}function te(e){return e<16?`0`+e.toString(16):e.toString(16)}function ne(e){for(var t=[],n=0;n<e.length;n++){var r=e.charCodeAt(n);if(r<=127)t.push(e.charCodeAt(n));else for(var i=n,a=(55296<=r&&r<=57343&&n++,encodeURIComponent(e.slice(i,n+1)).substr(1).split(`%`)),o=0;o<a.length;o++)t.push(parseInt(a[o],16))}return t}function re(e){return d.toByteArray(e)}function ie(e,t,n,r){for(var i=0;i<r&&!(i+n>=t.length||i>=e.length);i++)t[i+n]=e[i];return i}function ae(e){try{return decodeURIComponent(e)}catch{return`�`}}function oe(e,t){j(typeof e==`number`,`cannot write a non-number as a number`),j(0<=e,`specified a negative value for writing an unsigned value`),j(e<=t,`value is larger than maximum value for type`),j(Math.floor(e)===e,`value has a fractional component`)}function se(e,t,n){j(typeof e==`number`,`cannot write a non-number as a number`),j(e<=t,`value larger than maximum allowed value`),j(n<=e,`value smaller than minimum allowed value`),j(Math.floor(e)===e,`value has a fractional component`)}function ce(e,t,n){j(typeof e==`number`,`cannot write a non-number as a number`),j(e<=t,`value larger than maximum allowed value`),j(n<=e,`value smaller than minimum allowed value`)}function j(e,t){if(!e)throw Error(t||`Failed assertion`)}i._augment=function(e){return e._isBuffer=!0,e._get=e.get,e._set=e.set,e.get=O.get,e.set=O.set,e.write=O.write,e.toString=O.toString,e.toLocaleString=O.toString,e.toJSON=O.toJSON,e.copy=O.copy,e.slice=O.slice,e.readUInt8=O.readUInt8,e.readUInt16LE=O.readUInt16LE,e.readUInt16BE=O.readUInt16BE,e.readUInt32LE=O.readUInt32LE,e.readUInt32BE=O.readUInt32BE,e.readInt8=O.readInt8,e.readInt16LE=O.readInt16LE,e.readInt16BE=O.readInt16BE,e.readInt32LE=O.readInt32LE,e.readInt32BE=O.readInt32BE,e.readFloatLE=O.readFloatLE,e.readFloatBE=O.readFloatBE,e.readDoubleLE=O.readDoubleLE,e.readDoubleBE=O.readDoubleBE,e.writeUInt8=O.writeUInt8,e.writeUInt16LE=O.writeUInt16LE,e.writeUInt16BE=O.writeUInt16BE,e.writeUInt32LE=O.writeUInt32LE,e.writeUInt32BE=O.writeUInt32BE,e.writeInt8=O.writeInt8,e.writeInt16LE=O.writeInt16LE,e.writeInt16BE=O.writeInt16BE,e.writeInt32LE=O.writeInt32LE,e.writeInt32BE=O.writeInt32BE,e.writeFloatLE=O.writeFloatLE,e.writeFloatBE=O.writeFloatBE,e.writeDoubleLE=O.writeDoubleLE,e.writeDoubleBE=O.writeDoubleBE,e.fill=O.fill,e.inspect=O.inspect,e.toArrayBuffer=O.toArrayBuffer,e}}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/node_modules/gulp-browserify/node_modules/buffer/index.js`,`/node_modules/gulp-browserify/node_modules/buffer`)},{"base64-js":2,buffer:3,ieee754:10,lYpoI2:11}],4:[function(e,t,n){(function(n,r,i,a,o,s,c,l,u){var i=e(`buffer`).Buffer,d=4,f=new i(d);f.fill(0),t.exports={hash:function(e,t,n,r){for(var a=t(function(e,t){e.length%d!=0&&(n=e.length+(d-e.length%d),e=i.concat([e,f],n));for(var n,r=[],a=t?e.readInt32BE:e.readInt32LE,o=0;o<e.length;o+=d)r.push(a.call(e,o));return r}(e=i.isBuffer(e)?e:new i(e),r),8*e.length),t=r,o=new i(n),s=t?o.writeInt32BE:o.writeInt32LE,c=0;c<a.length;c++)s.call(o,a[c],4*c,!0);return o}}}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/node_modules/gulp-browserify/node_modules/crypto-browserify/helpers.js`,`/node_modules/gulp-browserify/node_modules/crypto-browserify`)},{buffer:3,lYpoI2:11}],5:[function(e,t,n){(function(t,r,i,a,o,s,c,l,u){var i=e(`buffer`).Buffer,d=e(`./sha`),f=e(`./sha256`),p=e(`./rng`),m={sha1:d,sha256:f,md5:e(`./md5`)},h=64,g=new i(h);function _(e,t){var n=m[e||=`sha1`],r=[];return n||v(`algorithm:`,e,`is not yet supported`),{update:function(e){return i.isBuffer(e)||(e=new i(e)),r.push(e),e.length,this},digest:function(e){var a=i.concat(r),a=t?function(e,t,n){i.isBuffer(t)||(t=new i(t)),i.isBuffer(n)||(n=new i(n)),t.length>h?t=e(t):t.length<h&&(t=i.concat([t,g],h));for(var r=new i(h),a=new i(h),o=0;o<h;o++)r[o]=54^t[o],a[o]=92^t[o];return n=e(i.concat([r,n])),e(i.concat([a,n]))}(n,t,a):n(a);return r=null,e?a.toString(e):a}}}function v(){var e=[].slice.call(arguments).join(` `);throw Error([e,`we accept pull requests`,`http://github.com/dominictarr/crypto-browserify`].join(`
`))}g.fill(0),n.createHash=function(e){return _(e)},n.createHmac=_,n.randomBytes=function(e,t){if(!t||!t.call)return new i(p(e));try{t.call(this,void 0,new i(p(e)))}catch(e){t(e)}};var y,b=[`createCredentials`,`createCipher`,`createCipheriv`,`createDecipher`,`createDecipheriv`,`createSign`,`createVerify`,`createDiffieHellman`,`pbkdf2`],x=function(e){n[e]=function(){v(`sorry,`,e,`is not implemented yet`)}};for(y in b)x(b[y],y)}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/node_modules/gulp-browserify/node_modules/crypto-browserify/index.js`,`/node_modules/gulp-browserify/node_modules/crypto-browserify`)},{"./md5":6,"./rng":7,"./sha":8,"./sha256":9,buffer:3,lYpoI2:11}],6:[function(e,t,n){(function(n,r,i,a,o,s,c,l,u){var d=e(`./helpers`);function f(e,t){e[t>>5]|=128<<t%32,e[14+(t+64>>>9<<4)]=t;for(var n=1732584193,r=-271733879,i=-1732584194,a=271733878,o=0;o<e.length;o+=16){var s=n,c=r,l=i,u=a,n=m(n,r,i,a,e[o+0],7,-680876936),a=m(a,n,r,i,e[o+1],12,-389564586),i=m(i,a,n,r,e[o+2],17,606105819),r=m(r,i,a,n,e[o+3],22,-1044525330);n=m(n,r,i,a,e[o+4],7,-176418897),a=m(a,n,r,i,e[o+5],12,1200080426),i=m(i,a,n,r,e[o+6],17,-1473231341),r=m(r,i,a,n,e[o+7],22,-45705983),n=m(n,r,i,a,e[o+8],7,1770035416),a=m(a,n,r,i,e[o+9],12,-1958414417),i=m(i,a,n,r,e[o+10],17,-42063),r=m(r,i,a,n,e[o+11],22,-1990404162),n=m(n,r,i,a,e[o+12],7,1804603682),a=m(a,n,r,i,e[o+13],12,-40341101),i=m(i,a,n,r,e[o+14],17,-1502002290),n=h(n,r=m(r,i,a,n,e[o+15],22,1236535329),i,a,e[o+1],5,-165796510),a=h(a,n,r,i,e[o+6],9,-1069501632),i=h(i,a,n,r,e[o+11],14,643717713),r=h(r,i,a,n,e[o+0],20,-373897302),n=h(n,r,i,a,e[o+5],5,-701558691),a=h(a,n,r,i,e[o+10],9,38016083),i=h(i,a,n,r,e[o+15],14,-660478335),r=h(r,i,a,n,e[o+4],20,-405537848),n=h(n,r,i,a,e[o+9],5,568446438),a=h(a,n,r,i,e[o+14],9,-1019803690),i=h(i,a,n,r,e[o+3],14,-187363961),r=h(r,i,a,n,e[o+8],20,1163531501),n=h(n,r,i,a,e[o+13],5,-1444681467),a=h(a,n,r,i,e[o+2],9,-51403784),i=h(i,a,n,r,e[o+7],14,1735328473),n=g(n,r=h(r,i,a,n,e[o+12],20,-1926607734),i,a,e[o+5],4,-378558),a=g(a,n,r,i,e[o+8],11,-2022574463),i=g(i,a,n,r,e[o+11],16,1839030562),r=g(r,i,a,n,e[o+14],23,-35309556),n=g(n,r,i,a,e[o+1],4,-1530992060),a=g(a,n,r,i,e[o+4],11,1272893353),i=g(i,a,n,r,e[o+7],16,-155497632),r=g(r,i,a,n,e[o+10],23,-1094730640),n=g(n,r,i,a,e[o+13],4,681279174),a=g(a,n,r,i,e[o+0],11,-358537222),i=g(i,a,n,r,e[o+3],16,-722521979),r=g(r,i,a,n,e[o+6],23,76029189),n=g(n,r,i,a,e[o+9],4,-640364487),a=g(a,n,r,i,e[o+12],11,-421815835),i=g(i,a,n,r,e[o+15],16,530742520),n=_(n,r=g(r,i,a,n,e[o+2],23,-995338651),i,a,e[o+0],6,-198630844),a=_(a,n,r,i,e[o+7],10,1126891415),i=_(i,a,n,r,e[o+14],15,-1416354905),r=_(r,i,a,n,e[o+5],21,-57434055),n=_(n,r,i,a,e[o+12],6,1700485571),a=_(a,n,r,i,e[o+3],10,-1894986606),i=_(i,a,n,r,e[o+10],15,-1051523),r=_(r,i,a,n,e[o+1],21,-2054922799),n=_(n,r,i,a,e[o+8],6,1873313359),a=_(a,n,r,i,e[o+15],10,-30611744),i=_(i,a,n,r,e[o+6],15,-1560198380),r=_(r,i,a,n,e[o+13],21,1309151649),n=_(n,r,i,a,e[o+4],6,-145523070),a=_(a,n,r,i,e[o+11],10,-1120210379),i=_(i,a,n,r,e[o+2],15,718787259),r=_(r,i,a,n,e[o+9],21,-343485551),n=v(n,s),r=v(r,c),i=v(i,l),a=v(a,u)}return[n,r,i,a]}function p(e,t,n,r,i,a){return v((t=v(v(t,e),v(r,a)))<<i|t>>>32-i,n)}function m(e,t,n,r,i,a,o){return p(t&n|~t&r,e,t,i,a,o)}function h(e,t,n,r,i,a,o){return p(t&r|n&~r,e,t,i,a,o)}function g(e,t,n,r,i,a,o){return p(t^n^r,e,t,i,a,o)}function _(e,t,n,r,i,a,o){return p(n^(t|~r),e,t,i,a,o)}function v(e,t){var n=(65535&e)+(65535&t);return(e>>16)+(t>>16)+(n>>16)<<16|65535&n}t.exports=function(e){return d.hash(e,f,16)}}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/node_modules/gulp-browserify/node_modules/crypto-browserify/md5.js`,`/node_modules/gulp-browserify/node_modules/crypto-browserify`)},{"./helpers":4,buffer:3,lYpoI2:11}],7:[function(e,t,n){(function(e,n,r,i,a,o,s,c,l){var u;t.exports=u||function(e){for(var t,n=Array(e),r=0;r<e;r++)!(3&r)&&(t=4294967296*Math.random()),n[r]=t>>>((3&r)<<3)&255;return n}}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/node_modules/gulp-browserify/node_modules/crypto-browserify/rng.js`,`/node_modules/gulp-browserify/node_modules/crypto-browserify`)},{buffer:3,lYpoI2:11}],8:[function(e,t,n){(function(n,r,i,a,o,s,c,l,u){var d=e(`./helpers`);function f(e,t){e[t>>5]|=128<<24-t%32,e[15+(t+64>>9<<4)]=t;for(var n,r,i,a=Array(80),o=1732584193,s=-271733879,c=-1732584194,l=271733878,u=-1009589776,d=0;d<e.length;d+=16){for(var f=o,h=s,g=c,_=l,v=u,y=0;y<80;y++){a[y]=y<16?e[d+y]:m(a[y-3]^a[y-8]^a[y-14]^a[y-16],1);var b=p(p(m(o,5),(b=s,r=c,i=l,(n=y)<20?b&r|~b&i:!(n<40)&&n<60?b&r|b&i|r&i:b^r^i)),p(p(u,a[y]),(n=y)<20?1518500249:n<40?1859775393:n<60?-1894007588:-899497514)),u=l,l=c,c=m(s,30),s=o,o=b}o=p(o,f),s=p(s,h),c=p(c,g),l=p(l,_),u=p(u,v)}return[o,s,c,l,u]}function p(e,t){var n=(65535&e)+(65535&t);return(e>>16)+(t>>16)+(n>>16)<<16|65535&n}function m(e,t){return e<<t|e>>>32-t}t.exports=function(e){return d.hash(e,f,20,!0)}}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/node_modules/gulp-browserify/node_modules/crypto-browserify/sha.js`,`/node_modules/gulp-browserify/node_modules/crypto-browserify`)},{"./helpers":4,buffer:3,lYpoI2:11}],9:[function(e,t,n){(function(n,r,i,a,o,s,c,l,u){function d(e,t){var n=(65535&e)+(65535&t);return(e>>16)+(t>>16)+(n>>16)<<16|65535&n}function f(e,t){var n,r=[1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298],i=[1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225],a=Array(64);e[t>>5]|=128<<24-t%32,e[15+(t+64>>9<<4)]=t;for(var o,s,c=0;c<e.length;c+=16){for(var l=i[0],u=i[1],f=i[2],p=i[3],g=i[4],_=i[5],v=i[6],y=i[7],b=0;b<64;b++)a[b]=b<16?e[b+c]:d(d(d((s=a[b-2],m(s,17)^m(s,19)^h(s,10)),a[b-7]),(s=a[b-15],m(s,7)^m(s,18)^h(s,3))),a[b-16]),n=d(d(d(d(y,m(s=g,6)^m(s,11)^m(s,25)),g&_^~g&v),r[b]),a[b]),o=d(m(o=l,2)^m(o,13)^m(o,22),l&u^l&f^u&f),y=v,v=_,_=g,g=d(p,n),p=f,f=u,u=l,l=d(n,o);i[0]=d(l,i[0]),i[1]=d(u,i[1]),i[2]=d(f,i[2]),i[3]=d(p,i[3]),i[4]=d(g,i[4]),i[5]=d(_,i[5]),i[6]=d(v,i[6]),i[7]=d(y,i[7])}return i}var p=e(`./helpers`),m=function(e,t){return e>>>t|e<<32-t},h=function(e,t){return e>>>t};t.exports=function(e){return p.hash(e,f,32,!0)}}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/node_modules/gulp-browserify/node_modules/crypto-browserify/sha256.js`,`/node_modules/gulp-browserify/node_modules/crypto-browserify`)},{"./helpers":4,buffer:3,lYpoI2:11}],10:[function(e,t,n){(function(e,t,r,i,a,o,s,c,l){n.read=function(e,t,n,r,i){var a,o,s=8*i-r-1,c=(1<<s)-1,l=c>>1,u=-7,d=n?i-1:0,f=n?-1:1,i=e[t+d];for(d+=f,a=i&(1<<-u)-1,i>>=-u,u+=s;0<u;a=256*a+e[t+d],d+=f,u-=8);for(o=a&(1<<-u)-1,a>>=-u,u+=r;0<u;o=256*o+e[t+d],d+=f,u-=8);if(a===0)a=1-l;else{if(a===c)return o?NaN:1/0*(i?-1:1);o+=2**r,a-=l}return(i?-1:1)*o*2**(a-r)},n.write=function(e,t,n,r,i,a){var o,s,c=8*a-i-1,l=(1<<c)-1,u=l>>1,d=i===23?2**-24-2**-77:0,f=r?0:a-1,p=r?1:-1,a=+(t<0||t===0&&1/t<0);for(t=Math.abs(t),isNaN(t)||t===1/0?(s=+!!isNaN(t),o=l):(o=Math.floor(Math.log(t)/Math.LN2),t*(r=2**-o)<1&&(o--,r*=2),2<=(t+=1<=o+u?d/r:d*2**(1-u))*r&&(o++,r/=2),l<=o+u?(s=0,o=l):1<=o+u?(s=(t*r-1)*2**i,o+=u):(s=t*2**(u-1)*2**i,o=0));8<=i;e[n+f]=255&s,f+=p,s/=256,i-=8);for(o=o<<i|s,c+=i;0<c;e[n+f]=255&o,f+=p,o/=256,c-=8);e[n+f-p]|=128*a}}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/node_modules/gulp-browserify/node_modules/ieee754/index.js`,`/node_modules/gulp-browserify/node_modules/ieee754`)},{buffer:3,lYpoI2:11}],11:[function(e,t,n){(function(e,n,r,i,a,o,s,c,l){var u,d,f;function p(){}(e=t.exports={}).nextTick=(d=typeof window<`u`&&window.setImmediate,f=typeof window<`u`&&window.postMessage&&window.addEventListener,d?function(e){return window.setImmediate(e)}:f?(u=[],window.addEventListener(`message`,function(e){var t=e.source;t!==window&&t!==null||e.data!==`process-tick`||(e.stopPropagation(),0<u.length&&u.shift()())},!0),function(e){u.push(e),window.postMessage(`process-tick`,`*`)}):function(e){setTimeout(e,0)}),e.title=`browser`,e.browser=!0,e.env={},e.argv=[],e.on=p,e.addListener=p,e.once=p,e.off=p,e.removeListener=p,e.removeAllListeners=p,e.emit=p,e.binding=function(e){throw Error(`process.binding is not supported`)},e.cwd=function(){return`/`},e.chdir=function(e){throw Error(`process.chdir is not supported`)}}).call(this,e(`lYpoI2`),typeof self<`u`?self:typeof window<`u`?window:{},e(`buffer`).Buffer,arguments[3],arguments[4],arguments[5],arguments[6],`/node_modules/gulp-browserify/node_modules/process/browser.js`,`/node_modules/gulp-browserify/node_modules/process`)},{buffer:3,lYpoI2:11}]},{},[1])(1)})}))(),1);x(),x(),x();var mm=e=>{if(typeof e!=`object`||!e)return!1;let t=Object.getPrototypeOf(e);return t===Object.prototype||t===null},hm=e=>Array.isArray(e)?[...e]:mm(e)?v({},e):{};function gm(e,t,n){let r=t.split(`.`),i=v({},e),a=i;for(let e=0;e<r.length;e++){let[t,i]=r[e].replace(`]`,``).split(`[`),o=e===r.length-1;if(i!==void 0){a[t]=Array.isArray(a[t])?[...a[t]]:[];let e=Number(i);if(o){a[t][e]=n;continue}a[t][e]=hm(a[t][e]),a=a[t][e];continue}if(o){a[t]=n;continue}a[t]=hm(a[t]),a=a[t]}return i}x(),x();var _m={Button:`_Button_oe4qj_1`,"Button--medium":`_Button--medium_oe4qj_34`,"Button--large":`_Button--large_oe4qj_62`,"Button-icon":`_Button-icon_oe4qj_89`,"Button--primary":`_Button--primary_oe4qj_93`,"Button--disabled":`_Button--disabled_oe4qj_123`,"Button--secondary":`_Button--secondary_oe4qj_135`,"Button--flush":`_Button--flush_oe4qj_171`,"Button--fullWidth":`_Button--fullWidth_oe4qj_179`,"Button-spinner":`_Button-spinner_oe4qj_184`};x();var vm=/^(data-.*)$/,ym=e=>{let t={};for(let n in e)Object.prototype.hasOwnProperty.call(e,n)&&vm.test(n)&&(t[n]=e[n]);return t},bm=C(`Button`,_m),xm=e=>{var t=e,{children:n,href:r,onClick:i,variant:a=`primary`,type:o,disabled:s,tabIndex:c,newTab:l,fullWidth:u,icon:d,size:f=`medium`,loading:p=!1}=t,m=S(t,[`children`,`href`,`onClick`,`variant`,`type`,`disabled`,`tabIndex`,`newTab`,`fullWidth`,`icon`,`size`,`loading`]);let[h,g]=(0,I.useState)(p);(0,I.useEffect)(()=>g(p),[p]);let _=r?`a`:o?`button`:`span`,b=ym(m);return(0,L.jsxs)(_,y(v({className:bm({primary:a===`primary`,secondary:a===`secondary`,disabled:s,fullWidth:u,[f]:!0}),onClick:e=>{i&&(g(!0),Promise.resolve(i(e)).then(()=>{g(!1)}))},type:o,disabled:s||h,tabIndex:c,target:l?`_blank`:void 0,rel:l?`noreferrer`:void 0,href:r},b),{children:[d&&(0,L.jsx)(`div`,{className:bm(`icon`),children:d}),n,h&&(0,L.jsx)(`div`,{className:bm(`spinner`),children:(0,L.jsx)(ae,{size:14})})]}))};x(),x();var Sm={InputWrapper:`_InputWrapper_qyenz_1`,"Input-label":`_Input-label_qyenz_5`,"Input-labelIcon":`_Input-labelIcon_qyenz_17`,"Input-disabledIcon":`_Input-disabledIcon_qyenz_24`,"Input-input":`_Input-input_qyenz_29`,"Input-select":`_Input-select_qyenz_61`,"Input-selectIcon":`_Input-selectIcon_qyenz_71`,Input:`_Input_qyenz_1`,"Input--readOnly":`_Input--readOnly_qyenz_111`,"Input-radioGroupItems":`_Input-radioGroupItems_qyenz_150`,"Input-radio":`_Input-radio_qyenz_150`,"Input-radioInner":`_Input-radioInner_qyenz_179`,"Input-radioInput":`_Input-radioInput_qyenz_261`},Cm=C(`Input`,Sm),wm=({children:e,icon:t,label:n,el:r=`label`,readOnly:i,className:a})=>{let o=r,s=P(`field-readonly`);return(0,L.jsxs)(o,{className:a,children:[(0,L.jsxs)(`div`,{className:Cm(`label`),children:[t?(0,L.jsx)(`div`,{className:Cm(`labelIcon`),children:t}):(0,L.jsx)(L.Fragment,{}),n,i&&(0,L.jsx)(`div`,{className:Cm(`disabledIcon`),title:s,children:(0,L.jsx)(j,{size:`12`})})]}),e]})},Tm=({children:e,icon:t,label:n,el:r=`label`,readOnly:i})=>{let a=F(e=>e.overrides),o=(0,I.useMemo)(()=>a.fieldLabel||wm,[a]);return n?(0,L.jsx)(o,{label:n,icon:t,className:Cm({readOnly:i}),readOnly:i,el:r,children:e}):(0,L.jsx)(L.Fragment,{children:e})};x(),x(),x(),x();var Em={ArrayField:`_ArrayField_62huh_5`,"ArrayField--isDraggingFrom":`_ArrayField--isDraggingFrom_62huh_30`,"ArrayField-addButton":`_ArrayField-addButton_62huh_38`,"ArrayField--hasItems":`_ArrayField--hasItems_62huh_58`,"ArrayField-inner":`_ArrayField-inner_62huh_93`,ArrayFieldItem:`_ArrayFieldItem_62huh_101`,"ArrayFieldItem--isDragging":`_ArrayFieldItem--isDragging_62huh_110`,"ArrayFieldItem--isExpanded":`_ArrayFieldItem--isExpanded_62huh_114`,"ArrayFieldItem-summary":`_ArrayFieldItem-summary_62huh_132`,"ArrayFieldItem--noFields":`_ArrayFieldItem--noFields_62huh_167`,"ArrayField--addDisabled":`_ArrayField--addDisabled_62huh_176`,"ArrayFieldItem-body":`_ArrayFieldItem-body_62huh_228`,"ArrayFieldItem-fieldset":`_ArrayFieldItem-fieldset_62huh_237`,"ArrayFieldItem-rhs":`_ArrayFieldItem-rhs_62huh_250`,"ArrayFieldItem-actions":`_ArrayFieldItem-actions_62huh_256`};x(),x();function Dm(e,t){let n=(0,I.useContext)(e);if(!n)throw Error(`useContextStore must be used inside context`);return k(n,Ct(t))}function Om(e){return({children:t,value:n})=>{let[r]=(0,I.useState)(()=>dt(()=>n));return(0,L.jsx)(e.Provider,{value:r,children:t})}}function km(e){let t=(0,I.createContext)(dt(A(()=>e)));return{ctx:t,Provider:Om(t)}}var Am=km({}),jm=()=>(0,I.useContext)(Am.ctx);function Mm(e){let t=(0,I.useContext)(Am.ctx);if(!t)throw Error(`useContextStore must be used inside context`);return k(t,Ct(e))}x(),x();var Nm=C(`DragIcon`,{DragIcon:`_DragIcon_5e515_1`,"DragIcon--disabled":`_DragIcon--disabled_5e515_10`}),Pm=({isDragDisabled:e})=>(0,L.jsx)(`div`,{className:Nm({disabled:e}),children:(0,L.jsx)(`svg`,{viewBox:`0 0 20 20`,width:`12`,fill:`currentColor`,children:(0,L.jsx)(`path`,{d:`M7 2a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 2zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 8zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 7 14zm6-8a2 2 0 1 0-.001-4.001A2 2 0 0 0 13 6zm0 2a2 2 0 1 0 .001 4.001A2 2 0 0 0 13 8zm0 6a2 2 0 1 0 .001 4.001A2 2 0 0 0 13 14z`})})});x(),x();var{Delay:Fm,Distance:Im}=Ru,Lm=[new Fm({value:200,tolerance:10})],Rm=[new Fm({value:200,tolerance:10}),new Im({value:5})],zm=({other:e=Rm,mouse:t,touch:n=Lm}={touch:Lm,other:Rm})=>{let[r]=(0,I.useState)(()=>[Hu.configure({activationConstraints(r,i){let{pointerType:a,target:o}=r;return a===`mouse`&&lc(o)&&(i.handle===o||i.handle?.contains(o))?t:a===`touch`?n:e}})]);return r};x(),x(),x();var Bm=`increasing`,Vm=(e,t)=>{let{dragOperation:n,droppable:r}=e,{shape:i}=r,{position:a}=n,o=n.shape?.current;if(!o||!i)return null;let s=i.center,c=Math.sqrt((s.x-t.x)**2+(s.y-t.y)**2),l=Math.sqrt((s.x-a.current.x)**2+(s.y-a.current.y)**2);return Bm=l===c?Bm:l<c?`decreasing`:`increasing`,o.center,r.id.toString(),Bm===`decreasing`?{id:r.id,value:1,type:ba.Collision}:null};x();var Hm=(e,t)=>e===`dynamic`?Math.abs(t.y)>Math.abs(t.x)?t.y===0?null:t.y>0?`down`:`up`:t.x===0?null:t.x>0?`right`:`left`:e===`x`?t.x===0?null:t.x>0?`right`:`left`:t.y===0?null:t.y>0?`down`:`up`;x();var Um=(e,t,n,r=0)=>{let i=e.boundingRectangle,a=t.center;if(n===`down`){let e=r*t.boundingRectangle.height;return i.bottom>=a.y+e}if(n===`up`){let e=r*t.boundingRectangle.height;return i.top<a.y-e}if(n===`left`){let e=r*t.boundingRectangle.width;return a.x-e>=i.left}let o=r*t.boundingRectangle.width;return i.right-o>=a.x};x();var Wm=10,Gm={current:{x:0,y:0},delta:{x:0,y:0},previous:{x:0,y:0},direction:null},Km=(e,t=`dynamic`)=>(Gm.current=e,Gm.delta={x:e.x-Gm.previous.x,y:e.y-Gm.previous.y},Gm.direction=Hm(t,Gm.delta)||Gm.direction,(Math.abs(Gm.delta.x)>Wm||Math.abs(Gm.delta.y)>Wm)&&(Gm.previous=Mr.from(e)),Gm);x();var qm=({dragOperation:e,droppable:t})=>{let n=e.position.current;if(!n)return null;let{id:r}=t;return t.shape&&t.shape.containsPoint(n)?{id:r,value:1/Mr.distance(t.shape.center,n),type:ba.PointerIntersection,priority:ya.High}:null},Jm=e=>{let{dragOperation:t,droppable:n}=e,{shape:r,position:i}=t;if(!n.shape)return null;let a=r?Nr.from(r.current.boundingRectangle).corners:void 0,o=Nr.from(n.shape.boundingRectangle).corners.reduce((e,t,n)=>e+Mr.distance(Mr.from(t),a?.[n]??i.current),0)/4;return{id:n.id,value:1/o,type:ba.Collision,priority:ya.Normal}};x();var Ym=dt(()=>({fallbackEnabled:!1})),Xm=``,Zm=(e,t=.05)=>(n=>{let{dragOperation:r,droppable:i}=n,{position:a}=r,o=r.shape?.current,{shape:s}=i;if(!o||!s)return null;let{center:c}=o,{fallbackEnabled:l}=Ym.getState(),u=Km(a.current,e),d={direction:u.direction},{center:f}=s,p=Um(o,s,u.direction,t);if(r.source?.id===i.id){let e=Vm(n,u.previous);if(i.id.toString(),e)return y(v({},e),{priority:ya.Highest,data:d})}let m=o.intersectionArea(s),h=m/s.area;if(m&&p){i.id.toString(),u.direction;let e={id:i.id,value:h,priority:ya.High,type:ba.Collision},t=Xm===i.id;return Xm=``,y(v({},e),{id:t?`flush`:e.id,data:d})}if(l&&r.source?.id!==i.id){let t=s.boundingRectangle.right>o.boundingRectangle.left&&s.boundingRectangle.left<o.boundingRectangle.right,r=s.boundingRectangle.bottom>o.boundingRectangle.top&&s.boundingRectangle.top<o.boundingRectangle.bottom;if(e===`y`&&t||r){let t=Jm(n);if(t)return d.direction=Hm(e,{x:o.center.x-(i.shape?.center.x||0),y:o.center.y-(i.shape?.center.y||0)}),m?(i.id.toString(),Xm=i.id,y(v({},t),{priority:ya.Low,data:d})):(i.id.toString(),y(v({},t),{priority:ya.Lowest,data:d}))}}return i.id.toString(),null});x();var Qm=(e,t=`ltr`)=>e===`up`||t===`ltr`&&e===`left`||t===`rtl`&&e===`right`?`before`:`after`,$m=({position:e,sourceIndex:t,targetIndex:n,isSameZone:r})=>{let i=n;return r&&i>=t&&--i,e===`after`&&(i+=1),i},eh=({children:e,onDragStart:t,onDragEnd:n,onMove:r})=>{let i=zm({mouse:[new Ru.Distance({value:5})]});return(0,L.jsx)(Ld,{sensors:i,onDragStart:e=>t(e.operation.source?.id.toString()??``),onDragOver:(e,t)=>{e.preventDefault();let{operation:n}=e,{source:i,target:a}=n;if(!i||!a)return;let o=i.data.index,s=a.data.index,c=t.collisionObserver.collisions[0]?.data;o!==s&&i.id!==a.id&&r({source:o,target:$m({position:Qm(c?.direction),sourceIndex:o,targetIndex:s,isSameZone:!0})})},onDragEnd:()=>{setTimeout(()=>{n()},250)},children:e})},th=({id:e,index:t,disabled:n,children:r,type:i=`item`})=>{let{ref:a,isDragging:o,isDropping:s,handleRef:c}=Fp({id:e,type:i,index:t,disabled:n,data:{index:t},collisionDetector:Zm(`y`)});return r({isDragging:o,isDropping:s,ref:a,handleRef:c})};x();var nh=(0,I.createContext)({}),rh=()=>{let e=(0,I.useContext)(nh);return y(v({},e),{readOnlyFields:e.readOnlyFields||{}})},ih=({children:e,name:t,subName:n,wildcardName:r=t,readOnlyFields:i})=>{let a=`${t}.${n}`,o=`${r}.${n}`,s=(0,I.useMemo)(()=>Object.keys(i).reduce((e,n)=>{if(n.indexOf(a)>-1||n.indexOf(o)>-1){let a=new RegExp(`^(${t}|${r}).`.replace(/\[/g,`\\[`).replace(/\]/g,`\\]`).replace(/\./g,`\\.`).replace(/\*/g,`\\*`)),o=n.replace(a,``);return y(v({},e),{[o]:i[n]})}return e},{}),[t,n,r,i]);return(0,L.jsx)(nh.Provider,{value:{readOnlyFields:s,localName:n},children:e})};x();var ah=(e,t)=>t.split(`.`).reduce((e,t)=>{if(!e)return;let[n,r]=t.replace(`]`,``).split(`[`),i=e[n];return r&&i?i[parseInt(r)]:i},e);x();var oh=(0,I.memo)(({field:e,id:t,index:n,name:r,subName:i,localName:a,onChange:o,forceReadOnly:s})=>{let c=n===void 0?r:`${r}[${n}]`,l=r?`${c}.${i}`:i,u=n===void 0?a??i:`${a}[${n}]`,d=n===void 0?a:`${a}[*]`,f=`${u}.${i}`,p=`${d}.${i}`,{readOnlyFields:m}=rh(),h=s||(m[l]===void 0?m[p]:m[f]),g=e.label||i;return(0,L.jsx)(ih,{name:u,wildcardName:d,subName:i,readOnlyFields:m,children:(0,L.jsx)(Uh,{name:l,label:g,id:t,readOnly:h,field:y(v({},e),{label:g}),onChange:(e,t)=>{o(e,t,i)}})})}),sh=C(`ArrayField`,Em),ch=C(`ArrayFieldItem`,Em),lh=(0,I.memo)(({index:e,originalIndex:t,field:n,name:r})=>{let i=Mm(t=>ah(t,`${[r]}[${e}]`)),a=P(`field-arrayitem-summary`,{index:t});return(0,I.useMemo)(()=>i&&n.getItemSummary?n.getItemSummary(i,e):a,[i,n,t,e,a])}),uh=(0,I.memo)(({id:e,arrayId:t,index:n,dragIndex:r,originalIndex:i,field:a,onChange:o,onToggleExpand:s,readOnly:c,actions:l,name:u,localName:d})=>{let f=F(n=>n.state.ui.arrayState[t]?.openId===e),p=F(e=>e.permissions.getPermissions({item:e.selectedItem}).edit),m=(0,I.useMemo)(()=>a.arrayFields?Object.values(a.arrayFields).some(e=>e.type!==`slot`&&e.visible!==!1):!1,[a.arrayFields]);return(0,L.jsx)(th,{id:e,index:r,disabled:c,children:({isDragging:t,ref:r,handleRef:h})=>(0,L.jsxs)(`div`,{ref:r,className:ch({isExpanded:f&&m,isDragging:t,noFields:!m}),children:[(0,L.jsxs)(`div`,{ref:h,onClick:n=>{t||(n.preventDefault(),n.stopPropagation(),m&&s(e,f))},className:ch(`summary`),children:[(0,L.jsx)(lh,{index:n,originalIndex:i,field:a,name:u}),(0,L.jsxs)(`div`,{className:ch(`rhs`),children:[!c&&(0,L.jsx)(`div`,{className:ch(`actions`),children:l}),(0,L.jsx)(`div`,{children:(0,L.jsx)(Pm,{})})]})]}),(0,L.jsx)(`div`,{className:ch(`body`),children:f&&m&&(0,L.jsx)(`fieldset`,{className:ch(`fieldset`),children:Object.keys(a.arrayFields).map(t=>{let r=a.arrayFields[t];return(0,L.jsx)(oh,{id:`${e}_${t}`,name:u,index:n,subName:t,localName:d,field:r,onChange:o,forceReadOnly:!p},`${e}_${t}_${n}`)})})})]})})}),dh=({field:e,onChange:t,id:n,name:r=n,label:i,labelIcon:a,readOnly:o,Label:s=e=>(0,L.jsx)(`div`,v({},e))})=>{let c=F(e=>e.setUi),l=N(),u=jm(),{localName:d=r}=rh(),f=()=>ah(u.getState(),r)??[],p=(0,I.useCallback)(()=>{let{state:e}=l.getState(),t=e.ui.arrayState[n];if(t?.items?.length)return t;let r=f();return{items:Array.from(r||[]).map((e,t)=>({_originalIndex:t,_currentIndex:t,_arrayId:`${n}-${t}`})),openId:``}},[l,n,f,r]),m=Mm(()=>f().length),h=(0,I.useMemo)(p,[p]),g=F(e=>e.state.ui.arrayState[n]??h),_=N(),b=(0,I.useCallback)(e=>{let t=_.getState().state;return{arrayState:y(v({},t.ui.arrayState),{[n]:v(v({},p()),e)})}},[_]),x=(0,I.useCallback)(()=>p().items.reduce((e,t)=>t._originalIndex>e?t._originalIndex:e,-1),[]),S=(0,I.useCallback)(e=>{let t=x(),r=p(),i=Array.from(e||[]).map((e,i)=>{let a=r.items[i],o={_originalIndex:a?._originalIndex??t+1,_currentIndex:a?._currentIndex??i,_arrayId:r.items[i]?._arrayId||`${n}-${t+1}`};return o._originalIndex>t&&(t=o._originalIndex),o});return y(v({},r),{items:i})},[]),[C,w]=(0,I.useState)(``),T=!!C,E=(0,I.useRef)([]);(0,I.useEffect)(()=>{E.current=f()},[]);let D=(0,I.useCallback)(t=>{if(e.type!==`array`||!e.arrayFields)return;let n=_.getState().config;return ce({value:t,fields:e.arrayFields,mappers:{slot:({value:e})=>e.map(e=>oe(e,n,!0))},config:n})},[_,e]),O=(0,I.useCallback)(()=>{let e=p(),t=e.items.map((e,t)=>y(v({},e),{_currentIndex:t})),r=_.getState().state,i={arrayState:y(v({},r.ui.arrayState),{[n]:y(v({},e),{items:t})})};c(i,!1)},[]),k=(0,I.useCallback)(e=>{let n=S(e);c(b(n),!1),t(e)},[S,c,b,t]);(0,I.useEffect)(()=>{let e=S(f());c(b(e),!1)},[m]);let A=P(`field-arrayitem-duplicate`),ee=P(`field-arrayitem-delete`);if(e.type!==`array`||!e.arrayFields)return null;let ne=e.max!==void 0&&g?.items.length>=e.max||o;return(0,L.jsx)(s,{label:i||r,icon:a||(0,L.jsx)(me,{size:16}),el:`div`,readOnly:o,children:(0,L.jsx)(eh,{onDragStart:e=>{E.current=f(),w(e),O()},onDragEnd:()=>{w(``),t(E.current);let e=u.getState();u.setState(gm(e,r,E.current)),O()},onMove:e=>{let t=p();if(t.items[e.source]._arrayId!==C)return;let r=Ke(E.current,e.source,e.target),i=Ke(t.items,e.source,e.target),a=_.getState().state,o={arrayState:y(v({},a.ui.arrayState),{[n]:y(v({},t),{items:i})})};c(o,!1),E.current=r},children:(0,L.jsxs)(`div`,{className:sh({hasItems:m>0,addDisabled:ne}),children:[g.items.length>0&&(0,L.jsx)(`div`,{className:sh(`inner`),"data-dnd-container":!0,children:g.items.map((i,a)=>{let{_arrayId:s=`${n}-${a}`,_originalIndex:l=a,_currentIndex:u=a}=i;return(0,L.jsx)(uh,{index:u,dragIndex:a,originalIndex:l,arrayId:n,id:s,readOnly:o,field:e,name:r,localName:d,onChange:(e,n,r)=>{let i=f(),o=Array.from(i||[])[a]||{};t(Re(i,a,y(v({},o),{[r]:e})),n)},onToggleExpand:(e,t)=>{c(b(t?{openId:``}:{openId:e}))},actions:(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(`div`,{className:ch(`action`),children:(0,L.jsx)(He,{type:`button`,disabled:!!ne,onClick:e=>{e.stopPropagation();let t=[...f()||[]],n=D(t[a]);t.splice(a,0,n),k(t)},title:A,children:(0,L.jsx)(Le,{size:16})})}),(0,L.jsx)(`div`,{className:ch(`action`),children:(0,L.jsx)(He,{type:`button`,disabled:e.min!==void 0&&e.min>=g.items.length,onClick:e=>{e.stopPropagation();let t=[...f()||[]];t.splice(a,1),k(t)},title:ee,children:(0,L.jsx)(Qe,{size:16})})})]})},s)})}),!ne&&(0,L.jsx)(`button`,{type:`button`,className:sh(`addButton`),onClick:()=>{if(T)return;let t=f()||[],n=typeof e.defaultItemProps==`function`?e.defaultItemProps(t.length):e.defaultItemProps??{},r=M(D(n),e.arrayFields),i=[...t,r];k(i)},children:(0,L.jsx)(te,{size:21})})]})})})};x(),x(),x();var fh=(e,t=!0)=>Mm(n=>t?ah(n,e):void 0);x();var ph=e=>F(t=>t.state.ui.field.focus===e),mh=(e,t,{tracked:n=!0,fallback:r}={})=>{let i=fh(e,n),a=ph(e),[o,s]=(0,I.useState)(i),c=(0,I.useCallback)((e,...n)=>{s(e),t(e,...n)},[t]);return(0,I.useEffect)(()=>{n&&(a||s(i))},[n,a,i]),n?[r!==void 0&&o==null?r:o,c]:[void 0,t]},hh=C(`Input`,Sm),gh=({field:e,onChange:t,readOnly:n,id:r,name:i=r,label:a,labelIcon:o,Label:s})=>{let[c,l]=mh(i,t,{fallback:``});return(0,L.jsx)(s,{label:a||i,icon:o||(0,L.jsxs)(L.Fragment,{children:[e.type===`text`&&(0,L.jsx)(ze,{size:16}),e.type===`number`&&(0,L.jsx)(at,{size:16})]}),readOnly:n,children:(0,L.jsx)(`input`,{className:hh(`input`),autoComplete:`off`,type:e.type,title:a||i,name:i,value:c,onChange:t=>{if(e.type===`number`){let n=Number(t.currentTarget.value);if(e.min!==void 0&&n<e.min||e.max!==void 0&&n>e.max)return;l(n)}else l(t.currentTarget.value)},readOnly:n,tabIndex:n?-1:void 0,id:r,min:e.type===`number`?e.min:void 0,max:e.type===`number`?e.max:void 0,placeholder:e.type===`text`||e.type===`number`?e.placeholder:void 0,step:e.type===`number`?e.step:void 0})})};x(),x(),x();var _h={"ExternalInput-actions":`_ExternalInput-actions_143vl_1`,"ExternalInput-button":`_ExternalInput-button_143vl_5`,"ExternalInput--dataSelected":`_ExternalInput--dataSelected_143vl_34`,"ExternalInput--readOnly":`_ExternalInput--readOnly_143vl_41`,"ExternalInput-detachButton":`_ExternalInput-detachButton_143vl_48`,ExternalInput:`_ExternalInput_143vl_1`,ExternalInputModal:`_ExternalInputModal_143vl_118`,"ExternalInputModal-grid":`_ExternalInputModal-grid_143vl_128`,"ExternalInputModal--filtersToggled":`_ExternalInputModal--filtersToggled_143vl_139`,"ExternalInputModal-filters":`_ExternalInputModal-filters_143vl_144`,"ExternalInputModal-masthead":`_ExternalInputModal-masthead_143vl_164`,"ExternalInputModal-tableWrapper":`_ExternalInputModal-tableWrapper_143vl_173`,"ExternalInputModal-table":`_ExternalInputModal-table_143vl_173`,"ExternalInputModal-thead":`_ExternalInputModal-thead_143vl_189`,"ExternalInputModal-th":`_ExternalInputModal-th_143vl_189`,"ExternalInputModal-td":`_ExternalInputModal-td_143vl_204`,"ExternalInputModal-tr":`_ExternalInputModal-tr_143vl_210`,"ExternalInputModal-tbody":`_ExternalInputModal-tbody_143vl_217`,"ExternalInputModal--hasData":`_ExternalInputModal--hasData_143vl_244`,"ExternalInputModal-loadingBanner":`_ExternalInputModal-loadingBanner_143vl_248`,"ExternalInputModal--isLoading":`_ExternalInputModal--isLoading_143vl_265`,"ExternalInputModal-searchForm":`_ExternalInputModal-searchForm_143vl_269`,"ExternalInputModal-search":`_ExternalInputModal-search_143vl_269`,"ExternalInputModal-searchIcon":`_ExternalInputModal-searchIcon_143vl_306`,"ExternalInputModal-searchIconText":`_ExternalInputModal-searchIconText_143vl_333`,"ExternalInputModal-searchInput":`_ExternalInputModal-searchInput_143vl_343`,"ExternalInputModal-searchActions":`_ExternalInputModal-searchActions_143vl_358`,"ExternalInputModal-searchActionIcon":`_ExternalInputModal-searchActionIcon_143vl_371`,"ExternalInputModal-footerContainer":`_ExternalInputModal-footerContainer_143vl_375`,"ExternalInputModal-footer":`_ExternalInputModal-footer_143vl_375`,"ExternalInputModal-field":`_ExternalInputModal-field_143vl_388`};x(),x();var vh=C(`Modal`,{Modal:`_Modal_g5xob_1`,"Modal--isOpen":`_Modal--isOpen_g5xob_15`,"Modal-inner":`_Modal-inner_g5xob_19`}),yh=({children:e,onClose:t,isOpen:n})=>{let[r,i]=(0,I.useState)(null);return(0,I.useEffect)(()=>{i(document.getElementById(`puck-portal-root`))},[]),r?(0,md.createPortal)((0,L.jsx)(`div`,{className:vh({isOpen:n}),onClick:t,children:(0,L.jsx)(`div`,{className:vh(`inner`),onClick:e=>e.stopPropagation(),children:e})}),r):(0,L.jsx)(`div`,{})};x(),x();var bh=C(`Heading`,{Heading:`_Heading_97eh4_1`,"Heading--xxxxl":`_Heading--xxxxl_97eh4_12`,"Heading--xxxl":`_Heading--xxxl_97eh4_18`,"Heading--xxl":`_Heading--xxl_97eh4_22`,"Heading--xl":`_Heading--xl_97eh4_26`,"Heading--l":`_Heading--l_97eh4_30`,"Heading--m":`_Heading--m_97eh4_34`,"Heading--s":`_Heading--s_97eh4_38`,"Heading--xs":`_Heading--xs_97eh4_42`}),xh=({children:e,rank:t,size:n=`m`})=>{let r=t?`h${t}`:`span`;return(0,L.jsx)(r,{className:bh({[n]:!0}),children:e})};x();var Sh=C(`ExternalInput`,_h),Q=C(`ExternalInputModal`,_h),Ch=({count:e})=>{let t=P(`field-external-result-singular`,{count:e}),n=P(`field-external-result-plural`,{count:e});return(0,L.jsx)(`span`,{className:Q(`footer`),children:e===1?t:n})},wh={},Th=({field:e,onChange:t,value:n=null,name:r,id:i,readOnly:a})=>{let{mapProp:o=e=>e,mapRow:s=e=>e,filterFields:c}=e||{},{enabled:l}=e.cache??{enabled:!0},[u,d]=(0,I.useState)([]),[f,p]=(0,I.useState)(!1),[m,h]=(0,I.useState)(!0),g=!!c,[_,x]=(0,I.useState)(e.initialFilters||{}),[S,C]=(0,I.useState)(g),w=(0,I.useMemo)(()=>u.map(s),[u]),T=(0,I.useMemo)(()=>{let e=new Set;for(let t of w)for(let n of Object.keys(t))(typeof t[n]==`string`||typeof t[n]==`number`||(0,I.isValidElement)(t[n]))&&e.add(n);return Array.from(e)},[w]),[E,D]=(0,I.useState)(e.initialQuery||``),O=(0,I.useCallback)((t,n)=>b(null,null,function*(){h(!0);let r=`${i}-${t}-${JSON.stringify(n)}`,a;a=l&&wh[r]?wh[r]:yield e.fetchList({query:t,filters:n}),a&&(d(a),h(!1),l&&(wh[r]=a))}),[i,e]),k=(0,I.useCallback)(t=>e.renderFooter?e.renderFooter(t):(0,L.jsx)(Ch,{count:t.items.length}),[e.renderFooter]);(0,I.useEffect)(()=>{O(E,_)},[]);let A=P(`field-external-item`),ee=P(`field-external-search`),te=P(`field-external-togglefilters`),ne=P(`field-external-selectdata`);return(0,L.jsxs)(`div`,{className:Sh({dataSelected:!!n,modalVisible:f,readOnly:a}),id:i,children:[(0,L.jsxs)(`div`,{className:Sh(`actions`),children:[(0,L.jsx)(`button`,{type:`button`,onClick:()=>p(!0),className:Sh(`button`),disabled:a,children:n?e.getItemSummary?e.getItemSummary(n):A:(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(de,{size:`16`}),(0,L.jsx)(`span`,{children:e.placeholder})]})}),n&&(0,L.jsx)(`button`,{type:`button`,className:Sh(`detachButton`),onClick:()=>{t(null)},disabled:a,children:(0,L.jsx)(_e,{size:16})})]}),(0,L.jsx)(yh,{onClose:()=>p(!1),isOpen:f,children:(0,L.jsxs)(`form`,{className:Q({isLoading:m,loaded:!m,hasData:w.length>0,filtersToggled:S}),onSubmit:e=>{e.preventDefault(),e.stopPropagation(),O(E,_)},children:[(0,L.jsx)(`div`,{className:Q(`masthead`),children:e.showSearch?(0,L.jsxs)(`div`,{className:Q(`searchForm`),children:[(0,L.jsxs)(`label`,{className:Q(`search`),children:[(0,L.jsx)(`span`,{className:Q(`searchIconText`),children:ee}),(0,L.jsx)(`div`,{className:Q(`searchIcon`),children:(0,L.jsx)(Ee,{size:`18`})}),(0,L.jsx)(`input`,{className:Q(`searchInput`),name:`q`,type:`search`,placeholder:e.placeholder,onChange:e=>{D(e.currentTarget.value)},autoComplete:`off`,value:E})]}),(0,L.jsxs)(`div`,{className:Q(`searchActions`),children:[(0,L.jsx)(xm,{type:`submit`,loading:m,fullWidth:!0,children:ee}),g&&(0,L.jsx)(`div`,{className:Q(`searchActionIcon`),children:(0,L.jsx)(He,{type:`button`,title:te,onClick:e=>{e.preventDefault(),e.stopPropagation(),C(!S)},children:(0,L.jsx)(De,{size:20})})})]})]}):(0,L.jsx)(xh,{rank:`2`,size:`xs`,children:e.placeholder||ne})}),(0,L.jsxs)(`div`,{className:Q(`grid`),children:[g&&(0,L.jsx)(`div`,{className:Q(`filters`),children:g&&Object.keys(c).map(e=>{let t=c[e];return(0,L.jsx)(`div`,{className:Q(`field`),children:(0,L.jsx)(wm,{label:t.label||e,children:(0,L.jsx)(Gh,{field:t,id:`external_field_${e}_filter`,value:_[e],onChange:t=>{x(n=>{let r=y(v({},n),{[e]:t});return O(E,r),r})}})})},e)})}),(0,L.jsxs)(`div`,{className:Q(`tableWrapper`),children:[(0,L.jsxs)(`table`,{className:Q(`table`),children:[(0,L.jsx)(`thead`,{className:Q(`thead`),children:(0,L.jsx)(`tr`,{className:Q(`tr`),children:T.map(e=>(0,L.jsx)(`th`,{className:Q(`th`),style:{textAlign:`left`},children:e},e))})}),(0,L.jsx)(`tbody`,{className:Q(`tbody`),children:w.map((e,n)=>(0,L.jsx)(`tr`,{style:{whiteSpace:`nowrap`},className:Q(`tr`),onClick:()=>{t(o(u[n])),p(!1)},children:T.map(t=>(0,L.jsx)(`td`,{className:Q(`td`),children:e[t]},t))},n))})]}),(0,L.jsx)(`div`,{className:Q(`loadingBanner`),children:(0,L.jsx)(ae,{size:24})})]})]}),(0,L.jsx)(`div`,{className:Q(`footerContainer`),children:(0,L.jsx)(k,{items:w})})]})})]})},Eh=({field:e,onChange:t,id:n,name:r=n,label:i,labelIcon:a,Label:o,readOnly:s})=>{let c=fh(r),l=e,u=e,d=P(`field-external-selectdata`);return(0,I.useEffect)(()=>{u.adaptor&&console.error("Warning: The `adaptor` API is deprecated. Please use updated APIs on the `external` field instead. This will be a breaking change in a future release.")},[]),e.type===`external`?(0,L.jsx)(o,{label:i||r,icon:a||(0,L.jsx)(de,{size:16}),el:`div`,children:(0,L.jsx)(Th,{name:r,field:y(v({},l),{placeholder:u.adaptor?.name?`Select from ${u.adaptor.name}`:l.placeholder||d,mapProp:u.adaptor?.mapProp||l.mapProp,mapRow:l.mapRow,fetchList:u.adaptor?.fetchList?()=>b(null,null,function*(){return yield u.adaptor.fetchList(u.adaptorParams)}):l.fetchList}),onChange:t,value:c,id:n,readOnly:s})}):null};x();var Dh=C(`Input`,Sm),Oh=({field:e,onChange:t,readOnly:n,id:r,name:i=r,label:a,labelIcon:o,Label:s})=>{let c=fh(i);return e.type!==`radio`||!e.options?null:(0,L.jsx)(s,{icon:o||(0,L.jsx)(Pe,{size:16}),label:a||i,readOnly:n,el:`div`,children:(0,L.jsx)(`div`,{className:Dh(`radioGroupItems`),id:r,children:e.options.map(e=>(0,L.jsxs)(`label`,{className:Dh(`radio`),children:[(0,L.jsx)(`input`,{type:`radio`,className:Dh(`radioInput`),value:JSON.stringify({value:e.value}),name:i,onChange:e=>{t(JSON.parse(e.target.value).value)},disabled:n,checked:c===e.value}),(0,L.jsx)(`div`,{className:Dh(`radioInner`),children:e.label||e.value?.toString()})]},e.label+e.value))})})};x();var kh=C(`Input`,Sm),Ah=({field:e,onChange:t,label:n,labelIcon:r,Label:i,id:a,name:o=a,readOnly:s})=>{let c=fh(o);return e.type!==`select`||!e.options?null:(0,L.jsx)(i,{label:n||o,icon:r||(0,L.jsx)(Ae,{size:16}),readOnly:s,children:(0,L.jsxs)(`div`,{className:kh(`select`),children:[(0,L.jsx)(`select`,{id:a,title:n||o,className:kh(`input`),disabled:s,onChange:e=>{t(JSON.parse(e.target.value).value)},value:JSON.stringify({value:c}),children:e.options.map(e=>(0,L.jsx)(`option`,{label:e.label,value:JSON.stringify({value:e.value})},e.label+JSON.stringify(e.value)))}),(0,L.jsx)(Ae,{size:18,className:kh(`selectIcon`)})]})})};x();var jh=C(`Input`,Sm),Mh=({field:e,onChange:t,readOnly:n,id:r,name:i=r,label:a,labelIcon:o,Label:s})=>{let[c,l]=mh(i,t,{fallback:``});return(0,L.jsx)(s,{label:a||i,icon:o||(0,L.jsx)(ze,{size:16}),readOnly:n,children:(0,L.jsx)(`textarea`,{id:r,className:jh(`input`),autoComplete:`off`,name:i,value:c,onChange:e=>l(e.currentTarget.value),readOnly:n,tabIndex:n?-1:void 0,rows:5,placeholder:e.type===`textarea`?e.placeholder:void 0})})};x(),x();var Nh=(0,I.memo)(e=>(0,L.jsx)(mt,y(v({},e),{editor:null,menu:(0,L.jsx)(ft,{field:e.field,editor:null,editorState:null,readOnly:e.readOnly??!1}),children:(0,L.jsx)(`div`,{className:`rich-text`,dangerouslySetInnerHTML:{__html:e.content},contentEditable:!0})})));Nh.displayName=`EditorFallback`;var Ph=(0,I.lazy)(()=>l(()=>import(`./Editor-44C53YAG-B6xXZB7d.js`).then(e=>({default:e.Editor})),__vite__mapDeps([7,1,2,3,5,4,6,8,9,10,11,12,13,14,15,16,17,18,19]))),Fh=({onChange:e,readOnly:t=!1,id:n,name:r=n,label:i,labelIcon:a,Label:o,field:s})=>{let c={onChange:e,content:fh(r),readOnly:t,field:s,id:n,name:r};return(0,L.jsx)(L.Fragment,{children:(0,L.jsx)(o,{label:i||r,icon:a||(0,L.jsx)(ze,{size:16}),readOnly:t,el:`div`,children:(0,L.jsx)(I.Suspense,{fallback:(0,L.jsx)(Nh,v({},c)),children:(0,L.jsx)(Ph,v({},c))})})})};x(),x();var Ih=C(`ObjectField`,{ObjectField:`_ObjectField_c5reb_1`,"ObjectField-fieldset":`_ObjectField-fieldset_c5reb_10`}),Lh=({field:e,onChange:t,id:n,name:r=n,label:i,labelIcon:a,Label:o,readOnly:s})=>{let{localName:c=r}=rh(),l=jm(),u=F(e=>e.permissions.getPermissions({item:e.selectedItem}).edit),d=()=>ah(l.getState(),r)??{};return e.type!==`object`||!e.objectFields?null:(0,L.jsx)(o,{label:i||r,icon:a||(0,L.jsx)(Oe,{size:16}),el:`div`,readOnly:s,children:(0,L.jsx)(`div`,{className:Ih(),children:(0,L.jsx)(`fieldset`,{className:Ih(`fieldset`),children:Object.keys(e.objectFields).map(i=>{let a=e.objectFields[i],o=`${c}.${i}`;return(0,L.jsx)(oh,{id:`${n}_${i}`,name:r,subName:i,localName:c,field:a,forceReadOnly:!u,onChange:(e,n,r)=>{let i=d();i[r]!==e&&t(y(v({},i),{[r]:e}),n)}},o)})})})})};x();var Rh=()=>{if(I.useId!==void 0)return I.useId();let[e]=(0,I.useState)(Ve());return e},zh=C(`Input`,Sm),Bh=C(`InputWrapper`,Sm),Vh={array:dh,external:Eh,object:Lh,select:Ah,textarea:Mh,radio:Oh,text:gh,number:gh,richtext:Fh};function Hh(e){let t=F(e=>e.dispatch),n=F(e=>e.overrides),r=F(Ct(e=>e.selectedItem?.readOnly)),i=(0,I.useContext)(nh),{id:a,Label:o=Tm}=e,s=e.field,c=s.label,l=s.labelIcon,u=Rh(),d=a||u,f=(0,I.useMemo)(()=>y(v({},n.fieldTypes),{custom:n.fieldTypes?.custom,array:n.fieldTypes?.array||Vh.array,external:n.fieldTypes?.external||Vh.external,object:n.fieldTypes?.object||Vh.object,select:n.fieldTypes?.select||Vh.select,textarea:n.fieldTypes?.textarea||Vh.textarea,radio:n.fieldTypes?.radio||Vh.radio,text:n.fieldTypes?.text||Vh.text,number:n.fieldTypes?.number||Vh.number,richtext:n.fieldTypes?.richtext||Vh.richtext}),[n]),p=s.type===`custom`||!!n.fieldTypes?.[s.type],m=e.name??d,h=jm(),[g,_]=mh(m,(0,I.useMemo)(()=>p?(t,n)=>{var r;(r=e.onChange)==null||r.call(e,t,n),h.setState(gm(h.getState(),m,t))}:e.onChange,[p,e.onChange,m,h]),{tracked:p}),b=(0,I.useMemo)(()=>y(v({},e),{field:s,label:c,labelIcon:l,Label:o,id:d,value:g,onChange:_}),[e,s,c,l,o,d,g,_]),x=(0,I.useCallback)(e=>{b.name&&(e.target.nodeName===`INPUT`||e.target.nodeName===`TEXTAREA`)&&(e.stopPropagation(),t({type:`setUi`,ui:{field:{focus:b.name}}}))},[b.name]),S=(0,I.useCallback)(e=>{`name`in e.target&&t({type:`setUi`,ui:{field:{focus:null}}})},[]),C=(0,I.useMemo)(()=>s.type!==`custom`&&s.type!==`slot`?Vh[s.type]:e=>null,[s.type]),w=s.type===`custom`?s.key:void 0,T=(0,I.useMemo)(()=>{if(s.type===`custom`&&!f[s.type])return s.render?s.render:null;if(s.type!==`slot`)return f[s.type]},[s.type,w,f]),{visible:E=!0}=e.field;if(!E||s.type===`slot`)return null;if(!T)throw Error(`Field type for ${s.type} did not exist.`);return(0,L.jsx)(nh.Provider,{value:{readOnlyFields:i.readOnlyFields||r||{},localName:i.localName??b.name},children:(0,L.jsx)(`div`,{className:Bh(),onFocus:x,onBlur:S,onClick:e=>{e.stopPropagation()},children:(0,L.jsx)(T,y(v({},b),{children:(0,L.jsx)(C,v({},b))}))})})}function Uh(e){return(0,L.jsx)(Hh,v({},e))}function Wh(e){var t=e,{value:n}=t,r=S(t,[`value`]);let i=(0,I.useMemo)(()=>e=>(0,L.jsx)(`div`,y(v({},e),{className:zh({readOnly:r.readOnly})})),[r.readOnly]),a=jm(),o=(0,I.useCallback)(e=>{r.id&&(a.setState({[r.id]:e}),r.onChange(e))},[a,r.onChange,r.id]);return(0,I.useEffect)(()=>{r.id&&a.setState({[r.id]:n})},[r.id,n,a]),(0,L.jsx)(Hh,y(v({},r),{onChange:o,Label:i}))}function Gh(e){let t=Rh();return e.field.type===`slot`?null:(0,L.jsx)(Am.Provider,{value:{[t]:e.value},children:(0,L.jsx)(Wh,y(v({},e),{id:t}))})}x(),x(),x(),x();var Kh={DraggableComponent:`_DraggableComponent_1627v_1`,"DraggableComponent-overlayWrapper":`_DraggableComponent-overlayWrapper_1627v_6`,"DraggableComponent-overlay":`_DraggableComponent-overlay_1627v_6`,"DraggableComponent-loadingOverlay":`_DraggableComponent-loadingOverlay_1627v_38`,"DraggableComponent--hover":`_DraggableComponent--hover_1627v_54`,"DraggableComponent--isSelected":`_DraggableComponent--isSelected_1627v_72`,"DraggableComponent-actionsOverlay":`_DraggableComponent-actionsOverlay_1627v_89`,"DraggableComponent-actions":`_DraggableComponent-actions_1627v_89`,"DraggableComponent-actionsAction":`_DraggableComponent-actionsAction_1627v_111`};x();function qh(e){let t={x:0,y:0},n=e;for(;n&&n!==document.documentElement;){let e=n.parentElement;e&&(t.x+=e.scrollLeft,t.y+=e.scrollTop),n=e}return t}x();var Jh=(0,I.createContext)(null),Yh=(0,I.createContext)(dt(()=>({zoneDepthIndex:{},nextZoneDepthIndex:{},areaDepthIndex:{},nextAreaDepthIndex:{},draggedItem:null,previewIndex:{},enabledIndex:{},hoveringComponent:null,registerRootVirtualizer:()=>{},unregisterRootVirtualizer:()=>{},scrollToComponent:()=>!1}))),Xh=({children:e,store:t})=>(0,L.jsx)(Yh.Provider,{value:t,children:e}),Zh=({children:e,value:t})=>{let n=F(e=>e.dispatch),r=(0,I.useCallback)(e=>{n({type:`registerZone`,zone:e})},[n]),i=(0,I.useMemo)(()=>v({registerZone:r},t),[t]);return(0,L.jsx)(L.Fragment,{children:i&&(0,L.jsx)(Jh.Provider,{value:i,children:e})})};x();var Qh=(e,t=[])=>{let n=N();return(0,I.useCallback)(()=>{let t=()=>{},r=n=>{n?e(!1):(setTimeout(()=>{e(!0)},0),t&&t())},i=n.getState().state.ui.isDragging;return r(i),i&&(t=n.subscribe(e=>e.state.ui.isDragging,e=>{r(e)})),t},[n,...t])};x(),x(),x();var $h=()=>{if(typeof window>`u`)return;let e=document.querySelector(`#preview-frame`);return e?.tagName===`IFRAME`?e.contentDocument||document:e?.ownerDocument||document};x(),x();var eg=e=>typeof CSS<`u`&&typeof CSS.escape==`function`?CSS.escape(e):e,tg=e=>`[data-puck-component="${eg(e)}"]`,ng=e=>`[data-puck-dropzone="${eg(e)}"]`,rg={duration:250,easing:`ease`},ig=10,ag=e=>e.defaultView?.matchMedia(`(prefers-reduced-motion: reduce)`).matches??!1,og=(e,{zones:t,itemId:n,targetZone:r,getExpectedOrder:i,initialExpectedOrder:a=[]},o)=>{let s=new Set(a),c=0,l=()=>{let a=e.querySelector(ng(r)),u=i(),d=n??u.find(e=>!s.has(e)),f=d?a?.querySelector(`:scope > ${tg(d)}:not([data-dnd-dragging]):not([data-dnd-placeholder])`)??null:null,p=a?Array.from(a.querySelectorAll(`:scope > [data-puck-component]:not([data-dnd-dragging]):not([data-dnd-placeholder])`)).map(e=>e.getAttribute(`data-puck-component`)):[],m=new Set(p),h=u.filter(e=>m.has(e)),g=p.length===h.length&&p.every((e,t)=>e===h[t]),_=t.every(t=>t===r||!d||!e.querySelector(`${ng(t)} > ${tg(d)}`));if((!f||!g||!_)&&c<ig){c++,requestAnimationFrame(l);return}o(f)};requestAnimationFrame(l)},sg=(e,t)=>{let n={x:0,y:0,scaleX:1,scaleY:1},r=e.ownerDocument.defaultView?.frameElement;for(;r&&r!==t;){let e=r.getBoundingClientRect(),t=r.offsetWidth?e.width/r.offsetWidth:1,i=r.offsetHeight?e.height/r.offsetHeight:1;n.x+=e.left,n.y+=e.top,n.scaleX*=t,n.scaleY*=i,r=r.ownerDocument.defaultView?.frameElement}return n},cg=(e,t)=>{let n=e.getBoundingClientRect();if(e.ownerDocument===t)return n;let r=sg(e,t.defaultView?.frameElement??null);return{left:n.left*r.scaleX+r.x,top:n.top*r.scaleY+r.y,width:n.width*r.scaleX,height:n.height*r.scaleY}},lg=({element:e,feedbackElement:t,placeholder:n,translate:r})=>{if(ag(t.ownerDocument))return;let i=n??e,a={frameTransform:t.ownerDocument===i.ownerDocument?null:void 0},o=new ac(t,a),s=new ac(i,a),c=Bs(js(t).translate)??r,l={x:c.x-(o.center.x-s.center.x),y:c.y-(o.center.y-s.center.y)};return t.setAttribute(`data-dnd-dropping`,``),t.animate({translate:[`${c.x}px ${c.y}px 0`,`${l.x}px ${l.y}px 0`]},rg).finished.catch(()=>void 0).then(()=>{t.removeAttribute(`data-dnd-dropping`)})},ug=({feedbackElement:e,itemId:t,targetZone:n,getExpectedOrder:r})=>{let i=e.ownerDocument,a=$h()??i;if(ag(i))return;let o=e.getBoundingClientRect(),s=r(),c=e.cloneNode(!0);c.removeAttribute(`id`),c.removeAttribute(`popover`),c.removeAttribute(`data-puck-component`),c.removeAttribute(`data-puck-dnd`),c.removeAttribute(`data-dnd-dragging`),c.setAttribute(`inert`,`true`),Object.assign(c.style,{position:`fixed`,left:`${o.left}px`,top:`${o.top}px`,width:`${o.width}px`,height:`${o.height}px`,margin:`0`,overflow:`hidden`,pointerEvents:`none`,transform:`none`,transition:`none`,translate:`none`,zIndex:`2147483647`});let l=a.createElement(`style`);l.textContent=`
    ${t?`${tg(t)} { visibility: hidden !important; }`:``}
    [data-puck-overlay] { opacity: 0 !important; }
  `,a.head.appendChild(l),i.body.appendChild(c);let u=()=>{c.remove(),l.remove()};og(a,{zones:[n],itemId:t,targetZone:n,getExpectedOrder:r,initialExpectedOrder:s},e=>{if(!e){u();return}let n=e.getAttribute(`data-puck-component`);!t&&n&&(l.textContent+=`
          ${tg(n)} { visibility: hidden !important; }
        `);let r=cg(e,i);c.animate({left:[`${o.left}px`,`${r.left}px`],top:[`${o.top}px`,`${r.top}px`],width:[`${o.width}px`,`${r.width}px`],height:[`${o.height}px`,`${r.height}px`]},y(v({},rg),{fill:`forwards`})).finished.catch(()=>void 0).then(u)})},dg=(e,t)=>{let n=e.source.manager?.dragOperation;if(!((n?.canceled??!1)||n?.target?.type===`void`)&&t){ug(y(v({},t),{feedbackElement:e.feedbackElement}));return}return lg(e)};x();var fg=(e,t)=>e.indexes.zones[t]?.contentIds??[],pg=(e,t)=>{let n=N();return(0,I.useCallback)(r=>{let i=Object.values(e.getState().previewIndex??{}),a=t?i.find(e=>e?.props.id===t&&!e.ghost):i.find(e=>e?.type===`insert`),o=t?a?.linePlaceholder||a?.type===`insert`:!!a;return dg(r,a&&o?{itemId:a.type===`move`?t:void 0,targetZone:a.zone,getExpectedOrder:()=>fg(n.getState().state,a.zone)}:void 0)},[n,e,t])};x();function mg(e,t){typeof e==`function`?e(t):e&&typeof e==`object`&&`current`in e&&(e.current=t)}function hg(e,t){e.forEach(e=>{mg(e,t)})}var gg=C(`DraggableComponent`,Kh),_g=100,vg=8,yg=vg*6.5,bg=-(yg-8),xg=vg,Sg=({label:e,children:t,parentAction:n})=>(0,L.jsxs)(qe,{children:[(0,L.jsxs)(qe.Group,{children:[n,e&&(0,L.jsx)(qe.Label,{label:e})]}),(0,L.jsx)(qe.Group,{children:t})]}),Cg=({children:e})=>(0,L.jsx)(L.Fragment,{children:e}),wg=({children:e,depth:t,componentType:n,id:r,index:i,zoneCompound:a,isLoading:o=!1,isSelected:s=!1,debug:c,label:l,autoDragAxis:u,userDragAxis:d,inDroppableZone:f=!0,itemRef:p})=>{let m=F(e=>e.selectedItem?.props.id===r?e.zoomConfig.zoom:1),h=F(e=>e._experimentalFullScreenCanvas),g=F(e=>e.overrides),_=F(e=>e.dispatch),b=F(e=>e.iframe),x=(0,I.useRef)(0),S=(0,I.useContext)(Jh),[C,w]=(0,I.useState)({}),T=(0,I.useCallback)((e,t)=>{var n;(n=S?.registerLocalZone)==null||n.call(S,e,t),w(n=>y(v({},n),{[e]:t}))},[w]),E=(0,I.useCallback)(e=>{var t;(t=S?.unregisterLocalZone)==null||t.call(S,e),w(t=>{let n=v({},t);return delete n[e],n})},[w]),D=Object.values(C).filter(Boolean).length>0,O=F(Ct(e=>e.state.indexes.nodes[r]?.path)),k=F(Ct(e=>{let t=ue({index:i,zone:a},e.state);return e.permissions.getPermissions({item:t})})),A=(0,I.useContext)(Yh),ee=N(),[te,ne]=(0,I.useState)(d||u),re=(0,I.useMemo)(()=>Zm(te),[te]),ie=pg(A,r),{ref:oe,isDragging:se,sortable:ce}=Fp({id:r,index:i,group:a,type:`component`,data:{areaId:S?.areaId,zone:a,index:i,componentType:n,containsActiveZone:D,depth:t,path:O||[],inDroppableZone:f},collisionPriority:t,collisionDetector:re,transition:{duration:200,easing:`cubic-bezier(0.2, 0, 0, 1)`},plugins:e=>[...e,Yl.configure({feedback:`clone`,dropAnimation:ie})]});(0,I.useEffect)(()=>{let e=A.getState().enabledIndex[a];ce.droppable.disabled=!e,ce.draggable.disabled=!k.drag;let t=A.subscribe(e=>{ce.droppable.disabled=!e.enabledIndex[a]});return M.current&&!k.drag?(M.current.setAttribute(`data-puck-disabled`,``),()=>{var e;(e=M.current)==null||e.removeAttribute(`data-puck-disabled`),t()}):t},[k.drag,a]);let[,j]=(0,I.useState)(0),M=(0,I.useRef)(null),le=(0,I.useCallback)(e=>{oe(e),M.current!==e&&(M.current=e,j(e=>e+1),p&&hg([p],e))},[p,oe]),[de,fe]=(0,I.useState)();(0,I.useEffect)(()=>{fe(b.enabled?M.current?.ownerDocument.body:M.current?.closest(`[data-puck-preview]`)??document.body)},[b.enabled]);let pe=(0,I.useCallback)(()=>{if(!M.current)return;let e=M.current,t=e.getBoundingClientRect(),n=b.enabled?null:e.closest(`[data-puck-preview]`),r=(()=>{let t=e;for(;t&&t!==document.documentElement;){if(getComputedStyle(t).position===`fixed`)return!0;t=t.parentElement}return!1})(),i=n?.getBoundingClientRect(),a=n?qh(n):{x:0,y:0},o=r?{x:0,y:0}:qh(e),s=r?{x:0,y:0}:{x:o.x-a.x-(i?.left??0),y:o.y-a.y-(i?.top??0)};return{left:`${t.left+s.x}px`,top:`${t.top+s.y}px`,height:`${t.height}px`,width:`${t.width}px`,position:r?`fixed`:void 0}},[b.enabled]),[me,he]=(0,I.useState)(),ge=(0,I.useRef)(null),_e=(0,I.useRef)(null),ve=(0,I.useCallback)(()=>{he(pe()),p&&hg([p],M.current)},[pe,p]),ye=(0,I.useCallback)(()=>{_e.current??=requestAnimationFrame(()=>{_e.current=null,ve()})},[ve]);(0,I.useEffect)(()=>()=>{_e.current!=null&&(cancelAnimationFrame(_e.current),_e.current=null)},[]),(0,I.useEffect)(()=>{if(M.current){let e=new ResizeObserver(()=>{ye()});return e.observe(M.current),()=>{e.disconnect()}}},[ye,p]);let be=F(e=>e.nodes.registerNode),xe=F(e=>e.nodes.unregisterNode),Se=(0,I.useCallback)(()=>{Fe(!1)},[]),Ce=(0,I.useCallback)(()=>{Fe(!0)},[]),we=(0,I.useRef)({sync:()=>null,hideOverlay:()=>null,showOverlay:()=>null});(0,I.useLayoutEffect)(()=>{we.current.sync=ve,we.current.hideOverlay=Se,we.current.showOverlay=Ce},[Se,Ce,ve]),(0,I.useEffect)(()=>(be(r,we.current),()=>{xe(r)}),[r,be,xe]);let Te=(0,I.useMemo)(()=>g.actionBar||Sg,[g.actionBar]),Ee=(0,I.useMemo)(()=>g.componentOverlay||Cg,[g.componentOverlay]),De=(0,I.useCallback)(e=>{A.getState().draggedItem||(e.target.closest(`[data-puck-overlay-portal]`)||e.stopPropagation(),_(h?{type:`setUi`,ui:{itemSelector:s?null:{index:i,zone:a}}}:{type:`setUi`,ui:{itemSelector:{index:i,zone:a}}}))},[i,a,r,s,h]),Oe=(0,I.useCallback)(()=>{let{nodes:e,zones:t}=ee.getState().state.indexes,n=e[r],i=n?.parentId?e[n?.parentId]:null;if(!i||!n.parentId)return;let a=`${i.parentId}:${i.zone}`,o=t[a].contentIds.indexOf(n.parentId);_({type:`setUi`,ui:{itemSelector:{zone:a,index:o}}})},[S,O]),ke=(0,I.useCallback)(()=>{_({type:`duplicate`,sourceIndex:i,sourceZone:a})},[i,a]),Ae=(0,I.useCallback)(()=>{_({type:`remove`,index:i,zone:a})},[i,a]),[je,Me]=(0,I.useState)(!1),Ne=Dm(Yh,e=>e.hoveringComponent===r);(0,I.useEffect)(()=>{if(!M.current)return;let e=M.current,t=e=>{A.getState().draggedItem?Me(!!se):Me(!0),e.stopPropagation()},n=e=>{e.stopPropagation(),Me(!1)};return e.setAttribute(`data-puck-component`,r),e.setAttribute(`data-puck-dnd`,r),e.style.position=`relative`,e.addEventListener(`click`,De),e.addEventListener(`mouseover`,t),e.addEventListener(`mouseout`,n),()=>{e.removeAttribute(`data-puck-component`),e.removeAttribute(`data-puck-dnd`),e.removeEventListener(`click`,De),e.removeEventListener(`mouseover`,t),e.removeEventListener(`mouseout`,n)}},[M.current,De,D,a,r,se,f]);let[Pe,Fe]=(0,I.useState)(!1),[Re,ze]=(0,I.useState)(!0),[Be,Ve]=(0,I.useTransition)();(0,I.useEffect)(()=>{Ve(()=>{je||Ne||s?(ye(),Fe(!0),Ue(!1)):Fe(!1)})},[je,Ne,s,b]);let[He,Ue]=(0,I.useState)(!1),We=Qh(e=>{e?Ve(()=>{ve(),ze(!0)}):ze(!1)});(0,I.useEffect)(()=>{se&&Ue(!0)},[se]),(0,I.useEffect)(()=>{if(He)return We()},[He,We]),(0,I.useEffect)(()=>{if(!Re||!(s||se))return;let e=M.current;if(!e)return;let t=e.ownerDocument,n=t.defaultView;if(!n)return;x.current=0,ye();let r=()=>ye(),i=()=>ye();t.addEventListener(`scroll`,r,!0),n.addEventListener(`resize`,i);let a=0,o=e=>{if(e-x.current>=_g){x.current=e;let t=M.current;if(t){let e=t.getBoundingClientRect(),n=ge.current;(!n||Math.abs(e.x-n.x)>.5||Math.abs(e.y-n.y)>.5||Math.abs(e.width-n.width)>.5||Math.abs(e.height-n.height)>.5)&&(ge.current=e,ye())}}a=requestAnimationFrame(o)};return a=requestAnimationFrame(o),()=>{t.removeEventListener(`scroll`,r,!0),n.removeEventListener(`resize`,i),cancelAnimationFrame(a)}},[Re,s,se,ye]);let Ge=(0,I.useCallback)(e=>{if(e&&e.ownerDocument.defaultView){let t=e.getBoundingClientRect(),n=t.x<0,r=t.y<0;n&&(e.style.transformOrigin=`left top`,e.style.left=`0px`),r&&(e.style.top=`12px`,n||(e.style.transformOrigin=`right top`))}},[m]),Ke=(0,I.useRef)(null);(0,I.useEffect)(()=>{Ge(Ke.current)},[Ke.current,Ge]),(0,I.useEffect)(()=>{if(d){ne(d);return}if(M.current){let e=window.getComputedStyle(M.current);if(e.display===`inline`||e.display===`inline-block`){ne(`x`);return}}ne(u)},[M,d,u]);let Je=P(`action-selectparent`),Ye=P(`action-duplicate`),Xe=P(`action-delete`),Ze=(0,I.useMemo)(()=>S?.areaId&&S?.areaId!==`root`&&(0,L.jsx)(qe.Action,{onClick:Oe,label:Je,children:(0,L.jsx)(Ie,{size:16})}),[S?.areaId,Je]),$e=(0,I.useMemo)(()=>y(v({},S),{areaId:r,zoneCompound:a,index:i,depth:t+1,registerLocalZone:T,unregisterLocalZone:E}),[S,r,a,i,t,T,E]),et=F(e=>e.currentRichText?.inlineComponentId===r?e.currentRichText:null),tt=k.duplicate||k.delete;return(0,L.jsxs)(Zh,{value:$e,children:[Re&&Pe&&(0,md.createPortal)((0,L.jsxs)(`div`,{className:gg({isSelected:s,isDragging:se,hover:je||Ne}),style:v({},me),"data-puck-overlay":!0,children:[c,o&&(0,L.jsx)(`div`,{className:gg(`loadingOverlay`),children:(0,L.jsx)(ae,{})}),(0,L.jsx)(`div`,{className:gg(`actionsOverlay`),style:{top:yg/m},children:(0,L.jsx)(`div`,{className:gg(`actions`),style:{transform:`scale(${1/m}`,top:bg/m,right:0,paddingLeft:xg,paddingRight:xg},ref:Ke,children:(0,L.jsxs)(Te,{parentAction:Ze,label:l,children:[et&&(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(pt,{editor:et.editor,field:et.field,inline:!0,readOnly:!1}),tt&&(0,L.jsx)(qe.Separator,{})]}),k.duplicate&&(0,L.jsx)(qe.Action,{onClick:ke,label:Ye,children:(0,L.jsx)(Le,{className:gg(`actionsAction`)})}),k.delete&&(0,L.jsx)(qe.Action,{onClick:Ae,label:Xe,children:(0,L.jsx)(Qe,{className:gg(`actionsAction`)})})]})})}),(0,L.jsx)(`div`,{className:gg(`overlayWrapper`),children:(0,L.jsx)(Ee,{componentId:r,componentType:n,hover:je,isSelected:s,children:(0,L.jsx)(`div`,{className:gg(`overlay`)})})})]}),de||document.body),e(le)]})};x();var Tg={DropZone:`_DropZone_wc2ks_1`,"DropZone--hasChildren":`_DropZone--hasChildren_wc2ks_11`,"DropZone--isAreaSelected":`_DropZone--isAreaSelected_wc2ks_24`,"DropZone--hoveringOverArea":`_DropZone--hoveringOverArea_wc2ks_25`,"DropZone--isRootZone":`_DropZone--isRootZone_wc2ks_25`,"DropZone-item":`_DropZone-item_wc2ks_39`,"DropZone-linePlaceholder":`_DropZone-linePlaceholder_wc2ks_43`,"DropZone-hitbox":`_DropZone-hitbox_wc2ks_55`,"DropZone--isEnabled":`_DropZone--isEnabled_wc2ks_63`,"DropZone--isAnimating":`_DropZone--isAnimating_wc2ks_74`};x();var Eg=(e,{allow:t,disallow:n})=>{if(!e)return!0;let r=new Set(t),i=new Set(n);return n?(i.has(e)&&r.has(e)&&i.delete(e),!i.has(e)):!t||r.has(e)};x(),x();var Dg={Drawer:`_Drawer_1n90m_1`,"Drawer-draggable":`_Drawer-draggable_1n90m_8`,"Drawer-draggableBg":`_Drawer-draggableBg_1n90m_12`,"DrawerItem-draggable":`_DrawerItem-draggable_1n90m_22`,"DrawerItem--disabled":`_DrawerItem--disabled_1n90m_38`,DrawerItem:`_DrawerItem_1n90m_22`,"Drawer--isDraggingFrom":`_Drawer--isDraggingFrom_1n90m_48`,"DrawerItem-name":`_DrawerItem-name_1n90m_72`};x(),x(),x();function Og(e,t){let n=setTimeout(e,t);return()=>clearTimeout(n)}function kg(e,t){let n=()=>performance.now(),r,i=0;return function(...a){let o=n(),s=this;o-i>=t?(e.apply(s,a),i=o):(r?.(),r=Og(()=>{e.apply(s,a),i=n()},t-(o-i)))}}x();var Ag=class{constructor(e,t){this.scaleFactor=1,this.frameEl=null,this.frameRect=null,this.target=e,this.original=t,this.frameEl=document.querySelector(`iframe#preview-frame`),this.frameEl&&(this.frameRect=this.frameEl.getBoundingClientRect(),this.scaleFactor=this.frameRect.width/(this.frameEl.contentWindow?.innerWidth||1))}get x(){return this.original.x}get y(){return this.original.y}get global(){return document!==this.target.ownerDocument&&this.frameRect?{x:this.x*this.scaleFactor+this.frameRect.left,y:this.y*this.scaleFactor+this.frameRect.top}:this.original}get frame(){return document===this.target.ownerDocument&&this.frameRect?{x:(this.x-this.frameRect.left)/this.scaleFactor,y:(this.y-this.frameRect.top)/this.scaleFactor}:this.original}};x();var jg=typeof PointerEvent<`u`?PointerEvent:Event,Mg=class extends jg{constructor(e,t){super(e,t),this._originalTarget=null,this.originalTarget=t.originalTarget}set originalTarget(e){this._originalTarget=e}get originalTarget(){return this._originalTarget}},Ng=e=>e.sort((e,t)=>{let n=e.data,r=t.data;return n.depth>r.depth?1:r.depth>n.depth?-1:0}),Pg=e=>{let t=e?.id;if(!e)return null;if(e.type===`component`){let n=e.data;t=n.containsActiveZone?null:n.zone}else if(e.type===`void`)return`void`;return t},Fg=6,Ig=(e,t)=>{let n=[],r=e.target.ownerDocument.elementsFromPoint(e.x,e.y),i=r.find(e=>e.getAttribute(`data-puck-preview`)),a=r.find(e=>e.getAttribute(`data-puck-drawer`));if(a&&(r=[a]),i){let t=$h();t&&(r=t.elementsFromPoint(e.frame.x,e.frame.y))}if(r)for(let i=0;i<r.length;i++){let a=r[i],o=a.getAttribute(`data-puck-dropzone`),s=a.getAttribute(`data-puck-dnd`),c=a.hasAttribute(`data-puck-dnd-void`);if(Fg&&(o||s)&&!c){let t=a.getBoundingClientRect(),n={left:t.left+Fg,right:t.right-Fg,top:t.top+Fg,bottom:t.bottom-Fg};if(e.frame.x<n.left||e.frame.x>n.right||e.frame.y>n.bottom||e.frame.y<n.top)continue}if(o){let e=t.registry.droppables.get(o);e&&n.push(e)}if(s){let e=t.registry.droppables.get(s);e&&n.push(e)}}return n},Lg=(e,t)=>{let n=Ig(e,t);if(n.length>0){let e=Ng(n),r=t.dragOperation.source,i=e.findIndex(e=>e.id===r?.id),a=r?.id,o=[...e];a&&i>-1&&o.splice(i,1),o=o.filter(e=>{let t=e.data;if(a&&i>-1&&t.path.indexOf(a)>-1)return!1;if(e.type===`dropzone`){let t=e.data;if(!t.isDroppableTarget||t.areaId===a)return!1}else if(e.type===`component`&&!e.data.inDroppableZone)return!1;return!0}),o.reverse();let s=o[0];if(!s)return{zone:null,area:null};let c=s.data,l=`containsActiveZone`in c;return{zone:Pg(s),area:l&&c.containsActiveZone?o[0].id:o[0]?.data.areaId}}return{zone:Ce,area:D}},Rg=({onChange:e},t)=>class extends xi{constructor(n,r){super(n),!(typeof window>`u`)&&this.registerEffect(()=>{let r=kg(r=>{let i=new Ag(r instanceof Mg&&r.originalTarget||r.target,{x:r.clientX,y:r.clientY});document.elementsFromPoint(i.global.x,i.global.y).some(e=>e.id===t)&&e(Lg(i,n),n)},50),i=e=>{r(e)};return document.body.addEventListener(`pointermove`,i,{capture:!0}),()=>{document.body.removeEventListener(`pointermove`,i,{capture:!0})}})}};x();var zg=({zones:e,itemId:t,targetZone:n,getExpectedOrder:r})=>{let i=$h();if(!i||ag(i))return()=>{};let a=Array.from(new Set(e)).map(e=>`${ng(e)} > [data-puck-component]:not([data-dnd-dragging]):not([data-dnd-placeholder])`).join(`, `),o=()=>{let e=new Map;return i.querySelectorAll(a).forEach(n=>{let r=n.getAttribute(`data-puck-component`);r&&r!==t&&e.set(r,{el:n,rect:n.getBoundingClientRect()})}),e},s=o(),c=r();return()=>{og(i,{zones:e,itemId:t,targetZone:n,getExpectedOrder:r,initialExpectedOrder:c},()=>{o().forEach(({el:e,rect:t},n)=>{let r=s.get(n)?.rect;if(!r)return;let i=r.x-t.x,a=r.y-t.y;Math.abs(i)<1&&Math.abs(a)<1||e.animate({translate:[`${i}px ${a}px 0`,`0px 0px 0`]},rg)})})}};x();var Bg=(e,{isDraggingBetweenSlots:t=!1,isNewComponent:n=!1}={})=>e===`auto`?t||n?`static`:`fluid`:e;x(),x(),x();var Vg=(e,t)=>{let n=e.indexes.nodes[t];if(!n)return;let r=`${n.parentId}:${n.zone}`;return{zone:r,index:e.indexes.zones[r].contentIds.indexOf(t)}};function Hg(e,t,n=`force`,r=!1,i){return b(this,null,function*(){let a=yield t().resolveComponentData(e,n);if(!a.didChange&&!r)return;let o=Vg(t().state,a.node.props.id);if(!o){console.warn(`Warning: Could not find component with id "${e.props.id}" to resolve its data. Component may have been removed or the id is invalid.`);return}t().dispatch({type:`replace`,data:Te(a.node),destinationIndex:o.index,destinationZone:o.zone,ui:i})})}var Ug=(e,t,n,r)=>b(null,null,function*(){let{getState:i}=r,a={type:`insert`,componentType:e,destinationIndex:n,destinationZone:t,id:Ve(e)},o=i().state,s=he(o,a,i()),c=i().dispatch;c(y(v({},a),{recordHistory:!0}));let l={index:n,zone:t};c({type:`setUi`,ui:{itemSelector:l}});let u=ue(l,s);u&&(yield Hg(u,i,`insert`))});x();var Wg=(e,t,n,r)=>b(null,null,function*(){let i=r.getState().dispatch;i({type:`move`,sourceIndex:t.index,sourceZone:t.zone??Ce,destinationIndex:n.index,destinationZone:n.zone??Ce,recordHistory:!1});let a=r.getState().state.indexes.nodes[e]?.data;a&&(yield Hg(a,r.getState,`move`))});x();function Gg(e){function t(e){return e?e.getAttribute(`dir`)||t(e.parentElement):`ltr`}return e?t(e):`ltr`}x(),x(),x();var Kg=(e,t,n)=>Math.max(t,Math.min(n,e)),qg=(e,t)=>{let n=Kg(e.x,Math.min(t.x1,t.x2),Math.max(t.x1,t.x2)),r=Kg(e.y,Math.min(t.y1,t.y2),Math.max(t.y1,t.y2));return Math.hypot(e.x-n,e.y-r)};x();var Jg=e=>{let t=e.replace(/\[[^\]]*\]/g,` `).trim();return t&&t!==`none`?t.split(/\s+/).length:0},Yg=(e,t,n=t.getComputedStyle(e))=>{let r=n.display,i=Gg(e)===`rtl`;if(r===`flex`||r===`inline-flex`){let e=n.flexDirection;if(e.startsWith(`row`)){let t=e===`row-reverse`;return{axis:`x`,reversed:i?!t:t}}return{axis:`y`,reversed:e===`column-reverse`}}return(r===`grid`||r===`inline-grid`)&&(n.gridAutoFlow.startsWith(`column`)||Jg(n.gridTemplateColumns)>1)?{axis:`x`,reversed:i}:{axis:`y`,reversed:!1}},Xg=({axis:e,reversed:t})=>{let n=e===`x`,r=t?-1:1;return{horizontal:n,reversed:t,forward:r,start:e=>n?t?e.right:e.left:t?e.bottom:e.top,end:e=>n?t?e.left:e.right:t?e.top:e.bottom,isBefore:(e,t)=>r>0?e<=t:e>=t}},Zg=(e,t,n)=>{let r=e.ownerDocument.defaultView;if(!r)return null;let i=new Map(n.map((e,t)=>[e,t])),a=Array.from(e.querySelectorAll(`:scope > [data-puck-component]:not([data-dnd-dragging]):not([data-dnd-placeholder])`)).map(e=>({index:i.get(e.getAttribute(`data-puck-component`)??``)??-1,el:e})).filter(e=>e.index!==-1).sort((e,t)=>e.index-t.index).map(({index:e,el:t})=>({index:e,rect:t.getBoundingClientRect()}));if(a.length===0)return 0;let{horizontal:o,reversed:s,start:c,end:l}=Xg(Yg(e,r)),u=(e,t,n,r=[n])=>{let i=1/0,a=-1/0;for(let e of r)i=Math.min(i,o?e.top:e.left),a=Math.max(a,o?e.bottom:e.right);return o?{index:e,x1:t,x2:t,y1:n.top,y2:n.bottom,laneStart:i,laneEnd:a}:{index:e,x1:n.left,x2:n.right,y1:t,y2:t,laneStart:i,laneEnd:a}},d=[],f=(e,t,n)=>{let r=n===`before`?c(t):l(t);return u(e,r,t)};for(let e=0;e<=a.length;e++){let t=a[e-1],n=a[e];if(!n)d.push(f(t.index+1,t.rect,`after`));else if(!t)d.push(f(n.index,n.rect,`before`));else if(n.index-t.index>1)d.push(f(t.index+1,t.rect,`after`)),d.push(f(n.index,n.rect,`before`));else if(s?l(t.rect)<c(n.rect):l(t.rect)>c(n.rect))d.push(f(n.index,n.rect,`before`)),d.push(f(n.index,t.rect,`after`));else{let e=(l(t.rect)+c(n.rect))/2;d.push(u(n.index,e,n.rect,[t.rect,n.rect]))}}let p=o?t.y:t.x,m=null,h=1/0,g=null,_=1/0;for(let e of d){let n=qg(t,e);n<h&&(h=n,m=e),p>=e.laneStart&&p<=e.laneEnd&&n<_&&(_=n,g=e)}return(g??m)?.index??null};x();var Qg=(e,t)=>{let n=document.querySelector(`iframe#preview-frame`);if(!n||e.ownerDocument!==n.contentDocument)return t;let r=n.getBoundingClientRect(),i=r.width/(n.contentWindow?.innerWidth||1);return i>0?{x:(t.x-r.left)/i,y:(t.y-r.top)/i}:t},$g=e=>{let t=N(),n=(0,I.useRef)(null),r=(0,I.useCallback)(e=>{let t=$h()?.querySelector(`[data-puck-entry]`);e?t?.setAttribute(`data-puck-line-drag`,`true`):t?.removeAttribute(`data-puck-line-drag`)},[]),i=(0,I.useCallback)((e,n)=>{let r=$h()?.querySelector(ng(e));return r?Zg(r,Qg(r,n.dragOperation.position.current),fg(t.getState().state,e)):null},[t]),a=(0,I.useCallback)(n=>{let{previewIndex:r={}}=e.getState(),i=Object.values(r).find(e=>e?.linePlaceholder);if(!i)return;let a=$h()?.querySelector(ng(i.zone));if(!a)return;let o=Qg(a,n.dragOperation.position.current),s=a.getBoundingClientRect();if(!(o.x>=s.left&&o.x<=s.right&&o.y>=s.top&&o.y<=s.bottom))return;let c=Zg(a,o,fg(t.getState().state,i.zone));c!==null&&c!==i.index&&e.setState({previewIndex:y(v({},r),{[i.zone]:y(v({},i),{index:c})})})},[t,e]),o=(0,I.useCallback)(()=>{var e;(e=n.current)==null||e.call(n),n.current=null},[]),s=(0,I.useCallback)(e=>{o();let t=$h();if(!t)return;let r=null,i=()=>{r===null&&(r=requestAnimationFrame(()=>{r=null,a(e)}))};t.addEventListener(`scroll`,i,{capture:!0,passive:!0}),n.current=()=>{r!==null&&cancelAnimationFrame(r),t.removeEventListener(`scroll`,i,{capture:!0})}},[o,a]);return(0,I.useEffect)(()=>o,[o]),{getTargetIndex:i,setActive:r,startScrollTracking:s,stopScrollTracking:o,update:a}},e_=(0,I.createContext)({dragListeners:{}});function t_(e,t,n=[]){let{setDragListeners:r}=(0,I.useContext)(e_);(0,I.useEffect)(()=>{r&&r(n=>y(v({},n),{[e]:[...n[e]||[],t]}))},n)}var n_=100,r_=e=>{let t=(0,I.useRef)(null);return(0,I.useCallback)(n=>{Ym.setState({fallbackEnabled:!1});let r=Ve();t.current=r,setTimeout(()=>{t.current===r&&(Ym.setState({fallbackEnabled:!0}),n.collisionObserver.forceUpdate(!0))},e)},[])},i_=({children:e,disableAutoScroll:t,behavior:n=`auto`})=>{let r=F(e=>e.dispatch),i=F(e=>e.instanceId),a=N(),o=(0,I.useRef)(null),s=r_(100),[c]=(0,I.useState)(()=>{let e=new Map;return dt(()=>({zoneDepthIndex:{},nextZoneDepthIndex:{},areaDepthIndex:{},nextAreaDepthIndex:{},draggedItem:null,previewIndex:{},enabledIndex:{},hoveringComponent:null,registerRootVirtualizer:(t,n)=>{e.set(t,n)},unregisterRootVirtualizer:t=>{e.delete(t)},scrollToComponent:t=>{let n=Array.from(e.values());if(n.length>0)for(let e of n){let n=e.resolveIndex(t);n<0||e.virtualizer.scrollToIndex(n,{behavior:`auto`,align:`auto`})}else($h()?.querySelector(tg(t)))?.scrollIntoView({behavior:`smooth`})}}))}),l=(0,I.useCallback)(e=>{let{zoneDepthIndex:t={},areaDepthIndex:n={}}=c.getState()||{},r=Object.keys(t).length>0,i=Object.keys(n).length>0,a=!1,o=!1;return(e.zone&&!t[e.zone]||!e.zone&&r)&&(a=!0),(e.area&&!n[e.area]||!e.area&&i)&&(o=!0),{zoneChanged:a,areaChanged:o}},[c]),u=(0,I.useCallback)((e,t)=>{let{zoneChanged:n,areaChanged:r}=l(e);(n||r)&&(c.setState({zoneDepthIndex:e.zone?{[e.zone]:!0}:{},areaDepthIndex:e.area?{[e.area]:!0}:{}}),s(t),setTimeout(()=>{t.collisionObserver.forceUpdate(!0)},50),o.current=null)},[c]),d=ht(u,n_),f=()=>{d.cancel(),o.current=null};(0,I.useEffect)(()=>{},[]);let[p]=(0,I.useState)(()=>[...t?Ju.plugins.filter(e=>e!==xu):Ju.plugins,Rg({onChange:(e,t)=>{let n=c.getState(),{zoneChanged:r,areaChanged:i}=l(e),a=t.dragOperation.status.dragging;if(i||r){let t={},n={};e.zone&&(t={[e.zone]:!0}),e.area&&(n={[e.area]:!0}),c.setState({nextZoneDepthIndex:t,nextAreaDepthIndex:n})}if(e.zone!==`void`&&n?.zoneDepthIndex.void){u(e,t);return}if(i){if(a){let n=o.current;n&&n.area===e.area&&n.zone===e.zone||(f(),d(e,t),o.current=e)}else f(),u(e,t);return}r&&u(e,t),f()}},i)]),m=zm(),[h,g]=(0,I.useState)({}),_=(0,I.useRef)(null),b=(0,I.useRef)(void 0),{getTargetIndex:x,setActive:S,startScrollTracking:C,stopScrollTracking:w,update:T}=$g(c),E=(0,I.useMemo)(()=>({mode:`edit`,areaId:`root`,depth:0}),[]);return(0,L.jsx)(e_.Provider,{value:{dragListeners:h,setDragListeners:g},children:(0,L.jsx)(Ld,{plugins:p,sensors:m,onDragEnd:(e,t)=>{w(),($h()?.querySelector(`[data-puck-entry]`))?.removeAttribute(`data-puck-dragging`);let{source:n,target:i}=e.operation;if(!n){S(!1),c.setState({draggedItem:null});return}let{zone:o,index:s}=n.data,{previewIndex:l={}}=c.getState()||{},u=Object.values(l).find(e=>e?.props.id===n.id&&!e.ghost)??null,d=!e.canceled&&i?.type!==`void`&&u?.linePlaceholder?zg({zones:b.current?[b.current.zone,u.zone]:[u.zone],itemId:u.type===`move`?u.props.id:void 0,targetZone:u.zone,getExpectedOrder:()=>fg(a.getState().state,u.zone)}):null,f=()=>{var n,l;if(S(!1),c.setState({draggedItem:null}),e.canceled||i?.type===`void`){c.setState({previewIndex:{}}),(n=h.dragend)==null||n.forEach(n=>{n(e,t)}),r({type:`setUi`,ui:{itemSelector:null,isDragging:!1}});return}let f=u&&u.linePlaceholder&&b.current&&u.zone===b.current.zone&&u.index>b.current.index?u.index-1:u?.index??s;u&&(c.setState({previewIndex:{}}),u.type===`insert`?Ug(u.componentType,u.zone,u.index,a):b.current&&Wg(u.props.id,b.current,y(v({},u),{index:f}),a),d?.());let p=b.current?.zone!==u?.zone||b.current?.index!==f;r({type:`setUi`,ui:{itemSelector:u?{index:f,zone:u.zone}:{index:s,zone:o},isDragging:!1},recordHistory:p}),(l=h.dragend)==null||l.forEach(n=>{n(e,t)})},p;p=an(()=>{n.status===`idle`&&(f(),p?.())})},onDragMove:(e,t)=>{var n;T(t),(n=h.dragmove)==null||n.forEach(n=>{n(e,t)})},onDragOver:(e,t)=>{var r;if(e.preventDefault(),!c.getState()?.draggedItem)return;f();let{source:i,target:o}=e.operation;if(!o||!i||o.type===`void`)return;let[s]=i.id.split(`:`),[l]=o.id.split(`:`),u=i.data,d=u.zone,p=u.index,m=``,g=0;if(o.type===`component`){let e=o.data;m=e.zone;let n=t.collisionObserver.collisions[0]?.data;g=$m({position:Qm(n?.direction,Gg(o.element)),sourceIndex:p,targetIndex:e.index,isSameZone:d===m})}else m=o.id.toString(),g=0;let v=a.getState().state.indexes.nodes[o.id]?.path||[];if(!(l===s||v.find(e=>{let[t]=e.split(`:`);return t===s}))){if(_.current===`new`){let e=Bg(n,{isNewComponent:!0})===`static`;e&&(g=x(m,t)??g),S(e),c.setState({previewIndex:{[m]:{componentType:u.componentType,type:`insert`,index:g,zone:m,element:i.element,props:{id:i.id.toString()},linePlaceholder:e}}})}else{b.current||={zone:u.zone,index:u.index};let e=ue(b.current,a.getState().state);if(e){let r=b.current.zone,a=r!==m,o=Bg(n,{isDraggingBetweenSlots:a})===`static`;o&&(g=x(m,t)??g),S(o);let s={[m]:{componentType:u.componentType,type:`move`,index:g,zone:m,props:e.props,element:i.element,linePlaceholder:o}};if(o&&a){let t=c.getState().previewIndex[r],n=b.current.index;t&&!t.linePlaceholder&&(n=t.index),s[r]={componentType:u.componentType,type:`move`,index:n,zone:r,props:e.props,element:i.element,ghost:!0}}c.setState({previewIndex:s})}}(r=h.dragover)==null||r.forEach(n=>{n(e,t)})}},onDragStart:(e,t)=>{var r;n!==`fluid`&&C(t);let{source:i}=e.operation;if(i?.type===`component`){let e=i.data,t={zone:e.zone,index:e.index};b.current=t;let r=ue(t,a.getState().state);if(r){let t=Bg(n)===`static`;S(t),c.setState({previewIndex:{[e.zone]:{componentType:e.componentType,type:`move`,index:e.index,zone:e.zone,props:r.props,element:i.element,linePlaceholder:t}}})}}(r=h.dragstart)==null||r.forEach(n=>{n(e,t)})},onBeforeDragStart:e=>{let t=e.operation.source?.type===`drawer`;_.current=t?`new`:`existing`,b.current=void 0,c.setState({draggedItem:e.operation.source}),a.getState().selectedItem?.props.id===e.operation.source?.id?r({type:`setUi`,ui:{isDragging:!0},recordHistory:!1}):r({type:`setUi`,ui:{itemSelector:null,isDragging:!0},recordHistory:!1}),($h()?.querySelector(`[data-puck-entry]`))?.setAttribute(`data-puck-dragging`,`true`),S(!1)},children:(0,L.jsx)(Xh,{store:c,children:(0,L.jsx)(Zh,{value:E,children:e})})})})},a_=({children:e,disableAutoScroll:t,behavior:n})=>F(e=>e.status)===`LOADING`?e:(0,L.jsx)(i_,{disableAutoScroll:t,behavior:n,children:e}),o_=C(`Drawer`,Dg),s_=C(`DrawerItem`,Dg),c_=({children:e,name:t,label:n,dragRef:r,isDragDisabled:i})=>{let a=(0,I.useMemo)(()=>e||(({children:e})=>(0,L.jsx)(`div`,{className:s_(`default`),children:e})),[e]);return(0,L.jsx)(`div`,{className:s_({disabled:i}),ref:r,onMouseDown:e=>e.preventDefault(),"data-testid":r?`drawer-item:${t}`:``,"data-puck-drawer-item":!0,children:(0,L.jsx)(a,{name:t,children:(0,L.jsx)(`div`,{className:s_(`draggableWrapper`),children:(0,L.jsxs)(`div`,{className:s_(`draggable`),children:[(0,L.jsx)(`div`,{className:s_(`name`),children:n??t}),(0,L.jsx)(`div`,{className:s_(`icon`),children:(0,L.jsx)(Pm,{})})]})})})})},l_=({children:e,name:t,label:n,id:r,isDragDisabled:i})=>{let a=pg((0,I.useContext)(Yh)),{ref:o}=Vd({id:r,data:{componentType:t},disabled:i,type:`drawer`,plugins:[Yl.configure({dropAnimation:a})]});return(0,L.jsxs)(`div`,{className:o_(`draggable`),children:[(0,L.jsx)(`div`,{className:o_(`draggableBg`),children:(0,L.jsx)(c_,{name:t,label:n,children:e})}),(0,L.jsx)(`div`,{className:o_(`draggableFg`),children:(0,L.jsx)(c_,{name:t,label:n,dragRef:o,isDragDisabled:i,children:e})})]})},u_=({name:e,children:t,id:n,label:r,index:i,isDragDisabled:a})=>{let o=n||e,[s,c]=(0,I.useState)(Ve(o));return i!==void 0&&console.error("Warning: The `index` prop on Drawer.Item is deprecated and no longer required."),t_(`dragend`,()=>{c(Ve(o))},[o]),(0,L.jsx)(`div`,{children:(0,L.jsx)(l_,{name:e,label:r,id:s,isDragDisabled:a,children:t})},s)},d_=({children:e,droppableId:t,direction:n})=>{t&&console.error("Warning: The `droppableId` prop on Drawer is deprecated and no longer required."),n&&console.error("Warning: The `direction` prop on Drawer is deprecated and no longer required to achieve multi-directional dragging.");let r=Rh(),{ref:i}=vf({id:r,type:`void`,collisionPriority:0});return(0,L.jsx)(`div`,{className:o_(),ref:i,"data-puck-dnd":r,"data-puck-drawer":!0,"data-puck-dnd-void":!0,children:e})};d_.Item=u_,x();var f_=(e,t)=>e.getState().state.indexes.zones[t].contentIds.length,p_=({zoneCompound:e,userMinEmptyHeight:t,ref:n})=>{let r=N(),[i,a]=(0,I.useState)(0),[o,s]=(0,I.useState)(!1),{draggedItem:c,isZone:l}=Dm(Yh,t=>({draggedItem:t.draggedItem?.data.zone===e?t.draggedItem:null,isZone:t.draggedItem?.data.zone===e})),u=(0,I.useRef)(0),d=Qh(t=>{if(t){let t=f_(r,e);if(a(0),t||u.current===0){s(!1);return}let n=r.getState().selectedItem,i=r.getState().state.indexes.zones,o=r.getState().nodes;o.setOverlayVisible(n?.props.id,!1),setTimeout(()=>{let t=i[e]?.contentIds||[];o.syncNodes(t),n&&setTimeout(()=>{o.syncNode(n.props.id),o.setOverlayVisible(n.props.id,!0)},200),s(!1)},100)}},[r,i,e]);(0,I.useEffect)(()=>{if(c&&n.current&&l){let t=n.current.getBoundingClientRect();return u.current=f_(r,e),a(t.height),s(!0),d()}},[n.current,c,d]);let f=isNaN(Number(t))?t:`${t}px`;return[i?`${i}px`:f,o]};x(),x();function m_(e,t){let n=zd();return(0,I.useCallback)((...t)=>b(null,null,function*(){return yield n?.renderer.rendering,e(...t)}),[...t,n])}var h_=(e,t)=>{let n=(0,I.useContext)(Yh),r=Dm(Yh,e=>e.previewIndex[t]),i=F(e=>e.state.ui.isDragging),[a,o]=(0,I.useState)(e),[s,c]=(0,I.useState)(r),l=m_((e,t,n,r,i,a)=>{(!n||i)&&(t&&!t.linePlaceholder?o(fe(e.filter(e=>e!==t.props.id),t.index,t.props.id)):o(i&&!a?e.filter(e=>e!==r):e),c(t))},[]);return(0,I.useEffect)(()=>{let t=n.getState(),a=t.draggedItem?.id,o=Object.values(t.previewIndex||{}),s=o.length>0,c=o.some(e=>e?.linePlaceholder);l(e,r,i,a,s,c)},[e,r,i]),[a,s]};x();var g_=`dynamic`,__=`x`,v_=`y`,y_=(e,t)=>{let n=F(e=>e.status),[r,i]=(0,I.useState)(t||v_),a=(0,I.useCallback)(()=>{if(e.current){let t=window.getComputedStyle(e.current);t.display===`grid`?i(g_):t.display===`flex`&&t.flexDirection===`row`?i(__):i(v_)}},[e.current]);return(0,I.useEffect)(()=>{let e=()=>{a()};return window.addEventListener(`viewportchange`,e),()=>{window.removeEventListener(`viewportchange`,e)}},[]),(0,I.useEffect)(a,[n,t]),[r,a]};x();var b_=({componentId:e,zone:t})=>{let n=F(e=>e.config),r=F(e=>e.metadata),i=F(Ct(n=>{let r=n.state.indexes;return(r.zones[`${e}:${t}`]?.contentIds??[]).map(e=>r.nodes[e].flatData)}));return(0,L.jsx)(Nt,{content:i,zone:t,config:n,metadata:r})};x();function x_(e,t,n,r,i){let a=(0,I.useRef)(null),o=(0,I.useRef)(null),s=(0,I.useRef)(t.props),c=(0,I.useMemo)(()=>Tt(n,r,i),[n,r,i]),l=(0,I.useMemo)(()=>{let n=(t.type===`root`?e.root:e.components?.[t.type])?.fields??{},r=a.current!==c,i,l=!1;if(!o.current||r)for(let e in t.props)n[e]?.type===`slot`&&(l=!0);else{i=[`id`];let e=new Set([...Object.keys(t.props),...Object.keys(o.current)]);for(let r of e)t.props[r]!==o.current[r]&&(i.push(r),n[r]?.type===`slot`&&(l=!0))}let u=ut(t,c,e,!1,l,i).props;return o.current=t.props,a.current=c,s.current=i?v(v({},s.current),u):u,s.current},[e,t,c]);return(0,I.useMemo)(()=>v(v({},t.props),l),[t.props,l])}x(),x(),x();var S_=(e,t={})=>{if(!e)return;let{disableDrag:n=!1,disableDragOnFocus:r=!0}=t,i=e=>{e.stopPropagation()};e.addEventListener(`mouseover`,i,{capture:!0});let a=()=>{setTimeout(()=>{e.addEventListener(`pointerdown`,i,{capture:!0})},200)},o=()=>{e.removeEventListener(`pointerdown`,i,{capture:!0})};return n?e.addEventListener(`pointerdown`,i,{capture:!0}):r&&(e.addEventListener(`focus`,a,{capture:!0}),e.addEventListener(`blur`,o,{capture:!0})),e.setAttribute(`data-puck-overlay-portal`,`true`),()=>{e.removeEventListener(`mouseover`,i,{capture:!0}),n?e.removeEventListener(`pointerdown`,i,{capture:!0}):r&&(e.removeEventListener(`focus`,a,{capture:!0}),e.removeEventListener(`blur`,o,{capture:!0})),e.removeAttribute(`data-puck-overlay-portal`)}};x();var C_=C(`InlineTextField`,{InlineTextField:`_InlineTextField_104qp_1`}),w_=(0,I.memo)(({propPath:e,componentId:t,value:n,isReadOnly:r,opts:i={}})=>{let a=(0,I.useRef)(null),o=N(),s=i.disableLineBreaks??!1;(0,I.useEffect)(()=>{let r=o.getState(),i=r.state.indexes.nodes[t].data;if(!r.getComponentConfig(i.type))throw Error(`InlineTextField Error: No config defined for ${i.type}`);if(a.current){let r=n??``;r!==a.current.innerText&&a.current.replaceChildren(r);let i=S_(a.current),c=n=>b(null,null,function*(){let r=o.getState().state.indexes.nodes[t],i=n.target.innerText;s&&(i=i.replaceAll(/\n/gm,``));let a=gm(r.data.props,e,i);yield Hg(y(v({},r.data),{props:a}),o.getState,`replace`,!0)});return a.current.addEventListener(`input`,c),()=>{var e;(e=a.current)==null||e.removeEventListener(`input`,c),i?.()}}},[o,a.current,n,s]);let[c,l]=(0,I.useState)(!1),[u,d]=(0,I.useState)(!1);return(0,L.jsx)(`span`,{className:C_(),ref:a,contentEditable:c||u?`plaintext-only`:`false`,onClick:e=>{e.preventDefault(),e.stopPropagation()},onClickCapture:e=>{e.preventDefault(),e.stopPropagation();let n=Vg(o.getState().state,t);o.getState().setUi({itemSelector:n})},onKeyDown:e=>{e.stopPropagation(),(s&&e.key===`Enter`||r)&&e.preventDefault()},onKeyUp:e=>{e.stopPropagation(),e.preventDefault()},onMouseOverCapture:()=>l(!0),onMouseOutCapture:()=>l(!1),onFocus:()=>d(!0),onBlur:()=>d(!1)})}),T_=()=>({text:({value:e,componentId:t,field:n,propPath:r,isReadOnly:i})=>n.contentEditable?(0,L.jsx)(w_,{propPath:r,componentId:t,value:e,opts:{disableLineBreaks:!0},isReadOnly:i}):e,textarea:({value:e,componentId:t,field:n,propPath:r,isReadOnly:i})=>n.contentEditable?(0,L.jsx)(w_,{propPath:r,componentId:t,value:e,isReadOnly:i}):e,custom:({value:e,componentId:t,field:n,propPath:r,isReadOnly:i})=>n.contentEditable&&typeof e==`string`?(0,L.jsx)(w_,{propPath:r,componentId:t,value:e,isReadOnly:i}):e});x();var E_=(0,I.lazy)(()=>l(()=>import(`./Editor-44C53YAG-B6xXZB7d.js`).then(e=>({default:e.Editor})),__vite__mapDeps([7,1,2,3,5,4,6,8,9,10,11,12,13,14,15,16,17,18,19]))),D_=(0,I.lazy)(()=>l(()=>import(`./Render-DQXAYUBI-Bpy7RtFy.js`).then(e=>({default:e.RichTextRender})),__vite__mapDeps([0,1,2,3,4,5,6]))),O_=(0,I.memo)(({value:e,componentId:t,propPath:n,field:r,id:i})=>{let a=(0,I.useRef)(null),o=N(),s=e=>{e.preventDefault(),e.stopPropagation()},c=e=>{e.preventDefault(),e.stopPropagation();let n=Vg(o.getState().state,t);o.getState().setUi({itemSelector:n})};(0,I.useEffect)(()=>{if(!a.current)return;let e=S_(a.current,{disableDragOnFocus:!0});return()=>e?.()},[a.current]);let l=(0,I.useCallback)((e,r)=>b(null,null,function*(){let i=o.getState().state.indexes.nodes[t],a=gm(i.data.props,n,e);yield Hg(y(v({},i.data),{props:a}),o.getState,`replace`,!0,r)}),[o,t,n]),u=(0,I.useCallback)(e=>{o.setState({currentRichText:{inlineComponentId:t,inline:!0,field:r,editor:e,id:i}})},[r,t]);if(!r.contentEditable)return(0,L.jsx)(I.Suspense,{fallback:(0,L.jsx)(kt,{content:e}),children:(0,L.jsx)(D_,{content:e,field:r})});let d={content:e,onChange:l,field:r,inline:!0,onFocus:u,id:i,name:n};return(0,L.jsx)(`div`,{ref:a,onClick:s,onClickCapture:c,children:(0,L.jsx)(I.Suspense,{fallback:(0,L.jsx)(Nh,v({},d)),children:(0,L.jsx)(E_,v({},d))})})});O_.displayName=`InlineEditorWrapper`;var k_=()=>({richtext:({value:e,componentId:t,field:n,propPath:r,isReadOnly:i})=>{let{contentEditable:a=!0,tiptap:o}=n;if(a===!1||i)return(0,L.jsx)(D_,{content:e,field:n});let s=`${t}_${n.type}_${r}`;return(0,L.jsx)(O_,{value:e,componentId:t,propPath:r,field:n,id:s},s)}});x(),x();function A_(e,t,n=[]){if(Object.is(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t||Object.getPrototypeOf(e)!==Object.getPrototypeOf(t))return!1;let r=new Set(n),i=Object.keys(e).filter(e=>!r.has(e)),a=Object.keys(t).filter(e=>!r.has(e));if(i.length!==a.length)return!1;for(let n=0;n<i.length;n++){let r=i[n];if(!Object.prototype.hasOwnProperty.call(t,r))return!1;let a=e[r],o=t[r];if(!Object.is(a,o))return!1}return!0}var j_=(0,I.memo)(({Component:e,componentProps:t})=>(0,L.jsx)(e,v({},t)),(e,t)=>{let n=!0;return`puck`in e.componentProps&&`puck`in t.componentProps&&(n=T(e.componentProps.puck,t.componentProps.puck)),e.Component===t.Component&&A_(e.componentProps,t.componentProps,[`puck`])&&n});x();var M_=5,N_=320,P_=new Map,F_=e=>P_.get(e)??N_,I_=(e,t)=>{t<=0||P_.set(e,t)},L_=({contentIds:e,zoneCompound:t,renderItem:n})=>{let r=F(e=>e.selectedItem?.props.id??null),i=$h(),a=(0,I.useContext)(Yh),o=Dm(Yh,e=>{let t=e.draggedItem?.id;return t?String(t):null}),s=Dm(Yh,e=>{if(e.draggedItem?.id){let[t]=Object.entries(e.previewIndex??{}).find(([,e])=>!e?.ghost)??[];return t?.split(`:`)[0]}return null}),c=i?.defaultView,l=(0,I.useRef)(new Map),u=N(),d=(0,I.useCallback)(t=>{if(!t||t===`root`)return-1;let n=e.indexOf(t);if(n>-1)return n;let r=u.getState().state.indexes.nodes?.[t]?.path??[];for(let t=r.length-1;t>=0;--t){let n=r[t]?.split(`:`)[0];if(!n||n===`root`)continue;let i=e.indexOf(n);if(i>-1)return i}return-1},[u,e]),f=(0,I.useMemo)(()=>{let e=new Set;return[r,o,s].forEach(t=>{let n=d(t);n>-1&&e.add(n)}),Array.from(e).sort((e,t)=>e-t)},[s,o,d,r]),p=(0,I.useCallback)(e=>{let t=qp(e);return f.forEach(e=>{t.includes(e)||t.push(e)}),t.sort((e,t)=>e-t),t},[f]),m=fm({count:e.length,getItemKey:t=>e[t],estimateSize:t=>F_(e[t]),getScrollElement:()=>c??null,overscan:M_,observeElementRect:(e,t)=>c?Xp(e,t):Jp(e,t),observeElementOffset:(e,t)=>c?em(e,t):$p(e,t),scrollToFn:(e,t,n)=>c?rm(e,t,n):im(e,t,n),rangeExtractor:p,initialOffset:()=>c?c.scrollY:0});(0,I.useEffect)(()=>(a.getState().registerRootVirtualizer(t,{resolveIndex:e=>d(e),virtualizer:m}),()=>{a.getState().unregisterRootVirtualizer(t)}),[d,m,t,a]);let h=(0,I.useCallback)(e=>{let t=l.current.get(e);if(t)return t;let n=t=>{if(!t)return;let n=Math.ceil(t.getBoundingClientRect().height)||N_;typeof n==`number`&&n>0&&I_(e,n)};return l.current.set(e,n),n},[]);(0,I.useEffect)(()=>{let t=new Set(e);Array.from(l.current.keys()).forEach(e=>{t.has(e)||l.current.delete(e)})},[e]);let g=m.getVirtualItems(),_=m.getTotalSize(),v=(0,I.useMemo)(()=>{let t=[],r=0,i=-1;g.forEach(a=>{if(!a)return;let o=e[a.index],s=Math.max(a.start-r,0);s>0&&t.push((0,L.jsx)(`div`,{style:{height:`${s}px`}},`gap:${i}:${a.index}`)),t.push(n({componentId:o,index:a.index,measureRef:h(o)})),r=a.end,i=a.index});let a=Math.max(_-r,0);return a>0&&t.push((0,L.jsx)(`div`,{style:{height:`${a}px`}},`gap:${i}:end`)),t},[_,g,h]);return(0,L.jsx)(L.Fragment,{children:v})};x();var R_=C(`DropZone`,Tg),z_=`var(--puck-line-placeholder-width, 2px)`,B_=({zoneRef:e,contentIds:t,index:n})=>{let[r,i]=(0,I.useState)();return(0,I.useLayoutEffect)(()=>{let r=e.current,a=r?.ownerDocument.defaultView;if(!r||!a)return;let o=e=>e?a.getComputedStyle(e):void 0,s=e=>parseFloat(e??``)||0,c=e=>{let n=t[e];if(n===void 0)return;let i=r.querySelector(`:scope > ${tg(n)}:not([data-dnd-dragging])`);if(i)return{el:i,rect:i.getBoundingClientRect()}},l=r.getBoundingClientRect(),u=a.getComputedStyle(r),d=c(n-1),f=c(n),p=f??d,{horizontal:m,reversed:h,forward:g,start:_,end:v,isBefore:y}=Xg(Yg(r,a,u)),b=s(m?u.columnGap:u.rowGap),x=(e,t)=>{let n=t===`start`==!h?m?`marginLeft`:`marginTop`:m?`marginRight`:`marginBottom`;return s(o(e)?.[n])},S=s(u.borderLeftWidth),C=s(u.borderTopWidth),w=s(u.borderRightWidth),T=s(u.borderBottomWidth),E;E=f?d&&y(v(d.rect),_(f.rect))?(v(d.rect)+_(f.rect))/2:_(f.rect)-g*(Math.max(x(f.el,`start`),b)/2):d?v(d.rect)+g*(Math.max(x(d.el,`end`),b)/2):m?h?l.right-w-s(u.paddingRight):l.left+S+s(u.paddingLeft):h?l.bottom-T-s(u.paddingBottom):l.top+C+s(u.paddingTop),i(m?{top:(p?.rect.top??l.top+C+s(u.paddingTop))-l.top+r.scrollTop-C,height:p?.rect.height??l.height-C-T-s(u.paddingTop)-s(u.paddingBottom),left:Kg(E-l.left+r.scrollLeft-S,0,r.scrollWidth),width:z_,transform:`translateX(-50%)`}:{left:(p?.rect.left??l.left+S+s(u.paddingLeft))-l.left+r.scrollLeft-S,width:p?.rect.width??l.width-S-w-s(u.paddingLeft)-s(u.paddingRight),top:Kg(E-l.top+r.scrollTop-C,0,r.scrollHeight),height:z_,transform:`translateY(-50%)`})},[e,t,n]),r?(0,L.jsx)(`div`,{className:R_(`linePlaceholder`),style:r,"data-puck-line-placeholder":!0}):null},V_=C(`DropZone`,Tg),H_=({element:e,label:t,override:n})=>e?(0,L.jsx)(`div`,{dangerouslySetInnerHTML:{__html:e.outerHTML}}):(0,L.jsx)(c_,{name:t,children:n}),U_=e=>(0,L.jsx)(G_,v({},e)),W_=(0,I.memo)(({zoneCompound:e,componentId:t,index:n,dragAxis:r,collisionAxis:i,inDroppableZone:a,itemRef:o})=>{let s=F(e=>e.metadata),{depth:c=1}=(0,I.useContext)(Jh)??{},l=(0,I.useContext)(Yh),u=F(Ct(e=>e.state.indexes.nodes[t]?.flatData.props)),d=F(e=>e.state.indexes.nodes[t]?.data.type),f=F(Ct(e=>e.state.indexes.nodes[t]?.data.readOnly)),p=N(),m=(0,I.useMemo)(()=>{if(u)return ve({type:d,props:u});let n=l.getState().previewIndex[e];return t===n?.props.id?{type:n.componentType,props:n.props,previewType:n.type,element:n.element}:null},[p,t,e,d,u]),h=F(e=>m?.type?e.config.components[m.type]:null),g=(0,I.useMemo)(()=>({renderDropZone:U_,isEditing:!0,dragRef:null,metadata:v(v({},s),h?.metadata)}),[s,h?.metadata]),_=F(e=>e.overrides),b=F(e=>e.componentState[t]?.loadingCount>0),x=F(e=>e.selectedItem?.props.id===t||!1),S=P(`label-component`),C=P(`canvas-noconfig`,{type:(m?.type)?.toString()??``}),w=h?.label??m?.type.toString()??S,T=(0,I.useMemo)(()=>y(v(v({},h?.defaultProps),m?.props),{puck:g,editMode:!0}),[h?.defaultProps,m?.props,g]),E=(0,I.useMemo)(()=>({type:m?.type??d,props:T}),[m?.type,d,T]),D=F(e=>e.config),O=F(e=>e.plugins),k=F(e=>e.fieldTransforms),A=x_(D,E,(0,I.useMemo)(()=>v(v(v(v(v({},wt(U_,e=>(0,L.jsx)(b_,{componentId:t,zone:e.zone}))),T_()),k_()),O.reduce((e,t)=>v(v({},e),t.fieldTransforms),{})),k),[O,k]),f,b);if(!m)return;let ee=h?h.render:()=>(0,L.jsx)(`div`,{style:{padding:48,textAlign:`center`},children:C}),te=m.type,ne=`previewType`in m&&m.previewType===`insert`;return(0,L.jsx)(wg,{id:t,componentType:te,zoneCompound:e,depth:c+1,index:n,isLoading:b,isSelected:x,label:w,autoDragAxis:r,userDragAxis:i,inDroppableZone:a,itemRef:o,children:e=>h?.inline&&!ne?(0,L.jsx)(j_,{Component:ee,componentProps:y(v({},A),{puck:y(v({},A.puck),{dragRef:e})})}):(0,L.jsx)(`div`,{ref:e,children:ne?(0,L.jsx)(H_,{label:w,override:_.componentItem??_.drawerItem,element:`element`in m&&m.element?m.element:void 0}):(0,L.jsx)(j_,{Component:ee,componentProps:A})})})}),G_=(0,I.forwardRef)(function({zone:e,allow:t,disallow:n,style:r,className:i,minEmptyHeight:a=`128px`,collisionAxis:o,as:s},c){let l=(0,I.useContext)(Jh),u=N(),{areaId:d,depth:f=0,registerLocalZone:p,unregisterLocalZone:m}=l??{},h=F(Ct(e=>d?e.state.indexes.nodes[d]?.path:null)),g=Ce;d&&e!==Ce&&(g=`${d}:${e}`);let _=g===Ce||e===Ce||d===`root`,b=Dm(Yh,e=>e.nextAreaDepthIndex[d||``]),x=F(Ct(e=>e.state.indexes.zones[g]?.contentIds)),S=F(Ct(e=>e.state.indexes.zones[g]?.type));(0,I.useEffect)(()=>{(!S||S===`dropzone`)&&l?.registerZone&&l?.registerZone(g)},[S,u]),(0,I.useEffect)(()=>{S===`dropzone`&&g!==Ce&&console.warn(`DropZones have been deprecated in favor of slot fields and will be removed in a future version of Puck. Please see the migration guide: https://www.puckeditor.com/docs/guides/migrations/dropzones-to-slots`)},[S]);let C=(0,I.useMemo)(()=>x||[],[x]),w=(0,I.useRef)(null),T=(0,I.useCallback)(e=>Eg(e,{allow:t,disallow:n}),[t,n]),E=Dm(Yh,e=>{let t=e.draggedItem?.data.componentType;return T(t)}),D=b||_,O=Dm(Yh,e=>{let t=!0;return t=e.zoneDepthIndex[g]??!1,t&&=E,t});(0,I.useEffect)(()=>(p&&p(g,E||O),()=>{m&&m(g)}),[E,O,g]);let[k,A]=h_(C,g),ee=A&&!A.linePlaceholder?1:0,te=k.length===ee,ne=O&&te,re=(0,I.useContext)(Yh);(0,I.useEffect)(()=>{let{enabledIndex:e}=re.getState();re.setState({enabledIndex:y(v({},e),{[g]:O})})},[O,re,g]);let{ref:ie}=vf({id:g,collisionPriority:O?f:0,disabled:!ne,collisionDetector:qm,type:`dropzone`,data:{areaId:d,depth:f,isDroppableTarget:E,path:h||[]}}),ae=F(e=>e?.selectedItem&&d===e?.selectedItem.props.id),[oe]=y_(w,o),[se,ce]=p_({zoneCompound:g,userMinEmptyHeight:a,ref:w}),j=(0,I.useCallback)(e=>{hg([w,ie,c],e)},[ie]),M=F(e=>e._experimentalVirtualization),le=s??`div`,ue=M&&(d??`root`)===`root`&&f===0;return(0,L.jsxs)(le,{className:`${V_({isRootZone:_,hoveringOverArea:D,isEnabled:O,isAreaSelected:ae,hasChildren:C.length>0,isAnimating:ce})}${i?` ${i}`:``}`,ref:j,"data-testid":`dropzone:${g}`,"data-puck-dropzone":g,style:y(v({},r),{"--puck-slot-min-empty-height":se,backgroundColor:r?.backgroundColor}),children:[ue?(0,L.jsx)(L_,{contentIds:k,zoneCompound:g,renderItem:e=>(0,L.jsx)(W_,{zoneCompound:g,componentId:e.componentId,dragAxis:oe,index:e.index,collisionAxis:o,inDroppableZone:E,itemRef:e.measureRef},e.componentId)}):k.map((e,t)=>(0,L.jsx)(W_,{zoneCompound:g,componentId:e,dragAxis:oe,index:t,collisionAxis:o,inDroppableZone:E},e)),A?.linePlaceholder&&(0,L.jsx)(B_,{zoneRef:w,contentIds:C,index:A.index})]})}),K_=({config:e,item:t,metadata:n})=>{let r=e.components[t.type],i=Dt(e,t,t=>(0,L.jsx)(Nt,y(v({},t),{config:e,metadata:n}))),a=(0,I.useMemo)(()=>({areaId:i.id,depth:1}),[i]),o=Mt(r.fields,i);return(0,L.jsx)(Zh,{value:a,children:(0,L.jsx)(r.render,y(v(v({},i),o),{puck:y(v({},i.puck),{renderDropZone:q_,metadata:v(v({},n),r.metadata)})}))},i.id)},q_=e=>(0,L.jsx)(J_,v({},e)),J_=(0,I.forwardRef)(function({className:e,style:t,zone:n,as:r},i){let a=(0,I.useContext)(Jh),{areaId:o=`root`}=a||{},{config:s,data:c,metadata:l}=(0,I.useContext)(Z_),u=`${o}:${n}`,d=c?.content||[];(0,I.useEffect)(()=>{d||a?.registerZone&&a?.registerZone(u)},[d]);let f=r??`div`;return!c||!s?null:(u!==Ce&&(d=Se(c,u).zones[u]),(0,L.jsx)(f,{className:e,style:t,ref:i,children:d.map(e=>s.components[e.type]?(0,L.jsx)(K_,{config:s,item:e,metadata:l},e.props.id):null)}))}),Y_=e=>(0,L.jsx)(X_,v({},e)),X_=(0,I.forwardRef)(function(e,t){return(0,I.useContext)(Jh)?.mode===`edit`?(0,L.jsx)(L.Fragment,{children:(0,L.jsx)(G_,y(v({},e),{ref:t}))}):(0,L.jsx)(L.Fragment,{children:(0,L.jsx)(J_,y(v({},e),{ref:t}))})}),Z_=I.createContext({config:{components:{}},data:{root:{},content:[]},metadata:{}});function Q_({config:e,data:t,metadata:n={}}){let r=y(v({},t),{root:t.root||{},content:t.content||[]}),i=`props`in r.root?r.root.props:r.root,a=i?.title||``,o=y(v({},i),{puck:{renderDropZone:Y_,isEditing:!1,dragRef:null,metadata:n},title:a,editMode:!1,id:`puck-root`}),s=Dt(e,{type:`root`,props:o},t=>(0,L.jsx)(Ft,y(v({},t),{config:e,metadata:n}))),c=Mt(e.root?.fields,o),l=(0,I.useMemo)(()=>({mode:`render`,depth:0}),[]);return e.root?.render?(0,L.jsx)(Z_.Provider,{value:{config:e,data:r,metadata:n},children:(0,L.jsx)(Zh,{value:l,children:(0,L.jsx)(e.root.render,y(v(v({},s),c),{children:(0,L.jsx)(q_,{zone:ie})}))})}):(0,L.jsx)(Z_.Provider,{value:{config:e,data:r,metadata:n},children:(0,L.jsx)(Zh,{value:l,children:(0,L.jsx)(q_,{zone:ie})})})}x(),x();function $_(e,t,n){return b(this,null,function*(){let r=t().state.indexes.nodes[e];if(!r){console.warn(`Warning: Could not find component with id "${e}" to resolve its data. Component may have been removed or the id is invalid.`);return}yield Hg(r.data,t,n)})}x();function ev(e,t,n){return b(this,null,function*(){let r=ue(e,t().state);if(!r){console.warn(`Warning: Could not find component for selector "${JSON.stringify(e)}" to resolve its data. Component may have been removed or the selector is invalid.`);return}yield Hg(Te(r),t,n)})}var tv=(e,t)=>{let n={back:e.history.back,forward:e.history.forward,setHistories:e.history.setHistories,setHistoryIndex:e.history.setHistoryIndex,hasPast:e.history.hasPast(),hasFuture:e.history.hasFuture(),histories:e.history.histories,index:e.history.index},r={appState:ee(e.state),config:e.config,dispatch:e.dispatch,getPermissions:e.permissions.getPermissions,refreshPermissions:e.permissions.refreshPermissions,resolveDataById:(e,n)=>$_(e,t,n),resolveDataBySelector:(e,n)=>ev(e,t,n),history:n,selectedItem:e.selectedItem||null,getItemBySelector:t=>ue(t,e.state),getItemById:t=>e.state.indexes.nodes[t].data,getSelectorForId:t=>Vg(e.state,t),getParentById:t=>{let n=e.state.indexes.nodes[t].parentId;if(n===null)return;let r=e.state.indexes.nodes[n];if(r)return r.data},dictionary:e.dictionary};return r.__private={appState:e.state},r},nv=(0,I.createContext)(null),rv=e=>({state:e.state,config:e.config,dispatch:e.dispatch,permissions:e.permissions,history:e.history,selectedItem:e.selectedItem,dictionary:e.dictionary}),iv=e=>{let[t]=(0,I.useState)(()=>dt(()=>tv(rv(e.getState()),e.getState)));return(0,I.useEffect)(()=>e.subscribe(e=>rv(e),n=>{t.setState(tv(n,e.getState))}),[]),t};x(),x(),x(),x(),x();var av=C(`ComponentList`,{ComponentList:`_ComponentList_htktj_1`,"ComponentList--isExpanded":`_ComponentList--isExpanded_htktj_5`,"ComponentList-content":`_ComponentList-content_htktj_9`,"ComponentList-title":`_ComponentList-title_htktj_17`,"ComponentList-titleIcon":`_ComponentList-titleIcon_htktj_63`}),ov=({name:e,label:t})=>{let n=F(e=>e.overrides),r=F(t=>t.permissions.getPermissions({type:e}).insert);return(0,I.useEffect)(()=>{n.componentItem&&console.warn("The `componentItem` override has been deprecated and renamed to `drawerItem`")},[n]),(0,L.jsx)(d_.Item,{label:t,name:e,isDragDisabled:!r,children:n.componentItem??n.drawerItem})},sv=({children:e,title:t,id:n})=>{let r=F(e=>e.config),i=F(e=>e.setUi),a=F(e=>e.state.ui.componentList),{expanded:o=!0}=a[n]||{},s=`puck-drawer-category-${n}`,c=P(`drawer-category-collapse`,{title:t??``}),l=P(`drawer-category-expand`,{title:t??``});return(0,L.jsxs)(`div`,{className:av({isExpanded:o}),children:[t&&(0,L.jsxs)(`button`,{type:`button`,className:av(`title`),"aria-expanded":o,"aria-controls":s,onClick:()=>i({componentList:y(v({},a),{[n]:y(v({},a[n]),{expanded:!o})})}),title:o?c:l,children:[(0,L.jsx)(`div`,{children:t}),(0,L.jsx)(`div`,{className:av(`titleIcon`),children:o?(0,L.jsx)(tt,{size:12}):(0,L.jsx)(Ae,{size:12})})]}),(0,L.jsx)(`div`,{className:av(`content`),id:s,children:(0,L.jsx)(d_,{children:e||Object.keys(r.components).map(e=>(0,L.jsx)(ov,{label:r.components[e].label??e,name:e},e))})})]})};sv.Item=ov;var cv=()=>{let[e,t]=(0,I.useState)(),n=F(e=>e.config),r=F(e=>e.state.ui.componentList),i=P(`drawer-category-other`);return(0,I.useEffect)(()=>{if(Object.keys(r).length>0){let e=[],a;a=Object.entries(r).map(([t,r])=>!r.components||(r.components.forEach(t=>{e.push(t)}),r.visible===!1)?null:(0,L.jsx)(sv,{id:t,title:n.categories?.[t]?.title||r.title||t,children:r.components.map((e,t)=>{let r=n.components[e]||{};return(0,L.jsx)(sv.Item,{label:r.label??e,name:e,index:t},e)})},t));let o=Object.keys(n.components).filter(t=>e.indexOf(t)===-1);o.length>0&&!r.other?.components&&r.other?.visible!==!1&&a.push((0,L.jsx)(sv,{id:`other`,title:r.other?.title||i,children:o.map((e,t)=>{let r=n.components[e]||{};return(0,L.jsx)(sv.Item,{name:e,label:r.label??e,index:t},e)})},`other`)),t(a)}},[n.categories,n.components,r,i]),e},lv=()=>{let e=F(e=>e.overrides),t=cv(),n=(0,I.useMemo)(()=>(e.components&&console.warn("The `components` override has been deprecated and renamed to `drawer`"),e.components||e.drawer||`div`),[e]);return(0,L.jsx)(n,{children:t||(0,L.jsx)(sv,{id:`all`})})};x();var uv=C(`BlocksPlugin`,{BlocksPlugin:`_BlocksPlugin_9af19_1`}),dv=(e={})=>({name:`blocks`,label:e.label??`Blocks`,render:()=>(0,L.jsx)(`div`,{className:uv(),children:(0,L.jsx)(lv,{})}),icon:e.icon??(0,L.jsx)(ke,{})});x(),x(),x();var fv=(e,t)=>Object.keys(e.indexes.zones).filter(e=>e.split(`:`)[0]===t);x(),x(),x(),x(),x(),x(),x();function pv(e,t){if(typeof e!=`string`)throw Error(`Can't get field definition for path (${e}): Path should be a string`);if(!t||typeof t!=`object`)return;let n=e.split(/\.|\[\d+\]/).filter(Boolean),r=t,i;for(let e=0;e<n.length;e++){let t=n[e];if(i=r[t],e===n.length-1)return i;if(!i||(i.type!==`object`||!i.objectFields)&&(i.type!==`array`||!i.arrayFields))return;i.type===`object`&&(r=i.objectFields),i.type===`array`&&(r=i.arrayFields)}}var mv=(e,t,n)=>{let[r,i]=e.split(`:`);if(!i)return;let a=n[r]?.data.type;return pv(i,(a&&a!==`root`?t.components[a]:t.root)?.fields)},hv={},gv=(e,t,n)=>{if(n.zones[e]?.type!==`slot`)return hv;let r=mv(e,t,n.nodes);return r?.type===`slot`?{allow:r.allow,disallow:r.disallow}:hv},_v=`outline-item`,vv=`outline-zone`,yv=(e,t,n)=>{let r=e.get(t);if(r!==void 0)return r;let i=n();return e.set(t,i),i},bv=(e,t,n,r,i)=>yv(e,`zone:${t}`,()=>Eg(n,gv(t,r,i))),xv=(e,t,n,r,i)=>yv(e,`childZones:${t}`,()=>Object.keys(i.zones).some(a=>a.startsWith(`${t}:`)&&bv(e,a,n,r,i))),Sv=(e,t,n,r)=>yv(e,`subtree:${t}`,()=>t===n||(r[t]?.path||[]).some(e=>e.split(`:`)[0]===n)),Cv=(e,t)=>n=>{if(n.type!==_v)return!1;let r=n.data,i=e.outlineStore.getState().acceptCache,{config:a,state:o}=e.appStore.getState(),s=o.indexes;return Sv(i,t.kind===`row`?t.itemId:t.zoneCompound.split(`:`)[0],r.itemId,s.nodes)?!1:t.kind===`zone`?bv(i,t.zoneCompound,r.componentType,a,s):bv(i,t.zoneCompound,r.componentType,a,s)||xv(i,t.itemId,r.componentType,a,s)};x();var wv=600,Tv=()=>{let e=null,t=null,n=()=>{e!==null&&(clearTimeout(e),e=null),t=null};return dt((r,i)=>({status:`idle`,draggedRow:null,tempExpandedIds:new Set,expandCandidateId:null,indicator:null,drop:null,acceptCache:new Map,startDrag:e=>r({status:`dragging`,draggedRow:e,acceptCache:new Map}),setTarget:(e,t)=>{let n=i();(n.indicator?.targetId!==e.targetId||n.indicator?.position!==e.position||n.drop?.zone!==t.zone||n.drop?.index!==t.index)&&r({indicator:e,drop:t})},clearTarget:()=>{(i().indicator!==null||i().drop!==null)&&r({indicator:null,drop:null})},scheduleExpand:(a,o)=>{t===a||i().tempExpandedIds.has(a)||(n(),t=a,r({expandCandidateId:a}),e=setTimeout(()=>{e=null,t=null,r(e=>({tempExpandedIds:new Set(e.tempExpandedIds).add(a),expandCandidateId:null})),o()},wv))},cancelPendingExpand:()=>{n(),i().expandCandidateId!==null&&r({expandCandidateId:null})},endDrag:()=>{n(),r({status:`dropping`,indicator:null,drop:null,expandCandidateId:null})},reset:()=>{n(),r({status:`idle`,draggedRow:null,tempExpandedIds:new Set,expandCandidateId:null,indicator:null,drop:null,acceptCache:new Map})}}))},Ev=(0,I.createContext)(Tv()),Dv=()=>(0,I.useContext)(Ev),Ov=e=>Dm(Ev,e),kv=({kind:e,zoneCompound:t})=>{let n=N(),r=Dv(),i=`${e}:${t}`,{ref:a}=vf({id:i,type:vv,accept:(0,I.useMemo)(()=>Cv({appStore:n,outlineStore:r},{kind:`zone`,zoneCompound:t}),[n,r,t]),collisionDetector:qm,data:{kind:`zone`,zoneCompound:t}}),o=Ov(e=>e.indicator?.targetId===i);return(0,I.useMemo)(()=>({isDropTarget:o,ref:a}),[o,a])};x(),x();var Av=C(`DropLine`,{DropLine:`_DropLine_eyz3q_2`,"DropLine--top":`_DropLine--top_eyz3q_12`,"DropLine--bottom":`_DropLine--bottom_eyz3q_16`,"DropLine--outset":`_DropLine--outset_eyz3q_20`}),jv=({edge:e,outset:t})=>(0,L.jsx)(`div`,{className:Av({top:e===`top`,bottom:e===`bottom`,outset:!!t})});x(),x(),x(),x();var Mv=(...e)=>[...e].filter(Boolean).join(` `);x();var Nv=C(`LayerTree`,{"LayerTree-helper":`_LayerTree-helper_1m7e4_2`,"LayerTree-helperRoot":`_LayerTree-helperRoot_1m7e4_11`}),Pv=({zoneCompound:e})=>{let{ref:t,isDropTarget:n}=kv({kind:`empty`,zoneCompound:e}),r=P(`outline-empty`),[i]=e.split(`:`),a=i===D;return(0,L.jsxs)(`li`,{className:Mv(Nv(`helper`),a?Nv(`helperRoot`):void 0),"data-puck-drop-target":n||void 0,ref:t,children:[r,n&&(0,L.jsx)(jv,{edge:`top`})]})};x(),x();var Fv=({componentType:e,index:t,itemId:n,zoneCompound:r})=>{let i=N(),a=Dv(),o=(0,I.useMemo)(()=>Cv({appStore:i,outlineStore:a},{kind:`row`,itemId:n,zoneCompound:r}),[i,a,n,r]),s=(0,I.useMemo)(()=>Zm(`y`),[]),{handleRef:c,ref:l,isDragSource:u}=Fp({id:n,index:t,group:r,type:_v,accept:o,data:{kind:`row`,itemId:n,zoneCompound:r,index:t,componentType:e},collisionPriority:1,collisionDetector:s,transition:{duration:0},plugins:e=>[...e,Yl.configure({feedback:`clone`,dropAnimation:null})]}),{indicatorPosition:d,isExpandCandidate:f,isTempExpanded:p}=Ov(e=>({indicatorPosition:e.indicator?.targetId===n?e.indicator.position:null,isExpandCandidate:e.expandCandidateId===n,isTempExpanded:e.tempExpandedIds.has(n)}));return{rowRef:(0,I.useCallback)(e=>{l(e),c(e)},[l,c]),isDragSource:u,indicatorPosition:d,isExpandCandidate:f,isTempExpanded:p}};x();var Iv={Layer:`_Layer_onfgu_1`,"Layer-inner":`_Layer-inner_onfgu_8`,"Layer--isSortable":`_Layer--isSortable_onfgu_18`,"Layer-content":`_Layer-content_onfgu_22`,"Layer-clickable":`_Layer-clickable_onfgu_29`,"Layer-caret":`_Layer-caret_onfgu_57`,"Layer--containsZone":`_Layer--containsZone_onfgu_68`,"Layer-title":`_Layer-title_onfgu_76`,"Layer-name":`_Layer-name_onfgu_85`,"Layer-icon":`_Layer-icon_onfgu_91`,"Layer-zones":`_Layer-zones_onfgu_101`,"Layer--isExpanded":`_Layer--isExpanded_onfgu_106`,"Layer--isSelected":`_Layer--isSelected_onfgu_115`,"Layer--isExpandCandidate":`_Layer--isExpandCandidate_onfgu_138`,"Layer--isDragSource":`_Layer--isDragSource_onfgu_143`};x(),x();var Lv=C(`LayerActions`,{LayerActions:`_LayerActions_d90t9_2`,"LayerActions--visible":`_LayerActions--visible_d90t9_18`}),Rv=({node:e,visible:t})=>{let n=F(e=>e.dispatch),r=Dv(),i=F(Ct(t=>{let n=ue({index:e.index,zone:e.zoneCompound},t.state),r=t.permissions.getPermissions({item:n});return{delete:r.delete,duplicate:r.duplicate}})),a=P(`outline-item-duplicate`),o=P(`outline-item-delete`),s=(0,I.useCallback)(t=>{t.stopPropagation(),r.getState().status===`idle`&&n({type:`remove`,index:e.index,zone:e.zoneCompound})},[n,r,e]),c=(0,I.useCallback)(t=>{t.stopPropagation(),r.getState().status===`idle`&&n({type:`duplicate`,sourceIndex:e.index,sourceZone:e.zoneCompound})},[n,r,e.index,e.zoneCompound]);return!i.delete&&!i.duplicate?null:(0,L.jsxs)(`div`,{className:Lv({visible:t}),children:[i.duplicate&&(0,L.jsx)(He,{onClick:c,title:a,type:`button`,children:(0,L.jsx)(Le,{})}),i.delete&&(0,L.jsx)(He,{onClick:s,title:o,type:`button`,children:(0,L.jsx)(Qe,{})})]})},zv=C(`Layer`,Iv),Bv=(0,I.forwardRef)(function({dataIndex:e,depth:t,isSelected:n,node:r,selectedId:i},a){let o=F(e=>e.dispatch),s=F(e=>e.state.ui.itemExpanded?.[r.itemId]??!1),c=Dm(Yh,e=>e.hoveringComponent===r.itemId),l=F(e=>{let t=ue({index:r.index,zone:r.zoneCompound},e.state);return e.permissions.getPermissions({item:t})?.drag}),{indicatorPosition:u,isDragSource:d,isExpandCandidate:f,isTempExpanded:p,rowRef:m}=Fv({componentType:r.componentType,index:r.index,itemId:r.itemId,zoneCompound:r.zoneCompound}),h=(0,I.useContext)(Yh),g=Dv(),_=P(`outline-item-collapse`),b=P(`outline-item-expand`),x=r.childZones.length>0,S=(0,I.useCallback)(e=>{o({type:`setUi`,ui:{itemSelector:e}})},[o]),C=s||p,w=u!==null,T=r.childZones.length!==1;return(0,L.jsxs)(`li`,{ref:a,className:zv({containsZone:x,isDragSource:d,isExpandCandidate:f,isExpanded:C,isHovering:c,isSelected:n,isSortable:l}),"data-index":e,"data-puck-layer-tree-id":r.itemId,children:[w&&(0,L.jsx)(jv,{edge:u===`before`?`top`:`bottom`,outset:!0}),(0,L.jsxs)(`div`,{className:zv(`inner`),ref:m,onMouseEnter:e=>{e.stopPropagation(),g.getState().status===`idle`&&h.setState({hoveringComponent:r.itemId})},onMouseLeave:e=>{e.stopPropagation(),h.setState({hoveringComponent:null})},children:[(0,L.jsx)(`div`,{className:zv(`caret`),children:(0,L.jsx)(He,{onClick:e=>{e.stopPropagation(),g.getState().status===`idle`&&o({type:`setUi`,ui:e=>{let t=v({},e.itemExpanded);return e.itemExpanded?.[r.itemId]?delete t[r.itemId]:t[r.itemId]=!0,{itemExpanded:t}},recordHistory:!1})},title:s?_:b,type:`button`,children:(0,L.jsx)(We,{})})}),(0,L.jsxs)(`div`,{className:zv(`content`),children:[(0,L.jsx)(`button`,{type:`button`,className:zv(`clickable`),onClick:()=>{g.getState().status===`idle`&&(S({index:r.index,zone:r.zoneCompound}),h.getState().scrollToComponent(r.itemId))},children:(0,L.jsxs)(`div`,{className:zv(`title`),children:[(0,L.jsx)(`div`,{className:zv(`icon`),children:r.componentType===`Text`||r.componentType===`Heading`?(0,L.jsx)(ze,{}):(0,L.jsx)(le,{})}),(0,L.jsx)(`div`,{className:zv(`name`),children:r.label})]})}),(0,L.jsx)(Rv,{node:r,visible:c&&!d})]})]}),x&&C&&r.childZones.map(e=>(0,L.jsx)(`div`,{className:zv(`zones`),children:(0,L.jsx)(ty,{depth:T?t+1:t,selectedId:i,tree:T?e:y(v({},e),{label:void 0})})},e.zoneCompound))]})});x();var Vv={LayerTree:`_LayerTree_o5tyt_1`,"LayerTree--nested":`_LayerTree--nested_o5tyt_12`},Hv=C(`LayerTree`,Vv),Uv=({depth:e,selectedId:t,tree:n})=>(0,L.jsxs)(`ul`,{className:Hv({nested:e>0}),children:[n.items.length===0&&(0,L.jsx)(Pv,{zoneCompound:n.zoneCompound}),n.items.map(n=>(0,L.jsx)(Bv,{depth:e,isSelected:t===n.itemId,node:n,selectedId:t},n.itemId))]});x();var Wv=C(`LayerTree`,Vv),Gv=32,Kv=8,qv=new Map,Jv=e=>qv.get(e)??Gv,Yv=(e,t)=>{t<=0||qv.set(e,t)},Xv=e=>{let t=e?.parentElement??null;for(;t;){let{overflow:e,overflowY:n}=getComputedStyle(t);if([e,n].some(e=>/auto|scroll/.test(e)))return t;t=t.parentElement}return null},Zv=({depth:e,selectedId:t,tree:n})=>{let r=(0,I.useRef)(null),i=Ov(e=>e.draggedRow?.zoneCompound===n.zoneCompound?e.draggedRow.index:null),a=(0,I.useCallback)(e=>{let t=qp(e);return i!==null&&!t.includes(i)&&(t.push(i),t.sort((e,t)=>e-t)),t},[i]),o=fm({count:n.items.length,estimateSize:e=>Jv(n.items[e].itemId),getItemKey:e=>n.items[e].itemId,getScrollElement:()=>Xv(r.current),overscan:Kv,rangeExtractor:a,measureElement:e=>{let t=Math.ceil(e.getBoundingClientRect().height),n=e.dataset.puckLayerTreeId;return n&&Yv(n,t),t||Gv}}),s=o.getVirtualItems(),c=o.getTotalSize(),l=[],u=0,d=-1;s.forEach(r=>{let i=n.items[r.index],a=Math.max(r.start-u,0);a>0&&l.push((0,L.jsx)(`li`,{"aria-hidden":`true`,style:{height:`${a}px`}},`gap:${n.zoneCompound}:${d}:${r.index}`)),l.push((0,L.jsx)(Bv,{dataIndex:r.index,depth:e,isSelected:t===i.itemId,node:i,ref:o.measureElement,selectedId:t},i.itemId)),u=r.end,d=r.index});let f=Math.max(c-u,0);return f>0&&l.push((0,L.jsx)(`li`,{"aria-hidden":`true`,style:{height:`${f}px`}},`gap:${n.zoneCompound}:${d}:end`)),(0,L.jsxs)(`ul`,{className:Wv({nested:e>0}),ref:r,children:[n.items.length===0&&(0,L.jsx)(Pv,{zoneCompound:n.zoneCompound}),l]})};x();var Qv=C(`LayerTree`,{"LayerTree-zoneTitle":`_LayerTree-zoneTitle_fvhlh_2`,"LayerTree-zoneIcon":`_LayerTree-zoneIcon_fvhlh_19`}),$v=25,ey=({label:e,zoneCompound:t})=>{let{ref:n,isDropTarget:r}=kv({kind:`label`,zoneCompound:t});return(0,L.jsxs)(`div`,{className:Qv(`zoneTitle`),"data-puck-drop-target":r||void 0,ref:n,children:[(0,L.jsx)(`div`,{className:Qv(`zoneIcon`),children:(0,L.jsx)(Be,{})}),e,r&&(0,L.jsx)(jv,{edge:`bottom`})]})},ty=({depth:e,selectedId:t,tree:n})=>{let r=e===0&&n.items.length>=$v;return(0,L.jsxs)(L.Fragment,{children:[n.label&&(0,L.jsx)(ey,{label:n.label,zoneCompound:n.zoneCompound}),r?(0,L.jsx)(Zv,{depth:e,selectedId:t,tree:n}):(0,L.jsx)(Uv,{depth:e,selectedId:t,tree:n})]})};x(),x(),x();function ny(e,t){return Object.keys(t).some(t=>t.startsWith(`${e}:`))}var ry=2,iy=60,ay=(e,t)=>{let n,r=0,i=0,a=()=>{let o=$h()?.querySelector(`[data-puck-component="${e}"]`),s=o?o.getBoundingClientRect().top:null;if(r=s===n?r+1:0,n=s,i+=1,r>=ry||i>=iy){t(e);return}requestAnimationFrame(a)};requestAnimationFrame(a)},oy=e=>{if(typeof document>`u`)return;let t=document.getElementById(`preview-frame`);e?t?.setAttribute(`data-puck-outline-dragging`,`true`):t?.removeAttribute(`data-puck-outline-dragging`)},sy=(e,t)=>{let n=e.operation.source,r=n?.data;if(!n||!r)return;let i=t.appStore.getState(),a=ue({zone:r.zoneCompound,index:r.index},i.state);if(!a||!i.permissions.getPermissions({item:a}).drag){e.preventDefault();return}t.outlineDndStore.getState().startDrag({itemId:r.itemId,zoneCompound:r.zoneCompound,index:r.index,componentType:r.componentType}),oy(!0),i.dispatch({type:`setUi`,ui:{isDragging:!0},recordHistory:!1})},cy=(e,t,n)=>{let r=n.outlineDndStore.getState(),i=r.draggedRow;if(!i)return;let a=e.operation.target;if(!a){r.cancelPendingExpand(),r.clearTarget();return}let o=a.data;if(o.kind===`zone`){r.cancelPendingExpand(),r.setTarget({targetId:a.id.toString(),position:`inside`},{zone:o.zoneCompound,index:0});return}let{config:s,state:c}=n.appStore.getState(),l=c.indexes,u=r.acceptCache;if(bv(u,o.zoneCompound,i.componentType,s,l)){let e=t.collisionObserver.collisions[0]?.data,n=Qm(e?.direction);r.setTarget({targetId:a.id.toString(),position:n},{zone:o.zoneCompound,index:$m({position:n,sourceIndex:i.index,targetIndex:o.index,isSameZone:o.zoneCompound===i.zoneCompound})})}else r.clearTarget();let d=!!c.ui.itemExpanded?.[o.itemId]||r.tempExpandedIds.has(o.itemId),f=ny(o.itemId,l.zones);!d&&f?r.scheduleExpand(o.itemId,()=>{requestAnimationFrame(()=>t.collisionObserver.forceUpdate(!0))}):r.cancelPendingExpand()},ly=(e,t)=>{let{source:n}=e.operation,r=t.outlineDndStore.getState(),i=r.draggedRow,a=e.canceled?null:r.drop,o=t.appStore.getState().dispatch;if(oy(!1),i&&a){Wg(i.itemId,{zone:i.zoneCompound,index:i.index},{zone:a.zone,index:a.index},t.appStore);let e=a.zone!==i.zoneCompound||a.index!==i.index;o({type:`setUi`,ui:{itemSelector:{zone:a.zone,index:a.index},isDragging:!1},recordHistory:e}),ay(i.itemId,t.scrollToComponent)}else o({type:`setUi`,ui:{isDragging:!1},recordHistory:!1});r.endDrag();let s=()=>t.outlineDndStore.getState().reset();if(!n||n.status===`idle`)s();else{let e=an(()=>{n.status===`idle`&&(s(),e?.())})}},uy=[],dy=({children:e})=>{let t=N(),n=(0,I.useContext)(Yh),[r]=(0,I.useState)(()=>Tv()),i=F(e=>e.dnd?.disableOutlineDrag??!1),a=zm({mouse:[new Ru.Distance({value:5})]}),o=(0,I.useMemo)(()=>({outlineDndStore:r,appStore:t,scrollToComponent:e=>n.getState().scrollToComponent(e)}),[r,t,n]);return(0,L.jsx)(Ev.Provider,{value:r,children:(0,L.jsx)(Ld,{sensors:i?uy:a,onBeforeDragStart:e=>{sy(e,o)},onDragOver:(e,t)=>{e.preventDefault(),cy(e,t,o)},onDragMove:(e,t)=>{cy(e,t,o)},onDragEnd:e=>{ly(e,o)},children:e})})};x();var fy={LayerTreeRoot:`_LayerTreeRoot_1qowl_1`};x();var py=e=>{let t={};return Object.keys(e).forEach(e=>{let[n]=e.split(`:`);n&&(t[n]||(t[n]=[]),t[n].push(e))}),t},my=(e,t,n,r)=>{if(r!==void 0)return r;let[,i]=e.split(`:`);if(i)return mv(e,n,t)?.label??i},hy=({config:e,itemId:t,index:n,nodes:r,zoneCompound:i,zones:a,zonesByParent:o,componentFallbackLabel:s})=>{let c=(r[t]?.data.type)?.toString()??s,l=e.components[c]?.label??c;return{childZones:(o[t]||[]).map(t=>gy({config:e,nodes:r,zoneCompound:t,zones:a,zonesByParent:o})),componentType:c,index:n,itemId:t,label:l,zoneCompound:i}},gy=({config:e,label:t,nodes:n,zoneCompound:r,zones:i,zonesByParent:a=py(i),componentFallbackLabel:o})=>({items:(i[r]?.contentIds??[]).map((t,o)=>hy({config:e,itemId:t,index:o,nodes:n,zoneCompound:r,zones:i,zonesByParent:a})),label:my(r,n,e,t),zoneCompound:r}),_y=C(`LayerTreeRoot`,fy),vy=({selectedId:e,trees:t})=>{let n=F(e=>e.dnd?.disableOutlineDrag??!1);return(0,L.jsx)(dy,{children:(0,L.jsx)(`div`,{className:_y(),"data-puck-dnd-disabled":n||void 0,children:t.map(t=>(0,L.jsx)(ty,{depth:0,selectedId:e,tree:t},t.zoneCompound))})})};x(),x();var yy=C(`CollapseAll`,{CollapseAll:`_CollapseAll_1r4cy_1`,"CollapseAll-icon":`_CollapseAll-icon_1r4cy_5`,"CollapseAll--visible":`_CollapseAll--visible_1r4cy_10`});function by({className:e}){let t=F(e=>Object.keys(e.state.ui.itemExpanded??{}).length>0),n=F(e=>e.dispatch),r=P(`outline-header-collapseall`);return(0,L.jsx)(`div`,{className:Mv(yy({visible:t}),e),children:(0,L.jsx)(He,{title:r,onClick:()=>{n({type:`setUi`,ui:{itemExpanded:{}}})},children:(0,L.jsx)(Me,{className:yy(`icon`)})})})}var xy=by;x(),x();var Sy=C(`OutlineHeader`,{OutlineHeader:`_OutlineHeader_ntv8r_1`}),Cy=({children:e,title:t})=>{let n=P(`outline-header-title`);return(0,L.jsxs)(`div`,{className:Sy(),children:[(0,L.jsx)(xh,{rank:`2`,size:`xs`,children:n??t}),e]})};x();var wy=C(`OutlineWrapper`,{OutlineWrapper:`_OutlineWrapper_b9ln0_1`,"OutlineWrapper-collapseAll":`_OutlineWrapper-collapseAll_b9ln0_9`,"OutlineWrapper-layers":`_OutlineWrapper-layers_b9ln0_15`}),Ty=({children:e})=>(0,L.jsx)(`div`,{className:wy(),children:e}),Ey=()=>{let e=F(e=>e.overrides.outline),t=F(e=>e.config),n=F(e=>e.state.indexes.nodes),r=F(e=>e.state.indexes.zones),i=F(e=>e.selectedItem?.props.id||null),a=P(`label-component`),o=F(Ct(e=>fv(e.state,`root`))),s=(0,I.useMemo)(()=>o.map(e=>gy({config:t,label:o.length===1?``:e.split(`:`)[1],nodes:n,zoneCompound:e,zones:r,componentFallbackLabel:a})),[t,n,o,r,a]),c=(0,I.useMemo)(()=>e||Ty,[e]);return(0,L.jsxs)(c,{children:[(0,L.jsx)(Cy,{children:(0,L.jsx)(xy,{className:wy(`collapseAll`)})}),(0,L.jsx)(`div`,{className:wy(`layers`),children:(0,L.jsx)(vy,{selectedId:i,trees:s})})]})};x();var Dy=C(`OutlinePlugin`,{OutlinePlugin:`_OutlinePlugin_1ylsc_1`}),Oy=(e={})=>({name:`outline`,label:e.label??`Outline`,render:()=>(0,L.jsx)(`div`,{className:Dy(),children:(0,L.jsx)(Ey,{})}),icon:e.icon??(0,L.jsx)(Be,{})});x(),x(),x();var ky={Breadcrumbs:`_Breadcrumbs_8c6w5_1`,"Breadcrumbs-breadcrumbLabel":`_Breadcrumbs-breadcrumbLabel_8c6w5_7`,"Breadcrumbs-breadcrumb":`_Breadcrumbs-breadcrumb_8c6w5_7`};x();var Ay=e=>{let t=F(e=>e.selectedItem?.props.id),n=F(e=>e.config),r=F(e=>e.state.indexes.nodes[t]?.path),i=N(),a=P(`label-page`),o=P(`label-component`);return(0,I.useMemo)(()=>{let t=r?.map(e=>{let[t]=e.split(`:`);if(t===`root`)return{label:n?.root?.label||a,selector:null};let r=i.getState().state.indexes.nodes[t],s=r.path[r.path.length-1],c=(i.getState().state.indexes.zones[s]?.contentIds||[]).indexOf(t);return{label:r?n.components[r.data.type]?.label??r.data.type:o,selector:r?{index:c,zone:r.path[r.path.length-1]}:null}})||[];return e?t.slice(t.length-e):t},[r,e,a,o])},jy=C(`Breadcrumbs`,ky),My=({children:e,numParents:t=1})=>{let n=F(e=>e.setUi),r=Ay(t);return(0,L.jsxs)(`div`,{className:jy(),children:[r.map((e,t)=>(0,L.jsxs)(`div`,{className:jy(`breadcrumb`),children:[(0,L.jsx)(`button`,{type:`button`,className:jy(`breadcrumbLabel`),onClick:()=>n({itemSelector:e.selector}),children:e.label}),(0,L.jsx)(We,{size:16})]},t)),e]})};x(),x();var Ny=C(`PuckFields`,{PuckFields:`_PuckFields_wnj25_1`,"PuckFields--isLoading":`_PuckFields--isLoading_wnj25_6`,"PuckFields-loadingOverlay":`_PuckFields-loadingOverlay_wnj25_10`,"PuckFields-loadingOverlayInner":`_PuckFields-loadingOverlayInner_wnj25_25`,"PuckFields-field":`_PuckFields-field_wnj25_32`,"PuckFields--wrapFields":`_PuckFields--wrapFields_wnj25_36`}),Py=({children:e})=>(0,L.jsx)(L.Fragment,{children:e}),Fy=(e,t)=>(n,r)=>b(null,null,function*(){let{dispatch:i,state:a,selectedItem:o,resolveComponentData:s}=t.getState(),{data:c,ui:l}=a,{itemSelector:u}=l,d=c.root.props||c.root,f=o?o.props:d,p=y(v({},f),{[e]:n});if(o&&u){let e=yield s(y(v({},o),{props:p}),`replace`),n=Vg(t.getState().state,o.props.id);if(!n)return;i({type:`replace`,destinationIndex:n.index,destinationZone:n.zone||Ce,data:e.node,ui:r});return}if(c.root.props){i({type:`replaceRoot`,root:(yield s(y(v({},c.root),{props:p}),`replace`)).node,ui:v(v({},l),r),recordHistory:!0});return}i({type:`setData`,data:{root:p}})}),Iy=({fieldName:e})=>{let t=F(t=>t.fields.fields[e]),n=F(t=>((t.selectedItem?t.selectedItem.readOnly:t.state.data.root.readOnly)||{})[e]),r=F(n=>t?n.selectedItem?`${n.selectedItem.props.id}_${t.type}_${e}`:`root_${t.type}_${e}`:null),i=F(Ct(e=>{let{selectedItem:t,permissions:n}=e;return t?n.getPermissions({item:t}):n.getPermissions({root:!0})})),a=N(),o=(0,I.useCallback)(Fy(e,a),[e]),{visible:s=!0}=t??{},c=(0,I.useContext)(Am.ctx);return(0,I.useEffect)(()=>a.subscribe(t=>t.getCurrentData().props?.[e],t=>{c.setState({[e]:t})}),[a,c]),!t||!r||!s||t.type===`slot`?null:(0,L.jsx)(`div`,{className:Ny(`field`),children:(0,L.jsx)(Uh,{field:t,name:e,id:r,readOnly:!i.edit||n,onChange:o})},r)},Ly=(0,I.memo)(({fieldName:e})=>{let t=N(),n=(0,I.useMemo)(()=>{let n=t.getState().getCurrentData().props?.[e];return{[e]:n}},[]);return(0,L.jsx)(Am.Provider,{value:n,children:(0,L.jsx)(Iy,{fieldName:e})})}),Ry=(0,I.memo)(({wrapFields:e=!0})=>{let t=F(e=>e.overrides),n=F(e=>((e.selectedItem?e.componentState[e.selectedItem.props.id]?.loadingCount:e.componentState.root?.loadingCount)??0)>0),r=F(Ct(e=>e.state.ui.itemSelector)),i=F(e=>e.selectedItem?.props.id),a=N();ye(a,i);let o=F(e=>e.fields.loading),s=F(Ct(e=>e.fields.id===i?Object.keys(e.fields.fields):[])),c=o||n,l=(0,I.useMemo)(()=>t.fields||Py,[t]);return(0,L.jsxs)(`form`,{className:Ny({wrapFields:e}),onSubmit:e=>{e.preventDefault()},children:[(0,L.jsx)(l,{isLoading:c,itemSelector:r,children:s.map(e=>(0,L.jsx)(Ly,{fieldName:e},e))}),c&&(0,L.jsx)(`div`,{className:Ny(`loadingOverlay`),children:(0,L.jsx)(`div`,{className:Ny(`loadingOverlayInner`),children:(0,L.jsx)(ae,{size:16})})})]})});x();var zy=C(`FieldsPlugin`,{FieldsPlugin:`_FieldsPlugin_18cj3_1`,"FieldsPlugin-header":`_FieldsPlugin-header_18cj3_7`}),By=()=>{let e=P(`label-page`);return F(e=>{let t=e.selectedItem;return t?e.config.components[t.type]?.label??t.type:null})??e},Vy=({desktopSideBar:e=`right`,label:t,icon:n}={})=>({name:`fields`,label:t??`Fields`,render:()=>(0,L.jsxs)(`div`,{className:zy(),children:[(0,L.jsx)(`div`,{className:zy(`header`),children:(0,L.jsx)(My,{numParents:2,children:(0,L.jsx)(By,{})})}),(0,L.jsx)(Ry,{})]}),icon:n??(0,L.jsx)(Ze,{}),mobileOnly:e===`right`});x(),x(),x(),x(),x();var Hy=`@import "https://rsms.me/inter/inter.css";

/* styles/color.css */
@layer puck-tokens {
  :root {
    --puck-color-rose-01: #4a001c;
    --puck-color-rose-02: #670833;
    --puck-color-rose-03: #87114c;
    --puck-color-rose-04: #a81a66;
    --puck-color-rose-05: #bc5089;
    --puck-color-rose-06: #cc7ca5;
    --puck-color-rose-07: #d89aba;
    --puck-color-rose-08: #e3b8cf;
    --puck-color-rose-09: #efd6e3;
    --puck-color-rose-10: #f6eaf1;
    --puck-color-rose-11: #faf4f8;
    --puck-color-rose-12: #fef8fc;
    --puck-color-azure-01: #00175d;
    --puck-color-azure-02: #002c77;
    --puck-color-azure-03: #014292;
    --puck-color-azure-04: #0158ad;
    --puck-color-azure-05: #3479be;
    --puck-color-azure-06: #6499cf;
    --puck-color-azure-07: #88b0da;
    --puck-color-azure-08: #abc7e5;
    --puck-color-azure-09: #cfdff0;
    --puck-color-azure-10: #e7eef7;
    --puck-color-azure-11: #f3f6fb;
    --puck-color-azure-12: #f7faff;
    --puck-color-green-01: #002000;
    --puck-color-green-02: #043604;
    --puck-color-green-03: #084e08;
    --puck-color-green-04: #0c680c;
    --puck-color-green-05: #1d882f;
    --puck-color-green-06: #2faa53;
    --puck-color-green-07: #56c16f;
    --puck-color-green-08: #7dd78b;
    --puck-color-green-09: #b8e8bf;
    --puck-color-green-10: #ddf3e0;
    --puck-color-green-11: #eff8f0;
    --puck-color-green-12: #f3fcf4;
    --puck-color-yellow-01: #211000;
    --puck-color-yellow-02: #362700;
    --puck-color-yellow-03: #4c4000;
    --puck-color-yellow-04: #645a00;
    --puck-color-yellow-05: #877614;
    --puck-color-yellow-06: #ab9429;
    --puck-color-yellow-07: #bfac4e;
    --puck-color-yellow-08: #d4c474;
    --puck-color-yellow-09: #e6deb1;
    --puck-color-yellow-10: #f3efd9;
    --puck-color-yellow-11: #f9f7ed;
    --puck-color-yellow-12: #fcfaf0;
    --puck-color-red-01: #4c0000;
    --puck-color-red-02: #6a0a10;
    --puck-color-red-03: #8a1422;
    --puck-color-red-04: #ac1f35;
    --puck-color-red-05: #bf5366;
    --puck-color-red-06: #ce7e8e;
    --puck-color-red-07: #d99ca8;
    --puck-color-red-08: #e4b9c2;
    --puck-color-red-09: #efd7db;
    --puck-color-red-10: #f6eaec;
    --puck-color-red-11: #faf4f5;
    --puck-color-red-12: #fff9fa;
    --puck-color-grey-01: #181818;
    --puck-color-grey-02: #292929;
    --puck-color-grey-03: #404040;
    --puck-color-grey-04: #5a5a5a;
    --puck-color-grey-05: #767676;
    --puck-color-grey-06: #949494;
    --puck-color-grey-07: #ababab;
    --puck-color-grey-08: #c3c3c3;
    --puck-color-grey-09: #dcdcdc;
    --puck-color-grey-10: #efefef;
    --puck-color-grey-11: #f5f5f5;
    --puck-color-grey-12: #fafafa;
    --puck-color-black: #000000;
    --puck-color-white: #ffffff;
  }
}

/* styles/tokens.css */
@layer puck-tokens {
  :root {
    --puck-color-surface: var(--puck-color-white);
    --puck-color-surface-muted: var(--puck-color-grey-11);
    --puck-color-surface-subtle: var(--puck-color-grey-12);
    --puck-color-surface-inverse: var(--puck-color-grey-01);
    --puck-color-border: var(--puck-color-grey-09);
    --puck-color-border-hover: var(--puck-color-grey-05);
    --puck-color-border-muted: var(--puck-color-grey-10);
    --puck-color-border-inverse: var(--puck-color-grey-05);
    --puck-color-text: var(--puck-color-black);
    --puck-color-text-secondary: var(--puck-color-grey-04);
    --puck-color-text-muted: var(--puck-color-grey-05);
    --puck-color-text-subtle: var(--puck-color-grey-07);
    --puck-color-text-inverse: var(--puck-color-white);
    --puck-opacity-text-inverse: 0.75;
    --puck-color-interactive: var(--puck-color-azure-04);
    --puck-color-interactive-hover: var(--puck-color-azure-03);
    --puck-color-interactive-active: var(--puck-color-azure-02);
    --puck-color-interactive-subtle: var(--puck-color-azure-10);
    --puck-color-interactive-soft: var(--puck-color-azure-11);
    --puck-color-interactive-soft-hover: var(--puck-color-azure-12);
    --puck-color-interactive-neutral-hover: var(--puck-color-grey-10);
    --puck-color-interactive-inverse-hover: var(--puck-color-azure-06);
    --puck-color-interactive-inverse-active: var(--puck-color-azure-07);
    --puck-color-focus-ring: var(--puck-color-azure-05);
    --puck-color-selection-bg: color-mix( in srgb, var(--puck-color-azure-09) 30%, transparent );
    --puck-color-selection-border: var(--puck-color-azure-08);
    --puck-color-line-placeholder: var(--puck-color-azure-06);
    --puck-color-highlight: var(--puck-color-rose-07);
    --puck-color-bg-disabled: var(--puck-color-grey-07);
    --puck-color-text-disabled: var(--puck-color-grey-03);
    --puck-color-overlay-backdrop: color-mix( in srgb, var(--puck-color-black) 75%, transparent );
    --puck-space-1: 4px;
    --puck-space-2: 8px;
    --puck-space-3: 12px;
    --puck-space-4: 16px;
    --puck-space-5: 24px;
    --puck-space-chrome-gutter: var(--puck-space-4);
    --puck-radius-none: 0;
    --puck-radius-xs: 2px;
    --puck-radius-s: 3px;
    --puck-radius-m: 4px;
    --puck-radius-l: 8px;
    --puck-radius-pill: 30px;
    --puck-radius-round: 100%;
    --puck-border-width-hairline: 0.5px;
    --puck-border-width-regular: 1px;
    --puck-border-width-focus: 2px;
    --puck-border-width-strong: 4px;
    --puck-duration-fast: 50ms;
    --puck-duration-medium: 150ms;
    --puck-duration-slow: 250ms;
    --puck-ease-exit: ease-in;
    --puck-ease-emphasized: ease-in-out;
    --puck-ease-entrance: ease-out;
    --puck-font-weight-regular: 400;
    --puck-font-weight-medium: 500;
    --puck-font-weight-semibold: 600;
    --puck-font-weight-bold: 700;
    --puck-font-weight-heavy: 800;
    --puck-letter-spacing-ui: 0.05ch;
    --puck-letter-spacing-heading: 0.08ch;
    --puck-icon-size-xs: 14px;
    --puck-icon-size-s: 16px;
    --puck-icon-size-m: 18px;
    --puck-icon-size-l: 24px;
    --puck-space-m-unitless: 24;
    --puck-user-sidebar-left-width: var(--puck-sidebar-width);
    --puck-user-sidebar-right-width: var(--puck-sidebar-width);
    --puck-slot-min-empty-height: 128px;
    --puck-line-placeholder-width: 2px;
  }
}

/* styles/typography.css */
@layer puck-tokens {
  :root {
    --puck-font-size-scale-base-unitless: 12;
    --puck-font-size-xxxs-unitless: 12;
    --puck-font-size-xxs-unitless: 14;
    --puck-font-size-xs-unitless: 16;
    --puck-font-size-s-unitless: 18;
    --puck-font-size-m-unitless: 21;
    --puck-font-size-l-unitless: 24;
    --puck-font-size-xl-unitless: 28;
    --puck-font-size-xxl-unitless: 36;
    --puck-font-size-xxxl-unitless: 48;
    --puck-font-size-xxxxl-unitless: 56;
    --puck-font-size-xxxs: calc( 1rem * var(--puck-font-size-xxxs-unitless) / 16 );
    --puck-font-size-xxs: calc(1rem * var(--puck-font-size-xxs-unitless) / 16);
    --puck-font-size-xs: calc(1rem * var(--puck-font-size-xs-unitless) / 16);
    --puck-font-size-s: calc(1rem * var(--puck-font-size-s-unitless) / 16);
    --puck-font-size-m: calc(1rem * var(--puck-font-size-m-unitless) / 16);
    --puck-font-size-l: calc(1rem * var(--puck-font-size-l-unitless) / 16);
    --puck-font-size-xl: calc(1rem * var(--puck-font-size-xl-unitless) / 16);
    --puck-font-size-xxl: calc(1rem * var(--puck-font-size-xxl-unitless) / 16);
    --puck-font-size-xxxl: calc( 1rem * var(--puck-font-size-xxxl-unitless) / 16 );
    --puck-font-size-xxxxl: calc( 1rem * var(--puck-font-size-xxxxl-unitless) / 16 );
    --puck-font-size-base: var(--puck-font-size-xs);
    --puck-line-height-reset: 1;
    --puck-line-height-xs: calc( var(--puck-space-m-unitless) / var(--puck-font-size-m-unitless) );
    --puck-line-height-s: calc( var(--puck-space-m-unitless) / var(--puck-font-size-s-unitless) );
    --puck-line-height-m: calc( var(--puck-space-m-unitless) / var(--puck-font-size-xs-unitless) );
    --puck-line-height-l: calc( var(--puck-space-m-unitless) / var(--puck-font-size-xxs-unitless) );
    --puck-line-height-xl: calc( var(--puck-space-m-unitless) / var(--puck-font-size-scale-base-unitless) );
    --puck-line-height-base: var(--puck-line-height-m);
    --puck-fallback-font-stack:
      -apple-system,
      BlinkMacSystemFont,
      Segoe UI,
      Helvetica Neue,
      sans-serif,
      Apple Color Emoji,
      Segoe UI Emoji,
      Segoe UI Symbol;
    --puck-font-family: Inter, var(--puck-fallback-font-stack);
    --puck-font-family-monospaced:
      ui-monospace,
      "Cascadia Code",
      "Source Code Pro",
      Menlo,
      Consolas,
      "DejaVu Sans Mono",
      monospace;
  }
  @supports (font-variation-settings: normal) {
    :root {
      --puck-font-family: InterVariable, var(--puck-fallback-font-stack);
    }
  }
}

/* bundle/core.css */
:root {
  --_puck-styles-loaded: "true";
}
#frame-root {
  height: 1px;
  min-height: 100vh;
}
[data-puck-entry] {
  position: relative;
  z-index: 0;
}

/* bundle/index.css */

/* css-module:/home/runner/work/puck/puck/packages/core/components/ActionBar/styles.module.css/#css-module-data */
._ActionBar_5vdfr_1 {
  align-items: center;
  cursor: default;
  display: flex;
  width: auto;
  padding-top: var(--puck-actionbar-space-y, var(--puck-space-1));
  padding-bottom: var(--puck-actionbar-space-y, var(--puck-space-1));
  padding-inline-start: var(--puck-actionbar-space-x, 0);
  padding-inline-end: var(--puck-actionbar-space-x, 0);
  border-radius: var(--puck-actionbar-radius, var(--puck-radius-l));
  background: var(--puck-actionbar-color-bg, var(--puck-color-surface-inverse));
  color: var(--puck-color-text-inverse);
  font-family: var(--puck-font-family);
  min-height: 26px;
}
._ActionBar-label_5vdfr_17 {
  color: var(--puck-actionbar-color-text, var(--puck-color-text-inverse));
  font-size: var(--puck-actionbar-font-size, var(--puck-font-size-xxxs));
  opacity: var(--puck-actionbar-opacity-text, var(--puck-opacity-text-inverse));
  font-weight: var(--puck-font-weight-medium);
  padding-inline-start: var(--puck-space-2);
  padding-inline-end: var(--puck-space-2);
  margin-inline-start: var(--puck-space-1);
  margin-inline-end: var(--puck-space-1);
  text-overflow: ellipsis;
  white-space: nowrap;
}
._ActionBarAction_5vdfr_30 + ._ActionBar-label_5vdfr_17 {
  padding-inline-start: 0;
}
._ActionBar-label_5vdfr_17 + ._ActionBarAction_5vdfr_30 {
  margin-inline-start: calc(var(--puck-space-1) * -1);
}
._ActionBar-group_5vdfr_38 {
  align-items: center;
  border-inline-start: var(--puck-border-width-hairline) solid var(--puck-actionbar-color-separator, var(--puck-color-border-inverse));
  display: flex;
  height: 100%;
  padding-inline-start: var(--puck-space-1);
  padding-inline-end: var(--puck-space-1);
}
._ActionBar-group_5vdfr_38:first-of-type {
  border-inline-start: 0;
}
._ActionBar-group_5vdfr_38:empty {
  display: none;
}
._ActionBarAction_5vdfr_30 {
  background: transparent;
  border: none;
  color: var(--puck-actionbar-color-text, var(--puck-color-text-inverse));
  cursor: pointer;
  padding: var(--puck-actionbar-action-space, 6px);
  margin-inline-start: var(--puck-space-1);
  margin-inline-end: var(--puck-space-1);
  border-radius: var(--puck-radius-m);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: var(--puck-actionbar-opacity-text, var(--puck-opacity-text-inverse));
  transition: color var(--puck-duration-fast) var(--puck-ease-exit), opacity var(--puck-duration-fast) var(--puck-ease-exit);
}
._ActionBarAction--disabled_5vdfr_74 {
  cursor: auto;
  color: var( --puck-actionbar-color-action-disabled, var(--puck-color-text-inverse) );
  opacity: var(--puck-actionbar-opacity-action-disabled, 0.54);
}
._ActionBarAction_5vdfr_30 svg {
  max-width: none !important;
}
._ActionBarAction_5vdfr_30:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: calc(var(--puck-border-width-focus) * -1);
}
@media (hover: hover) and (pointer: fine) {
  ._ActionBarAction_5vdfr_30:hover:not(._ActionBarAction--disabled_5vdfr_74) {
    color: var( --puck-actionbar-color-action-hover, var(--puck-color-interactive-inverse-hover) );
    opacity: 1;
    transition: none;
  }
}
._ActionBarAction_5vdfr_30:active:not(._ActionBarAction--disabled_5vdfr_74),
._ActionBarAction--active_5vdfr_104 {
  color: var( --puck-actionbar-color-action-active, var(--puck-color-interactive-inverse-active) );
  opacity: 1;
  transition: none;
}
._ActionBar-group_5vdfr_38 * {
  margin: 0;
}
._ActionBar-separator_5vdfr_117 {
  background: var( --puck-actionbar-color-separator, var(--puck-color-border-inverse) );
  margin-inline: var(--puck-space-1);
  width: var( --puck-border-width-hairline );
  height: 100%;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/AutoField/styles.module.css/#css-module-data */
._InputWrapper_qyenz_1 + ._InputWrapper_qyenz_1 {
  margin-top: var(--puck-space-3);
}
._Input-label_qyenz_5 {
  align-items: center;
  color: var(--puck-field-label-color-text, var(--puck-color-text-secondary));
  display: flex;
  padding-bottom: var(--puck-field-label-space-y, var(--puck-space-3));
  font-size: var(--puck-field-label-font-size, var(--puck-font-size-xxs));
  font-weight: var( --puck-field-label-font-weight, var(--puck-font-weight-semibold) );
}
._Input-labelIcon_qyenz_17 {
  color: var(--puck-field-label-color-icon, var(--puck-color-text-subtle));
  display: flex;
  margin-inline-end: var(--puck-space-1);
  padding-inline-start: var(--puck-space-1);
}
._Input-disabledIcon_qyenz_24 {
  color: var(--puck-color-text-muted);
  margin-inline-start: auto;
}
._Input-input_qyenz_29 {
  background: var(--puck-field-color-bg, var(--puck-color-surface));
  border-width: var( --puck-field-border-width, var(--puck-border-width-regular) );
  border-style: solid;
  border-color: var(--puck-field-color-border, var(--puck-color-border));
  border-radius: var(--puck-field-radius, var(--puck-radius-m));
  box-sizing: border-box;
  color: var(--puck-field-color-text, var(--puck-color-text));
  font-family: inherit;
  font-size: var(--puck-font-size-xs);
  padding: var(--puck-field-space-y, var(--puck-space-3)) var( --puck-field-space-x, calc( var(--puck-space-4) - var(--puck-field-border-width, var(--puck-border-width-regular)) ) );
  transition: border-color var(--puck-duration-fast) var(--puck-ease-exit);
  width: 100%;
  max-width: 100%;
}
@media (min-width: 458px) {
  ._Input-input_qyenz_29 {
    font-size: var(--puck-field-font-size, var(--puck-font-size-xxs));
  }
}
._Input-select_qyenz_61 {
  position: relative;
  width: 100%;
}
select._Input-input_qyenz_29 {
  appearance: none;
  cursor: pointer;
}
._Input-selectIcon_qyenz_71 {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
  fill: var(--puck-field-color-border, var(--puck-color-border));
  stroke-width: 0;
}
._Input-selectIcon_qyenz_71:dir(rtl) {
  right: auto;
  left: 12px;
}
@media (hover: hover) and (pointer: fine) {
  ._Input_qyenz_1:has(> input):hover ._Input-input_qyenz_29:not([readonly]),
  ._Input_qyenz_1:has(> textarea):hover ._Input-input_qyenz_29:not([readonly]) {
    border-color: var( --puck-field-color-border-hover, var(--puck-color-border-hover) );
    transition: none;
  }
  ._Input_qyenz_1:has(> ._Input-select_qyenz_61):hover ._Input-input_qyenz_29:not([disabled]) {
    color: var( --puck-field-color-text-hover, var(--puck-field-color-text, var(--puck-color-text)) );
    background-color: var( --puck-field-color-bg-hover, var(--puck-color-interactive-soft-hover) );
    border-color: var( --puck-field-color-border-hover, var(--puck-color-border-hover) );
    transition: none;
  }
  ._Input_qyenz_1:not(._Input--readOnly_qyenz_111):has(> ._Input-select_qyenz_61):hover ._Input-selectIcon_qyenz_71 {
    fill: var(--puck-field-color-border-hover, var(--puck-color-border-hover));
  }
}
._Input-input_qyenz_29:focus {
  border-color: var( --puck-field-color-border-hover, var(--puck-color-border-hover) );
  outline: var(--puck-border-width-focus) solid var(--puck-field-color-border-focus, var(--puck-color-focus-ring));
  transition: none;
}
._Input--readOnly_qyenz_111 > ._Input-input_qyenz_29,
._Input--readOnly_qyenz_111 > ._Input-select_qyenz_61 > select._Input-input_qyenz_29 {
  background-color: var( --puck-field-color-bg-disabled, var(--puck-color-surface-muted) );
  border-color: var( --puck-field-color-border-disabled, var(--puck-color-border) );
  color: var( --puck-field-color-text-disabled, var(--puck-color-text-secondary) );
  cursor: default;
  opacity: 1;
  outline: 0;
  transition: none;
}
._Input--readOnly_qyenz_111 > ._Input-select_qyenz_61 > select._Input-input_qyenz_29 ~ ._Input-selectIcon_qyenz_71 {
  fill: var(--puck-field-color-text-disabled, var(--puck-color-text-secondary));
}
._Input-radioGroupItems_qyenz_150 {
  --_puck-field-radio-radius: var(--puck-field-radius, var(--puck-radius-m));
  --_puck-field-radio-border-width: var( --puck-field-border-width, var(--puck-border-width-regular) );
  --_puck-field-radio-border-color: var( --puck-field-color-border, var(--puck-color-border) );
  display: flex;
  border: var(--_puck-field-radio-border-width) solid var(--_puck-field-radio-border-color);
  border-radius: var(--_puck-field-radio-radius);
  flex-wrap: wrap;
}
._Input-radio_qyenz_150 {
  border-inline-end: var(--_puck-field-radio-border-width) solid var(--_puck-field-radio-border-color);
  flex-grow: 1;
}
._Input-radio_qyenz_150:first-of-type {
  border-bottom-left-radius: var(--_puck-field-radio-radius);
  border-top-left-radius: var(--_puck-field-radio-radius);
}
._Input-radio_qyenz_150:first-of-type ._Input-radioInner_qyenz_179 {
  border-bottom-left-radius: calc(var(--_puck-field-radio-radius) - var(--_puck-field-radio-border-width));
  border-top-left-radius: calc(var(--_puck-field-radio-radius) - var(--_puck-field-radio-border-width));
}
._Input-radio_qyenz_150:last-of-type {
  border-bottom-right-radius: var(--_puck-field-radio-radius);
  border-inline-end: 0;
  border-top-right-radius: var(--_puck-field-radio-radius);
}
._Input-radio_qyenz_150:last-of-type ._Input-radioInner_qyenz_179 {
  border-bottom-right-radius: calc(var(--_puck-field-radio-radius) - var(--_puck-field-radio-border-width));
  border-top-right-radius: calc(var(--_puck-field-radio-radius) - var(--_puck-field-radio-border-width));
}
._Input-radioInner_qyenz_179 {
  background-color: var(--puck-field-color-bg, var(--puck-color-surface));
  color: var(--puck-field-color-text, var(--puck-color-text));
  cursor: pointer;
  font-size: var(--puck-field-font-size, var(--puck-font-size-xxs));
  padding: var(--puck-field-space-y, var(--puck-space-3)) var( --puck-field-space-x, calc(var(--puck-space-4) - var(--_puck-field-radio-border-width)) );
  text-align: center;
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit), color var(--puck-duration-fast) var(--puck-ease-exit);
}
._Input-radio_qyenz_150:has(:focus-visible) {
  outline: var(--puck-border-width-focus) solid var(--puck-field-color-border-focus, var(--puck-color-focus-ring));
  outline-offset: var(--puck-border-width-focus);
  position: relative;
}
@media (hover: hover) and (pointer: fine) {
  ._Input-radioInner_qyenz_179:hover {
    background-color: var( --puck-field-color-bg-hover, var(--puck-color-interactive-soft-hover) );
    color: var( --puck-field-color-text-hover, var(--puck-field-color-text, var(--puck-color-text)) );
    transition: none;
  }
}
._Input--readOnly_qyenz_111 ._Input-radioGroupItems_qyenz_150 {
  border-color: var( --puck-field-color-border-disabled, var(--puck-color-border) );
}
._Input--readOnly_qyenz_111 ._Input-radioInner_qyenz_179 {
  background-color: var(--puck-field-color-bg, var(--puck-color-surface));
  color: var(--puck-field-color-text, var(--puck-color-text-secondary));
  cursor: default;
}
._Input--readOnly_qyenz_111 ._Input-radio_qyenz_150 {
  border-inline-end: var(--_puck-field-radio-border-width) solid var(--puck-field-color-border-disabled, var(--puck-color-border));
}
._Input--readOnly_qyenz_111 ._Input-radio_qyenz_150:last-of-type {
  border-inline-end: 0;
}
._Input-radio_qyenz_150 ._Input-radioInput_qyenz_261:checked ~ ._Input-radioInner_qyenz_179 {
  background-color: var( --puck-field-color-bg-active, var(--puck-color-interactive-soft) );
  color: var(--puck-field-color-text-active, var(--puck-color-interactive));
  font-weight: var(--puck-font-weight-medium);
}
._Input--readOnly_qyenz_111 ._Input-radioInput_qyenz_261:checked ~ ._Input-radioInner_qyenz_179 {
  background-color: var( --puck-field-color-bg-disabled, var(--puck-color-surface-muted) );
  color: var( --puck-field-color-text-disabled, var(--puck-color-text-secondary) );
}
._Input-radio_qyenz_150 ._Input-radioInput_qyenz_261 {
  clip: rect(0 0 0 0);
  clip-path: inset(100%);
  height: 1px;
  overflow: hidden;
  position: absolute;
  white-space: nowrap;
  width: 1px;
}
textarea._Input-input_qyenz_29 {
  margin-bottom: calc(var(--puck-space-1) * -1);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/AutoField/fields/ArrayField/styles.module.css/#css-module-data */
._ArrayField_62huh_5 {
  --_puck-field-array-border-color: var( --puck-field-color-border, var(--puck-color-border) );
  --_puck-field-array-border-width: var( --puck-field-border-width, var(--puck-border-width-regular) );
  --_puck-field-array-radius: var(--puck-field-radius, var(--puck-radius-m));
  --_puck-field-array-radius-inner: calc( var(--_puck-field-array-radius) - var(--_puck-field-array-border-width) );
  display: flex;
  flex-direction: column;
  background: var( --puck-field-color-bg-active, var(--puck-color-interactive-soft) );
  border: var(--_puck-field-array-border-width) solid var(--_puck-field-array-border-color);
  border-radius: var(--_puck-field-array-radius);
}
._ArrayField--isDraggingFrom_62huh_30 {
  background-color: var( --puck-field-color-bg-active, var(--puck-color-interactive-soft) );
  overflow: hidden;
}
._ArrayField-addButton_62huh_38 {
  background-color: var(--puck-field-color-bg, var(--puck-color-surface));
  border: none;
  border-radius: var(--_puck-field-array-radius-inner);
  display: flex;
  color: var(--puck-field-array-add-color-icon, var(--puck-color-interactive));
  justify-content: center;
  cursor: pointer;
  width: 100%;
  margin: 0;
  padding: calc(var(--puck-field-space-y, var(--puck-space-3)) + 2px) var( --puck-field-space-x, calc(var(--puck-space-4) - var(--_puck-field-array-border-width)) );
  text-align: left;
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit);
}
._ArrayField--hasItems_62huh_58 > ._ArrayField-addButton_62huh_38 {
  border-top: var(--_puck-field-array-border-width) solid var(--_puck-field-array-border-color);
  border-top-left-radius: 0;
  border-top-right-radius: 0;
}
._ArrayField-addButton_62huh_38:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
  position: relative;
}
@media (hover: hover) and (pointer: fine) {
  ._ArrayField_62huh_5:not(._ArrayField--isDraggingFrom_62huh_30) > ._ArrayField-addButton_62huh_38:hover {
    background: var( --puck-field-color-bg-hover, var(--puck-color-interactive-soft-hover) );
    color: var( --puck-field-color-text-hover, var(--puck-field-color-text, var(--puck-color-text)) );
    transition: none;
  }
}
._ArrayField_62huh_5:not(._ArrayField--isDraggingFrom_62huh_30) > ._ArrayField-addButton_62huh_38:active {
  background: var( --puck-field-color-bg-hover, var(--puck-color-interactive-soft-hover) );
  transition: none;
}
._ArrayField-inner_62huh_93 {
  margin-top: -1px;
}
._ArrayFieldItem_62huh_101 {
  display: block;
  position: relative;
  border-top-left-radius: var(--_puck-field-array-radius-inner);
  border-top-right-radius: var(--_puck-field-array-radius-inner);
  border-top: var(--_puck-field-array-border-width) solid var(--_puck-field-array-border-color);
}
._ArrayFieldItem--isDragging_62huh_110 {
  border-top: transparent;
}
._ArrayFieldItem--isExpanded_62huh_114::before {
  display: none;
}
._ArrayFieldItem--isExpanded_62huh_114 {
  border-bottom: 0;
  outline-offset: 0px !important;
  outline: var(--_puck-field-array-border-width) solid var(--puck-field-color-border-focus, var(--puck-color-focus-ring)) !important;
  z-index: 2;
}
._ArrayFieldItem--isDragging_62huh_110 {
  outline: var(--puck-border-width-focus) var(--puck-field-color-border-dragging, var(--puck-color-selection-border)) solid !important;
}
._ArrayFieldItem--isDragging_62huh_110 ._ArrayFieldItem-summary_62huh_132:active {
  background-color: var(--puck-field-color-bg, var(--puck-color-surface));
}
._ArrayFieldItem_62huh_101 + ._ArrayFieldItem_62huh_101 {
  border-top-left-radius: 0;
  border-top-right-radius: 0;
}
._ArrayFieldItem-summary_62huh_132 {
  --_puck-drag-icon-color: var(--puck-field-color-text, var(--puck-color-text));
  --_puck-drag-icon-color-hover: var( --puck-field-color-text-hover, var(--puck-field-color-text, var(--puck-color-text)) );
  background: var(--puck-field-color-bg, var(--puck-color-surface));
  color: var(--puck-field-color-text, var(--puck-color-text));
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 2px;
  justify-content: space-between;
  font-size: var(--puck-field-font-size, var(--puck-font-size-xxs));
  list-style: none;
  padding: var(--puck-field-space-y, var(--puck-space-3)) var( --puck-field-space-x, calc(var(--puck-space-4) - var(--_puck-field-array-border-width)) );
  position: relative;
  overflow: hidden;
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit);
}
._ArrayFieldItem--noFields_62huh_167 > ._ArrayFieldItem-summary_62huh_132 {
  cursor: grab;
}
._ArrayFieldItem_62huh_101:first-of-type > ._ArrayFieldItem-summary_62huh_132 {
  border-top-left-radius: var(--_puck-field-array-radius-inner);
  border-top-right-radius: var(--_puck-field-array-radius-inner);
}
._ArrayField--addDisabled_62huh_176 > ._ArrayField-inner_62huh_93 > ._ArrayFieldItem_62huh_101:last-of-type:not(._ArrayFieldItem--isExpanded_62huh_114) > ._ArrayFieldItem-summary_62huh_132 {
  border-bottom-left-radius: var(--_puck-field-array-radius-inner);
  border-bottom-right-radius: var(--_puck-field-array-radius-inner);
}
._ArrayField--addDisabled_62huh_176 > ._ArrayField-inner_62huh_93 > ._ArrayFieldItem--isExpanded_62huh_114:last-of-type {
  border-bottom-left-radius: var(--_puck-field-array-radius-inner);
  border-bottom-right-radius: var(--_puck-field-array-radius-inner);
}
._ArrayFieldItem-summary_62huh_132:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
}
@media (hover: hover) and (pointer: fine) {
  ._ArrayFieldItem-summary_62huh_132:hover {
    background-color: var( --puck-field-color-bg-hover, var(--puck-color-interactive-soft-hover) );
    color: var( --puck-field-color-text-hover, var(--puck-field-color-text, var(--puck-color-text)) );
    transition: none;
  }
}
._ArrayFieldItem-summary_62huh_132:active {
  background-color: var( --puck-field-color-bg-hover, var(--puck-color-interactive-soft-hover) );
  transition: none;
}
._ArrayFieldItem--isExpanded_62huh_114 > ._ArrayFieldItem-summary_62huh_132 {
  background: var( --puck-field-color-bg-active, var(--puck-color-interactive-soft) );
  color: var(--puck-field-color-text-active, var(--puck-color-interactive));
  font-weight: var(--puck-font-weight-semibold);
  transition: none;
}
._ArrayFieldItem-body_62huh_228 {
  background: var(--puck-field-color-surface, var(--puck-color-surface));
  display: none;
}
._ArrayFieldItem--isExpanded_62huh_114 > ._ArrayFieldItem-body_62huh_228 {
  display: block;
}
._ArrayFieldItem-fieldset_62huh_237 {
  border: none;
  border-top: var(--_puck-field-array-border-width) solid var(--_puck-field-array-border-color);
  margin: 0;
  min-width: 0;
  padding: var(--puck-field-space-surface-y, var(--puck-space-4)) var( --puck-field-space-surface-x, calc(var(--puck-space-4) - var(--_puck-field-array-border-width)) );
}
._ArrayFieldItem-rhs_62huh_250 {
  display: flex;
  gap: var(--puck-space-1);
  align-items: center;
}
._ArrayFieldItem-actions_62huh_256 {
  color: var(--puck-color-text-secondary);
  display: flex;
  gap: var(--puck-space-1);
  opacity: 0;
}
._ArrayFieldItem-summary_62huh_132:focus-within > ._ArrayFieldItem-rhs_62huh_250 > ._ArrayFieldItem-actions_62huh_256,
._ArrayFieldItem-summary_62huh_132:hover > ._ArrayFieldItem-rhs_62huh_250 > ._ArrayFieldItem-actions_62huh_256 {
  opacity: 1;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/IconButton/IconButton.module.css/#css-module-data */
._IconButton_1pxxt_1 {
  align-items: center;
  background: var(--puck-iconbutton-color-bg, transparent);
  border: none;
  border-radius: var(--puck-iconbutton-radius, var(--puck-radius-m));
  color: var(--puck-iconbutton-color-icon, currentColor);
  display: flex;
  font-family: var(--puck-font-family);
  justify-content: center;
  padding: var(--puck-iconbutton-space, var(--puck-space-1));
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit), color var(--puck-duration-fast) var(--puck-ease-exit);
}
._IconButton--active_1pxxt_15 {
  color: var( --puck-iconbutton-color-icon-active, var(--puck-color-interactive) );
}
._IconButton_1pxxt_1:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: calc(var(--puck-border-width-focus) * -1);
}
@media (hover: hover) and (pointer: fine) {
  ._IconButton_1pxxt_1:hover:not(._IconButton--disabled_1pxxt_28) {
    background: var( --_puck-iconbutton-color-bg-hover, var( --puck-iconbutton-color-bg-hover, var(--puck-color-interactive-neutral-hover) ) );
    color: var( --puck-iconbutton-color-icon-hover, var(--puck-color-interactive) );
    cursor: pointer;
    transition: none;
  }
}
._IconButton_1pxxt_1:active {
  background: var( --puck-iconbutton-color-bg-active, var(--puck-color-interactive-soft) );
  transition: none;
}
._IconButton--disabled_1pxxt_28 {
  color: var( --puck-iconbutton-color-icon-disabled, var(--puck-color-text-subtle) );
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Loader/styles.module.css/#css-module-data */
@keyframes _loader-animation_1w5zn_1 {
  0% {
    transform: rotate(0deg) scale(1);
  }
  50% {
    transform: rotate(180deg) scale(0.8);
  }
  100% {
    transform: rotate(360deg) scale(1);
  }
}
._Loader_1w5zn_13 {
  background: transparent;
  border-radius: var(--puck-radius-round);
  border: var(--puck-border-width-focus) solid currentColor;
  border-bottom-color: transparent;
  display: inline-block;
  animation: _loader-animation_1w5zn_1 1s 0s infinite linear;
  animation-fill-mode: both;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/DragIcon/styles.module.css/#css-module-data */
._DragIcon_5e515_1 {
  color: var(--_puck-drag-icon-color, var(--puck-color-text-muted));
  cursor: grab;
  padding: var(--puck-space-1);
  border-radius: var(--puck-radius-m);
}
._DragIcon--disabled_5e515_10 {
  cursor: no-drop;
}
@media (hover: hover) and (pointer: fine) {
  ._DragIcon_5e515_1:not(._DragIcon--disabled_5e515_10):hover {
    color: var(--_puck-drag-icon-color-hover, var(--puck-color-focus-ring));
  }
}

/* components/Sortable/styles.css */
[data-dnd-placeholder]:not([data-puck-line-drag] *) * {
  opacity: 0 !important;
}
[data-dnd-placeholder]:not([data-puck-line-drag] *) {
  background: var( --_puck-field-array-color-placeholder, var(--puck-color-azure-06) ) !important;
  border: none !important;
  color: transparent !important;
  opacity: 0.3 !important;
  outline: none !important;
  transition: none !important;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/ExternalInput/styles.module.css/#css-module-data */
._ExternalInput-actions_143vl_1 {
  display: flex;
}
._ExternalInput-button_143vl_5 {
  display: flex;
  gap: var(--puck-space-2);
  align-items: center;
  justify-content: center;
  background-color: var(--puck-field-color-bg, var(--puck-color-surface));
  border: var(--puck-field-border-width, var(--puck-border-width-regular)) solid var(--puck-field-color-border, var(--puck-color-border));
  border-radius: var(--puck-field-radius, var(--puck-radius-m));
  color: var(--puck-field-color-text-active, var(--puck-color-interactive));
  padding: var(--puck-field-space-y, var(--puck-space-3)) var( --puck-field-space-x, calc( var(--puck-space-4) - var(--puck-field-border-width, var(--puck-border-width-regular)) ) );
  font-size: var(--puck-field-font-size, var(--puck-font-size-xxs));
  font-weight: var(--puck-font-weight-medium);
  white-space: nowrap;
  text-overflow: ellipsis;
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit);
  position: relative;
  overflow: hidden;
  flex-grow: 1;
  cursor: pointer;
}
._ExternalInput--dataSelected_143vl_34 ._ExternalInput-button_143vl_5 {
  color: var(--puck-field-color-text, var(--puck-color-text));
  display: block;
  border-top-right-radius: 0px;
  border-bottom-right-radius: 0px;
}
._ExternalInput--readOnly_143vl_41 ._ExternalInput-button_143vl_5 {
  background-color: var( --puck-field-color-bg-disabled, var(--puck-color-surface-muted) );
}
._ExternalInput-detachButton_143vl_48 {
  border: var(--puck-field-border-width, var(--puck-border-width-regular)) solid var(--puck-field-color-border, var(--puck-color-border));
  border-top-right-radius: var(--puck-field-radius, var(--puck-radius-m));
  border-bottom-right-radius: var(--puck-field-radius, var(--puck-radius-m));
  background-color: var( --puck-field-external-detach-color-bg, var(--puck-color-surface-subtle) );
  color: var( --puck-field-external-detach-color-text, var(--puck-color-text-muted) );
  display: flex;
  gap: var(--puck-space-2);
  align-items: center;
  justify-content: center;
  padding: var(--puck-space-2) var(--puck-space-3);
  position: relative;
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit), color var(--puck-duration-fast) var(--puck-ease-exit);
  margin-inline-start: -1px;
  cursor: pointer;
}
._ExternalInput-button_143vl_5:focus-visible,
._ExternalInput-detachButton_143vl_48:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
  z-index: 1;
}
@media (hover: hover) and (pointer: fine) {
  ._ExternalInput_143vl_1:not(._ExternalInput--readOnly_143vl_41) ._ExternalInput-button_143vl_5:hover,
  ._ExternalInput_143vl_1:not(._ExternalInput--readOnly_143vl_41) ._ExternalInput-detachButton_143vl_48:hover {
    background: var( --puck-field-color-bg-hover, var(--puck-color-interactive-soft-hover) );
    transition: none;
  }
  ._ExternalInput_143vl_1:not(._ExternalInput--readOnly_143vl_41) ._ExternalInput-detachButton_143vl_48:hover {
    color: var( --puck-field-color-text-hover, var(--puck-field-external-detach-color-text, var(--puck-color-text-muted)) );
  }
  ._ExternalInput--dataSelected_143vl_34:not(._ExternalInput--readOnly_143vl_41) ._ExternalInput-button_143vl_5:hover {
    color: var( --puck-field-color-text-hover, var(--puck-field-color-text, var(--puck-color-text)) );
  }
}
._ExternalInput_143vl_1:not(._ExternalInput--readOnly_143vl_41) ._ExternalInput-button_143vl_5:active,
._ExternalInput_143vl_1:not(._ExternalInput--readOnly_143vl_41) ._ExternalInput-detachButton_143vl_48:active {
  background: var( --puck-field-color-bg-hover, var(--puck-color-interactive-soft-hover) );
  transition: none;
}
._ExternalInputModal_143vl_118 {
  color: var(--puck-color-text);
  display: grid;
  grid-template-rows: min-content minmax(128px, 100%) min-content;
  grid-template-columns: 100%;
  position: relative;
  min-height: 50dvh;
  max-height: 90dvh;
}
._ExternalInputModal-grid_143vl_128 {
  display: flex;
  flex-direction: column;
}
@media (min-width: 458px) {
  ._ExternalInputModal-grid_143vl_128 {
    display: grid;
    grid-template-columns: 100%;
  }
  ._ExternalInputModal--filtersToggled_143vl_139 ._ExternalInputModal-grid_143vl_128 {
    grid-template-columns: 25% 75%;
  }
}
._ExternalInputModal-filters_143vl_144 {
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border);
}
._ExternalInputModal--filtersToggled_143vl_139 ._ExternalInputModal-filters_143vl_144 {
  display: none;
}
@media (min-width: 458px) {
  ._ExternalInputModal-filters_143vl_144 {
    border-inline-end: var(--puck-border-width-regular) solid var(--puck-color-border);
    display: none;
  }
  ._ExternalInputModal--filtersToggled_143vl_139 ._ExternalInputModal-filters_143vl_144 {
    display: block;
  }
}
._ExternalInputModal-masthead_143vl_164 {
  background-color: var(--puck-color-surface-subtle);
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border);
  display: flex;
  flex-wrap: wrap;
  gap: var(--puck-space-5);
  padding: var(--puck-space-5);
}
._ExternalInputModal-tableWrapper_143vl_173 {
  position: relative;
  overflow-x: auto;
  overflow-y: auto;
  flex-grow: 1;
}
._ExternalInputModal-table_143vl_173 {
  border-collapse: unset;
  border-spacing: 0px;
  color: var(--puck-color-text);
  position: relative;
  z-index: 0;
  min-width: 100%;
}
._ExternalInputModal-thead_143vl_189 {
  background-color: var(--puck-color-surface);
  position: sticky;
  top: 0;
  z-index: 1;
}
._ExternalInputModal-th_143vl_189 {
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border);
  color: var(--puck-color-text-secondary);
  font-weight: var(--puck-font-weight-medium);
  font-size: var(--puck-font-size-xxs);
  padding: var(--puck-space-4) var(--puck-space-5);
}
._ExternalInputModal-td_143vl_204 {
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border-muted);
  padding: var(--puck-space-4) var(--puck-space-5);
}
._ExternalInputModal-tr_143vl_210 ._ExternalInputModal-td_143vl_204:first-of-type {
  font-weight: var(--puck-font-weight-medium);
  width: 1%;
  white-space: nowrap;
}
@media (hover: hover) and (pointer: fine) {
  ._ExternalInputModal-tbody_143vl_217 ._ExternalInputModal-tr_143vl_210:hover {
    background: var(--puck-color-interactive-soft-hover);
    color: var(--puck-color-interactive);
    cursor: pointer;
    position: relative;
    margin-inline-start: -5px;
  }
  ._ExternalInputModal-tbody_143vl_217 ._ExternalInputModal-tr_143vl_210:hover ._ExternalInputModal-td_143vl_204:first-of-type {
    border-inline-start: var(--puck-border-width-strong) solid var(--puck-color-interactive);
    padding-inline-start: 20px;
  }
}
._ExternalInputModal-tbody_143vl_217 ._ExternalInputModal-tr_143vl_210:last-of-type ._ExternalInputModal-td_143vl_204 {
  border-bottom: none;
}
._ExternalInputModal-tableWrapper_143vl_173 {
  display: none;
}
._ExternalInputModal--hasData_143vl_244 ._ExternalInputModal-tableWrapper_143vl_173 {
  display: block;
}
._ExternalInputModal-loadingBanner_143vl_248 {
  display: none;
  background-color: color-mix(in srgb, var(--puck-color-surface) 90%, transparent);
  padding: 64px;
  align-items: center;
  justify-content: center;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
}
._ExternalInputModal--isLoading_143vl_265 ._ExternalInputModal-loadingBanner_143vl_248 {
  display: flex;
}
._ExternalInputModal-searchForm_143vl_269 {
  display: flex;
  flex-wrap: wrap;
  gap: var(--puck-space-3);
  flex-grow: 1;
}
@media (min-width: 458px) {
  ._ExternalInputModal-searchForm_143vl_269 {
    flex-wrap: nowrap;
  }
}
._ExternalInputModal-search_143vl_269 {
  display: flex;
  background: var(--puck-color-surface);
  border-width: var(--puck-border-width-regular);
  border-style: solid;
  border-color: var(--puck-color-border);
  border-radius: var(--puck-radius-m);
  flex-grow: 1;
  transition: border-color var(--puck-duration-fast) var(--puck-ease-exit);
}
._ExternalInputModal-search_143vl_269:focus-within {
  border-color: var(--puck-color-border-hover);
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  transition: none;
}
@media (hover: hover) and (pointer: fine) {
  ._ExternalInputModal-search_143vl_269:hover {
    border-color: var(--puck-color-border-hover);
    transition: none;
  }
}
._ExternalInputModal-searchIcon_143vl_306 {
  align-items: center;
  background: var(--puck-color-surface-subtle);
  border-bottom-left-radius: var(--puck-radius-m);
  border-top-left-radius: var(--puck-radius-m);
  border-inline-end: var(--puck-border-width-regular) solid var(--puck-color-border);
  color: var(--puck-color-text-subtle);
  display: flex;
  justify-content: center;
  padding: var(--puck-space-3) calc(var(--puck-space-4) - var(--puck-border-width-regular));
  transition: color var(--puck-duration-fast) var(--puck-ease-exit);
}
._ExternalInputModal-search_143vl_269:focus-within ._ExternalInputModal-searchIcon_143vl_306 {
  color: var(--puck-color-text-secondary);
  transition: none;
}
@media (hover: hover) and (pointer: fine) {
  ._ExternalInputModal-search_143vl_269:hover ._ExternalInputModal-searchIcon_143vl_306 {
    color: var(--puck-color-text-secondary);
    transition: none;
  }
}
._ExternalInputModal-searchIconText_143vl_333 {
  clip: rect(0 0 0 0);
  clip-path: inset(100%);
  height: 1px;
  overflow: hidden;
  position: absolute;
  white-space: nowrap;
  width: 1px;
}
._ExternalInputModal-searchInput_143vl_343 {
  border: none;
  border-radius: var(--puck-radius-m);
  background: var(--puck-color-surface);
  font-family: inherit;
  font-size: var(--puck-font-size-xxs);
  padding: var(--puck-space-3) calc(var(--puck-space-4) - var(--puck-border-width-regular));
  width: 100%;
}
._ExternalInputModal-searchInput_143vl_343:focus {
  outline: 0;
}
._ExternalInputModal-searchActions_143vl_358 {
  display: flex;
  gap: var(--puck-space-2);
  height: 44px;
  width: 100%;
}
@media (min-width: 458px) {
  ._ExternalInputModal-searchActions_143vl_358 {
    width: auto;
  }
}
._ExternalInputModal-searchActionIcon_143vl_371 {
  align-self: center;
}
._ExternalInputModal-footerContainer_143vl_375 {
  background-color: var(--puck-color-surface-subtle);
  border-top: var(--puck-border-width-regular) solid var(--puck-color-border);
  color: var(--puck-color-text-secondary);
  padding: var(--puck-space-4);
}
._ExternalInputModal-footer_143vl_375 {
  font-weight: var(--puck-font-weight-medium);
  font-size: var(--puck-font-size-xxs);
  text-align: right;
}
._ExternalInputModal-field_143vl_388 {
  color: var(--puck-color-text-secondary);
  margin: var(--puck-space-4);
  margin-bottom: var(--puck-space-3);
  display: block;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Modal/styles.module.css/#css-module-data */
._Modal_g5xob_1 {
  background: var(--puck-color-overlay-backdrop);
  display: none;
  justify-content: center;
  align-items: center;
  position: fixed;
  top: 0;
  left: 0;
  bottom: 0;
  right: 0;
  z-index: 1;
  padding: 32px;
}
._Modal--isOpen_g5xob_15 {
  display: flex;
}
._Modal-inner_g5xob_19 {
  width: 100%;
  max-width: 1024px;
  border-radius: var(--puck-radius-l);
  overflow: hidden;
  background: var(--puck-color-surface);
  display: flex;
  flex-direction: column;
  max-height: 90dvh;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Heading/styles.module.css/#css-module-data */
._Heading_97eh4_1 {
  display: block;
  color: var(--_puck-heading-color, var(--puck-color-text));
  font-weight: var(--puck-font-weight-bold);
  margin: 0;
}
._Heading_97eh4_1 b {
  font-weight: var(--puck-font-weight-bold);
}
._Heading--xxxxl_97eh4_12 {
  font-size: var(--puck-font-size-xxxxl);
  letter-spacing: var(--puck-letter-spacing-heading);
  font-weight: var(--puck-font-weight-heavy);
}
._Heading--xxxl_97eh4_18 {
  font-size: var(--puck-font-size-xxxl);
}
._Heading--xxl_97eh4_22 {
  font-size: var(--puck-font-size-xxl);
}
._Heading--xl_97eh4_26 {
  font-size: var(--puck-font-size-xl);
}
._Heading--l_97eh4_30 {
  font-size: var(--puck-font-size-l);
}
._Heading--m_97eh4_34 {
  font-size: var(--puck-font-size-m);
}
._Heading--s_97eh4_38 {
  font-size: var(--puck-font-size-s);
}
._Heading--xs_97eh4_42 {
  font-size: var(--puck-font-size-xs);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Button/Button.module.css/#css-module-data */
._Button_oe4qj_1 {
  --_puck-button-default-space-x: 20px;
  --_puck-button-default-font-size: var(--puck-font-size-xxs);
  --_puck-button-default-font-weight: var(--puck-font-weight-regular);
  --_puck-button-default-color-bg-disabled: var(--puck-color-bg-disabled);
  --_puck-button-default-color-text-disabled: var(--puck-color-text-disabled);
  appearance: none;
  background: none;
  border: var(--puck-border-width-regular) solid transparent;
  border-radius: var(--puck-button-radius, var(--puck-radius-m));
  color: var(--puck-color-text-inverse);
  display: inline-flex;
  align-items: center;
  gap: var(--puck-space-2);
  letter-spacing: var(--puck-letter-spacing-ui);
  font-family: var(--puck-font-family);
  box-sizing: border-box;
  line-height: 1;
  text-align: center;
  text-decoration: none;
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit), color var(--puck-duration-fast) var(--puck-ease-exit);
  cursor: pointer;
  white-space: nowrap;
  margin: 0;
}
._Button_oe4qj_1:hover,
._Button_oe4qj_1:active {
  transition: none;
}
._Button--medium_oe4qj_34 {
  min-height: 34px;
  padding-bottom: var( --puck-button-medium-space-y, calc(var(--puck-space-2) - var(--puck-border-width-regular)) );
  padding-inline-start: var( --puck-button-medium-space-x, calc(var(--_puck-button-default-space-x) - var(--puck-border-width-regular)) );
  padding-inline-end: var( --puck-button-medium-space-x, calc(var(--_puck-button-default-space-x) - var(--puck-border-width-regular)) );
  padding-top: var( --puck-button-medium-space-y, calc(var(--puck-space-2) - var(--puck-border-width-regular)) );
  font-weight: var( --puck-button-medium-font-weight, var(--_puck-button-default-font-weight) );
  font-size: var( --puck-button-medium-font-size, var(--_puck-button-default-font-size) );
}
._Button--large_oe4qj_62 {
  padding-bottom: var( --puck-button-large-space-y, calc(var(--puck-space-3) - var(--puck-border-width-regular)) );
  padding-inline-start: var( --puck-button-large-space-x, calc(var(--_puck-button-default-space-x) - var(--puck-border-width-regular)) );
  padding-inline-end: var( --puck-button-large-space-x, calc(var(--_puck-button-default-space-x) - var(--puck-border-width-regular)) );
  padding-top: var( --puck-button-large-space-y, calc(var(--puck-space-3) - var(--puck-border-width-regular)) );
  font-weight: var( --puck-button-large-font-weight, var(--_puck-button-default-font-weight) );
  font-size: var( --puck-button-large-font-size, var(--_puck-button-default-font-size) );
}
._Button-icon_oe4qj_89 {
  margin-top: 2px;
}
._Button--primary_oe4qj_93 {
  background: var( --puck-button-primary-color-bg, var(--puck-color-interactive) );
  border-color: var(--puck-button-primary-color-border, transparent);
  color: var(--puck-button-primary-color-text, var(--puck-color-text-inverse));
}
._Button_oe4qj_1:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
}
@media (hover: hover) and (pointer: fine) {
  ._Button--primary_oe4qj_93:hover {
    background-color: var( --puck-button-primary-color-bg-hover, var(--puck-color-interactive-hover) );
  }
}
._Button--primary_oe4qj_93:active {
  background-color: var( --puck-button-primary-color-bg-active, var(--puck-color-interactive-active) );
}
._Button--primary_oe4qj_93._Button--disabled_oe4qj_123,
._Button--primary_oe4qj_93._Button--disabled_oe4qj_123:hover {
  background-color: var( --puck-button-primary-color-bg-disabled, var(--_puck-button-default-color-bg-disabled) );
  color: var( --puck-button-primary-color-text-disabled, var(--_puck-button-default-color-text-disabled) );
}
._Button--secondary_oe4qj_135 {
  background: var(--puck-button-secondary-color-bg, transparent);
  border-color: var(--puck-button-secondary-color-border, currentColor);
  color: var(--puck-button-secondary-color-text, currentColor);
}
@media (hover: hover) and (pointer: fine) {
  ._Button--secondary_oe4qj_135:hover {
    background-color: var( --puck-button-secondary-color-bg-hover, var(--puck-color-interactive-soft) );
    color: var(--puck-button-secondary-color-text, var(--puck-color-text));
  }
}
._Button--secondary_oe4qj_135:active {
  background-color: var( --puck-button-secondary-color-bg-active, var(--puck-color-interactive-soft) );
  color: var(--puck-button-secondary-color-text, var(--puck-color-text));
}
._Button--secondary_oe4qj_135._Button--disabled_oe4qj_123,
._Button--secondary_oe4qj_135._Button--disabled_oe4qj_123:hover {
  background-color: var( --puck-button-secondary-color-bg-disabled, var(--_puck-button-default-color-bg-disabled) );
  color: var( --puck-button-secondary-color-text-disabled, var(--_puck-button-default-color-text-disabled) );
}
._Button--flush_oe4qj_171 {
  border-radius: var(--puck-radius-none);
}
._Button--disabled_oe4qj_123:hover {
  cursor: not-allowed;
}
._Button--fullWidth_oe4qj_179 {
  justify-content: center;
  width: 100%;
}
._Button-spinner_oe4qj_184 {
  padding-inline-start: var(--puck-space-2);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/RichTextMenu/styles.module.css/#css-module-data */
._RichTextMenu_1ve2j_1 {
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
}
._RichTextMenu--form_1ve2j_7 {
  border-top-left-radius: var(--puck-field-radius, var(--puck-radius-m));
  border-top-right-radius: var(--puck-field-radius, var(--puck-radius-m));
  padding: var(--puck-field-richtext-menu-space-y, 6px) var(--puck-field-richtext-menu-space-x, 6px);
  background-color: var( --puck-field-richtext-menu-color-bg, var(--puck-color-surface-subtle) );
  position: relative;
  scrollbar-width: none;
  overflow-x: auto;
}
._RichTextMenu-group_1ve2j_21 {
  display: flex;
  align-items: space-between;
  flex-direction: row;
  flex-wrap: nowrap;
  padding-inline: 6px;
  gap: 2px;
  position: relative;
}
._RichTextMenu-group_1ve2j_21:first-of-type {
  padding-left: 0;
}
._RichTextMenu-group_1ve2j_21:last-of-type {
  padding-right: 0;
}
._RichTextMenu--inline_1ve2j_39 ._RichTextMenu-group_1ve2j_21 {
  color: var(--puck-color-text-inverse);
  gap: 0px;
  flex-wrap: nowrap;
}
._RichTextMenu-group_1ve2j_21 + ._RichTextMenu-group_1ve2j_21 {
  border-left: var(--puck-border-width-regular) solid var( --puck-field-richtext-menu-color-separator, var(--puck-color-border-muted) );
}
._RichTextMenu--inline_1ve2j_39 ._RichTextMenu-group_1ve2j_21 + ._RichTextMenu-group_1ve2j_21 {
  border-left: var(--puck-border-width-hairline) solid var(--puck-color-border-inverse);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/RichTextMenu/components/Control/styles.module.css/#css-module-data */
._Control_id4pm_1 .lucide {
  height: var(--puck-icon-size-m);
  width: var(--puck-icon-size-m);
}
._Control--inline_id4pm_6 .lucide {
  height: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
  width: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Select/styles.module.css/#css-module-data */
._Select_1n4iv_1 {
  position: relative;
  z-index: 1;
}
._Select-buttonInner_1n4iv_6 {
  align-items: center;
  display: flex;
}
._Select-buttonIcon_1n4iv_11 {
  align-items: center;
  display: flex;
  justify-content: center;
}
._Select--standalone_1n4iv_17 ._Select-buttonIcon_1n4iv_11 .lucide {
  height: var(--puck-icon-size-m);
  width: var(--puck-icon-size-m);
}
._Select--actionBar_1n4iv_22 ._Select-buttonIcon_1n4iv_11 .lucide {
  height: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
  width: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
}
._Select-items_1n4iv_27 {
  background: var(--puck-color-surface);
  border: var(--puck-border-width-regular) solid var(--puck-color-border);
  border-radius: var(--puck-radius-l);
  margin: 10px 8px;
  margin-left: 0;
  padding: var(--puck-space-1);
  z-index: 2;
  list-style: none;
}
._SelectItem_1n4iv_38 {
  background: transparent;
  border-radius: var(--puck-radius-m);
  border: none;
  color: var(--puck-color-text-secondary);
  cursor: pointer;
  display: flex;
  gap: var(--puck-space-2);
  align-items: center;
  font-size: var(--puck-font-size-xxs);
  margin: 0;
  padding: var(--puck-space-2) var(--puck-space-3);
  width: 100%;
}
._SelectItem--isSelected_1n4iv_53 {
  background: var(--puck-color-interactive-soft);
  color: var(--puck-color-interactive);
  font-weight: var(--puck-font-weight-medium);
}
._SelectItem--isSelected_1n4iv_53 ._SelectItem-icon_1n4iv_59 {
  color: var(--puck-color-interactive);
}
._SelectItem_1n4iv_38:hover {
  background: var(--puck-color-interactive-soft);
  color: var(--puck-color-interactive);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/RichTextEditor/styles.module.css/#css-module-data */
._RichTextEditor_5wzos_1 .ProseMirror {
  white-space: pre-wrap;
  word-wrap: break-word;
  cursor: text;
  outline: none;
  position: relative;
}
._RichTextEditor_5wzos_1 .rich-text * {
  white-space: pre-wrap;
  user-select: auto;
  -webkit-user-select: auto;
}
._RichTextEditor_5wzos_1 .rich-text blockquote {
  margin: 1em 0;
  padding: 0 1em;
  border-left: var(--puck-border-width-strong) solid var(--puck-color-border);
}
._RichTextEditor_5wzos_1 .rich-text code {
  background-color: var(--puck-color-surface-muted);
  padding: var(--puck-space-1) var(--puck-space-2);
  border-radius: var(--puck-radius-m);
}
._RichTextEditor_5wzos_1 .rich-text p:empty::before {
  content: "\\a0";
}
._RichTextEditor_5wzos_1 .rich-text pre code {
  display: block;
  padding: var(--puck-space-2) var(--puck-space-3);
}
._RichTextEditor_5wzos_1 .rich-text > *:first-child,
._RichTextEditor_5wzos_1 .ProseMirror > *:first-child,
._RichTextEditor_5wzos_1 .rich-text * p:first-of-type {
  margin-top: 0;
}
._RichTextEditor_5wzos_1 .rich-text > *:last-child,
._RichTextEditor_5wzos_1 .ProseMirror > *:last-child,
._RichTextEditor_5wzos_1 .rich-text * p:last-of-type {
  margin-bottom: 0;
}
._RichTextEditor--editor_5wzos_50 {
  color: var(--puck-field-color-text, var(--puck-color-text));
  background: var(--puck-field-color-bg, var(--puck-color-surface));
  border-width: var( --puck-field-border-width, var(--puck-border-width-regular) );
  border-style: solid;
  border-color: var(--puck-field-color-border, var(--puck-color-border));
  border-radius: var(--puck-field-radius, var(--puck-radius-m));
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  font-family: inherit;
  font-size: var(--puck-field-font-size, var(--puck-font-size-xxs));
  resize: vertical;
  text-align: initial;
  transition: border-color var(--puck-duration-fast) var(--puck-ease-exit);
  width: 100%;
  max-width: 100%;
  min-height: 128px;
}
._RichTextEditor--editor_5wzos_50 .rich-text {
  flex-grow: 1;
}
._RichTextEditor--editor_5wzos_50 .rich-text:not(:has(.ProseMirror)),
._RichTextEditor--editor_5wzos_50 .rich-text .ProseMirror {
  height: 100%;
  padding: var(--puck-field-space-y, var(--puck-space-3)) var( --puck-field-space-x, calc( var(--puck-space-4) - var(--puck-field-border-width, var(--puck-border-width-regular)) ) );
}
._RichTextEditor--editor_5wzos_50 .rich-text ul,
._RichTextEditor--editor_5wzos_50 .rich-text ol {
  padding-left: var(--puck-space-5);
}
._RichTextEditor--editor_5wzos_50 .rich-text li {
  line-height: 1.5;
}
._RichTextEditor--editor_5wzos_50 .rich-text p {
  margin-block: var(--puck-space-3);
}
._RichTextEditor--editor_5wzos_50 .rich-text ul {
  list-style: disc;
}
._RichTextEditor--editor_5wzos_50 .rich-text ol {
  list-style: decimal;
}
._RichTextEditor--editor_5wzos_50:focus-within {
  border-color: var( --puck-field-color-border-hover, var(--puck-color-border-hover) );
  outline: var(--puck-border-width-focus) solid var(--puck-field-color-border-focus, var(--puck-color-focus-ring));
  transition: none;
}
@media (hover: hover) and (pointer: fine) {
  ._RichTextEditor--editor_5wzos_50:hover:not(._RichTextEditor--disabled_5wzos_123) {
    border-color: var( --puck-field-color-border-hover, var(--puck-color-border-hover) );
    transition: none;
  }
}
._RichTextEditor--editor_5wzos_50._RichTextEditor--disabled_5wzos_123 {
  background: var( --puck-field-color-bg-disabled, var(--puck-color-surface-muted) );
  border-color: var( --puck-field-color-border-disabled, var(--puck-color-border) );
}
._RichTextEditor--editor_5wzos_50._RichTextEditor--disabled_5wzos_123 .rich-text:not(:has(.ProseMirror)),
._RichTextEditor--editor_5wzos_50._RichTextEditor--disabled_5wzos_123 .rich-text .ProseMirror {
  color: var( --puck-field-color-text-disabled, var(--puck-color-text-secondary) );
}
._RichTextEditor--editor_5wzos_50._RichTextEditor--disabled_5wzos_123 .ProseMirror[contenteditable=false] {
  cursor: default;
}
._RichTextEditor_5wzos_1:not(:focus-within):not(._RichTextEditor--isActive_5wzos_159) .ProseMirror ::selection {
  background-color: transparent;
}
._RichTextEditor-menu_5wzos_165 {
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border-muted);
  position: sticky;
  top: 0;
  z-index: 1;
}
._RichTextEditor--disabled_5wzos_123 ._RichTextEditor-menu_5wzos_165 {
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/AutoField/fields/ObjectField/styles.module.css/#css-module-data */
._ObjectField_c5reb_1 {
  display: flex;
  flex-direction: column;
  background-color: var(--puck-field-color-surface, var(--puck-color-surface));
  border: var(--puck-field-border-width, var(--puck-border-width-regular)) solid var(--puck-field-color-border, var(--puck-color-border));
  border-radius: var(--puck-field-radius, var(--puck-radius-m));
}
._ObjectField-fieldset_c5reb_10 {
  border: none;
  margin: 0;
  min-width: 0;
  padding: var(--puck-field-space-surface-y, var(--puck-space-4)) var( --puck-field-space-surface-x, calc( var(--puck-space-4) - var(--puck-field-border-width, var(--puck-border-width-regular)) ) );
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Drawer/styles.module.css/#css-module-data */
._Drawer_1n90m_1 {
  display: flex;
  flex-direction: column;
  font-family: var(--puck-font-family);
  gap: var(--puck-space-3);
}
._Drawer-draggable_1n90m_8 {
  position: relative;
}
._Drawer-draggableBg_1n90m_12 {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  pointer-events: none;
  z-index: -1;
}
._DrawerItem-draggable_1n90m_22 {
  background: var(--puck-drawer-item-color-bg, var(--puck-color-surface));
  color: var(--puck-drawer-item-color-text, var(--puck-color-text));
  cursor: grab;
  padding: var(--puck-drawer-item-space, var(--puck-space-3));
  display: flex;
  border: var(--puck-drawer-item-border-width, var(--puck-border-width-regular)) var(--puck-drawer-item-color-border, var(--puck-color-border)) solid;
  border-radius: var(--puck-drawer-item-radius, var(--puck-radius-m));
  font-size: var(--puck-drawer-item-font-size, var(--puck-font-size-xxs));
  justify-content: space-between;
  align-items: center;
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit), color var(--puck-duration-fast) var(--puck-ease-exit);
}
._DrawerItem--disabled_1n90m_38 ._DrawerItem-draggable_1n90m_22 {
  background: var(--puck-color-surface-muted);
  color: var(--puck-color-text-muted);
  cursor: not-allowed;
}
._DrawerItem_1n90m_22:focus-visible {
  outline: 0;
}
._Drawer_1n90m_1:not(._Drawer--isDraggingFrom_1n90m_48) ._DrawerItem_1n90m_22:focus-visible ._DrawerItem-draggable_1n90m_22 {
  border-radius: var(--puck-radius-m);
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
}
@media (hover: hover) and (pointer: fine) {
  ._Drawer_1n90m_1:not(._Drawer--isDraggingFrom_1n90m_48) ._DrawerItem_1n90m_22:not(._DrawerItem--disabled_1n90m_38) ._DrawerItem-draggable_1n90m_22:hover {
    background-color: var( --puck-drawer-item-color-bg-hover, var(--puck-color-interactive-soft-hover) );
    color: var( --puck-drawer-item-color-text-hover, var(--puck-color-interactive) );
    transition: none;
  }
}
._DrawerItem-name_1n90m_72 {
  overflow-x: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/DraggableComponent/styles.module.css/#css-module-data */
._DraggableComponent_1627v_1 {
  position: absolute;
  pointer-events: none;
}
._DraggableComponent-overlayWrapper_1627v_6 {
  height: 100%;
  width: 100%;
  top: 0;
  position: absolute;
  pointer-events: none;
  box-sizing: border-box;
  z-index: 1;
}
._DraggableComponent-overlay_1627v_6 {
  cursor: pointer;
  height: 100%;
  outline: var( --puck-slot-component-border-width, var(--puck-border-width-focus) ) var( --puck-slot-component-color-overlay-border, var(--puck-color-selection-border) ) solid;
  outline-offset: calc(var(--puck-slot-component-border-width, var(--puck-border-width-focus)) * -1);
  width: 100%;
}
._DraggableComponent_1627v_1:focus-visible > ._DraggableComponent-overlayWrapper_1627v_6 {
  outline: var(--puck-border-width-regular) solid var(--puck-color-focus-ring);
}
._DraggableComponent-loadingOverlay_1627v_38 {
  background: var(--puck-color-surface);
  color: var(--puck-color-text);
  border-radius: var(--puck-radius-m);
  display: flex;
  padding: var(--puck-space-2);
  top: var(--puck-space-2);
  right: var(--puck-space-2);
  position: absolute;
  z-index: 1;
  pointer-events: all;
  box-sizing: border-box;
  opacity: 0.8;
  z-index: 1;
}
._DraggableComponent--hover_1627v_54 > ._DraggableComponent-overlayWrapper_1627v_6 > ._DraggableComponent-overlay_1627v_6 {
  background: var( --puck-slot-component-color-overlay, var(--puck-color-selection-bg) );
  outline: var( --puck-slot-component-border-width, var(--puck-border-width-focus) ) var( --puck-slot-component-color-overlay-border, var(--puck-color-selection-border) ) solid;
}
._DraggableComponent--isSelected_1627v_72 > ._DraggableComponent-overlayWrapper_1627v_6 > ._DraggableComponent-overlay_1627v_6 {
  outline-color: var( --puck-slot-component-color-border-selected, var(--puck-color-selection-border) );
}
._DraggableComponent_1627v_1:has(._DraggableComponent--hover_1627v_54 > ._DraggableComponent-overlayWrapper_1627v_6) > ._DraggableComponent-overlayWrapper_1627v_6 {
  display: none;
}
._DraggableComponent-actionsOverlay_1627v_89 {
  position: sticky;
  opacity: 0;
  pointer-events: none;
  z-index: 2;
}
._DraggableComponent--isSelected_1627v_72 ._DraggableComponent-actionsOverlay_1627v_89 {
  opacity: 1;
  pointer-events: auto;
}
._DraggableComponent-actions_1627v_89 {
  position: absolute;
  width: auto;
  cursor: grab;
  display: flex;
  box-sizing: border-box;
  transform-origin: right top;
  min-height: 36px;
}
._DraggableComponent-actionsAction_1627v_111 {
  height: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
  width: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
}

/* components/DraggableComponent/styles.css */
[data-puck-component] * {
  pointer-events: none;
  user-select: none;
  -webkit-user-select: none;
}
[data-puck-component] {
  cursor: grab;
  pointer-events: auto !important;
  user-select: none;
  -webkit-user-select: none;
}
[data-puck-dropzone] {
  pointer-events: auto !important;
}
[data-puck-disabled] {
  cursor: pointer;
}
[data-dnd-placeholder]:not([data-puck-line-drag] *) {
  background: var( --puck-slot-component-color-placeholder, var(--puck-color-azure-06) ) !important;
  border: none !important;
  color: transparent !important;
  opacity: 0.3 !important;
  outline: none !important;
  transition: none !important;
}
[data-dnd-placeholder]:not([data-puck-line-drag] *) *,
[data-dnd-placeholder]:not([data-puck-line-drag] *)::after,
[data-dnd-placeholder]:not([data-puck-line-drag] *)::before {
  opacity: 0 !important;
}
[data-puck-line-drag] [data-dnd-placeholder] {
  opacity: 0.4 !important;
  outline: none !important;
  transition: none !important;
}
[data-puck-line-drag] [data-dnd-dragging][data-puck-component] {
  opacity: 0.9 !important;
}
[data-dnd-dragging][data-puck-component] {
  pointer-events: none !important;
  outline: var( --puck-slot-component-border-width, var(--puck-border-width-focus) ) var(--puck-slot-component-color-border-dragging, var(--puck-color-azure-09)) solid !important;
  outline-offset: calc(var(--puck-slot-component-border-width, var(--puck-border-width-focus)) * -1) !important;
}
[data-dnd-dragging][data-puck-component] > :first-child {
  margin-top: 0 !important;
}
[data-dnd-dragging][data-puck-component] > :last-child {
  margin-bottom: 0 !important;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/DropZone/styles.module.css/#css-module-data */
._DropZone_wc2ks_1 {
  position: relative;
  height: 100%;
  min-height: var(--puck-slot-min-empty-height);
  outline-offset: calc(var(--puck-slot-border-width, var(--puck-border-width-focus)) * -1);
  width: 100%;
}
._DropZone--hasChildren_wc2ks_11 {
  min-height: 0;
}
._DropZone_wc2ks_1:empty {
  min-height: var(--puck-slot-min-empty-height);
}
[data-puck-entry]:not([data-puck-dragging]) ._DropZone_wc2ks_1 {
  transition: min-height var(--puck-duration-medium) var(--puck-ease-exit);
}
._DropZone--isAreaSelected_wc2ks_24,
._DropZone--hoveringOverArea_wc2ks_25:not(._DropZone--isRootZone_wc2ks_25) {
  background: var(--puck-slot-color-bg, var(--puck-color-selection-bg));
  outline: var(--puck-slot-border-width, var(--puck-border-width-focus)) var(--puck-slot-border-style, dashed) var(--puck-slot-color-border, var(--puck-color-selection-border));
}
._DropZone_wc2ks_1:empty {
  background: var(--puck-slot-color-bg, var(--puck-color-selection-bg));
  outline: var(--puck-slot-border-width, var(--puck-border-width-focus)) var(--puck-slot-border-style, dashed) var(--puck-slot-color-border, var(--puck-color-selection-border));
}
._DropZone-item_wc2ks_39 {
  position: relative;
}
._DropZone-linePlaceholder_wc2ks_43 {
  background: var( --puck-slot-component-color-placeholder, var(--puck-color-line-placeholder) );
  border-radius: calc(var(--puck-line-placeholder-width, 2px) / 2);
  pointer-events: none;
  position: absolute;
  z-index: 1;
}
._DropZone-hitbox_wc2ks_55 {
  position: absolute;
  bottom: calc(var(--puck-space-3) * -1);
  height: var(--puck-space-5);
  width: 100%;
  z-index: 1;
}
[data-puck-dragging] ._DropZone--isEnabled_wc2ks_63 {
  outline: var(--puck-slot-border-width, var(--puck-border-width-focus)) var(--puck-slot-border-style, dashed) var(--puck-slot-color-border, var(--puck-color-selection-border));
}
._DropZone_wc2ks_1 > *:not([data-puck-component]):not([data-puck-line-placeholder]) {
  opacity: 0;
}
body:has(._DropZone--isAnimating_wc2ks_74:empty) [data-puck-overlay] {
  opacity: 0 !important;
}

/* lib/overlay-portal/styles.css */
[data-puck-overlay-portal],
[data-puck-overlay-portal] * {
  pointer-events: auto !important;
}
[data-puck-entry][data-puck-dragging] [data-puck-overlay-portal],
[data-puck-entry][data-puck-dragging] [data-puck-overlay-portal] * {
  pointer-events: none !important;
}
[data-puck-entry][data-puck-preview-mode=edit] [data-puck-overlay-portal]:hover {
  outline: 2px var(--puck-color-azure-09, #cfdff0) dashed;
  outline-offset: 2px;
}
[data-puck-entry][data-puck-preview-mode=edit] [data-puck-overlay-portal]:focus-within {
  outline: 2px var(--puck-color-azure-07, #88b0da) dashed;
  outline-offset: 2px;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/InlineTextField/styles.module.css/#css-module-data */
._InlineTextField_104qp_1 {
  cursor: text;
  display: inline-block;
  white-space: pre-wrap;
  text-decoration: inherit;
}
[data-dnd-dragging] ._InlineTextField_104qp_1 {
  cursor: none;
  caret-color: transparent;
}
[data-dnd-dragging] ._InlineTextField_104qp_1::selection {
  display: none;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/Fields/styles.module.css/#css-module-data */
._PuckFields_wnj25_1 {
  position: relative;
  font-family: var(--puck-font-family);
}
._PuckFields--isLoading_wnj25_6 {
  min-height: 48px;
}
._PuckFields-loadingOverlay_wnj25_10 {
  background: var(--puck-color-surface);
  display: flex;
  justify-content: flex-end;
  align-items: flex-start;
  height: 100%;
  width: 100%;
  top: 0px;
  position: absolute;
  z-index: 1;
  pointer-events: all;
  box-sizing: border-box;
  opacity: 0.8;
}
._PuckFields-loadingOverlayInner_wnj25_25 {
  display: flex;
  padding: var(--puck-space-4);
  position: sticky;
  top: 0;
}
._PuckFields-field_wnj25_32 * {
  box-sizing: border-box;
}
._PuckFields--wrapFields_wnj25_36 ._PuckFields-field_wnj25_32 {
  color: var(--puck-color-text-secondary);
  padding: var(--puck-space-4);
  padding-bottom: var(--puck-space-3);
  display: block;
}
._PuckFields--wrapFields_wnj25_36 ._PuckFields-field_wnj25_32 + ._PuckFields-field_wnj25_32 {
  border-top: var(--puck-border-width-regular) solid var(--puck-color-border);
  margin-top: var(--puck-space-2);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/ComponentList/styles.module.css/#css-module-data */
._ComponentList_htktj_1 {
  max-width: 100%;
}
._ComponentList--isExpanded_htktj_5 + ._ComponentList_htktj_1 {
  margin-top: var(--puck-space-3);
}
._ComponentList-content_htktj_9 {
  display: none;
}
._ComponentList--isExpanded_htktj_5 > ._ComponentList-content_htktj_9 {
  display: block;
}
._ComponentList-title_htktj_17 {
  background-color: transparent;
  border: 0;
  color: var(--puck-drawer-category-color-text, var(--puck-color-text-muted));
  cursor: pointer;
  display: flex;
  font: inherit;
  font-size: var(--puck-drawer-category-font-size, var(--puck-font-size-xxxs));
  list-style: none;
  margin-bottom: 6px;
  padding: var(--puck-drawer-category-space, var(--puck-space-2));
  text-transform: uppercase;
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit), color var(--puck-duration-fast) var(--puck-ease-exit);
  gap: var(--puck-space-1);
  border-radius: var(--puck-radius-m);
  width: 100%;
}
._ComponentList-title_htktj_17:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
}
@media (hover: hover) and (pointer: fine) {
  ._ComponentList-title_htktj_17:hover {
    background-color: var( --puck-drawer-category-color-bg-hover, var(--puck-color-interactive-soft) );
    color: var( --puck-drawer-category-color-text-hover, var(--puck-color-interactive) );
    transition: none;
  }
}
._ComponentList-title_htktj_17:active {
  background-color: var( --puck-drawer-category-color-bg-active, var(--puck-color-interactive-subtle) );
  transition: none;
}
._ComponentList-titleIcon_htktj_63 {
  margin-inline-start: auto;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/Preview/styles.module.css/#css-module-data */
._PuckPreview_zbic3_1 {
  position: relative;
  height: 100%;
}
._PuckPreview-frame_zbic3_6 {
  border: none;
  height: 100%;
  width: 100%;
}
._PuckPreview-frame_zbic3_6[data-puck-outline-dragging] {
  pointer-events: none;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/LayerTree/components/drop-line/styles.module.css/#css-module-data */
._DropLine_eyz3q_2 {
  background: var(--_puck-outline-color-drop-indicator);
  border-radius: calc(var(--_puck-outline-drop-indicator-size) / 2);
  height: var(--_puck-outline-drop-indicator-size);
  inset-inline: 0;
  pointer-events: none;
  position: absolute;
  z-index: 1;
}
._DropLine--top_eyz3q_12 {
  top: 0;
}
._DropLine--bottom_eyz3q_16 {
  bottom: 0;
}
._DropLine--top_eyz3q_12._DropLine--outset_eyz3q_20 {
  top: calc(-1 * var(--_puck-outline-drop-indicator-size));
}
._DropLine--bottom_eyz3q_16._DropLine--outset_eyz3q_20 {
  bottom: calc(-1 * var(--_puck-outline-drop-indicator-size));
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/LayerTree/components/empty-zone-placeholder/styles.module.css/#css-module-data */
._LayerTree-helper_1m7e4_2 {
  color: var(--puck-outline-color-text-helper, var(--puck-color-text-subtle));
  padding-top: var(--puck-space-1);
  padding-bottom: var(--puck-space-1);
  padding-inline-start: var(--_puck-outline-label-indent);
  border: var(--_puck-outline-border-width) solid transparent;
}
._LayerTree-helperRoot_1m7e4_11 {
  padding-inline-start: var(--puck-space-3);
}
._LayerTree-helper_1m7e4_2[data-puck-drop-target] {
  position: relative;
  overflow: visible;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/LayerTree/components/layer/styles.module.css/#css-module-data */
._Layer_onfgu_1 {
  position: relative;
  border: var(--_puck-outline-border-width) solid transparent;
  border-radius: var(--_puck-outline-radius);
}
._Layer-inner_onfgu_8 {
  align-items: center;
  border: var(--_puck-outline-border-width) solid transparent;
  border-radius: var(--_puck-outline-radius);
  cursor: pointer;
  display: flex;
  position: relative;
  transition: color var(--puck-duration-fast) var(--puck-ease-exit);
}
._Layer--isSortable_onfgu_18 > ._Layer-inner_onfgu_8 {
  cursor: grab;
}
._Layer-content_onfgu_22 {
  display: flex;
  gap: var(--puck-space-4);
  flex: 1 1 auto;
  min-width: 0;
}
._Layer-clickable_onfgu_29 {
  align-items: center;
  background: none;
  border: 0;
  border-radius: var(--_puck-outline-radius);
  color: inherit;
  cursor: inherit;
  display: flex;
  flex: 1 1 auto;
  font: inherit;
  min-width: 0;
  padding: 0;
}
[data-puck-dnd-disabled] ._Layer-inner_onfgu_8,
[data-puck-dnd-disabled] ._Layer-clickable_onfgu_29 {
  cursor: pointer;
}
._Layer-clickable_onfgu_29:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
  position: relative;
  z-index: 1;
}
._Layer-caret_onfgu_57 {
  visibility: hidden;
  display: flex;
  flex-shrink: 0;
}
._Layer-caret_onfgu_57 svg {
  height: var(--_puck-outline-caret-size);
  width: var(--_puck-outline-caret-size);
}
._Layer--containsZone_onfgu_68 > ._Layer-inner_onfgu_8 > ._Layer-content_onfgu_22 {
  font-weight: var(--puck-font-weight-bold);
}
._Layer--containsZone_onfgu_68 > ._Layer-inner_onfgu_8 > ._Layer-caret_onfgu_57 {
  visibility: visible;
}
._Layer-title_onfgu_76 {
  display: flex;
  gap: var(--puck-space-2);
  align-items: center;
  overflow-x: hidden;
  margin: var(--puck-space-1);
  cursor: pointer;
}
._Layer-name_onfgu_85 {
  overflow-x: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
._Layer-icon_onfgu_91 {
  color: var(--puck-outline-color-icon, var(--puck-color-text-subtle));
  margin-top: var(--puck-space-1);
}
._Layer-icon_onfgu_91 svg {
  height: var(--_puck-outline-icon-size);
  width: var(--_puck-outline-icon-size);
}
._Layer-zones_onfgu_101 {
  display: none;
  margin-inline-start: var(--puck-outline-space-indent, var(--puck-space-4));
}
._Layer--isExpanded_onfgu_106 > ._Layer-zones_onfgu_101 {
  display: block;
}
._Layer--isExpanded_onfgu_106 > ._Layer-inner_onfgu_8 > ._Layer-caret_onfgu_57 svg {
  transform: rotate(90deg);
}
@media (hover: hover) and (pointer: fine) {
  ._Layer_onfgu_1:not(._Layer--isSelected_onfgu_115) > ._Layer-inner_onfgu_8:hover {
    --_puck-outline-actions-color-bg: var(--_puck-outline-color-bg-hover);
    border-color: var(--_puck-outline-color-border-hover);
    background: var(--_puck-outline-color-bg-hover);
    transition: none;
  }
}
._Layer--isSelected_onfgu_115 > ._Layer-inner_onfgu_8 {
  border-color: var( --puck-outline-color-border-selected, var(--puck-color-selection-border) );
}
._Layer--isSelected_onfgu_115 > ._Layer-inner_onfgu_8 {
  --_puck-outline-actions-color-bg: var(--_puck-outline-color-bg-selected);
  background: var(--_puck-outline-color-bg-selected);
}
._Layer--isExpandCandidate_onfgu_138 > ._Layer-inner_onfgu_8 {
  border-color: var(--_puck-outline-color-border-hover);
  background: var(--_puck-outline-color-bg-hover);
}
._Layer--isDragSource_onfgu_143 > ._Layer-inner_onfgu_8 {
  color: var(--puck-color-text-muted);
  background: transparent;
}
._Layer--isDragSource_onfgu_143 > ._Layer-zones_onfgu_101 {
  opacity: 0.5;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/LayerTree/components/layer-actions/styles.module.css/#css-module-data */
._LayerActions_d90t9_2 {
  position: sticky;
  inset-inline-end: calc(var(--puck-space-1) * -1);
  padding-inline: var(--puck-space-1);
  display: flex;
  visibility: hidden;
  flex-shrink: 0;
  color: var(--_puck-outline-color-text);
  background: var(--_puck-outline-actions-color-bg);
  border-top-right-radius: var(--_puck-outline-radius);
  border-bottom-right-radius: var(--_puck-outline-radius);
}
._LayerActions--visible_d90t9_18 {
  visibility: visible;
}
._LayerActions_d90t9_2 svg {
  height: var(--_puck-outline-caret-size);
  width: var(--_puck-outline-caret-size);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/LayerTree/components/layer-tree-items/styles.module.css/#css-module-data */
._LayerTree_o5tyt_1 {
  color: var(--_puck-outline-color-text);
  font-family: var(--puck-outline-font-family, var(--puck-font-family));
  font-size: var(--puck-outline-font-size, var(--puck-font-size-xxxs));
  margin: 0;
  position: relative;
  list-style: none;
  padding: 0;
}
._LayerTree--nested_o5tyt_12 {
  margin-inline-start: var(--puck-outline-space-indent, var(--puck-space-3));
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/LayerTree/components/layer-tree-zone/styles.module.css/#css-module-data */
._LayerTree-zoneTitle_fvhlh_2 {
  color: var(--_puck-outline-zone-color-text);
  font-size: var( --puck-outline-zone-font-size, calc(var(--puck-font-size-xxxs) * 0.9) );
  display: flex;
  gap: var(--puck-space-2);
  align-items: center;
  overflow-x: hidden;
  padding-top: var(--puck-space-1);
  padding-bottom: var(--puck-space-1);
  padding-inline-start: var(--_puck-outline-label-indent);
  border: var(--_puck-outline-border-width) solid transparent;
}
._LayerTree-zoneIcon_fvhlh_19 {
  margin-top: var(--puck-space-1);
}
._LayerTree-zoneIcon_fvhlh_19 svg {
  height: var(--_puck-outline-icon-size);
  width: var(--_puck-outline-icon-size);
}
._LayerTree-zoneTitle_fvhlh_2[data-puck-drop-target] {
  color: var(--_puck-outline-color-text-hover);
  position: relative;
  overflow: visible;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/LayerTree/styles.module.css/#css-module-data */
._LayerTreeRoot_1qowl_1 {
  min-width: max-content;
  --_puck-iconbutton-color-bg-hover: transparent;
  --_puck-outline-color-text: var( --puck-outline-color-text, var(--puck-color-text-primary) );
  --_puck-outline-border-width: var( --puck-outline-border-width, var(--puck-border-width-regular) );
  --_puck-outline-radius: var(--puck-outline-radius, var(--puck-radius-m));
  --_puck-outline-caret-size: var( --puck-outline-action-size, var(--puck-icon-size-s) );
  --_puck-outline-icon-size: var( --puck-outline-icon-size, var(--puck-icon-size-xs) );
  --_puck-outline-color-bg-selected: var( --puck-outline-color-bg-selected, var(--puck-color-interactive-subtle) );
  --_puck-outline-color-bg-hover: var( --puck-outline-color-bg-hover, var(--puck-color-interactive-soft) );
  --_puck-outline-color-border-hover: var( --puck-outline-color-border-hover, var(--puck-color-interactive-subtle) );
  --_puck-outline-color-text-hover: var( --puck-outline-color-text-hover, var(--puck-color-interactive) );
  --_puck-outline-color-drop-indicator: var( --puck-outline-color-drop-indicator, var(--puck-color-line-placeholder) );
  --_puck-outline-drop-indicator-size: var(--puck-line-placeholder-width);
  --_puck-outline-zone-color-text: var( --puck-outline-zone-color-text, var(--puck-color-text-muted) );
  --_puck-outline-actions-color-bg: transparent;
  --_puck-outline-caret-slot: calc( var(--_puck-outline-caret-size) + var(--puck-iconbutton-space, var(--puck-space-1)) * 2 );
  --_puck-outline-label-indent: calc( var(--_puck-outline-caret-slot) + var(--puck-space-2) + var(--_puck-outline-border-width) );
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/Outline/components/collapse-all/styles.module.css/#css-module-data */
._CollapseAll_1r4cy_1 {
  visibility: hidden;
}
._CollapseAll-icon_1r4cy_5 {
  height: var(--puck-icon-size-m);
  width: var(--puck-icon-size-m);
}
._CollapseAll--visible_1r4cy_10 {
  visibility: visible;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/Outline/components/outline-header/styles.module.css/#css-module-data */
._OutlineHeader_ntv8r_1 {
  display: flex;
  align-items: center;
  width: 100%;
  gap: var(--puck-space-2);
  padding-block: var(--puck-space-3);
  padding-inline: var(--puck-space-4);
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border);
  box-sizing: border-box;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/Outline/styles.module.css/#css-module-data */
._OutlineWrapper_b9ln0_1 {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  min-height: 0;
  min-width: 0;
}
._OutlineWrapper-collapseAll_b9ln0_9 {
  display: flex;
  align-items: center;
  margin-inline-start: auto;
}
._OutlineWrapper-layers_b9ln0_15 {
  flex-grow: 1;
  min-height: 0;
  overflow: auto;
  padding: var(--puck-space-1);
  box-sizing: border-box;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/Layout/styles.module.css/#css-module-data */
._Puck_tzaxg_19 {
  font-family: var(--puck-font-family);
  overflow-x: hidden;
  visibility: visible !important;
}
@media (min-width: 766px) {
  ._Puck_tzaxg_19 {
    overflow-x: auto;
  }
}
._Puck-portal_tzaxg_31 {
  position: relative;
  z-index: 2;
}
._PuckLayout_tzaxg_36 {
  height: 100dvh;
}
._PuckLayout-inner_tzaxg_40 {
  --puck-frame-width: auto;
  --puck-pluginbar-width: min-content;
  --puck-sidebar-width: 0px;
  --puck-sidebar-left-width: var( --puck-user-sidebar-left-width, var(--puck-sidebar-width) );
  --puck-sidebar-right-width: var( --puck-user-sidebar-right-width, var(--puck-sidebar-width) );
  background-color: var(--puck-color-surface-subtle);
  display: grid;
  grid-template-areas: "header" "editor" "left" "right" "sidenav";
  grid-template-columns: var(--puck-frame-width);
  grid-template-rows: min-content auto 0 0 var(--puck-pluginbar-width);
  height: 100%;
  position: relative;
  transition: grid-template-rows var(--puck-duration-medium) var(--puck-ease-exit);
  z-index: 0;
  overflow: hidden;
}
@media (min-width: 638px) {
  ._PuckLayout-inner_tzaxg_40 {
    --puck-pluginbar-width: 68px;
    grid-template-areas: "header header header header" "sidenav left editor right";
    grid-template-columns: var(--puck-pluginbar-width) 0 var(--puck-frame-width) 0;
    grid-template-rows: min-content auto;
  }
  ._Puck--hidePlugins_tzaxg_73 ._PuckLayout-inner_tzaxg_40 {
    --puck-pluginbar-width: 0;
  }
}
._PuckLayout--mounted_tzaxg_78 ._PuckLayout-inner_tzaxg_40 {
  --puck-sidebar-width: 186px;
}
._PuckLayout--mobilePanelHeightToggle_tzaxg_82._PuckLayout--leftSideBarVisible_tzaxg_82 ._PuckLayout-inner_tzaxg_40 {
  grid-template-rows: 0 auto 30% 0 var(--puck-pluginbar-width);
  transition: grid-template-rows var(--puck-duration-medium) var(--puck-ease-entrance);
}
._PuckLayout--mobilePanelHeightToggle_tzaxg_82._PuckLayout--leftSideBarVisible_tzaxg_82._PuckLayout--isExpanded_tzaxg_90 ._PuckLayout-inner_tzaxg_40 {
  grid-template-rows: 0 auto 55% 0 var(--puck-pluginbar-width);
  transition: grid-template-rows var(--puck-duration-medium) var(--puck-ease-entrance);
}
@media (min-width: 638px) {
  ._PuckLayout--mobilePanelHeightToggle_tzaxg_82._PuckLayout--leftSideBarVisible_tzaxg_82 ._PuckLayout-inner_tzaxg_40 {
    grid-template-columns: var(--puck-pluginbar-width) var(--puck-sidebar-left-width) var( --puck-frame-width ) 0;
    grid-template-rows: min-content auto;
  }
}
._PuckLayout--mobilePanelHeightMinContent_tzaxg_110._PuckLayout--leftSideBarVisible_tzaxg_82 ._PuckLayout-inner_tzaxg_40,
._PuckLayout--mobilePanelHeightMinContent_tzaxg_110._PuckLayout--leftSideBarVisible_tzaxg_82._PuckLayout--isExpanded_tzaxg_90 ._PuckLayout-inner_tzaxg_40 {
  grid-template-rows: 0 auto min-content 0 var(--puck-pluginbar-width);
}
@media (min-width: 638px) {
  ._PuckLayout--mobilePanelHeightToggle_tzaxg_82._PuckLayout--leftSideBarVisible_tzaxg_82 ._PuckLayout-inner_tzaxg_40,
  ._PuckLayout--mobilePanelHeightToggle_tzaxg_82._PuckLayout--leftSideBarVisible_tzaxg_82._PuckLayout--isExpanded_tzaxg_90 ._PuckLayout-inner_tzaxg_40,
  ._PuckLayout--mobilePanelHeightMinContent_tzaxg_110._PuckLayout--leftSideBarVisible_tzaxg_82 ._PuckLayout-inner_tzaxg_40,
  ._PuckLayout--mobilePanelHeightMinContent_tzaxg_110._PuckLayout--leftSideBarVisible_tzaxg_82._PuckLayout--isExpanded_tzaxg_90 ._PuckLayout-inner_tzaxg_40 {
    grid-template-columns: var(--puck-pluginbar-width) var(--puck-sidebar-left-width) var( --puck-frame-width ) 0;
    grid-template-rows: min-content auto;
  }
}
@media (min-width: 638px) {
  ._PuckLayout--rightSideBarVisible_tzaxg_137 ._PuckLayout-inner_tzaxg_40 {
    grid-template-columns: var(--puck-pluginbar-width) 0 var(--puck-frame-width) var(--puck-sidebar-right-width);
  }
}
@media (min-width: 638px) {
  ._PuckLayout--leftSideBarVisible_tzaxg_82._PuckLayout--rightSideBarVisible_tzaxg_137 ._PuckLayout-inner_tzaxg_40 {
    grid-template-columns: var(--puck-pluginbar-width) var(--puck-sidebar-left-width) var( --puck-frame-width ) var(--puck-sidebar-right-width);
  }
}
@media (min-width: 458px) {
  ._PuckLayout-mounted_tzaxg_156 ._PuckLayout-inner_tzaxg_40 {
    --puck-frame-width: minmax(266px, auto);
  }
}
@media (min-width: 638px) {
  ._PuckLayout_tzaxg_36 ._PuckLayout-inner_tzaxg_40 {
    --puck-sidebar-width: minmax(186px, 250px);
  }
}
@media (min-width: 766px) {
  ._PuckLayout_tzaxg_36 ._PuckLayout-inner_tzaxg_40 {
    --puck-frame-width: auto;
  }
}
@media (min-width: 990px) {
  ._PuckLayout_tzaxg_36 ._PuckLayout-inner_tzaxg_40 {
    --puck-sidebar-width: 256px;
  }
}
@media (min-width: 1198px) {
  ._PuckLayout_tzaxg_36 ._PuckLayout-inner_tzaxg_40 {
    --puck-sidebar-width: 274px;
  }
}
@media (min-width: 1398px) {
  ._PuckLayout_tzaxg_36 ._PuckLayout-inner_tzaxg_40 {
    --puck-sidebar-width: 290px;
  }
}
@media (min-width: 1598px) {
  ._PuckLayout_tzaxg_36 ._PuckLayout-inner_tzaxg_40 {
    --puck-sidebar-width: 320px;
  }
}
._PuckLayout-nav_tzaxg_197 {
  border-top: var(--puck-border-width-regular) solid var(--puck-color-border);
  background-color: var( --puck-pluginbar-color-bg, var(--puck-color-surface-subtle) );
  grid-area: sidenav;
  overflow: hidden;
  width: 100%;
}
@media (min-width: 638px) {
  ._PuckLayout-nav_tzaxg_197 {
    border-top: 0;
    border-right: var(--puck-border-width-regular) solid var(--puck-color-border);
    box-sizing: border-box;
  }
}
._PuckLayout-header_tzaxg_217 {
  grid-area: header;
}
._PuckLayout--leftSideBarVisible_tzaxg_82 ._PuckLayout-header_tzaxg_217 {
  overflow: hidden;
}
@media (min-width: 638px) {
  ._PuckLayout--leftSideBarVisible_tzaxg_82 ._PuckLayout-header_tzaxg_217 {
    overflow: auto;
  }
}
._PuckPluginTab_tzaxg_231 {
  display: none;
  flex-grow: 1;
  max-height: 100%;
}
._PuckPluginTab--visible_tzaxg_237 {
  display: flex;
  flex-direction: column;
  min-height: 0;
}
._PuckPluginTab-body_tzaxg_243 {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  max-height: 100%;
  min-height: 0;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/MenuBar/styles.module.css/#css-module-data */
._MenuBar_1hxnj_1 {
  background-color: var(--_puck-menu-bar-color-bg, var(--puck-color-surface));
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border);
  display: none;
  left: 0;
  margin-top: 1px;
  padding: var(--puck-space-2) var(--puck-space-4);
  position: absolute;
  right: 0;
  top: 100%;
  z-index: 2;
}
._MenuBar--menuOpen_1hxnj_14 {
  display: block;
}
@media (min-width: 638px) {
  ._MenuBar_1hxnj_1 {
    border: none;
    display: block;
    margin-top: 0;
    overflow-y: visible;
    padding: 0;
    position: static;
  }
}
._MenuBar-inner_1hxnj_29 {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: var(--puck-space-2) var(--puck-space-4);
  justify-content: flex-end;
}
@media (min-width: 638px) {
  ._MenuBar-inner_1hxnj_29 {
    display: flex;
    flex-direction: row;
    flex-wrap: nowrap;
  }
}
._MenuBar-history_1hxnj_45 {
  display: flex;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/Header/styles.module.css/#css-module-data */
._PuckHeader_c2nei_1 {
  --_puck-menu-bar-color-bg: var( --puck-header-color-bg, var(--puck-color-surface) );
  background: var(--puck-header-color-bg, var(--puck-color-surface));
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border);
  color: var(--puck-header-color-text, var(--puck-color-text));
  --_puck-heading-color: var(--puck-header-color-text, var(--puck-color-text));
  grid-area: header;
  position: relative;
  max-width: 100vw;
}
@media (min-width: 638px) {
  ._PuckHeader_c2nei_1 {
    padding-left: 67px;
  }
  ._PuckHeader--hidePlugins_c2nei_21 {
    padding-left: 0;
  }
}
._PuckHeader-inner_c2nei_26 {
  align-items: end;
  display: grid;
  gap: var(--puck-space-chrome-gutter);
  grid-template-areas: "left middle right";
  grid-template-columns: 1fr auto 1fr;
  grid-template-rows: auto;
  padding: var(--puck-space-chrome-gutter);
}
@media (min-width: 638px) {
  ._PuckHeader-inner_c2nei_26 {
    border-left: var(--puck-border-width-regular) solid var(--puck-color-border);
  }
  ._PuckHeader--hidePlugins_c2nei_21 ._PuckHeader-inner_c2nei_26 {
    border-left: none;
  }
}
._PuckHeader-toggle_c2nei_46 {
  display: flex;
  margin-inline-start: calc(var(--puck-space-1) * -1);
  padding-top: 2px;
}
._PuckHeader-rightSideBarToggle_c2nei_52,
._PuckHeader-leftSideBarToggle_c2nei_53 {
  display: none;
}
@media (min-width: 638px) {
  ._PuckHeader-rightSideBarToggle_c2nei_52,
  ._PuckHeader-leftSideBarToggle_c2nei_53 {
    display: block;
  }
}
._PuckHeader-title_c2nei_64 {
  align-self: center;
}
._PuckHeader-path_c2nei_68 {
  font-family: var(--puck-font-family-monospaced);
  font-size: var(--puck-font-size-xxs);
  font-weight: normal;
  word-break: break-all;
}
._PuckHeader-tools_c2nei_75 {
  display: flex;
  gap: var(--puck-space-4);
  justify-content: flex-end;
}
._PuckHeader-menuButton_c2nei_81 {
  color: var(--puck-color-text-muted);
  margin-inline-start: calc(var(--puck-space-1) * -1);
}
._PuckHeader--menuOpen_c2nei_86 ._PuckHeader-menuButton_c2nei_81 {
  color: var(--puck-color-text);
}
@media (min-width: 638px) {
  ._PuckHeader-menuButton_c2nei_81 {
    display: none;
  }
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/SidebarSection/styles.module.css/#css-module-data */
._SidebarSection_1uv88_1 {
  display: flex;
  position: relative;
  flex-direction: column;
  color: var(--puck-color-text);
}
._SidebarSection_1uv88_1:last-of-type {
  flex-grow: 1;
}
._SidebarSection-title_1uv88_12 {
  background: var(--_puck-sidebar-section-color-bg, var(--puck-color-surface));
  padding: var(--puck-space-4);
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border);
  border-top: var(--puck-border-width-regular) solid var(--puck-color-border);
  overflow-x: auto;
}
._SidebarSection--noBorderTop_1uv88_20 > ._SidebarSection-title_1uv88_12 {
  border-top: 0px;
}
._SidebarSection-content_1uv88_24:last-child {
  padding-bottom: var(--puck-space-1);
}
._SidebarSection_1uv88_1:last-of-type ._SidebarSection-content_1uv88_24 {
  border-bottom: none;
  flex-grow: 1;
}
._SidebarSection-breadcrumbLabel_1uv88_33 {
  background: none;
  border: 0;
  border-radius: var(--puck-radius-xs);
  color: var(--puck-color-interactive);
  cursor: pointer;
  font: inherit;
  flex-shrink: 0;
  padding: 0;
  transition: color var(--puck-duration-fast) var(--puck-ease-exit);
}
._SidebarSection-breadcrumbLabel_1uv88_33:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
}
@media (hover: hover) and (pointer: fine) {
  ._SidebarSection-breadcrumbLabel_1uv88_33:hover {
    color: var(--puck-color-interactive-hover);
    transition: none;
  }
}
._SidebarSection-breadcrumbLabel_1uv88_33:active {
  color: var(--puck-color-interactive-active);
  transition: none;
}
._SidebarSection-breadcrumbs_1uv88_62 {
  align-items: center;
  display: flex;
  gap: var(--puck-space-1);
}
._SidebarSection-breadcrumb_1uv88_33 {
  align-items: center;
  display: flex;
  gap: var(--puck-space-1);
}
._SidebarSection-heading_1uv88_74 {
  padding-inline-end: var(--puck-space-4);
}
._SidebarSection-loadingOverlay_1uv88_78 {
  background: var(--puck-color-surface);
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  width: 100%;
  top: 0;
  position: absolute;
  z-index: 1;
  pointer-events: all;
  box-sizing: border-box;
  opacity: 0.8;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Breadcrumbs/styles.module.css/#css-module-data */
._Breadcrumbs_8c6w5_1 {
  align-items: center;
  display: flex;
  gap: var(--puck-space-1);
}
._Breadcrumbs-breadcrumbLabel_8c6w5_7 {
  background: none;
  border: 0;
  border-radius: var(--puck-radius-xs);
  color: var(--puck-color-interactive);
  cursor: pointer;
  font: inherit;
  flex-shrink: 0;
  padding: 0;
  transition: color var(--puck-duration-fast) var(--puck-ease-exit);
}
._Breadcrumbs-breadcrumbLabel_8c6w5_7:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
}
@media (hover: hover) and (pointer: fine) {
  ._Breadcrumbs-breadcrumbLabel_8c6w5_7:hover {
    color: var(--puck-color-interactive-hover);
    transition: none;
  }
}
._Breadcrumbs-breadcrumbLabel_8c6w5_7:active {
  color: var(--puck-color-interactive-active);
  transition: none;
}
._Breadcrumbs-breadcrumb_8c6w5_7 {
  align-items: center;
  display: flex;
  gap: var(--puck-space-1);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/ViewportControls/styles.module.css/#css-module-data */
._ViewportControls_v26yb_1 {
  position: relative;
}
._ViewportControls--fullScreen_v26yb_5 {
  border-radius: 32px;
  display: flex;
  position: absolute;
  bottom: var(--puck-space-3);
  right: var(--puck-space-3);
  overflow: hidden;
}
._ViewportControls-toggleButton_v26yb_14 {
  display: none;
}
._ViewportControls--fullScreen_v26yb_5 ._ViewportControls-toggleButton_v26yb_14 {
  align-items: center;
  background-color: var(--puck-color-surface-inverse);
  border: var(--puck-border-width-regular) solid var(--puck-color-border-inverse);
  border-radius: var(--puck-radius-pill);
  cursor: pointer;
  color: var(--puck-color-text-inverse);
  display: flex;
  justify-content: center;
  width: 42px;
  height: 42px;
  z-index: 1;
}
._ViewportControls--fullScreen_v26yb_5 ._ViewportControls-toggleButton_v26yb_14:hover {
  color: var(--puck-color-interactive-inverse-hover);
  border: var(--puck-border-width-regular) solid var(--puck-color-interactive-inverse-hover);
}
._ViewportControls-actions_v26yb_39 {
  display: flex;
}
._ViewportControls-actionsInner_v26yb_43 {
  display: flex;
  box-sizing: border-box;
  justify-content: center;
  margin-left: auto;
  margin-right: auto;
  z-index: 0;
  overflow: hidden;
}
._ViewportControls--fullScreen_v26yb_5 ._ViewportControls-actionsInner_v26yb_43 {
  background: var(--puck-color-surface-muted);
  border: var(--puck-border-width-regular) solid var(--puck-color-border);
  border-radius: var(--puck-radius-pill);
  margin-left: none;
  margin-right: none;
  padding-right: 42px;
}
._ViewportControls--fullScreen_v26yb_5 ._ViewportControls-actionsInner_v26yb_43 {
  transform: translateX(100%);
  transition: transform var(--puck-duration-medium) var(--puck-ease-emphasized);
}
._ViewportControls--fullScreen_v26yb_5._ViewportControls--isExpanded_v26yb_67 ._ViewportControls-actionsInner_v26yb_43 {
  transform: translateX(42px);
}
._ViewportControls-divider_v26yb_72 {
  border-inline-end: var(--puck-border-width-regular) solid var(--puck-color-border);
  margin-bottom: var(--puck-space-2);
  margin-top: var(--puck-space-2);
}
._ViewportControls-zoomSelect_v26yb_79 {
  appearance: none;
  background: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' fill='%23c3c3c3'><polygon points='0,0 100,0 50,50'/></svg>") no-repeat;
  background-size: 10px;
  color: currentColor;
  background-position: calc(100% - 12px) calc(50% + 3px);
  background-repeat: no-repeat;
  border: 0;
  font-size: var(--puck-font-size-xxxs);
  padding: 0;
  padding-left: var(--puck-space-2);
  width: 96px;
}
._ViewportControls--fullScreen_v26yb_5 ._ViewportControls-zoom_v26yb_79 {
  display: none;
}
@media (min-width: 638px) {
  ._ViewportControls-zoom_v26yb_79,
  ._ViewportControls--fullScreen_v26yb_5 ._ViewportControls-zoom_v26yb_79 {
    display: flex;
    justify-content: center;
  }
}
._ViewportControls-zoomSelect_v26yb_79:dir(rtl) {
  background-position: 12px calc(50% + 3px);
}
._ViewportButton-inner_v26yb_110 {
  align-items: center;
  display: flex;
  justify-content: center;
  height: 32px;
  width: 32px;
}
._ViewportButton--isActive_v26yb_118 ._ViewportButton-inner_v26yb_110 {
  color: var(--puck-color-interactive);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/Canvas/styles.module.css/#css-module-data */
._PuckCanvas_zw9iy_1 {
  color: var(--puck-canvas-color-text, var(--puck-color-text));
  background: var(--puck-canvas-color-bg, var(--puck-color-surface-muted));
  display: flex;
  grid-area: editor;
  flex-direction: column;
  padding: var(--puck-space-chrome-gutter);
  position: relative;
  overflow: auto;
}
@media (min-width: 1198px) {
  ._PuckCanvas_zw9iy_1 {
    padding: calc(var(--puck-space-chrome-gutter) * 1.5);
    padding-top: calc(var(--puck-space-chrome-gutter) * 0.5);
  }
  ._PuckCanvas_zw9iy_1:not(._PuckCanvas_zw9iy_1:has(._PuckCanvas-controls_zw9iy_18)) {
    padding-top: calc(var(--puck-space-chrome-gutter) * 1.5);
  }
}
._PuckCanvas--fullScreen_zw9iy_23 {
  padding: 0;
  overflow: hidden;
}
@media (min-width: 1198px) {
  ._PuckCanvas--fullScreen_zw9iy_23 {
    padding: 0;
  }
}
._PuckCanvas-inner_zw9iy_34 {
  display: flex;
  height: 100%;
  justify-content: center;
  min-width: 288px;
  position: relative;
  width: 100%;
}
._PuckCanvas-root_zw9iy_43 {
  background: var(--puck-canvas-preview-color-bg, var(--puck-color-surface));
  outline: var(--puck-border-width-regular) solid var(--puck-color-border);
  box-sizing: content-box;
  min-width: 321px;
  position: absolute;
  pointer-events: none;
  transform-origin: top;
  top: 0;
  bottom: 0;
  opacity: 0;
}
@media (min-width: 1198px) {
  ._PuckCanvas-root_zw9iy_43 {
    min-width: unset;
  }
}
@media (prefers-reduced-motion: reduce) {
  ._PuckCanvas-root_zw9iy_43 {
    transition: none !important;
  }
}
._PuckCanvas--ready_zw9iy_68 ._PuckCanvas-root_zw9iy_43 {
  pointer-events: unset;
  opacity: 1;
}
._PuckCanvas-loader_zw9iy_73 {
  align-items: center;
  color: var(--puck-color-text-subtle);
  display: flex;
  height: 100%;
  justify-content: center;
  transition: opacity var(--puck-duration-slow) var(--puck-ease-entrance);
  opacity: 0;
  pointer-events: none;
}
._PuckCanvas--showLoader_zw9iy_84 ._PuckCanvas-loader_zw9iy_73 {
  opacity: 1;
}
._PuckCanvas--showLoader_zw9iy_84._PuckCanvas--ready_zw9iy_68 ._PuckCanvas-loader_zw9iy_73 {
  opacity: 0;
  height: 0;
  transition: none;
}
._PuckCanvas-controls_zw9iy_18 {
  padding-bottom: calc(var(--puck-space-chrome-gutter) * 0.5);
}
._PuckCanvas--fullScreen_zw9iy_23 ._PuckCanvas-controls_zw9iy_18 {
  padding-bottom: 0;
  z-index: 1;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/ResizeHandle/styles.module.css/#css-module-data */
@media (min-width: 766px) {
  ._ResizeHandle_144bf_2 {
    position: absolute;
    width: 5px;
    height: 100%;
    cursor: col-resize;
    z-index: 10;
    background: transparent;
    top: 0;
  }
  ._ResizeHandle_144bf_2:hover {
    background: rgba(0, 0, 0, 0.1);
  }
  ._ResizeHandle--left_144bf_16 {
    right: -3px;
  }
  ._ResizeHandle--right_144bf_20 {
    left: -3px;
  }
}

/* components/Puck/components/ResizeHandle/styles.css */
[data-resize-overlay] {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 9999;
  cursor: col-resize;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/Sidebar/styles.module.css/#css-module-data */
._Sidebar_16oed_1 {
  border-block-start: var(--puck-border-width-regular) solid var(--puck-color-border);
  position: relative;
  display: none;
  flex-direction: column;
  overflow-y: auto;
}
._Sidebar--isVisible_16oed_10 {
  display: flex;
}
._Sidebar--left_16oed_14 {
  --_puck-sidebar-section-color-bg: var( --puck-sidebar-left-color-bg, var(--puck-color-surface) );
  background: var( --puck-sidebar-left-color-bg, var(--puck-color-surface-subtle) );
  grid-area: left;
}
@media (min-width: 766px) {
  ._Sidebar--left_16oed_14 {
    border-block-start: 0;
    border-inline-end: var(--puck-border-width-regular) solid var(--puck-color-border);
  }
}
._Sidebar--right_16oed_34 {
  --_puck-sidebar-section-color-bg: var( --puck-sidebar-right-color-bg, var(--puck-color-surface) );
  background: var(--puck-sidebar-right-color-bg, var(--puck-color-surface));
  grid-area: right;
}
@media (min-width: 766px) {
  ._Sidebar--right_16oed_34 {
    border-block-start: 0;
    border-inline-start: var(--puck-border-width-regular) solid var(--puck-color-border);
  }
}
._Sidebar-resizeHandle_16oed_51 {
  position: absolute;
  height: 100%;
}
._Sidebar--left_16oed_14 + ._Sidebar-resizeHandle_16oed_51 {
  grid-area: left;
  justify-self: end;
}
._Sidebar--right_16oed_34 + ._Sidebar-resizeHandle_16oed_51 {
  grid-area: right;
  justify-self: start;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Puck/components/Nav/styles.module.css/#css-module-data */
._Nav_vll2r_1 {
  display: flex;
}
._Nav-list_vll2r_5 {
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  overflow-x: auto;
  gap: var(--puck-space-2);
}
@media (min-width: 638px) {
  ._Nav-list_vll2r_5 {
    padding-top: 32px;
    flex-direction: column;
    gap: var(--puck-space-4);
    width: 100%;
  }
}
._Nav-mobileActions_vll2r_23 {
  align-items: center;
  display: flex;
  justify-content: center;
  margin-inline-start: auto;
  padding: var(--puck-space-1) var(--puck-space-4);
  border-inline-start: var(--puck-border-width-regular) solid var(--puck-color-border);
}
@media (min-width: 638px) {
  ._Nav-mobileActions_vll2r_23 {
    display: none;
  }
}
._NavItem-link_vll2r_39 {
  text-align: center;
  align-items: center;
  color: var(--puck-pluginbar-color-text, var(--puck-color-text-secondary));
  display: flex;
  gap: var(--puck-space-2);
  text-decoration: none;
  cursor: pointer;
  border-radius: var(--puck-radius-m);
  padding: var(--puck-space-2) var(--puck-space-1);
  width: 64px;
  box-sizing: border-box;
}
@media (min-width: 638px) {
  ._NavItem-link_vll2r_39 {
    width: auto;
  }
}
._NavItem_vll2r_39:first-of-type {
  padding-left: var(--puck-space-4);
}
._NavItem_vll2r_39:last-of-type {
  padding-right: var(--puck-space-4);
}
@media (min-width: 638px) {
  ._NavItem_vll2r_39:first-of-type,
  ._NavItem_vll2r_39:last-of-type {
    padding: 0;
  }
}
._NavItem-link_vll2r_39 {
  border-top: var(--puck-border-width-strong) solid transparent;
  border-bottom: var(--puck-border-width-strong) solid transparent;
  border-radius: var(--puck-radius-none);
  flex-direction: column;
  font-size: var(--puck-pluginbar-font-size, var(--puck-font-size-xxxs));
}
@media (min-width: 638px) {
  ._NavItem-link_vll2r_39 {
    border: 0;
    border-left: var(--puck-border-width-strong) solid transparent;
    border-right: var(--puck-border-width-strong) solid transparent;
  }
}
._NavItem-linkIcon_vll2r_90 {
  height: 2em;
  width: 2em;
}
._NavItem-linkIcon_vll2r_90 svg {
  height: 100%;
  width: 100%;
}
._NavItem--active_vll2r_100 > ._NavItem-link_vll2r_39 {
  background-color: var(--puck-color-interactive-subtle);
  color: var( --puck-pluginbar-color-text-selected, var(--puck-color-interactive) );
  font-weight: var(--puck-font-weight-semibold);
}
._NavItem--active_vll2r_100 > ._NavItem-link_vll2r_39 {
  background-color: transparent;
  border-top-color: var(--puck-color-interactive);
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  font-weight: var(--puck-font-weight-semibold);
}
@media (min-width: 638px) {
  ._NavItem--active_vll2r_100 > ._NavItem-link_vll2r_39 {
    border-top-color: transparent;
    border-right-color: var( --puck-pluginbar-color-text-selected, var(--puck-color-interactive) );
  }
}
._NavItem_vll2r_39:not(._NavItem--active_vll2r_100) > ._NavItem-link_vll2r_39:hover {
  background-color: var( --puck-pluginbar-color-bg-hover, var(--puck-color-interactive-soft) );
  color: var(--puck-pluginbar-color-text-hover, var(--puck-color-interactive));
}
@media (min-width: 638px) {
  ._NavItem--mobileOnly_vll2r_136 {
    display: none;
  }
}
._NavItem--desktopOnly_vll2r_141 {
  display: none;
}
@media (min-width: 638px) {
  ._NavItem--desktopOnly_vll2r_141 {
    display: block;
  }
}

/* css-module:/home/runner/work/puck/puck/packages/core/plugins/blocks/styles.module.css/#css-module-data */
._BlocksPlugin_9af19_1 {
  padding: var(--puck-drawer-space, var(--puck-space-4));
  height: 100%;
  overflow-y: auto;
  box-sizing: border-box;
}

/* css-module:/home/runner/work/puck/puck/packages/core/plugins/outline/styles.module.css/#css-module-data */
._OutlinePlugin_1ylsc_1 {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  min-height: 0;
  min-width: 0;
  position: relative;
}

/* css-module:/home/runner/work/puck/puck/packages/core/plugins/fields/styles.module.css/#css-module-data */
._FieldsPlugin_18cj3_1 {
  background: var(--puck-color-surface);
  height: 100%;
  overflow-y: auto;
}
._FieldsPlugin-header_18cj3_7 {
  border-bottom: var(--puck-border-width-regular) solid var(--puck-color-border);
  font-weight: var(--puck-font-weight-semibold);
  padding-bottom: var(--puck-space-2);
  padding-left: var(--puck-space-4);
  padding-right: var(--puck-space-4);
  padding-top: var(--puck-space-2);
}
@media (min-width: 638px) {
  ._FieldsPlugin-header_18cj3_7 {
    padding: var(--puck-space-4);
  }
}`,Uy=`/* styles/color.css */
@layer puck-tokens {
  :root {
    --puck-color-rose-01: #4a001c;
    --puck-color-rose-02: #670833;
    --puck-color-rose-03: #87114c;
    --puck-color-rose-04: #a81a66;
    --puck-color-rose-05: #bc5089;
    --puck-color-rose-06: #cc7ca5;
    --puck-color-rose-07: #d89aba;
    --puck-color-rose-08: #e3b8cf;
    --puck-color-rose-09: #efd6e3;
    --puck-color-rose-10: #f6eaf1;
    --puck-color-rose-11: #faf4f8;
    --puck-color-rose-12: #fef8fc;
    --puck-color-azure-01: #00175d;
    --puck-color-azure-02: #002c77;
    --puck-color-azure-03: #014292;
    --puck-color-azure-04: #0158ad;
    --puck-color-azure-05: #3479be;
    --puck-color-azure-06: #6499cf;
    --puck-color-azure-07: #88b0da;
    --puck-color-azure-08: #abc7e5;
    --puck-color-azure-09: #cfdff0;
    --puck-color-azure-10: #e7eef7;
    --puck-color-azure-11: #f3f6fb;
    --puck-color-azure-12: #f7faff;
    --puck-color-green-01: #002000;
    --puck-color-green-02: #043604;
    --puck-color-green-03: #084e08;
    --puck-color-green-04: #0c680c;
    --puck-color-green-05: #1d882f;
    --puck-color-green-06: #2faa53;
    --puck-color-green-07: #56c16f;
    --puck-color-green-08: #7dd78b;
    --puck-color-green-09: #b8e8bf;
    --puck-color-green-10: #ddf3e0;
    --puck-color-green-11: #eff8f0;
    --puck-color-green-12: #f3fcf4;
    --puck-color-yellow-01: #211000;
    --puck-color-yellow-02: #362700;
    --puck-color-yellow-03: #4c4000;
    --puck-color-yellow-04: #645a00;
    --puck-color-yellow-05: #877614;
    --puck-color-yellow-06: #ab9429;
    --puck-color-yellow-07: #bfac4e;
    --puck-color-yellow-08: #d4c474;
    --puck-color-yellow-09: #e6deb1;
    --puck-color-yellow-10: #f3efd9;
    --puck-color-yellow-11: #f9f7ed;
    --puck-color-yellow-12: #fcfaf0;
    --puck-color-red-01: #4c0000;
    --puck-color-red-02: #6a0a10;
    --puck-color-red-03: #8a1422;
    --puck-color-red-04: #ac1f35;
    --puck-color-red-05: #bf5366;
    --puck-color-red-06: #ce7e8e;
    --puck-color-red-07: #d99ca8;
    --puck-color-red-08: #e4b9c2;
    --puck-color-red-09: #efd7db;
    --puck-color-red-10: #f6eaec;
    --puck-color-red-11: #faf4f5;
    --puck-color-red-12: #fff9fa;
    --puck-color-grey-01: #181818;
    --puck-color-grey-02: #292929;
    --puck-color-grey-03: #404040;
    --puck-color-grey-04: #5a5a5a;
    --puck-color-grey-05: #767676;
    --puck-color-grey-06: #949494;
    --puck-color-grey-07: #ababab;
    --puck-color-grey-08: #c3c3c3;
    --puck-color-grey-09: #dcdcdc;
    --puck-color-grey-10: #efefef;
    --puck-color-grey-11: #f5f5f5;
    --puck-color-grey-12: #fafafa;
    --puck-color-black: #000000;
    --puck-color-white: #ffffff;
  }
}

/* styles/tokens.css */
@layer puck-tokens {
  :root {
    --puck-color-surface: var(--puck-color-white);
    --puck-color-surface-muted: var(--puck-color-grey-11);
    --puck-color-surface-subtle: var(--puck-color-grey-12);
    --puck-color-surface-inverse: var(--puck-color-grey-01);
    --puck-color-border: var(--puck-color-grey-09);
    --puck-color-border-hover: var(--puck-color-grey-05);
    --puck-color-border-muted: var(--puck-color-grey-10);
    --puck-color-border-inverse: var(--puck-color-grey-05);
    --puck-color-text: var(--puck-color-black);
    --puck-color-text-secondary: var(--puck-color-grey-04);
    --puck-color-text-muted: var(--puck-color-grey-05);
    --puck-color-text-subtle: var(--puck-color-grey-07);
    --puck-color-text-inverse: var(--puck-color-white);
    --puck-opacity-text-inverse: 0.75;
    --puck-color-interactive: var(--puck-color-azure-04);
    --puck-color-interactive-hover: var(--puck-color-azure-03);
    --puck-color-interactive-active: var(--puck-color-azure-02);
    --puck-color-interactive-subtle: var(--puck-color-azure-10);
    --puck-color-interactive-soft: var(--puck-color-azure-11);
    --puck-color-interactive-soft-hover: var(--puck-color-azure-12);
    --puck-color-interactive-neutral-hover: var(--puck-color-grey-10);
    --puck-color-interactive-inverse-hover: var(--puck-color-azure-06);
    --puck-color-interactive-inverse-active: var(--puck-color-azure-07);
    --puck-color-focus-ring: var(--puck-color-azure-05);
    --puck-color-selection-bg: color-mix( in srgb, var(--puck-color-azure-09) 30%, transparent );
    --puck-color-selection-border: var(--puck-color-azure-08);
    --puck-color-line-placeholder: var(--puck-color-azure-06);
    --puck-color-highlight: var(--puck-color-rose-07);
    --puck-color-bg-disabled: var(--puck-color-grey-07);
    --puck-color-text-disabled: var(--puck-color-grey-03);
    --puck-color-overlay-backdrop: color-mix( in srgb, var(--puck-color-black) 75%, transparent );
    --puck-space-1: 4px;
    --puck-space-2: 8px;
    --puck-space-3: 12px;
    --puck-space-4: 16px;
    --puck-space-5: 24px;
    --puck-space-chrome-gutter: var(--puck-space-4);
    --puck-radius-none: 0;
    --puck-radius-xs: 2px;
    --puck-radius-s: 3px;
    --puck-radius-m: 4px;
    --puck-radius-l: 8px;
    --puck-radius-pill: 30px;
    --puck-radius-round: 100%;
    --puck-border-width-hairline: 0.5px;
    --puck-border-width-regular: 1px;
    --puck-border-width-focus: 2px;
    --puck-border-width-strong: 4px;
    --puck-duration-fast: 50ms;
    --puck-duration-medium: 150ms;
    --puck-duration-slow: 250ms;
    --puck-ease-exit: ease-in;
    --puck-ease-emphasized: ease-in-out;
    --puck-ease-entrance: ease-out;
    --puck-font-weight-regular: 400;
    --puck-font-weight-medium: 500;
    --puck-font-weight-semibold: 600;
    --puck-font-weight-bold: 700;
    --puck-font-weight-heavy: 800;
    --puck-letter-spacing-ui: 0.05ch;
    --puck-letter-spacing-heading: 0.08ch;
    --puck-icon-size-xs: 14px;
    --puck-icon-size-s: 16px;
    --puck-icon-size-m: 18px;
    --puck-icon-size-l: 24px;
    --puck-space-m-unitless: 24;
    --puck-user-sidebar-left-width: var(--puck-sidebar-width);
    --puck-user-sidebar-right-width: var(--puck-sidebar-width);
    --puck-slot-min-empty-height: 128px;
    --puck-line-placeholder-width: 2px;
  }
}

/* styles/typography.css */
@layer puck-tokens {
  :root {
    --puck-font-size-scale-base-unitless: 12;
    --puck-font-size-xxxs-unitless: 12;
    --puck-font-size-xxs-unitless: 14;
    --puck-font-size-xs-unitless: 16;
    --puck-font-size-s-unitless: 18;
    --puck-font-size-m-unitless: 21;
    --puck-font-size-l-unitless: 24;
    --puck-font-size-xl-unitless: 28;
    --puck-font-size-xxl-unitless: 36;
    --puck-font-size-xxxl-unitless: 48;
    --puck-font-size-xxxxl-unitless: 56;
    --puck-font-size-xxxs: calc( 1rem * var(--puck-font-size-xxxs-unitless) / 16 );
    --puck-font-size-xxs: calc(1rem * var(--puck-font-size-xxs-unitless) / 16);
    --puck-font-size-xs: calc(1rem * var(--puck-font-size-xs-unitless) / 16);
    --puck-font-size-s: calc(1rem * var(--puck-font-size-s-unitless) / 16);
    --puck-font-size-m: calc(1rem * var(--puck-font-size-m-unitless) / 16);
    --puck-font-size-l: calc(1rem * var(--puck-font-size-l-unitless) / 16);
    --puck-font-size-xl: calc(1rem * var(--puck-font-size-xl-unitless) / 16);
    --puck-font-size-xxl: calc(1rem * var(--puck-font-size-xxl-unitless) / 16);
    --puck-font-size-xxxl: calc( 1rem * var(--puck-font-size-xxxl-unitless) / 16 );
    --puck-font-size-xxxxl: calc( 1rem * var(--puck-font-size-xxxxl-unitless) / 16 );
    --puck-font-size-base: var(--puck-font-size-xs);
    --puck-line-height-reset: 1;
    --puck-line-height-xs: calc( var(--puck-space-m-unitless) / var(--puck-font-size-m-unitless) );
    --puck-line-height-s: calc( var(--puck-space-m-unitless) / var(--puck-font-size-s-unitless) );
    --puck-line-height-m: calc( var(--puck-space-m-unitless) / var(--puck-font-size-xs-unitless) );
    --puck-line-height-l: calc( var(--puck-space-m-unitless) / var(--puck-font-size-xxs-unitless) );
    --puck-line-height-xl: calc( var(--puck-space-m-unitless) / var(--puck-font-size-scale-base-unitless) );
    --puck-line-height-base: var(--puck-line-height-m);
    --puck-fallback-font-stack:
      -apple-system,
      BlinkMacSystemFont,
      Segoe UI,
      Helvetica Neue,
      sans-serif,
      Apple Color Emoji,
      Segoe UI Emoji,
      Segoe UI Symbol;
    --puck-font-family: Inter, var(--puck-fallback-font-stack);
    --puck-font-family-monospaced:
      ui-monospace,
      "Cascadia Code",
      "Source Code Pro",
      Menlo,
      Consolas,
      "DejaVu Sans Mono",
      monospace;
  }
  @supports (font-variation-settings: normal) {
    :root {
      --puck-font-family: InterVariable, var(--puck-fallback-font-stack);
    }
  }
}

/* bundle/core.css */
:root {
  --_puck-styles-loaded: "true";
}
#frame-root {
  height: 1px;
  min-height: 100vh;
}
[data-puck-entry] {
  position: relative;
  z-index: 0;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/ActionBar/styles.module.css/#css-module-data */
._ActionBar_5vdfr_1 {
  align-items: center;
  cursor: default;
  display: flex;
  width: auto;
  padding-top: var(--puck-actionbar-space-y, var(--puck-space-1));
  padding-bottom: var(--puck-actionbar-space-y, var(--puck-space-1));
  padding-inline-start: var(--puck-actionbar-space-x, 0);
  padding-inline-end: var(--puck-actionbar-space-x, 0);
  border-radius: var(--puck-actionbar-radius, var(--puck-radius-l));
  background: var(--puck-actionbar-color-bg, var(--puck-color-surface-inverse));
  color: var(--puck-color-text-inverse);
  font-family: var(--puck-font-family);
  min-height: 26px;
}
._ActionBar-label_5vdfr_17 {
  color: var(--puck-actionbar-color-text, var(--puck-color-text-inverse));
  font-size: var(--puck-actionbar-font-size, var(--puck-font-size-xxxs));
  opacity: var(--puck-actionbar-opacity-text, var(--puck-opacity-text-inverse));
  font-weight: var(--puck-font-weight-medium);
  padding-inline-start: var(--puck-space-2);
  padding-inline-end: var(--puck-space-2);
  margin-inline-start: var(--puck-space-1);
  margin-inline-end: var(--puck-space-1);
  text-overflow: ellipsis;
  white-space: nowrap;
}
._ActionBarAction_5vdfr_30 + ._ActionBar-label_5vdfr_17 {
  padding-inline-start: 0;
}
._ActionBar-label_5vdfr_17 + ._ActionBarAction_5vdfr_30 {
  margin-inline-start: calc(var(--puck-space-1) * -1);
}
._ActionBar-group_5vdfr_38 {
  align-items: center;
  border-inline-start: var(--puck-border-width-hairline) solid var(--puck-actionbar-color-separator, var(--puck-color-border-inverse));
  display: flex;
  height: 100%;
  padding-inline-start: var(--puck-space-1);
  padding-inline-end: var(--puck-space-1);
}
._ActionBar-group_5vdfr_38:first-of-type {
  border-inline-start: 0;
}
._ActionBar-group_5vdfr_38:empty {
  display: none;
}
._ActionBarAction_5vdfr_30 {
  background: transparent;
  border: none;
  color: var(--puck-actionbar-color-text, var(--puck-color-text-inverse));
  cursor: pointer;
  padding: var(--puck-actionbar-action-space, 6px);
  margin-inline-start: var(--puck-space-1);
  margin-inline-end: var(--puck-space-1);
  border-radius: var(--puck-radius-m);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: var(--puck-actionbar-opacity-text, var(--puck-opacity-text-inverse));
  transition: color var(--puck-duration-fast) var(--puck-ease-exit), opacity var(--puck-duration-fast) var(--puck-ease-exit);
}
._ActionBarAction--disabled_5vdfr_74 {
  cursor: auto;
  color: var( --puck-actionbar-color-action-disabled, var(--puck-color-text-inverse) );
  opacity: var(--puck-actionbar-opacity-action-disabled, 0.54);
}
._ActionBarAction_5vdfr_30 svg {
  max-width: none !important;
}
._ActionBarAction_5vdfr_30:focus-visible {
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: calc(var(--puck-border-width-focus) * -1);
}
@media (hover: hover) and (pointer: fine) {
  ._ActionBarAction_5vdfr_30:hover:not(._ActionBarAction--disabled_5vdfr_74) {
    color: var( --puck-actionbar-color-action-hover, var(--puck-color-interactive-inverse-hover) );
    opacity: 1;
    transition: none;
  }
}
._ActionBarAction_5vdfr_30:active:not(._ActionBarAction--disabled_5vdfr_74),
._ActionBarAction--active_5vdfr_104 {
  color: var( --puck-actionbar-color-action-active, var(--puck-color-interactive-inverse-active) );
  opacity: 1;
  transition: none;
}
._ActionBar-group_5vdfr_38 * {
  margin: 0;
}
._ActionBar-separator_5vdfr_117 {
  background: var( --puck-actionbar-color-separator, var(--puck-color-border-inverse) );
  margin-inline: var(--puck-space-1);
  width: var( --puck-border-width-hairline );
  height: 100%;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/DraggableComponent/styles.module.css/#css-module-data */
._DraggableComponent_1627v_1 {
  position: absolute;
  pointer-events: none;
}
._DraggableComponent-overlayWrapper_1627v_6 {
  height: 100%;
  width: 100%;
  top: 0;
  position: absolute;
  pointer-events: none;
  box-sizing: border-box;
  z-index: 1;
}
._DraggableComponent-overlay_1627v_6 {
  cursor: pointer;
  height: 100%;
  outline: var( --puck-slot-component-border-width, var(--puck-border-width-focus) ) var( --puck-slot-component-color-overlay-border, var(--puck-color-selection-border) ) solid;
  outline-offset: calc(var(--puck-slot-component-border-width, var(--puck-border-width-focus)) * -1);
  width: 100%;
}
._DraggableComponent_1627v_1:focus-visible > ._DraggableComponent-overlayWrapper_1627v_6 {
  outline: var(--puck-border-width-regular) solid var(--puck-color-focus-ring);
}
._DraggableComponent-loadingOverlay_1627v_38 {
  background: var(--puck-color-surface);
  color: var(--puck-color-text);
  border-radius: var(--puck-radius-m);
  display: flex;
  padding: var(--puck-space-2);
  top: var(--puck-space-2);
  right: var(--puck-space-2);
  position: absolute;
  z-index: 1;
  pointer-events: all;
  box-sizing: border-box;
  opacity: 0.8;
  z-index: 1;
}
._DraggableComponent--hover_1627v_54 > ._DraggableComponent-overlayWrapper_1627v_6 > ._DraggableComponent-overlay_1627v_6 {
  background: var( --puck-slot-component-color-overlay, var(--puck-color-selection-bg) );
  outline: var( --puck-slot-component-border-width, var(--puck-border-width-focus) ) var( --puck-slot-component-color-overlay-border, var(--puck-color-selection-border) ) solid;
}
._DraggableComponent--isSelected_1627v_72 > ._DraggableComponent-overlayWrapper_1627v_6 > ._DraggableComponent-overlay_1627v_6 {
  outline-color: var( --puck-slot-component-color-border-selected, var(--puck-color-selection-border) );
}
._DraggableComponent_1627v_1:has(._DraggableComponent--hover_1627v_54 > ._DraggableComponent-overlayWrapper_1627v_6) > ._DraggableComponent-overlayWrapper_1627v_6 {
  display: none;
}
._DraggableComponent-actionsOverlay_1627v_89 {
  position: sticky;
  opacity: 0;
  pointer-events: none;
  z-index: 2;
}
._DraggableComponent--isSelected_1627v_72 ._DraggableComponent-actionsOverlay_1627v_89 {
  opacity: 1;
  pointer-events: auto;
}
._DraggableComponent-actions_1627v_89 {
  position: absolute;
  width: auto;
  cursor: grab;
  display: flex;
  box-sizing: border-box;
  transform-origin: right top;
  min-height: 36px;
}
._DraggableComponent-actionsAction_1627v_111 {
  height: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
  width: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Drawer/styles.module.css/#css-module-data */
._Drawer_1n90m_1 {
  display: flex;
  flex-direction: column;
  font-family: var(--puck-font-family);
  gap: var(--puck-space-3);
}
._Drawer-draggable_1n90m_8 {
  position: relative;
}
._Drawer-draggableBg_1n90m_12 {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  pointer-events: none;
  z-index: -1;
}
._DrawerItem-draggable_1n90m_22 {
  background: var(--puck-drawer-item-color-bg, var(--puck-color-surface));
  color: var(--puck-drawer-item-color-text, var(--puck-color-text));
  cursor: grab;
  padding: var(--puck-drawer-item-space, var(--puck-space-3));
  display: flex;
  border: var(--puck-drawer-item-border-width, var(--puck-border-width-regular)) var(--puck-drawer-item-color-border, var(--puck-color-border)) solid;
  border-radius: var(--puck-drawer-item-radius, var(--puck-radius-m));
  font-size: var(--puck-drawer-item-font-size, var(--puck-font-size-xxs));
  justify-content: space-between;
  align-items: center;
  transition: background-color var(--puck-duration-fast) var(--puck-ease-exit), color var(--puck-duration-fast) var(--puck-ease-exit);
}
._DrawerItem--disabled_1n90m_38 ._DrawerItem-draggable_1n90m_22 {
  background: var(--puck-color-surface-muted);
  color: var(--puck-color-text-muted);
  cursor: not-allowed;
}
._DrawerItem_1n90m_22:focus-visible {
  outline: 0;
}
._Drawer_1n90m_1:not(._Drawer--isDraggingFrom_1n90m_48) ._DrawerItem_1n90m_22:focus-visible ._DrawerItem-draggable_1n90m_22 {
  border-radius: var(--puck-radius-m);
  outline: var(--puck-border-width-focus) solid var(--puck-color-focus-ring);
  outline-offset: var(--puck-border-width-focus);
}
@media (hover: hover) and (pointer: fine) {
  ._Drawer_1n90m_1:not(._Drawer--isDraggingFrom_1n90m_48) ._DrawerItem_1n90m_22:not(._DrawerItem--disabled_1n90m_38) ._DrawerItem-draggable_1n90m_22:hover {
    background-color: var( --puck-drawer-item-color-bg-hover, var(--puck-color-interactive-soft-hover) );
    color: var( --puck-drawer-item-color-text-hover, var(--puck-color-interactive) );
    transition: none;
  }
}
._DrawerItem-name_1n90m_72 {
  overflow-x: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/DropZone/styles.module.css/#css-module-data */
._DropZone_wc2ks_1 {
  position: relative;
  height: 100%;
  min-height: var(--puck-slot-min-empty-height);
  outline-offset: calc(var(--puck-slot-border-width, var(--puck-border-width-focus)) * -1);
  width: 100%;
}
._DropZone--hasChildren_wc2ks_11 {
  min-height: 0;
}
._DropZone_wc2ks_1:empty {
  min-height: var(--puck-slot-min-empty-height);
}
[data-puck-entry]:not([data-puck-dragging]) ._DropZone_wc2ks_1 {
  transition: min-height var(--puck-duration-medium) var(--puck-ease-exit);
}
._DropZone--isAreaSelected_wc2ks_24,
._DropZone--hoveringOverArea_wc2ks_25:not(._DropZone--isRootZone_wc2ks_25) {
  background: var(--puck-slot-color-bg, var(--puck-color-selection-bg));
  outline: var(--puck-slot-border-width, var(--puck-border-width-focus)) var(--puck-slot-border-style, dashed) var(--puck-slot-color-border, var(--puck-color-selection-border));
}
._DropZone_wc2ks_1:empty {
  background: var(--puck-slot-color-bg, var(--puck-color-selection-bg));
  outline: var(--puck-slot-border-width, var(--puck-border-width-focus)) var(--puck-slot-border-style, dashed) var(--puck-slot-color-border, var(--puck-color-selection-border));
}
._DropZone-item_wc2ks_39 {
  position: relative;
}
._DropZone-linePlaceholder_wc2ks_43 {
  background: var( --puck-slot-component-color-placeholder, var(--puck-color-line-placeholder) );
  border-radius: calc(var(--puck-line-placeholder-width, 2px) / 2);
  pointer-events: none;
  position: absolute;
  z-index: 1;
}
._DropZone-hitbox_wc2ks_55 {
  position: absolute;
  bottom: calc(var(--puck-space-3) * -1);
  height: var(--puck-space-5);
  width: 100%;
  z-index: 1;
}
[data-puck-dragging] ._DropZone--isEnabled_wc2ks_63 {
  outline: var(--puck-slot-border-width, var(--puck-border-width-focus)) var(--puck-slot-border-style, dashed) var(--puck-slot-color-border, var(--puck-color-selection-border));
}
._DropZone_wc2ks_1 > *:not([data-puck-component]):not([data-puck-line-placeholder]) {
  opacity: 0;
}
body:has(._DropZone--isAnimating_wc2ks_74:empty) [data-puck-overlay] {
  opacity: 0 !important;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/InlineTextField/styles.module.css/#css-module-data */
._InlineTextField_104qp_1 {
  cursor: text;
  display: inline-block;
  white-space: pre-wrap;
  text-decoration: inherit;
}
[data-dnd-dragging] ._InlineTextField_104qp_1 {
  cursor: none;
  caret-color: transparent;
}
[data-dnd-dragging] ._InlineTextField_104qp_1::selection {
  display: none;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/Loader/styles.module.css/#css-module-data */
@keyframes _loader-animation_1w5zn_1 {
  0% {
    transform: rotate(0deg) scale(1);
  }
  50% {
    transform: rotate(180deg) scale(0.8);
  }
  100% {
    transform: rotate(360deg) scale(1);
  }
}
._Loader_1w5zn_13 {
  background: transparent;
  border-radius: var(--puck-radius-round);
  border: var(--puck-border-width-focus) solid currentColor;
  border-bottom-color: transparent;
  display: inline-block;
  animation: _loader-animation_1w5zn_1 1s 0s infinite linear;
  animation-fill-mode: both;
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/RichTextMenu/styles.module.css/#css-module-data */
._RichTextMenu_1ve2j_1 {
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
}
._RichTextMenu--form_1ve2j_7 {
  border-top-left-radius: var(--puck-field-radius, var(--puck-radius-m));
  border-top-right-radius: var(--puck-field-radius, var(--puck-radius-m));
  padding: var(--puck-field-richtext-menu-space-y, 6px) var(--puck-field-richtext-menu-space-x, 6px);
  background-color: var( --puck-field-richtext-menu-color-bg, var(--puck-color-surface-subtle) );
  position: relative;
  scrollbar-width: none;
  overflow-x: auto;
}
._RichTextMenu-group_1ve2j_21 {
  display: flex;
  align-items: space-between;
  flex-direction: row;
  flex-wrap: nowrap;
  padding-inline: 6px;
  gap: 2px;
  position: relative;
}
._RichTextMenu-group_1ve2j_21:first-of-type {
  padding-left: 0;
}
._RichTextMenu-group_1ve2j_21:last-of-type {
  padding-right: 0;
}
._RichTextMenu--inline_1ve2j_39 ._RichTextMenu-group_1ve2j_21 {
  color: var(--puck-color-text-inverse);
  gap: 0px;
  flex-wrap: nowrap;
}
._RichTextMenu-group_1ve2j_21 + ._RichTextMenu-group_1ve2j_21 {
  border-left: var(--puck-border-width-regular) solid var( --puck-field-richtext-menu-color-separator, var(--puck-color-border-muted) );
}
._RichTextMenu--inline_1ve2j_39 ._RichTextMenu-group_1ve2j_21 + ._RichTextMenu-group_1ve2j_21 {
  border-left: var(--puck-border-width-hairline) solid var(--puck-color-border-inverse);
}

/* css-module:/home/runner/work/puck/puck/packages/core/components/RichTextMenu/components/Control/styles.module.css/#css-module-data */
._Control_id4pm_1 .lucide {
  height: var(--puck-icon-size-m);
  width: var(--puck-icon-size-m);
}
._Control--inline_id4pm_6 .lucide {
  height: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
  width: var(--puck-actionbar-action-size, var(--puck-icon-size-s));
}

/* components/DraggableComponent/styles.css */
[data-puck-component] * {
  pointer-events: none;
  user-select: none;
  -webkit-user-select: none;
}
[data-puck-component] {
  cursor: grab;
  pointer-events: auto !important;
  user-select: none;
  -webkit-user-select: none;
}
[data-puck-dropzone] {
  pointer-events: auto !important;
}
[data-puck-disabled] {
  cursor: pointer;
}
[data-dnd-placeholder]:not([data-puck-line-drag] *) {
  background: var( --puck-slot-component-color-placeholder, var(--puck-color-azure-06) ) !important;
  border: none !important;
  color: transparent !important;
  opacity: 0.3 !important;
  outline: none !important;
  transition: none !important;
}
[data-dnd-placeholder]:not([data-puck-line-drag] *) *,
[data-dnd-placeholder]:not([data-puck-line-drag] *)::after,
[data-dnd-placeholder]:not([data-puck-line-drag] *)::before {
  opacity: 0 !important;
}
[data-puck-line-drag] [data-dnd-placeholder] {
  opacity: 0.4 !important;
  outline: none !important;
  transition: none !important;
}
[data-puck-line-drag] [data-dnd-dragging][data-puck-component] {
  opacity: 0.9 !important;
}
[data-dnd-dragging][data-puck-component] {
  pointer-events: none !important;
  outline: var( --puck-slot-component-border-width, var(--puck-border-width-focus) ) var(--puck-slot-component-color-border-dragging, var(--puck-color-azure-09)) solid !important;
  outline-offset: calc(var(--puck-slot-component-border-width, var(--puck-border-width-focus)) * -1) !important;
}
[data-dnd-dragging][data-puck-component] > :first-child {
  margin-top: 0 !important;
}
[data-dnd-dragging][data-puck-component] > :last-child {
  margin-bottom: 0 !important;
}

/* lib/overlay-portal/styles.css */
[data-puck-overlay-portal],
[data-puck-overlay-portal] * {
  pointer-events: auto !important;
}
[data-puck-entry][data-puck-dragging] [data-puck-overlay-portal],
[data-puck-entry][data-puck-dragging] [data-puck-overlay-portal] * {
  pointer-events: none !important;
}
[data-puck-entry][data-puck-preview-mode=edit] [data-puck-overlay-portal]:hover {
  outline: 2px var(--puck-color-azure-09, #cfdff0) dashed;
  outline-offset: 2px;
}
[data-puck-entry][data-puck-preview-mode=edit] [data-puck-overlay-portal]:focus-within {
  outline: 2px var(--puck-color-azure-07, #88b0da) dashed;
  outline-offset: 2px;
}`,Wy=`data-puck-style-source`,Gy=`puck`,Ky=`data-puck-style-id`,qy={uiDefault:`ui-default`,iframeInteractions:`iframe-styles`},Jy=new WeakMap,Yy=e=>{if(e)return e;if(!(typeof document>`u`))return document},Xy=e=>{let t=Jy.get(e);if(t)return t;let n=new Map;return Jy.set(e,n),n},Zy=(e,t,n=!1)=>{let r=e.head;if(r){if(t.parentElement!==r){n?r.prepend(t):r.append(t);return}n&&r.firstChild!==t&&r.prepend(t),!n&&r.lastChild!==t&&r.append(t)}},Qy=(e,t,n,r=!1)=>{let i=e.createElement(`style`);return i.setAttribute(Wy,Gy),i.setAttribute(Ky,t),i.textContent=n,Zy(e,i,r),i},$y=e=>e?.getAttribute(Wy)===Gy,eb=e=>{let t=Yy(e?.document);(0,I.useInsertionEffect)(()=>{if(!e||!t)return;let n=Xy(t),r=n.get(e.id);if(r)r.count+=1,r.el.textContent!==e.cssText&&(r.el.textContent=e.cssText),Zy(t,r.el,e.prepend);else{let r=Qy(t,e.id,e.cssText,e.prepend);n.set(e.id,{count:1,el:r})}return()=>{let t=n.get(e.id);t&&(--t.count,t.count<=0&&(t.el.remove(),n.delete(e.id)))}},[e?.cssText,e?.id,e?.prepend,e?.document,t])},tb=null,nb=()=>tb===null?typeof document>`u`?!1:(tb=getComputedStyle(document.documentElement).getPropertyValue(`--_puck-styles-loaded`).trim()!==``,tb):tb,rb=()=>{eb(nb()?null:{cssText:Hy,id:qy.uiDefault,prepend:!0}),(0,I.useEffect)(()=>{},[])},ib=e=>{eb(e?{cssText:Uy,document:e,id:qy.iframeInteractions}:null)},ab=`style, link[rel="stylesheet"]`,ob=`data-puck-style-mirror`,sb=e=>!e.matches(ab)||$y(e)?!1:e.tagName!==`STYLE`||!!e.innerHTML.trim(),cb=e=>{let t=[];return e.querySelectorAll(ab).forEach(e=>{sb(e)&&t.push(e)}),t},lb=e=>Array.from(document.styleSheets).find(t=>t.ownerNode.href===e.href),ub=e=>{if(e)try{return Array.from(e.cssRules).map(e=>e.cssText).join(``)}catch{console.warn(`Access to stylesheet %s is denied. Ignoring…`,e.href)}return``},db=(e,t)=>{let n=e.attributes;n?.length>0&&Array.from(n).forEach(e=>{t.setAttribute(e.name,e.value)})},fb=e=>setTimeout(e,0),pb=({children:e,debug:t=!1,onStylesLoaded:n=()=>null,syncHostStyles:r=!0})=>{let{document:i,window:a}=hb();return ib(i),(0,I.useEffect)(()=>{if(!a||!i)return()=>{};let e=[],o={},s=()=>{e.forEach(({mirror:e})=>{e.remove()}),e=[],Array.from(i.head.querySelectorAll(`[${ob}="true"]`)).forEach(e=>{e.remove()}),Object.keys(o).forEach(e=>{delete o[e]})},c=t=>e.findIndex(e=>e.original===t),l=(e,n=!1)=>b(null,null,function*(){let r;if(e.nodeName===`LINK`&&n){r=document.createElement(`style`),r.type=`text/css`;let n=lb(e);n||=(yield new Promise(t=>{let n=()=>{t(),e.removeEventListener(`load`,n)};e.addEventListener(`load`,n)}),lb(e));let i=ub(n);if(!i){t&&console.warn(`Tried to load styles for link element, but couldn't find them. Skipping...`);return}r.innerHTML=i,r.setAttribute(`data-href`,e.getAttribute(`href`))}else r=e.cloneNode(!0);return r.setAttribute(ob,`true`),r}),u=n=>b(null,null,function*(){let r=c(n);if(r>-1){t&&console.log(`Tried to add an element that was already mirrored. Updating instead...`),e[r].mirror.innerText=n.innerText;return}let a=yield l(n);if(!a)return;let s=(0,pm.default)(a.outerHTML);if(o[s]){t&&console.log(`iframe already contains element that is being mirrored. Skipping...`);return}o[s]=!0,i.head.append(a),e.push({original:n,mirror:a}),t&&console.log(`Added style node ${n.outerHTML}`)}),d=n=>{var r;let i=c(n);if(i===-1){t&&console.log(`Tried to remove an element that did not exist. Skipping...`);return}let a=(0,pm.default)(n.outerHTML);(r=e[i]?.mirror)==null||r.remove(),delete o[a],t&&console.log(`Removed style node ${n.outerHTML}`)},f=new MutationObserver(e=>{e.forEach(e=>{e.type===`childList`&&(e.addedNodes.forEach(e=>{if(e.nodeType===Node.TEXT_NODE||e.nodeType===Node.ELEMENT_NODE){let t=e.nodeType===Node.TEXT_NODE?e.parentElement:e;t&&sb(t)&&fb(()=>u(t))}}),e.removedNodes.forEach(e=>{if(e.nodeType===Node.TEXT_NODE||e.nodeType===Node.ELEMENT_NODE){let t=e.nodeType===Node.TEXT_NODE?e.parentElement:e;t&&t.matches(ab)&&!$y(t)&&fb(()=>d(t))}}))})});if(!r)return n(),()=>{f.disconnect(),s()};let p=a.parent.document,m=cb(p),h=[],g=0,_=p.getElementsByTagName(`html`)[0];db(_,i.documentElement);let v=p.getElementsByTagName(`body`)[0];return db(v,i.body),Promise.all(m.map((t,n)=>b(null,null,function*(){if(t.nodeName===`LINK`){let e=t.href;if(h.indexOf(e)>-1)return;h.push(e)}let n=yield l(t);if(n)return e.push({original:t,mirror:n}),n}))).then(e=>{let t=e.filter(e=>e!==void 0);t.forEach(e=>{e.onload=()=>{g+=1,g>=t.length&&n()},e.onerror=()=>{let r=e instanceof HTMLLinkElement?e.href:void 0;console.warn(`AutoFrame couldn't load a stylesheet${r?`: ${r}`:``}. This can happen if the parent document's stylesheet is blocked by the iframe's CSP, returns a non-2xx status, or fails to reach the network.`),g+=1,g>=t.length&&n()}}),i.head.querySelectorAll(`[${ob}="true"]`).forEach(e=>{e.remove()}),i.head.append(...t),t.forEach(e=>{e.nodeName===`STYLE`&&(g+=1)}),g>=t.length&&n(),f.observe(p.head,{childList:!0,subtree:!0}),t.forEach(e=>{let t=(0,pm.default)(e.outerHTML);o[t]=!0})}),()=>{f.disconnect(),s()}},[r]),(0,L.jsx)(L.Fragment,{children:e})},mb=(0,I.createContext)({}),hb=()=>(0,I.useContext)(mb);function gb(e){var t=e,{children:n,className:r,debug:i,id:a,onReady:o=()=>{},onNotReady:s=()=>{},frameRef:c,syncHostStyles:l=!0}=t,u=S(t,[`children`,`className`,`debug`,`id`,`onReady`,`onNotReady`,`frameRef`,`syncHostStyles`]);let[d,f]=(0,I.useState)(!1),[p,m]=(0,I.useState)({}),[h,g]=(0,I.useState)(),[_,b]=(0,I.useState)(!1);return(0,I.useEffect)(()=>{d&&b(!l)},[d,l]),(0,I.useEffect)(()=>{if(c.current){let e=c.current.contentDocument,t=c.current.contentWindow;m({document:e||void 0,window:t||void 0}),g(c.current.contentDocument?.getElementById(`frame-root`)),e&&t&&_?o():s()}},[c,d,_]),(0,L.jsx)(`iframe`,y(v({},u),{className:r,id:a,srcDoc:`<!DOCTYPE html><html><head></head><body><div id="frame-root" data-puck-entry></div></body></html>`,ref:c,onLoad:()=>{f(!0)},children:(0,L.jsx)(mb.Provider,{value:p,children:d&&h&&(0,L.jsx)(pb,{debug:i,onStylesLoaded:()=>b(!0),syncHostStyles:l,children:(0,md.createPortal)(n,h)})})}))}gb.displayName=`AutoFrame`;var _b=gb;x();var vb=wt(U_),yb=(0,I.memo)(()=>{let e=F(Ct(e=>e.state.indexes.nodes.root?.flatData.props)),t=F(e=>e.config),n=F(e=>e.metadata),r=x_(t,(0,I.useMemo)(()=>{let t=Te({props:e??{}});return ve(t)},[e]),vb),i=(0,I.useMemo)(()=>y(v({},r),{children:(0,L.jsx)(Y_,{zone:Ce}),puck:{renderDropZone:Y_,isEditing:!0,dragRef:null,metadata:n},editMode:!0}),[r,n]),a=Mt(t.root?.fields??{},i);return t.root?.render?t.root?.render(y(v(v({},i),a),{id:`puck-root`})):(0,L.jsx)(L.Fragment,{children:i.children})});yb.displayName=`EditorPage`;var bb=yb;x();var xb=C(`PuckPreview`,{PuckPreview:`_PuckPreview_zbic3_1`,"PuckPreview-frame":`_PuckPreview-frame_zbic3_6`}),Sb=e=>{let t=F(e=>e.status);(0,I.useEffect)(()=>{if(e.current&&t===`READY`){let t=e.current,n=e=>{let n=new Mg(`pointermove`,y(v({},e),{bubbles:!0,cancelable:!1,clientX:e.clientX,clientY:e.clientY,pointerId:e.pointerId,pointerType:e.pointerType,isPrimary:e.isPrimary,originalTarget:e.target}));t.dispatchEvent(n)},r=()=>{var e;i(),(e=t.contentDocument)==null||e.addEventListener(`pointermove`,n,{capture:!0})},i=()=>{var e;(e=t.contentDocument)==null||e.removeEventListener(`pointermove`,n)};return r(),()=>{i()}}},[t])},Cb=e=>{let t=F(e=>e.state.ui.previewMode),n=F(e=>e.status),r=F(e=>e.iframe.enabled);(0,I.useEffect)(()=>{(r?(e.current?.contentDocument)?.querySelector(`[data-puck-entry]`):e.current)?.setAttribute(`data-puck-preview-mode`,t)},[t,n,r])},wb=({id:e=`puck-preview`})=>{let t=F(e=>e.dispatch),n=F(e=>e.config),r=F(e=>e.setStatus),i=F(e=>e.iframe),a=F(e=>e.overrides),o=F(e=>e.metadata),s=F(e=>e.state.ui.previewMode===`edit`?null:e.state.data),c=(0,I.useMemo)(()=>a.iframe,[a]),l=(0,I.useRef)(null);Sb(l),Cb(l);let u=s?(0,L.jsx)(Q_,{data:s,config:n,metadata:o}):(0,L.jsx)(bb,{});return(0,I.useEffect)(()=>{i.enabled||r(`READY`)},[i.enabled]),(0,L.jsx)(`div`,{className:xb(),id:e,"data-puck-preview":!0,onClick:e=>{let n=e.target;!n.hasAttribute(`data-puck-component`)&&!n.hasAttribute(`data-puck-dropzone`)&&t({type:`setUi`,ui:{itemSelector:null}})},children:i.enabled?(0,L.jsx)(_b,{id:`preview-frame`,className:xb(`frame`),"data-rfd-iframe":!0,syncHostStyles:i.syncHostStyles,onReady:()=>{r(`READY`)},onNotReady:()=>{r(`MOUNTED`)},frameRef:l,children:(0,L.jsx)(mb.Consumer,{children:({document:e})=>c?(0,L.jsx)(c,{document:e,children:u}):u})}):(0,L.jsx)(`div`,{id:`preview-frame`,className:xb(`frame`),ref:l,"data-puck-entry":!0,children:u})})};x(),x();var Tb=({overrides:e,plugins:t})=>{let n=v({},e);return t?.forEach(e=>{e.overrides&&Object.keys(e.overrides).forEach(t=>{let r=t;if(!e.overrides?.[r])return;if(r===`fieldTypes`){let t=e.overrides.fieldTypes;Object.keys(t).forEach(e=>{n.fieldTypes=n.fieldTypes||{};let r=n.fieldTypes[e],i=n=>t[e](y(v({},n),{children:r?r(n):n.children}));n.fieldTypes[e]=i});return}let i=n[r];n[r]=t=>e.overrides[r](y(v({},t),{children:i?i(t):t.children}))})}),n},Eb=({overrides:e,plugins:t})=>(0,I.useMemo)(()=>Tb({overrides:e,plugins:t}),[t,e]);x(),x();var Db={Puck:`_Puck_tzaxg_19`,"Puck-portal":`_Puck-portal_tzaxg_31`,PuckLayout:`_PuckLayout_tzaxg_36`,"PuckLayout-inner":`_PuckLayout-inner_tzaxg_40`,"Puck--hidePlugins":`_Puck--hidePlugins_tzaxg_73`,"PuckLayout--mounted":`_PuckLayout--mounted_tzaxg_78`,"PuckLayout--mobilePanelHeightToggle":`_PuckLayout--mobilePanelHeightToggle_tzaxg_82`,"PuckLayout--leftSideBarVisible":`_PuckLayout--leftSideBarVisible_tzaxg_82`,"PuckLayout--isExpanded":`_PuckLayout--isExpanded_tzaxg_90`,"PuckLayout--mobilePanelHeightMinContent":`_PuckLayout--mobilePanelHeightMinContent_tzaxg_110`,"PuckLayout--rightSideBarVisible":`_PuckLayout--rightSideBarVisible_tzaxg_137`,"PuckLayout-mounted":`_PuckLayout-mounted_tzaxg_156`,"PuckLayout-nav":`_PuckLayout-nav_tzaxg_197`,"PuckLayout-header":`_PuckLayout-header_tzaxg_217`,PuckPluginTab:`_PuckPluginTab_tzaxg_231`,"PuckPluginTab--visible":`_PuckPluginTab--visible_tzaxg_237`,"PuckPluginTab-body":`_PuckPluginTab-body_tzaxg_243`};x();var Ob=({children:e})=>(0,L.jsx)(L.Fragment,{children:e});x();var kb=()=>{let e=N(),t=(0,I.useCallback)(()=>{let t=e.getState().dispatch;t({type:`setUi`,ui:e=>({previewMode:e.previewMode===`edit`?`interactive`:`edit`})})},[e]);ct({meta:!0,i:!0},t),ct({ctrl:!0,i:!0},t)};x(),x(),x();var Ab=C(`MenuBar`,{MenuBar:`_MenuBar_1hxnj_1`,"MenuBar--menuOpen":`_MenuBar--menuOpen_1hxnj_14`,"MenuBar-inner":`_MenuBar-inner_1hxnj_29`,"MenuBar-history":`_MenuBar-history_1hxnj_45`});function jb({menuOpen:e=!1,renderHeaderActions:t,setMenuOpen:n}){let r=F(e=>e.history.back),i=F(e=>e.history.forward),a=F(e=>e.history.hasFuture()),o=F(e=>e.history.hasPast()),s=P(`header-undo`),c=P(`header-redo`);return(0,L.jsx)(`div`,{className:Ab({menuOpen:e}),onClick:e=>{let t=e.target;window.matchMedia(`(min-width: 638px)`).matches||t.tagName===`A`&&t.getAttribute(`href`)?.startsWith(`#`)&&n(!1)},children:(0,L.jsxs)(`div`,{className:Ab(`inner`),children:[(0,L.jsxs)(`div`,{className:Ab(`history`),children:[(0,L.jsx)(He,{type:`button`,title:s,disabled:!o,onClick:r,children:(0,L.jsx)(Ye,{size:21})}),(0,L.jsx)(He,{type:`button`,title:c,disabled:!a,onClick:i,children:(0,L.jsx)(se,{size:21})})]}),(0,L.jsx)(L.Fragment,{children:t&&t()})]})})}x();var Mb=C(`PuckHeader`,{PuckHeader:`_PuckHeader_c2nei_1`,"PuckHeader--hidePlugins":`_PuckHeader--hidePlugins_c2nei_21`,"PuckHeader-inner":`_PuckHeader-inner_c2nei_26`,"PuckHeader-toggle":`_PuckHeader-toggle_c2nei_46`,"PuckHeader-rightSideBarToggle":`_PuckHeader-rightSideBarToggle_c2nei_52`,"PuckHeader-leftSideBarToggle":`_PuckHeader-leftSideBarToggle_c2nei_53`,"PuckHeader-title":`_PuckHeader-title_c2nei_64`,"PuckHeader-path":`_PuckHeader-path_c2nei_68`,"PuckHeader-tools":`_PuckHeader-tools_c2nei_75`,"PuckHeader-menuButton":`_PuckHeader-menuButton_c2nei_81`,"PuckHeader--menuOpen":`_PuckHeader--menuOpen_c2nei_86`}),Nb=(0,I.memo)(({hidePlugins:e})=>{let{onPublish:t,renderHeader:n,renderHeaderActions:r,headerTitle:i,headerPath:a,iframe:o}=xx(),s=F(e=>e.dispatch),c=N(),l=(0,I.useMemo)(()=>n?(console.warn("`renderHeader` is deprecated. Please use `overrides.header` and the `usePuck` hook instead"),e=>{var t=e,{actions:r}=t,i=S(t,[`actions`]);let a=n,o=F(e=>e.state);return(0,L.jsx)(a,y(v({},i),{dispatch:s,state:o,children:r}))}):Ob,[n]),u=(0,I.useMemo)(()=>r?(console.warn("`renderHeaderActions` is deprecated. Please use `overrides.headerActions` and the `usePuck` hook instead."),e=>{let t=r,n=F(e=>e.state);return(0,L.jsx)(t,y(v({},e),{dispatch:s,state:n}))}):Ob,[r]),d=F(e=>e.overrides.header||l),f=F(e=>e.overrides.headerActions||u),[p,m]=(0,I.useState)(!1),h=F(e=>(e.state.indexes.nodes.root?.data).props.title??``),g=F(e=>e.state.ui.leftSideBarVisible),_=F(e=>e.state.ui.rightSideBarVisible),b=(0,I.useCallback)(e=>{let t=window.matchMedia(`(min-width: 638px)`).matches,n=e===`left`?g:_,r=e===`left`?`rightSideBarVisible`:`leftSideBarVisible`;s({type:`setUi`,ui:v({[`${e}SideBarVisible`]:!n},t?{}:{[r]:!1})})},[s,g,_]),x=P(`header-publish`),C=P(`label-page`),w=P(`header-toggle-leftsidebar`),T=P(`header-toggle-rightsidebar`),E=P(`header-toggle-menubar`);return(0,L.jsx)(d,{actions:(0,L.jsx)(L.Fragment,{children:(0,L.jsx)(f,{children:(0,L.jsx)(xm,{onClick:()=>{let e=c.getState().state.data;t&&t(e)},icon:(0,L.jsx)(st,{size:`14px`}),children:x})})}),children:(0,L.jsx)(`header`,{className:Mb({leftSideBarVisible:g,rightSideBarVisible:_,hidePlugins:e}),children:(0,L.jsxs)(`div`,{className:Mb(`inner`),children:[(0,L.jsxs)(`div`,{className:Mb(`toggle`),children:[(0,L.jsx)(`div`,{className:Mb(`leftSideBarToggle`),children:(0,L.jsx)(He,{type:`button`,onClick:()=>{b(`left`)},title:w,children:(0,L.jsx)(xe,{focusable:`false`})})}),(0,L.jsx)(`div`,{className:Mb(`rightSideBarToggle`),children:(0,L.jsx)(He,{type:`button`,onClick:()=>{b(`right`)},title:T,children:(0,L.jsx)(we,{focusable:`false`})})})]}),(0,L.jsx)(`div`,{className:Mb(`title`),children:(0,L.jsxs)(xh,{rank:`2`,size:`xs`,children:[i||h||C,a&&(0,L.jsxs)(L.Fragment,{children:[` `,(0,L.jsx)(`code`,{className:Mb(`path`),children:a})]})]})}),(0,L.jsxs)(`div`,{className:Mb(`tools`),children:[(0,L.jsx)(`div`,{className:Mb(`menuButton`),children:(0,L.jsx)(He,{type:`button`,onClick:()=>m(!p),title:E,children:p?(0,L.jsx)(tt,{focusable:`false`}):(0,L.jsx)(Ae,{focusable:`false`})})}),(0,L.jsx)(jb,{dispatch:s,onPublish:t,menuOpen:p,renderHeaderActions:()=>(0,L.jsx)(f,{children:(0,L.jsx)(xm,{onClick:()=>{let e=c.getState().state.data;t&&t(e)},icon:(0,L.jsx)(st,{size:`14px`}),children:x})}),setMenuOpen:m})]})]})})})});x(),x();var Pb=C(`SidebarSection`,{SidebarSection:`_SidebarSection_1uv88_1`,"SidebarSection-title":`_SidebarSection-title_1uv88_12`,"SidebarSection--noBorderTop":`_SidebarSection--noBorderTop_1uv88_20`,"SidebarSection-content":`_SidebarSection-content_1uv88_24`,"SidebarSection-breadcrumbLabel":`_SidebarSection-breadcrumbLabel_1uv88_33`,"SidebarSection-breadcrumbs":`_SidebarSection-breadcrumbs_1uv88_62`,"SidebarSection-breadcrumb":`_SidebarSection-breadcrumb_1uv88_33`,"SidebarSection-heading":`_SidebarSection-heading_1uv88_74`,"SidebarSection-loadingOverlay":`_SidebarSection-loadingOverlay_1uv88_78`}),Fb=({children:e,title:t,background:n,showBreadcrumbs:r,noBorderTop:i,isLoading:a})=>(0,L.jsxs)(`div`,{className:Pb({noBorderTop:i}),style:{background:n},children:[(0,L.jsx)(`div`,{className:Pb(`title`),children:(0,L.jsxs)(`div`,{className:Pb(`breadcrumbs`),children:[r&&(0,L.jsx)(My,{}),(0,L.jsx)(`div`,{className:Pb(`heading`),children:(0,L.jsx)(xh,{rank:`2`,size:`xs`,children:t})})]})}),(0,L.jsx)(`div`,{className:Pb(`content`),children:e}),a&&(0,L.jsx)(`div`,{className:Pb(`loadingOverlay`),children:(0,L.jsx)(ae,{size:32})})]});x(),x(),x();var Ib={ViewportControls:`_ViewportControls_v26yb_1`,"ViewportControls--fullScreen":`_ViewportControls--fullScreen_v26yb_5`,"ViewportControls-toggleButton":`_ViewportControls-toggleButton_v26yb_14`,"ViewportControls-actions":`_ViewportControls-actions_v26yb_39`,"ViewportControls-actionsInner":`_ViewportControls-actionsInner_v26yb_43`,"ViewportControls--isExpanded":`_ViewportControls--isExpanded_v26yb_67`,"ViewportControls-divider":`_ViewportControls-divider_v26yb_72`,"ViewportControls-zoomSelect":`_ViewportControls-zoomSelect_v26yb_79`,"ViewportControls-zoom":`_ViewportControls-zoom_v26yb_79`,"ViewportButton-inner":`_ViewportButton-inner_v26yb_110`,"ViewportButton--isActive":`_ViewportButton--isActive_v26yb_118`},Lb={Smartphone:(0,L.jsx)(ge,{size:16}),Tablet:(0,L.jsx)(et,{size:16}),Monitor:(0,L.jsx)(re,{size:16}),FullWidth:(0,L.jsx)(rt,{size:16})},Rb=C(`ViewportControls`,Ib),zb=C(`ViewportButton`,Ib),Bb=({children:e,title:t,onClick:n,isActive:r,disabled:i})=>(0,L.jsx)(`span`,{className:zb({isActive:r}),suppressHydrationWarning:!0,children:(0,L.jsx)(He,{type:`button`,title:t,disabled:i||r,onClick:n,suppressHydrationWarning:!0,children:(0,L.jsx)(`span`,{className:zb(`inner`),children:e})})}),Vb=[{label:`25%`,value:.25},{label:`50%`,value:.5},{label:`75%`,value:.75},{label:`100%`,value:1},{label:`125%`,value:1.25},{label:`150%`,value:1.5},{label:`200%`,value:2}],Hb=({viewport:e,isActive:t,onClick:n})=>{let r=P(`viewport-switch`,{label:e.label??``}),i=P(`viewport-switch-default`);return(0,L.jsx)(Bb,{title:e.label?r:i,onClick:n,isActive:t,children:typeof e.icon==`string`?Lb[e.icon]||e.icon:e.icon||Lb.Smartphone})},Ub=({autoZoom:e,zoom:t,onViewportChange:n,onZoom:r,fullScreen:i})=>{let a=F(e=>e.viewports),o=F(e=>e.state.ui.viewports),s=Vb.find(t=>t.value===e),c=P(`viewport-zoom-auto`,{zoom:(e*100).toFixed(0)}),l=(0,I.useMemo)(()=>[...Vb,...s?[]:[{value:e,label:c}]].filter(t=>t.value<=e).sort((e,t)=>e.value>t.value?1:-1),[e,c]),[u,d]=(0,I.useState)(o.current.width);(0,I.useEffect)(()=>{d(o.current.width)},[o.current]);let[f,p]=(0,I.useState)(!1),m=P(`viewport-zoom-out`),h=P(`viewport-zoom-in`),g=P(`viewport-toggle-menu`);return(0,L.jsxs)(`div`,{className:Rb({isExpanded:f,fullScreen:i}),suppressHydrationWarning:!0,children:[(0,L.jsx)(`div`,{className:Rb(`actions`),children:(0,L.jsxs)(`div`,{className:Rb(`actionsInner`),children:[a.map((e,t)=>(0,L.jsx)(Hb,{viewport:e,onClick:()=>{d(e.width),n(e)},isActive:u===e.width},t)),(0,L.jsx)(`div`,{className:Rb(`divider`)}),(0,L.jsx)(Bb,{title:m,disabled:t<=l[0]?.value,onClick:e=>{e.stopPropagation(),r(l[Math.max(l.findIndex(e=>e.value===t)-1,0)].value)},children:(0,L.jsx)(Ge,{size:16})}),(0,L.jsx)(Bb,{title:h,disabled:t>=l[l.length-1]?.value,onClick:e=>{e.stopPropagation(),r(l[Math.min(l.findIndex(e=>e.value===t)+1,l.length-1)].value)},children:(0,L.jsx)(je,{size:16})}),(0,L.jsxs)(`div`,{className:Rb(`zoom`),children:[(0,L.jsx)(`div`,{className:Rb(`divider`)}),(0,L.jsx)(`select`,{className:Rb(`zoomSelect`),value:t.toString(),onClick:e=>{e.stopPropagation()},onChange:e=>{r(parseFloat(e.currentTarget.value))},children:l.map(e=>(0,L.jsx)(`option`,{value:e.value,label:e.label},e.label))})]})]})}),(0,L.jsx)(`button`,{className:Rb(`toggleButton`),title:g,onClick:()=>p(e=>!e),children:f?(0,L.jsx)($e,{size:16}):(0,L.jsx)(re,{size:16})})]})};x();var Wb={PuckCanvas:`_PuckCanvas_zw9iy_1`,"PuckCanvas-controls":`_PuckCanvas-controls_zw9iy_18`,"PuckCanvas--fullScreen":`_PuckCanvas--fullScreen_zw9iy_23`,"PuckCanvas-inner":`_PuckCanvas-inner_zw9iy_34`,"PuckCanvas-root":`_PuckCanvas-root_zw9iy_43`,"PuckCanvas--ready":`_PuckCanvas--ready_zw9iy_68`,"PuckCanvas-loader":`_PuckCanvas-loader_zw9iy_73`,"PuckCanvas--showLoader":`_PuckCanvas--showLoader_zw9iy_84`};x();var Gb=(0,I.createContext)(null),Kb=({children:e})=>{let t=(0,I.useRef)(null),n=(0,I.useMemo)(()=>({frameRef:t}),[]);return(0,L.jsx)(Gb.Provider,{value:n,children:e})},qb=()=>{let e=(0,I.useContext)(Gb);if(e===null)throw Error(`useCanvasFrame must be used within a FrameProvider`);return e},Jb=C(`PuckCanvas`,Wb),Yb=!0,Xb=150,Zb=()=>{let{frameRef:e}=qb(),t=be(e),{viewports:n=Ue,ui:r}=xx(),{dispatch:i,overrides:a,setUi:o,zoomConfig:s,setZoomConfig:c,status:l,iframe:u,_experimentalFullScreenCanvas:d}=F(Ct(e=>({dispatch:e.dispatch,overrides:e.overrides,setUi:e.setUi,zoomConfig:e.zoomConfig,setZoomConfig:e.setZoomConfig,status:e.status,iframe:e.iframe,_experimentalFullScreenCanvas:e._experimentalFullScreenCanvas}))),{leftSideBarVisible:f,rightSideBarVisible:p,leftSideBarWidth:m,rightSideBarWidth:h,viewports:g}=F(Ct(e=>({leftSideBarVisible:e.state.ui.leftSideBarVisible,rightSideBarVisible:e.state.ui.rightSideBarVisible,leftSideBarWidth:e.state.ui.leftSideBarWidth,rightSideBarWidth:e.state.ui.rightSideBarWidth,viewports:e.state.ui.viewports}))),[_,b]=(0,I.useState)(!1),x=(0,I.useRef)(!1),S=(0,I.useMemo)(()=>({children:e})=>(0,L.jsx)(L.Fragment,{children:e}),[]),C=(0,I.useMemo)(()=>a.preview||S,[a]),w=(0,I.useCallback)(()=>{if(e.current){let t=e.current,n=Fe(t);return{width:n.contentBox.width,height:n.contentBox.height}}return{width:0,height:0}},[e]);(0,I.useEffect)(()=>{t()},[e,f,p,m,h,g]),(0,I.useEffect)(()=>{let{height:e}=w();g.current.height===`auto`&&c(y(v({},s),{rootHeight:e/s.zoom}))},[s.zoom,w,c]),(0,I.useEffect)(()=>{Yb&&t()},[g.current.width,g]),(0,I.useEffect)(()=>{if(!e.current)return;let n=new ResizeObserver(()=>{x.current||t()});return n.observe(e.current),()=>{n.disconnect()}},[e.current]);let[T,E]=(0,I.useState)(!1);(0,I.useEffect)(()=>{setTimeout(()=>{E(!0)},500)},[]);let D=N();return(0,I.useEffect)(()=>{if(typeof window>`u`||r?.viewports?.current)return;let t=window.innerWidth,i=e.current?.getBoundingClientRect().width;if(!t||!i||n.length===0)return;let a=Object.values(n).find(e=>e.width===`100%`),o=!!a,s=Object.entries(n).filter(([e,t])=>t.width!==`100%`).map(([e,n])=>({key:e,diff:Math.abs(t-(typeof n.width==`string`?t:n.width)),value:n})).sort((e,t)=>e.diff>t.diff?1:-1)[0].value;if(s.width<i&&o&&(s=a),u.enabled){let e=D.getState(),t={state:y(v({},e.state),{ui:y(v({},e.state.ui),{viewports:y(v({},e.state.ui.viewports),{current:y(v({},e.state.ui.viewports.current),{height:s?.height||`auto`,width:s?.width})})})})},n=e.history;e.history.histories.length===1&&(n=y(v({},n),{histories:[t]})),D.setState(y(v({},t),{history:n}))}},[n,e.current,u,D,r?.viewports?.current]),(0,L.jsxs)(`div`,{className:Jb({ready:l===`READY`||!u.enabled||!u.waitForStyles,showLoader:T,fullScreen:d}),onClick:e=>{let t=e.target;!t.hasAttribute(`data-puck-component`)&&!t.hasAttribute(`data-puck-dropzone`)&&i({type:`setUi`,ui:{itemSelector:null},recordHistory:!1})},children:[g.controlsVisible&&u.enabled&&(0,L.jsx)(`div`,{className:Jb(`controls`),children:(0,L.jsx)(Ub,{fullScreen:d,autoZoom:s.autoZoom,zoom:s.zoom,onViewportChange:e=>{b(!0),x.current=!0;let n=y(v({},e),{height:e.height||`auto`,zoom:s.zoom}),r={viewports:y(v({},g),{current:n})};o(r),Yb&&t({viewports:y(v({},g),{current:n})})},onZoom:e=>{b(!0),x.current=!0,c(y(v({},s),{zoom:e}))}})}),(0,L.jsxs)(`div`,{className:Jb(`inner`),ref:e,children:[(0,L.jsx)(`div`,{className:Jb(`root`),style:{width:u.enabled?g.current.width:`100%`,height:s.rootHeight,transform:u.enabled?`scale(${s.zoom})`:void 0,transition:_?`width ${Xb}ms ease-out, height ${Xb}ms ease-out, transform ${Xb}ms ease-out`:``,overflow:u.enabled?void 0:`auto`},suppressHydrationWarning:!0,id:`puck-canvas-root`,onTransitionEnd:()=>{b(!1),x.current=!1},children:(0,L.jsx)(C,{children:(0,L.jsx)(wb,{})})}),(0,L.jsx)(`div`,{className:Jb(`loader`),children:(0,L.jsx)(ae,{size:24})})]})]})};x();function Qb(e,t){let[n,r]=(0,I.useState)(null),i=(0,I.useRef)(null),a=F(t=>e===`left`?t.state.ui.leftSideBarWidth:t.state.ui.rightSideBarWidth);return(0,I.useEffect)(()=>{if(typeof window<`u`&&!a)try{let n=localStorage.getItem(`puck-sidebar-widths`);if(n){let r=JSON.parse(n)[e];r&&t({type:`setUi`,ui:{[e===`left`?`leftSideBarWidth`:`rightSideBarWidth`]:r}})}}catch(t){console.error(`Failed to load ${e} sidebar width from localStorage`,t)}},[t,e,a]),(0,I.useEffect)(()=>{a!==void 0&&r(a)},[a]),{width:n,setWidth:r,sidebarRef:i,handleResizeEnd:(0,I.useCallback)(n=>{t({type:`setUi`,ui:{[e===`left`?`leftSideBarWidth`:`rightSideBarWidth`]:n}});let r={};try{let e=localStorage.getItem(`puck-sidebar-widths`);r=e?JSON.parse(e):{}}catch(t){console.error(`Failed to save ${e} sidebar width to localStorage`,t)}finally{localStorage.setItem(`puck-sidebar-widths`,JSON.stringify(y(v({},r),{[e]:n})))}window.dispatchEvent(new CustomEvent(`viewportchange`,{bubbles:!0,cancelable:!1}))},[t,e])}}x(),x(),x();var $b=C(`ResizeHandle`,{ResizeHandle:`_ResizeHandle_144bf_2`,"ResizeHandle--left":`_ResizeHandle--left_144bf_16`,"ResizeHandle--right":`_ResizeHandle--right_144bf_20`}),ex=({position:e,sidebarRef:t,onResize:n,onResizeEnd:r})=>{let{frameRef:i}=qb(),a=be(i),o=(0,I.useRef)(null),s=(0,I.useRef)(!1),c=(0,I.useRef)(0),l=(0,I.useRef)(0),u=(0,I.useCallback)(t=>{if(!s.current)return;let r=t.clientX-c.current,i=e===`left`?l.current+r:l.current-r;n(Math.max(192,i)),t.preventDefault()},[n,e]),d=(0,I.useCallback)(()=>{if(!s.current)return;s.current=!1,document.body.style.cursor=``,document.body.style.userSelect=``;let e=document.getElementById(`resize-overlay`);e&&document.body.removeChild(e),document.removeEventListener(`mousemove`,u),document.removeEventListener(`mouseup`,d),r(t.current?.getBoundingClientRect().width||0),a()},[r]),f=(0,I.useCallback)(e=>{s.current=!0,c.current=e.clientX,l.current=t.current?.getBoundingClientRect().width||0,document.body.style.cursor=`col-resize`,document.body.style.userSelect=`none`;let n=document.createElement(`div`);n.id=`resize-overlay`,n.setAttribute(`data-resize-overlay`,``),document.body.appendChild(n),document.addEventListener(`mousemove`,u),document.addEventListener(`mouseup`,d),e.preventDefault()},[e,u,d]);return(0,L.jsx)(`div`,{ref:o,className:$b({[e]:!0}),onMouseDown:f})};x();var tx=C(`Sidebar`,{Sidebar:`_Sidebar_16oed_1`,"Sidebar--isVisible":`_Sidebar--isVisible_16oed_10`,"Sidebar--left":`_Sidebar--left_16oed_14`,"Sidebar--right":`_Sidebar--right_16oed_34`,"Sidebar-resizeHandle":`_Sidebar-resizeHandle_16oed_51`}),nx=({position:e,sidebarRef:t,isVisible:n,onResize:r,onResizeEnd:i,children:a})=>(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(`div`,{ref:t,className:tx({[e]:!0,isVisible:n}),children:a}),(0,L.jsx)(`div`,{className:`${tx(`resizeHandle`)}`,children:(0,L.jsx)(ex,{position:e,sidebarRef:t,onResize:r,onResizeEnd:i})})]});x();var rx=e=>{let t=e;for(;t&&t!==document.body;){let e=window.getComputedStyle(t);if(e.display===`none`||e.visibility===`hidden`||e.opacity===`0`||t.getAttribute(`aria-hidden`)===`true`||t.hasAttribute(`hidden`))return!1;t=t.parentElement}return!0},ix=e=>{if(e?.defaultPrevented)return!0;let t=(e?.composedPath)?.call(e)[0]||e?.target||document.activeElement;if(t instanceof HTMLElement){let e=t.tagName.toLowerCase();if(e===`input`||e===`textarea`||e===`select`||t.isContentEditable)return!0;let n=t.getAttribute(`role`);if(n===`textbox`||n===`combobox`||n===`searchbox`||n===`listbox`||n===`grid`)return!0}let n=document.querySelector(`dialog[open], [aria-modal="true"], [role="dialog"], [role="alertdialog"]`);return!!(n&&rx(n))},ax=()=>{let e=N(),t=(0,I.useCallback)(t=>{if(ix(t))return!1;let{state:n,dispatch:r,permissions:i,selectedItem:a}=e.getState(),o=n.ui?.itemSelector;return!o?.zone||!a||!i.getPermissions({item:a}).delete||r({type:`remove`,index:o.index,zone:o.zone}),!0},[e]);ct({delete:!0},t),ct({backspace:!0},t)};x(),x();var ox={Nav:`_Nav_vll2r_1`,"Nav-list":`_Nav-list_vll2r_5`,"Nav-mobileActions":`_Nav-mobileActions_vll2r_23`,"NavItem-link":`_NavItem-link_vll2r_39`,NavItem:`_NavItem_vll2r_39`,"NavItem-linkIcon":`_NavItem-linkIcon_vll2r_90`,"NavItem--active":`_NavItem--active_vll2r_100`,"NavItem--mobileOnly":`_NavItem--mobileOnly_vll2r_136`,"NavItem--desktopOnly":`_NavItem--desktopOnly_vll2r_141`},sx=C(`Nav`,ox),cx=C(`NavItem`,ox),lx=({label:e,icon:t,onClick:n,isActive:r,mobileOnly:i,desktopOnly:a})=>(0,L.jsx)(`li`,{className:cx({active:r,mobileOnly:i,desktopOnly:a}),children:n&&(0,L.jsxs)(`div`,{className:cx(`link`),onClick:n,children:[t&&(0,L.jsx)(`span`,{className:cx(`linkIcon`),children:t}),(0,L.jsx)(`span`,{className:cx(`linkLabel`),children:e})]})}),ux=({items:e,mobileActions:t})=>(0,L.jsxs)(`nav`,{className:sx(),children:[(0,L.jsx)(`ul`,{className:sx(`list`),children:Object.entries(e).map(([e,t])=>(0,L.jsx)(lx,v({},t),e))}),t&&(0,L.jsx)(`div`,{className:sx(`mobileActions`),children:t})]});x();var dx=e=>v({enabled:!0,waitForStyles:!0,syncHostStyles:!0},e),fx=C(`Puck`,Db),px=C(`PuckLayout`,Db),mx=C(`PuckPluginTab`,Db),hx=typeof window>`u`?I.useEffect:I.useLayoutEffect,gx=()=>{let e=P(`label-page`),t=F(e=>e.selectedItem?e.config.components[e.selectedItem.type]?.label??e.selectedItem.type.toString():e.config.root?.label);return(0,L.jsx)(Fb,{noBorderTop:!0,showBreadcrumbs:!0,title:t||e,children:(0,L.jsx)(Ry,{})})},_x=({children:e,visible:t,mobileOnly:n})=>(0,L.jsx)(`div`,{className:mx({visible:t,mobileOnly:n}),children:(0,L.jsx)(`div`,{className:mx(`body`),children:e})}),vx=({children:e})=>{let{iframe:t,initialHistory:n,plugins:r,height:i}=xx(),a=F(e=>e.dnd),o=(0,I.useMemo)(()=>dx(t),[t]);rb();let s=F(e=>e.dispatch),c=F(e=>e.state.ui.leftSideBarVisible),l=F(e=>e.state.ui.rightSideBarVisible),u=F(e=>e.instanceId),{width:d,setWidth:f,sidebarRef:p,handleResizeEnd:m}=Qb(`left`,s),{width:h,setWidth:g,sidebarRef:_,handleResizeEnd:y}=Qb(`right`,s);(0,I.useEffect)(()=>{window.matchMedia(`(min-width: 638px)`).matches||s({type:`setUi`,ui:{leftSideBarVisible:!1,rightSideBarVisible:!1}});let e=()=>{window.matchMedia(`(min-width: 638px)`).matches||s({type:`setUi`,ui:e=>v(v({},e),e.rightSideBarVisible?{leftSideBarVisible:!1}:{})})};return window.addEventListener(`resize`,e),()=>{window.removeEventListener(`resize`,e)}},[]);let b=F(e=>e.overrides),x=(0,I.useMemo)(()=>b.puck||Ob,[b]),[S,C]=(0,I.useState)(!1);hx(()=>{C(!0)},[]);let w=F(e=>e.status===`READY`);ot(),(0,I.useEffect)(()=>{if(w&&o.enabled){let e=$h();if(e)return Xe(e)}},[w,o.enabled]),kb(),ax();let T={};d&&(T[`--puck-user-sidebar-left-width`]=`${d}px`),h&&(T[`--puck-user-sidebar-right-width`]=`${h}px`);let D=F(e=>e.setUi),O=F(e=>e.state.ui.plugin?.current),k=N(),A=(0,I.useMemo)(()=>!!r?.find(e=>e.name===`legacy-side-bar`),[r]),ee=P(`plugin-blocks`),te=P(`plugin-outline`),ne=P(`plugin-fields`),re=(0,I.useMemo)(()=>{let e={},t=[dv({label:ee}),Oy({label:te})],n=e=>e.name===`legacy-side-bar`?-1:0,i=[...t,...r??[]].sort((e,t)=>n(e)-n(t));return r?.some(e=>e.name===`fields`)||i.push(Vy({label:ne})),i?.forEach(t=>{t.name&&t.render&&(e[t.name]&&delete e[t.name],e[t.name]={label:t.label??t.name,icon:t.icon??(0,L.jsx)(Je,{}),onClick:()=>{t.name===O?D(c?{leftSideBarVisible:!1}:{leftSideBarVisible:!0}):t.name&&D({plugin:{current:t.name},leftSideBarVisible:!0})},isActive:c&&O===t.name,render:t.render,mobilePanelHeight:t.mobilePanelHeight??`toggle`,mobileOnly:A||t.mobileOnly,desktopOnly:t.name===`legacy-side-bar`||t.desktopOnly})}),e},[r,O,k,c,ee,te,ne]),ie=re[O??Object.keys(re)[0]]?.mobilePanelHeight??`toggle`;(0,I.useEffect)(()=>{if(!O){let e=Object.keys(re);D({plugin:{current:e[0]}})}},[re,O]);let ae=re.fields&&re.fields.mobileOnly===!1,oe=F(e=>e.state.ui.mobilePanelExpanded??!1),se=P(`layout-maximize`),ce=P(`layout-minimize`);return(0,L.jsxs)(`div`,{className:`Puck ${fx({hidePlugins:A})}`,id:u,style:{height:i,visibility:`hidden`},children:[(0,L.jsx)(a_,{disableAutoScroll:a?.disableAutoScroll,behavior:a?.behavior,children:(0,L.jsx)(x,{children:e||(0,L.jsx)(Kb,{children:(0,L.jsx)(`div`,{className:px({leftSideBarVisible:c,mounted:S,rightSideBarVisible:!ae&&l,isExpanded:oe,mobilePanelHeightToggle:ie===`toggle`,mobilePanelHeightMinContent:ie===`min-content`}),style:{height:i},children:(0,L.jsxs)(`div`,{className:px(`inner`),style:T,children:[(0,L.jsx)(`div`,{className:px(`header`),children:(0,L.jsx)(Nb,{hidePlugins:A})}),(0,L.jsx)(`div`,{className:px(`nav`),children:(0,L.jsx)(ux,{items:re,mobileActions:c&&ie===`toggle`&&(0,L.jsx)(He,{type:`button`,title:oe?ce:se,onClick:()=>{D({mobilePanelExpanded:!oe})},children:oe?(0,L.jsx)(E,{size:21}):(0,L.jsx)(lt,{size:21})})})}),(0,L.jsx)(nx,{position:`left`,sidebarRef:p,isVisible:c,onResize:f,onResizeEnd:m,children:Object.entries(re).map(([e,{mobileOnly:t,render:n,label:r}])=>(0,L.jsx)(_x,{visible:O===e,mobileOnly:t,children:(0,L.jsx)(n,{})},e))}),(0,L.jsx)(Zb,{}),!ae&&(0,L.jsx)(nx,{position:`right`,sidebarRef:_,isVisible:l,onResize:g,onResizeEnd:y,children:(0,L.jsx)(gx,{})})]})})})})}),(0,L.jsx)(`div`,{id:`puck-portal-root`,className:fx(`portal`)})]})},yx=(0,I.createContext)({});function bx(e){return(0,L.jsx)(yx.Provider,{value:e,children:e.children})}var xx=()=>(0,I.useContext)(yx);function Sx({children:e}){let{config:t,data:n,ui:r,onChange:i,permissions:a={},plugins:o,overrides:s,viewports:c=Ue,iframe:l,dnd:u,initialHistory:d,metadata:f,dictionary:p,onAction:m,fieldTransforms:h,_experimentalFullScreenCanvas:g,_experimentalVirtualization:_}=xx(),b=(0,I.useMemo)(()=>dx(l),[l]),[x]=(0,I.useState)(()=>{let e=v(v({},pe.ui),r),i={};Object.keys(n?.root||{}).length>0&&!n?.root?.props&&console.warn("Warning: Defining props on `root` is deprecated. Please use `root.props`, or republish this page to migrate automatically.");let a=n?.root?.props||n?.root||{},o=v(v({},t.root?.defaultProps),a),s=oe(Te(y(v({},n?.root),{props:o})),t),c=y(v({},pe),{data:y(v({},n),{root:y(v({},n?.root),{props:s.props}),content:n.content||[]}),ui:y(v(v({},e),i),{componentList:t.categories?Object.entries(t.categories).reduce((e,[t,n])=>y(v({},e),{[t]:{title:n.title,components:n.components,expanded:n.defaultExpanded,visible:n.visible}}),{}):{}})});return ne(c,t)}),{appendData:S=!0}=d||{},[C]=(0,I.useState)([...d?.histories||[],...S?[{state:x}]:[]].map(e=>{let n=v(v({},x),e.state);return e.state.indexes||(n=ne(n,t)),y(v({},e),{state:n})})),w=(0,I.useMemo)(()=>d?.index!==void 0&&d?.index>=0&&d?.index<C.length?d?.index:C.length-1,[]),E=C[w].state,D=Eb({overrides:s,plugins:o}),k=(0,I.useMemo)(()=>{let e=(o||[]).reduce((e,t)=>v(v({},e),t.fieldTransforms),{});return v(v({},e),h)},[h,o]),A=Rh(),ee=(0,I.useCallback)(e=>({instanceId:A,state:e,config:t,plugins:o||[],overrides:D,viewports:c,iframe:b,_experimentalFullScreenCanvas:!!g,_experimentalVirtualization:!!_,onAction:m,metadata:f,dictionary:p||{},dnd:u,fieldTransforms:k}),[A,E,t,o,D,c,b,g,_,m,f,p,u,k]),[te]=(0,I.useState)(()=>Ne(ee(E)));(0,I.useEffect)(()=>{},[te]),(0,I.useEffect)(()=>{let e=te.getState().state;te.setState(v({},ee(e)))},[ee]),O(te,{histories:C,index:w,initialAppState:E});let re=(0,I.useRef)(null);(0,I.useEffect)(()=>te.subscribe(e=>e.state.data,e=>{if(i){if(T(e,re.current))return;i(e),re.current=e}}),[i]),it(te,a);let ie=iv(te);return(0,I.useEffect)(()=>{let{resolveAndCommitData:e}=te.getState();setTimeout(()=>{e()},0)},[]),(0,L.jsx)(nt.Provider,{value:te,children:(0,L.jsx)(nv.Provider,{value:ie,children:e})})}function Cx(e){return(0,L.jsx)(bx,y(v({},e),{children:(0,L.jsx)(Sx,y(v({},e),{children:(0,L.jsx)(vx,{children:e.children})}))}))}Cx.Components=lv,Cx.Fields=Ry,Cx.Layout=vx,Cx.Outline=Ey,Cx.Preview=wb,x(),x(),x(),x(),x(),x(),x(),x(),x(),x(),x(),x(),x(),x();var wx=[`home`,`events`,`eventDetail`,`firstTime`,`about`,`stories`,`gallery`,`join`,`header`,`footer`],Tx=[`hero`,`heading`,`image`,`imageText`,`buttons`,`announcement`,`eventList`,`featuredEvents`,`eventTimeline`,`firstTimeFlow`,`mood`,`stories`,`faq`,`instagram`,`photoWall`,`posterWall`,`joinCta`,`contact`,`divider`,`spacer`,`columns`,`turtle`],Ex=[`none`,`upcoming`,`ended`,`all`,`featured`,`featuredIg`,`manual`,`stories`,`faq`,`photos`,`posters`,`currentEvent`,`related`],Dx={home:`首頁`,events:`活動列表`,eventDetail:`活動詳情頁共用版型`,firstTime:`第一次來`,about:`認識我們`,stories:`社員故事`,gallery:`活動回顧`,join:`加入我們`,header:`頁首`,footer:`頁尾`},Ox={hero:`Hero 主視覺`,heading:`標題與內文`,image:`圖片`,imageText:`圖片加文字`,buttons:`按鈕群組`,announcement:`公告`,eventList:`活動列表`,featuredEvents:`精選活動`,eventTimeline:`活動時間軸`,firstTimeFlow:`第一次參加流程`,mood:`心情選擇器`,stories:`社員故事`,faq:`FAQ`,instagram:`Instagram 貼文`,photoWall:`照片牆`,posterWall:`海報牆`,joinCta:`加入行動區`,contact:`聯絡資訊`,divider:`分隔線`,spacer:`留白`,columns:`自訂雙欄或三欄容器`,turtle:`龜龜互動區塊`},kx=h.intro.lines.map(e=>({text:e.text,sub:e.sub})),Ax=[{title:`每週社課`,body:`學期間常在週三晚上。約 19:00–21:30，18:50 報到。地點會變，以當週 IG 為準。`},{title:`茶會`,body:`期初常有茶會，也會有像浮游禪光這樣的體驗。這一學期的日期還沒排上網站。`},{title:`演講`,body:`大型演講曾在工學大樓 E310。已結束的場次回顧在活動頁，不開放報名。`},{title:`期末社大`,body:`學期結束前後會辦。今年日期還沒公告，以 IG 為準。`},{title:`寒假禪訓營`,body:`寒假的密集練習。時程還沒公告，先不要當成已開放報名。`},{title:`暑期挑戰營`,body:`暑假的營隊。看到 IG 再決定，現在沒有報名連結。`},{title:`戶外小聚會`,body:`有時在覺軒花園走走。沒有固定表，看到 IG 再決定要不要來。`}];function jx(){return{sectionName:``,title:``,subtitle:``,body:``,backgroundColor:``,backgroundImage:``,backgroundMask:.35,textColor:``,align:`start`,paddingY:`md`,maxWidth:`default`,columns:1,imageRatio:`16/9`,imageCrop:`cover`,imageSrc:``,imageAlt:``,buttons:[],showDesktop:!0,showTablet:!0,showMobile:!0,animate:!1,anchor:``,source:`none`,ids:[],hidden:!1,showFilters:!1,introMode:`on`,showTurtle:!0,lines:kx.map(e=>({...e})),dwellMs:[2200,1800,1800,2e3,2e3,2400],advance:`click`,position:`center`,size:`md`,backdropOpacity:.28,particleStrength:.35,ambientAudio:!1,firstVisitOnly:!0,disable3dOnMobile:!1,showReplayInHeader:!0,columnCount:2,items:[]}}function $(e,t,n,r){return{id:e,type:t,props:{...jx(),...n,buttons:n.buttons??[],items:n.items??[],lines:n.lines??jx().lines,dwellMs:n.dwellMs??jx().dwellMs,ids:n.ids??[]},slots:r}}function Mx(e){return e.map(([e,t,n])=>({label:e,href:t,style:n??`primary`,target:t.startsWith(`http`)?`blank`:`self`}))}function Nx(e){return{version:1,blocks:Px(e)}}function Px(e){let t=h;return e===`home`?[$(`home-turtle`,`turtle`,{sectionName:`龜龜開場`,title:`龜龜`,paddingY:`none`,introMode:`on`,showTurtle:!0,lines:kx.map(e=>({...e})),advance:`click`,firstVisitOnly:!0,showReplayInHeader:!0,particleStrength:.35,ambientAudio:!1}),$(`home-hero`,`hero`,{sectionName:`大幅 Hero`,title:t.hero.title,subtitle:t.hero.subtitle,imageSrc:t.hero.image,imageAlt:``,paddingY:`none`,buttons:Mx([[t.hero.ctaPrimary,t.hero.ctaPrimaryHref,`primary`],[t.hero.ctaSecondary,t.hero.ctaSecondaryHref,`outline`]])}),$(`home-announcement`,`announcement`,{sectionName:`首頁公告`,title:`這一學期的場次還沒排上網站`,subtitle:`看到 IG 再決定要不要來。`,paddingY:`none`,source:`none`}),$(`home-events`,`eventList`,{sectionName:`最近活動`,title:`想參加，選一場就好`,subtitle:`最近有什麼活動？`,source:`upcoming`,paddingY:`none`}),$(`home-mood`,`mood`,{sectionName:`心情選擇器`,title:`最近的你，是哪一種狀態？`,subtitle:`第一次認識禪學社`,source:`all`,paddingY:`none`}),$(`home-first`,`firstTimeFlow`,{sectionName:`第一次來流程`,title:t.pages.firstTime.title,subtitle:`第一次來`,body:t.pages.firstTime.lead,items:t.pages.firstTime.cards.map(e=>({...e})),buttons:Mx([[`看看最近活動`,`/events`,`primary`],[`我想要加入`,`/join`,`outline`]])}),$(`home-what`,`heading`,{sectionName:`社團平常做什麼`,title:`不是課堂，比較像生活`,subtitle:`我們平常都在做什麼？`,body:`這些是社團平常會做的類型，不是本週課表。`,items:Ax.map(e=>({...e})),columns:2,backgroundColor:`#faf6ee`}),$(`home-photos`,`photoWall`,{sectionName:`真實照片牆`,title:`社團自己的照片`,subtitle:`現場與文宣`,body:`現場照來自社團雲端。文宣是 IG 上公開過的圖。不是生成圖，也不是這一週的課表。`,source:`photos`,imageRatio:`4/3`}),$(`home-ig`,`instagram`,{sectionName:`Instagram 精選`,title:`@tku_zc`,subtitle:`Instagram`,body:`點進貼文看完整圖。這裡的縮圖是 IG 給的預覽，有時會裁到字。`,source:`featuredIg`}),$(`home-stories`,`stories`,{sectionName:`社員故事`,title:`社員怎麼開始的`,subtitle:`社員故事`,source:`stories`,paddingY:`none`}),$(`home-faq`,`faq`,{sectionName:`FAQ`,title:`你可能想先問的`,subtitle:`第一次來`,source:`faq`,paddingY:`none`}),$(`home-join`,`joinCta`,{sectionName:`加入行動區`,title:`想加入，先來一場就好`,subtitle:`追 IG，或私訊「想參加」。`,paddingY:`none`,buttons:Mx([[`私訊「想參加」`,`https://ig.me/m/tku_zc`,`coral`],[`加入方式`,`/join`,`outline`]])})]:e===`events`?[$(`events-head`,`heading`,{sectionName:`活動列表標題`,title:`最近想去哪一場？`,subtitle:`活動`,body:`一個人來可以。時間與教室以當週 IG 為準。可以放上網站的場次，都已結束、不開放報名。`,paddingY:`lg`}),$(`events-list`,`eventList`,{sectionName:`活動列表`,title:`場次`,source:`all`,showFilters:!0,paddingY:`none`}),$(`events-timeline`,`eventTimeline`,{sectionName:`已結束時間軸`,title:`已經結束的回顧`,subtitle:`不開放報名`,source:`ended`})]:e===`eventDetail`?[$(`detail-image`,`image`,{sectionName:`活動封面`,source:`currentEvent`,imageRatio:`16/9`,imageCrop:`contain`,paddingY:`none`}),$(`detail-copy`,`heading`,{sectionName:`活動內文`,subtitle:`活動`,source:`currentEvent`,paddingY:`md`}),$(`detail-register`,`buttons`,{sectionName:`報名`,source:`currentEvent`,buttons:Mx([[`看其他活動`,`/events`,`outline`]])}),$(`detail-faq`,`faq`,{sectionName:`活動問答`,title:`這一場可能想問的`,source:`currentEvent`}),$(`detail-related`,`eventList`,{sectionName:`其他場次`,title:`其他場次`,source:`related`,paddingY:`md`})]:e===`firstTime`?[$(`first-hero`,`hero`,{sectionName:`第一次來主視覺`,subtitle:`第一次來`,title:t.pages.firstTime.title,body:t.pages.firstTime.lead,imageSrc:`/images/garden-path.jpg`,paddingY:`none`,buttons:Mx([[`看看最近活動`,`/events`,`primary`],[`我想要加入`,`/join`,`outline`]])}),$(`first-flow`,`firstTimeFlow`,{sectionName:`第一次參加流程`,title:`先來坐坐看`,body:t.pages.firstTime.lead,items:t.pages.firstTime.cards.map(e=>({...e})),columns:2}),$(`first-mood`,`mood`,{sectionName:`心情選擇器`,title:`最近的你，是哪一種狀態？`,subtitle:`第一次認識禪學社`,source:`all`,paddingY:`none`}),$(`first-faq`,`faq`,{sectionName:`FAQ`,title:`你可能還想問`,source:`faq`})]:e===`about`?[$(`about-hero`,`hero`,{sectionName:`認識我們主視覺`,subtitle:`認識我們`,title:t.pages.about.title,imageSrc:`/images/tricolor-light.jpg`,paddingY:`none`}),$(`about-columns`,`columns`,{sectionName:`認識我們雙欄`,title:``,paddingY:`md`,columnCount:2},[[$(`about-p1`,`heading`,{sectionName:`社團是什麼`,title:`在淡水校園`,body:t.pages.about.p1,paddingY:`none`})],[$(`about-p2`,`heading`,{sectionName:`不是讀經班`,title:`時間與地點`,body:t.pages.about.p2,paddingY:`none`})]]),$(`about-p3`,`heading`,{sectionName:`怎麼開始`,title:`一個人來也可以`,body:`${t.pages.about.p3}\n\n${t.pages.about.official}`}),$(`about-turtle`,`image`,{sectionName:`龜龜`,imageSrc:`/images/turtle.jpg`,imageAlt:`龜龜，禪學社的帶路角色`,imageRatio:`auto`,align:`center`}),$(`about-actions`,`buttons`,{sectionName:`認識我們按鈕`,align:`center`,buttons:Mx([[`看看活動`,`/events`,`primary`],[`加入我們`,`/join`,`outline`]])})]:e===`stories`?[$(`stories-head`,`heading`,{sectionName:`社員故事標題`,subtitle:`社員故事`,title:`社員故事`,body:`真實社員故事籌備中。有本人同意、願意具名之後才會出現在這裡。`}),$(`stories-list`,`stories`,{sectionName:`社員故事`,title:`社員怎麼開始的`,source:`stories`})]:e===`gallery`?[$(`gallery-head`,`heading`,{sectionName:`活動回顧標題`,subtitle:`活動回顧`,title:`活動回顧`,body:`下面是社團自己的照片，和已經公開的文宣。不是生成圖，也不是這一週的課表。`}),$(`gallery-photos`,`photoWall`,{sectionName:`真實照片牆`,title:`現場`,source:`photos`,imageRatio:`4/3`}),$(`gallery-posters`,`posterWall`,{sectionName:`海報牆`,title:`文宣`,body:`114 學年已公開的海報。日期寫在圖上，都已經結束。`,source:`posters`,imageRatio:`3/4`}),$(`gallery-ended`,`eventTimeline`,{sectionName:`已結束活動`,title:`這三場已經結束`,source:`ended`})]:e===`join`?[$(`join-hero`,`hero`,{sectionName:`加入主視覺`,title:t.pages.join.title,subtitle:t.pages.join.lead,imageSrc:`/images/photos/final-gathering.jpg`,align:`center`,paddingY:`none`}),$(`join-steps`,`firstTimeFlow`,{sectionName:`加入流程`,title:`先來一場就好`,items:t.pages.join.steps.map(e=>({...e})),columns:3}),$(`join-actions`,`joinCta`,{sectionName:`加入行動區`,title:t.pages.join.title,subtitle:t.pages.join.lead,buttons:Mx([[`追 @tku_zc`,`https://www.instagram.com/tku_zc`,`coral`],[`私訊「想參加」`,`https://ig.me/m/tku_zc`,`primary`]])}),$(`join-events`,`eventList`,{sectionName:`最近可以先去的`,title:`最近可以先去的`,source:`upcoming`})]:e===`header`?[$(`header-nav`,`buttons`,{sectionName:`頁首導覽`,paddingY:`none`,buttons:Mx([[`活動`,`/events`,`ghost`],[`第一次來`,`/first-time`,`ghost`],[`認識我們`,`/about`,`ghost`],[`加入我們`,`/join`,`ghost`],[`Instagram`,u.instagramUrl,`ghost`]])})]:[$(`footer-note`,`contact`,{sectionName:`頁尾說明`,title:`淡江大學禪學社`,subtitle:u.campus,body:t.pages.footer.note,paddingY:`none`}),$(`footer-links`,`buttons`,{sectionName:`頁尾連結`,paddingY:`none`,buttons:Mx([[`近期活動`,`/events`,`ghost`],[`第一次來`,`/first-time`,`ghost`],[`加入我們`,`/join`,`ghost`],[`認識我們`,`/about`,`ghost`],[`Instagram @tku_zc`,u.instagramUrl,`ghost`],[`Facebook`,u.facebookUrl,`ghost`],[`社員後台`,`/login`,`ghost`]])})]}function Fx(e){let t=Nx(`home`).blocks.find(t=>t.type===e);return t?structuredClone(t.props):jx()}function Ix(e){return/<\s*\/?\s*script\b/i.test(e)?`script`:/<\s*\/?\s*iframe\b/i.test(e)?`iframe`:/\bon[a-z]+\s*=/i.test(e)?`handler`:/javascript\s*:/i.test(e)?`javascript`:/<\s*\/?\s*[a-z!]/i.test(e)?`html`:null}function Lx(e){if(typeof e!=`string`)return``;let t=e.trim();if(!t||Ix(t))return``;if(t.startsWith(`/`)&&!t.startsWith(`//`)&&!t.includes(`\\`)&&!t.includes(`..`))return t.slice(0,300);try{let e=new URL(t);if(e.protocol===`http:`||e.protocol===`https:`)return t.slice(0,500)}catch{return``}return``}function Rx(e){if(typeof e!=`string`)return``;let t=e.trim();return/^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/.test(t)?t:``}function zx(e){if(typeof e!=`string`)return``;let t=e.trim();return/^[A-Za-z][A-Za-z0-9_-]{0,40}$/.test(t)?t:``}function Bx(e,t,n=``){if(typeof e!=`string`)return n;let r=e.trim();return!r||Ix(r)?n:r.slice(0,t)}function Vx(e){return!!e&&typeof e==`object`&&!Array.isArray(e)}function Hx(e,t,n){return typeof e==`string`&&t.includes(e)?e:n}function Ux(e,t){return typeof e==`boolean`?e:e===`true`||e!==`false`&&t}function Wx(e,t,n,r){let i=typeof e==`number`?e:typeof e==`string`?Number(e):NaN;return Number.isFinite(i)?Math.min(r,Math.max(n,i)):t}function Gx(e,t){if(!Array.isArray(e))return t.map(e=>({...e}));let n=[];for(let t of e.slice(0,8)){if(!Vx(t))continue;let e=Bx(t.label,40,``),r=Lx(t.href);e&&r&&n.push({label:e,href:r,style:Hx(t.style,[`primary`,`outline`,`coral`,`ghost`],`primary`),target:t.target===`blank`?`blank`:`self`})}return n}function Kx(e,t){return Array.isArray(e)?e.slice(0,24).flatMap(e=>Vx(e)?[{title:Bx(e.title,80,``),body:Bx(e.body,500,``)}]:[]):t.map(e=>({...e}))}function qx(e,t){let n=Array.isArray(e)?e:[];return t.map((e,t)=>{let r=n[t];return Vx(r)?{text:Bx(r.text,80,e.text),sub:typeof r.sub==`string`?Bx(r.sub,80,``):e.sub}:{...e}})}function Jx(e){if(!Array.isArray(e))return[];let t=[];for(let n of e.slice(0,40)){let e=typeof n==`string`?n:Vx(n)?n.id:``;if(typeof e!=`string`)continue;let r=e.trim().slice(0,80);r&&!t.includes(r)&&!/[<>]/.test(r)&&t.push(r)}return t}function Yx(e,t){let n=Array.isArray(e)?e:[];return t.map((e,t)=>{let r=n[t];return Wx(typeof r==`number`?r:Vx(r)?r.ms:r,e,400,8e3)})}function Xx(e,t){let n=Vx(t)?t:{};return{sectionName:Bx(n.sectionName,40,e.sectionName),title:typeof n.title==`string`?Bx(n.title,120,``):e.title,subtitle:typeof n.subtitle==`string`?Bx(n.subtitle,160,``):e.subtitle,body:typeof n.body==`string`?Bx(n.body,2e3,``):e.body,backgroundColor:n.backgroundColor===void 0?e.backgroundColor:Rx(n.backgroundColor),backgroundImage:n.backgroundImage===void 0?e.backgroundImage:Lx(n.backgroundImage),backgroundMask:Wx(n.backgroundMask,e.backgroundMask,0,.85),textColor:n.textColor===void 0?e.textColor:Rx(n.textColor),align:Hx(n.align,[`start`,`center`,`end`],e.align),paddingY:Hx(n.paddingY,[`none`,`sm`,`md`,`lg`],e.paddingY),maxWidth:Hx(n.maxWidth,[`narrow`,`default`,`wide`],e.maxWidth),columns:Wx(n.columns,e.columns,1,3),imageRatio:Hx(n.imageRatio,[`auto`,`square`,`4/3`,`16/9`,`3/4`],e.imageRatio),imageCrop:n.imageCrop===`contain`?`contain`:n.imageCrop===`cover`?`cover`:e.imageCrop,imageSrc:n.imageSrc===void 0?e.imageSrc:Lx(n.imageSrc),imageAlt:typeof n.imageAlt==`string`?Bx(n.imageAlt,120,``):e.imageAlt,buttons:Gx(n.buttons,e.buttons),showDesktop:Ux(n.showDesktop,e.showDesktop),showTablet:Ux(n.showTablet,e.showTablet),showMobile:Ux(n.showMobile,e.showMobile),animate:Ux(n.animate,e.animate),anchor:n.anchor===void 0?e.anchor:zx(n.anchor),source:Hx(n.source,Ex,e.source),ids:n.ids===void 0?[...e.ids]:Jx(n.ids),hidden:Ux(n.hidden,e.hidden),showFilters:Ux(n.showFilters,e.showFilters),introMode:Hx(n.introMode,[`on`,`skip`,`off`],e.introMode),showTurtle:Ux(n.showTurtle,e.showTurtle),lines:qx(n.lines,e.lines),dwellMs:Yx(n.dwellMs??n.dwell,e.dwellMs),advance:n.advance===`auto`?`auto`:n.advance===`click`?`click`:e.advance,position:Hx(n.position,[`left`,`center`,`right`,`bottom`],e.position),size:Hx(n.size,[`sm`,`md`,`lg`],e.size),backdropOpacity:Wx(n.backdropOpacity,e.backdropOpacity,0,.8),particleStrength:Wx(n.particleStrength,e.particleStrength,0,1),ambientAudio:Ux(n.ambientAudio,e.ambientAudio),firstVisitOnly:Ux(n.firstVisitOnly,e.firstVisitOnly),disable3dOnMobile:Ux(n.disable3dOnMobile,e.disable3dOnMobile),showReplayInHeader:Ux(n.showReplayInHeader,e.showReplayInHeader),columnCount:Wx(n.columnCount,e.columnCount,2,3)===3?3:2,items:Kx(n.items,e.items)}}function Zx(e,t,n){if(!Vx(e)||n>3)return null;let r=Hx(e.type,Tx,`heading`);if(!Tx.includes(r)||e.type&&!Tx.includes(e.type))return null;let i=typeof e.id==`string`&&/^[A-Za-z0-9_-]{1,80}$/.test(e.id)?e.id:`block-${t+1}`,a=Xx(Fx(r),e.props);typeof e.props?.sectionName==`string`&&(a.sectionName=Bx(e.props.sectionName,40,a.sectionName));let o;if(r===`columns`&&Array.isArray(e.slots))for(o=e.slots.slice(0,3).map((e,t)=>Array.isArray(e)?e.slice(0,20).map((e,r)=>Zx(e,t*20+r,n+1)).filter(e=>!!e):[]);o.length<a.columnCount;)o.push([]);return{id:i,type:r,props:a,slots:o}}function Qx(e,t){return!Vx(e)||!Array.isArray(e.blocks)?Nx(t):{version:1,blocks:e.blocks.slice(0,80).map((e,t)=>Zx(e,t,0)).filter(e=>!!e)}}var $x=[`col1`,`col2`,`col3`];function eS(e,t){let n={...e.props,id:e.id,dwell:e.props.dwellMs.map(e=>({ms:e})),manualIds:e.props.ids.map(e=>({id:e}))};return e.type===`columns`&&(e.slots??[[],[],[]]).slice(0,3).forEach((n,r)=>{t[`${e.id}:${$x[r]}`]=n.map(e=>eS(e,t))}),{type:e.type,props:n}}function tS(e){let t={};return{root:{props:{title:``}},content:e.blocks.map(e=>eS(e,t)),zones:t}}function nS(e,t,n){let r={...e.props},i=typeof r.id==`string`?r.id:`block-${n+1}`;delete r.id,Array.isArray(r.dwell)&&(r.dwellMs=r.dwell),Array.isArray(r.manualIds)&&(r.ids=r.manualIds),delete r.dwell,delete r.manualIds,delete r.col1,delete r.col2,delete r.col3;let a=$x.map(e=>(t[`${i}:${e}`]??[]).map((e,n)=>nS(e,t,n)));return{id:i,type:e.type,props:r,slots:a.some(e=>e.length)||e.type===`columns`?a:void 0}}function rS(e,t){let n=e.zones??{};return Qx({version:1,blocks:(e.content??[]).map((e,t)=>nS(e,n,t))},t)}var iS=(e,t)=>({type:`select`,label:e,options:t.map(e=>({label:e,value:e}))}),aS=e=>({type:`radio`,label:e,options:[{label:`是`,value:!0},{label:`否`,value:!1}]}),oS={sectionName:{type:`text`,label:`區塊名稱`},title:{type:`text`,label:`標題`,contentEditable:!0},subtitle:{type:`text`,label:`副標題`,contentEditable:!0},body:{type:`textarea`,label:`內文`,contentEditable:!0},backgroundColor:{type:`text`,label:`背景顏色`},backgroundImage:{type:`text`,label:`背景圖片`},backgroundMask:{type:`number`,label:`背景遮罩`,min:0,max:.85,step:.05},textColor:{type:`text`,label:`文字顏色`},align:iS(`對齊`,[`start`,`center`,`end`]),paddingY:iS(`上下留白`,[`none`,`sm`,`md`,`lg`]),maxWidth:iS(`內容寬度`,[`narrow`,`default`,`wide`]),columns:{type:`number`,label:`欄數`,min:1,max:3,step:1},imageRatio:iS(`圖片比例`,[`auto`,`square`,`4/3`,`16/9`,`3/4`]),imageCrop:iS(`裁切`,[`cover`,`contain`]),imageSrc:{type:`text`,label:`圖片`},imageAlt:{type:`text`,label:`圖片替代文字`},buttons:{type:`array`,label:`按鈕`,max:8,arrayFields:{label:{type:`text`,label:`文字`},href:{type:`text`,label:`連結`},style:iS(`樣式`,[`primary`,`outline`,`coral`,`ghost`]),target:iS(`開啟`,[`self`,`blank`])},getItemSummary:e=>e.label||`按鈕`},showDesktop:aS(`桌面顯示`),showTablet:aS(`平板顯示`),showMobile:aS(`手機顯示`),animate:aS(`進場動畫`),anchor:{type:`text`,label:`錨點`},source:iS(`資料來源`,[`none`,`upcoming`,`ended`,`all`,`featured`,`featuredIg`,`manual`,`stories`,`faq`,`photos`,`posters`,`currentEvent`,`related`]),manualIds:{type:`array`,label:`手動選取 id`,arrayFields:{id:{type:`text`,label:`id`}},getItemSummary:e=>e.id||`id`},hidden:aS(`隱藏`),showFilters:aS(`顯示篩選`),items:{type:`array`,label:`卡片`,arrayFields:{title:{type:`text`,label:`標題`},body:{type:`textarea`,label:`內文`}},getItemSummary:e=>e.title||`卡片`}},sS={introMode:iS(`開場`,[`on`,`skip`,`off`]),showTurtle:aS(`顯示龜龜`),lines:{type:`array`,label:`六句對話`,max:6,arrayFields:{text:{type:`text`,label:`句子`,contentEditable:!0},sub:{type:`text`,label:`補充`}},getItemSummary:(e,t)=>e.text||`第 ${(t??0)+1} 句`},dwell:{type:`array`,label:`每句停留毫秒`,max:6,arrayFields:{ms:{type:`number`,label:`毫秒`,min:400,max:8e3}},getItemSummary:e=>`${e.ms??0} ms`},advance:iS(`播放`,[`click`,`auto`]),position:iS(`出現位置`,[`left`,`center`,`right`,`bottom`]),size:iS(`大小`,[`sm`,`md`,`lg`]),backdropOpacity:{type:`number`,label:`背景透明度`,min:0,max:.8,step:.05},particleStrength:{type:`number`,label:`粒子強度`,min:0,max:1,step:.05},ambientAudio:aS(`環境音`),firstVisitOnly:aS(`只在第一次造訪播放`),disable3dOnMobile:aS(`手機停用完整 3D`),showReplayInHeader:aS(`頁首再次看看龜龜`)};function cS(e){let t=Fx(e);return{...t,dwell:t.dwellMs.map(e=>({ms:e})),manualIds:t.ids.map(e=>({id:e}))}}function lS(e,t){let n=rS({root:{props:{}},content:[{type:e,props:{...t,id:t.id??e}}]},`home`),r=t.puck?.metadata?.catalog;if(!r)return(0,L.jsx)(`div`,{});let i=g(r,{currentEvent:r.currentEvent,related:r.related,announcement:r.announcement}),[a]=_(n,i,Date.now(),{includeHidden:!0});return a?(0,L.jsx)(m,{block:a,catalog:i,editing:!!t.puck?.isEditing}):(0,L.jsx)(`div`,{})}var uS=e=>({type:`slot`,label:e});function dS(e,t={}){return{label:Ox[e],fields:{...oS,...t},defaultProps:cS(e),render:t=>lS(e,t)}}var fS={categories:{visual:{title:`視覺`,components:[`hero`,`heading`,`image`,`imageText`,`buttons`,`announcement`]},content:{title:`內容`,components:[`eventList`,`featuredEvents`,`eventTimeline`,`firstTimeFlow`,`mood`,`stories`,`faq`,`instagram`,`photoWall`,`posterWall`,`joinCta`,`contact`]},layout:{title:`版面`,components:[`divider`,`spacer`,`columns`]},turtle:{title:`龜龜`,components:[`turtle`]}},components:Object.fromEntries(Tx.map(e=>e===`columns`?[e,{label:Ox.columns,fields:{...oS,columnCount:iS(`欄數`,[`2`,`3`]),col1:uS(`第一欄`),col2:uS(`第二欄`),col3:uS(`第三欄`)},defaultProps:{...cS(`columns`),columnCount:`2`},render:e=>{let t=String(e.columnCount)===`3`?3:2,n=e.col1,r=e.col2,i=e.col3;return(0,L.jsxs)(`div`,{className:t===3?`grid gap-3 md:grid-cols-3`:`grid gap-3 md:grid-cols-2`,children:[(0,L.jsx)(`div`,{className:`min-h-16 rounded-xl border border-dashed border-line p-2`,children:(0,L.jsx)(n,{minEmptyHeight:64})}),(0,L.jsx)(`div`,{className:`min-h-16 rounded-xl border border-dashed border-line p-2`,children:(0,L.jsx)(r,{minEmptyHeight:64})}),t===3?(0,L.jsx)(`div`,{className:`min-h-16 rounded-xl border border-dashed border-line p-2`,children:(0,L.jsx)(i,{minEmptyHeight:64})}):null]})}}]:e===`turtle`?[e,dS(e,sS)]:[e,dS(e)]))},pS=o({method:`GET`}).middleware([d]).handler(a(`a17f96b6abe6cbecdb7de10cb58d735740f90d7bbade57ce4b1ddb644ba07323`)),mS=o({method:`POST`}).middleware([d]).handler(a(`14eb51610361b633e97d0712cd492572f9f0492e5ca210f651f80c734c356121`)),hS=o({method:`POST`}).middleware([d]).handler(a(`15b9c89cf88a2bdccf5b5e057d94d26b588ad2ddadf25b4ce6bdb96548d03516`)),gS=o({method:`POST`}).middleware([d]).handler(a(`0c3397b5e305ecc8309c023748cd4b96990ae6f3652ae0b0f2d2a868bdb011f3`)),_S=(0,I.createContext)(null);function vS(){let e=(0,I.useContext)(_S);if(!e)return(0,L.jsx)(`span`,{});let t=e.role===`editor`||e.role===`admin`,n=e.role===`admin`;return(0,L.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[t?(0,L.jsx)(`button`,{type:`button`,className:`min-h-11 rounded-full bg-leaf px-3 text-sm text-leaf-fg`,onClick:e.save,children:`儲存草稿`}):null,n?(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(`button`,{type:`button`,className:`min-h-11 rounded-full bg-ink px-3 text-sm text-raised`,onClick:e.publish,children:`發布`}),(0,L.jsx)(`button`,{type:`button`,className:`min-h-11 rounded-full border border-line px-3 text-sm`,onClick:()=>{window.confirm(`還原成預設版型？這會取代目前的草稿和已發布內容。`)&&e.restore()},children:`還原預設`})]}):null,(0,L.jsx)(`span`,{className:`text-xs text-mist`,children:e.dirty?`有尚未儲存的修改`:e.message})]})}function yS({role:e,initial:t,catalog:n}){let[r,i]=(0,I.useState)(`home`),[a,o]=(0,I.useState)(t),[s,c]=(0,I.useState)(()=>tS(t.pages.home.draft)),[l,u]=(0,I.useState)(()=>JSON.stringify(tS(t.pages.home.draft))),[d,f]=(0,I.useState)(``),[p,m]=(0,I.useState)(``),h=JSON.stringify(s)!==l,g=a.pages[r],_=JSON.stringify(g.draft)!==JSON.stringify(g.published),v=_t({shouldBlockFn:()=>h,enableBeforeUnload:()=>h,withResolver:!0});(0,I.useEffect)(()=>{v.status===`blocked`&&(window.confirm(`有尚未儲存的修改，確定要離開？`)?v.proceed():v.reset())},[v]);let y=(0,I.useMemo)(()=>({role:e,dirty:h,message:d,save:()=>{m(``),mS({data:{pageKey:r,document:s}}).then(e=>{o(e.store),u(JSON.stringify(s)),f(`草稿已儲存`)}).catch(()=>m(`沒有存成。請確認你是 editor 或 admin。`))},publish:()=>{m(``),hS({data:{pageKey:r,document:s}}).then(e=>{o(e.store),u(JSON.stringify(s)),f(`已發布。重新整理前台會看到這版。`)}).catch(()=>m(`沒有發布。只有 admin 可以發布。`))},restore:()=>{m(``),gS({data:{pageKey:r}}).then(e=>{let t=tS(e.store.pages[r].draft);o(e.store),c(t),u(JSON.stringify(t)),f(`已還原成預設版型並發布`)}).catch(()=>m(`沒有還原。只有 admin 可以還原。`))}}),[s,h,d,r,e]);return(0,L.jsx)(_S.Provider,{value:y,children:(0,L.jsxs)(`div`,{className:`flex h-full min-h-0 flex-col bg-canvas`,children:[(0,L.jsxs)(`div`,{className:`flex flex-wrap items-center gap-3 border-b border-line bg-raised px-3 py-2`,children:[(0,L.jsxs)(`label`,{className:`text-sm`,children:[`頁面`,(0,L.jsx)(`select`,{className:`ml-2 h-11 rounded-md border border-line bg-paper px-2`,value:r,"aria-label":`選擇頁面`,onChange:e=>{let t=e.target.value;if(h&&!window.confirm(`這一頁有尚未儲存的修改，確定切換？`))return;i(t);let n=tS(a.pages[t].draft);c(n),u(JSON.stringify(n)),f(``),m(``)},children:wx.map(e=>(0,L.jsx)(`option`,{value:e,children:Dx[e]},e))})]}),(0,L.jsxs)(`p`,{className:`text-xs text-mist`,children:[e===`viewer`?`你是 viewer，只能預覽。`:null,e===`editor`?`你是 editor，可以改草稿，不能發布或還原。`:null,_?`有尚未發布的修改。`:`草稿和正式版一致。`,g.draftUpdatedAt?` 草稿 ${g.draftUpdatedAt} ${g.draftUpdatedBy??``}`:``,g.publishedAt?` 發布 ${g.publishedAt} ${g.publishedBy??``}`:``]}),p?(0,L.jsx)(`p`,{className:`text-sm text-coral`,children:p}):null]}),(0,L.jsx)(`div`,{className:`zen-editor min-h-0 flex-1`,children:(0,L.jsx)(Cx,{config:fS,data:s,onChange:e=>{c(t=>JSON.stringify(t)===JSON.stringify(e)?t:e)},permissions:e===`viewer`?{drag:!1,duplicate:!1,delete:!1,edit:!1,insert:!1}:{drag:!0,duplicate:!0,delete:!0,edit:!0,insert:!0},iframe:{enabled:!0,syncHostStyles:!0,waitForStyles:!0},viewports:[{width:1280,height:`auto`,label:`桌面`,icon:`Monitor`},{width:390,height:`auto`,label:`手機 390`,icon:`Smartphone`}],dnd:{behavior:`static`},metadata:{catalog:n},overrides:{headerActions:vS},onAction:(e,t,n)=>{e.type===`remove`&&(window.confirm(`要刪除這個區塊嗎？`)||c(n.data))}})})]})})}function bS(){let[e,t]=(0,I.useState)(`viewer`),[n,r]=(0,I.useState)(null),[i,a]=(0,I.useState)(null),[o,s]=(0,I.useState)(``);return(0,I.useEffect)(()=>{Promise.all([pS(),p(),f()]).then(([e,n,i])=>{t(e.role),r(e.store),a({events:n.events,stories:n.stories,faq:n.faq,instagram:n.instagram,photos:n.photos,posters:n.posters,announcement:i.announcement})}).catch(()=>s(`讀不到排版。請重新登入後台。`))},[]),o?(0,L.jsx)(`p`,{className:`p-6 text-sm text-coral`,children:o}):!n||!i?(0,L.jsx)(`p`,{className:`p-6 text-sm text-mist`,children:`讀取頁面編輯器…`}):(0,L.jsx)(yS,{role:e,initial:n,catalog:i})}export{bS as component};