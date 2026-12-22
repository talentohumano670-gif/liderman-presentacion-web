(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function n(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(a){if(a.ep)return;a.ep=!0;const s=n(a);fetch(a.href,s)}})();var qv={exports:{}},nf={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $M=Symbol.for("react.transitional.element"),tE=Symbol.for("react.fragment");function jv(e,t,n){var i=null;if(n!==void 0&&(i=""+n),t.key!==void 0&&(i=""+t.key),"key"in t){n={};for(var a in t)a!=="key"&&(n[a]=t[a])}else n=t;return t=n.ref,{$$typeof:$M,type:e,key:i,ref:t!==void 0?t:null,props:n}}nf.Fragment=tE;nf.jsx=jv;nf.jsxs=jv;qv.exports=nf;var X=qv.exports,Wv={exports:{}},Ut={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var em=Symbol.for("react.transitional.element"),eE=Symbol.for("react.portal"),nE=Symbol.for("react.fragment"),iE=Symbol.for("react.strict_mode"),aE=Symbol.for("react.profiler"),sE=Symbol.for("react.consumer"),rE=Symbol.for("react.context"),oE=Symbol.for("react.forward_ref"),lE=Symbol.for("react.suspense"),uE=Symbol.for("react.memo"),Zv=Symbol.for("react.lazy"),cE=Symbol.for("react.activity"),fE=Symbol.for("react.view_transition"),Yg=Symbol.iterator;function hE(e){return e===null||typeof e!="object"?null:(e=Yg&&e[Yg]||e["@@iterator"],typeof e=="function"?e:null)}var Kv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Qv=Object.assign,Jv={};function vo(e,t,n){this.props=e,this.context=t,this.refs=Jv,this.updater=n||Kv}vo.prototype.isReactComponent={};vo.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};vo.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function $v(){}$v.prototype=vo.prototype;function nm(e,t,n){this.props=e,this.context=t,this.refs=Jv,this.updater=n||Kv}var im=nm.prototype=new $v;im.constructor=nm;Qv(im,vo.prototype);im.isPureReactComponent=!0;var qg=Array.isArray;function Wh(){}var be={H:null,A:null,T:null,S:null},tx=Object.prototype.hasOwnProperty;function am(e,t,n){var i=n.ref;return{$$typeof:em,type:e,key:t,ref:i!==void 0?i:null,props:n}}function dE(e,t){return am(e.type,t,e.props)}function sm(e){return typeof e=="object"&&e!==null&&e.$$typeof===em}function pE(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var jg=/\/+/g;function Nf(e,t){return typeof e=="object"&&e!==null&&e.key!=null?pE(""+e.key):t.toString(36)}function mE(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Wh,Wh):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function yr(e,t,n,i,a){var s=typeof e;(s==="undefined"||s==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(s){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case em:case eE:r=!0;break;case Zv:return r=e._init,yr(r(e._payload),t,n,i,a)}}if(r)return a=a(e),r=i===""?"."+Nf(e,0):i,qg(a)?(n="",r!=null&&(n=r.replace(jg,"$&/")+"/"),yr(a,t,n,"",function(u){return u})):a!=null&&(sm(a)&&(a=dE(a,n+(a.key==null||e&&e.key===a.key?"":(""+a.key).replace(jg,"$&/")+"/")+r)),t.push(a)),1;r=0;var o=i===""?".":i+":";if(qg(e))for(var l=0;l<e.length;l++)i=e[l],s=o+Nf(i,l),r+=yr(i,t,n,s,a);else if(l=hE(e),typeof l=="function")for(e=l.call(e),l=0;!(i=e.next()).done;)i=i.value,s=o+Nf(i,l++),r+=yr(i,t,n,s,a);else if(s==="object"){if(typeof e.then=="function")return yr(mE(e),t,n,i,a);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function Kl(e,t,n){if(e==null)return e;var i=[],a=0;return yr(e,i,"","",function(s){return t.call(n,s,a++)}),i}function gE(e){if(e._status===-1){var t=e._result,n=t();n.then(function(i){(e._status===0||e._status===-1)&&(e._status=1,e._result=i,n.status===void 0&&(n.status="fulfilled",n.value=i))},function(i){(e._status===0||e._status===-1)&&(e._status=2,e._result=i,n.status===void 0&&(n.status="rejected",n.reason=i))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var Wg=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function ex(e){var t=be.T,n={};n.types=t!==null?t.types:null,be.T=n;try{var i=e(),a=be.S;a!==null&&a(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(Wh,Wg)}catch(s){Wg(s)}finally{t!==null&&n.types!==null&&(t.types=n.types),be.T=t}}function nx(e){var t=be.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else ex(nx.bind(null,e))}var _E={map:Kl,forEach:function(e,t,n){Kl(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Kl(e,function(){t++}),t},toArray:function(e){return Kl(e,function(t){return t})||[]},only:function(e){if(!sm(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Ut.Activity=cE;Ut.Children=_E;Ut.Component=vo;Ut.Fragment=nE;Ut.Profiler=aE;Ut.PureComponent=nm;Ut.StrictMode=iE;Ut.Suspense=lE;Ut.ViewTransition=fE;Ut.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=be;Ut.__COMPILER_RUNTIME={__proto__:null,c:function(e){return be.H.useMemoCache(e)}};Ut.addTransitionType=nx;Ut.cache=function(e){return function(){return e.apply(null,arguments)}};Ut.cacheSignal=function(){return null};Ut.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=Qv({},e.props),a=e.key;if(t!=null)for(s in t.key!==void 0&&(a=""+t.key),t)!tx.call(t,s)||s==="key"||s==="__self"||s==="__source"||s==="ref"&&t.ref===void 0||(i[s]=t[s]);var s=arguments.length-2;if(s===1)i.children=n;else if(1<s){for(var r=Array(s),o=0;o<s;o++)r[o]=arguments[o+2];i.children=r}return am(e.type,a,i)};Ut.createContext=function(e){return e={$$typeof:rE,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:sE,_context:e},e};Ut.createElement=function(e,t,n){var i,a={},s=null;if(t!=null)for(i in t.key!==void 0&&(s=""+t.key),t)tx.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(a[i]=t[i]);var r=arguments.length-2;if(r===1)a.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];a.children=o}if(e&&e.defaultProps)for(i in r=e.defaultProps,r)a[i]===void 0&&(a[i]=r[i]);return am(e,s,a)};Ut.createRef=function(){return{current:null}};Ut.forwardRef=function(e){return{$$typeof:oE,render:e}};Ut.isValidElement=sm;Ut.lazy=function(e){return{$$typeof:Zv,_payload:{_status:-1,_result:e},_init:gE}};Ut.memo=function(e,t){return{$$typeof:uE,type:e,compare:t===void 0?null:t}};Ut.startTransition=ex;Ut.unstable_useCacheRefresh=function(){return be.H.useCacheRefresh()};Ut.use=function(e){return be.H.use(e)};Ut.useActionState=function(e,t,n){return be.H.useActionState(e,t,n)};Ut.useCallback=function(e,t){return be.H.useCallback(e,t)};Ut.useContext=function(e){return be.H.useContext(e)};Ut.useDebugValue=function(){};Ut.useDeferredValue=function(e,t){return be.H.useDeferredValue(e,t)};Ut.useEffect=function(e,t){return be.H.useEffect(e,t)};Ut.useEffectEvent=function(e){return be.H.useEffectEvent(e)};Ut.useId=function(){return be.H.useId()};Ut.useImperativeHandle=function(e,t,n){return be.H.useImperativeHandle(e,t,n)};Ut.useInsertionEffect=function(e,t){return be.H.useInsertionEffect(e,t)};Ut.useLayoutEffect=function(e,t){return be.H.useLayoutEffect(e,t)};Ut.useMemo=function(e,t){return be.H.useMemo(e,t)};Ut.useOptimistic=function(e,t){return be.H.useOptimistic(e,t)};Ut.useReducer=function(e,t,n){return be.H.useReducer(e,t,n)};Ut.useRef=function(e){return be.H.useRef(e)};Ut.useState=function(e){return be.H.useState(e)};Ut.useSyncExternalStore=function(e,t,n){return be.H.useSyncExternalStore(e,t,n)};Ut.useTransition=function(){return be.H.useTransition()};Ut.version="19.3.1";Wv.exports=Ut;var Pn=Wv.exports,ix={exports:{}},af={},ax={exports:{}},sx={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(w,P){var Y=w.length;w.push(P);t:for(;0<Y;){var J=Y-1>>>1,nt=w[J];if(0<a(nt,P))w[J]=P,w[Y]=nt,Y=J;else break t}}function n(w){return w.length===0?null:w[0]}function i(w){if(w.length===0)return null;var P=w[0],Y=w.pop();if(Y!==P){w[0]=Y;t:for(var J=0,nt=w.length,gt=nt>>>1;J<gt;){var yt=2*(J+1)-1,Ht=w[yt],Vt=yt+1,Nt=w[Vt];if(0>a(Ht,Y))Vt<nt&&0>a(Nt,Ht)?(w[J]=Nt,w[Vt]=Y,J=Vt):(w[J]=Ht,w[yt]=Y,J=yt);else if(Vt<nt&&0>a(Nt,Y))w[J]=Nt,w[Vt]=Y,J=Vt;else break t}}return P}function a(w,P){var Y=w.sortIndex-P.sortIndex;return Y!==0?Y:w.id-P.id}if(e.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var s=performance;e.unstable_now=function(){return s.now()}}else{var r=Date,o=r.now();e.unstable_now=function(){return r.now()-o}}var l=[],u=[],h=1,d=null,c=3,p=!1,_=!1,M=!1,g=!1,f=typeof setTimeout=="function"?setTimeout:null,m=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;function y(w){for(var P=n(u);P!==null;){if(P.callback===null)i(u);else if(P.startTime<=w)i(u),P.sortIndex=P.expirationTime,t(l,P);else break;P=n(u)}}function A(w){if(M=!1,y(w),!_)if(n(l)!==null)_=!0,T||(T=!0,B());else{var P=n(u);P!==null&&z(A,P.startTime-w)}}var T=!1,C=-1,S=5,R=-1;function N(){return g?!0:!(e.unstable_now()-R<S)}function D(){if(g=!1,T){var w=e.unstable_now();R=w;var P=!0;try{t:{_=!1,M&&(M=!1,m(C),C=-1),p=!0;var Y=c;try{e:{for(y(w),d=n(l);d!==null&&!(d.expirationTime>w&&N());){var J=d.callback;if(typeof J=="function"){d.callback=null,c=d.priorityLevel;var nt=J(d.expirationTime<=w);if(w=e.unstable_now(),typeof nt=="function"){d.callback=nt,y(w),P=!0;break e}d===n(l)&&i(l),y(w)}else i(l);d=n(l)}if(d!==null)P=!0;else{var gt=n(u);gt!==null&&z(A,gt.startTime-w),P=!1}}break t}finally{d=null,c=Y,p=!1}P=void 0}}finally{P?B():T=!1}}}var B;if(typeof v=="function")B=function(){v(D)};else if(typeof MessageChannel<"u"){var j=new MessageChannel,W=j.port2;j.port1.onmessage=D,B=function(){W.postMessage(null)}}else B=function(){f(D,0)};function z(w,P){C=f(function(){w(e.unstable_now())},P)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(w){w.callback=null},e.unstable_forceFrameRate=function(w){0>w||125<w?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):S=0<w?Math.floor(1e3/w):5},e.unstable_getCurrentPriorityLevel=function(){return c},e.unstable_next=function(w){switch(c){case 1:case 2:case 3:var P=3;break;default:P=c}var Y=c;c=P;try{return w()}finally{c=Y}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(w,P){switch(w){case 1:case 2:case 3:case 4:case 5:break;default:w=3}var Y=c;c=w;try{return P()}finally{c=Y}},e.unstable_scheduleCallback=function(w,P,Y){var J=e.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?J+Y:J):Y=J,w){case 1:var nt=-1;break;case 2:nt=250;break;case 5:nt=1073741823;break;case 4:nt=1e4;break;default:nt=5e3}return nt=Y+nt,w={id:h++,callback:P,priorityLevel:w,startTime:Y,expirationTime:nt,sortIndex:-1},Y>J?(w.sortIndex=Y,t(u,w),n(l)===null&&w===n(u)&&(M?(m(C),C=-1):M=!0,z(A,Y-J))):(w.sortIndex=nt,t(l,w),_||p||(_=!0,T||(T=!0,B()))),w},e.unstable_shouldYield=N,e.unstable_wrapCallback=function(w){var P=c;return function(){var Y=c;c=P;try{return w.apply(this,arguments)}finally{c=Y}}}})(sx);ax.exports=sx;var vE=ax.exports,rx={exports:{}},xn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xE=Pn;function ox(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Da(){}var Tn={d:{f:Da,r:function(){throw Error(ox(522))},D:Da,C:Da,L:Da,m:Da,X:Da,S:Da,M:Da},p:0,findDOMNode:null},SE=Symbol.for("react.portal"),yE=Symbol.for("react.recoverable"),Zg=Symbol.for("react.optimistic_key");function ME(e,t,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:SE,key:i==null?null:i===Zg?Zg:""+i,children:e,containerInfo:t,implementation:n}}var Ko=xE.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function sf(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}xn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Tn;xn.browser=function(e){return{$$typeof:yE,_reason:e}};xn.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(ox(299));return ME(e,t,null,n)};xn.flushSync=function(e){var t=Ko.T,n=Tn.p;try{if(Ko.T=null,Tn.p=2,e)return e()}finally{Ko.T=t,Tn.p=n,Tn.d.f()}};xn.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Tn.d.C(e,t))};xn.prefetchDNS=function(e){typeof e=="string"&&Tn.d.D(e)};xn.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,i=sf(n,t.crossOrigin),a=typeof t.integrity=="string"?t.integrity:void 0,s=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?Tn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:a,fetchPriority:s}):n==="script"&&Tn.d.X(e,{crossOrigin:i,integrity:a,fetchPriority:s,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};xn.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=sf(t.as,t.crossOrigin);Tn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&Tn.d.M(e)};xn.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,i=sf(n,t.crossOrigin);Tn.d.L(e,n,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};xn.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=sf(t.as,t.crossOrigin);Tn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else Tn.d.m(e)};xn.requestFormReset=function(e){Tn.d.r(e)};xn.unstable_batchedUpdates=function(e,t){return e(t)};xn.useFormState=function(e,t,n){return Ko.H.useFormState(e,t,n)};xn.useFormStatus=function(){return Ko.H.useHostTransitionStatus()};xn.version="19.3.1";function lx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(lx)}catch(e){console.error(e)}}lx(),rx.exports=xn;var EE=rx.exports;/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ke=vE,ux=Pn,bE=EE;function K(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function cx(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Ul(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function fx(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function hx(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Kg(e){if(Ul(e)!==e)throw Error(K(188))}function TE(e){var t=e.alternate;if(!t){if(t=Ul(e),t===null)throw Error(K(188));return t!==e?null:e}for(var n=e,i=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(i=a.return,i!==null){n=i;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return Kg(a),e;if(s===i)return Kg(a),t;s=s.sibling}throw Error(K(188))}if(n.return!==i.return)n=a,i=s;else{for(var r=!1,o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r){for(o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r)throw Error(K(189))}}if(n.alternate!==i)throw Error(K(190))}if(n.tag!==3)throw Error(K(188));return n.stateNode.current===n?e:t}function dx(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=dx(e),t!==null)return t;e=e.sibling}return null}function Hn(e,t,n,i,a,s){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,i,a,s)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&Hn(e.child,t,n,i,a,s))return!0;e=e.sibling}return!1}function Js(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function Qg(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function px(e){var t=[null,null],n=Js(e);return n===null||mx(t,e,n.child,{foundSelf:!1}),t}function mx(e,t,n,i){for(;n!==null;){if(n===t)i.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(i.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&mx(e,t,n.child,i))return!0;n=n.sibling}return!1}function Ze(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(K(559))}}var Ar=null,Zh=null;function AE(e,t,n){return e===n?!0:e===t?(Ar=e,!0):!1}function RE(e,t,n){return e===n?(Zh=e,!1):e===t?(Zh!==null&&(Ar=e),!0):!1}function Jg(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Kh(e,t,n){for(var i=0,a=e;a;a=n(a))i++;a=0;for(var s=t;s;s=n(s))a++;for(;0<i-a;)e=n(e),i--;for(;0<a-i;)t=n(t),a--;for(;i--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var xe=Object.assign,CE=Symbol.for("react.element"),Ql=Symbol.for("react.transitional.element"),Xo=Symbol.for("react.portal"),Rr=Symbol.for("react.fragment"),gx=Symbol.for("react.strict_mode"),Qh=Symbol.for("react.profiler"),_x=Symbol.for("react.consumer"),Bi=Symbol.for("react.context"),rm=Symbol.for("react.forward_ref"),Jh=Symbol.for("react.suspense"),$h=Symbol.for("react.suspense_list"),om=Symbol.for("react.memo"),Va=Symbol.for("react.lazy"),td=Symbol.for("react.activity"),wE=Symbol.for("react.legacy_hidden"),DE=Symbol.for("react.memo_cache_sentinel"),ed=Symbol.for("react.view_transition"),NE=Symbol.for("react.recoverable"),$g=Symbol.iterator;function Do(e){return e===null||typeof e!="object"?null:(e=$g&&e[$g]||e["@@iterator"],typeof e=="function"?e:null)}var UE=Symbol.for("react.client.reference");function nd(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===UE?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Rr:return"Fragment";case Qh:return"Profiler";case gx:return"StrictMode";case Jh:return"Suspense";case $h:return"SuspenseList";case td:return"Activity";case ed:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Xo:return"Portal";case Bi:return e.displayName||"Context";case _x:return(e._context.displayName||"Context")+".Consumer";case rm:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case om:return t=e.displayName||null,t!==null?t:nd(e.type)||"Memo";case Va:t=e._payload,e=e._init;try{return nd(e(t))}catch{}}return null}var ko=Array.isArray,Dt=ux.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,se=bE.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Is={pending:!1,data:null,method:null,action:null},id=[],Cr=-1;function $i(e){return{current:e}}function cn(e){0>Cr||(e.current=id[Cr],id[Cr]=null,Cr--)}function Te(e,t){Cr++,id[Cr]=e.current,e.current=t}var Yi=$i(null),dl=$i(null),$a=$i(null),_c=$i(null);function vc(e,t){switch(Te($a,t),Te(dl,e),Te(Yi,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?h_(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=h_(t),e=By(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}cn(Yi),Te(Yi,e)}function Jr(){cn(Yi),cn(dl),cn($a)}function ad(e){var t=e.memoizedState;t!==null&&(lo._currentValue=t.memoizedState,Te(_c,e)),t=Yi.current;var n=By(t,e.type);t!==n&&(Te(dl,e),Te(Yi,n))}function xc(e){dl.current===e&&(cn(Yi),cn(dl)),_c.current===e&&(cn(_c),lo._currentValue=Is)}var Uf,t0;function Ba(e){if(Uf===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Uf=t&&t[1]||"",t0=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Uf+e+t0}var Lf=!1;function Of(e,t){if(!e||Lf)return"";Lf=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var d=function(){throw Error()};if(Object.defineProperty(d.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(d,[])}catch(_){var c=_}Reflect.construct(e,[],d)}else{try{d.call()}catch(_){c=_}d=!1;try{var p=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),d=!0,new e}finally{d&&(p!==void 0?Object.defineProperty(e.prototype,"props",p):delete e.prototype.props)}}}else{try{throw Error()}catch(_){c=_}(d=e())&&typeof d.catch=="function"&&d.catch(function(){})}}catch(_){if(_&&c&&typeof _.stack=="string")return[_.stack,c.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=i.DetermineComponentFrameRoot(),r=s[0],o=s[1];if(r&&o){var l=r.split(`
`),u=o.split(`
`);for(a=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;a<u.length&&!u[a].includes("DetermineComponentFrameRoot");)a++;if(i===l.length||a===u.length)for(i=l.length-1,a=u.length-1;1<=i&&0<=a&&l[i]!==u[a];)a--;for(;1<=i&&0<=a;i--,a--)if(l[i]!==u[a]){if(i!==1||a!==1)do if(i--,a--,0>a||l[i]!==u[a]){var h=`
`+l[i].replace(" at new "," at ");return e.displayName&&h.includes("<anonymous>")&&(h=h.replace("<anonymous>",e.displayName)),h}while(1<=i&&0<=a);break}}}finally{Lf=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?Ba(n):""}function LE(e,t){switch(e.tag){case 26:case 27:case 5:return Ba(e.type);case 16:return Ba("Lazy");case 13:return e.child!==t&&t!==null?Ba("Suspense Fallback"):Ba("Suspense");case 19:return Ba("SuspenseList");case 0:case 15:return Of(e.type,!1);case 11:return Of(e.type.render,!1);case 1:return Of(e.type,!0);case 31:return Ba("Activity");case 30:return Ba("ViewTransition");default:return""}}function e0(e){try{var t="",n=null;do t+=LE(e,n),n=e,e=e.return;while(e);return t}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var sd=Object.prototype.hasOwnProperty,lm=Ke.unstable_scheduleCallback,Pf=Ke.unstable_cancelCallback,OE=Ke.unstable_shouldYield,PE=Ke.unstable_requestPaint,Qn=Ke.unstable_now,IE=Ke.unstable_getCurrentPriorityLevel,vx=Ke.unstable_ImmediatePriority,xx=Ke.unstable_UserBlockingPriority,Sc=Ke.unstable_NormalPriority,zE=Ke.unstable_LowPriority,Sx=Ke.unstable_IdlePriority,FE=Ke.log,BE=Ke.unstable_setDisableYieldValue,Ll=null,Jn=null;function qa(e){if(typeof FE=="function"&&BE(e),Jn&&typeof Jn.setStrictMode=="function")try{Jn.setStrictMode(Ll,e)}catch{}}var $n=Math.clz32?Math.clz32:VE,HE=Math.log,GE=Math.LN2;function VE(e){return e>>>=0,e===0?32:31-(HE(e)/GE|0)|0}var Jl=256,$l=262144,tu=4194304;function As(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function rf(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var a=0,s=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var o=i&134217727;return o!==0?(i=o&~s,i!==0?a=As(i):(r&=o,r!==0?a=As(r):n||(n=o&~e,n!==0&&(a=As(n))))):(o=i&~s,o!==0?a=As(o):r!==0?a=As(r):n||(n=i&~e,n!==0&&(a=As(n)))),a===0?0:t!==0&&t!==a&&!(t&s)&&(s=a&-a,n=t&-t,s>=n||s===32&&(n&4194048)!==0)?t:a}function Ol(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function yx(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var i=31-$n(n),a=1<<i;t|=e[i],n&=~a}return t}function XE(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Mx(){var e=tu;return tu<<=1,!(tu&62914560)&&(tu=4194304),e}function If(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Pl(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function kE(e,t,n,i,a,s){var r=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,l=e.expirationTimes,u=e.hiddenUpdates;for(n=r&~n;0<n;){var h=31-$n(n),d=1<<h;o[h]=0,l[h]=-1;var c=u[h];if(c!==null)for(u[h]=null,h=0;h<c.length;h++){var p=c[h];p!==null&&(p.lane&=-536870913)}n&=~d}i!==0&&Ex(e,i,0),s!==0&&a===0&&e.tag!==0&&(e.suspendedLanes|=s&~(r&~t))}function Ex(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-$n(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&261930}function bx(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-$n(n),a=1<<i;a&t|e[i]&t&&(e[i]|=t),n&=~a}}function Tx(e,t){var n=t&-t;return n=n&42?1:um(n),n&(e.suspendedLanes|t)?0:n}function um(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function cm(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function Ax(){var e=se.p;return e!==0?e:(e=window.event,e===void 0?32:rM(e.type))}function n0(e,t){var n=se.p;try{return se.p=e,t()}finally{se.p=n}}var ba=Math.random().toString(36).slice(2),rn="__reactFiber$"+ba,Gn="__reactProps$"+ba,xo="__reactContainer$"+ba,i0="__reactEvents$"+ba,YE="__reactListeners$"+ba,qE="__reactHandles$"+ba,a0="__reactResources$"+ba,Il="__reactMarker$"+ba,yc="__reactLoad$"+ba;function of(e){delete e[rn],delete e[Gn],delete e[YE],delete e[qE]}function Ns(e){var t;if(t=e[rn])return t;for(var n=e.parentNode;n;){if(t=n[xo]||n[rn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=S_(e);e!==null;){if(n=e[rn])return n;e=S_(e)}return t}e=n,n=e.parentNode}return null}function So(e){if(e=e[rn]||e[xo]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Yo(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(K(33))}function Br(e){var t=e[a0];return t||(t=e[a0]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function nn(e){e[Il]=!0}function Rx(e){e[yc]=void 0}var Cx=new Set,wx={};function $s(e,t){$r(e,t),$r(e+"Capture",t)}function $r(e,t){for(wx[e]=t,e=0;e<t.length;e++)Cx.add(t[e])}var jE=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),s0={},r0={};function WE(e){return sd.call(r0,e)?!0:sd.call(s0,e)?!1:jE.test(e)?r0[e]=!0:(s0[e]=!0,!1)}var ie=!1;function o0(){var e=ie;return ie=!1,e}function Yu(e,t,n){if(WE(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function eu(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function na(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,i)}}function jn(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Dx(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function ZE(e,t,n){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var a=i.get,s=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(r){n=""+r,s.call(this,r)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function rd(e){if(!e._valueTracker){var t=Dx(e)?"checked":"value";e._valueTracker=ZE(e,t,""+e[t])}}function Nx(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=Dx(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}var KE=/[\n"\\]/g;function hi(e){return e.replace(KE,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function od(e,t,n,i,a,s,r,o){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+jn(t)):e.value!==""+jn(t)&&(e.value=""+jn(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?r==="number"&&e.value==t?zf(e,jn(e.value)):zf(e,jn(t)):n!=null?zf(e,jn(n)):i!=null&&e.removeAttribute("value"),a==null&&s!=null&&(e.defaultChecked=!!s),a!=null&&(e.checked=a&&typeof a!="function"&&typeof a!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+jn(o):e.removeAttribute("name")}function Ux(e,t,n,i,a,s,r,o){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.type=s),t!=null||n!=null){if(!(s!=="submit"&&s!=="reset"||t!=null)){rd(e);return}n=n!=null?""+jn(n):"",t=t!=null?""+jn(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}i=i??a,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=o?e.checked:!!i,e.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),rd(e)}function zf(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Hr(e,t,n,i){if(e=e.options,t){t={};for(var a=0;a<n.length;a++)t["$"+n[a]]=!0;for(n=0;n<e.length;n++)a=t.hasOwnProperty("$"+e[n].value),e[n].selected!==a&&(e[n].selected=a),a&&i&&(e[n].defaultSelected=!0)}else{for(n=""+jn(n),t=null,a=0;a<e.length;a++){if(e[a].value===n){e[a].selected=!0,i&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function Lx(e,t,n){if(t!=null&&(t=""+jn(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+jn(n):""}function Ox(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(K(92));if(ko(i)){if(1<i.length)throw Error(K(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=jn(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i),rd(e)}function to(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var QE=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function l0(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||QE.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function Px(e,t,n){if(t!=null&&typeof t!="object")throw Error(K(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="",ie=!0);for(var a in t)i=t[a],t.hasOwnProperty(a)&&n[a]!==i&&(l0(e,a,i),ie=!0)}else for(var s in t)t.hasOwnProperty(s)&&l0(e,s,t[s])}function fm(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var JE=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),$E=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function qu(e){return $E.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Hi(){}var ld=null;function hm(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var wr=null,Gr=null;function u0(e){var t=So(e);if(t&&(e=t.stateNode)){var n=e[Gn]||null;t:switch(e=t.stateNode,t.type){case"input":if(od(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+hi(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var a=i[Gn]||null;if(!a)throw Error(K(90));od(i,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&Nx(i)}break t;case"textarea":Lx(e,n.value,n.defaultValue);break t;case"select":t=n.value,t!=null&&Hr(e,!!n.multiple,t,!1)}}}var Ff=!1;function Ix(e,t,n){if(Ff)return e(t,n);Ff=!0;try{var i=e(t);return i}finally{if(Ff=!1,(wr!==null||Gr!==null)&&(yf(),wr&&(t=wr,e=Gr,Gr=wr=null,u0(t),e)))for(t=0;t<e.length;t++)u0(e[t])}}function pl(e,t){var n=e.stateNode;if(n===null)return null;var i=n[Gn]||null;if(i===null)return null;n=i[t];t:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break t;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(K(231,t,typeof n));return n}var _a=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ud=!1;if(_a)try{var No={};Object.defineProperty(No,"passive",{get:function(){ud=!0}}),window.addEventListener("test",No,No),window.removeEventListener("test",No,No)}catch{ud=!1}var ja=null,dm=null,ju=null;function zx(){if(ju)return ju;var e,t=dm,n=t.length,i,a="value"in ja?ja.value:ja.textContent,s=a.length;for(e=0;e<n&&t[e]===a[e];e++);var r=n-e;for(i=1;i<=r&&t[n-i]===a[s-i];i++);return ju=a.slice(e,1<i?1-i:void 0)}function Wu(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function nu(){return!0}function c0(){return!1}function wn(e){function t(n,i,a,s,r){this._reactName=n,this._targetInst=a,this.type=i,this.nativeEvent=s,this.target=r,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?nu:c0,this.isPropagationStopped=c0,this}return xe(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=nu)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=nu)},persist:function(){},isPersistent:nu}),t}var gs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},lf=wn(gs),zl=xe({},gs,{view:0,detail:0}),tb=wn(zl),Bf,Hf,Uo,uf=xe({},zl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:pm,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Uo&&(Uo&&e.type==="mousemove"?(Bf=e.screenX-Uo.screenX,Hf=e.screenY-Uo.screenY):Hf=Bf=0,Uo=e),Bf)},movementY:function(e){return"movementY"in e?e.movementY:Hf}}),f0=wn(uf),eb=xe({},uf,{dataTransfer:0}),nb=wn(eb),ib=xe({},zl,{relatedTarget:0}),Gf=wn(ib),ab=xe({},gs,{animationName:0,elapsedTime:0,pseudoElement:0}),sb=wn(ab),rb=xe({},gs,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),ob=wn(rb),lb=xe({},gs,{data:0}),h0=wn(lb),ub={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},cb={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},fb={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function hb(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=fb[e])?!!t[e]:!1}function pm(){return hb}var db=xe({},zl,{key:function(e){if(e.key){var t=ub[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Wu(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?cb[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:pm,charCode:function(e){return e.type==="keypress"?Wu(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Wu(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),pb=wn(db),mb=xe({},uf,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),d0=wn(mb),gb=xe({},gs,{submitter:0}),_b=wn(gb),vb=xe({},zl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:pm}),xb=wn(vb),Sb=xe({},gs,{propertyName:0,elapsedTime:0,pseudoElement:0}),yb=wn(Sb),Mb=xe({},uf,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Eb=wn(Mb),bb=xe({},gs,{newState:0,oldState:0,source:0}),Tb=wn(bb),Ab=[9,13,27,32],mm=_a&&"CompositionEvent"in window,Qo=null;_a&&"documentMode"in document&&(Qo=document.documentMode);var Rb=_a&&"TextEvent"in window&&!Qo,Fx=_a&&(!mm||Qo&&8<Qo&&11>=Qo),p0=" ",m0=!1;function Bx(e,t){switch(e){case"keyup":return Ab.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Hx(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Dr=!1;function Cb(e,t){switch(e){case"compositionend":return Hx(t);case"keypress":return t.which!==32?null:(m0=!0,p0);case"textInput":return e=t.data,e===p0&&m0?null:e;default:return null}}function wb(e,t){if(Dr)return e==="compositionend"||!mm&&Bx(e,t)?(e=zx(),ju=dm=ja=null,Dr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Fx&&t.locale!=="ko"?null:t.data;default:return null}}var Db={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function g0(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Db[e.type]:t==="textarea"}function Gx(e,t,n,i){wr?Gr?Gr.push(i):Gr=[i]:wr=i,t=Xc(t,"onChange"),0<t.length&&(n=new lf("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var Jo=null,ml=null;function Nb(e){Iy(e,0)}function cf(e){var t=Yo(e);if(Nx(t))return e}function _0(e,t){if(e==="change")return t}var Vx=!1;if(_a){var Vf;if(_a){var Xf="oninput"in document;if(!Xf){var v0=document.createElement("div");v0.setAttribute("oninput","return;"),Xf=typeof v0.oninput=="function"}Vf=Xf}else Vf=!1;Vx=Vf&&(!document.documentMode||9<document.documentMode)}function x0(){Jo&&(Jo.detachEvent("onpropertychange",Xx),ml=Jo=null)}function Xx(e){if(e.propertyName==="value"&&cf(ml)){var t=[];Gx(t,ml,e,hm(e)),Ix(Nb,t)}}function Ub(e,t,n){e==="focusin"?(x0(),Jo=t,ml=n,Jo.attachEvent("onpropertychange",Xx)):e==="focusout"&&x0()}function Lb(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return cf(ml)}function Ob(e,t){if(e==="click")return cf(t)}function Pb(e,t){if(e==="input"||e==="change")return cf(t)}function Ib(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var ei=typeof Object.is=="function"?Object.is:Ib;function gl(e,t){if(ei(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var a=n[i];if(!sd.call(t,a)||!ei(e[a],t[a]))return!1}return!0}function cd(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function S0(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function y0(e,t){var n=S0(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=S0(n)}}function kx(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?kx(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Yx(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=cd(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=cd(e.document)}return t}function gm(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var zb=_a&&"documentMode"in document&&11>=document.documentMode,Nr=null,fd=null,$o=null,hd=!1;function M0(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;hd||Nr==null||Nr!==cd(i)||(i=Nr,"selectionStart"in i&&gm(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),$o&&gl($o,i)||($o=i,i=Xc(fd,"onSelect"),0<i.length&&(t=new lf("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=Nr)))}function Ss(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Ur={animationend:Ss("Animation","AnimationEnd"),animationiteration:Ss("Animation","AnimationIteration"),animationstart:Ss("Animation","AnimationStart"),transitionrun:Ss("Transition","TransitionRun"),transitionstart:Ss("Transition","TransitionStart"),transitioncancel:Ss("Transition","TransitionCancel"),transitionend:Ss("Transition","TransitionEnd")},kf={},qx={};_a&&(qx=document.createElement("div").style,"AnimationEvent"in window||(delete Ur.animationend.animation,delete Ur.animationiteration.animation,delete Ur.animationstart.animation),"TransitionEvent"in window||delete Ur.transitionend.transition);function tr(e){if(kf[e])return kf[e];if(!Ur[e])return e;var t=Ur[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in qx)return kf[e]=t[n];return e}var jx=tr("animationend"),Wx=tr("animationiteration"),Zx=tr("animationstart"),Fb=tr("transitionrun"),Bb=tr("transitionstart"),Hb=tr("transitioncancel"),Kx=tr("transitionend"),Qx=new Map,dd="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");dd.push("scrollEnd");function Ci(e,t){Qx.set(e,t),$s(t,[e])}var Gb=0;function va(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Ri.identifierPrefix;var n=Gb++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function E0(e){if(e==null||typeof e=="string")return e;var t=null,n=Wr;if(n!==null)for(var i=0;i<n.length;i++){var a=e[n[i]];if(a!=null){if(a==="none")return"none";t=t==null?a:t+(" "+a)}}return t??e.default}function Ta(e,t){return e=E0(e),t=E0(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Mc=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},oi=[],Lr=0,_m=0;function ff(){for(var e=Lr,t=_m=Lr=0;t<e;){var n=oi[t];oi[t++]=null;var i=oi[t];oi[t++]=null;var a=oi[t];oi[t++]=null;var s=oi[t];if(oi[t++]=null,i!==null&&a!==null){var r=i.pending;r===null?a.next=a:(a.next=r.next,r.next=a),i.pending=a}s!==0&&Jx(n,a,s)}}function hf(e,t,n,i){oi[Lr++]=e,oi[Lr++]=t,oi[Lr++]=n,oi[Lr++]=i,_m|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function vm(e,t,n,i){return hf(e,t,n,i),Ec(e)}function er(e,t){return hf(e,null,null,t),Ec(e)}function Jx(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var a=!1,s=e.return;s!==null;)s.childLanes|=n,i=s.alternate,i!==null&&(i.childLanes|=n),s.tag===22&&(e=s.stateNode,e===null||e._visibility&1||(a=!0)),e=s,s=s.return;return e.tag===3?(s=e.stateNode,a&&t!==null&&(a=31-$n(n),e=s.hiddenUpdates,i=e[a],i===null?e[a]=[t]:i.push(t),t.lane=n|536870912),s):null}function Ec(e){if(50<ul)throw ul=0,ac=null,Error(K(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Or={};function Vb(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function On(e,t,n,i){return new Vb(e,t,n,i)}function xm(e){return e=e.prototype,!(!e||!e.isReactComponent)}function pa(e,t){var n=e.alternate;return n===null?(n=On(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function $x(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Zu(e,t,n,i,a,s){var r=0;if(i=e,typeof i=="function")xm(i)&&(r=1);else if(typeof i=="string")r=g1(e,n,Yi.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(i){case td:return e=On(31,n,t,a),e.elementType=td,e.lanes=s,e;case Rr:return zs(n.children,a,s,t);case gx:r=8,a|=24;break;case Qh:return e=On(12,n,t,a|2),e.elementType=Qh,e.lanes=s,e;case Jh:return e=On(13,n,t,a),e.elementType=Jh,e.lanes=s,e;case $h:return e=On(19,n,t,a),e.elementType=$h,e.lanes=s,e;case wE:case ed:return e=a|32,e=On(30,n,t,e),e.elementType=ed,e.lanes=s,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case Bi:r=10;break t;case _x:r=9;break t;case rm:r=11;break t;case om:r=14;break t;case Va:r=16,i=null;break t}r=29,n=Error(K(130,e===null?"null":typeof e,"")),i=null}return t=On(r,n,t,a),t.elementType=e,t.type=i,t.lanes=s,t}function zs(e,t,n,i){return e=On(7,e,i,t),e.lanes=n,e}function Yf(e,t,n){return e=On(6,e,null,t),e.lanes=n,e}function tS(e){var t=On(18,null,null,0);return t.stateNode=e,t}function qf(e,t,n){return t=On(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var b0=new WeakMap;function di(e,t){if(typeof e=="object"&&e!==null){var n=b0.get(e);return n!==void 0?n:(t={value:e,source:t,stack:e0(t)},b0.set(e,t),t)}return{value:e,source:t,stack:e0(t)}}var Pr=[],Ir=0,bc=null,_l=0,ui=[],ci=0,us=null,Gi=1,Vi="";function ua(e,t){Pr[Ir++]=_l,Pr[Ir++]=bc,bc=e,_l=t}function eS(e,t,n){ui[ci++]=Gi,ui[ci++]=Vi,ui[ci++]=us,us=e;var i=Gi;e=Vi;var a=32-$n(i)-1;i&=~(1<<a),n+=1;var s=32-$n(t)+a;if(30<s){var r=a-a%5;s=(i&(1<<r)-1).toString(32),i>>=r,a-=r,Gi=1<<32-$n(t)+a|n<<a|i,Vi=s+e}else Gi=1<<s|n<<a|i,Vi=e}function df(e){e.return!==null&&(ua(e,1),eS(e,1,0))}function Sm(e){for(;e===bc;)bc=Pr[--Ir],Pr[Ir]=null,_l=Pr[--Ir],Pr[Ir]=null;for(;e===us;)us=ui[--ci],ui[ci]=null,Vi=ui[--ci],ui[ci]=null,Gi=ui[--ci],ui[ci]=null}function nS(e,t){ui[ci++]=Gi,ui[ci++]=Vi,ui[ci++]=us,Gi=t.id,Vi=t.overflow,us=e}var an=null,Ee=null,kt=!1,ts=null,pi=!1,pd=Error(K(519));function cs(e){var t=Error(K(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw vl(di(t,e)),pd}function T0(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[rn]=e,t[Gn]=i,n){case"dialog":Wt("cancel",t),Wt("close",t);break;case"iframe":case"object":case"embed":Wt("load",t);break;case"video":case"audio":for(n=0;n<Ml.length;n++)Wt(Ml[n],t);break;case"source":Wt("error",t);break;case"img":case"image":case"link":Wt("error",t),Wt("load",t);break;case"details":Wt("toggle",t);break;case"input":Wt("invalid",t),Ux(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":Wt("invalid",t);break;case"textarea":Wt("invalid",t),Ox(t,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||Fy(t.textContent,n)?(i.popover!=null&&(Wt("beforetoggle",t),Wt("toggle",t)),i.onScroll!=null&&Wt("scroll",t),i.onScrollEnd!=null&&Wt("scrollend",t),i.onClick!=null&&(t.onclick=Hi),t=!0):t=!1,t||cs(e,!0)}function Tc(e){for(an=e.return;an;)switch(an.tag){case 5:case 31:case 13:pi=!1;return;case 27:case 3:pi=!0;return;default:an=an.return}}function sr(e){if(e!==an)return!1;if(!kt)return Tc(e),kt=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||Jd(e.type,e.memoizedProps)),n=!n),n&&Ee&&cs(e),Tc(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(K(317));Ee=x_(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(K(317));Ee=x_(e)}else t===27?(t=Ee,_s(e.type)?(e=np,np=null,Ee=e):Ee=t):Ee=an?gi(e.stateNode.nextSibling):null;return!0}function Gs(){Ee=an=null,kt=!1}function jf(){var e=ts;return e!==null&&(Un===null?Un=e:Un.push.apply(Un,e),ts=null),e}function vl(e){ts===null?ts=[e]:ts.push(e)}var md=$i(null),nr=null,ha=null;function Wa(e,t,n){Te(md,t._currentValue),t._currentValue=n}function ma(e){e._currentValue=md.current,cn(md)}function Ku(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function gd(e,t,n,i){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var s=a.dependencies;if(s!==null){var r=a.child;s=s.firstContext;t:for(;s!==null;){var o=s;s=a;for(var l=0;l<t.length;l++)if(o.context===t[l]){s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),Ku(s.return,n,e),i||(r=null);break t}s=o.next}}else if(a.tag===18){if(r=a.return,r===null)throw Error(K(341));r.lanes|=n,s=r.alternate,s!==null&&(s.lanes|=n),Ku(r,n,e),r=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,r=a.alternate,r!==null&&(r.lanes|=n),Ku(a.return,n,e),r=a.child,r=r!==null?r.sibling:null):r=a.child;if(r!==null)r.return=a;else for(r=a;r!==null;){if(r===e){r=null;break}if(a=r.sibling,a!==null){a.return=r.return,r=a;break}r=r.return}a=r}}function Vs(e,t,n,i){e=null;for(var a=t,s=!1;a!==null;){if(!s){if(a.flags&524288)s=!0;else if(a.flags&262144)break}if(a.tag===10){var r=a.alternate;if(r===null)throw Error(K(387));if(r=r.memoizedProps,r!==null){var o=a.type;ei(a.pendingProps.value,r.value)||(e!==null?e.push(o):e=[o])}}else if(a===_c.current){if(r=a.alternate,r===null)throw Error(K(387));r.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e!==null?e.push(lo):e=[lo])}a=a.return}return e!==null&&gd(t,e,n,i),t.flags|=262144,e!==null}function Ac(e){for(e=e.firstContext;e!==null;){if(!ei(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Xs(e){nr=e,ha=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function on(e){return iS(nr,e)}function iu(e,t){return nr===null&&Xs(e),iS(e,t)}function iS(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},ha===null){if(e===null)throw Error(K(308));ha=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else ha=ha.next=t;return n}var Xb=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},kb=Ke.unstable_scheduleCallback,Yb=Ke.unstable_NormalPriority,Xe={$$typeof:Bi,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ym(){return{controller:new Xb,data:new Map,refCount:0}}function Fl(e){e.refCount--,e.refCount===0&&kb(Yb,function(){e.controller.abort()})}function A0(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var i=t[e];n.indexOf(i)===-1&&n.push(i)}}}var qo=null;function qb(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var tl=null,_d=0,ks=0,Vr=null;function jb(e,t){if(tl===null){var n=tl=[];_d=0,ks=Zm(),Vr={status:"pending",value:void 0,then:function(i){n.push(i)}}}return _d++,t.then(R0,R0),t}function R0(){if(--_d===0&&(qo=null,tl!==null)){Vr!==null&&(Vr.status="fulfilled");var e=tl;tl=null,ks=0,Vr=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Wb(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(a){n.push(a)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var a=0;a<n.length;a++)(0,n[a])(t)},function(a){for(i.status="rejected",i.reason=a,a=0;a<n.length;a++)(0,n[a])(void 0)}),i}var C0=Dt.S;Dt.S=function(e,t){if(yy=Qn(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&jb(e,t),qo!==null)for(var n=so;n!==null;)A0(n,qo),n=n.next;if(n=e.types,n!==null){for(var i=so;i!==null;)A0(i,n),i=i.next;if(ks!==0){i=qo,i===null&&(i=qo=[]);for(var a=0;a<n.length;a++){var s=n[a];i.indexOf(s)===-1&&i.push(s)}}}C0!==null&&C0(e,t)};var Fs=$i(null);function Mm(){var e=Fs.current;return e!==null?e:ve.pooledCache}function Qu(e,t){t===null?Te(Fs,Fs.current):Te(Fs,t.pool)}function aS(){var e=Mm();return e===null?null:{parent:Xe._currentValue,pool:e}}var yo=Error(K(460)),Em=Error(K(474)),pf=Error(K(542)),Rc={then:function(){}};function w0(e){return e=e.status,e==="fulfilled"||e==="rejected"}function sS(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Hi,Hi),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,N0(e),e===void 0&&!("reason"in t)?Error(K(600)):e;default:if(typeof t.status=="string")t.then(Hi,Hi);else{if(e=ve,e!==null&&100<e.shellSuspendCounter)throw Error(K(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var a=t;a.status="fulfilled",a.value=i}},function(i){if(t.status==="pending"){var a=t;a.status="rejected",a.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,N0(e),e}throw Bs=t,yo}}function Rs(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Bs=n,yo):n}}var Bs=null;function D0(){if(Bs===null)throw Error(K(459));var e=Bs;return Bs=null,e}function N0(e){if(e===yo||e===pf)throw Error(K(483))}var Xr=null,xl=0;function au(e){var t=xl;return xl+=1,Xr===null&&(Xr=[]),sS(Xr,e,t)}function Na(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function su(e,t){throw t.$$typeof===CE?Error(K(525)):(e=Object.prototype.toString.call(t),Error(K(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function rS(e){function t(f,m){if(e){var v=f.deletions;v===null?(f.deletions=[m],f.flags|=16):v.push(m)}}function n(f,m){if(!e)return null;for(;m!==null;)t(f,m),m=m.sibling;return null}function i(f){for(var m=new Map;f!==null;)f.key===null?m.set(f.index,f):m.set(f.key,f),f=f.sibling;return m}function a(f,m){return f=pa(f,m),f.index=0,f.sibling=null,f}function s(f,m,v){return f.index=v,e?(v=f.alternate,v!==null?(v=v.index,v<m?(f.flags|=2,m):v):(f.flags|=134217730,m)):(f.flags|=1048576,m)}function r(f){return e&&f.alternate===null&&(f.flags|=134217730),f}function o(f,m,v,y){return m===null||m.tag!==6?(m=Yf(v,f.mode,y),m.return=f,m):(m=a(m,v),m.return=f,m)}function l(f,m,v,y){var A=v.type;return A===Rr?(f=h(f,m,v.props.children,y,v.key),Na(f,v),f):m!==null&&(m.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===Va&&Rs(A)===m.type)?(m=a(m,v.props),Na(m,v),m.return=f,m):(m=Zu(v.type,v.key,v.props,null,f.mode,y),Na(m,v),m.return=f,m)}function u(f,m,v,y){return m===null||m.tag!==4||m.stateNode.containerInfo!==v.containerInfo||m.stateNode.implementation!==v.implementation?(m=qf(v,f.mode,y),m.return=f,m):(m=a(m,v.children||[]),m.return=f,m)}function h(f,m,v,y,A){return m===null||m.tag!==7?(m=zs(v,f.mode,y,A),m.return=f,m):(m=a(m,v),m.return=f,m)}function d(f,m,v){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=Yf(""+m,f.mode,v),m.return=f,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Ql:return v=Zu(m.type,m.key,m.props,null,f.mode,v),Na(v,m),v.return=f,v;case Xo:return m=qf(m,f.mode,v),m.return=f,m;case Va:return m=Rs(m),d(f,m,v)}if(ko(m)||Do(m))return m=zs(m,f.mode,v,null),m.return=f,m;if(typeof m.then=="function")return d(f,au(m),v);if(m.$$typeof===Bi)return d(f,iu(f,m),v);su(f,m)}return null}function c(f,m,v,y){var A=m!==null?m.key:null;if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return A!==null?null:o(f,m,""+v,y);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Ql:return v.key===A?l(f,m,v,y):null;case Xo:return v.key===A?u(f,m,v,y):null;case Va:return v=Rs(v),c(f,m,v,y)}if(ko(v)||Do(v))return A!==null?null:h(f,m,v,y,null);if(typeof v.then=="function")return c(f,m,au(v),y);if(v.$$typeof===Bi)return c(f,m,iu(f,v),y);su(f,v)}return null}function p(f,m,v,y,A){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return f=f.get(v)||null,o(m,f,""+y,A);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Ql:return f=f.get(y.key===null?v:y.key)||null,l(m,f,y,A);case Xo:return f=f.get(y.key===null?v:y.key)||null,u(m,f,y,A);case Va:return y=Rs(y),p(f,m,v,y,A)}if(ko(y)||Do(y))return f=f.get(v)||null,h(m,f,y,A,null);if(typeof y.then=="function")return p(f,m,v,au(y),A);if(y.$$typeof===Bi)return p(f,m,v,iu(m,y),A);su(m,y)}return null}function _(f,m,v,y){for(var A=null,T=null,C=m,S=m=0,R=null;C!==null&&S<v.length;S++){C.index>S?(R=C,C=null):R=C.sibling;var N=c(f,C,v[S],y);if(N===null){C===null&&(C=R);break}e&&C&&N.alternate===null&&t(f,C),m=s(N,m,S),T===null?A=N:T.sibling=N,T=N,C=R}if(S===v.length)return n(f,C),kt&&ua(f,S),A;if(C===null){for(;S<v.length;S++)C=d(f,v[S],y),C!==null&&(m=s(C,m,S),T===null?A=C:T.sibling=C,T=C);return kt&&ua(f,S),A}for(C=i(C);S<v.length;S++)R=p(C,f,S,v[S],y),R!==null&&(e&&(N=R.alternate,N!==null&&C.delete(N.key===null?S:N.key)),m=s(R,m,S),T===null?A=R:T.sibling=R,T=R);return e&&C.forEach(function(D){return t(f,D)}),kt&&ua(f,S),A}function M(f,m,v,y){if(v==null)throw Error(K(151));for(var A=null,T=null,C=m,S=m=0,R=null,N=v.next();C!==null&&!N.done;S++,N=v.next()){C.index>S?(R=C,C=null):R=C.sibling;var D=c(f,C,N.value,y);if(D===null){C===null&&(C=R);break}e&&C&&D.alternate===null&&t(f,C),m=s(D,m,S),T===null?A=D:T.sibling=D,T=D,C=R}if(N.done)return n(f,C),kt&&ua(f,S),A;if(C===null){for(;!N.done;S++,N=v.next())N=d(f,N.value,y),N!==null&&(m=s(N,m,S),T===null?A=N:T.sibling=N,T=N);return kt&&ua(f,S),A}for(C=i(C);!N.done;S++,N=v.next())N=p(C,f,S,N.value,y),N!==null&&(e&&(R=N.alternate,R!==null&&C.delete(R.key===null?S:R.key)),m=s(N,m,S),T===null?A=N:T.sibling=N,T=N);return e&&C.forEach(function(B){return t(f,B)}),kt&&ua(f,S),A}function g(f,m,v,y){if(typeof v=="object"&&v!==null&&v.type===Rr&&v.key===null&&v.props.ref===void 0&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case Ql:t:{for(var A=v.key;m!==null;){if(m.key===A){if(A=v.type,A===Rr){if(m.tag===7){n(f,m.sibling),y=a(m,v.props.children),Na(y,v),y.return=f,f=y;break t}}else if(m.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===Va&&Rs(A)===m.type){n(f,m.sibling),y=a(m,v.props),Na(y,v),y.return=f,f=y;break t}n(f,m);break}else t(f,m);m=m.sibling}v.type===Rr?(y=zs(v.props.children,f.mode,y,v.key),Na(y,v),y.return=f,f=y):(y=Zu(v.type,v.key,v.props,null,f.mode,y),Na(y,v),y.return=f,f=y)}return r(f);case Xo:t:{for(A=v.key;m!==null;){if(m.key===A)if(m.tag===4&&m.stateNode.containerInfo===v.containerInfo&&m.stateNode.implementation===v.implementation){n(f,m.sibling),y=a(m,v.children||[]),y.return=f,f=y;break t}else{n(f,m);break}else t(f,m);m=m.sibling}y=qf(v,f.mode,y),y.return=f,f=y}return r(f);case Va:return v=Rs(v),g(f,m,v,y)}if(ko(v))return _(f,m,v,y);if(Do(v)){if(A=Do(v),typeof A!="function")throw Error(K(150));return v=A.call(v),M(f,m,v,y)}if(typeof v.then=="function")return g(f,m,au(v),y);if(v.$$typeof===Bi)return g(f,m,iu(f,v),y);su(f,v)}return typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint"?(v=""+v,m!==null&&m.tag===6?(n(f,m.sibling),y=a(m,v),y.return=f,f=y):(n(f,m),y=Yf(v,f.mode,y),y.return=f,f=y),r(f)):n(f,m)}return function(f,m,v,y){try{xl=0;var A=g(f,m,v,y);return Xr=null,A}catch(C){if(C===yo||C===pf)throw C;var T=On(29,C,null,f.mode);return T.lanes=y,T.return=f,T}finally{}}}var Ys=rS(!0),oS=rS(!1),Xa=!1;function bm(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function vd(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function es(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ns(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,ae&2){var a=i.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),i.pending=t,t=Ec(e),Jx(e,null,n),t}return hf(e,i,t,n),Ec(e)}function el(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,bx(e,n)}}function Wf(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var a=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};s===null?a=s=r:s=s.next=r,n=n.next}while(n!==null);s===null?a=s=t:s=s.next=t}else a=s=t;n={baseState:i.baseState,firstBaseUpdate:a,lastBaseUpdate:s,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var xd=!1;function nl(){if(xd){var e=Vr;if(e!==null)throw e}}function il(e,t,n,i){xd=!1;var a=e.updateQueue;Xa=!1;var s=a.firstBaseUpdate,r=a.lastBaseUpdate,o=a.shared.pending;if(o!==null){a.shared.pending=null;var l=o,u=l.next;l.next=null,r===null?s=u:r.next=u,r=l;var h=e.alternate;h!==null&&(h=h.updateQueue,o=h.lastBaseUpdate,o!==r&&(o===null?h.firstBaseUpdate=u:o.next=u,h.lastBaseUpdate=l))}if(s!==null){var d=a.baseState;r=0,h=u=l=null,o=s;do{var c=o.lane&-536870913,p=c!==o.lane;if(p?($t&c)===c:(i&c)===c){c!==0&&c===ks&&(xd=!0),h!==null&&(h=h.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var _=e,M=o;c=t;var g=n;switch(M.tag){case 1:if(_=M.payload,typeof _=="function"){d=_.call(g,d,c);break t}d=_;break t;case 3:_.flags=_.flags&-65537|128;case 0:if(_=M.payload,c=typeof _=="function"?_.call(g,d,c):_,c==null)break t;d=xe({},d,c);break t;case 2:Xa=!0}}c=o.callback,c!==null&&(e.flags|=64,p&&(e.flags|=8192),p=a.callbacks,p===null?a.callbacks=[c]:p.push(c))}else p={lane:c,tag:o.tag,payload:o.payload,callback:o.callback,next:null},h===null?(u=h=p,l=d):h=h.next=p,r|=c;if(o=o.next,o===null){if(o=a.shared.pending,o===null)break;p=o,o=p.next,p.next=null,a.lastBaseUpdate=p,a.shared.pending=null}}while(!0);h===null&&(l=d),a.baseState=l,a.firstBaseUpdate=u,a.lastBaseUpdate=h,s===null&&(a.shared.lanes=0),ds|=r,e.lanes=r,e.memoizedState=d}}function lS(e,t){if(typeof e!="function")throw Error(K(191,e));e.call(t)}function uS(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)lS(n[e],t)}var fs=$i(null),Cc=$i(0);function U0(e,t){e=Ma,Te(Cc,e),Te(fs,t),Ma=e|t.baseLanes}function Sd(){Te(Cc,Ma),Te(fs,fs.current)}function Tm(){Ma=Cc.current,cn(fs),cn(Cc)}var dn=$i(null),vn=null;function is(e){var t=e.alternate;Te(fn,fn.current&1),Te(dn,e),vn===null&&(t===null||fs.current!==null||t.memoizedState!==null)&&(vn=e)}function yd(e){Te(fn,fn.current),Te(dn,e),vn===null&&(vn=e)}function cS(e){e.tag===22?(Te(fn,fn.current),Te(dn,e),vn===null&&(vn=e)):as()}function as(){Te(fn,fn.current),Te(dn,dn.current)}function Wn(e){cn(dn),vn===e&&(vn=null),cn(fn)}var fn=$i(0);function Sl(e,t){Te(dn,dn.current),Te(fn,t)}function Am(e){cn(fn),cn(dn),vn===e&&(vn=null)}function wc(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||ep(n)||$m(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var xa=0,Ft=null,pe=null,Ve=null,Dc=!1,kr=!1,qs=!1,Nc=0,yl=0,Yr=null,Zb=0;function Le(){throw Error(K(321))}function Rm(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!ei(e[n],t[n]))return!1;return!0}function Cm(e,t,n,i,a,s){return xa=s,Ft=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Dt.H=e===null||e.memoizedState===null?GS:VS,qs=!1,s=n(i,a),qs=!1,kr&&(s=hS(t,n,i,a)),fS(e),s}function fS(e){Dt.H=Uc;var t=pe!==null&&pe.next!==null;if(xa=0,Ve=pe=Ft=null,Dc=!1,yl=0,Yr=null,t)throw Error(K(300));e===null||ke||(e=e.dependencies,e!==null&&Ac(e)&&(ke=!0))}function hS(e,t,n,i){Ft=e;var a=0;do{if(kr&&(Yr=null),yl=0,kr=!1,25<=a)throw Error(K(301));if(a+=1,Ve=pe=null,e.updateQueue!=null){var s=e.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}Dt.H=iT,s=t(n,i)}while(kr);return s}function Kb(){var e=Dt.H,t=e.useState()[0];return t=typeof t.then=="function"?Bl(t):t,e=e.useState()[0],(pe!==null?pe.memoizedState:null)!==e&&(Ft.flags|=1024),t}function wm(){var e=Nc!==0;return Nc=0,e}function Dm(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Nm(e){if(Dc){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Dc=!1}xa=0,Ve=pe=Ft=null,kr=!1,yl=Nc=0,Yr=null}function bn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ve===null?Ft.memoizedState=Ve=e:Ve=Ve.next=e,Ve}function He(){if(pe===null){var e=Ft.alternate;e=e!==null?e.memoizedState:null}else e=pe.next;var t=Ve===null?Ft.memoizedState:Ve.next;if(t!==null)Ve=t,pe=e;else{if(e===null)throw Ft.alternate===null?Error(K(467)):Error(K(310));pe=e,e={memoizedState:pe.memoizedState,baseState:pe.baseState,baseQueue:pe.baseQueue,queue:pe.queue,next:null},Ve===null?Ft.memoizedState=Ve=e:Ve=Ve.next=e}return Ve}function mf(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Bl(e){var t=yl;return yl+=1,Yr===null&&(Yr=[]),e=sS(Yr,e,t),t=Ft,(Ve===null?t.memoizedState:Ve.next)===null&&(t=t.alternate,Dt.H=t===null||t.memoizedState===null?GS:VS),e}function gf(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Bl(e);if(e.$$typeof===NE)return;if(e.$$typeof===Bi)return on(e)}throw Error(K(438,String(e)))}function Um(e){var t=null,n=Ft.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=Ft.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(a){return a.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=mf(),Ft.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=DE;return t.index++,n}function Sa(e,t){return typeof t=="function"?t(e):t}function Ju(e){var t=He();return Lm(t,pe,e)}function Lm(e,t,n){var i=e.queue;if(i===null)throw Error(K(311));i.lastRenderedReducer=n;var a=e.baseQueue,s=i.pending;if(s!==null){if(a!==null){var r=a.next;a.next=s.next,s.next=r}t.baseQueue=a=s,i.pending=null}if(s=e.baseState,a===null)e.memoizedState=s;else{t=a.next;var o=r=null,l=null,u=t,h=!1;do{var d=u.lane&-536870913;if(d!==u.lane?($t&d)===d:(xa&d)===d){var c=u.revertLane;if(c===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),d===ks&&(h=!0);else if((xa&c)===c){u=u.next,c===ks&&(h=!0);continue}else d={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(o=l=d,r=s):l=l.next=d,Ft.lanes|=c,ds|=c;d=u.action,qs&&n(s,d),s=u.hasEagerState?u.eagerState:n(s,d)}else c={lane:d,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(o=l=c,r=s):l=l.next=c,Ft.lanes|=d,ds|=d;u=u.next}while(u!==null&&u!==t);if(l===null?r=s:l.next=o,!ei(s,e.memoizedState)&&(ke=!0,h&&(n=Vr,n!==null)))throw n;e.memoizedState=s,e.baseState=r,e.baseQueue=l,i.lastRenderedState=s}return a===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function Zf(e){var t=He(),n=t.queue;if(n===null)throw Error(K(311));n.lastRenderedReducer=e;var i=n.dispatch,a=n.pending,s=t.memoizedState;if(a!==null){n.pending=null;var r=a=a.next;do s=e(s,r.action),r=r.next;while(r!==a);ei(s,t.memoizedState)||(ke=!0),t.memoizedState=s,t.baseQueue===null&&(t.baseState=s),n.lastRenderedState=s}return[s,i]}function dS(e,t,n){var i=Ft,a=He(),s=kt;if(s){if(n===void 0)throw Error(K(407));n=n()}else n=t();var r=!ei((pe||a).memoizedState,n);if(r&&(a.memoizedState=n,ke=!0),a=a.queue,Om(gS.bind(null,i,a,e),[e]),e=a.getSnapshot!==t||r||Ve!==null&&(Ve.memoizedState.tag&1)!==0,eo(e?9:8,{destroy:void 0},mS.bind(null,i,a,n,t),null),e){if(i.flags|=2048,ve===null)throw Error(K(349));s||xa&127||pS(i,t,n)}return n}function pS(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Ft.updateQueue,t===null?(t=mf(),Ft.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function mS(e,t,n,i){t.value=n,t.getSnapshot=i,_S(t)&&vS(e)}function gS(e,t,n){return n(function(){_S(t)&&vS(e)})}function _S(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!ei(e,n)}catch{return!0}}function vS(e){var t=er(e,2);t!==null&&In(t,e,2)}function Md(e){var t=bn();if(typeof e=="function"){var n=e;if(e=n(),qs){qa(!0);try{n()}finally{qa(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sa,lastRenderedState:e},t}function xS(e,t,n,i){return e.baseState=n,Lm(e,pe,typeof i=="function"?i:Sa)}function Qb(e,t,n,i,a){if(vf(e))throw Error(K(485));if(e=t.action,e!==null){var s={payload:a,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){s.listeners.push(r)}};Dt.T!==null?n(!0):s.isTransition=!1,i(s),n=t.pending,n===null?(s.next=t.pending=s,SS(t,s)):(s.next=n.next,t.pending=n.next=s)}}function SS(e,t){var n=t.action,i=t.payload,a=e.state;if(t.isTransition){var s=Dt.T,r={};r.types=s!==null?s.types:null,Dt.T=r;try{var o=n(a,i),l=Dt.S;l!==null&&l(r,o),L0(e,t,o)}catch(u){Ed(e,t,u)}finally{s!==null&&r.types!==null&&(s.types=r.types),Dt.T=s}}else try{s=n(a,i),L0(e,t,s)}catch(u){Ed(e,t,u)}}function L0(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){O0(e,t,i)},function(i){return Ed(e,t,i)}):O0(e,t,n)}function O0(e,t,n){t.status="fulfilled",t.value=n,yS(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,SS(e,n)))}function Ed(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,yS(t),t=t.next;while(t!==i)}e.action=null}function yS(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function MS(e,t){return t}function P0(e,t){if(kt){var n=ve.formState;if(n!==null){t:{var i=Ft;if(kt){if(Ee){e:{for(var a=Ee,s=pi;a.nodeType!==8;){if(!s){a=null;break e}if(a=gi(a.nextSibling),a===null){a=null;break e}}s=a.data,a=s==="F!"||s==="F"?a:null}if(a){Ee=gi(a.nextSibling),i=a.data==="F!";break t}}cs(i)}i=!1}i&&(t=n[0])}}return n=bn(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:MS,lastRenderedState:t},n.queue=i,n=FS.bind(null,Ft,i),i.dispatch=n,i=Md(!1),s=Fm.bind(null,Ft,!1,i.queue),i=bn(),a={state:t,dispatch:null,action:e,pending:null},i.queue=a,n=Qb.bind(null,Ft,a,s,n),a.dispatch=n,i.memoizedState=e,[t,n,!1]}function I0(e){var t=He();return ES(t,pe,e)}function ES(e,t,n){if(t=Lm(e,t,MS)[0],e=Ju(Sa)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=Bl(t)}catch(r){throw r===yo?pf:r}else i=t;t=He();var a=t.queue,s=a.dispatch;return n!==t.memoizedState&&(Ft.flags|=2048,eo(9,{destroy:void 0},Jb.bind(null,a,n),null)),[i,s,e]}function Jb(e,t){e.action=t}function z0(e){var t=He(),n=pe;if(n!==null)return ES(t,n,e);He(),t=t.memoizedState,n=He();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function eo(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=Ft.updateQueue,t===null&&(t=mf(),Ft.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function bS(){return He().memoizedState}function $u(e,t,n,i){var a=bn();Ft.flags|=e,a.memoizedState=eo(1|t,{destroy:void 0},n,i===void 0?null:i)}function _f(e,t,n,i){var a=He();i=i===void 0?null:i;var s=a.memoizedState.inst;pe!==null&&i!==null&&Rm(i,pe.memoizedState.deps)?a.memoizedState=eo(t,s,n,i):(Ft.flags|=e,a.memoizedState=eo(1|t,s,n,i))}function F0(e,t){$u(8390656,8,e,t)}function Om(e,t){_f(2048,8,e,t)}function $b(e){Ft.flags|=4;var t=Ft.updateQueue;if(t===null)t=mf(),Ft.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function TS(e){var t=He().memoizedState;return $b({ref:t,nextImpl:e}),function(){if(ae&2)throw Error(K(440));return t.impl.apply(void 0,arguments)}}function AS(e,t){return _f(4,2,e,t)}function RS(e,t){return _f(4,4,e,t)}function CS(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function wS(e,t,n){n=n!=null?n.concat([e]):null,_f(4,4,CS.bind(null,t,e),n)}function Pm(){}function DS(e,t){var n=He();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&Rm(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function NS(e,t){var n=He();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&Rm(t,i[1]))return i[0];if(i=e(),qs){qa(!0);try{e()}finally{qa(!1)}}return n.memoizedState=[i,t],i}function Im(e,t,n){return n===void 0||xa&1073741824&&!($t&261930)?e.memoizedState=t:(e.memoizedState=n,e=Ey(),Ft.lanes|=e,ds|=e,n)}function US(e,t,n,i){return ei(n,t)?n:fs.current!==null?(e=Im(e,n,i),ei(e,t)||(ke=!0),e):!(xa&106)||xa&1073741824&&!($t&261930)?(ke=!0,e.memoizedState=n):(e=Ey(),Ft.lanes|=e,ds|=e,t)}function LS(e,t,n,i,a){var s=se.p;se.p=s!==0&&8>s?s:8;var r=Dt.T,o={};o.types=r!==null?r.types:null,Dt.T=o,Fm(e,!1,t,n);try{var l=a(),u=Dt.S;if(u!==null&&u(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var h=Wb(l,i);al(e,t,h,ti(e))}else al(e,t,i,ti(e))}catch(d){al(e,t,{then:function(){},status:"rejected",reason:d},ti())}finally{se.p=s,r!==null&&o.types!==null&&(r.types=o.types),Dt.T=r}}function tT(){}function bd(e,t,n,i){if(e.tag!==5)throw Error(K(476));var a=OS(e).queue;LS(e,a,t,Is,n===null?tT:function(){return PS(e),n(i)})}function OS(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Is,baseState:Is,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sa,lastRenderedState:Is},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sa,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function PS(e){var t=OS(e);t.next===null&&(t=e.alternate.memoizedState),al(e,t.next.queue,{},ti())}function zm(){return on(lo)}function IS(){return He().memoizedState}function zS(){return He().memoizedState}function eT(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=ti();e=es(n);var i=ns(t,e,n);i!==null&&(In(i,t,n),el(i,t,n)),t={cache:ym()},e.payload=t;return}t=t.return}}function nT(e,t,n){var i=ti();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},vf(e)?BS(t,n):(n=vm(e,t,n,i),n!==null&&(In(n,e,i),HS(n,t,i)))}function FS(e,t,n){var i=ti();al(e,t,n,i)}function al(e,t,n,i){var a={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(vf(e))BS(t,a);else{var s=e.alternate;if(e.lanes===0&&(s===null||s.lanes===0)&&(s=t.lastRenderedReducer,s!==null))try{var r=t.lastRenderedState,o=s(r,n);if(a.hasEagerState=!0,a.eagerState=o,ei(o,r))return hf(e,t,a,0),ve===null&&ff(),!1}catch{}finally{}if(n=vm(e,t,a,i),n!==null)return In(n,e,i),HS(n,t,i),!0}return!1}function Fm(e,t,n,i){if(i={lane:2,revertLane:Zm(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},vf(e)){if(t)throw Error(K(479))}else t=vm(e,n,i,2),t!==null&&In(t,e,2)}function vf(e){var t=e.alternate;return e===Ft||t!==null&&t===Ft}function BS(e,t){kr=Dc=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function HS(e,t,n){if(n&4194048){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,bx(e,n)}}var Uc={readContext:on,use:gf,useCallback:Le,useContext:Le,useEffect:Le,useImperativeHandle:Le,useLayoutEffect:Le,useInsertionEffect:Le,useMemo:Le,useReducer:Le,useRef:Le,useState:Le,useDebugValue:Le,useDeferredValue:Le,useTransition:Le,useSyncExternalStore:Le,useId:Le,useHostTransitionStatus:Le,useFormState:Le,useActionState:Le,useOptimistic:Le,useMemoCache:Le,useCacheRefresh:Le,useEffectEvent:Le},GS={readContext:on,use:gf,useCallback:function(e,t){return bn().memoizedState=[e,t===void 0?null:t],e},useContext:on,useEffect:F0,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,$u(4194308,4,CS.bind(null,t,e),n)},useLayoutEffect:function(e,t){return $u(4194308,4,e,t)},useInsertionEffect:function(e,t){$u(4,2,e,t)},useMemo:function(e,t){var n=bn();t=t===void 0?null:t;var i=e();if(qs){qa(!0);try{e()}finally{qa(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=bn();if(n!==void 0){var a=n(t);if(qs){qa(!0);try{n(t)}finally{qa(!1)}}}else a=t;return i.memoizedState=i.baseState=a,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:a},i.queue=e,e=e.dispatch=nT.bind(null,Ft,e),[i.memoizedState,e]},useRef:function(e){var t=bn();return e={current:e},t.memoizedState=e},useState:function(e){e=Md(e);var t=e.queue,n=FS.bind(null,Ft,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Pm,useDeferredValue:function(e,t){var n=bn();return Im(n,e,t)},useTransition:function(){var e=Md(!1);return e=LS.bind(null,Ft,e.queue,!0,!1),bn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=Ft,a=bn();if(kt){if(n===void 0)throw Error(K(407));n=n()}else{if(n=t(),ve===null)throw Error(K(349));$t&127||pS(i,t,n)}a.memoizedState=n;var s={value:n,getSnapshot:t};return a.queue=s,F0(gS.bind(null,i,s,e),[e]),i.flags|=2048,eo(9,{destroy:void 0},mS.bind(null,i,s,n,t),null),n},useId:function(){var e=bn(),t=ve.identifierPrefix;if(kt){var n=Vi,i=Gi;n=(i&~(1<<32-$n(i)-1)).toString(32)+n,t="_"+t+"R_"+n,n=Nc++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=Zb++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:zm,useFormState:P0,useActionState:P0,useOptimistic:function(e){var t=bn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Fm.bind(null,Ft,!0,n),n.dispatch=t,[e,t]},useMemoCache:Um,useCacheRefresh:function(){return bn().memoizedState=eT.bind(null,Ft)},useEffectEvent:function(e){var t=bn(),n={impl:e};return t.memoizedState=n,function(){if(ae&2)throw Error(K(440));return n.impl.apply(void 0,arguments)}}},VS={readContext:on,use:gf,useCallback:DS,useContext:on,useEffect:Om,useImperativeHandle:wS,useInsertionEffect:AS,useLayoutEffect:RS,useMemo:NS,useReducer:Ju,useRef:bS,useState:function(){return Ju(Sa)},useDebugValue:Pm,useDeferredValue:function(e,t){var n=He();return US(n,pe.memoizedState,e,t)},useTransition:function(){var e=Ju(Sa)[0],t=He().memoizedState;return[typeof e=="boolean"?e:Bl(e),t]},useSyncExternalStore:dS,useId:IS,useHostTransitionStatus:zm,useFormState:I0,useActionState:I0,useOptimistic:function(e,t){var n=He();return xS(n,pe,e,t)},useMemoCache:Um,useCacheRefresh:zS,useEffectEvent:TS},iT={readContext:on,use:gf,useCallback:DS,useContext:on,useEffect:Om,useImperativeHandle:wS,useInsertionEffect:AS,useLayoutEffect:RS,useMemo:NS,useReducer:Zf,useRef:bS,useState:function(){return Zf(Sa)},useDebugValue:Pm,useDeferredValue:function(e,t){var n=He();return pe===null?Im(n,e,t):US(n,pe.memoizedState,e,t)},useTransition:function(){var e=Zf(Sa)[0],t=He().memoizedState;return[typeof e=="boolean"?e:Bl(e),t]},useSyncExternalStore:dS,useId:IS,useHostTransitionStatus:zm,useFormState:z0,useActionState:z0,useOptimistic:function(e,t){var n=He();return pe!==null?xS(n,pe,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:Um,useCacheRefresh:zS,useEffectEvent:TS};function Kf(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:xe({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Td={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=ti(),a=es(i);a.payload=t,n!=null&&(a.callback=n),t=ns(e,a,i),t!==null&&(In(t,e,i),el(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=ti(),a=es(i);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=ns(e,a,i),t!==null&&(In(t,e,i),el(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=ti(),i=es(n);i.tag=2,t!=null&&(i.callback=t),t=ns(e,i,n),t!==null&&(In(t,e,n),el(t,e,n))}};function B0(e,t,n,i,a,s,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,s,r):t.prototype&&t.prototype.isPureReactComponent?!gl(n,i)||!gl(a,s):!0}function H0(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&Td.enqueueReplaceState(t,t.state,null)}function js(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=xe({},n));for(var a in e)n[a]===void 0&&(n[a]=e[a])}return n}function XS(e){Mc(e)}function kS(e){console.error(e)}function YS(e){Mc(e)}function Lc(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function G0(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function Ad(e,t,n){return n=es(n),n.tag=3,n.payload={element:null},n.callback=function(){Lc(e,t)},n}function qS(e){return e=es(e),e.tag=3,e}function jS(e,t,n,i){var a=n.type.getDerivedStateFromError;if(typeof a=="function"){var s=i.value;e.payload=function(){return a(s)},e.callback=function(){G0(t,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){G0(t,n,i),typeof a!="function"&&(ss===null?ss=new Set([this]):ss.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function aT(e,t,n,i,a){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&Vs(t,n,a,!0),n=dn.current,n!==null){switch(n.tag){case 31:case 13:case 19:return vn===null?Gc():n.alternate===null&&Oe===0&&(Oe=3),n.flags&=-257,n.flags|=65536,n.lanes=a,i===Rc?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),ih(e,i,a)),!1;case 22:return n.flags|=65536,i===Rc?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),ih(e,i,a)),!1}throw Error(K(435,n.tag))}return ih(e,i,a),Gc(),!1}if(kt)return t=dn.current,t!==null?(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,i!==pd&&(e=Error(K(422),{cause:i}),vl(di(e,n)))):(i!==pd&&(t=Error(K(423),{cause:i}),vl(di(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,i=di(i,n),a=Ad(e.stateNode,i,a),Wf(e,a),Oe!==4&&(Oe=2)),!1;var s=Error(K(520),{cause:i});if(s=di(s,n),ll===null?ll=[s]:ll.push(s),Oe!==4&&(Oe=2),t===null)return!0;i=di(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Ad(n.stateNode,i,e),Wf(n,e),!1;case 1:if(t=n.type,s=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(ss===null||!ss.has(s))))return n.flags|=65536,a&=-a,n.lanes|=a,a=qS(a),jS(a,e,n,i),Wf(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Bm=Error(K(461)),ke=!1;function We(e,t,n,i){t.child=e===null?oS(t,null,n,i):Ys(t,e.child,n,i)}function V0(e,t,n,i,a){n=n.render;var s=t.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;return Xs(t),i=Cm(e,t,n,r,s,a),o=wm(),e!==null&&!ke?(Dm(e,t,a),ya(e,t,a)):(kt&&o&&df(t),t.flags|=1,We(e,t,i,a),t.child)}function X0(e,t,n,i,a){if(e===null){var s=n.type;return typeof s=="function"&&!xm(s)&&s.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=s,WS(e,t,s,i,a)):(e=Zu(n.type,null,i,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(s=e.child,!Gm(e,a)){var r=s.memoizedProps;if(n=n.compare,n=n!==null?n:gl,n(r,i)&&e.ref===t.ref)return ya(e,t,a)}return t.flags|=1,e=pa(s,i),e.ref=t.ref,e.return=t,t.child=e}function WS(e,t,n,i,a){if(e!==null){var s=e.memoizedProps;if(gl(s,i)&&e.ref===t.ref)if(ke=!1,t.pendingProps=i=s,Gm(e,a))e.flags&131072&&(ke=!0);else return t.lanes=e.lanes,ya(e,t,a)}return Rd(e,t,n,i,a)}function ZS(e,t,n,i){var a=i.children,s=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if(t.flags&128){if(s=s!==null?s.baseLanes|n:n,e!==null){for(i=t.child=e.child,a=0;i!==null;)a=a|i.lanes|i.childLanes,i=i.sibling;i=a&~s}else i=0,t.child=null;return k0(e,t,s,n,i)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Qu(t,s!==null?s.cachePool:null),s!==null?U0(t,s):Sd(),cS(t);else return i=t.lanes=536870912,k0(e,t,s!==null?s.baseLanes|n:n,n,i)}else s!==null?(Qu(t,s.cachePool),U0(t,s),as(),t.memoizedState=null):(e!==null&&Qu(t,null),Sd(),as());return We(e,t,a,n),t.child}function sl(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function k0(e,t,n,i,a){var s=Mm();return s=s===null?null:{parent:Xe._currentValue,pool:s},t.memoizedState={baseLanes:n,cachePool:s},e!==null&&Qu(t,null),Sd(),cS(t),e!==null&&Vs(e,t,i,!0),t.childLanes=a,null}function tc(e,t){return t=xf({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Y0(e,t,n){return Ys(t,e.child,null,n),e=tc(t,t.pendingProps),e.flags|=2,Wn(t),t.memoizedState=null,e}function sT(e,t,n){var i=t.pendingProps,a=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(kt){if(i.mode==="hidden")return e=tc(t,i),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},sl(null,e);if(yd(t),(e=Ee)?(e=Wy(e,pi),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:us!==null?{id:Gi,overflow:Vi}:null,retryLane:536870912,hydrationErrors:null},n=tS(e),n.return=t,t.child=n,an=t,Ee=null)):e=null,e===null)throw cs(t);return t.lanes=536870912,null}return tc(t,i)}var s=e.memoizedState;if(s!==null){var r=s.dehydrated;if(yd(t),a)if(t.flags&256)t.flags&=-257,t=Y0(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(K(558));else if(ke||Vs(e,t,n,!1),a=(n&e.childLanes)!==0,ke||a){if(fs.current===null){if(i=ve,i!==null&&(r=Tx(i,n),r!==0&&r!==s.retryLane))throw s.retryLane=r,er(e,r),In(i,e,r),Bm;Gc()}t=Y0(e,t,n)}else e=s.treeContext,Ee=gi(r.nextSibling),an=t,kt=!0,ts=null,pi=!1,e!==null&&nS(t,e),t=tc(t,i),t.flags|=134221824;return t}return e=pa(e.child,{mode:i.mode,children:i.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Mr(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(K(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Rd(e,t,n,i,a){return Xs(t),n=Cm(e,t,n,i,void 0,a),i=wm(),e!==null&&!ke?(Dm(e,t,a),ya(e,t,a)):(kt&&i&&df(t),t.flags|=1,We(e,t,n,a),t.child)}function q0(e,t,n,i,a,s){return Xs(t),t.updateQueue=null,n=hS(t,i,n,a),fS(e),i=wm(),e!==null&&!ke?(Dm(e,t,s),ya(e,t,s)):(kt&&i&&df(t),t.flags|=1,We(e,t,n,s),t.child)}function j0(e,t,n,i,a){if(Xs(t),t.stateNode===null){var s=Or,r=n.contextType;typeof r=="object"&&r!==null&&(s=on(r)),s=new n(i,s),t.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=Td,t.stateNode=s,s._reactInternals=t,s=t.stateNode,s.props=i,s.state=t.memoizedState,s.refs={},bm(t),r=n.contextType,s.context=typeof r=="object"&&r!==null?on(r):Or,s.state=t.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(Kf(t,n,r,i),s.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(r=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),r!==s.state&&Td.enqueueReplaceState(s,s.state,null),il(t,i,s,a),nl(),s.state=t.memoizedState),typeof s.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){s=t.stateNode;var o=t.memoizedProps,l=js(n,o);s.props=l;var u=s.context,h=n.contextType;r=Or,typeof h=="object"&&h!==null&&(r=on(h));var d=n.getDerivedStateFromProps;h=typeof d=="function"||typeof s.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,h||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o||u!==r)&&H0(t,s,i,r),Xa=!1;var c=t.memoizedState;s.state=c,il(t,i,s,a),nl(),u=t.memoizedState,o||c!==u||Xa?(typeof d=="function"&&(Kf(t,n,d,i),u=t.memoizedState),(l=Xa||B0(t,n,l,i,c,u,r))?(h||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=u),s.props=i,s.state=u,s.context=r,i=l):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{s=t.stateNode,vd(e,t),r=t.memoizedProps,h=js(n,r),s.props=h,d=t.pendingProps,c=s.context,u=n.contextType,l=Or,typeof u=="object"&&u!==null&&(l=on(u)),o=n.getDerivedStateFromProps,(u=typeof o=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(r!==d||c!==l)&&H0(t,s,i,l),Xa=!1,c=t.memoizedState,s.state=c,il(t,i,s,a),nl();var p=t.memoizedState;r!==d||c!==p||Xa||e!==null&&e.dependencies!==null&&Ac(e.dependencies)?(typeof o=="function"&&(Kf(t,n,o,i),p=t.memoizedState),(h=Xa||B0(t,n,h,i,c,p,l)||e!==null&&e.dependencies!==null&&Ac(e.dependencies))?(u||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(i,p,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(i,p,l)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||r===e.memoizedProps&&c===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&c===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=p),s.props=i,s.state=p,s.context=l,i=h):(typeof s.componentDidUpdate!="function"||r===e.memoizedProps&&c===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&c===e.memoizedState||(t.flags|=1024),i=!1)}return s=i,Mr(e,t),i=(t.flags&128)!==0,s||i?(s=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:s.render(),t.flags|=1,e!==null&&i?(t.child=Ys(t,e.child,null,a),t.child=Ys(t,null,n,a)):We(e,t,n,a),t.memoizedState=s.state,e=t.child):e=ya(e,t,a),e}function W0(e,t,n,i){return Gs(),t.flags|=256,We(e,t,n,i),t.child}var Cd={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function wd(e){return{baseLanes:e,cachePool:aS()}}function Dd(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=Kn),e}function KS(e,t,n){var i=t.pendingProps,a=!1,s=(t.flags&128)!==0,r;if((r=s)||(r=e!==null&&e.memoizedState===null?!1:(fn.current&2)!==0),r&&(a=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(kt){if(a?is(t):as(),(e=Ee)?(e=Wy(e,pi),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:us!==null?{id:Gi,overflow:Vi}:null,retryLane:536870912,hydrationErrors:null},n=tS(e),n.return=t,t.child=n,an=t,Ee=null)):e=null,e===null)throw cs(t);return $m(e)?t.lanes=32:t.lanes=536870912,null}return s=i.children,i=i.fallback,a?(as(),a=t.mode,s=xf({mode:"hidden",children:s},a),i=zs(i,a,n,null),s.return=t,i.return=t,s.sibling=i,t.child=s,i=t.child,i.memoizedState=wd(n),i.childLanes=Dd(e,r,n),t.memoizedState=Cd,sl(null,i)):(is(t),Hm(t,s))}var o=e.memoizedState;if(o!==null){var l=o.dehydrated;if(l!==null)return rT(e,t,s,r,i,l,o,n)}return a?(as(),a=i.fallback,s=t.mode,o=e.child,l=o.sibling,i=pa(o,{mode:"hidden",children:i.children}),i.subtreeFlags=o.subtreeFlags&1206910976,l!==null?a=pa(l,a):(a=zs(a,s,n,null),a.flags|=2),a.return=t,i.return=t,i.sibling=a,t.child=i,sl(null,i),i=t.child,a=e.child.memoizedState,a===null?a=wd(n):(s=a.cachePool,s!==null?(o=Xe._currentValue,s=s.parent!==o?{parent:o,pool:o}:s):s=aS(),a={baseLanes:a.baseLanes|n,cachePool:s}),i.memoizedState=a,i.childLanes=Dd(e,r,n),t.memoizedState=Cd,sl(e.child,i)):(is(t),n=e.child,e=n.sibling,n=pa(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n)}function Hm(e,t){return t=xf({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function xf(e,t){return e=On(22,e,null,t),e.lanes=0,e}function ru(e,t,n){return Ys(t,e.child,null,n),e=Hm(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function rT(e,t,n,i,a,s,r,o){if(n)return t.flags&256?(is(t),t.flags&=-257,ru(e,t,o)):t.memoizedState!==null?(as(),t.child=e.child,t.flags|=128,null):(as(),s=a.fallback,r=t.mode,a=xf({mode:"visible",children:a.children},r),s=zs(s,r,o,null),s.flags|=2,a.return=t,s.return=t,a.sibling=s,t.child=a,Ys(t,e.child,null,o),a=t.child,a.memoizedState=wd(o),a.childLanes=Dd(e,i,o),t.memoizedState=Cd,sl(null,a));if(is(t),$m(s)){if(i=s.nextSibling&&s.nextSibling.dataset,i)var l=i.dgst;return i=l,i!==""&&(a=Error(K(419)),a.stack="",a.digest=i,vl({value:a,source:null,stack:null})),ru(e,t,o)}if(ke||Vs(e,t,o,!1),i=(o&e.childLanes)!==0,ke||i){if(fs.current!==null)return ru(e,t,o);if(i=ve,i!==null&&(a=Tx(i,o),a!==0&&a!==r.retryLane))throw r.retryLane=a,er(e,a),In(i,e,a),Bm;return ep(s)||Gc(),ru(e,t,o)}return ep(s)?(t.flags|=192,t.child=e.child,null):(e=r.treeContext,Ee=gi(s.nextSibling),an=t,kt=!0,ts=null,pi=!1,e!==null&&nS(t,e),t=Hm(t,a.children),t.flags|=134221824,t)}function Z0(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),Ku(e.return,t,n)}function K0(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&wc(n)===null&&(t=e),e=e.sibling}return t}function ou(e,t,n,i,a,s){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:a,treeForkCount:s}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=a,r.treeForkCount=s)}function Qf(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function Nd(e,t,n){var i=t.pendingProps,a=i.revealOrder,s=i.tail;i=i.children;var r=fn.current;if(t.flags&128)return Sl(t,r),null;var o=(r&2)!==0;if(o?(r=r&1|2,t.flags|=128):r&=1,Sl(t,r),a==="backwards"&&e!==null?(Qf(e),We(e,t,i,n),Qf(e)):We(e,t,i,n),i=kt?_l:0,!o&&e!==null&&e.flags&128)t:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Z0(e,n,t);else if(e.tag===19)Z0(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(a){case"backwards":n=K0(t.child),n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null,Qf(t)),ou(t,!0,a,null,s,i);break;case"unstable_legacy-backwards":for(n=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&wc(e)===null){t.child=a;break}e=a.sibling,a.sibling=n,n=a,a=e}ou(t,!0,n,null,s,i);break;case"together":ou(t,!1,null,null,void 0,i);break;case"independent":t.memoizedState=null;break;default:n=K0(t.child),n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null),ou(t,!1,a,n,s,i)}return t.child}function Q0(e,t,n){var i=t.pendingProps;return Wa(t,t.type,i.value),We(e,t,i.children,n),t.child}function ya(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),ds|=t.lanes,!(n&t.childLanes))if(e!==null){if(Vs(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(K(153));if(t.child!==null){for(e=t.child,n=pa(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=pa(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Gm(e,t){return e.lanes&t?!0:(e=e.dependencies,!!(e!==null&&Ac(e)))}function oT(e,t,n){switch(t.tag){case 3:vc(t,t.stateNode.containerInfo),Wa(t,Xe,e.memoizedState.cache),Gs();break;case 27:case 5:ad(t);break;case 4:vc(t,t.stateNode.containerInfo);break;case 10:Wa(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,yd(t),null;break;case 13:var i=t.memoizedState;if(i!==null){if(i.dehydrated!==null)return is(t),t.flags|=128,null;i=Vs(e,t,n,!1);var a=t.child.childLanes;return i||n&a?KS(e,t,n):(is(t),e=ya(e,t,n),e!==null?e.sibling:null)}is(t);break;case 19:if(t.flags&128)return Nd(e,t,n);if(a=(e.flags&128)!==0,i=(n&t.childLanes)!==0,i||(Vs(e,t,n,!1),i=(n&t.childLanes)!==0),a){if(i)return Nd(e,t,n);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),Sl(t,fn.current),i)break;return null;case 22:return t.lanes=0,ZS(e,t,n,t.pendingProps);case 24:Wa(t,Xe,e.memoizedState.cache)}return ya(e,t,n)}function QS(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)ke=!0;else{if(!Gm(e,n)&&!(t.flags&128))return ke=!1,oT(e,t,n);ke=!!(e.flags&131072)}else ke=!1,kt&&t.flags&1048576&&eS(t,_l,t.index);switch(t.lanes=0,t.tag){case 16:t:{var i=t.pendingProps;if(e=Rs(t.elementType),t.type=e,typeof e=="function")xm(e)?(i=js(e,i),t.tag=1,t=j0(null,t,e,i,n)):(t.tag=0,t=Rd(null,t,e,i,n));else{if(e!=null){var a=e.$$typeof;if(a===rm){t.tag=11,t=V0(null,t,e,i,n);break t}else if(a===om){t.tag=14,t=X0(null,t,e,i,n);break t}else if(a===Bi){t.tag=10,t.type=e,t=Q0(null,t,n);break t}}throw t=nd(e)||e,Error(K(306,t,""))}}return t;case 0:return Rd(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,a=js(i,t.pendingProps),j0(e,t,i,a,n);case 3:t:{if(vc(t,t.stateNode.containerInfo),e===null)throw Error(K(387));i=t.pendingProps;var s=t.memoizedState;a=s.element,vd(e,t),il(t,i,null,n);var r=t.memoizedState;if(i=r.cache,Wa(t,Xe,i),i!==s.cache&&gd(t,[Xe],n,!0),nl(),i=r.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=s,t.memoizedState=s,t.flags&256){t=W0(e,t,i,n);break t}else if(i!==a){a=di(Error(K(424)),t),vl(a),t=W0(e,t,i,n);break t}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ee=gi(e.firstChild),an=t,kt=!0,ts=null,pi=!0,n=oS(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(Gs(),i===a){t=ya(e,t,n);break t}We(e,t,i,n)}t=t.child}return t;case 26:return Mr(e,t),e===null?(n=M_(t.type,null,t.pendingProps,null))?t.memoizedState=n:kt||(t.stateNode=Hy(t.type,t.pendingProps,$a.current,t)):t.memoizedState=M_(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return ad(t),e===null&&kt&&(i=t.stateNode=Zy(t.type,t.pendingProps,$a.current),an=t,pi=!0,a=Ee,_s(t.type)?(np=a,Ee=gi(i.firstChild)):Ee=a),We(e,t,t.pendingProps.children,n),Mr(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&kt&&((a=i=Ee)&&(i=e1(i,t.type,t.pendingProps,pi),i!==null?(t.stateNode=i,an=t,Ee=gi(i.firstChild),pi=!1,a=!0):a=!1),a||cs(t)),ad(t),a=t.type,s=t.pendingProps,r=e!==null?e.memoizedProps:null,i=s.children,Jd(a,s)?i=null:r!==null&&Jd(a,r)&&(t.flags|=32),t.memoizedState!==null&&(a=Cm(e,t,Kb,null,null,n),lo._currentValue=a),Mr(e,t),We(e,t,i,n),t.child;case 6:return e===null&&kt&&((e=n=Ee)&&(n=n1(n,t.pendingProps,pi),n!==null?(t.stateNode=n,an=t,Ee=null,e=!0):e=!1),e||cs(t)),null;case 13:return KS(e,t,n);case 4:return vc(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=Ys(t,null,i,n):We(e,t,i,n),t.child;case 11:return V0(e,t,t.type,t.pendingProps,n);case 7:return i=t.pendingProps,Mr(e,t),We(e,t,i,n),t.child;case 8:return We(e,t,t.pendingProps.children,n),t.child;case 12:return We(e,t,t.pendingProps.children,n),t.child;case 10:return Q0(e,t,n);case 9:return a=t.type._context,i=t.pendingProps.children,Xs(t),a=on(a),i=i(a),t.flags|=1,We(e,t,i,n),t.child;case 14:return X0(e,t,t.type,t.pendingProps,n);case 15:return WS(e,t,t.type,t.pendingProps,n);case 19:return Nd(e,t,n);case 31:return sT(e,t,n);case 22:return ZS(e,t,n,t.pendingProps);case 24:return Xs(t),i=on(Xe),e===null?(a=Mm(),a===null&&(a=ve,s=ym(),a.pooledCache=s,s.refCount++,s!==null&&(a.pooledCacheLanes|=n),a=s),t.memoizedState={parent:i,cache:a},bm(t),Wa(t,Xe,a)):(e.lanes&n&&(vd(e,t),il(t,null,null,n),nl()),a=e.memoizedState,s=t.memoizedState,a.parent!==i?(a={parent:i,cache:i},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Wa(t,Xe,i)):(i=s.cache,Wa(t,Xe,i),i!==a.cache&&gd(t,[Xe],n,!0))),We(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),i=t.pendingProps,i.name!=null&&i.name!=="auto"?t.flags|=e===null?18882560:18874368:kt&&df(t),e!==null&&e.memoizedProps.name!==i.name?t.flags|=4194816:Mr(e,t),We(e,t,i.children,n),t.child;case 29:throw t.pendingProps}throw Error(K(156,t.tag))}function ia(e){e.flags|=4}function Jf(e,t,n,i,a){var s;if((s=(e.mode&32)!==0)&&(s=n===null?T_(t,i):T_(t,i)&&(i.src!==n.src||i.srcSet!==n.srcSet)),s){if(e.flags|=16777216,(a&335544128)===a)if(e.stateNode.complete)e.flags|=8192;else if(Ay())e.flags|=8192;else throw Bs=Rc,Em}else e.flags&=-16777217}function J0(e,t){if(t.type!=="stylesheet"||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!$y(t))if(Ay())e.flags|=8192;else throw Bs=Rc,Em}function lu(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Mx():536870912,e.lanes|=t,no|=t)}function Lo(e,t){if(!kt)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Me(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var a=e.child;a!==null;)n|=a.lanes|a.childLanes,i|=a.subtreeFlags&1206910976,i|=a.flags&1206910976,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)n|=a.lanes|a.childLanes,i|=a.subtreeFlags,i|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function lT(e,t,n){var i=t.pendingProps;switch(Sm(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Me(t),null;case 1:return Me(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),ma(Xe),Jr(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(sr(t)?ia(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,jf())),Me(t),null;case 26:var a=t.type,s=t.memoizedState;return e===null?(ia(t),s!==null?(Me(t),J0(t,s)):(Me(t),Jf(t,a,null,i,n))):s?s!==e.memoizedState?(ia(t),Me(t),J0(t,s)):(Me(t),t.flags&=-16777217):(e=e.memoizedProps,e!==i&&ia(t),Me(t),Jf(t,a,e,i,n)),null;case 27:if(xc(t),n=$a.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&ia(t);else{if(!i){if(t.stateNode===null)throw Error(K(166));return Me(t),t.subtreeFlags&=-33554433,null}e=Yi.current,sr(t)?T0(t):(e=Zy(a,i,n),t.stateNode=e,ia(t))}return Me(t),t.subtreeFlags&=-33554433,null;case 5:if(xc(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&ia(t);else{if(!i){if(t.stateNode===null)throw Error(K(166));return Me(t),t.subtreeFlags&=-33554433,null}if(s=Yi.current,sr(t))T0(t);else{var r=bl($a.current);switch(s){case 1:s=r.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:s=r.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":s=r.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":s=r.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":s=r.createElement("div"),s.innerHTML="<script><\/script>",s=s.removeChild(s.firstChild);break;case"select":s=typeof i.is=="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?s.multiple=!0:i.size&&(s.size=i.size);break;default:s=typeof i.is=="string"?r.createElement(a,{is:i.is}):r.createElement(a)}}s[rn]=t,s[Gn]=i;t:for(r=t.child;r!==null;){if(r.tag===5||r.tag===6)s.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break t;for(;r.sibling===null;){if(r.return===null||r.return===t)break t;r=r.return}r.sibling.return=r.return,r=r.sibling}t.stateNode=s;t:switch(hn(s,a,i),a){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break t;case"img":i=!0;break t;default:i=!1}i&&ia(t)}}return Me(t),t.subtreeFlags&=-33554433,Jf(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&ia(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(K(166));if(e=$a.current,sr(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,a=an,a!==null)switch(a.tag){case 27:case 5:i=a.memoizedProps}e[rn]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||Fy(e.nodeValue,n)),e||cs(t,!0)}else e=bl(e).createTextNode(i),e[rn]=t,t.stateNode=e}return Me(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(i=sr(t),n!==null){if(e===null){if(!i)throw Error(K(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(K(557));e[rn]=t}else Gs(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Me(t),e=!1}else n=jf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Wn(t),t):(Wn(t),null);if(t.flags&128)throw Error(K(558))}return Me(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=sr(t),i!==null&&i.dehydrated!==null){if(e===null){if(!a)throw Error(K(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(K(317));a[rn]=t}else Gs(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Me(t),a=!1}else a=jf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Wn(t),t):(Wn(t),null)}return Wn(t),t.flags&128?(t.lanes=n,t):(n=i!==null,e=e!==null&&e.memoizedState!==null,n&&(i=t.child,a=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(a=i.alternate.memoizedState.cachePool.pool),s=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(s=i.memoizedState.cachePool.pool),s!==a&&(i.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),lu(t,t.updateQueue),Me(t),null);case 4:return Jr(),e===null&&Km(t.stateNode.containerInfo),t.flags|=67108864,Me(t),null;case 10:return ma(t.type),Me(t),null;case 19:if(Am(t),i=t.memoizedState,i===null)return Me(t),null;if(a=(t.flags&128)!==0,s=i.rendering,s===null)if(a)Lo(i,!1);else{if(Oe!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(s=wc(e),s!==null){for(t.flags|=128,Lo(i,!1),e=s.updateQueue,t.updateQueue=e,lu(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)$x(n,e),n=n.sibling;return Sl(t,fn.current&1|2),kt&&ua(t,i.treeForkCount),t.child}e=e.sibling}i.tail!==null&&Qn()>Bc&&(t.flags|=128,a=!0,Lo(i,!1),t.lanes=4194304)}else{if(!a)if(e=wc(s),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,lu(t,e),Lo(i,!0),i.tail===null&&i.tailMode!=="collapsed"&&i.tailMode!=="visible"&&!s.alternate&&!kt)return Me(t),null}else 2*Qn()-i.renderingStartTime>Bc&&n!==536870912&&(t.flags|=128,a=!0,Lo(i,!1),t.lanes=4194304);i.isBackwards?(s.sibling=t.child,t.child=s):(e=i.last,e!==null?e.sibling=s:t.child=s,i.last=s)}if(i.tail!==null){e=i.tail;t:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break t}n=n.sibling}n=!0}return i.rendering=e,i.tail=e.sibling,i.renderingStartTime=Qn(),e.sibling=null,s=fn.current,s=a?s&1|2:s&1,i.tailMode==="visible"||i.tailMode==="collapsed"||!n||kt?Sl(t,s):(n=s,Te(dn,t),Te(fn,n),vn===null&&(vn=t)),kt&&ua(t,i.treeForkCount),e}return Me(t),null;case 22:case 23:return Wn(t),Tm(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?n&536870912&&!(t.flags&128)&&(Me(t),t.subtreeFlags&6&&(t.flags|=8192)):Me(t),n=t.updateQueue,n!==null&&lu(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&cn(Fs),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),ma(Xe),Me(t),null;case 25:return null;case 30:return t.flags|=33554432,Me(t),null}throw Error(K(156,t.tag))}function uT(e,t){switch(Sm(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ma(Xe),Jr(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return xc(t),null;case 31:if(t.memoizedState!==null){if(Wn(t),t.alternate===null)throw Error(K(340));Gs()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Wn(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(K(340));Gs()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Am(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Jr(),null;case 10:return ma(t.type),null;case 22:case 23:return Wn(t),Tm(),e!==null&&cn(Fs),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ma(Xe),null;case 25:return null;default:return null}}function JS(e,t){switch(Sm(t),t.tag){case 3:ma(Xe),Jr();break;case 26:case 27:case 5:xc(t);break;case 4:Jr();break;case 31:t.memoizedState!==null&&Wn(t);break;case 13:Wn(t);break;case 19:Am(t);break;case 10:ma(t.type);break;case 22:case 23:Wn(t),Tm(),e!==null&&cn(Fs);break;case 24:ma(Xe)}}function Hl(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var a=i.next;n=a;do{if((n.tag&e)===e){i=void 0;var s=n.create,r=n.inst;i=s(),r.destroy=i}n=n.next}while(n!==a)}}catch(o){ce(t,t.return,o)}}function hs(e,t,n){try{var i=t.updateQueue,a=i!==null?i.lastEffect:null;if(a!==null){var s=a.next;i=s;do{if((i.tag&e)===e){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,a=t;var l=n,u=o;try{u()}catch(h){ce(a,l,h)}}}i=i.next}while(i!==s)}}catch(h){ce(t,t.return,h)}}function $S(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{uS(t,n)}catch(i){ce(e,e.return,i)}}}function ty(e,t,n){n.props=js(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){ce(e,t,i)}}function Ii(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:var a=e.stateNode,s=va(e.memoizedProps,a);(a.ref===null||a.ref.name!==s)&&(a.ref=Xy(s)),i=a.ref;break;case 7:if(e.stateNode===null){var r=new ni(e);Hn(e.child,!1,$T,r,void 0,void 0),e.stateNode=r}i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(o){ce(e,t,o)}}function sn(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(a){ce(e,t,a)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(a){ce(e,t,a)}else n.current=null}function Oc(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)jy(e.stateNode,t[n])}function $0(e){for(var t=e.return;t!==null&&(Xm(t)&&jy(e.stateNode,t.stateNode),!Vm(t));)t=t.return}function rl(e){for(var t=e.return;t!==null&&(Xm(t)&&t1(e.stateNode,t.stateNode),!Vm(t));)t=t.return}function Vm(e){return e.tag===5||e.tag===3||e.tag===27}function Xm(e){return e&&e.tag===7&&e.stateNode!==null}function Ud(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{t:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(a){ce(e,e.return,a)}}function $f(e,t,n){try{var i=e.stateNode;PT(i,e.type,n,t),i[Gn]=t}catch(a){ce(e,e.return,a)}}function ey(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&_s(e.type)||e.tag===4}function th(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||ey(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&_s(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ld(e,t,n,i){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(a,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(a),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Hi)),Oc(e,i),ie=!0;else if(a!==4&&(a===27&&(Oc(e,i),i=null,_s(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Ld(e,t,n,i),e=e.sibling;e!==null;)Ld(e,t,n,i),e=e.sibling}function Pc(e,t,n,i){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?n.insertBefore(a,t):n.appendChild(a),Oc(e,i),ie=!0;else if(a!==4&&(a===27&&(Oc(e,i),i=null,_s(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Pc(e,t,n,i),e=e.sibling;e!==null;)Pc(e,t,n,i),e=e.sibling}function ny(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,a=t.attributes;a.length;)t.removeAttributeNode(a[0]);hn(t,i,n),t[rn]=e,t[Gn]=n}catch(s){ce(e,e.return,s)}}var Ic=!1,Zn=null;function t_(e){(e.tag===30||e.subtreeFlags&33554432)&&(Ic=!0)}var Fi=null;function e_(){var e=Fi;return Fi=null,e}var Ln=0;function Mo(e,t,n,i,a){return Ln=0,iy(e.child,t,n,i,a)}function iy(e,t,n,i,a){for(var s=!1;e!==null;){if(e.tag===5){var r=e.stateNode;if(i!==null){var o=$d(r);i.push(o),o.view&&(s=!0)}else s||$d(r).view&&(s=!0);Ic=!0,Gy(r,Ln===0?t:t+"_"+Ln,n),Ln++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&a||iy(e.child,t,n,i,a)&&(s=!0));e=e.sibling}return s}function Ki(e,t){for(;e!==null;)e.tag===5?Vy(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||Ki(e.child,t)),e=e.sibling}function ec(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(ec(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(K(544));var n=t.name;t=Ta(t.default,t.share),t!=="none"&&(Mo(e,n,t,null,!1)||Ki(e.child,!1))}e=e.sibling}}function Od(e,t){if(e.tag===30){var n=e.stateNode,i=e.memoizedProps,a=va(i,n),s=Ta(i.default,n.paired?i.share:i.enter);s!=="none"?Mo(e,a,s,null,!1)?(ec(e),n.paired||t||io(e,i.onEnter)):Ki(e.child,!1):ec(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Od(e,t),e=e.sibling;else ec(e)}function Pd(e){if(Zn!==null&&Zn.size!==0){var t=Zn;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,i=n.name;if(i!=null&&i!=="auto"){var a=t.get(i);if(a!==void 0){var s=Ta(n.default,n.share);if(s!=="none"&&(Mo(e,i,s,null,!1)?(s=e.stateNode,a.paired=s,s.paired=a,io(e,n.onShare)):Ki(e.child,!1)),t.delete(i),t.size===0)break}}}Pd(e)}e=e.sibling}}}function Id(e){if(e.tag===30){var t=e.memoizedProps,n=va(t,e.stateNode),i=Zn!==null?Zn.get(n):void 0,a=Ta(t.default,i!==void 0?t.share:t.exit);a!=="none"&&(Mo(e,n,a,null,!1)?i!==void 0?(a=e.stateNode,i.paired=a,a.paired=i,Zn.delete(n),io(e,t.onShare)):io(e,t.onExit):Ki(e.child,!1)),Zn!==null&&Pd(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Id(e),e=e.sibling;else Zn!==null&&Pd(e)}function ay(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=va(t,e.stateNode);t=Ta(t.default,t.update),e.flags&=-5,t!=="none"&&Mo(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&ay(e);e=e.sibling}}function zd(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Ki(e.child,!1))}zd(e)}e=e.sibling}}function nc(e){if(e.tag===30)e.stateNode.paired=null,Ki(e.child,!1),zd(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)nc(e),e=e.sibling;else zd(e)}function sy(e){for(e=e.child;e!==null;)e.tag===30?Ki(e.child,!1):e.subtreeFlags&33554432&&sy(e),e=e.sibling}function km(e,t,n,i,a,s,r){for(var o=!1;t!==null;){if(t.tag===5){var l=t.stateNode;if(s!==null&&Ln<s.length){var u=s[Ln],h=$d(l);(u.view||h.view)&&(o=!0);var d;if(d=(e.flags&4)===0)if(h.clip)d=!0;else{d=u.rect;var c=h.rect;d=d.y!==c.y||d.x!==c.x||d.height!==c.height||d.width!==c.width}d&&(e.flags|=4),h.abs?h=!u.abs:(u=u.rect,h=h.rect,h=u.height!==h.height||u.width!==h.width),h&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Gy(l,Ln===0?n:n+"_"+Ln,a),o&&e.flags&4||(Fi===null&&(Fi=[]),Fi.push(l,Ln===0?i:i+"_"+Ln,t.memoizedProps)),Ln++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&r?e.flags|=t.flags&32:km(e,t.child,n,i,a,s,r)&&(o=!0));t=t.sibling}return o}function ry(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,i=e.stateNode,a=va(n,i),s=Ta(n.default,n.update),r;r=e.memoizedState,e.memoizedState=null,i=e;var o=e.child;Ln=0,a=km(i,o,a,a,s,r,!1),e.flags&4&&a&&io(e,n.onUpdate)}else e.subtreeFlags&33554432&&ry(e);e=e.sibling}}var tn=!1,oe=!1,Ni=!1,eh=!1,n_=typeof WeakSet=="function"?WeakSet:Set,en=null,Ui=!1,jo=!1,zc=!1,Fd=!1;function cT(e,t,n){if(e=e.containerInfo,Kd=uo,e=Yx(e),gm(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else t:{i=(i=e.ownerDocument)&&i.defaultView||window;var a=i.getSelection&&i.getSelection();if(a&&a.rangeCount!==0){i=a.anchorNode;var s=a.anchorOffset,r=a.focusNode;a=a.focusOffset;try{i.nodeType,r.nodeType}catch{i=null;break t}var o=0,l=-1,u=-1,h=0,d=0,c=e,p=null;e:for(;;){for(var _;c!==i||s!==0&&c.nodeType!==3||(l=o+s),c!==r||a!==0&&c.nodeType!==3||(u=o+a),c.nodeType===3&&(o+=c.nodeValue.length),(_=c.firstChild)!==null;)p=c,c=_;for(;;){if(c===e)break e;if(p===i&&++h===s&&(l=o),p===r&&++d===a&&(u=o),(_=c.nextSibling)!==null)break;c=p,p=c.parentNode}c=_}i=l===-1||u===-1?null:{start:l,end:u}}else i=null}i=i||{start:0,end:0}}else i=null;for(Qd={focusedElem:e,selectionRange:i},uo=!1,n=(n&335544064)===n,en=t,t=n?9270:1024;en!==null;){if(e=en,n&&(i=e.deletions,i!==null))for(s=0;s<i.length;s++)n&&Id(i[s]);if(e.alternate===null&&e.flags&2)n&&t_(e),uu(n);else{if(e.tag===22){if(i=e.alternate,e.memoizedState!==null){i!==null&&i.memoizedState===null&&n&&Id(i),uu(n);continue}else if(i!==null&&i.memoizedState!==null){n&&t_(e),uu(n);continue}}i=e.child,e.subtreeFlags&t&&i!==null?(i.return=e,en=i):(n&&ay(e),uu(n))}}Zn=null}function uu(e){for(;en!==null;){var t=en,n=e,i=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&i!==null){n=void 0,a=i.memoizedProps,i=i.memoizedState;var s=t.stateNode;try{var r=js(t.type,a);n=s.getSnapshotBeforeUpdate(r,i),s.__reactInternalSnapshotBeforeUpdate=n}catch(o){ce(t,t.return,o)}}break;case 3:if(a&1024){if(i=t.stateNode.containerInfo,n=i.nodeType,n===9)tp(i);else if(n===1)switch(i.nodeName){case"HEAD":case"HTML":case"BODY":tp(i);break;default:i.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&i!==null&&(n=va(i.memoizedProps,i.stateNode),a=t.memoizedProps,a=Ta(a.default,a.update),a!=="none"&&Mo(i,n,a,i.memoizedState=[],!0));break;default:if(a&1024)throw Error(K(163))}if(i=t.sibling,i!==null){i.return=t.return,en=i;break}en=t.return}}function oy(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:Li(e,n),i&4&&Hl(5,n);break;case 1:if(Li(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(r){ce(n,n.return,r)}else{var a=js(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(a,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){ce(n,n.return,r)}}i&64&&$S(n),i&512&&Ii(n,n.return);break;case 3:if(Li(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{uS(e,t)}catch(r){ce(n,n.return,r)}}break;case 27:t===null&&i&4&&ny(n);case 26:case 5:Li(e,n),t===null&&i&4&&Ud(n),i&512&&Ii(n,n.return);break;case 12:Li(e,n);break;case 31:Li(e,n),i&4&&fy(e,n);break;case 13:Li(e,n),i&4&&hy(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=MT.bind(null,n),i1(e,n))));break;case 22:if(i=n.memoizedState!==null||tn,!i){var s=t!==null&&t.memoizedState!==null||oe;t=tn,a=oe,tn=i,(oe=s)&&!a?(i=2,n.subtreeFlags&8772&&(i|=1),Mi(e,n,i)):Li(e,n),tn=t,oe=a}break;case 30:Li(e,n),i&512&&Ii(n,n.return);break;case 7:i&512&&Ii(n,n.return);default:Li(e,n)}}function Bd(e,t){for(e=e.child;e!==null;)ly(e,t),e=e.sibling}function ly(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var i=n.style;typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"}else{var a=e.stateNode,s=e.memoizedProps.style,r=s!=null&&s.hasOwnProperty("display")?s.display:null;a.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(l){ce(e,e.return,l)}Hd(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,ie=!0}catch(l){ce(e,e.return,l)}break;case 18:try{var o=e.stateNode;t?g_(o,!0):g_(e.stateNode,!1)}catch(l){ce(e,e.return,l)}break;case 22:case 23:e.memoizedState===null&&Bd(e,t);break;default:Bd(e,t)}}function Hd(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var n=e,i=t;switch(n.tag){case 4:ly(n,i);break t;case 22:n.memoizedState===null&&Hd(n,i);break t;default:Hd(n,i)}}e=e.sibling}}function uy(e){var t=e.alternate;t!==null&&(e.alternate=null,uy(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&of(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Re=null,Nn=!1;function vi(e,t,n){for(n=n.child;n!==null;)cy(e,t,n),n=n.sibling}function cy(e,t,n){if(Jn&&typeof Jn.onCommitFiberUnmount=="function")try{Jn.onCommitFiberUnmount(Ll,n)}catch{}switch(n.tag){case 26:oe||sn(n,t),vi(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!oe&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:oe||sn(n,t),rl(n);var i=Re,a=Nn;_s(n.type)&&(Re=n.stateNode,Nn=!1),vi(e,t,n),Ky(n.stateNode,n.type,n.memoizedProps),Re=i,Nn=a;break;case 5:oe||sn(n,t),rl(n);case 6:if(n.tag===6&&rl(n),i=Re,a=Nn,Re=null,vi(e,t,n),Re=i,Nn=a,Re!==null)if(Nn)try{(Re.nodeType===9?Re.body:Re.nodeName==="HTML"?Re.ownerDocument.body:Re).removeChild(n.stateNode),ie=!0}catch(s){ce(n,t,s)}else try{Re.removeChild(n.stateNode),ie=!0}catch(s){ce(n,t,s)}break;case 18:Re!==null&&(Nn?(e=Re,m_(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),co(e)):m_(Re,n.stateNode));break;case 4:i=Re,a=Nn,Re=n.stateNode.containerInfo,Nn=!0,vi(e,t,n),Re=i,Nn=a;break;case 0:case 11:case 14:case 15:hs(2,n,t),oe||hs(4,n,t),vi(e,t,n);break;case 1:oe||(sn(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&ty(n,t,i)),vi(e,t,n);break;case 21:vi(e,t,n);break;case 22:oe=(i=oe)||n.memoizedState!==null,vi(e,t,n),oe=i;break;case 30:sn(n,t),vi(e,t,n);break;case 7:oe||sn(n,t),vi(e,t,n);break;default:vi(e,t,n)}}function fy(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{co(e)}catch(n){ce(t,t.return,n)}}}function hy(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{co(e)}catch(n){ce(t,t.return,n)}}function fT(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new n_),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new n_),t;default:throw Error(K(435,e.tag))}}function cu(e,t){var n=fT(e);t.forEach(function(i){if(!n.has(i)){n.add(i);var a=ET.bind(null,e,i);i.then(a,a)}})}function Sn(e,t,n){var i=t.deletions;if(i!==null)for(var a=0;a<i.length;a++){var s=i[a],r=e,o=t,l=o;t:for(;l!==null;){switch(l.tag){case 27:if(_s(l.type)){Re=l.stateNode,Nn=!1;break t}break;case 5:Re=l.stateNode,Nn=!1;break t;case 3:case 4:Re=l.stateNode.containerInfo,Nn=!0;break t}l=l.return}if(Re===null)throw Error(K(160));cy(r,o,s),Re=null,Nn=!1,r=s.alternate,r!==null&&(r.return=null),s.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)dy(t,e,n),t=t.sibling}var Ei=null;function dy(e,t,n){var i=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(i=e.updateQueue,i=i!==null?i.events:null,i!==null))for(var s=0;s<i.length;s++){var r=i[s];r.ref.impl=r.nextImpl}Sn(t,e,n),yn(e),a&4&&(hs(3,e,e.return),Hl(3,e),hs(5,e,e.return));break;case 1:Sn(t,e,n),yn(e),a&512&&(oe||i===null||sn(i,i.return)),a&64&&tn&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(s=Ei,Sn(t,e,n),yn(e),a&512&&(oe||i===null||sn(i,i.return)),a&4)if(a=i!==null?i.memoizedState:null,n=e.memoizedState,i===null)if(n===null)if(e.stateNode===null)if(tn)e.stateNode=Hy(e.type,e.memoizedProps,t.containerInfo,e);else{t:{t=e.type,n=e.memoizedProps,a=s.ownerDocument||s;e:switch(t){case"title":i=a.getElementsByTagName("title")[0],(!i||i[Il]||i[rn]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=a.createElement(t),a.head.insertBefore(i,a.querySelector("head > title"))),hn(i,t,n),i[rn]=e,nn(i),t=i;break t;case"link":if(s=b_("link","href",a).get(t+(n.href||""))){for(r=0;r<s.length;r++)if(i=s[r],i.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&i.getAttribute("rel")===(n.rel==null?null:n.rel)&&i.getAttribute("title")===(n.title==null?null:n.title)&&i.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){s.splice(r,1);break e}}i=a.createElement(t),hn(i,t,n),a.head.appendChild(i);break;case"meta":if(s=b_("meta","content",a).get(t+(n.content||""))){for(r=0;r<s.length;r++)if(i=s[r],i.getAttribute("content")===(n.content==null?null:""+n.content)&&i.getAttribute("name")===(n.name==null?null:n.name)&&i.getAttribute("property")===(n.property==null?null:n.property)&&i.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&i.getAttribute("charset")===(n.charSet==null?null:n.charSet)){s.splice(r,1);break e}}i=a.createElement(t),hn(i,t,n),a.head.appendChild(i);break;default:throw Error(K(468,t))}i[rn]=e,nn(i),t=i}e.stateNode=t}else tn||ip(s,e.type,e.stateNode);else e.stateNode=E_(s,n,e.memoizedProps);else a!==n?(a===null?(t=i.stateNode,t===null||oe||t.parentNode.removeChild(t)):a.count--,n===null?tn||ip(s,e.type,e.stateNode):E_(s,n,e.memoizedProps)):n===null&&e.stateNode!==null&&$f(e,e.memoizedProps,i.memoizedProps);break;case 27:Sn(t,e,n),yn(e),a&512&&(oe||i===null||sn(i,i.return)),i!==null&&a&4&&$f(e,e.memoizedProps,i.memoizedProps);break;case 5:if(s=Ni,Ni=!1,Sn(t,e,n),Ni=s,yn(e),a&512&&(oe||i===null||sn(i,i.return)),e.flags&32){t=e.stateNode;try{to(t,""),ie=!0}catch(h){ce(e,e.return,h)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,$f(e,t,i!==null?i.memoizedProps:t)),a&1024&&(eh=!0);break;case 6:if(Sn(t,e,n),yn(e),a&4){if(e.stateNode===null)throw Error(K(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,ie=!0}catch(h){ce(e,e.return,h)}}break;case 3:if(ie=!1,rc=null,s=Ei,Ei=Tl(t.containerInfo),Sn(t,e,n),Ei=s,yn(e),a&4&&i!==null&&i.memoizedState.isDehydrated)try{co(t.containerInfo)}catch(h){ce(e,e.return,h)}eh&&(eh=!1,py(e)),ie=!1;break;case 4:a=Ni,Ni=tn,i=o0(),s=Ei,Ei=Tl(e.stateNode.containerInfo),Sn(t,e,n),yn(e),Ei=s,ie&&jo&&(zc=!0),ie=i,Ni=a;break;case 12:Sn(t,e,n),yn(e);break;case 31:Sn(t,e,n),yn(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,cu(e,t)));break;case 13:Sn(t,e,n),yn(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(Sf=Qn()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,cu(e,t)));break;case 22:s=e.memoizedState!==null,r=i!==null&&i.memoizedState!==null;var o=tn,l=oe,u=Ni;tn=o||s,Ni=u||s,oe=l||r,Sn(t,e,n),oe=l,Ni=u,tn=o,yn(e),a&8192&&(t=e.stateNode,t._visibility=s?t._visibility&-2:t._visibility|1,!s||i===null||r||tn||oe||(t=r||oe,n=tn,i=oe,tn=s||tn,oe=t,Ha(e,2),tn=n,oe=i),!s&&Ni||Bd(e,s)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,cu(e,n))));break;case 19:Sn(t,e,n),yn(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,cu(e,t)));break;case 30:a&512&&(oe||i===null||sn(i,i.return)),a=o0(),s=jo,r=(n&335544064)===n,o=e.memoizedProps,jo=r&&Ta(o.default,o.update)!=="none",Sn(t,e,n),yn(e),r&&i!==null&&ie&&(e.flags|=4),jo=s,ie=a;break;case 21:break;case 7:a&512&&(oe||i===null||sn(i,i.return)),i&&i.stateNode!==null&&(i.stateNode._fragmentFiber=e);default:Sn(t,e,n),yn(e)}}function yn(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(ey(i)){n=i;break}i=i.return}i=null;for(var a=e.return;a!==null;){if(Xm(a)){var s=a.stateNode;i===null?i=[s]:i.push(s)}if(Vm(a))break;a=a.return}var r=i;if(n==null)throw Error(K(160));switch(n.tag){case 27:var o=n.stateNode,l=th(e);Pc(e,l,o,r);break;case 5:var u=n.stateNode;n.flags&32&&(to(u,""),n.flags&=-33);var h=th(e);Pc(e,h,u,r);break;case 3:case 4:var d=n.stateNode.containerInfo,c=th(e);Ld(e,c,d,r);break;default:throw Error(K(161))}}catch(p){ce(e,e.return,p)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function py(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;py(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,uo=!0,t.reset(),uo=!1),e=e.sibling}}function rr(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)my(t,e),t=t.sibling;else ry(t)}function my(e,t){var n=e.alternate;if(n===null)Od(e,!1);else switch(e.tag){case 3:if(Fd=Ui=!1,e_(),rr(t,e),!Ui&&!zc){if(e=Fi,e!==null)for(var i=0;i<e.length;i+=3){n=e[i];var a=e[i+1];Vy(n,e[i+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+a+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Fd=!0}Fi=null;break;case 5:rr(t,e);break;case 4:i=Ui,Ui=!1,rr(t,e),Ui&&(zc=!0),Ui=i;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?Od(e,!1):rr(t,e));break;case 30:i=Ui,a=e_(),Ui=!1,rr(t,e),Ui&&(e.flags|=4);var s=e.memoizedProps,r=e.stateNode;t=va(s,r),r=va(n.memoizedProps,r);var o=Ta(s.default,s.update);o==="none"?t=!1:(s=n.memoizedState,n.memoizedState=null,n=e.child,Ln=0,t=km(e,n,t,r,o,s,!0),Ln!==(s===null?0:s.length)&&(e.flags|=32)),e.flags&4&&t?(io(e,e.memoizedProps.onUpdate),Fi=a):a!==null&&(a.push.apply(a,Fi),Fi=a),Ui=e.flags&32?!0:i;break;default:rr(t,e)}}function Li(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)oy(e,t.alternate,t),t=t.sibling}function Ha(e,t){for(e=e.child;e!==null;){var n=e,i=t;switch(n.tag){case 0:case 11:case 14:case 15:hs(4,n,n.return),Ha(n,i);break;case 1:sn(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&ty(n,n.return,a),Ha(n,i);break;case 27:i&2&&Ky(n.stateNode,n.type,n.memoizedProps);case 5:sn(n,n.return),n.tag!==5&&n.tag!==27||rl(n),Ha(n,i);break;case 6:rl(n);break;case 26:sn(n,n.return),a=n.stateNode,n.memoizedState!==null||a===null||oe||a.parentNode.removeChild(a),Ha(n,i);break;case 22:n.memoizedState===null&&Ha(n,i);break;case 30:sn(n,n.return),Ha(n,i);break;case 7:sn(n,n.return);default:Ha(n,i)}e=e.sibling}}function Mi(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var i=t.alternate,a=e,s=t,r=s.flags,o=(n&1)!==0;switch(s.tag){case 0:case 11:case 15:Mi(a,s,n),Hl(4,s);break;case 1:if(Mi(a,s,n),i=s,a=i.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(h){ce(i,i.return,h)}if(i=s,a=i.updateQueue,a!==null){var l=i.stateNode;try{var u=a.shared.hiddenCallbacks;if(u!==null)for(a.shared.hiddenCallbacks=null,a=0;a<u.length;a++)lS(u[a],l)}catch(h){ce(i,i.return,h)}}o&&r&64&&$S(s),Ii(s,s.return);break;case 27:n&2&&ny(s);case 5:s.tag!==5&&s.tag!==27||$0(s),Mi(a,s,n),o&&i===null&&r&4&&Ud(s),Ii(s,s.return);break;case 6:$0(s);break;case 26:l=s.stateNode,s.memoizedState!==null||l===null||tn||ip(Tl(l.ownerDocument),s.type,l),Mi(a,s,n),o&&i===null&&r&4&&Ud(s),Ii(s,s.return);break;case 12:Mi(a,s,n);break;case 31:Mi(a,s,n),o&&r&4&&fy(a,s);break;case 13:Mi(a,s,n),o&&r&4&&hy(a,s);break;case 22:s.memoizedState===null&&Mi(a,s,n),Ii(s,s.return);break;case 30:Mi(a,s,n),Ii(s,s.return);break;case 7:Ii(s,s.return);default:Mi(a,s,n)}t=t.sibling}}function Ym(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Fl(n))}function qm(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Fl(e))}function si(e,t,n,i){var a=(n&335544064)===n;if(t.subtreeFlags&(a?10262:10256))for(t=t.child;t!==null;)gy(e,t,n,i),t=t.sibling;else a&&sy(t)}function gy(e,t,n,i){var a=(n&335544064)===n;a&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&nc(t);var s=t.flags;switch(t.tag){case 0:case 11:case 15:si(e,t,n,i),s&2048&&Hl(9,t);break;case 1:si(e,t,n,i);break;case 3:si(e,t,n,i),a&&Fd&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),s&2048&&(s=null,t.alternate!==null&&(s=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==s&&(t.refCount++,s!=null&&Fl(s)));break;case 12:if(s&2048){si(e,t,n,i),s=t.stateNode;try{var r=t.memoizedProps,o=r.id,l=r.onPostCommit;typeof l=="function"&&l(o,t.alternate===null?"mount":"update",s.passiveEffectDuration,-0)}catch(u){ce(t,t.return,u)}}else si(e,t,n,i);break;case 31:si(e,t,n,i);break;case 13:si(e,t,n,i);break;case 23:break;case 22:r=t.stateNode,o=t.alternate,t.memoizedState!==null?(a&&o!==null&&o.memoizedState===null&&nc(o),r._visibility&2?si(e,t,n,i):ol(e,t)):(a&&o!==null&&o.memoizedState!==null&&nc(t),r._visibility&2?si(e,t,n,i):(r._visibility|=2,Er(e,t,n,i,(t.subtreeFlags&10256)!==0||!1))),s&2048&&Ym(o,t);break;case 24:si(e,t,n,i),s&2048&&qm(t.alternate,t);break;case 30:a&&(s=t.alternate,s!==null&&(Ki(s.child,!0),Ki(t.child,!0))),si(e,t,n,i);break;default:si(e,t,n,i)}}function Er(e,t,n,i,a){for(a=a&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var s=e,r=t,o=n,l=i,u=r.flags;switch(r.tag){case 0:case 11:case 15:Er(s,r,o,l,a),Hl(8,r);break;case 23:break;case 22:var h=r.stateNode;r.memoizedState!==null?h._visibility&2?Er(s,r,o,l,a):ol(s,r):(h._visibility|=2,Er(s,r,o,l,a)),a&&u&2048&&Ym(r.alternate,r);break;case 24:Er(s,r,o,l,a),a&&u&2048&&qm(r.alternate,r);break;default:Er(s,r,o,l,a)}t=t.sibling}}function ol(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,a=i.flags;switch(i.tag){case 22:ol(n,i),a&2048&&Ym(i.alternate,i);break;case 24:ol(n,i),a&2048&&qm(i.alternate,i);break;default:ol(n,i)}t=t.sibling}}var Cs=8192;function ys(e,t,n){if(e.subtreeFlags&Cs)for(e=e.child;e!==null;)_y(e,t,n),e=e.sibling}function _y(e,t,n){switch(e.tag){case 26:ys(e,t,n),e.flags&Cs&&(e.memoizedState!==null?_1(n,Ei,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&A_(n,e)));break;case 5:ys(e,t,n),e.flags&Cs&&(e=e.stateNode,(t&335544128)===t&&A_(n,e));break;case 3:case 4:var i=Ei;Ei=Tl(e.stateNode.containerInfo),ys(e,t,n),Ei=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=Cs,Cs=16777216,ys(e,t,n),Cs=i):ys(e,t,n));break;case 30:if(e.flags&Cs&&(i=e.memoizedProps.name,i!=null&&i!=="auto")){var a=e.stateNode;a.paired=null,Zn===null&&(Zn=new Map),Zn.set(i,a)}ys(e,t,n);break;default:ys(e,t,n)}}function vy(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Oo(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];en=i,Sy(i,e)}vy(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)xy(e),e=e.sibling}function xy(e){switch(e.tag){case 0:case 11:case 15:Oo(e),e.flags&2048&&hs(9,e,e.return);break;case 3:Oo(e);break;case 12:Oo(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,ic(e)):Oo(e);break;default:Oo(e)}}function ic(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];en=i,Sy(i,e)}vy(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:hs(8,t,t.return),ic(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,ic(t));break;default:ic(t)}e=e.sibling}}function Sy(e,t){for(;en!==null;){var n=en;switch(n.tag){case 0:case 11:case 15:hs(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Fl(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,en=i;else t:for(n=e;en!==null;){i=en;var a=i.sibling,s=i.return;if(uy(i),i===n){en=null;break t}if(a!==null){a.return=s,en=a;break t}en=s}}}var hT={getCacheForType:function(e){var t=on(Xe),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return on(Xe).controller.signal}},dT=typeof WeakMap=="function"?WeakMap:Map,ae=0,ve=null,Zt=null,$t=0,le=0,qn=null,Za=!1,Eo=!1,jm=!1,Ma=0,Oe=0,ds=0,Hs=0,Fc=0,Kn=0,no=0,ll=null,Un=null,Gd=!1,Sf=0,yy=0,Bc=1/0,Hc=null,ss=null,De=0,Ri=null,Ws=null,qi=0,Vd=0,Xd=null,My=null,qr=null,jr=null,Wr=null,ul=0,ac=null;function ti(){return ae&2&&$t!==0?$t&-$t:Dt.T!==null?Zm():Ax()}function Ey(){if(Kn===0)if(!($t&536870912)||kt){var e=$l;$l<<=1,!($l&3932160)&&($l=262144),Kn=e}else Kn=536870912;return e=dn.current,e!==null&&(e.flags|=32),Kn}function io(e,t){if(t!=null){var n=e.stateNode,i=n.ref;i===null&&(i=n.ref=Xy(va(e.memoizedProps,n))),jr===null&&(jr=[]),jr.push(t.bind(null,i))}}function In(e,t,n){(e===ve&&(le===2||le===9)||e.cancelPendingCommit!==null)&&(ao(e,0),Ka(e,$t,Kn,!1)),Pl(e,n),(!(ae&2)||e!==ve)&&(e===ve&&(!(ae&2)&&(Hs|=n),Oe===4&&Ka(e,$t,Kn,!1)),ta(e))}function by(e,t,n){if(ae&6)throw Error(K(327));var i=!n&&(t&127)===0&&(t&e.expiredLanes)===0||Ol(e,t),a=i?gT(e,t):nh(e,t,!0),s=i;do{if(a===0){Eo&&!i&&Ka(e,t,0,!1);break}else{if(n=e.current.alternate,s&&!pT(n)){a=nh(e,t,!1),s=!1;continue}if(a===2){if(s=t,e.errorRecoveryDisabledLanes&s)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;t:{var o=e;a=ll;var l=o.current.memoizedState.isDehydrated;if(l&&(ao(o,r).flags|=256),r=nh(o,r,!1),r!==2&&r!==6){if(jm&&!l){o.errorRecoveryDisabledLanes|=s,Hs|=s,a=4;break t}s=Un,Un=a,s!==null&&(Un===null?Un=s:Un.push.apply(Un,s))}a=r}if(s=!1,a!==2)continue}}if(a===1){ao(e,0),Ka(e,t,0,!0);break}t:{switch(i=e,s=a,s){case 0:case 1:throw Error(K(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Ka(i,t,Kn,!Za);break t;case 2:Un=null;break;case 3:case 5:break;default:throw Error(K(329))}if((t&62914560)===t&&(a=Sf+300-Qn(),10<a)){if(Ka(i,t,Kn,!Za),rf(i,0,!0)!==0)break t;qi=t,i.timeoutHandle=Qm(i_.bind(null,i,n,Un,Hc,Gd,t,Kn,Hs,no,Za,s,"Throttled",-0,0),a);break t}i_(i,n,Un,Hc,Gd,t,Kn,Hs,no,Za,s,null,-0,0)}}break}while(!0);ta(e)}function i_(e,t,n,i,a,s,r,o,l,u,h,d,c,p){e.timeoutHandle=-1;var _=t.subtreeFlags,M=(s&335544064)===s;if(d=null,(M||_&8192||(_&16785408)===16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Hi},Zn=null,_y(t,s,d),M&&(_=d,M=e.containerInfo,M=(M.nodeType===9?M:M.ownerDocument).__reactViewTransition,M!=null&&(_.count++,_.waitingForViewTransition=!0,_=Al.bind(_),M.finished.then(_,_))),_=(s&62914560)===s?Sf-Qn():(s&4194048)===s?yy-Qn():0,_=v1(d,_),_!==null)){qi=s,e.cancelPendingCommit=_(s_.bind(null,e,t,s,n,i,a,r,o,l,u,h,d,null,c,p)),Ka(e,s,r,!u);return}s_(e,t,s,n,i,a,r,o,l,u,h,d)}function pT(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var a=n[i],s=a.getSnapshot;a=a.value;try{if(!ei(s(),a))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Ka(e,t,n,i){t=yx(e,t),t&=~Fc,t&=~Hs,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var a=t;0<a;){var s=31-$n(a),r=1<<s;i[s]=-1,a&=~r}n!==0&&Ex(e,n,t)}function yf(){return ae&6?!0:(Gl(0),!1)}function Wm(){if(Zt!==null){if(le===0)var e=Zt.return;else e=Zt,ha=nr=null,Nm(e),Xr=null,xl=0,e=Zt;for(;e!==null;)JS(e.alternate,e),e=e.return;Zt=null}}function ao(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,FT(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),qi=0,Wm(),ve=e,Zt=n=pa(e.current,null),$t=t,le=0,qn=null,Za=!1,Eo=Ol(e,t),jm=!1,no=Kn=Fc=Hs=ds=Oe=0,Un=ll=null,Gd=!1,Ma=yx(e,t),ff(),n}function Ty(e,t){Ft=null,Dt.H=Uc,t===yo||t===pf?(t=D0(),le=3):t===Em?(t=D0(),le=4):le=t===Bm?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,qn=t,Zt===null&&(Oe=1,Lc(e,di(t,e.current)))}function Ay(){var e=dn.current;return e===null?!0:($t&4194048)===$t?vn===null:($t&62914560)===$t||$t&536870912?e===vn:!1}function Ry(){var e=Dt.H;return Dt.H=Uc,e===null?Uc:e}function Cy(){var e=Dt.A;return Dt.A=hT,e}function Gc(){Oe=4,Za||($t&4194048)!==$t&&dn.current!==null||(Eo=!0),!(ds&134217727)&&!(Hs&134217727)||ve===null||Ka(ve,$t,Kn,!1)}function nh(e,t,n){var i=ae;ae|=2;var a=Ry(),s=Cy();(ve!==e||$t!==t)&&(Hc=null,ao(e,t)),t=!1;var r=Oe;t:do try{if(le!==0&&Zt!==null){var o=Zt,l=qn;switch(le){case 8:Wm(),r=6;break t;case 3:case 2:case 9:case 6:dn.current===null&&(t=!0);var u=le;if(le=0,qn=null,zr(e,o,l,u),n&&Eo){r=0;break t}break;default:u=le,le=0,qn=null,zr(e,o,l,u)}}mT(),r=Oe;break}catch(h){Ty(e,h)}while(!0);return t&&e.shellSuspendCounter++,ha=nr=null,ae=i,Dt.H=a,Dt.A=s,Zt===null&&(ve=null,$t=0,ff()),r}function mT(){for(;Zt!==null;)wy(Zt)}function gT(e,t){var n=ae;ae|=2;var i=Ry(),a=Cy();ve!==e||$t!==t?(Hc=null,Bc=Qn()+500,ao(e,t)):Eo=Ol(e,t);t:do try{if(le!==0&&Zt!==null){t=Zt;var s=qn;e:switch(le){case 1:le=0,qn=null,zr(e,t,s,1);break;case 2:case 9:if(w0(s)){le=0,qn=null,a_(t);break}t=function(){le!==2&&le!==9||ve!==e||(le=7),ta(e)},s.then(t,t);break t;case 3:le=7;break t;case 4:le=5;break t;case 7:w0(s)?(le=0,qn=null,a_(t)):(le=0,qn=null,zr(e,t,s,7));break;case 5:var r=null;switch(Zt.tag){case 26:r=Zt.memoizedState;case 5:case 27:var o=Zt;if(r?$y(r):o.stateNode.complete){le=0,qn=null;var l=o.sibling;if(l!==null)Zt=l;else{var u=o.return;u!==null?(Zt=u,Mf(u)):Zt=null}break e}}le=0,qn=null,zr(e,t,s,5);break;case 6:le=0,qn=null,zr(e,t,s,6);break;case 8:Wm(),Oe=6;break t;default:throw Error(K(462))}}_T();break}catch(h){Ty(e,h)}while(!0);return ha=nr=null,Dt.H=i,Dt.A=a,ae=n,Zt!==null?0:(ve=null,$t=0,ff(),Oe)}function _T(){for(;Zt!==null&&!OE();)wy(Zt)}function wy(e){var t=QS(e.alternate,e,Ma);e.memoizedProps=e.pendingProps,t===null?Mf(e):Zt=t}function a_(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=q0(n,t,t.pendingProps,t.type,void 0,$t);break;case 11:t=q0(n,t,t.pendingProps,t.type.render,t.ref,$t);break;case 5:Nm(t);var i=t;i===an&&(kt?(Tc(i),i.tag===5&&i.stateNode!=null&&(Ee=i.stateNode)):(Tc(i),kt=!0));default:JS(n,t),t=Zt=$x(t,Ma),t=QS(n,t,Ma)}e.memoizedProps=e.pendingProps,t===null?Mf(e):Zt=t}function zr(e,t,n,i){ha=nr=null,Nm(t),Xr=null,xl=0;var a=t.return;try{if(aT(e,a,t,n,$t)){Oe=1,Lc(e,di(n,e.current)),Zt=null;return}}catch(s){if(a!==null)throw Zt=a,s;Oe=1,Lc(e,di(n,e.current)),Zt=null;return}t.flags&32768?(kt||i===1?e=!0:Eo||$t&536870912?e=!1:(Za=e=!0,(i===2||i===9||i===3||i===6)&&(i=dn.current,i!==null&&i.tag===13&&(i.flags|=16384))),Dy(t,e)):Mf(t)}function Mf(e){var t=e;do{if(t.flags&32768){Dy(t,Za);return}e=t.return;var n=lT(t.alternate,t,Ma);if(n!==null){Zt=n;return}if(t=t.sibling,t!==null){Zt=t;return}Zt=t=e}while(t!==null);Oe===0&&(Oe=5)}function Dy(e,t){do{var n=uT(e.alternate,e);if(n!==null){n.flags&=32767,Zt=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){Zt=e;return}Zt=e=n}while(e!==null);Oe=6,Zt=null}function s_(e,t,n,i,a,s,r,o,l,u,h,d){e.cancelPendingCommit=null;do Ef();while(De!==0);if(ae&6)throw Error(K(327));if(t!==null){if(t===e.current)throw Error(K(177));e===ve&&(Zt=ve=null,$t=0),Ws=t,Ri=e,qi=n,Xd=a,My=i,vT(e,t,n,r,o,l,d)}}function vT(e,t,n,i,a,s,r){var o=t.lanes|t.childLanes;if(Vd=o,o|=_m,kE(e,n,o,i,a,s),jr=null,(n&335544064)===n?(Wr=qb(e),i=10262):(Wr=null,i=10256),t.subtreeFlags&i||t.flags&i?(e.callbackNode=null,e.callbackPriority=0,bT(Sc,function(){return jd(),null})):(e.callbackNode=null,e.callbackPriority=0),Ic=!1,i=(t.flags&13878)!==0,t.subtreeFlags&13878||i){i=Dt.T,Dt.T=null,a=se.p,se.p=2,s=ae,ae|=4;try{cT(e,t,n)}finally{ae=s,se.p=a,Dt.T=i}}De=1,Ic?qr=kT(r,e.containerInfo,Wr,kd,Yd,ST,qd,jd,xT):(kd(),Yd(),qd())}function xT(e){if(De!==0){var t=Ri.onRecoverableError;t(e,{componentStack:null})}}function ST(){De===3&&(De=0,my(Ws,Ri),De=4)}function kd(){if(De===1){De=0;var e=Ri,t=Ws,n=qi,i=(t.flags&13878)!==0;if(t.subtreeFlags&13878||i){i=Dt.T,Dt.T=null;var a=se.p;se.p=2;var s=ae;ae|=4;try{jo=zc=!1,dy(t,e,n),n=Qd;var r=Yx(e.containerInfo),o=n.focusedElem,l=n.selectionRange;if(r!==o&&o&&o.ownerDocument&&kx(o.ownerDocument.documentElement,o)){if(l!==null&&gm(o)){var u=l.start,h=l.end;if(h===void 0&&(h=u),"selectionStart"in o)o.selectionStart=u,o.selectionEnd=Math.min(h,o.value.length);else{var d=o.ownerDocument||document,c=d&&d.defaultView||window;if(c.getSelection){var p=c.getSelection(),_=o.textContent.length,M=Math.min(l.start,_),g=l.end===void 0?M:Math.min(l.end,_);!p.extend&&M>g&&(r=g,g=M,M=r);var f=y0(o,M),m=y0(o,g);if(f&&m&&(p.rangeCount!==1||p.anchorNode!==f.node||p.anchorOffset!==f.offset||p.focusNode!==m.node||p.focusOffset!==m.offset)){var v=d.createRange();v.setStart(f.node,f.offset),p.removeAllRanges(),M>g?(p.addRange(v),p.extend(m.node,m.offset)):(v.setEnd(m.node,m.offset),p.addRange(v))}}}}for(d=[],p=o;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<d.length;o++){var y=d[o];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}uo=!!Kd,Qd=Kd=null}finally{ae=s,se.p=a,Dt.T=i}}e.current=t,De=2}}function Yd(){if(De===2){De=0;var e=Ri,t=Ws,n=(t.flags&8772)!==0;if(t.subtreeFlags&8772||n){n=Dt.T,Dt.T=null;var i=se.p;se.p=2;var a=ae;ae|=4;try{oy(e,t.alternate,t)}finally{ae=a,se.p=i,Dt.T=n}}De=3}}function qd(){if(De===4||De===3){De=0;var e=qr;qr=null,PE();var t=Ri,n=Ws,i=qi,a=My,s=(i&335544064)===i?10262:10256;if(n.subtreeFlags&s||n.flags&s?De=5:(De=0,Ws=Ri=null,Ny(t,t.pendingLanes)),s=t.pendingLanes,s===0&&(ss=null),cm(i),n=n.stateNode,Jn&&typeof Jn.onCommitFiberRoot=="function")try{Jn.onCommitFiberRoot(Ll,n,void 0,(n.current.flags&128)===128)}catch{}if(a!==null){n=Dt.T,s=se.p,se.p=2,Dt.T=null;try{for(var r=t.onRecoverableError,o=0;o<a.length;o++){var l=a[o];r(l.value,{componentStack:l.stack})}}finally{Dt.T=n,se.p=s}}if(a=jr,r=Wr,Wr=null,a!==null&&(jr=null,r===null&&(r=[]),e!==null))for(l=0;l<a.length;l++)n=(0,a[l])(r),n!==void 0&&e.finished.finally(n);qi&3&&Ef(),ta(t),s=t.pendingLanes,i&261930&&s&42?t===ac?ul++:(ul=0,ac=t):(ul=0,ac=null),Gl(0)}}function Ny(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Fl(t)))}function Ef(){return qr!==null&&(qr.skipTransition(),qr=null),kd(),Yd(),qd(),jd()}function jd(){if(De!==5)return!1;var e=Ri,t=Vd;Vd=0;var n=cm(qi),i=Dt.T,a=se.p;try{se.p=32>n?32:n,Dt.T=null,n=Xd,Xd=null;var s=Ri,r=qi;if(De=0,Ws=Ri=null,qi=0,ae&6)throw Error(K(331));var o=ae;if(ae|=4,xy(s.current),gy(s,s.current,r,n),ae=o,Gl(0,!1),Jn&&typeof Jn.onPostCommitFiberRoot=="function")try{Jn.onPostCommitFiberRoot(Ll,s)}catch{}return!0}finally{se.p=a,Dt.T=i,Ny(e,t)}}function r_(e,t,n){t=di(n,t),t=Ad(e.stateNode,t,2),e=ns(e,t,2),e!==null&&(Pl(e,2),ta(e))}function ce(e,t,n){if(e.tag===3)r_(e,e,n);else for(;t!==null;){if(t.tag===3){r_(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(ss===null||!ss.has(i))){e=di(n,e),n=qS(2),i=ns(t,n,2),i!==null&&(jS(n,i,t,e),Pl(i,2),ta(i));break}}t=t.return}}function ih(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new dT;var a=new Set;i.set(t,a)}else a=i.get(t),a===void 0&&(a=new Set,i.set(t,a));a.has(n)||(jm=!0,a.add(n),e=yT.bind(null,e,t,n),t.then(e,e))}function yT(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,ve===e&&($t&n)===n&&(Oe===4||Oe===3&&($t&62914560)===$t&&300>Qn()-Sf?ae&2?Fc|=n:ao(e,0):Fc|=n,no===$t&&(no=0)),ta(e)}function Uy(e,t){t===0&&(t=Mx()),e=er(e,t),e!==null&&(Pl(e,t),ta(e))}function MT(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Uy(e,n)}function ET(e,t){var n=0;switch(e.tag){case 31:case 13:var i=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(K(314))}i!==null&&i.delete(t),Uy(e,n)}function bT(e,t){return lm(e,t)}var so=null,br=null,Wd=!1,Vc=!1,ah=!1,Qa=0;function ta(e){e!==br&&e.next===null&&(br===null?so=br=e:br=br.next=e),Vc=!0,Wd||(Wd=!0,AT())}function Gl(e,t){if(!ah&&Vc){ah=!0;do for(var n=!1,i=so;i!==null;){if(e!==0){var a=i.pendingLanes;if(a===0)var s=0;else{var r=i.suspendedLanes,o=i.pingedLanes;s=(1<<31-$n(42|e)+1)-1,s&=a&~(r&~o),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(n=!0,o_(i,s))}else s=$t,s=rf(i,i===ve?s:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),!(s&3)||Ol(i,s)||(n=!0,o_(i,s));i=i.next}while(n);ah=!1}}function TT(){Ly()}function Ly(){Vc=Wd=!1;var e=0;Qa!==0&&zT()&&(e=Qa);for(var t=Qn(),n=null,i=so;i!==null;){var a=i.next,s=Oy(i,t);s===0?(i.next=null,n===null?so=a:n.next=a,a===null&&(br=n)):(n=i,(e!==0||s&3)&&(Vc=!0)),i=a}De!==0&&De!==5||Gl(e),Qa!==0&&(Qa=0)}function Oy(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,a=e.expirationTimes,s=e.pendingLanes&-62914561;0<s;){var r=31-$n(s),o=1<<r,l=a[r];l===-1?(!(o&n)||o&i)&&(a[r]=XE(o,t)):l<=t&&(e.expiredLanes|=o),s&=~o}if(t=ve,n=$t,n=rf(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(le===2||le===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&Pf(i),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||Ol(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&Pf(i),cm(n)){case 2:case 8:n=xx;break;case 32:n=Sc;break;case 268435456:n=Sx;break;default:n=Sc}return i=Py.bind(null,e),n=lm(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&Pf(i),e.callbackPriority=2,e.callbackNode=null,2}function Py(e,t){if(De!==0&&De!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Ef()&&e.callbackNode!==n)return null;var i=$t;return i=rf(e,e===ve?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(by(e,i,t),Oy(e,Qn()),e.callbackNode!=null&&e.callbackNode===n?Py.bind(null,e):null)}function o_(e,t){if(Ef())return null;by(e,t,!0)}function AT(){BT(function(){ae&6?lm(vx,TT):Ly()})}function Zm(){if(Qa===0){var e=ks;e===0&&(e=Jl,Jl<<=1,!(Jl&261888)&&(Jl=256)),Qa=e}return Qa}function l_(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:qu(e)}function RT(e,t,n,i,a){if(t==="submit"&&n&&n.stateNode===a){var s=l_((a[Gn]||null).action),r=i.submitter;r&&(t=(t=r[Gn]||null)?l_(t.formAction):r.getAttribute("formAction"),t!==null&&(s=t,r=null));var o=new lf("action","action",null,i,a);e.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(Qa!==0){var l=new FormData(a,r);bd(n,{pending:!0,data:l,method:a.method,action:s},null,l)}}else typeof s=="function"&&(o.preventDefault(),l=new FormData(a,r),bd(n,{pending:!0,data:l,method:a.method,action:s},s,l))},currentTarget:a}]})}}for(var sh=0;sh<dd.length;sh++){var rh=dd[sh],CT=rh.toLowerCase(),wT=rh[0].toUpperCase()+rh.slice(1);Ci(CT,"on"+wT)}Ci(jx,"onAnimationEnd");Ci(Wx,"onAnimationIteration");Ci(Zx,"onAnimationStart");Ci("dblclick","onDoubleClick");Ci("focusin","onFocus");Ci("focusout","onBlur");Ci(Fb,"onTransitionRun");Ci(Bb,"onTransitionStart");Ci(Hb,"onTransitionCancel");Ci(Kx,"onTransitionEnd");$r("onMouseEnter",["mouseout","mouseover"]);$r("onMouseLeave",["mouseout","mouseover"]);$r("onPointerEnter",["pointerout","pointerover"]);$r("onPointerLeave",["pointerout","pointerover"]);$s("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));$s("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));$s("onBeforeInput",["compositionend","keypress","textInput","paste"]);$s("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));$s("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));$s("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ml="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),DT=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ml));function Iy(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],a=i.event;i=i.listeners;t:{var s=void 0;if(t)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,u=o.currentTarget;if(o=o.listener,l!==s&&a.isPropagationStopped())break t;s=o,a.currentTarget=u;try{s(a)}catch(h){Mc(h)}a.currentTarget=null,s=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,u=o.currentTarget,o=o.listener,l!==s&&a.isPropagationStopped())break t;s=o,a.currentTarget=u;try{s(a)}catch(h){Mc(h)}a.currentTarget=null,s=l}}}}function Wt(e,t){var n=t[i0];n===void 0&&(n=t[i0]=new Set);var i=e+"__bubble";n.has(i)||(zy(t,e,2,!1),n.add(i))}function oh(e,t,n){var i=0;t&&(i|=4),zy(n,e,i,t)}var fu="_reactListening"+Math.random().toString(36).slice(2);function Km(e){if(!e[fu]){e[fu]=!0,Cx.forEach(function(n){n!=="selectionchange"&&(DT.has(n)||oh(n,!1,e),oh(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[fu]||(t[fu]=!0,oh("selectionchange",!1,t))}}function zy(e,t,n,i){switch(rM(t)){case 2:var a=M1;break;case 8:a=E1;break;default:a=ig}n=a.bind(null,t,n,e),a=void 0,!ud||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),i?a!==void 0?e.addEventListener(t,n,{capture:!0,passive:a}):e.addEventListener(t,n,!0):a!==void 0?e.addEventListener(t,n,{passive:a}):e.addEventListener(t,n,!1)}function lh(e,t,n,i,a){var s=i;if(!(t&1)&&!(t&2)&&i!==null)t:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===a)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===a)return;r=r.return}for(;o!==null;){if(r=Ns(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=s=r;continue t}o=o.parentNode}}i=i.return}Ix(function(){var u=s,h=hm(n),d=[];t:{var c=Qx.get(e);if(c!==void 0){var p=lf,_=e;switch(e){case"keypress":if(Wu(n)===0)break t;case"keydown":case"keyup":p=pb;break;case"focusin":_="focus",p=Gf;break;case"focusout":_="blur",p=Gf;break;case"beforeblur":case"afterblur":p=Gf;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=f0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=nb;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=xb;break;case jx:case Wx:case Zx:p=sb;break;case Kx:p=yb;break;case"scroll":case"scrollend":p=tb;break;case"wheel":p=Eb;break;case"copy":case"cut":case"paste":p=ob;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=d0;break;case"submit":p=_b;break;case"toggle":case"beforetoggle":p=Tb}var M=(t&4)!==0,g=!M&&(e==="scroll"||e==="scrollend"),f=M?c!==null?c+"Capture":null:c;M=[];for(var m=u,v;m!==null;){var y=m;if(v=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||v===null||f===null||(y=pl(m,f),y!=null&&M.push(El(m,y,v))),g)break;m=m.return}0<M.length&&(c=new p(c,_,null,n,h),d.push({event:c,listeners:M}))}}if(!(t&7)){t:{if(p=e==="mouseover"||e==="pointerover",c=e==="mouseout"||e==="pointerout",p&&n!==ld&&(_=n.relatedTarget||n.fromElement)&&(Ns(_)||_[xo]))break t;(c||p)&&(_=h.window===h?h:(p=h.ownerDocument)?p.defaultView||p.parentWindow:window,c?(p=n.relatedTarget||n.toElement,c=u,p=p?Ns(p):null,p!==null&&(g=Ul(p),M=p.tag,p!==g||M!==5&&M!==27&&M!==6)&&(p=null)):(c=null,p=u),c!==p&&(M=f0,y="onMouseLeave",f="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(M=d0,y="onPointerLeave",f="onPointerEnter",m="pointer"),g=c==null?_:Yo(c),v=p==null?_:Yo(p),_=new M(y,m+"leave",c,n,h),_.target=g,_.relatedTarget=v,y=null,Ns(h)===u&&(M=new M(f,m+"enter",p,n,h),M.target=v,M.relatedTarget=g,y=M),g=y,M=c&&p?Kh(c,p,NT):null,c!==null&&u_(d,_,c,M,!1),p!==null&&g!==null&&u_(d,g,p,M,!0)))}t:{if(c=u?Yo(u):window,p=c.nodeName&&c.nodeName.toLowerCase(),p==="select"||p==="input"&&c.type==="file")var A=_0;else if(g0(c))if(Vx)A=Pb;else{A=Lb;var T=Ub}else p=c.nodeName,!p||p.toLowerCase()!=="input"||c.type!=="checkbox"&&c.type!=="radio"?u&&fm(u.elementType)&&(A=_0):A=Ob;if(A&&(A=A(e,u))){Gx(d,A,n,h);break t}T&&T(e,c,u)}switch(T=u?Yo(u):window,e){case"focusin":(g0(T)||T.contentEditable==="true")&&(Nr=T,fd=u,$o=null);break;case"focusout":$o=fd=Nr=null;break;case"mousedown":hd=!0;break;case"contextmenu":case"mouseup":case"dragend":hd=!1,M0(d,n,h);break;case"selectionchange":if(zb)break;case"keydown":case"keyup":M0(d,n,h)}var C;if(mm)t:{switch(e){case"compositionstart":var S="onCompositionStart";break t;case"compositionend":S="onCompositionEnd";break t;case"compositionupdate":S="onCompositionUpdate";break t}S=void 0}else Dr?Bx(e,n)&&(S="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(S="onCompositionStart");S&&(Fx&&n.locale!=="ko"&&(Dr||S!=="onCompositionStart"?S==="onCompositionEnd"&&Dr&&(C=zx()):(ja=h,dm="value"in ja?ja.value:ja.textContent,Dr=!0)),T=Xc(u,S),0<T.length&&(S=new h0(S,e,null,n,h),d.push({event:S,listeners:T}),C?S.data=C:(C=Hx(n),C!==null&&(S.data=C)))),(C=Rb?Cb(e,n):wb(e,n))&&(S=Xc(u,"onBeforeInput"),0<S.length&&(T=new h0("onBeforeInput","beforeinput",null,n,h),d.push({event:T,listeners:S}),T.data=C)),RT(d,e,u,n,h)}Iy(d,t)})}function El(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Xc(e,t){for(var n=t+"Capture",i=[];e!==null;){var a=e,s=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||s===null||(a=pl(e,n),a!=null&&i.unshift(El(e,a,s)),a=pl(e,t),a!=null&&i.push(El(e,a,s))),e.tag===3)return i;e=e.return}return[]}function NT(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function u_(e,t,n,i,a){for(var s=t._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,u=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||u===null||(l=u,a?(u=pl(n,s),u!=null&&r.unshift(El(n,u,l))):a||(u=pl(n,s),u!=null&&r.push(El(n,u,l)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var UT=/\r\n?/g,LT=/\u0000|\uFFFD/g;function c_(e){return(typeof e=="string"?e:""+e).replace(UT,`
`).replace(LT,"")}function Fy(e,t){return t=c_(t),c_(e)===t}function ue(e,t,n,i,a,s){switch(n){case"children":if(typeof i=="string")t==="body"||t==="textarea"&&i===""||to(e,i);else if(typeof i=="number"||typeof i=="bigint")t!=="body"&&to(e,""+i);else return;break;case"className":eu(e,"class",i);break;case"tabIndex":eu(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":eu(e,n,i);break;case"style":Px(e,i,s);return;case"data":if(t!=="object"){eu(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=qu(i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(n==="formAction"?(t!=="input"&&ue(e,t,"name",a.name,a,null),ue(e,t,"formEncType",a.formEncType,a,null),ue(e,t,"formMethod",a.formMethod,a,null),ue(e,t,"formTarget",a.formTarget,a,null)):(ue(e,t,"encType",a.encType,a,null),ue(e,t,"method",a.method,a,null),ue(e,t,"target",a.target,a,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=qu(i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=Hi);return;case"onScroll":i!=null&&Wt("scroll",e);return;case"onScrollEnd":i!=null&&Wt("scrollend",e);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(K(61));if(n=i.__html,n!=null){if(a.children!=null)throw Error(K(60));s?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=qu(i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":Wt("beforetoggle",e),Wt("toggle",e),Yu(e,"popover",i);break;case"xlinkActuate":na(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":na(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":na(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":na(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":na(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":na(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":na(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":na(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":na(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":Yu(e,"is",i);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=JE.get(n)||n,Yu(e,n,i);else return}ie=!0}function Zd(e,t,n,i,a,s){switch(n){case"style":Px(e,i,s);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(K(61));if(n=i.__html,n!=null){if(a.children!=null)throw Error(K(60));s?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof i=="string")to(e,i);else if(typeof i=="number"||typeof i=="bigint")to(e,""+i);else return;break;case"onScroll":i!=null&&Wt("scroll",e);return;case"onScrollEnd":i!=null&&Wt("scrollend",e);return;case"onClick":i!=null&&(e.onclick=Hi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!wx.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(a=n.endsWith("Capture"),s=n.slice(2,a?n.length-7:void 0),t=e[Gn]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(s,t,a),typeof i=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(s,i,a);break t}ie=!0,n in e?e[n]=i:i===!0?e.setAttribute(n,""):Yu(e,n,i)}return}ie=!0}function hn(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Wt("error",e),Wt("load",e);var i=!1,a=!1,s;for(s in n)if(n.hasOwnProperty(s)){var r=n[s];if(r!=null)switch(s){case"src":i=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(K(137,t));default:ue(e,t,s,r,n,null)}}a&&ue(e,t,"srcSet",n.srcSet,n,null),i&&ue(e,t,"src",n.src,n,null);return;case"input":Wt("invalid",e);var o=s=r=a=null,l=null,u=null;for(i in n)if(n.hasOwnProperty(i)){var h=n[i];if(h!=null)switch(i){case"name":a=h;break;case"type":r=h;break;case"checked":l=h;break;case"defaultChecked":u=h;break;case"value":s=h;break;case"defaultValue":o=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(K(137,t));break;default:ue(e,t,i,h,n,null)}}Ux(e,s,o,l,u,r,a,!1);return;case"select":Wt("invalid",e),i=r=s=null;for(a in n)if(n.hasOwnProperty(a)&&(o=n[a],o!=null))switch(a){case"value":s=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:ue(e,t,a,o,n,null)}t=s,n=r,e.multiple=!!i,t!=null?Hr(e,!!i,t,!1):n!=null&&Hr(e,!!i,n,!0);return;case"textarea":Wt("invalid",e),s=a=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":a=o;break;case"children":s=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(K(91));break;default:ue(e,t,r,o,n,null)}Ox(e,i,a,s);return;case"option":for(l in n)if(n.hasOwnProperty(l)&&(i=n[l],i!=null))switch(l){case"selected":e.selected=i&&typeof i!="function"&&typeof i!="symbol";break;default:ue(e,t,l,i,n,null)}return;case"dialog":Wt("beforetoggle",e),Wt("toggle",e),Wt("cancel",e),Wt("close",e);break;case"iframe":case"object":Wt("load",e);break;case"video":case"audio":for(i=0;i<Ml.length;i++)Wt(Ml[i],e);break;case"image":Wt("error",e),Wt("load",e);break;case"details":Wt("toggle",e);break;case"embed":case"source":case"link":Wt("error",e),Wt("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in n)if(n.hasOwnProperty(u)&&(i=n[u],i!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(K(137,t));default:ue(e,t,u,i,n,null)}return;default:if(fm(t)){for(h in n)n.hasOwnProperty(h)&&(i=n[h],i!==void 0&&Zd(e,t,h,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&ue(e,t,o,i,n,null))}var OT={};function PT(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,s=null,r=null,o=null,l=null,u=null,h=null;for(p in n){var d=n[p];if(n.hasOwnProperty(p)&&d!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":l=d;default:i.hasOwnProperty(p)||ue(e,t,p,null,i,d)}}for(var c in i){var p=i[c];if(d=n[c],i.hasOwnProperty(c)&&(p!=null||d!=null))switch(c){case"type":p!==d&&(ie=!0),s=p;break;case"name":p!==d&&(ie=!0),a=p;break;case"checked":p!==d&&(ie=!0),u=p;break;case"defaultChecked":p!==d&&(ie=!0),h=p;break;case"value":p!==d&&(ie=!0),r=p;break;case"defaultValue":p!==d&&(ie=!0),o=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(K(137,t));break;default:p!==d&&ue(e,t,c,p,i,d)}}od(e,r,o,l,u,h,s,a);return;case"select":p=r=o=c=null;for(s in n)if(l=n[s],n.hasOwnProperty(s)&&l!=null)switch(s){case"value":break;case"multiple":p=l;default:i.hasOwnProperty(s)||ue(e,t,s,null,i,l)}for(a in i)if(s=i[a],l=n[a],i.hasOwnProperty(a)&&(s!=null||l!=null))switch(a){case"value":s!==l&&(ie=!0),c=s;break;case"defaultValue":s!==l&&(ie=!0),o=s;break;case"multiple":s!==l&&(ie=!0),r=s;default:s!==l&&ue(e,t,a,s,i,l)}t=o,n=r,i=p,c!=null?Hr(e,!!n,c,!1):!!i!=!!n&&(t!=null?Hr(e,!!n,t,!0):Hr(e,!!n,n?[]:"",!1));return;case"textarea":p=c=null;for(o in n)if(a=n[o],n.hasOwnProperty(o)&&a!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:ue(e,t,o,null,i,a)}for(r in i)if(a=i[r],s=n[r],i.hasOwnProperty(r)&&(a!=null||s!=null))switch(r){case"value":a!==s&&(ie=!0),c=a;break;case"defaultValue":a!==s&&(ie=!0),p=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(K(91));break;default:a!==s&&ue(e,t,r,a,i,s)}Lx(e,c,p);return;case"option":for(var _ in n)if(c=n[_],n.hasOwnProperty(_)&&c!=null&&!i.hasOwnProperty(_))switch(_){case"selected":e.selected=!1;break;default:ue(e,t,_,null,i,c)}for(l in i)if(c=i[l],p=n[l],i.hasOwnProperty(l)&&c!==p&&(c!=null||p!=null))switch(l){case"selected":c!==p&&(ie=!0),e.selected=c&&typeof c!="function"&&typeof c!="symbol";break;default:ue(e,t,l,c,i,p)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var M in n)c=n[M],n.hasOwnProperty(M)&&c!=null&&!i.hasOwnProperty(M)&&ue(e,t,M,null,i,c);for(u in i)if(c=i[u],p=n[u],i.hasOwnProperty(u)&&c!==p&&(c!=null||p!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(c!=null)throw Error(K(137,t));break;default:ue(e,t,u,c,i,p)}return;default:if(fm(t)){for(var g in n)c=n[g],n.hasOwnProperty(g)&&c!==void 0&&!i.hasOwnProperty(g)&&Zd(e,t,g,void 0,i,c);for(h in i)c=i[h],p=n[h],!i.hasOwnProperty(h)||c===p||c===void 0&&p===void 0||Zd(e,t,h,c,i,p);return}}for(var f in n)c=n[f],n.hasOwnProperty(f)&&c!=null&&!i.hasOwnProperty(f)&&ue(e,t,f,null,i,c);for(d in i)c=i[d],p=n[d],!i.hasOwnProperty(d)||c===p||c==null&&p==null||ue(e,t,d,c,i,p)}function f_(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function IT(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var a=n[i],s=a.transferSize,r=a.initiatorType,o=a.duration;if(s&&o&&f_(r)){for(r=0,o=a.responseEnd,i+=1;i<n.length;i++){var l=n[i],u=l.startTime;if(u>o)break;var h=l.transferSize,d=l.initiatorType;h&&f_(d)&&(l=l.responseEnd,r+=h*(l<o?1:(o-u)/(l-u)))}if(--i,t+=8*(s+r)/(a.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Kd=null,Qd=null;function bl(e){return e.nodeType===9?e:e.ownerDocument}function h_(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function By(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Hy(e,t,n,i){return n=bl(n).createElement(e),n[rn]=i,n[Gn]=t,hn(n,e,t),nn(n),n}function Jd(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var uh=null;function zT(){var e=window.event;return e&&e.type==="popstate"?e===uh?!1:(uh=e,!0):(uh=null,!1)}var Qm=typeof setTimeout=="function"?setTimeout:void 0,FT=typeof clearTimeout=="function"?clearTimeout:void 0,d_=typeof Promise=="function"?Promise:void 0,p_=typeof requestAnimationFrame=="function"?requestAnimationFrame:Qm,BT=typeof queueMicrotask=="function"?queueMicrotask:typeof d_<"u"?function(e){return d_.resolve(null).then(e).catch(HT)}:Qm;function HT(e){setTimeout(function(){throw e})}function _s(e){return e==="head"}function m_(e,t){var n=t,i=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"||n==="/&"){if(i===0){e.removeChild(a),co(t);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")fh(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,fh(n);for(var s=n.firstChild;s;){var r=s.nextSibling,o=s.nodeName;s[Il]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&s.rel.toLowerCase()==="stylesheet"||n.removeChild(s),s=r}}else n==="body"&&fh(e.ownerDocument.body);n=a}while(n);co(t)}function g_(e,t){var n=e;e=0;do{var i=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=i}while(n)}function Gy(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var i=1;else for(var a=i=0;a<t.length;a++){var s=t[a];0<s.width&&0<s.height&&i++}i===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function Vy(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function GT(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function $d(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return GT(t,n,e)}function VT(e){return e.documentElement.clientHeight}function XT(e){this.addEventListener("load",e),this.addEventListener("error",e)}function kT(e,t,n,i,a,s,r,o,l){var u=t.nodeType===9?t:t.ownerDocument;try{var h=u.startViewTransition({update:function(){var c=u.defaultView,p=c.navigation&&c.navigation.transition,_=u.fonts.status;i();var M=[];if(_==="loaded"&&(VT(u),u.fonts.status==="loading"&&M.push(u.fonts.ready)),_=M.length,e!==null)for(var g=e.suspenseyImages,f=0,m=0;m<g.length;m++){var v=g[m];if(!v.complete){var y=v.getBoundingClientRect();if(0<y.bottom&&0<y.right&&y.top<c.innerHeight&&y.left<c.innerWidth){if(f+=tM(v),f>oc){M.length=_;break}v=new Promise(XT.bind(v)),M.push(v)}}}if(0<M.length)return c=Promise.race([Promise.all(M),new Promise(function(A){return setTimeout(A,500)})]).then(a,a),(p?Promise.allSettled([p.finished,c]):c).then(s,s);if(a(),p)return p.finished.then(s,s);s()},types:n});u.__reactViewTransition=h;var d=[];return h.ready.then(function(){for(var c=u.documentElement.getAnimations({subtree:!0}),p=0;p<c.length;p++){var _=c[p],M=_.effect,g=M.pseudoElement;if(g!=null&&g.startsWith("::view-transition")){d.push(_),_=M.getKeyframes();for(var f=g=void 0,m=!0,v=0;v<_.length;v++){var y=_[v],A=y.width;if(g===void 0)g=A;else if(g!==A){m=!1;break}if(A=y.height,f===void 0)f=A;else if(f!==A){m=!1;break}delete y.width,delete y.height,y.transform==="none"&&delete y.transform}m&&g!==void 0&&f!==void 0&&(M.setKeyframes(_),m=getComputedStyle(M.target,M.pseudoElement),m.width!==g||m.height!==f)&&(m=_[0],m.width=g,m.height=f,m=_[_.length-1],m.width=g,m.height=f,M.setKeyframes(_))}}r()},function(c){u.__reactViewTransition===h&&(u.__reactViewTransition=null);try{if(typeof c=="object"&&c!==null)switch(c.name){case"InvalidStateError":(c.message==="View transition was skipped because document visibility state is hidden."||c.message==="Skipping view transition because document visibility state has become hidden."||c.message==="Skipping view transition because viewport size changed."||c.message==="Transition was aborted because of invalid state")&&(c=null)}c!==null&&l(c)}finally{i(),a(),r()}}),h.finished.finally(function(){for(var c=0;c<d.length;c++)d[c].cancel();u.__reactViewTransition===h&&(u.__reactViewTransition=null),o()}),h}catch{return i(),a(),r(),null}}function Us(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Us.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:xe({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};Us.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),i=[],a=0;a<n.length;a++){var s=n[a].effect;s!==null&&s.target===e&&s.pseudoElement===t&&i.push(n[a])}return i};Us.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Xy(e){return{name:e,group:new Us("group",e),imagePair:new Us("image-pair",e),old:new Us("old",e),new:new Us("new",e)}}function ni(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}ni.prototype.addEventListener=function(e,t,n){var i=null,a=null;if(!(n!=null&&typeof n!="boolean"&&(i=n.signal||null,i!==null&&i.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var s=this._eventListeners;if(ky(s,e,t,n)===-1){var r=this,o=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(o=function(l){r.removeEventListener(e,t,n),typeof t=="function"?t.call(this,l):t.handleEvent(l)}),i!==null&&(a=r.removeEventListener.bind(r,e,t,n),i.addEventListener("abort",a,{once:!0}),a=i.removeEventListener.bind(i,"abort",a)),i=ro(n),s.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:o,cleanup:a}),Hn(this._fragmentFiber.child,!1,YT,e,o,i)}this._eventListeners=s}};function YT(e,t,n,i){return Ze(e).addEventListener(t,n,i),!1}ni.prototype.removeEventListener=function(e,t,n){var i=this._eventListeners;if(i!==null&&(t=ky(i,e,t,n),t!==-1)){var a=i[t];n=a.attachedListener;var s=a.cleanup;a=ro(a.optionsOrUseCapture),Hn(this._fragmentFiber.child,!1,qT,e,n,a),i.splice(t,1),s!==null&&s()}};function qT(e,t,n,i){return Ze(e).removeEventListener(t,n,i),!1}function ro(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function __(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function ky(e,t,n,i){if(e.length===0)return-1;i=__(i);for(var a=0;a<e.length;a++){var s=e[a];if(s.type===t&&s.listener===n&&__(s.optionsOrUseCapture)===i)return a}return-1}ni.prototype.dispatchEvent=function(e){var t=Js(this._fragmentFiber);if(t===null)return!0;t=Ze(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var i=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var a=0;a<n.length;a++){var s=n[a];i.addEventListener(s.type,s.attachedListener,ro(s.optionsOrUseCapture))}if(t.appendChild(i),e=i.dispatchEvent(e),n)for(a=0;a<n.length;a++)s=n[a],i.removeEventListener(s.type,s.attachedListener,ro(s.optionsOrUseCapture));return t.removeChild(i),e}return t.dispatchEvent(e)};ni.prototype.focus=function(e){Hn(this._fragmentFiber.child,!0,Yy,e,void 0,void 0)};function Yy(e,t){return e.tag===6?!1:(e=Ze(e),a1(e,t))}ni.prototype.focusLast=function(e){var t=[];Hn(this._fragmentFiber.child,!0,Jm,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Yy(t[n],e);n--);};function Jm(e,t){return t.push(e),!1}ni.prototype.blur=function(){var e=Js(this._fragmentFiber);e!==null&&(e=Ze(e),e=bl(e).activeElement,e!==null&&Hn(this._fragmentFiber.child,!1,jT,e,void 0,void 0))};function jT(e,t){return e.tag===6?!1:(e=Ze(e),e===t||e.contains(t)?(t.blur(),!0):!1)}ni.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Hn(this._fragmentFiber.child,!1,WT,e,void 0,void 0)};function WT(e,t){return e.tag===6||(e=Ze(e),t.observe(e)),!1}ni.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),Hn(this._fragmentFiber.child,!1,ZT,e,void 0,void 0);for(var n=t=0;n<Ti.length;n++){var i=Ti[n];i.fragmentInstance===this&&i.observer===e?e.unobserve(i.instance):Ti[t++]=i}Ti.length=t}};function ZT(e,t){return e.tag===6||(e=Ze(e),t.unobserve(e)),!1}var Ti=[],ch=!1;function KT(e,t,n){Ti.push({fragmentInstance:e,observer:t,instance:n}),ch||(ch=!0,s1(function(){ch=!1;var i=Ti;Ti=[];for(var a=0;a<i.length;a++){var s=i[a];s.observer.unobserve(s.instance)}}))}ni.prototype.getClientRects=function(){var e=[];return Hn(this._fragmentFiber.child,!1,QT,e,void 0,void 0),e};function QT(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=Ze(e),t.push.apply(t,e.getClientRects());return!1}ni.prototype.getRootNode=function(e){var t=Js(this._fragmentFiber);return t===null?this:Ze(t).getRootNode(e)};ni.prototype.compareDocumentPosition=function(e){var t=Js(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];Hn(this._fragmentFiber.child,!1,Jm,n,void 0,void 0);var i=Ze(t);if(n.length===0){if(n=i,Qg(this._fragmentFiber)){t:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break t}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var a=i=n.compareDocumentPosition(e);return n===e?a=Node.DOCUMENT_POSITION_CONTAINS:i&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=px(t)[1],n===null?a=Node.DOCUMENT_POSITION_PRECEDING:(e=Ze(n).compareDocumentPosition(e),a=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),a|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=Ze(n[0]),a=Ze(n[n.length-1]);var s=Qg(this._fragmentFiber)?t.parentElement:i;if(s==null)return Node.DOCUMENT_POSITION_DISCONNECTED;i=s.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,s=s.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=t.compareDocumentPosition(e),o=a.compareDocumentPosition(e),l=r&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=i&&s&&r&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,t=i&&t===e||s&&a===e||l||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!i&&t===e||!s&&a===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||JT(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function JT(e,t,n,i,a){var s=Ns(a);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!s)t:{for(;s!==null;){if(s.tag===7&&(s===t||s.alternate===t)){n=!0;break t}s=s.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(s===null)return s=a.ownerDocument,a===s||a===s.documentElement||a===s.body;t:{for(s=t,t=Js(t);s!==null;){if(!(s.tag!==5&&s.tag!==3&&s.tag!==27||s!==t&&s.alternate!==t)){s=!0;break t}s=s.return}s=!1}return s}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!s)&&!(t=s===n)&&(t=Kh(n,s,Jg),t===null?t=!1:(Hn(t,!0,AE,s,n),s=Ar,Ar=null,t=s!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!s)&&!(t=s===i)&&(t=Kh(i,s,Jg),t===null?t=!1:(Hn(t,!0,RE,s,i),s=Ar,Zh=Ar=null,t=s!==null)),t):!1}function v_(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}ni.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(K(566));var t=[];Hn(this._fragmentFiber.child,!1,Jm,t,void 0,void 0);var n=e!==!1;if(t.length===0){var i=px(this._fragmentFiber);if(i=n?i[1]||i[0]||Js(this._fragmentFiber):i[0]||i[1],i===null)return;if(i.tag===6){e=Ze(i),v_(e,n);return}if(i=Ze(i),i.nodeType!==9){if(i.nodeType===11){n="host"in i?i.host:null,n!==null&&n.scrollIntoView(e);return}i.scrollIntoView(e)}}for(i=n?t.length-1:0;i!==(n?-1:t.length);){var a=t[i];a.tag===6?(a=Ze(a),v_(a,n)):Ze(a).scrollIntoView(e),i+=n?-1:1}};function $T(e,t){return e=Ze(e),qy(e,t),!1}function qy(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function jy(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var a=n[i];e.addEventListener(a.type,a.attachedListener,ro(a.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(s){for(var r=0,o=0;o<Ti.length;o++){var l=Ti[o];(l.fragmentInstance!==t||l.observer!==s||l.instance!==e)&&(Ti[r++]=l)}Ti.length=r,s.observe(e)}),qy(e,t))}function t1(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var a=n[i];e.removeEventListener(a.type,a.attachedListener,ro(a.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(s){typeof s.rootMargin=="string"?KT(t,s,e):s.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function tp(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":tp(n),of(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function e1(e,t,n,i){for(;e.nodeType===1;){var a=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[Il])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(s=e.getAttribute("rel"),s==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(s!==a.rel||e.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||e.getAttribute("title")!==(a.title==null?null:a.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(s=e.getAttribute("src"),(s!==(a.src==null?null:a.src)||e.getAttribute("type")!==(a.type==null?null:a.type)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&s&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var s=a.name==null?null:""+a.name;if(a.type==="hidden"&&e.getAttribute("name")===s)return e}else return e;if(e=gi(e.nextSibling),e===null)break}return null}function n1(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=gi(e.nextSibling),e===null))return null;return e}function Wy(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=gi(e.nextSibling),e===null))return null;return e}function ep(e){return e.data==="$?"||e.data==="$~"}function $m(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function i1(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function gi(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var np=null;function x_(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return gi(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function S_(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function a1(e,t){function n(){i=!0}if(e.ownerDocument.activeElement===e)return!0;var i=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return i}function s1(e){p_(function(){p_(function(t){return e(t)})})}function Zy(e,t,n){switch(t=bl(n),e){case"html":if(e=t.documentElement,!e)throw Error(K(452));return e;case"head":if(e=t.head,!e)throw Error(K(453));return e;case"body":if(e=t.body,!e)throw Error(K(454));return e;default:throw Error(K(451))}}function Ky(e,t,n){for(var i in n){var a=n[i];n.hasOwnProperty(i)&&a!=null&&ue(e,t,i,null,OT,a)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Hi&&(e.onclick=null),of(e)}function fh(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);of(e)}var _i=new Map,y_=new Set;function Tl(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Aa=se.d;se.d={f:r1,r:o1,D:l1,C:u1,L:c1,m:f1,X:d1,S:h1,M:p1};function r1(){var e=Aa.f(),t=yf();return e||t}function o1(e){var t=So(e);t!==null&&t.tag===5&&t.type==="form"?PS(t):Aa.r(e)}var bo=typeof document>"u"?null:document;function Qy(e,t,n){var i=bo;if(i&&typeof t=="string"&&t){var a=hi(t);a='link[rel="'+e+'"][href="'+a+'"]',typeof n=="string"&&(a+='[crossorigin="'+n+'"]'),y_.has(a)||(y_.add(a),e={rel:e,crossOrigin:n,href:t},i.querySelector(a)===null&&(t=i.createElement("link"),hn(t,"link",e),nn(t),i.head.appendChild(t)))}}function l1(e){Aa.D(e),Qy("dns-prefetch",e,null)}function u1(e,t){Aa.C(e,t),Qy("preconnect",e,t)}function c1(e,t,n){Aa.L(e,t,n);var i=bo;if(i&&e&&t){var a='link[rel="preload"][as="'+hi(t)+'"]';t==="image"&&n&&n.imageSrcSet?(a+='[imagesrcset="'+hi(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(a+='[imagesizes="'+hi(n.imageSizes)+'"]')):a+='[href="'+hi(e)+'"]';var s=a;switch(t){case"style":s=oo(e);break;case"script":s=To(e)}if(!(_i.has(s)||(e=xe({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),_i.set(s,e),i.querySelector(a)!==null||t==="style"&&i.querySelector(Vl(s))||t==="script"&&i.querySelector(Xl(s))))){var r=i.createElement("link");hn(r,"link",e),t==="style"&&(r[yc]=!0,r.onload=r.onerror=function(){Rx(r)}),nn(r),i.head.appendChild(r)}}}function f1(e,t){Aa.m(e,t);var n=bo;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",a='link[rel="modulepreload"][as="'+hi(i)+'"][href="'+hi(e)+'"]',s=a;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=To(e)}if(!_i.has(s)&&(e=xe({rel:"modulepreload",href:e},t),_i.set(s,e),n.querySelector(a)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Xl(s)))return}i=n.createElement("link"),hn(i,"link",e),nn(i),n.head.appendChild(i)}}}function h1(e,t,n){Aa.S(e,t,n);var i=bo;if(i&&e){var a=Br(i).hoistableStyles,s=oo(e);t=t||"default";var r=a.get(s);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(Vl(s)))o.loading=5;else{e=xe({rel:"stylesheet",href:e,"data-precedence":t},n),(n=_i.get(s))&&tg(e,n);var l=r=i.createElement("link");nn(l),hn(l,"link",e),l._p=new Promise(function(u,h){l.onload=u,l.onerror=h}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,sc(r,t,i)}r={type:"stylesheet",instance:r,count:1,state:o},a.set(s,r)}}}function d1(e,t){Aa.X(e,t);var n=bo;if(n&&e){var i=Br(n).hoistableScripts,a=To(e),s=i.get(a);s||(s=n.querySelector(Xl(a)),s||(e=xe({src:e,async:!0},t),(t=_i.get(a))&&eg(e,t),s=n.createElement("script"),nn(s),hn(s,"link",e),n.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},i.set(a,s))}}function p1(e,t){Aa.M(e,t);var n=bo;if(n&&e){var i=Br(n).hoistableScripts,a=To(e),s=i.get(a);s||(s=n.querySelector(Xl(a)),s||(e=xe({src:e,async:!0,type:"module"},t),(t=_i.get(a))&&eg(e,t),s=n.createElement("script"),nn(s),hn(s,"link",e),n.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},i.set(a,s))}}function M_(e,t,n,i){var a=(a=$a.current)?Tl(a):null;if(!a)throw Error(K(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=oo(n.href),t=Br(a).hoistableStyles,i=t.get(n),i||(i={type:"style",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=oo(n.href);var s=Br(a).hoistableStyles,r=s.get(e);if(r||(a=a.ownerDocument||a,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(e,r),(s=a.querySelector(Vl(e)))?s._p||(r.instance=s,r.state.loading=5):(s=_i.get(e),s||(s={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},_i.set(e,s)),m1(a,e,s,r.state))),t&&i===null)throw Error(K(528,""));return r}if(t&&i!==null)throw Error(K(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=To(n),t=Br(a).hoistableScripts,i=t.get(n),i||(i={type:"script",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(K(444,e))}}function oo(e){return'href="'+hi(e)+'"'}function Vl(e){return'link[rel="stylesheet"]['+e+"]"}function Jy(e){return xe({},e,{"data-precedence":e.precedence,precedence:null})}function m1(e,t,n,i){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[yc]!==!0){i.loading=1;return}}else t=e.createElement("link"),t[yc]=!0,t.onload=t.onerror=Rx.bind(null,t),hn(t,"link",n),nn(t),e.head.appendChild(t);i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2})}function To(e){return'[src="'+hi(e)+'"]'}function Xl(e){return"script[async]"+e}function E_(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+hi(n.href)+'"]');if(i)return t.instance=i,nn(i),i;var a=xe({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),nn(i),hn(i,"style",a),sc(i,n.precedence,e),t.instance=i;case"stylesheet":a=oo(n.href);var s=e.querySelector(Vl(a));if(s)return t.state.loading|=4,t.instance=s,nn(s),s;i=Jy(n),(a=_i.get(a))&&tg(i,a),s=(e.ownerDocument||e).createElement("link"),nn(s);var r=s;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),hn(s,"link",i),t.state.loading|=4,sc(s,n.precedence,e),t.instance=s;case"script":return s=To(n.src),(a=e.querySelector(Xl(s)))?(t.instance=a,nn(a),a):(i=n,(a=_i.get(s))&&(i=xe({},n),eg(i,a)),e=e.ownerDocument||e,a=e.createElement("script"),nn(a),hn(a,"link",i),e.head.appendChild(a),t.instance=a);case"void":return null;default:throw Error(K(443,t.type))}else t.type==="stylesheet"&&!(t.state.loading&4)&&(i=t.instance,t.state.loading|=4,sc(i,n.precedence,e));return t.instance}function sc(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=i.length?i[i.length-1]:null,s=a,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===t)s=o;else if(s!==a)break}s?s.parentNode.insertBefore(e,s.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function tg(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function eg(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var rc=null;function b_(e,t,n){if(rc===null){var i=new Map,a=rc=new Map;a.set(n,i)}else a=rc,i=a.get(n),i||(i=new Map,a.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),a=0;a<n.length;a++){var s=n[a];if(!(s[Il]||s[rn]||e==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var r=s.getAttribute(t)||"";r=e+r;var o=i.get(r);o?o.push(s):i.set(r,[s])}}return i}function ip(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function g1(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function T_(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function $y(e){return!(e.type==="stylesheet"&&!(e.state.loading&3))}function tM(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function A_(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=tM(t),e.suspenseyImages.push(t)),e=x1.bind(e),t.decode().then(e,e))}function _1(e,t,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&!(n.state.loading&4)){if(n.instance===null){var a=oo(i.href),s=t.querySelector(Vl(a));if(s){t=s._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Al.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=s,nn(s);return}s=t.ownerDocument||t,i=Jy(i),(a=_i.get(a))&&tg(i,a),s=s.createElement("link"),nn(s);var r=s;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),hn(s,"link",i),n.instance=s}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=Al.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var oc=0;function v1(e,t){return e.stylesheets&&e.count===0&&lc(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var i=setTimeout(function(){if(e.stylesheets&&lc(e,e.stylesheets),e.unsuspend){var s=e.unsuspend;e.unsuspend=null,s()}},6e4+t);0<e.imgBytes&&oc===0&&(oc=62500*IT());var a=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&lc(e,e.stylesheets),e.unsuspend)){var s=e.unsuspend;e.unsuspend=null,s()}},(e.imgBytes>oc?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(a)}}:null}function eM(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)lc(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function Al(){this.count--,eM(this)}function x1(){this.imgCount--,eM(this)}var kc=null;function lc(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,kc=new Map,t.forEach(S1,e),kc=null,Al.call(e))}function S1(e,t){if(!(t.state.loading&4)){var n=kc.get(e);if(n)var i=n.get(null);else{n=new Map,kc.set(e,n);for(var a=e.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<a.length;s++){var r=a[s];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),i=r)}i&&n.set(null,i)}a=t.instance,r=a.getAttribute("data-precedence"),s=n.get(r)||i,s===i&&n.set(null,a),n.set(r,a),this.count++,i=Al.bind(this),a.addEventListener("load",i),a.addEventListener("error",i),s?s.parentNode.insertBefore(a,s.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(a,e.firstChild)),t.state.loading|=4}}var lo={$$typeof:Bi,Provider:null,Consumer:null,_currentValue:Is,_currentValue2:Is,_threadCount:0};function y1(e,t,n,i,a,s,r,o,l){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=If(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=If(0),this.hiddenUpdates=If(null),this.identifierPrefix=i,this.onUncaughtError=a,this.onCaughtError=s,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.transitionTypes=null,this.incompleteTransitions=new Map}function nM(e,t,n,i,a,s,r,o,l,u,h,d){return e=new y1(e,t,n,r,l,u,h,d,o),t=1,s===!0&&(t|=24),s=On(3,null,null,t),e.current=s,s.stateNode=e,t=ym(),t.refCount++,e.pooledCache=t,t.refCount++,s.memoizedState={element:i,isDehydrated:n,cache:t},bm(s),e}function iM(e){return e?(e=Or,e):Or}function aM(e,t,n,i,a,s){a=iM(a),i.context===null?i.context=a:i.pendingContext=a,i=es(t),i.payload={element:n},s=s===void 0?null:s,s!==null&&(i.callback=s),n=ns(e,i,t),n!==null&&(In(n,e,t),el(n,e,t))}function R_(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ng(e,t){R_(e,t),(e=e.alternate)&&R_(e,t)}function sM(e){if(e.tag===13||e.tag===31){var t=er(e,67108864);t!==null&&In(t,e,67108864),ng(e,67108864)}}function C_(e){if(e.tag===13||e.tag===31){var t=ti();t=um(t);var n=er(e,t);n!==null&&In(n,e,t),ng(e,t)}}var uo=!0;function M1(e,t,n,i){var a=Dt.T;Dt.T=null;var s=se.p;try{se.p=2,ig(e,t,n,i)}finally{se.p=s,Dt.T=a}}function E1(e,t,n,i){var a=Dt.T;Dt.T=null;var s=se.p;try{se.p=8,ig(e,t,n,i)}finally{se.p=s,Dt.T=a}}function ig(e,t,n,i){if(uo){var a=ap(i);if(a===null)lh(e,t,i,Yc,n),w_(e,i);else if(T1(a,e,t,n,i))i.stopPropagation();else if(w_(e,i),t&4&&-1<b1.indexOf(e)){for(;a!==null;){var s=So(a);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var r=As(s.pendingLanes);if(r!==0){var o=s;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-$n(r);o.entanglements[1]|=l,r&=~l}ta(s),!(ae&6)&&(Bc=Qn()+500,Gl(0))}}break;case 31:case 13:o=er(s,2),o!==null&&In(o,s,2),yf(),ng(s,2)}if(s=ap(i),s===null&&lh(e,t,i,Yc,n),s===a)break;a=s}a!==null&&i.stopPropagation()}else lh(e,t,i,null,n)}}function ap(e){return e=hm(e),ag(e)}var Yc=null;function ag(e){if(Yc=null,e=Ns(e),e!==null){var t=Ul(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=fx(t),e!==null)return e;e=null}else if(n===31){if(e=hx(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Yc=e,null}function rM(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(IE()){case vx:return 2;case xx:return 8;case Sc:case zE:return 32;case Sx:return 268435456;default:return 32}default:return 32}}var sp=!1,rs=null,os=null,ls=null,Rl=new Map,Cl=new Map,ka=[],b1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function w_(e,t){switch(e){case"focusin":case"focusout":rs=null;break;case"dragenter":case"dragleave":os=null;break;case"mouseover":case"mouseout":ls=null;break;case"pointerover":case"pointerout":Rl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Cl.delete(t.pointerId)}}function Po(e,t,n,i,a,s){return e===null||e.nativeEvent!==s?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[a]},t!==null&&(t=So(t),t!==null&&sM(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function T1(e,t,n,i,a){switch(t){case"focusin":return rs=Po(rs,e,t,n,i,a),!0;case"dragenter":return os=Po(os,e,t,n,i,a),!0;case"mouseover":return ls=Po(ls,e,t,n,i,a),!0;case"pointerover":var s=a.pointerId;return Rl.set(s,Po(Rl.get(s)||null,e,t,n,i,a)),!0;case"gotpointercapture":return s=a.pointerId,Cl.set(s,Po(Cl.get(s)||null,e,t,n,i,a)),!0}return!1}function oM(e){var t=Ns(e.target);if(t!==null){var n=Ul(t);if(n!==null){if(t=n.tag,t===13){if(t=fx(n),t!==null){e.blockedOn=t,n0(e.priority,function(){C_(n)});return}}else if(t===31){if(t=hx(n),t!==null){e.blockedOn=t,n0(e.priority,function(){C_(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function uc(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=ap(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);ld=i,n.target.dispatchEvent(i),ld=null}else return t=So(n),t!==null&&sM(t),e.blockedOn=n,!1;t.shift()}return!0}function D_(e,t,n){uc(e)&&n.delete(t)}function A1(){sp=!1,rs!==null&&uc(rs)&&(rs=null),os!==null&&uc(os)&&(os=null),ls!==null&&uc(ls)&&(ls=null),Rl.forEach(D_),Cl.forEach(D_)}function hu(e,t){e.blockedOn===t&&(e.blockedOn=null,sp||(sp=!0,Ke.unstable_scheduleCallback(Ke.unstable_NormalPriority,A1)))}var du=null;function N_(e){du!==e&&(du=e,Ke.unstable_scheduleCallback(Ke.unstable_NormalPriority,function(){du===e&&(du=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],a=e[t+2];if(typeof i!="function"){if(ag(i||n)===null)continue;break}var s=So(n);s!==null&&(e.splice(t,3),t-=3,bd(s,{pending:!0,data:a,method:n.method,action:i},i,a))}}))}function co(e){function t(l){return hu(l,e)}rs!==null&&hu(rs,e),os!==null&&hu(os,e),ls!==null&&hu(ls,e),Rl.forEach(t),Cl.forEach(t);for(var n=0;n<ka.length;n++){var i=ka[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<ka.length&&(n=ka[0],n.blockedOn===null);)oM(n),n.blockedOn===null&&ka.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var a=n[i],s=n[i+1],r=a[Gn]||null;if(typeof s=="function")r||N_(n);else if(r){var o=null;if(s&&s.hasAttribute("formAction")){if(a=s,r=s[Gn]||null)o=r.formAction;else if(ag(a)!==null)continue}else o=r.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),N_(n)}}}function lM(){function e(s){s.canIntercept&&s.info==="react-transition"&&s.intercept({handler:function(){return new Promise(function(r){return a=r})},focusReset:"manual",scroll:"manual"})}function t(){a!==null&&(a(),a=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var s=navigation.currentEntry;s&&s.url!=null&&navigation.navigate(s.url,{state:s.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,a=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),a!==null&&(a(),a=null)}}}function sg(e){this._internalRoot=e}bf.prototype.render=sg.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(K(409));var n=t.current,i=ti();aM(n,i,e,t,null,null)};bf.prototype.unmount=sg.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;aM(e.current,2,null,e,null,null),yf(),t[xo]=null}};function bf(e){this._internalRoot=e}bf.prototype.unstable_scheduleHydration=function(e){if(e){var t=Ax();e={blockedOn:null,target:e,priority:t};for(var n=0;n<ka.length&&t!==0&&t<ka[n].priority;n++);ka.splice(n,0,e),n===0&&oM(e)}};var U_=ux.version;if(U_!=="19.3.1")throw Error(K(527,U_,"19.3.1"));se.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(K(188)):(e=Object.keys(e).join(","),Error(K(268,e)));return e=TE(t),e=e!==null?dx(e):null,e=e===null?null:e.stateNode,e};var R1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Dt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var pu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!pu.isDisabled&&pu.supportsFiber)try{Ll=pu.inject(R1),Jn=pu}catch{}}af.createRoot=function(e,t){if(!cx(e))throw Error(K(299));var n=!1,i="",a=XS,s=kS,r=YS;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=nM(e,1,!1,null,null,n,i,null,a,s,r,lM),e[xo]=t.current,Km(e),new sg(t)};af.hydrateRoot=function(e,t,n){if(!cx(e))throw Error(K(299));var i=!1,a="",s=XS,r=kS,o=YS,l=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(s=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(l=n.formState)),t=nM(e,1,!0,t,n??null,i,a,l,s,r,o,lM),t.context=iM(null),n=t.current,i=ti(),i=um(i),a=es(i),a.callback=null,ns(n,a,i),n=i,t.current.lanes=n,Pl(t,n),ta(t),e[xo]=t.current,Km(e),new bf(t)};af.version="19.3.1";function uM(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(uM)}catch(e){console.error(e)}}uM(),ix.exports=af;var C1=ix.exports;const w1=""+new URL("logo-BkL223OF.webp",import.meta.url).href;function D1({links:e,active:t}){const[n,i]=Pn.useState(!1),a=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.(),s=r=>`transition-colors text-sm font-medium ${t===r?"text-white":"text-white/70 hover:text-white"}`;return X.jsx("nav",{"aria-label":"Principal",className:`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${t==="inicio"?"py-6":"py-4"}`,children:X.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6",children:[X.jsxs("div",{className:"relative flex items-center justify-between gap-6 px-5 py-2.5",children:[X.jsx("div",{className:"absolute inset-0 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3)]"}),X.jsx("a",{href:"#inicio",className:"relative shrink-0",children:X.jsx("img",{src:w1,alt:"Liderman, inicio",className:"h-10 w-auto"})}),X.jsx("div",{className:"relative hidden xl:flex items-center gap-5",children:e.map(([r,o])=>X.jsx("a",{href:`#${r}`,"aria-current":t===r?"true":void 0,className:s(r),children:o},r))}),X.jsx("button",{type:"button",onClick:a,className:"relative hidden xl:block shrink-0 bg-white/10 hover:bg-white/20 border border-white/20 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300",children:"Pantalla completa"}),X.jsx("button",{type:"button","aria-expanded":n,onClick:()=>i(!n),className:"relative xl:hidden bg-white/10 border border-white/20 px-4 py-2 rounded-xl text-sm font-medium",children:n?"Cerrar":"Menú"})]}),n&&X.jsx("div",{className:"xl:hidden mt-2 max-h-[75vh] overflow-y-auto p-3 rounded-2xl bg-[#0b0c12]/95 border border-white/10 grid",children:e.map(([r,o])=>X.jsx("a",{href:`#${r}`,onClick:()=>i(!1),className:"px-3 py-3 text-base font-medium",children:o},r))})]})})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const rg="184",Zr={ROTATE:0,DOLLY:1,PAN:2},Fr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},N1=0,L_=1,U1=2,cc=1,L1=2,Wo=3,ps=0,zn=1,fa=2,ji=0,Kr=1,qc=2,O_=3,P_=4,O1=5,ws=100,P1=101,I1=102,z1=103,F1=104,B1=200,H1=201,G1=202,V1=203,rp=204,op=205,X1=206,k1=207,Y1=208,q1=209,j1=210,W1=211,Z1=212,K1=213,Q1=214,lp=0,up=1,cp=2,fo=3,fp=4,hp=5,dp=6,pp=7,cM=0,J1=1,$1=2,Wi=0,og=1,lg=2,ug=3,cg=4,fg=5,hg=6,dg=7,fM=300,Zs=301,ho=302,hh=303,dh=304,Tf=306,mp=1e3,da=1001,gp=1002,ln=1003,tA=1004,mu=1005,_n=1006,ph=1007,Ls=1008,mi=1009,hM=1010,dM=1011,wl=1012,pg=1013,Qi=1014,Xi=1015,Fn=1016,mg=1017,gg=1018,Dl=1020,pM=35902,mM=35899,gM=1021,_M=1022,Ai=1023,Ea=1026,Os=1027,vM=1028,_g=1029,Ks=1030,vg=1031,xg=1033,fc=33776,hc=33777,dc=33778,pc=33779,_p=35840,vp=35841,xp=35842,Sp=35843,yp=36196,Mp=37492,Ep=37496,bp=37488,Tp=37489,jc=37490,Ap=37491,Rp=37808,Cp=37809,wp=37810,Dp=37811,Np=37812,Up=37813,Lp=37814,Op=37815,Pp=37816,Ip=37817,zp=37818,Fp=37819,Bp=37820,Hp=37821,Gp=36492,Vp=36494,Xp=36495,kp=36283,Yp=36284,Wc=36285,qp=36286,eA=3200,I_=0,nA=1,Ya="",li="srgb",Zc="srgb-linear",Kc="linear",re="srgb",or=7680,z_=519,iA=512,aA=513,sA=514,Sg=515,rA=516,oA=517,yg=518,lA=519,F_=35044,B_="300 es",ki=2e3,Qc=2001;function uA(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Jc(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function cA(){const e=Jc("canvas");return e.style.display="block",e}const H_={};function G_(...e){const t="THREE."+e.shift();console.log(t,...e)}function xM(e){const t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){const n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Rt(...e){e=xM(e);const t="THREE."+e.shift();{const n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function te(...e){e=xM(e);const t="THREE."+e.shift();{const n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function jp(...e){const t=e.join(" ");t in H_||(H_[t]=!0,Rt(...e))}function fA(e,t,n){return new Promise(function(i,a){function s(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const hA={[lp]:up,[cp]:dp,[fp]:pp,[fo]:hp,[up]:lp,[dp]:cp,[pp]:fp,[hp]:fo};class vs{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){const i=this._listeners;if(i===void 0)return;const a=i[t];if(a!==void 0){const s=a.indexOf(n);s!==-1&&a.splice(s,1)}}dispatchEvent(t){const n=this._listeners;if(n===void 0)return;const i=n[t.type];if(i!==void 0){t.target=this;const a=i.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,t);t.target=null}}}const mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let V_=1234567;const cl=Math.PI/180,Nl=180/Math.PI;function Ao(){const e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[e&255]+mn[e>>8&255]+mn[e>>16&255]+mn[e>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[n&63|128]+mn[n>>8&255]+"-"+mn[n>>16&255]+mn[n>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function Yt(e,t,n){return Math.max(t,Math.min(n,e))}function Mg(e,t){return(e%t+t)%t}function dA(e,t,n,i,a){return i+(e-t)*(a-i)/(n-t)}function pA(e,t,n){return e!==t?(n-e)/(t-e):0}function fl(e,t,n){return(1-n)*e+n*t}function mA(e,t,n,i){return fl(e,t,1-Math.exp(-n*i))}function gA(e,t=1){return t-Math.abs(Mg(e,t*2)-t)}function _A(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function vA(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function xA(e,t){return e+Math.floor(Math.random()*(t-e+1))}function SA(e,t){return e+Math.random()*(t-e)}function yA(e){return e*(.5-Math.random())}function MA(e){e!==void 0&&(V_=e);let t=V_+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function EA(e){return e*cl}function bA(e){return e*Nl}function TA(e){return(e&e-1)===0&&e!==0}function AA(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function RA(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function CA(e,t,n,i,a){const s=Math.cos,r=Math.sin,o=s(n/2),l=r(n/2),u=s((t+i)/2),h=r((t+i)/2),d=s((t-i)/2),c=r((t-i)/2),p=s((i-t)/2),_=r((i-t)/2);switch(a){case"XYX":e.set(o*h,l*d,l*c,o*u);break;case"YZY":e.set(l*c,o*h,l*d,o*u);break;case"ZXZ":e.set(l*d,l*c,o*h,o*u);break;case"XZX":e.set(o*h,l*_,l*p,o*u);break;case"YXY":e.set(l*p,o*h,l*_,o*u);break;case"ZYZ":e.set(l*_,l*p,o*h,o*u);break;default:Rt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Tr(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function Mn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}const Eg={DEG2RAD:cl,RAD2DEG:Nl,generateUUID:Ao,clamp:Yt,euclideanModulo:Mg,mapLinear:dA,inverseLerp:pA,lerp:fl,damp:mA,pingpong:gA,smoothstep:_A,smootherstep:vA,randInt:xA,randFloat:SA,randFloatSpread:yA,seededRandom:MA,degToRad:EA,radToDeg:bA,isPowerOfTwo:TA,ceilPowerOfTwo:AA,floorPowerOfTwo:RA,setQuaternionFromProperEuler:CA,normalize:Mn,denormalize:Tr},Ug=class Ug{constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const n=this.x,i=this.y,a=t.elements;return this.x=a[0]*n+a[3]*i+a[6],this.y=a[1]*n+a[4]*i+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Yt(this.x,t.x,n.x),this.y=Yt(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=Yt(this.x,t,n),this.y=Yt(this.y,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(Yt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){const i=Math.cos(n),a=Math.sin(n),s=this.x-t.x,r=this.y-t.y;return this.x=s*i-r*a+t.x,this.y=s*a+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ug.prototype.isVector2=!0;let At=Ug;class ms{constructor(t=0,n=0,i=0,a=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=a}static slerpFlat(t,n,i,a,s,r,o){let l=i[a+0],u=i[a+1],h=i[a+2],d=i[a+3],c=s[r+0],p=s[r+1],_=s[r+2],M=s[r+3];if(d!==M||l!==c||u!==p||h!==_){let g=l*c+u*p+h*_+d*M;g<0&&(c=-c,p=-p,_=-_,M=-M,g=-g);let f=1-o;if(g<.9995){const m=Math.acos(g),v=Math.sin(m);f=Math.sin(f*m)/v,o=Math.sin(o*m)/v,l=l*f+c*o,u=u*f+p*o,h=h*f+_*o,d=d*f+M*o}else{l=l*f+c*o,u=u*f+p*o,h=h*f+_*o,d=d*f+M*o;const m=1/Math.sqrt(l*l+u*u+h*h+d*d);l*=m,u*=m,h*=m,d*=m}}t[n]=l,t[n+1]=u,t[n+2]=h,t[n+3]=d}static multiplyQuaternionsFlat(t,n,i,a,s,r){const o=i[a],l=i[a+1],u=i[a+2],h=i[a+3],d=s[r],c=s[r+1],p=s[r+2],_=s[r+3];return t[n]=o*_+h*d+l*p-u*c,t[n+1]=l*_+h*c+u*d-o*p,t[n+2]=u*_+h*p+o*c-l*d,t[n+3]=h*_-o*d-l*c-u*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,a){return this._x=t,this._y=n,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){const i=t._x,a=t._y,s=t._z,r=t._order,o=Math.cos,l=Math.sin,u=o(i/2),h=o(a/2),d=o(s/2),c=l(i/2),p=l(a/2),_=l(s/2);switch(r){case"XYZ":this._x=c*h*d+u*p*_,this._y=u*p*d-c*h*_,this._z=u*h*_+c*p*d,this._w=u*h*d-c*p*_;break;case"YXZ":this._x=c*h*d+u*p*_,this._y=u*p*d-c*h*_,this._z=u*h*_-c*p*d,this._w=u*h*d+c*p*_;break;case"ZXY":this._x=c*h*d-u*p*_,this._y=u*p*d+c*h*_,this._z=u*h*_+c*p*d,this._w=u*h*d-c*p*_;break;case"ZYX":this._x=c*h*d-u*p*_,this._y=u*p*d+c*h*_,this._z=u*h*_-c*p*d,this._w=u*h*d+c*p*_;break;case"YZX":this._x=c*h*d+u*p*_,this._y=u*p*d+c*h*_,this._z=u*h*_-c*p*d,this._w=u*h*d-c*p*_;break;case"XZY":this._x=c*h*d-u*p*_,this._y=u*p*d-c*h*_,this._z=u*h*_+c*p*d,this._w=u*h*d+c*p*_;break;default:Rt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){const i=n/2,a=Math.sin(i);return this._x=t.x*a,this._y=t.y*a,this._z=t.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const n=t.elements,i=n[0],a=n[4],s=n[8],r=n[1],o=n[5],l=n[9],u=n[2],h=n[6],d=n[10],c=i+o+d;if(c>0){const p=.5/Math.sqrt(c+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-u)*p,this._z=(r-a)*p}else if(i>o&&i>d){const p=2*Math.sqrt(1+i-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(a+r)/p,this._z=(s+u)/p}else if(o>d){const p=2*Math.sqrt(1+o-i-d);this._w=(s-u)/p,this._x=(a+r)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+d-i-o);this._w=(r-a)/p,this._x=(s+u)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,n){const i=this.angleTo(t);if(i===0)return this;const a=Math.min(1,n/i);return this.slerp(t,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){const i=t._x,a=t._y,s=t._z,r=t._w,o=n._x,l=n._y,u=n._z,h=n._w;return this._x=i*h+r*o+a*u-s*l,this._y=a*h+r*l+s*o-i*u,this._z=s*h+r*u+i*l-a*o,this._w=r*h-i*o-a*l-s*u,this._onChangeCallback(),this}slerp(t,n){let i=t._x,a=t._y,s=t._z,r=t._w,o=this.dot(t);o<0&&(i=-i,a=-a,s=-s,r=-r,o=-o);let l=1-n;if(o<.9995){const u=Math.acos(o),h=Math.sin(u);l=Math.sin(l*u)/h,n=Math.sin(n*u)/h,this._x=this._x*l+i*n,this._y=this._y*l+a*n,this._z=this._z*l+s*n,this._w=this._w*l+r*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+a*n,this._z=this._z*l+s*n,this._w=this._w*l+r*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){const t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(a*Math.sin(t),a*Math.cos(t),s*Math.sin(n),s*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Lg=class Lg{constructor(t=0,n=0,i=0){this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(X_.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(X_.setFromAxisAngle(t,n))}applyMatrix3(t){const n=this.x,i=this.y,a=this.z,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6]*a,this.y=s[1]*n+s[4]*i+s[7]*a,this.z=s[2]*n+s[5]*i+s[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const n=this.x,i=this.y,a=this.z,s=t.elements,r=1/(s[3]*n+s[7]*i+s[11]*a+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*a+s[12])*r,this.y=(s[1]*n+s[5]*i+s[9]*a+s[13])*r,this.z=(s[2]*n+s[6]*i+s[10]*a+s[14])*r,this}applyQuaternion(t){const n=this.x,i=this.y,a=this.z,s=t.x,r=t.y,o=t.z,l=t.w,u=2*(r*a-o*i),h=2*(o*n-s*a),d=2*(s*i-r*n);return this.x=n+l*u+r*d-o*h,this.y=i+l*h+o*u-s*d,this.z=a+l*d+s*h-r*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const n=this.x,i=this.y,a=this.z,s=t.elements;return this.x=s[0]*n+s[4]*i+s[8]*a,this.y=s[1]*n+s[5]*i+s[9]*a,this.z=s[2]*n+s[6]*i+s[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Yt(this.x,t.x,n.x),this.y=Yt(this.y,t.y,n.y),this.z=Yt(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=Yt(this.x,t,n),this.y=Yt(this.y,t,n),this.z=Yt(this.z,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){const i=t.x,a=t.y,s=t.z,r=n.x,o=n.y,l=n.z;return this.x=a*l-s*o,this.y=s*r-i*l,this.z=i*o-a*r,this}projectOnVector(t){const n=t.lengthSq();if(n===0)return this.set(0,0,0);const i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return mh.copy(this).projectOnVector(t),this.sub(mh)}reflect(t){return this.sub(mh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(Yt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y,a=this.z-t.z;return n*n+i*i+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){const a=Math.sin(n)*t;return this.x=a*Math.sin(i),this.y=Math.cos(n)*t,this.z=a*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){const n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=a,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Lg.prototype.isVector3=!0;let O=Lg;const mh=new O,X_=new ms,Og=class Og{constructor(t,n,i,a,s,r,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,a,s,r,o,l,u)}set(t,n,i,a,s,r,o,l,u){const h=this.elements;return h[0]=t,h[1]=a,h[2]=o,h[3]=n,h[4]=s,h[5]=l,h[6]=i,h[7]=r,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,a=n.elements,s=this.elements,r=i[0],o=i[3],l=i[6],u=i[1],h=i[4],d=i[7],c=i[2],p=i[5],_=i[8],M=a[0],g=a[3],f=a[6],m=a[1],v=a[4],y=a[7],A=a[2],T=a[5],C=a[8];return s[0]=r*M+o*m+l*A,s[3]=r*g+o*v+l*T,s[6]=r*f+o*y+l*C,s[1]=u*M+h*m+d*A,s[4]=u*g+h*v+d*T,s[7]=u*f+h*y+d*C,s[2]=c*M+p*m+_*A,s[5]=c*g+p*v+_*T,s[8]=c*f+p*y+_*C,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[1],a=t[2],s=t[3],r=t[4],o=t[5],l=t[6],u=t[7],h=t[8];return n*r*h-n*o*u-i*s*h+i*o*l+a*s*u-a*r*l}invert(){const t=this.elements,n=t[0],i=t[1],a=t[2],s=t[3],r=t[4],o=t[5],l=t[6],u=t[7],h=t[8],d=h*r-o*u,c=o*l-h*s,p=u*s-r*l,_=n*d+i*c+a*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return t[0]=d*M,t[1]=(a*u-h*i)*M,t[2]=(o*i-a*r)*M,t[3]=c*M,t[4]=(h*n-a*l)*M,t[5]=(a*s-o*n)*M,t[6]=p*M,t[7]=(i*l-u*n)*M,t[8]=(r*n-i*s)*M,this}transpose(){let t;const n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,a,s,r,o){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*r+u*o)+r+t,-a*u,a*l,-a*(-u*r+l*o)+o+n,0,0,1),this}scale(t,n){return this.premultiply(gh.makeScale(t,n)),this}rotate(t){return this.premultiply(gh.makeRotation(-t)),this}translate(t,n){return this.premultiply(gh.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){const n=this.elements,i=t.elements;for(let a=0;a<9;a++)if(n[a]!==i[a])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Og.prototype.isMatrix3=!0;let Pt=Og;const gh=new Pt,k_=new Pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Y_=new Pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wA(){const e={enabled:!0,workingColorSpace:Zc,spaces:{},convert:function(a,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===re&&(a.r=ga(a.r),a.g=ga(a.g),a.b=ga(a.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===re&&(a.r=Qr(a.r),a.g=Qr(a.g),a.b=Qr(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Ya?Kc:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,r){return a.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,s){return jp("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(a,s)},toWorkingColorSpace:function(a,s){return jp("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(a,s)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[Zc]:{primaries:t,whitePoint:i,transfer:Kc,toXYZ:k_,fromXYZ:Y_,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:li},outputColorSpaceConfig:{drawingBufferColorSpace:li}},[li]:{primaries:t,whitePoint:i,transfer:re,toXYZ:k_,fromXYZ:Y_,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:li}}}),e}const Jt=wA();function ga(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Qr(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}let lr;class DA{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{lr===void 0&&(lr=Jc("canvas")),lr.width=t.width,lr.height=t.height;const a=lr.getContext("2d");t instanceof ImageData?a.putImageData(t,0,0):a.drawImage(t,0,0,t.width,t.height),i=lr}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const n=Jc("canvas");n.width=t.width,n.height=t.height;const i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const a=i.getImageData(0,0,t.width,t.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=ga(s[r]/255)*255;return i.putImageData(a,0,0),n}else if(t.data){const n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ga(n[i]/255)*255):n[i]=ga(n[i]);return{data:n,width:t.width,height:t.height}}else return Rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let NA=0;class bg{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:NA++}),this.uuid=Ao(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,o=a.length;r<o;r++)a[r].isDataTexture?s.push(_h(a[r].image)):s.push(_h(a[r]))}else s=_h(a);i.url=s}return n||(t.images[this.uuid]=i),i}}function _h(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?DA.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Rt("Texture: Unable to serialize Texture."),{})}let UA=0;const vh=new O;class An extends vs{constructor(t=An.DEFAULT_IMAGE,n=An.DEFAULT_MAPPING,i=da,a=da,s=_n,r=Ls,o=Ai,l=mi,u=An.DEFAULT_ANISOTROPY,h=Ya){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:UA++}),this.uuid=Ao(),this.name="",this.source=new bg(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(vh).x}get height(){return this.source.getSize(vh).y}get depth(){return this.source.getSize(vh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const n in t){const i=t[n];if(i===void 0){Rt(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const a=this[n];if(a===void 0){Rt(`Texture.setValues(): property '${n}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[n]=i}}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fM)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mp:t.x=t.x-Math.floor(t.x);break;case da:t.x=t.x<0?0:1;break;case gp:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mp:t.y=t.y-Math.floor(t.y);break;case da:t.y=t.y<0?0:1;break;case gp:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=fM;An.DEFAULT_ANISOTROPY=1;const Pg=class Pg{constructor(t=0,n=0,i=0,a=1){this.x=t,this.y=n,this.z=i,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,a){return this.x=t,this.y=n,this.z=i,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const n=this.x,i=this.y,a=this.z,s=this.w,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*a+r[12]*s,this.y=r[1]*n+r[5]*i+r[9]*a+r[13]*s,this.z=r[2]*n+r[6]*i+r[10]*a+r[14]*s,this.w=r[3]*n+r[7]*i+r[11]*a+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,a,s;const l=t.elements,u=l[0],h=l[4],d=l[8],c=l[1],p=l[5],_=l[9],M=l[2],g=l[6],f=l[10];if(Math.abs(h-c)<.01&&Math.abs(d-M)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+c)<.1&&Math.abs(d+M)<.1&&Math.abs(_+g)<.1&&Math.abs(u+p+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const v=(u+1)/2,y=(p+1)/2,A=(f+1)/2,T=(h+c)/4,C=(d+M)/4,S=(_+g)/4;return v>y&&v>A?v<.01?(i=0,a=.707106781,s=.707106781):(i=Math.sqrt(v),a=T/i,s=C/i):y>A?y<.01?(i=.707106781,a=0,s=.707106781):(a=Math.sqrt(y),i=T/a,s=S/a):A<.01?(i=.707106781,a=.707106781,s=0):(s=Math.sqrt(A),i=C/s,a=S/s),this.set(i,a,s,n),this}let m=Math.sqrt((g-_)*(g-_)+(d-M)*(d-M)+(c-h)*(c-h));return Math.abs(m)<.001&&(m=1),this.x=(g-_)/m,this.y=(d-M)/m,this.z=(c-h)/m,this.w=Math.acos((u+p+f-1)/2),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Yt(this.x,t.x,n.x),this.y=Yt(this.y,t.y,n.y),this.z=Yt(this.z,t.z,n.z),this.w=Yt(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=Yt(this.x,t,n),this.y=Yt(this.y,t,n),this.z=Yt(this.z,t,n),this.w=Yt(this.w,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Pg.prototype.isVector4=!0;let Be=Pg;class LA extends vs{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new Be(0,0,t,n),this.scissorTest=!1,this.viewport=new Be(0,0,t,n),this.textures=[];const a={width:t,height:n,depth:i.depth},s=new An(a),r=i.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const n={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let a=0,s=this.textures.length;a<s;a++)this.textures[a].image.width=t,this.textures[a].image.height=n,this.textures[a].image.depth=i,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const a=Object.assign({},t.textures[n].image);this.textures[n].source=new bg(a)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this.multiview=t.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rn extends LA{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}}class SM extends An{constructor(t=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:a},this.magFilter=ln,this.minFilter=ln,this.wrapR=da,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class OA extends An{constructor(t=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:a},this.magFilter=ln,this.minFilter=ln,this.wrapR=da,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ef=class ef{constructor(t,n,i,a,s,r,o,l,u,h,d,c,p,_,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,a,s,r,o,l,u,h,d,c,p,_,M,g)}set(t,n,i,a,s,r,o,l,u,h,d,c,p,_,M,g){const f=this.elements;return f[0]=t,f[4]=n,f[8]=i,f[12]=a,f[1]=s,f[5]=r,f[9]=o,f[13]=l,f[2]=u,f[6]=h,f[10]=d,f[14]=c,f[3]=p,f[7]=_,f[11]=M,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ef().fromArray(this.elements)}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){const n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){const n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinant()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();const n=this.elements,i=t.elements,a=1/ur.setFromMatrixColumn(t,0).length(),s=1/ur.setFromMatrixColumn(t,1).length(),r=1/ur.setFromMatrixColumn(t,2).length();return n[0]=i[0]*a,n[1]=i[1]*a,n[2]=i[2]*a,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){const n=this.elements,i=t.x,a=t.y,s=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(a),u=Math.sin(a),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const c=r*h,p=r*d,_=o*h,M=o*d;n[0]=l*h,n[4]=-l*d,n[8]=u,n[1]=p+_*u,n[5]=c-M*u,n[9]=-o*l,n[2]=M-c*u,n[6]=_+p*u,n[10]=r*l}else if(t.order==="YXZ"){const c=l*h,p=l*d,_=u*h,M=u*d;n[0]=c+M*o,n[4]=_*o-p,n[8]=r*u,n[1]=r*d,n[5]=r*h,n[9]=-o,n[2]=p*o-_,n[6]=M+c*o,n[10]=r*l}else if(t.order==="ZXY"){const c=l*h,p=l*d,_=u*h,M=u*d;n[0]=c-M*o,n[4]=-r*d,n[8]=_+p*o,n[1]=p+_*o,n[5]=r*h,n[9]=M-c*o,n[2]=-r*u,n[6]=o,n[10]=r*l}else if(t.order==="ZYX"){const c=r*h,p=r*d,_=o*h,M=o*d;n[0]=l*h,n[4]=_*u-p,n[8]=c*u+M,n[1]=l*d,n[5]=M*u+c,n[9]=p*u-_,n[2]=-u,n[6]=o*l,n[10]=r*l}else if(t.order==="YZX"){const c=r*l,p=r*u,_=o*l,M=o*u;n[0]=l*h,n[4]=M-c*d,n[8]=_*d+p,n[1]=d,n[5]=r*h,n[9]=-o*h,n[2]=-u*h,n[6]=p*d+_,n[10]=c-M*d}else if(t.order==="XZY"){const c=r*l,p=r*u,_=o*l,M=o*u;n[0]=l*h,n[4]=-d,n[8]=u*h,n[1]=c*d+M,n[5]=r*h,n[9]=p*d-_,n[2]=_*d-p,n[6]=o*h,n[10]=M*d+c}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(PA,t,IA)}lookAt(t,n,i){const a=this.elements;return kn.subVectors(t,n),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),Ua.crossVectors(i,kn),Ua.lengthSq()===0&&(Math.abs(i.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),Ua.crossVectors(i,kn)),Ua.normalize(),gu.crossVectors(kn,Ua),a[0]=Ua.x,a[4]=gu.x,a[8]=kn.x,a[1]=Ua.y,a[5]=gu.y,a[9]=kn.y,a[2]=Ua.z,a[6]=gu.z,a[10]=kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,a=n.elements,s=this.elements,r=i[0],o=i[4],l=i[8],u=i[12],h=i[1],d=i[5],c=i[9],p=i[13],_=i[2],M=i[6],g=i[10],f=i[14],m=i[3],v=i[7],y=i[11],A=i[15],T=a[0],C=a[4],S=a[8],R=a[12],N=a[1],D=a[5],B=a[9],j=a[13],W=a[2],z=a[6],w=a[10],P=a[14],Y=a[3],J=a[7],nt=a[11],gt=a[15];return s[0]=r*T+o*N+l*W+u*Y,s[4]=r*C+o*D+l*z+u*J,s[8]=r*S+o*B+l*w+u*nt,s[12]=r*R+o*j+l*P+u*gt,s[1]=h*T+d*N+c*W+p*Y,s[5]=h*C+d*D+c*z+p*J,s[9]=h*S+d*B+c*w+p*nt,s[13]=h*R+d*j+c*P+p*gt,s[2]=_*T+M*N+g*W+f*Y,s[6]=_*C+M*D+g*z+f*J,s[10]=_*S+M*B+g*w+f*nt,s[14]=_*R+M*j+g*P+f*gt,s[3]=m*T+v*N+y*W+A*Y,s[7]=m*C+v*D+y*z+A*J,s[11]=m*S+v*B+y*w+A*nt,s[15]=m*R+v*j+y*P+A*gt,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[4],a=t[8],s=t[12],r=t[1],o=t[5],l=t[9],u=t[13],h=t[2],d=t[6],c=t[10],p=t[14],_=t[3],M=t[7],g=t[11],f=t[15],m=l*p-u*c,v=o*p-u*d,y=o*c-l*d,A=r*p-u*h,T=r*c-l*h,C=r*d-o*h;return n*(M*m-g*v+f*y)-i*(_*m-g*A+f*T)+a*(_*v-M*A+f*C)-s*(_*y-M*T+g*C)}transpose(){const t=this.elements;let n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){const a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=n,a[14]=i),this}invert(){const t=this.elements,n=t[0],i=t[1],a=t[2],s=t[3],r=t[4],o=t[5],l=t[6],u=t[7],h=t[8],d=t[9],c=t[10],p=t[11],_=t[12],M=t[13],g=t[14],f=t[15],m=n*o-i*r,v=n*l-a*r,y=n*u-s*r,A=i*l-a*o,T=i*u-s*o,C=a*u-s*l,S=h*M-d*_,R=h*g-c*_,N=h*f-p*_,D=d*g-c*M,B=d*f-p*M,j=c*f-p*g,W=m*j-v*B+y*D+A*N-T*R+C*S;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/W;return t[0]=(o*j-l*B+u*D)*z,t[1]=(a*B-i*j-s*D)*z,t[2]=(M*C-g*T+f*A)*z,t[3]=(c*T-d*C-p*A)*z,t[4]=(l*N-r*j-u*R)*z,t[5]=(n*j-a*N+s*R)*z,t[6]=(g*y-_*C-f*v)*z,t[7]=(h*C-c*y+p*v)*z,t[8]=(r*B-o*N+u*S)*z,t[9]=(i*N-n*B-s*S)*z,t[10]=(_*T-M*y+f*m)*z,t[11]=(d*y-h*T-p*m)*z,t[12]=(o*R-r*D-l*S)*z,t[13]=(n*D-i*R+a*S)*z,t[14]=(M*v-_*A-g*m)*z,t[15]=(h*A-d*v+c*m)*z,this}scale(t){const n=this.elements,i=t.x,a=t.y,s=t.z;return n[0]*=i,n[4]*=a,n[8]*=s,n[1]*=i,n[5]*=a,n[9]*=s,n[2]*=i,n[6]*=a,n[10]*=s,n[3]*=i,n[7]*=a,n[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,a))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){const n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){const i=Math.cos(n),a=Math.sin(n),s=1-i,r=t.x,o=t.y,l=t.z,u=s*r,h=s*o;return this.set(u*r+i,u*o-a*l,u*l+a*o,0,u*o+a*l,h*o+i,h*l-a*r,0,u*l-a*o,h*l+a*r,s*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,a,s,r){return this.set(1,i,s,0,t,1,r,0,n,a,1,0,0,0,0,1),this}compose(t,n,i){const a=this.elements,s=n._x,r=n._y,o=n._z,l=n._w,u=s+s,h=r+r,d=o+o,c=s*u,p=s*h,_=s*d,M=r*h,g=r*d,f=o*d,m=l*u,v=l*h,y=l*d,A=i.x,T=i.y,C=i.z;return a[0]=(1-(M+f))*A,a[1]=(p+y)*A,a[2]=(_-v)*A,a[3]=0,a[4]=(p-y)*T,a[5]=(1-(c+f))*T,a[6]=(g+m)*T,a[7]=0,a[8]=(_+v)*C,a[9]=(g-m)*C,a[10]=(1-(c+M))*C,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,n,i){const a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];const s=this.determinant();if(s===0)return i.set(1,1,1),n.identity(),this;let r=ur.set(a[0],a[1],a[2]).length();const o=ur.set(a[4],a[5],a[6]).length(),l=ur.set(a[8],a[9],a[10]).length();s<0&&(r=-r),xi.copy(this);const u=1/r,h=1/o,d=1/l;return xi.elements[0]*=u,xi.elements[1]*=u,xi.elements[2]*=u,xi.elements[4]*=h,xi.elements[5]*=h,xi.elements[6]*=h,xi.elements[8]*=d,xi.elements[9]*=d,xi.elements[10]*=d,n.setFromRotationMatrix(xi),i.x=r,i.y=o,i.z=l,this}makePerspective(t,n,i,a,s,r,o=ki,l=!1){const u=this.elements,h=2*s/(n-t),d=2*s/(i-a),c=(n+t)/(n-t),p=(i+a)/(i-a);let _,M;if(l)_=s/(r-s),M=r*s/(r-s);else if(o===ki)_=-(r+s)/(r-s),M=-2*r*s/(r-s);else if(o===Qc)_=-r/(r-s),M=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=h,u[4]=0,u[8]=c,u[12]=0,u[1]=0,u[5]=d,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=_,u[14]=M,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,n,i,a,s,r,o=ki,l=!1){const u=this.elements,h=2/(n-t),d=2/(i-a),c=-(n+t)/(n-t),p=-(i+a)/(i-a);let _,M;if(l)_=1/(r-s),M=r/(r-s);else if(o===ki)_=-2/(r-s),M=-(r+s)/(r-s);else if(o===Qc)_=-1/(r-s),M=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=h,u[4]=0,u[8]=0,u[12]=c,u[1]=0,u[5]=d,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=_,u[14]=M,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){const n=this.elements,i=t.elements;for(let a=0;a<16;a++)if(n[a]!==i[a])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}};ef.prototype.isMatrix4=!0;let Pe=ef;const ur=new O,xi=new Pe,PA=new O(0,0,0),IA=new O(1,1,1),Ua=new O,gu=new O,kn=new O,q_=new Pe,j_=new ms;class Qs{constructor(t=0,n=0,i=0,a=Qs.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,a=this._order){return this._x=t,this._y=n,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){const a=t.elements,s=a[0],r=a[4],o=a[8],l=a[1],u=a[5],h=a[9],d=a[2],c=a[6],p=a[10];switch(n){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(c,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Yt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(c,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Yt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(c,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return q_.makeRotationFromQuaternion(t),this.setFromRotationMatrix(q_,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return j_.setFromEuler(this),this.setFromQuaternion(j_,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Qs.DEFAULT_ORDER="XYZ";class Tg{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let zA=0;const W_=new O,cr=new ms,aa=new Pe,_u=new O,Io=new O,FA=new O,BA=new ms,Z_=new O(1,0,0),K_=new O(0,1,0),Q_=new O(0,0,1),J_={type:"added"},HA={type:"removed"},fr={type:"childadded",child:null},xh={type:"childremoved",child:null};class Cn extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zA++}),this.uuid=Ao(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Cn.DEFAULT_UP.clone();const t=new O,n=new Qs,i=new ms,a=new O(1,1,1);function s(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Pe},normalMatrix:{value:new Pt}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=Cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tg,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return cr.setFromAxisAngle(t,n),this.quaternion.multiply(cr),this}rotateOnWorldAxis(t,n){return cr.setFromAxisAngle(t,n),this.quaternion.premultiply(cr),this}rotateX(t){return this.rotateOnAxis(Z_,t)}rotateY(t){return this.rotateOnAxis(K_,t)}rotateZ(t){return this.rotateOnAxis(Q_,t)}translateOnAxis(t,n){return W_.copy(t).applyQuaternion(this.quaternion),this.position.add(W_.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Z_,t)}translateY(t){return this.translateOnAxis(K_,t)}translateZ(t){return this.translateOnAxis(Q_,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(aa.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?_u.copy(t):_u.set(t,n,i);const a=this.parent;this.updateWorldMatrix(!0,!1),Io.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?aa.lookAt(Io,_u,this.up):aa.lookAt(_u,Io,this.up),this.quaternion.setFromRotationMatrix(aa),a&&(aa.extractRotation(a.matrixWorld),cr.setFromRotationMatrix(aa),this.quaternion.premultiply(cr.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(J_),fr.child=t,this.dispatchEvent(fr),fr.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(HA),xh.child=t,this.dispatchEvent(xh),xh.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),aa.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),aa.multiply(t.parent.matrixWorld)),t.applyMatrix4(aa),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(J_),fr.child=t,this.dispatchEvent(fr),fr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,a=this.children.length;i<a;i++){const r=this.children[i].getObjectByProperty(t,n);if(r!==void 0)return r}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,t,FA),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Io,BA,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);const n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].traverseVisible(t)}traverseAncestors(t){const n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const n=t.x,i=t.y,a=t.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*a,s[13]+=i-s[1]*n-s[5]*i-s[9]*a,s[14]+=a-s[2]*n-s[6]*i-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].updateWorldMatrix(!1,!0)}}toJSON(t){const n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),this.static!==!1&&(a.static=this.static),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let u=0,h=l.length;u<h;u++){const d=l[u];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(t.materials,this.material[l]));a.material=o}else a.material=s(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];a.animations.push(s(t.animations,l))}}if(n){const o=r(t.geometries),l=r(t.materials),u=r(t.textures),h=r(t.images),d=r(t.shapes),c=r(t.skeletons),p=r(t.animations),_=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),c.length>0&&(i.skeletons=c),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=a,i;function r(o){const l=[];for(const u in o){const h=o[u];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){const a=t.children[i];this.add(a.clone())}return this}}Cn.DEFAULT_UP=new O(0,1,0);Cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class vu extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const GA={type:"move"};class Sh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vu,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vu,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vu,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const n=this._hand;if(n)for(const i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let a=null,s=null,r=null;const o=this._targetRay,l=this._grip,u=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(u&&t.hand){r=!0;for(const M of t.hand.values()){const g=n.getJointPose(M,i),f=this._getHandJoint(u,M);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}const h=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],c=h.position.distanceTo(d.position),p=.02,_=.005;u.inputState.pinching&&c>p+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&c<=p-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=n.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(a=n.getPose(t.targetRaySpace,i),a===null&&s!==null&&(a=s),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(GA)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){const i=new vu;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}}const yM={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},La={h:0,s:0,l:0},xu={h:0,s:0,l:0};function yh(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}class qt{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){const a=t;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=li){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.colorSpaceToWorking(this,n),this}setRGB(t,n,i,a=Jt.workingColorSpace){return this.r=t,this.g=n,this.b=i,Jt.colorSpaceToWorking(this,a),this}setHSL(t,n,i,a=Jt.workingColorSpace){if(t=Mg(t,1),n=Yt(n,0,1),i=Yt(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,r=2*i-s;this.r=yh(r,s,t+1/3),this.g=yh(r,s,t),this.b=yh(r,s,t-1/3)}return Jt.colorSpaceToWorking(this,a),this}setStyle(t,n=li){function i(s){s!==void 0&&parseFloat(s)<1&&Rt("Color: Alpha component of "+t+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=a[1],o=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:Rt("Color: Unknown color model "+t)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(s,16),n);Rt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=li){const i=yM[t.toLowerCase()];return i!==void 0?this.setHex(i,n):Rt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ga(t.r),this.g=ga(t.g),this.b=ga(t.b),this}copyLinearToSRGB(t){return this.r=Qr(t.r),this.g=Qr(t.g),this.b=Qr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=li){return Jt.workingToColorSpace(gn.copy(this),t),Math.round(Yt(gn.r*255,0,255))*65536+Math.round(Yt(gn.g*255,0,255))*256+Math.round(Yt(gn.b*255,0,255))}getHexString(t=li){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=Jt.workingColorSpace){Jt.workingToColorSpace(gn.copy(this),n);const i=gn.r,a=gn.g,s=gn.b,r=Math.max(i,a,s),o=Math.min(i,a,s);let l,u;const h=(o+r)/2;if(o===r)l=0,u=0;else{const d=r-o;switch(u=h<=.5?d/(r+o):d/(2-r-o),r){case i:l=(a-s)/d+(a<s?6:0);break;case a:l=(s-i)/d+2;break;case s:l=(i-a)/d+4;break}l/=6}return t.h=l,t.s=u,t.l=h,t}getRGB(t,n=Jt.workingColorSpace){return Jt.workingToColorSpace(gn.copy(this),n),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=li){Jt.workingToColorSpace(gn.copy(this),t);const n=gn.r,i=gn.g,a=gn.b;return t!==li?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(t,n,i){return this.getHSL(La),this.setHSL(La.h+t,La.s+n,La.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(La),t.getHSL(xu);const i=fl(La.h,xu.h,n),a=fl(La.s,xu.s,n),s=fl(La.l,xu.l,n);return this.setHSL(i,a,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const n=this.r,i=this.g,a=this.b,s=t.elements;return this.r=s[0]*n+s[3]*i+s[6]*a,this.g=s[1]*n+s[4]*i+s[7]*a,this.b=s[2]*n+s[5]*i+s[8]*a,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const gn=new qt;qt.NAMES=yM;class Ag{constructor(t,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new qt(t),this.density=n}clone(){return new Ag(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class VA extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qs,this.environmentIntensity=1,this.environmentRotation=new Qs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}const Si=new O,sa=new O,Mh=new O,ra=new O,hr=new O,dr=new O,$_=new O,Eh=new O,bh=new O,Th=new O,Ah=new Be,Rh=new Be,Ch=new Be;class bi{constructor(t=new O,n=new O,i=new O){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,a){a.subVectors(i,n),Si.subVectors(t,n),a.cross(Si);const s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(t,n,i,a,s){Si.subVectors(a,n),sa.subVectors(i,n),Mh.subVectors(t,n);const r=Si.dot(Si),o=Si.dot(sa),l=Si.dot(Mh),u=sa.dot(sa),h=sa.dot(Mh),d=r*u-o*o;if(d===0)return s.set(0,0,0),null;const c=1/d,p=(u*l-o*h)*c,_=(r*h-o*l)*c;return s.set(1-p-_,_,p)}static containsPoint(t,n,i,a){return this.getBarycoord(t,n,i,a,ra)===null?!1:ra.x>=0&&ra.y>=0&&ra.x+ra.y<=1}static getInterpolation(t,n,i,a,s,r,o,l){return this.getBarycoord(t,n,i,a,ra)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ra.x),l.addScaledVector(r,ra.y),l.addScaledVector(o,ra.z),l)}static getInterpolatedAttribute(t,n,i,a,s,r){return Ah.setScalar(0),Rh.setScalar(0),Ch.setScalar(0),Ah.fromBufferAttribute(t,n),Rh.fromBufferAttribute(t,i),Ch.fromBufferAttribute(t,a),r.setScalar(0),r.addScaledVector(Ah,s.x),r.addScaledVector(Rh,s.y),r.addScaledVector(Ch,s.z),r}static isFrontFacing(t,n,i,a){return Si.subVectors(i,n),sa.subVectors(t,n),Si.cross(sa).dot(a)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,a){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,n,i,a){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Si.subVectors(this.c,this.b),sa.subVectors(this.a,this.b),Si.cross(sa).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return bi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return bi.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,a,s){return bi.getInterpolation(t,this.a,this.b,this.c,n,i,a,s)}containsPoint(t){return bi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return bi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){const i=this.a,a=this.b,s=this.c;let r,o;hr.subVectors(a,i),dr.subVectors(s,i),Eh.subVectors(t,i);const l=hr.dot(Eh),u=dr.dot(Eh);if(l<=0&&u<=0)return n.copy(i);bh.subVectors(t,a);const h=hr.dot(bh),d=dr.dot(bh);if(h>=0&&d<=h)return n.copy(a);const c=l*d-h*u;if(c<=0&&l>=0&&h<=0)return r=l/(l-h),n.copy(i).addScaledVector(hr,r);Th.subVectors(t,s);const p=hr.dot(Th),_=dr.dot(Th);if(_>=0&&p<=_)return n.copy(s);const M=p*u-l*_;if(M<=0&&u>=0&&_<=0)return o=u/(u-_),n.copy(i).addScaledVector(dr,o);const g=h*_-p*d;if(g<=0&&d-h>=0&&p-_>=0)return $_.subVectors(s,a),o=(d-h)/(d-h+(p-_)),n.copy(a).addScaledVector($_,o);const f=1/(g+M+c);return r=M*f,o=c*f,n.copy(i).addScaledVector(hr,r).addScaledVector(dr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class kl{constructor(t=new O(1/0,1/0,1/0),n=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(yi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(yi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){const i=yi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,yi):yi.fromBufferAttribute(s,r),yi.applyMatrix4(t.matrixWorld),this.expandByPoint(yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Su.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Su.copy(i.boundingBox)),Su.applyMatrix4(t.matrixWorld),this.union(Su)}const a=t.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yi),yi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zo),yu.subVectors(this.max,zo),pr.subVectors(t.a,zo),mr.subVectors(t.b,zo),gr.subVectors(t.c,zo),Oa.subVectors(mr,pr),Pa.subVectors(gr,mr),Ms.subVectors(pr,gr);let n=[0,-Oa.z,Oa.y,0,-Pa.z,Pa.y,0,-Ms.z,Ms.y,Oa.z,0,-Oa.x,Pa.z,0,-Pa.x,Ms.z,0,-Ms.x,-Oa.y,Oa.x,0,-Pa.y,Pa.x,0,-Ms.y,Ms.x,0];return!wh(n,pr,mr,gr,yu)||(n=[1,0,0,0,1,0,0,0,1],!wh(n,pr,mr,gr,yu))?!1:(Mu.crossVectors(Oa,Pa),n=[Mu.x,Mu.y,Mu.z],wh(n,pr,mr,gr,yu))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oa),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const oa=[new O,new O,new O,new O,new O,new O,new O,new O],yi=new O,Su=new kl,pr=new O,mr=new O,gr=new O,Oa=new O,Pa=new O,Ms=new O,zo=new O,yu=new O,Mu=new O,Es=new O;function wh(e,t,n,i,a){for(let s=0,r=e.length-3;s<=r;s+=3){Es.fromArray(e,s);const o=a.x*Math.abs(Es.x)+a.y*Math.abs(Es.y)+a.z*Math.abs(Es.z),l=t.dot(Es),u=n.dot(Es),h=i.dot(Es);if(Math.max(-Math.max(l,u,h),Math.min(l,u,h))>o)return!1}return!0}const Ge=new O,Eu=new At;let XA=0;class Zi extends vs{constructor(t,n,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:XA++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=F_,this.updateRanges=[],this.gpuType=Xi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[t+a]=n.array[i+a];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Eu.fromBufferAttribute(this,n),Eu.applyMatrix3(t),this.setXY(n,Eu.x,Eu.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Ge.fromBufferAttribute(this,n),Ge.applyMatrix3(t),this.setXYZ(n,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Ge.fromBufferAttribute(this,n),Ge.applyMatrix4(t),this.setXYZ(n,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Ge.fromBufferAttribute(this,n),Ge.applyNormalMatrix(t),this.setXYZ(n,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Ge.fromBufferAttribute(this,n),Ge.transformDirection(t),this.setXYZ(n,Ge.x,Ge.y,Ge.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=Tr(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=Mn(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=Tr(n,this.array)),n}setX(t,n){return this.normalized&&(n=Mn(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=Tr(n,this.array)),n}setY(t,n){return this.normalized&&(n=Mn(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=Tr(n,this.array)),n}setZ(t,n){return this.normalized&&(n=Mn(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=Tr(n,this.array)),n}setW(t,n){return this.normalized&&(n=Mn(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=Mn(n,this.array),i=Mn(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,a){return t*=this.itemSize,this.normalized&&(n=Mn(n,this.array),i=Mn(i,this.array),a=Mn(a,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=a,this}setXYZW(t,n,i,a,s){return t*=this.itemSize,this.normalized&&(n=Mn(n,this.array),i=Mn(i,this.array),a=Mn(a,this.array),s=Mn(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=a,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==F_&&(t.usage=this.usage),t}dispose(){this.dispatchEvent({type:"dispose"})}}class MM extends Zi{constructor(t,n,i){super(new Uint16Array(t),n,i)}}class EM extends Zi{constructor(t,n,i){super(new Uint32Array(t),n,i)}}class Bn extends Zi{constructor(t,n,i){super(new Float32Array(t),n,i)}}const kA=new kl,Fo=new O,Dh=new O;class Yl{constructor(t=new O,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){const i=this.center;n!==void 0?i.copy(n):kA.setFromPoints(t).getCenter(i);let a=0;for(let s=0,r=t.length;s<r;s++)a=Math.max(a,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(a),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){const i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fo.subVectors(t,this.center);const n=Fo.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),a=(i-this.radius)*.5;this.center.addScaledVector(Fo,a/i),this.radius+=a}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Dh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fo.copy(t.center).add(Dh)),this.expandByPoint(Fo.copy(t.center).sub(Dh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let YA=0;const ri=new Pe,Nh=new Cn,_r=new O,Yn=new kl,Bo=new kl,$e=new O;class ii extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:YA++}),this.uuid=Ao(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uA(t)?EM:MM)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Pt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ri.makeRotationFromQuaternion(t),this.applyMatrix4(ri),this}rotateX(t){return ri.makeRotationX(t),this.applyMatrix4(ri),this}rotateY(t){return ri.makeRotationY(t),this.applyMatrix4(ri),this}rotateZ(t){return ri.makeRotationZ(t),this.applyMatrix4(ri),this}translate(t,n,i){return ri.makeTranslation(t,n,i),this.applyMatrix4(ri),this}scale(t,n,i){return ri.makeScale(t,n,i),this.applyMatrix4(ri),this}lookAt(t){return Nh.lookAt(t),Nh.updateMatrix(),this.applyMatrix4(Nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_r).negate(),this.translate(_r.x,_r.y,_r.z),this}setFromPoints(t){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let a=0,s=t.length;a<s;a++){const r=t[a];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Bn(i,3))}else{const i=Math.min(t.length,n.count);for(let a=0;a<i;a++){const s=t[a];n.setXYZ(a,s.x,s.y,s.z||0)}t.length>n.count&&Rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kl);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,a=n.length;i<a;i++){const s=n[i];Yn.setFromBufferAttribute(s),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yl);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){const i=this.boundingSphere.center;if(Yn.setFromBufferAttribute(t),n)for(let s=0,r=n.length;s<r;s++){const o=n[s];Bo.setFromBufferAttribute(o),this.morphTargetsRelative?($e.addVectors(Yn.min,Bo.min),Yn.expandByPoint($e),$e.addVectors(Yn.max,Bo.max),Yn.expandByPoint($e)):(Yn.expandByPoint(Bo.min),Yn.expandByPoint(Bo.max))}Yn.getCenter(i);let a=0;for(let s=0,r=t.count;s<r;s++)$e.fromBufferAttribute(t,s),a=Math.max(a,i.distanceToSquared($e));if(n)for(let s=0,r=n.length;s<r;s++){const o=n[s],l=this.morphTargetsRelative;for(let u=0,h=o.count;u<h;u++)$e.fromBufferAttribute(o,u),l&&(_r.fromBufferAttribute(t,u),$e.add(_r)),a=Math.max(a,i.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,a=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zi(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let S=0;S<i.count;S++)o[S]=new O,l[S]=new O;const u=new O,h=new O,d=new O,c=new At,p=new At,_=new At,M=new O,g=new O;function f(S,R,N){u.fromBufferAttribute(i,S),h.fromBufferAttribute(i,R),d.fromBufferAttribute(i,N),c.fromBufferAttribute(s,S),p.fromBufferAttribute(s,R),_.fromBufferAttribute(s,N),h.sub(u),d.sub(u),p.sub(c),_.sub(c);const D=1/(p.x*_.y-_.x*p.y);isFinite(D)&&(M.copy(h).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(D),g.copy(d).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(D),o[S].add(M),o[R].add(M),o[N].add(M),l[S].add(g),l[R].add(g),l[N].add(g))}let m=this.groups;m.length===0&&(m=[{start:0,count:t.count}]);for(let S=0,R=m.length;S<R;++S){const N=m[S],D=N.start,B=N.count;for(let j=D,W=D+B;j<W;j+=3)f(t.getX(j+0),t.getX(j+1),t.getX(j+2))}const v=new O,y=new O,A=new O,T=new O;function C(S){A.fromBufferAttribute(a,S),T.copy(A);const R=o[S];v.copy(R),v.sub(A.multiplyScalar(A.dot(R))).normalize(),y.crossVectors(T,R);const D=y.dot(l[S])<0?-1:1;r.setXYZW(S,v.x,v.y,v.z,D)}for(let S=0,R=m.length;S<R;++S){const N=m[S],D=N.start,B=N.count;for(let j=D,W=D+B;j<W;j+=3)C(t.getX(j+0)),C(t.getX(j+1)),C(t.getX(j+2))}}computeVertexNormals(){const t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Zi(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let c=0,p=i.count;c<p;c++)i.setXYZ(c,0,0,0);const a=new O,s=new O,r=new O,o=new O,l=new O,u=new O,h=new O,d=new O;if(t)for(let c=0,p=t.count;c<p;c+=3){const _=t.getX(c+0),M=t.getX(c+1),g=t.getX(c+2);a.fromBufferAttribute(n,_),s.fromBufferAttribute(n,M),r.fromBufferAttribute(n,g),h.subVectors(r,s),d.subVectors(a,s),h.cross(d),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,M),u.fromBufferAttribute(i,g),o.add(h),l.add(h),u.add(h),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(g,u.x,u.y,u.z)}else for(let c=0,p=n.count;c<p;c+=3)a.fromBufferAttribute(n,c+0),s.fromBufferAttribute(n,c+1),r.fromBufferAttribute(n,c+2),h.subVectors(r,s),d.subVectors(a,s),h.cross(d),i.setXYZ(c+0,h.x,h.y,h.z),i.setXYZ(c+1,h.x,h.y,h.z),i.setXYZ(c+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)$e.fromBufferAttribute(t,n),$e.normalize(),t.setXYZ(n,$e.x,$e.y,$e.z)}toNonIndexed(){function t(o,l){const u=o.array,h=o.itemSize,d=o.normalized,c=new u.constructor(l.length*h);let p=0,_=0;for(let M=0,g=l.length;M<g;M++){o.isInterleavedBufferAttribute?p=l[M]*o.data.stride+o.offset:p=l[M]*h;for(let f=0;f<h;f++)c[_++]=u[p++]}return new Zi(c,h,d)}if(this.index===null)return Rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new ii,i=this.index.array,a=this.attributes;for(const o in a){const l=a[o],u=t(l,i);n.setAttribute(o,u)}const s=this.morphAttributes;for(const o in s){const l=[],u=s[o];for(let h=0,d=u.length;h<d;h++){const c=u[h],p=t(c,i);l.push(p)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const u=r[o];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};const n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const u=i[l];t.data.attributes[l]=u.toJSON(t.data)}const a={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],h=[];for(let d=0,c=u.length;d<c;d++){const p=u[d];h.push(p.toJSON(t.data))}h.length>0&&(a[l]=h,s=!0)}s&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const a=t.attributes;for(const u in a){const h=a[u];this.setAttribute(u,h.clone(n))}const s=t.morphAttributes;for(const u in s){const h=[],d=s[u];for(let c=0,p=d.length;c<p;c++)h.push(d[c].clone(n));this.morphAttributes[u]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let u=0,h=r.length;u<h;u++){const d=r[u];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let qA=0;class Ro extends vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qA++}),this.uuid=Ao(),this.name="",this.type="Material",this.blending=Kr,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rp,this.blendDst=op,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=z_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=or,this.stencilZFail=or,this.stencilZPass=or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const n in t){const i=t[n];if(i===void 0){Rt(`Material: parameter '${n}' has value of undefined.`);continue}const a=this[n];if(a===void 0){Rt(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[n]=i}}toJSON(t){const n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Kr&&(i.blending=this.blending),this.side!==ps&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==rp&&(i.blendSrc=this.blendSrc),this.blendDst!==op&&(i.blendDst=this.blendDst),this.blendEquation!==ws&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==fo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==z_&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==or&&(i.stencilFail=this.stencilFail),this.stencilZFail!==or&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==or&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(s){const r=[];for(const o in s){const l=s[o];delete l.metadata,r.push(l)}return r}if(n){const s=a(t.textures),r=a(t.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const n=t.clippingPlanes;let i=null;if(n!==null){const a=n.length;i=new Array(a);for(let s=0;s!==a;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const la=new O,Uh=new O,bu=new O,Ia=new O,Lh=new O,Tu=new O,Oh=new O;class ql{constructor(t=new O,n=new O(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,la)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const n=la.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(la.copy(this.origin).addScaledVector(this.direction,n),la.distanceToSquared(t))}distanceSqToSegment(t,n,i,a){Uh.copy(t).add(n).multiplyScalar(.5),bu.copy(n).sub(t).normalize(),Ia.copy(this.origin).sub(Uh);const s=t.distanceTo(n)*.5,r=-this.direction.dot(bu),o=Ia.dot(this.direction),l=-Ia.dot(bu),u=Ia.lengthSq(),h=Math.abs(1-r*r);let d,c,p,_;if(h>0)if(d=r*l-o,c=r*o-l,_=s*h,d>=0)if(c>=-_)if(c<=_){const M=1/h;d*=M,c*=M,p=d*(d+r*c+2*o)+c*(r*d+c+2*l)+u}else c=s,d=Math.max(0,-(r*c+o)),p=-d*d+c*(c+2*l)+u;else c=-s,d=Math.max(0,-(r*c+o)),p=-d*d+c*(c+2*l)+u;else c<=-_?(d=Math.max(0,-(-r*s+o)),c=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+c*(c+2*l)+u):c<=_?(d=0,c=Math.min(Math.max(-s,-l),s),p=c*(c+2*l)+u):(d=Math.max(0,-(r*s+o)),c=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+c*(c+2*l)+u);else c=r>0?-s:s,d=Math.max(0,-(r*c+o)),p=-d*d+c*(c+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,d),a&&a.copy(Uh).addScaledVector(bu,c),p}intersectSphere(t,n){la.subVectors(t.center,this.origin);const i=la.dot(this.direction),a=la.dot(la)-i*i,s=t.radius*t.radius;if(a>s)return null;const r=Math.sqrt(s-a),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){const i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){const n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,a,s,r,o,l;const u=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,c=this.origin;return u>=0?(i=(t.min.x-c.x)*u,a=(t.max.x-c.x)*u):(i=(t.max.x-c.x)*u,a=(t.min.x-c.x)*u),h>=0?(s=(t.min.y-c.y)*h,r=(t.max.y-c.y)*h):(s=(t.max.y-c.y)*h,r=(t.min.y-c.y)*h),i>r||s>a||((s>i||isNaN(i))&&(i=s),(r<a||isNaN(a))&&(a=r),d>=0?(o=(t.min.z-c.z)*d,l=(t.max.z-c.z)*d):(o=(t.max.z-c.z)*d,l=(t.min.z-c.z)*d),i>l||o>a)||((o>i||i!==i)&&(i=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(i>=0?i:a,n)}intersectsBox(t){return this.intersectBox(t,la)!==null}intersectTriangle(t,n,i,a,s){Lh.subVectors(n,t),Tu.subVectors(i,t),Oh.crossVectors(Lh,Tu);let r=this.direction.dot(Oh),o;if(r>0){if(a)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Ia.subVectors(this.origin,t);const l=o*this.direction.dot(Tu.crossVectors(Ia,Tu));if(l<0)return null;const u=o*this.direction.dot(Lh.cross(Ia));if(u<0||l+u>r)return null;const h=-o*Ia.dot(Oh);return h<0?null:this.at(h/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Rg extends Ro{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qs,this.combine=cM,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const tv=new Pe,bs=new ql,Au=new Yl,ev=new O,Ru=new O,Cu=new O,wu=new O,Ph=new O,Du=new O,nv=new O,Nu=new O;class Ji extends Cn{constructor(t=new ii,n=new Rg){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const a=n[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,n){const i=this.geometry,a=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(a,t);const o=this.morphTargetInfluences;if(s&&o){Du.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const h=o[l],d=s[l];h!==0&&(Ph.fromBufferAttribute(d,t),r?Du.addScaledVector(Ph,h):Du.addScaledVector(Ph.sub(n),h))}n.add(Du)}return n}raycast(t,n){const i=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Au.copy(i.boundingSphere),Au.applyMatrix4(s),bs.copy(t.ray).recast(t.near),!(Au.containsPoint(bs.origin)===!1&&(bs.intersectSphere(Au,ev)===null||bs.origin.distanceToSquared(ev)>(t.far-t.near)**2))&&(tv.copy(s).invert(),bs.copy(t.ray).applyMatrix4(tv),!(i.boundingBox!==null&&bs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,bs)))}_computeIntersections(t,n,i){let a;const s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,c=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(r))for(let _=0,M=c.length;_<M;_++){const g=c[_],f=r[g.materialIndex],m=Math.max(g.start,p.start),v=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let y=m,A=v;y<A;y+=3){const T=o.getX(y),C=o.getX(y+1),S=o.getX(y+2);a=Uu(this,f,t,i,u,h,d,T,C,S),a&&(a.faceIndex=Math.floor(y/3),a.face.materialIndex=g.materialIndex,n.push(a))}}else{const _=Math.max(0,p.start),M=Math.min(o.count,p.start+p.count);for(let g=_,f=M;g<f;g+=3){const m=o.getX(g),v=o.getX(g+1),y=o.getX(g+2);a=Uu(this,r,t,i,u,h,d,m,v,y),a&&(a.faceIndex=Math.floor(g/3),n.push(a))}}else if(l!==void 0)if(Array.isArray(r))for(let _=0,M=c.length;_<M;_++){const g=c[_],f=r[g.materialIndex],m=Math.max(g.start,p.start),v=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let y=m,A=v;y<A;y+=3){const T=y,C=y+1,S=y+2;a=Uu(this,f,t,i,u,h,d,T,C,S),a&&(a.faceIndex=Math.floor(y/3),a.face.materialIndex=g.materialIndex,n.push(a))}}else{const _=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let g=_,f=M;g<f;g+=3){const m=g,v=g+1,y=g+2;a=Uu(this,r,t,i,u,h,d,m,v,y),a&&(a.faceIndex=Math.floor(g/3),n.push(a))}}}}function jA(e,t,n,i,a,s,r,o){let l;if(t.side===zn?l=i.intersectTriangle(r,s,a,!0,o):l=i.intersectTriangle(a,s,r,t.side===ps,o),l===null)return null;Nu.copy(o),Nu.applyMatrix4(e.matrixWorld);const u=n.ray.origin.distanceTo(Nu);return u<n.near||u>n.far?null:{distance:u,point:Nu.clone(),object:e}}function Uu(e,t,n,i,a,s,r,o,l,u){e.getVertexPosition(o,Ru),e.getVertexPosition(l,Cu),e.getVertexPosition(u,wu);const h=jA(e,t,n,i,Ru,Cu,wu,nv);if(h){const d=new O;bi.getBarycoord(nv,Ru,Cu,wu,d),a&&(h.uv=bi.getInterpolatedAttribute(a,o,l,u,d,new At)),s&&(h.uv1=bi.getInterpolatedAttribute(s,o,l,u,d,new At)),r&&(h.normal=bi.getInterpolatedAttribute(r,o,l,u,d,new O),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const c={a:o,b:l,c:u,normal:new O,materialIndex:0};bi.getNormal(Ru,Cu,wu,c.normal),h.face=c,h.barycoord=d}return h}class WA extends An{constructor(t=null,n=1,i=1,a,s,r,o,l,u=ln,h=ln,d,c){super(null,r,o,l,u,h,a,s,d,c),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ih=new O,ZA=new O,KA=new Pt;class ca{constructor(t=new O(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,a){return this.normal.set(t,n,i),this.constant=a,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){const a=Ih.subVectors(i,n).cross(ZA.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(a,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,i=!0){const a=t.delta(Ih),s=this.normal.dot(a);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(r<0||r>1)?null:n.copy(t.start).addScaledVector(a,r)}intersectsLine(t){const n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){const i=n||KA.getNormalMatrix(t),a=this.coplanarPoint(Ih).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ts=new Yl,QA=new At(.5,.5),Lu=new O;class bM{constructor(t=new ca,n=new ca,i=new ca,a=new ca,s=new ca,r=new ca){this.planes=[t,n,i,a,s,r]}set(t,n,i,a,s,r){const o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(a),o[4].copy(s),o[5].copy(r),this}copy(t){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=ki,i=!1){const a=this.planes,s=t.elements,r=s[0],o=s[1],l=s[2],u=s[3],h=s[4],d=s[5],c=s[6],p=s[7],_=s[8],M=s[9],g=s[10],f=s[11],m=s[12],v=s[13],y=s[14],A=s[15];if(a[0].setComponents(u-r,p-h,f-_,A-m).normalize(),a[1].setComponents(u+r,p+h,f+_,A+m).normalize(),a[2].setComponents(u+o,p+d,f+M,A+v).normalize(),a[3].setComponents(u-o,p-d,f-M,A-v).normalize(),i)a[4].setComponents(l,c,g,y).normalize(),a[5].setComponents(u-l,p-c,f-g,A-y).normalize();else if(a[4].setComponents(u-l,p-c,f-g,A-y).normalize(),n===ki)a[5].setComponents(u+l,p+c,f+g,A+y).normalize();else if(n===Qc)a[5].setComponents(l,c,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Ts.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(t){Ts.center.set(0,0,0);const n=QA.distanceTo(t.center);return Ts.radius=.7071067811865476+n,Ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(t){const n=this.planes,i=t.center,a=-t.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<a)return!1;return!0}intersectsBox(t){const n=this.planes;for(let i=0;i<6;i++){const a=n[i];if(Lu.x=a.normal.x>0?t.max.x:t.min.x,Lu.y=a.normal.y>0?t.max.y:t.min.y,Lu.z=a.normal.z>0?t.max.z:t.min.z,a.distanceToPoint(Lu)<0)return!1}return!0}containsPoint(t){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class JA extends Ro{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const $c=new O,tf=new O,iv=new Pe,Ho=new ql,Ou=new Yl,zh=new O,av=new O;class $A extends Cn{constructor(t=new ii,n=new JA){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const n=t.attributes.position,i=[0];for(let a=1,s=n.count;a<s;a++)$c.fromBufferAttribute(n,a-1),tf.fromBufferAttribute(n,a),i[a]=i[a-1],i[a]+=$c.distanceTo(tf);t.setAttribute("lineDistance",new Bn(i,1))}else Rt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,n){const i=this.geometry,a=this.matrixWorld,s=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ou.copy(i.boundingSphere),Ou.applyMatrix4(a),Ou.radius+=s,t.ray.intersectsSphere(Ou)===!1)return;iv.copy(a).invert(),Ho.copy(t.ray).applyMatrix4(iv);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=this.isLineSegments?2:1,h=i.index,c=i.attributes.position;if(h!==null){const p=Math.max(0,r.start),_=Math.min(h.count,r.start+r.count);for(let M=p,g=_-1;M<g;M+=u){const f=h.getX(M),m=h.getX(M+1),v=Pu(this,t,Ho,l,f,m,M);v&&n.push(v)}if(this.isLineLoop){const M=h.getX(_-1),g=h.getX(p),f=Pu(this,t,Ho,l,M,g,_-1);f&&n.push(f)}}else{const p=Math.max(0,r.start),_=Math.min(c.count,r.start+r.count);for(let M=p,g=_-1;M<g;M+=u){const f=Pu(this,t,Ho,l,M,M+1,M);f&&n.push(f)}if(this.isLineLoop){const M=Pu(this,t,Ho,l,_-1,p,_-1);M&&n.push(M)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const a=n[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Pu(e,t,n,i,a,s,r){const o=e.geometry.attributes.position;if($c.fromBufferAttribute(o,a),tf.fromBufferAttribute(o,s),n.distanceSqToSegment($c,tf,zh,av)>i)return;zh.applyMatrix4(e.matrixWorld);const u=t.ray.origin.distanceTo(zh);if(!(u<t.near||u>t.far))return{distance:u,point:av.clone().applyMatrix4(e.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:e}}const sv=new O,rv=new O;class tR extends $A{constructor(t,n){super(t,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const n=t.attributes.position,i=[];for(let a=0,s=n.count;a<s;a+=2)sv.fromBufferAttribute(n,a),rv.fromBufferAttribute(n,a+1),i[a]=a===0?0:i[a-1],i[a+1]=i[a]+sv.distanceTo(rv);t.setAttribute("lineDistance",new Bn(i,1))}else Rt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class eR extends Ro{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ov=new Pe,Wp=new ql,Iu=new Yl,zu=new O;class nR extends Cn{constructor(t=new ii,n=new eR){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){const i=this.geometry,a=this.matrixWorld,s=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Iu.copy(i.boundingSphere),Iu.applyMatrix4(a),Iu.radius+=s,t.ray.intersectsSphere(Iu)===!1)return;ov.copy(a).invert(),Wp.copy(t.ray).applyMatrix4(ov);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,u=i.index,d=i.attributes.position;if(u!==null){const c=Math.max(0,r.start),p=Math.min(u.count,r.start+r.count);for(let _=c,M=p;_<M;_++){const g=u.getX(_);zu.fromBufferAttribute(d,g),lv(zu,g,l,a,t,n,this)}}else{const c=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let _=c,M=p;_<M;_++)zu.fromBufferAttribute(d,_),lv(zu,_,l,a,t,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const a=n[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function lv(e,t,n,i,a,s,r){const o=Wp.distanceSqToPoint(e);if(o<n){const l=new O;Wp.closestPointToPoint(e,l),l.applyMatrix4(i);const u=a.ray.origin.distanceTo(l);if(u<a.near||u>a.far)return;s.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class TM extends An{constructor(t=[],n=Zs,i,a,s,r,o,l,u,h){super(t,n,i,a,s,r,o,l,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class po extends An{constructor(t,n,i=Qi,a,s,r,o=ln,l=ln,u,h=Ea,d=1){if(h!==Ea&&h!==Os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const c={width:t,height:n,depth:d};super(c,a,s,r,o,l,h,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new bg(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class iR extends po{constructor(t,n=Qi,i=Zs,a,s,r=ln,o=ln,l,u=Ea){const h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,n,i,a,s,r,o,l,u),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class AM extends An{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class jl extends ii{constructor(t=1,n=1,i=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:a,heightSegments:s,depthSegments:r};const o=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);const l=[],u=[],h=[],d=[];let c=0,p=0;_("z","y","x",-1,-1,i,n,t,r,s,0),_("z","y","x",1,-1,i,n,-t,r,s,1),_("x","z","y",1,1,t,i,n,a,r,2),_("x","z","y",1,-1,t,i,-n,a,r,3),_("x","y","z",1,-1,t,n,i,a,s,4),_("x","y","z",-1,-1,t,n,-i,a,s,5),this.setIndex(l),this.setAttribute("position",new Bn(u,3)),this.setAttribute("normal",new Bn(h,3)),this.setAttribute("uv",new Bn(d,2));function _(M,g,f,m,v,y,A,T,C,S,R){const N=y/C,D=A/S,B=y/2,j=A/2,W=T/2,z=C+1,w=S+1;let P=0,Y=0;const J=new O;for(let nt=0;nt<w;nt++){const gt=nt*D-j;for(let yt=0;yt<z;yt++){const Ht=yt*N-B;J[M]=Ht*m,J[g]=gt*v,J[f]=W,u.push(J.x,J.y,J.z),J[M]=0,J[g]=0,J[f]=T>0?1:-1,h.push(J.x,J.y,J.z),d.push(yt/C),d.push(1-nt/S),P+=1}}for(let nt=0;nt<S;nt++)for(let gt=0;gt<C;gt++){const yt=c+gt+z*nt,Ht=c+gt+z*(nt+1),Vt=c+(gt+1)+z*(nt+1),Nt=c+(gt+1)+z*nt;l.push(yt,Ht,Nt),l.push(Ht,Vt,Nt),Y+=6}o.addGroup(p,Y,R),p+=Y,c+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jl(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Af extends ii{constructor(t=1,n=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:a};const s=t/2,r=n/2,o=Math.floor(i),l=Math.floor(a),u=o+1,h=l+1,d=t/o,c=n/l,p=[],_=[],M=[],g=[];for(let f=0;f<h;f++){const m=f*c-r;for(let v=0;v<u;v++){const y=v*d-s;_.push(y,-m,0),M.push(0,0,1),g.push(v/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let m=0;m<o;m++){const v=m+u*f,y=m+u*(f+1),A=m+1+u*(f+1),T=m+1+u*f;p.push(v,y,T),p.push(y,A,T)}this.setIndex(p),this.setAttribute("position",new Bn(_,3)),this.setAttribute("normal",new Bn(M,3)),this.setAttribute("uv",new Bn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Af(t.width,t.height,t.widthSegments,t.heightSegments)}}function mo(e){const t={};for(const n in e){t[n]={};for(const i in e[n]){const a=e[n][i];if(uv(a))a.isRenderTargetTexture?(Rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=a.clone();else if(Array.isArray(a))if(uv(a[0])){const s=[];for(let r=0,o=a.length;r<o;r++)s[r]=a[r].clone();t[n][i]=s}else t[n][i]=a.slice();else t[n][i]=a}}return t}function En(e){const t={};for(let n=0;n<e.length;n++){const i=mo(e[n]);for(const a in i)t[a]=i[a]}return t}function uv(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function aR(e){const t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function RM(e){const t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}const go={clone:mo,merge:En};var sR=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rR=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class un extends Ro{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sR,this.fragmentShader=rR,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=mo(t.uniforms),this.uniformsGroups=aR(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(const a in this.uniforms){const r=this.uniforms[a].value;r&&r.isTexture?n.uniforms[a]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?n.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[a]={type:"m4",value:r.toArray()}:n.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class CM extends un{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class oR extends Ro{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=eA,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class lR extends Ro{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Fu=new O,Bu=new ms,Oi=new O;class wM extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fu,Bu,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fu,Bu,Oi.set(1,1,1)).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorld.decompose(Fu,Bu,Oi),Oi.x===1&&Oi.y===1&&Oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fu,Bu,Oi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const za=new O,cv=new At,fv=new At;class fi extends wM{constructor(t=50,n=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const n=.5*this.getFilmHeight()/t;this.fov=Nl*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(cl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Nl*2*Math.atan(Math.tan(cl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){za.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(za.x,za.y).multiplyScalar(-t/za.z),za.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(za.x,za.y).multiplyScalar(-t/za.z)}getViewSize(t,n){return this.getViewBounds(t,cv,fv),n.subVectors(fv,cv)}setViewOffset(t,n,i,a,s,r){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let n=t*Math.tan(cl*.5*this.fov)/this.zoom,i=2*n,a=this.aspect*i,s=-.5*a;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,u=r.fullHeight;s+=r.offsetX*a/l,n-=r.offsetY*i/u,a*=r.width/l,i*=r.height/u}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class Cg extends wM{constructor(t=-1,n=1,i=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let s=i-t,r=i+t,o=a+n,l=a-n;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,r=s+u*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const vr=-90,xr=1;class uR extends Cn{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new fi(vr,xr,t,n);a.layers=this.layers,this.add(a);const s=new fi(vr,xr,t,n);s.layers=this.layers,this.add(s);const r=new fi(vr,xr,t,n);r.layers=this.layers,this.add(r);const o=new fi(vr,xr,t,n);o.layers=this.layers,this.add(o);const l=new fi(vr,xr,t,n);l.layers=this.layers,this.add(l);const u=new fi(vr,xr,t,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const t=this.coordinateSystem,n=this.children.concat(),[i,a,s,r,o,l]=n;for(const u of n)this.remove(u);if(t===ki)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qc)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const u of n)this.add(u),u.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,l,u,h]=this.children,d=t.getRenderTarget(),c=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const M=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,a),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,s),t.setRenderTarget(i,1,a),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,r),t.setRenderTarget(i,2,a),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,o),t.setRenderTarget(i,3,a),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),t.setRenderTarget(i,4,a),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,u),i.texture.generateMipmaps=M,t.setRenderTarget(i,5,a),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,h),t.setRenderTarget(d,c,p),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class cR extends fi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class fR{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=hR.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function hR(){this._document.hidden===!1&&this.reset()}const hv=new Pe;class dR{constructor(t,n,i=0,a=1/0){this.ray=new ql(t,n),this.near=i,this.far=a,this.camera=null,this.layers=new Tg,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):te("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(t){return hv.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hv),this}intersectObject(t,n=!0,i=[]){return Zp(t,this,i,n),i.sort(dv),i}intersectObjects(t,n=!0,i=[]){for(let a=0,s=t.length;a<s;a++)Zp(t[a],this,i,n);return i.sort(dv),i}}function dv(e,t){return e.distance-t.distance}function Zp(e,t,n,i){let a=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(a=!1),a===!0&&i===!0){const s=e.children;for(let r=0,o=s.length;r<o;r++)Zp(s[r],t,n,!0)}}class pv{constructor(t=1,n=0,i=0){this.radius=t,this.phi=n,this.theta=i}set(t,n,i){return this.radius=t,this.phi=n,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Yt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,n,i){return this.radius=Math.sqrt(t*t+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Yt(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const Ig=class Ig{constructor(t,n,i,a){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,i,a)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let i=0;i<4;i++)this.elements[i]=t[i+n];return this}set(t,n,i,a){const s=this.elements;return s[0]=t,s[2]=n,s[1]=i,s[3]=a,this}};Ig.prototype.isMatrix2=!0;let mv=Ig;class pR extends vs{constructor(t,n=null){super(),this.object=t,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){Rt("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function gv(e,t,n,i){const a=mR(i);switch(n){case gM:return e*t;case vM:return e*t/a.components*a.byteLength;case _g:return e*t/a.components*a.byteLength;case Ks:return e*t*2/a.components*a.byteLength;case vg:return e*t*2/a.components*a.byteLength;case _M:return e*t*3/a.components*a.byteLength;case Ai:return e*t*4/a.components*a.byteLength;case xg:return e*t*4/a.components*a.byteLength;case fc:case hc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case dc:case pc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case vp:case Sp:return Math.max(e,16)*Math.max(t,8)/4;case _p:case xp:return Math.max(e,8)*Math.max(t,8)/2;case yp:case Mp:case bp:case Tp:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ep:case jc:case Ap:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Rp:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Cp:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case wp:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Dp:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Np:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Up:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Lp:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Op:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Pp:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ip:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case zp:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Fp:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Bp:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Hp:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Gp:case Vp:case Xp:return Math.ceil(e/4)*Math.ceil(t/4)*16;case kp:case Yp:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Wc:case qp:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function mR(e){switch(e){case mi:case hM:return{byteLength:1,components:1};case wl:case dM:case Fn:return{byteLength:2,components:1};case mg:case gg:return{byteLength:2,components:4};case Qi:case pg:case Xi:return{byteLength:4,components:1};case pM:case mM:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rg}}));typeof window<"u"&&(window.__THREE__?Rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rg);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function DM(){let e=null,t=!1,n=null,i=null;function a(s,r){n(s,r),i=e.requestAnimationFrame(a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(i=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){n=s},setContext:function(s){e=s}}}function gR(e){const t=new WeakMap;function n(o,l){const u=o.array,h=o.usage,d=u.byteLength,c=e.createBuffer();e.bindBuffer(l,c),e.bufferData(l,u,h),o.onUploadCallback();let p;if(u instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=e.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=e.SHORT;else if(u instanceof Uint32Array)p=e.UNSIGNED_INT;else if(u instanceof Int32Array)p=e.INT;else if(u instanceof Int8Array)p=e.BYTE;else if(u instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:c,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,u){const h=l.array,d=l.updateRanges;if(e.bindBuffer(u,o),d.length===0)e.bufferSubData(u,0,h);else{d.sort((p,_)=>p.start-_.start);let c=0;for(let p=1;p<d.length;p++){const _=d[c],M=d[p];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++c,d[c]=M)}d.length=c+1;for(let p=0,_=d.length;p<_;p++){const M=d[p];e.bufferSubData(u,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const u=t.get(o);if(u===void 0)t.set(o,n(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,o,l),u.version=o.version}}return{get:a,remove:s,update:r}}var _R=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vR=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,xR=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,SR=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yR=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,MR=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ER=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,bR=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,TR=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,AR=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,RR=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,CR=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wR=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,DR=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,NR=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,UR=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,LR=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,OR=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,PR=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,IR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,zR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,FR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,BR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,HR=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,GR=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,VR=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,XR=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kR=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,YR=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qR=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jR="gl_FragColor = linearToOutputTexel( gl_FragColor );",WR=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ZR=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,KR=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,QR=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,JR=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$R=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,tC=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eC=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nC=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,iC=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,aC=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,sC=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rC=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,oC=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lC=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,uC=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,cC=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fC=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hC=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dC=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pC=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,mC=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,gC=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,_C=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,vC=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xC=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,SC=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yC=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,MC=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,EC=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bC=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,TC=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,AC=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,RC=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,CC=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wC=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,DC=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,NC=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,UC=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,LC=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,OC=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,PC=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,IC=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,zC=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,FC=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,BC=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,HC=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,GC=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,VC=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,XC=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kC=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,YC=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qC=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,jC=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,WC=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ZC=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,KC=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,QC=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,JC=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$C=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,t3=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,e3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,n3=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,i3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,a3=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,s3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r3=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,o3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,l3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,u3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,c3=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,f3=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,h3=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,d3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,p3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,m3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,g3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,v3=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S3=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E3=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,b3=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,T3=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,A3=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,R3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w3=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,D3=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,N3=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,U3=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,L3=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,O3=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,P3=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,I3=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,z3=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,F3=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,B3=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,H3=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,G3=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,V3=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,X3=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,k3=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Y3=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,q3=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,j3=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,W3=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Z3=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,K3=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Gt={alphahash_fragment:_R,alphahash_pars_fragment:vR,alphamap_fragment:xR,alphamap_pars_fragment:SR,alphatest_fragment:yR,alphatest_pars_fragment:MR,aomap_fragment:ER,aomap_pars_fragment:bR,batching_pars_vertex:TR,batching_vertex:AR,begin_vertex:RR,beginnormal_vertex:CR,bsdfs:wR,iridescence_fragment:DR,bumpmap_pars_fragment:NR,clipping_planes_fragment:UR,clipping_planes_pars_fragment:LR,clipping_planes_pars_vertex:OR,clipping_planes_vertex:PR,color_fragment:IR,color_pars_fragment:zR,color_pars_vertex:FR,color_vertex:BR,common:HR,cube_uv_reflection_fragment:GR,defaultnormal_vertex:VR,displacementmap_pars_vertex:XR,displacementmap_vertex:kR,emissivemap_fragment:YR,emissivemap_pars_fragment:qR,colorspace_fragment:jR,colorspace_pars_fragment:WR,envmap_fragment:ZR,envmap_common_pars_fragment:KR,envmap_pars_fragment:QR,envmap_pars_vertex:JR,envmap_physical_pars_fragment:uC,envmap_vertex:$R,fog_vertex:tC,fog_pars_vertex:eC,fog_fragment:nC,fog_pars_fragment:iC,gradientmap_pars_fragment:aC,lightmap_pars_fragment:sC,lights_lambert_fragment:rC,lights_lambert_pars_fragment:oC,lights_pars_begin:lC,lights_toon_fragment:cC,lights_toon_pars_fragment:fC,lights_phong_fragment:hC,lights_phong_pars_fragment:dC,lights_physical_fragment:pC,lights_physical_pars_fragment:mC,lights_fragment_begin:gC,lights_fragment_maps:_C,lights_fragment_end:vC,lightprobes_pars_fragment:xC,logdepthbuf_fragment:SC,logdepthbuf_pars_fragment:yC,logdepthbuf_pars_vertex:MC,logdepthbuf_vertex:EC,map_fragment:bC,map_pars_fragment:TC,map_particle_fragment:AC,map_particle_pars_fragment:RC,metalnessmap_fragment:CC,metalnessmap_pars_fragment:wC,morphinstance_vertex:DC,morphcolor_vertex:NC,morphnormal_vertex:UC,morphtarget_pars_vertex:LC,morphtarget_vertex:OC,normal_fragment_begin:PC,normal_fragment_maps:IC,normal_pars_fragment:zC,normal_pars_vertex:FC,normal_vertex:BC,normalmap_pars_fragment:HC,clearcoat_normal_fragment_begin:GC,clearcoat_normal_fragment_maps:VC,clearcoat_pars_fragment:XC,iridescence_pars_fragment:kC,opaque_fragment:YC,packing:qC,premultiplied_alpha_fragment:jC,project_vertex:WC,dithering_fragment:ZC,dithering_pars_fragment:KC,roughnessmap_fragment:QC,roughnessmap_pars_fragment:JC,shadowmap_pars_fragment:$C,shadowmap_pars_vertex:t3,shadowmap_vertex:e3,shadowmask_pars_fragment:n3,skinbase_vertex:i3,skinning_pars_vertex:a3,skinning_vertex:s3,skinnormal_vertex:r3,specularmap_fragment:o3,specularmap_pars_fragment:l3,tonemapping_fragment:u3,tonemapping_pars_fragment:c3,transmission_fragment:f3,transmission_pars_fragment:h3,uv_pars_fragment:d3,uv_pars_vertex:p3,uv_vertex:m3,worldpos_vertex:g3,background_vert:_3,background_frag:v3,backgroundCube_vert:x3,backgroundCube_frag:S3,cube_vert:y3,cube_frag:M3,depth_vert:E3,depth_frag:b3,distance_vert:T3,distance_frag:A3,equirect_vert:R3,equirect_frag:C3,linedashed_vert:w3,linedashed_frag:D3,meshbasic_vert:N3,meshbasic_frag:U3,meshlambert_vert:L3,meshlambert_frag:O3,meshmatcap_vert:P3,meshmatcap_frag:I3,meshnormal_vert:z3,meshnormal_frag:F3,meshphong_vert:B3,meshphong_frag:H3,meshphysical_vert:G3,meshphysical_frag:V3,meshtoon_vert:X3,meshtoon_frag:k3,points_vert:Y3,points_frag:q3,shadow_vert:j3,shadow_frag:W3,sprite_vert:Z3,sprite_frag:K3},ft={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new O},probesMax:{value:new O},probesResolution:{value:new O}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},zi={basic:{uniforms:En([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:En([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new qt(0)},envMapIntensity:{value:1}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:En([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:En([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:En([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new qt(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:En([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:En([ft.points,ft.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:En([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:En([ft.common,ft.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:En([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:En([ft.sprite,ft.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distance:{uniforms:En([ft.common,ft.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distance_vert,fragmentShader:Gt.distance_frag},shadow:{uniforms:En([ft.lights,ft.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};zi.physical={uniforms:En([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};const Hu={r:0,b:0,g:0},Q3=new Pe,NM=new Pt;NM.set(-1,0,0,0,1,0,0,0,1);function J3(e,t,n,i,a,s){const r=new qt(0);let o=a===!0?0:1,l,u,h=null,d=0,c=null;function p(m){let v=m.isScene===!0?m.background:null;if(v&&v.isTexture){const y=m.backgroundBlurriness>0;v=t.get(v,y)}return v}function _(m){let v=!1;const y=p(m);y===null?g(r,o):y&&y.isColor&&(g(y,1),v=!0);const A=e.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(e.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function M(m,v){const y=p(v);y&&(y.isCubeTexture||y.mapping===Tf)?(u===void 0&&(u=new Ji(new jl(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:mo(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Q3.makeRotationFromEuler(v.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(NM),u.material.toneMapped=Jt.getTransfer(y.colorSpace)!==re,(h!==y||d!==y.version||c!==e.toneMapping)&&(u.material.needsUpdate=!0,h=y,d=y.version,c=e.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ji(new Af(2,2),new un({name:"BackgroundMaterial",uniforms:mo(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(y.colorSpace)!==re,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||c!==e.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,c=e.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function g(m,v){m.getRGB(Hu,RM(e)),n.buffers.color.setClear(Hu.r,Hu.g,Hu.b,v,s)}function f(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(m,v=1){r.set(m),o=v,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,g(r,o)},render:_,addToRenderList:M,dispose:f}}function $3(e,t){const n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=c(null);let s=a,r=!1;function o(D,B,j,W,z){let w=!1;const P=d(D,W,j,B);s!==P&&(s=P,u(s.object)),w=p(D,W,j,z),w&&_(D,W,j,z),z!==null&&t.update(z,e.ELEMENT_ARRAY_BUFFER),(w||r)&&(r=!1,y(D,B,j,W),z!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return e.createVertexArray()}function u(D){return e.bindVertexArray(D)}function h(D){return e.deleteVertexArray(D)}function d(D,B,j,W){const z=W.wireframe===!0;let w=i[B.id];w===void 0&&(w={},i[B.id]=w);const P=D.isInstancedMesh===!0?D.id:0;let Y=w[P];Y===void 0&&(Y={},w[P]=Y);let J=Y[j.id];J===void 0&&(J={},Y[j.id]=J);let nt=J[z];return nt===void 0&&(nt=c(l()),J[z]=nt),nt}function c(D){const B=[],j=[],W=[];for(let z=0;z<n;z++)B[z]=0,j[z]=0,W[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:j,attributeDivisors:W,object:D,attributes:{},index:null}}function p(D,B,j,W){const z=s.attributes,w=B.attributes;let P=0;const Y=j.getAttributes();for(const J in Y)if(Y[J].location>=0){const gt=z[J];let yt=w[J];if(yt===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&(yt=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&(yt=D.instanceColor)),gt===void 0||gt.attribute!==yt||yt&&gt.data!==yt.data)return!0;P++}return s.attributesNum!==P||s.index!==W}function _(D,B,j,W){const z={},w=B.attributes;let P=0;const Y=j.getAttributes();for(const J in Y)if(Y[J].location>=0){let gt=w[J];gt===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&(gt=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&(gt=D.instanceColor));const yt={};yt.attribute=gt,gt&&gt.data&&(yt.data=gt.data),z[J]=yt,P++}s.attributes=z,s.attributesNum=P,s.index=W}function M(){const D=s.newAttributes;for(let B=0,j=D.length;B<j;B++)D[B]=0}function g(D){f(D,0)}function f(D,B){const j=s.newAttributes,W=s.enabledAttributes,z=s.attributeDivisors;j[D]=1,W[D]===0&&(e.enableVertexAttribArray(D),W[D]=1),z[D]!==B&&(e.vertexAttribDivisor(D,B),z[D]=B)}function m(){const D=s.newAttributes,B=s.enabledAttributes;for(let j=0,W=B.length;j<W;j++)B[j]!==D[j]&&(e.disableVertexAttribArray(j),B[j]=0)}function v(D,B,j,W,z,w,P){P===!0?e.vertexAttribIPointer(D,B,j,z,w):e.vertexAttribPointer(D,B,j,W,z,w)}function y(D,B,j,W){M();const z=W.attributes,w=j.getAttributes(),P=B.defaultAttributeValues;for(const Y in w){const J=w[Y];if(J.location>=0){let nt=z[Y];if(nt===void 0&&(Y==="instanceMatrix"&&D.instanceMatrix&&(nt=D.instanceMatrix),Y==="instanceColor"&&D.instanceColor&&(nt=D.instanceColor)),nt!==void 0){const gt=nt.normalized,yt=nt.itemSize,Ht=t.get(nt);if(Ht===void 0)continue;const Vt=Ht.buffer,Nt=Ht.type,H=Ht.bytesPerElement,at=Nt===e.INT||Nt===e.UNSIGNED_INT||nt.gpuType===pg;if(nt.isInterleavedBufferAttribute){const it=nt.data,Ct=it.stride,Ot=nt.offset;if(it.isInstancedInterleavedBuffer){for(let wt=0;wt<J.locationSize;wt++)f(J.location+wt,it.meshPerAttribute);D.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let wt=0;wt<J.locationSize;wt++)g(J.location+wt);e.bindBuffer(e.ARRAY_BUFFER,Vt);for(let wt=0;wt<J.locationSize;wt++)v(J.location+wt,yt/J.locationSize,Nt,gt,Ct*H,(Ot+yt/J.locationSize*wt)*H,at)}else{if(nt.isInstancedBufferAttribute){for(let it=0;it<J.locationSize;it++)f(J.location+it,nt.meshPerAttribute);D.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let it=0;it<J.locationSize;it++)g(J.location+it);e.bindBuffer(e.ARRAY_BUFFER,Vt);for(let it=0;it<J.locationSize;it++)v(J.location+it,yt/J.locationSize,Nt,gt,yt*H,yt/J.locationSize*it*H,at)}}else if(P!==void 0){const gt=P[Y];if(gt!==void 0)switch(gt.length){case 2:e.vertexAttrib2fv(J.location,gt);break;case 3:e.vertexAttrib3fv(J.location,gt);break;case 4:e.vertexAttrib4fv(J.location,gt);break;default:e.vertexAttrib1fv(J.location,gt)}}}}m()}function A(){R();for(const D in i){const B=i[D];for(const j in B){const W=B[j];for(const z in W){const w=W[z];for(const P in w)h(w[P].object),delete w[P];delete W[z]}}delete i[D]}}function T(D){if(i[D.id]===void 0)return;const B=i[D.id];for(const j in B){const W=B[j];for(const z in W){const w=W[z];for(const P in w)h(w[P].object),delete w[P];delete W[z]}}delete i[D.id]}function C(D){for(const B in i){const j=i[B];for(const W in j){const z=j[W];if(z[D.id]===void 0)continue;const w=z[D.id];for(const P in w)h(w[P].object),delete w[P];delete z[D.id]}}}function S(D){for(const B in i){const j=i[B],W=D.isInstancedMesh===!0?D.id:0,z=j[W];if(z!==void 0){for(const w in z){const P=z[w];for(const Y in P)h(P[Y].object),delete P[Y];delete z[w]}delete j[W],Object.keys(j).length===0&&delete i[B]}}}function R(){N(),r=!0,s!==a&&(s=a,u(s.object))}function N(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:R,resetDefaultState:N,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:C,initAttributes:M,enableAttribute:g,disableUnusedAttributes:m}}function t2(e,t,n){let i;function a(l){i=l}function s(l,u){e.drawArrays(i,l,u),n.update(u,i,1)}function r(l,u,h){h!==0&&(e.drawArraysInstanced(i,l,u,h),n.update(u,i,h))}function o(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let c=0;for(let p=0;p<h;p++)c+=u[p];n.update(c,i,1)}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function e2(e,t,n,i){let a;function s(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(C){return!(C!==Ai&&i.convert(C)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const S=C===Fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==mi&&i.convert(C)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Xi&&!S)}function l(C){if(C==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp";const h=l(u);h!==u&&(Rt("WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);const d=n.logarithmicDepthBuffer===!0,c=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control");n.reversedDepthBuffer===!0&&c===!1&&Rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),m=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),v=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),A=e.getParameter(e.MAX_SAMPLES),T=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:c,maxTextures:p,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:m,maxVaryings:v,maxFragmentUniforms:y,maxSamples:A,samples:T}}function n2(e){const t=this;let n=null,i=0,a=!1,s=!1;const r=new ca,o=new Pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,c){const p=d.length!==0||c||i!==0||a;return a=c,i=d.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,c){n=h(d,c,0)},this.setState=function(d,c,p){const _=d.clippingPlanes,M=d.clipIntersection,g=d.clipShadows,f=e.get(d);if(!a||_===null||_.length===0||s&&!g)s?h(null):u();else{const m=s?0:i,v=m*4;let y=f.clippingState||null;l.value=y,y=h(_,c,v,p);for(let A=0;A!==v;++A)y[A]=n[A];f.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=m}};function u(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,c,p,_){const M=d!==null?d.length:0;let g=null;if(M!==0){if(g=l.value,_!==!0||g===null){const f=p+M*4,m=c.matrixWorldInverse;o.getNormalMatrix(m),(g===null||g.length<f)&&(g=new Float32Array(f));for(let v=0,y=p;v!==M;++v,y+=4)r.copy(d[v]).applyMatrix4(m,o),r.normal.toArray(g,y),g[y+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}const Ja=4,_v=[.125,.215,.35,.446,.526,.582],Ds=20,i2=256,Go=new Cg,vv=new qt;let Fh=null,Bh=0,Hh=0,Gh=!1;const a2=new O;class xv{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,n=0,i=.1,a=100,s={}){const{size:r=256,position:o=a2}=s;Fh=this._renderer.getRenderTarget(),Bh=this._renderer.getActiveCubeFace(),Hh=this._renderer.getActiveMipmapLevel(),Gh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,a,l,o),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(Fh,Bh,Hh),this._renderer.xr.enabled=Gh,t.scissorTest=!1,Sr(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Zs||t.mapping===ho?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Fh=this._renderer.getRenderTarget(),Bh=this._renderer.getActiveCubeFace(),Hh=this._renderer.getActiveMipmapLevel(),Gh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:Fn,format:Ai,colorSpace:Zc,depthBuffer:!1},a=Sv(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sv(t,n,i);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=s2(s)),this._blurMaterial=o2(s,t,n),this._ggxMaterial=r2(s,t,n)}return a}_compileMaterial(t){const n=new Ji(new ii,t);this._renderer.compile(n,Go)}_sceneToCubeUV(t,n,i,a,s){const l=new fi(90,1,n,i),u=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,c=d.autoClear,p=d.toneMapping;d.getClearColor(vv),d.toneMapping=Wi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(a),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Ji(new jl,new Rg({name:"PMREM.Background",side:zn,depthWrite:!1,depthTest:!1})));const M=this._backgroundBox,g=M.material;let f=!1;const m=t.background;m?m.isColor&&(g.color.copy(m),t.background=null,f=!0):(g.color.copy(vv),f=!0);for(let v=0;v<6;v++){const y=v%3;y===0?(l.up.set(0,u[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[v],s.y,s.z)):y===1?(l.up.set(0,0,u[v]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[v],s.z)):(l.up.set(0,u[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[v]));const A=this._cubeSize;Sr(a,y*A,v>2?A:0,A,A),d.setRenderTarget(a),f&&d.render(M,l),d.render(t,l)}d.toneMapping=p,d.autoClear=c,t.background=m}_textureToCubeUV(t,n){const i=this._renderer,a=t.mapping===Zs||t.mapping===ho;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mv()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yv());const s=a?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=s;const o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;Sr(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(r,Go)}_applyPMREM(t){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const a=this._lodMeshes.length;for(let s=1;s<a;s++)this._applyGGXFilter(t,s-1,s);n.autoClear=i}_applyGGXFilter(t,n,i){const a=this._renderer,s=this._pingPongRenderTarget,r=this._ggxMaterial,o=this._lodMeshes[i];o.material=r;const l=r.uniforms,u=i/(this._lodMeshes.length-1),h=n/(this._lodMeshes.length-1),d=Math.sqrt(u*u-h*h),c=0+u*1.25,p=d*c,{_lodMax:_}=this,M=this._sizeLods[i],g=3*M*(i>_-Ja?i-_+Ja:0),f=4*(this._cubeSize-M);l.envMap.value=t.texture,l.roughness.value=p,l.mipInt.value=_-n,Sr(s,g,f,3*M,2*M),a.setRenderTarget(s),a.render(o,Go),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=_-i,Sr(t,g,f,3*M,2*M),a.setRenderTarget(t),a.render(o,Go)}_blur(t,n,i,a,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,n,i,a,"latitudinal",s),this._halfBlur(r,t,i,i,a,"longitudinal",s)}_halfBlur(t,n,i,a,s,r,o){const l=this._renderer,u=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&te("blur direction must be either latitudinal or longitudinal!");const h=3,d=this._lodMeshes[a];d.material=u;const c=u.uniforms,p=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Ds-1),M=s/_,g=isFinite(s)?1+Math.floor(h*M):Ds;g>Ds&&Rt(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ds}`);const f=[];let m=0;for(let C=0;C<Ds;++C){const S=C/M,R=Math.exp(-S*S/2);f.push(R),C===0?m+=R:C<g&&(m+=2*R)}for(let C=0;C<f.length;C++)f[C]=f[C]/m;c.envMap.value=t.texture,c.samples.value=g,c.weights.value=f,c.latitudinal.value=r==="latitudinal",o&&(c.poleAxis.value=o);const{_lodMax:v}=this;c.dTheta.value=_,c.mipInt.value=v-i;const y=this._sizeLods[a],A=3*y*(a>v-Ja?a-v+Ja:0),T=4*(this._cubeSize-y);Sr(n,A,T,3*y,2*y),l.setRenderTarget(n),l.render(d,Go)}}function s2(e){const t=[],n=[],i=[];let a=e;const s=e-Ja+1+_v.length;for(let r=0;r<s;r++){const o=Math.pow(2,a);t.push(o);let l=1/o;r>e-Ja?l=_v[r-e+Ja-1]:r===0&&(l=0),n.push(l);const u=1/(o-2),h=-u,d=1+u,c=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,_=6,M=3,g=2,f=1,m=new Float32Array(M*_*p),v=new Float32Array(g*_*p),y=new Float32Array(f*_*p);for(let T=0;T<p;T++){const C=T%3*2/3-1,S=T>2?0:-1,R=[C,S,0,C+2/3,S,0,C+2/3,S+1,0,C,S,0,C+2/3,S+1,0,C,S+1,0];m.set(R,M*_*T),v.set(c,g*_*T);const N=[T,T,T,T,T,T];y.set(N,f*_*T)}const A=new ii;A.setAttribute("position",new Zi(m,M)),A.setAttribute("uv",new Zi(v,g)),A.setAttribute("faceIndex",new Zi(y,f)),i.push(new Ji(A,null)),a>Ja&&a--}return{lodMeshes:i,sizeLods:t,sigmas:n}}function Sv(e,t,n){const i=new Rn(e,t,n);return i.texture.mapping=Tf,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Sr(e,t,n,i,a){e.viewport.set(t,n,i,a),e.scissor.set(t,n,i,a)}function r2(e,t,n){return new un({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:i2,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Rf(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function o2(e,t,n){const i=new Float32Array(Ds),a=new O(0,1,0);return new un({name:"SphericalGaussianBlur",defines:{n:Ds,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Rf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function yv(){return new un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Mv(){return new un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Rf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}class UM extends Rn{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},a=[i,i,i,i,i,i];this.texture=new TM(a),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},a=new jl(5,5,5),s=new un({name:"CubemapFromEquirect",uniforms:mo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:zn,blending:ji});s.uniforms.tEquirect.value=n;const r=new Ji(a,s),o=n.minFilter;return n.minFilter===Ls&&(n.minFilter=_n),new uR(1,10,this).update(t,r),n.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,n=!0,i=!0,a=!0){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(n,i,a);t.setRenderTarget(s)}}function l2(e){let t=new WeakMap,n=new WeakMap,i=null;function a(c,p=!1){return c==null?null:p?r(c):s(c)}function s(c){if(c&&c.isTexture){const p=c.mapping;if(p===hh||p===dh)if(t.has(c)){const _=t.get(c).texture;return o(_,c.mapping)}else{const _=c.image;if(_&&_.height>0){const M=new UM(_.height);return M.fromEquirectangularTexture(e,c),t.set(c,M),c.addEventListener("dispose",u),o(M.texture,c.mapping)}else return null}}return c}function r(c){if(c&&c.isTexture){const p=c.mapping,_=p===hh||p===dh,M=p===Zs||p===ho;if(_||M){let g=n.get(c);const f=g!==void 0?g.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==f)return i===null&&(i=new xv(e)),g=_?i.fromEquirectangular(c,g):i.fromCubemap(c,g),g.texture.pmremVersion=c.pmremVersion,n.set(c,g),g.texture;if(g!==void 0)return g.texture;{const m=c.image;return _&&m&&m.height>0||M&&m&&l(m)?(i===null&&(i=new xv(e)),g=_?i.fromEquirectangular(c):i.fromCubemap(c),g.texture.pmremVersion=c.pmremVersion,n.set(c,g),c.addEventListener("dispose",h),g.texture):null}}}return c}function o(c,p){return p===hh?c.mapping=Zs:p===dh&&(c.mapping=ho),c}function l(c){let p=0;const _=6;for(let M=0;M<_;M++)c[M]!==void 0&&p++;return p===_}function u(c){const p=c.target;p.removeEventListener("dispose",u);const _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function h(c){const p=c.target;p.removeEventListener("dispose",h);const _=n.get(p);_!==void 0&&(n.delete(p),_.dispose())}function d(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:d}}function u2(e){const t={};function n(i){if(t[i]!==void 0)return t[i];const a=e.getExtension(i);return t[i]=a,a}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const a=n(i);return a===null&&jp("WebGLRenderer: "+i+" extension not supported."),a}}}function c2(e,t,n,i){const a={},s=new WeakMap;function r(d){const c=d.target;c.index!==null&&t.remove(c.index);for(const _ in c.attributes)t.remove(c.attributes[_]);c.removeEventListener("dispose",r),delete a[c.id];const p=s.get(c);p&&(t.remove(p),s.delete(c)),i.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,n.memory.geometries--}function o(d,c){return a[c.id]===!0||(c.addEventListener("dispose",r),a[c.id]=!0,n.memory.geometries++),c}function l(d){const c=d.attributes;for(const p in c)t.update(c[p],e.ARRAY_BUFFER)}function u(d){const c=[],p=d.index,_=d.attributes.position;let M=0;if(_===void 0)return;if(p!==null){const m=p.array;M=p.version;for(let v=0,y=m.length;v<y;v+=3){const A=m[v+0],T=m[v+1],C=m[v+2];c.push(A,T,T,C,C,A)}}else{const m=_.array;M=_.version;for(let v=0,y=m.length/3-1;v<y;v+=3){const A=v+0,T=v+1,C=v+2;c.push(A,T,T,C,C,A)}}const g=new(_.count>=65535?EM:MM)(c,1);g.version=M;const f=s.get(d);f&&t.remove(f),s.set(d,g)}function h(d){const c=s.get(d);if(c){const p=d.index;p!==null&&c.version<p.version&&u(d)}else u(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function f2(e,t,n){let i;function a(d){i=d}let s,r;function o(d){s=d.type,r=d.bytesPerElement}function l(d,c){e.drawElements(i,c,s,d*r),n.update(c,i,1)}function u(d,c,p){p!==0&&(e.drawElementsInstanced(i,c,s,d*r,p),n.update(c,i,p))}function h(d,c,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,s,d,0,p);let M=0;for(let g=0;g<p;g++)M+=c[g];n.update(M,i,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=h}function h2(e){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=o*(s/3);break;case e.LINES:n.lines+=o*(s/2);break;case e.LINE_STRIP:n.lines+=o*(s-1);break;case e.LINE_LOOP:n.lines+=o*s;break;case e.POINTS:n.points+=o*s;break;default:te("WebGLInfo: Unknown draw mode:",r);break}}function a(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:a,update:i}}function d2(e,t,n){const i=new WeakMap,a=new Be;function s(r,o,l){const u=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let c=i.get(o);if(c===void 0||c.count!==d){let R=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",R)};c!==void 0&&c.texture.dispose();const p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],m=o.morphAttributes.color||[];let v=0;p===!0&&(v=1),_===!0&&(v=2),M===!0&&(v=3);let y=o.attributes.position.count*v,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const T=new Float32Array(y*A*4*d),C=new SM(T,y,A,d);C.type=Xi,C.needsUpdate=!0;const S=v*4;for(let N=0;N<d;N++){const D=g[N],B=f[N],j=m[N],W=y*A*4*N;for(let z=0;z<D.count;z++){const w=z*S;p===!0&&(a.fromBufferAttribute(D,z),T[W+w+0]=a.x,T[W+w+1]=a.y,T[W+w+2]=a.z,T[W+w+3]=0),_===!0&&(a.fromBufferAttribute(B,z),T[W+w+4]=a.x,T[W+w+5]=a.y,T[W+w+6]=a.z,T[W+w+7]=0),M===!0&&(a.fromBufferAttribute(j,z),T[W+w+8]=a.x,T[W+w+9]=a.y,T[W+w+10]=a.z,T[W+w+11]=j.itemSize===4?a.w:1)}}c={count:d,texture:C,size:new At(y,A)},i.set(o,c),o.addEventListener("dispose",R)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",r.morphTexture,n);else{let p=0;for(let M=0;M<u.length;M++)p+=u[M];const _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",_),l.getUniforms().setValue(e,"morphTargetInfluences",u)}l.getUniforms().setValue(e,"morphTargetsTexture",c.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",c.size)}return{update:s}}function p2(e,t,n,i,a){let s=new WeakMap;function r(u){const h=a.render.frame,d=u.geometry,c=t.get(u,d);if(s.get(c)!==h&&(t.update(c),s.set(c,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==h&&(n.update(u.instanceMatrix,e.ARRAY_BUFFER),u.instanceColor!==null&&n.update(u.instanceColor,e.ARRAY_BUFFER),s.set(u,h))),u.isSkinnedMesh){const p=u.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return c}function o(){s=new WeakMap}function l(u){const h=u.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:r,dispose:o}}const m2={[og]:"LINEAR_TONE_MAPPING",[lg]:"REINHARD_TONE_MAPPING",[ug]:"CINEON_TONE_MAPPING",[cg]:"ACES_FILMIC_TONE_MAPPING",[hg]:"AGX_TONE_MAPPING",[dg]:"NEUTRAL_TONE_MAPPING",[fg]:"CUSTOM_TONE_MAPPING"};function g2(e,t,n,i,a){const s=new Rn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,depthTexture:i?new po(t,n):void 0}),r=new Rn(t,n,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),o=new ii;o.setAttribute("position",new Bn([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Bn([0,2,0,0,2,0],2));const l=new CM({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Ji(o,l),h=new Cg(-1,1,1,-1,0,1);let d=null,c=null,p=!1,_,M=null,g=[],f=!1;this.setSize=function(m,v){s.setSize(m,v),r.setSize(m,v);for(let y=0;y<g.length;y++){const A=g[y];A.setSize&&A.setSize(m,v)}},this.setEffects=function(m){g=m,f=g.length>0&&g[0].isRenderPass===!0;const v=s.width,y=s.height;for(let A=0;A<g.length;A++){const T=g[A];T.setSize&&T.setSize(v,y)}},this.begin=function(m,v){if(p||m.toneMapping===Wi&&g.length===0)return!1;if(M=v,v!==null){const y=v.width,A=v.height;(s.width!==y||s.height!==A)&&this.setSize(y,A)}return f===!1&&m.setRenderTarget(s),_=m.toneMapping,m.toneMapping=Wi,!0},this.hasRenderPass=function(){return f},this.end=function(m,v){m.toneMapping=_,p=!0;let y=s,A=r;for(let T=0;T<g.length;T++){const C=g[T];if(C.enabled!==!1&&(C.render(m,A,y,v),C.needsSwap!==!1)){const S=y;y=A,A=S}}if(d!==m.outputColorSpace||c!==m.toneMapping){d=m.outputColorSpace,c=m.toneMapping,l.defines={},Jt.getTransfer(d)===re&&(l.defines.SRGB_TRANSFER="");const T=m2[c];T&&(l.defines[T]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=y.texture,m.setRenderTarget(M),m.render(u,h),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){s.depthTexture&&s.depthTexture.dispose(),s.dispose(),r.dispose(),o.dispose(),l.dispose()}}const LM=new An,Kp=new po(1,1),OM=new SM,PM=new OA,IM=new TM,Ev=[],bv=[],Tv=new Float32Array(16),Av=new Float32Array(9),Rv=new Float32Array(4);function Co(e,t,n){const i=e[0];if(i<=0||i>0)return e;const a=t*n;let s=Ev[a];if(s===void 0&&(s=new Float32Array(a),Ev[a]=s),t!==0){i.toArray(s,0);for(let r=1,o=0;r!==t;++r)o+=n,e[r].toArray(s,o)}return s}function Qe(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Je(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Cf(e,t){let n=bv[t];n===void 0&&(n=new Int32Array(t),bv[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function _2(e,t){const n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function v2(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Qe(n,t))return;e.uniform2fv(this.addr,t),Je(n,t)}}function x2(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Qe(n,t))return;e.uniform3fv(this.addr,t),Je(n,t)}}function S2(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Qe(n,t))return;e.uniform4fv(this.addr,t),Je(n,t)}}function y2(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Qe(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Je(n,t)}else{if(Qe(n,i))return;Rv.set(i),e.uniformMatrix2fv(this.addr,!1,Rv),Je(n,i)}}function M2(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Qe(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Je(n,t)}else{if(Qe(n,i))return;Av.set(i),e.uniformMatrix3fv(this.addr,!1,Av),Je(n,i)}}function E2(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Qe(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Je(n,t)}else{if(Qe(n,i))return;Tv.set(i),e.uniformMatrix4fv(this.addr,!1,Tv),Je(n,i)}}function b2(e,t){const n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function T2(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Qe(n,t))return;e.uniform2iv(this.addr,t),Je(n,t)}}function A2(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Qe(n,t))return;e.uniform3iv(this.addr,t),Je(n,t)}}function R2(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Qe(n,t))return;e.uniform4iv(this.addr,t),Je(n,t)}}function C2(e,t){const n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function w2(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Qe(n,t))return;e.uniform2uiv(this.addr,t),Je(n,t)}}function D2(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Qe(n,t))return;e.uniform3uiv(this.addr,t),Je(n,t)}}function N2(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Qe(n,t))return;e.uniform4uiv(this.addr,t),Je(n,t)}}function U2(e,t,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let s;this.type===e.SAMPLER_2D_SHADOW?(Kp.compareFunction=n.isReversedDepthBuffer()?yg:Sg,s=Kp):s=LM,n.setTexture2D(t||s,a)}function L2(e,t,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),n.setTexture3D(t||PM,a)}function O2(e,t,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),n.setTextureCube(t||IM,a)}function P2(e,t,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),n.setTexture2DArray(t||OM,a)}function I2(e){switch(e){case 5126:return _2;case 35664:return v2;case 35665:return x2;case 35666:return S2;case 35674:return y2;case 35675:return M2;case 35676:return E2;case 5124:case 35670:return b2;case 35667:case 35671:return T2;case 35668:case 35672:return A2;case 35669:case 35673:return R2;case 5125:return C2;case 36294:return w2;case 36295:return D2;case 36296:return N2;case 35678:case 36198:case 36298:case 36306:case 35682:return U2;case 35679:case 36299:case 36307:return L2;case 35680:case 36300:case 36308:case 36293:return O2;case 36289:case 36303:case 36311:case 36292:return P2}}function z2(e,t){e.uniform1fv(this.addr,t)}function F2(e,t){const n=Co(t,this.size,2);e.uniform2fv(this.addr,n)}function B2(e,t){const n=Co(t,this.size,3);e.uniform3fv(this.addr,n)}function H2(e,t){const n=Co(t,this.size,4);e.uniform4fv(this.addr,n)}function G2(e,t){const n=Co(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function V2(e,t){const n=Co(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function X2(e,t){const n=Co(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function k2(e,t){e.uniform1iv(this.addr,t)}function Y2(e,t){e.uniform2iv(this.addr,t)}function q2(e,t){e.uniform3iv(this.addr,t)}function j2(e,t){e.uniform4iv(this.addr,t)}function W2(e,t){e.uniform1uiv(this.addr,t)}function Z2(e,t){e.uniform2uiv(this.addr,t)}function K2(e,t){e.uniform3uiv(this.addr,t)}function Q2(e,t){e.uniform4uiv(this.addr,t)}function J2(e,t,n){const i=this.cache,a=t.length,s=Cf(n,a);Qe(i,s)||(e.uniform1iv(this.addr,s),Je(i,s));let r;this.type===e.SAMPLER_2D_SHADOW?r=Kp:r=LM;for(let o=0;o!==a;++o)n.setTexture2D(t[o]||r,s[o])}function $2(e,t,n){const i=this.cache,a=t.length,s=Cf(n,a);Qe(i,s)||(e.uniform1iv(this.addr,s),Je(i,s));for(let r=0;r!==a;++r)n.setTexture3D(t[r]||PM,s[r])}function tw(e,t,n){const i=this.cache,a=t.length,s=Cf(n,a);Qe(i,s)||(e.uniform1iv(this.addr,s),Je(i,s));for(let r=0;r!==a;++r)n.setTextureCube(t[r]||IM,s[r])}function ew(e,t,n){const i=this.cache,a=t.length,s=Cf(n,a);Qe(i,s)||(e.uniform1iv(this.addr,s),Je(i,s));for(let r=0;r!==a;++r)n.setTexture2DArray(t[r]||OM,s[r])}function nw(e){switch(e){case 5126:return z2;case 35664:return F2;case 35665:return B2;case 35666:return H2;case 35674:return G2;case 35675:return V2;case 35676:return X2;case 5124:case 35670:return k2;case 35667:case 35671:return Y2;case 35668:case 35672:return q2;case 35669:case 35673:return j2;case 5125:return W2;case 36294:return Z2;case 36295:return K2;case 36296:return Q2;case 35678:case 36198:case 36298:case 36306:case 35682:return J2;case 35679:case 36299:case 36307:return $2;case 35680:case 36300:case 36308:case 36293:return tw;case 36289:case 36303:case 36311:case 36292:return ew}}class iw{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=I2(n.type)}}class aw{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=nw(n.type)}}class sw{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){const a=this.seq;for(let s=0,r=a.length;s!==r;++s){const o=a[s];o.setValue(t,n[o.id],i)}}}const Vh=/(\w+)(\])?(\[|\.)?/g;function Cv(e,t){e.seq.push(t),e.map[t.id]=t}function rw(e,t,n){const i=e.name,a=i.length;for(Vh.lastIndex=0;;){const s=Vh.exec(i),r=Vh.lastIndex;let o=s[1];const l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&r+2===a){Cv(n,u===void 0?new iw(o,e,t):new aw(o,e,t));break}else{let d=n.map[o];d===void 0&&(d=new sw(o),Cv(n,d)),n=d}}}class mc{constructor(t,n){this.seq=[],this.map={};const i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=t.getActiveUniform(n,r),l=t.getUniformLocation(n,o.name);rw(o,l,this)}const a=[],s=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?a.push(r):s.push(r);a.length>0&&(this.seq=a.concat(s))}setValue(t,n,i,a){const s=this.map[n];s!==void 0&&s.setValue(t,i,a)}setOptional(t,n,i){const a=n[i];a!==void 0&&this.setValue(t,i,a)}static upload(t,n,i,a){for(let s=0,r=n.length;s!==r;++s){const o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,a)}}static seqWithValue(t,n){const i=[];for(let a=0,s=t.length;a!==s;++a){const r=t[a];r.id in n&&i.push(r)}return i}}function wv(e,t,n){const i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}const ow=37297;let lw=0;function uw(e,t){const n=e.split(`
`),i=[],a=Math.max(t-6,0),s=Math.min(t+6,n.length);for(let r=a;r<s;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}const Dv=new Pt;function cw(e){Jt._getMatrix(Dv,Jt.workingColorSpace,e);const t=`mat3( ${Dv.elements.map(n=>n.toFixed(4))} )`;switch(Jt.getTransfer(e)){case Kc:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return Rt("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Nv(e,t,n){const i=e.getShaderParameter(t,e.COMPILE_STATUS),s=(e.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+uw(e.getShaderSource(t),o)}else return s}function fw(e,t){const n=cw(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}const hw={[og]:"Linear",[lg]:"Reinhard",[ug]:"Cineon",[cg]:"ACESFilmic",[hg]:"AgX",[dg]:"Neutral",[fg]:"Custom"};function dw(e,t){const n=hw[t];return n===void 0?(Rt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Gu=new O;function pw(){Jt.getLuminanceCoefficients(Gu);const e=Gu.x.toFixed(4),t=Gu.y.toFixed(4),n=Gu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mw(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zo).join(`
`)}function gw(e){const t=[];for(const n in e){const i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function _w(e,t){const n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const s=e.getActiveAttrib(t,a),r=s.name;let o=1;s.type===e.FLOAT_MAT2&&(o=2),s.type===e.FLOAT_MAT3&&(o=3),s.type===e.FLOAT_MAT4&&(o=4),n[r]={type:s.type,location:e.getAttribLocation(t,r),locationSize:o}}return n}function Zo(e){return e!==""}function Uv(e,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Lv(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const vw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qp(e){return e.replace(vw,Sw)}const xw=new Map;function Sw(e,t){let n=Gt[t];if(n===void 0){const i=xw.get(t);if(i!==void 0)n=Gt[i],Rt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Qp(n)}const yw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ov(e){return e.replace(yw,Mw)}function Mw(e,t,n,i){let a="";for(let s=parseInt(t);s<parseInt(n);s++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function Pv(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const Ew={[cc]:"SHADOWMAP_TYPE_PCF",[Wo]:"SHADOWMAP_TYPE_VSM"};function bw(e){return Ew[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Tw={[Zs]:"ENVMAP_TYPE_CUBE",[ho]:"ENVMAP_TYPE_CUBE",[Tf]:"ENVMAP_TYPE_CUBE_UV"};function Aw(e){return e.envMap===!1?"ENVMAP_TYPE_CUBE":Tw[e.envMapMode]||"ENVMAP_TYPE_CUBE"}const Rw={[ho]:"ENVMAP_MODE_REFRACTION"};function Cw(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":Rw[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const ww={[cM]:"ENVMAP_BLENDING_MULTIPLY",[J1]:"ENVMAP_BLENDING_MIX",[$1]:"ENVMAP_BLENDING_ADD"};function Dw(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":ww[e.combine]||"ENVMAP_BLENDING_NONE"}function Nw(e){const t=e.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:i,maxMip:n}}function Uw(e,t,n,i){const a=e.getContext(),s=n.defines;let r=n.vertexShader,o=n.fragmentShader;const l=bw(n),u=Aw(n),h=Cw(n),d=Dw(n),c=Nw(n),p=mw(n),_=gw(s),M=a.createProgram();let g,f,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(Zo).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(Zo).join(`
`),f.length>0&&(f+=`
`)):(g=[Pv(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zo).join(`
`),f=[Pv(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",c?"#define CUBEUV_TEXEL_WIDTH "+c.texelWidth:"",c?"#define CUBEUV_TEXEL_HEIGHT "+c.texelHeight:"",c?"#define CUBEUV_MAX_MIP "+c.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Wi?"#define TONE_MAPPING":"",n.toneMapping!==Wi?Gt.tonemapping_pars_fragment:"",n.toneMapping!==Wi?dw("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,fw("linearToOutputTexel",n.outputColorSpace),pw(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Zo).join(`
`)),r=Qp(r),r=Uv(r,n),r=Lv(r,n),o=Qp(o),o=Uv(o,n),o=Lv(o,n),r=Ov(r),o=Ov(o),n.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",n.glslVersion===B_?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===B_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const v=m+g+r,y=m+f+o,A=wv(a,a.VERTEX_SHADER,v),T=wv(a,a.FRAGMENT_SHADER,y);a.attachShader(M,A),a.attachShader(M,T),n.index0AttributeName!==void 0?a.bindAttribLocation(M,0,n.index0AttributeName):n.morphTargets===!0&&a.bindAttribLocation(M,0,"position"),a.linkProgram(M);function C(D){if(e.debug.checkShaderErrors){const B=a.getProgramInfoLog(M)||"",j=a.getShaderInfoLog(A)||"",W=a.getShaderInfoLog(T)||"",z=B.trim(),w=j.trim(),P=W.trim();let Y=!0,J=!0;if(a.getProgramParameter(M,a.LINK_STATUS)===!1)if(Y=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,M,A,T);else{const nt=Nv(a,A,"vertex"),gt=Nv(a,T,"fragment");te("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(M,a.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+z+`
`+nt+`
`+gt)}else z!==""?Rt("WebGLProgram: Program Info Log:",z):(w===""||P==="")&&(J=!1);J&&(D.diagnostics={runnable:Y,programLog:z,vertexShader:{log:w,prefix:g},fragmentShader:{log:P,prefix:f}})}a.deleteShader(A),a.deleteShader(T),S=new mc(a,M),R=_w(a,M)}let S;this.getUniforms=function(){return S===void 0&&C(this),S};let R;this.getAttributes=function(){return R===void 0&&C(this),R};let N=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=a.getProgramParameter(M,ow)),N},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(M),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=lw++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=A,this.fragmentShader=T,this}let Lw=0;class Ow{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,i=t.fragmentShader,a=this._getShaderStage(n),s=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(a)===!1&&(r.add(a),a.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){const n=this.shaderCache;let i=n.get(t);return i===void 0&&(i=new Pw(t),n.set(t,i)),i}}class Pw{constructor(t){this.id=Lw++,this.code=t,this.usedTimes=0}}function Iw(e){return e===Ks||e===jc||e===Wc}function zw(e,t,n,i,a,s){const r=new Tg,o=new Ow,l=new Set,u=[],h=new Map,d=i.logarithmicDepthBuffer;let c=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function M(S,R,N,D,B,j){const W=D.fog,z=B.geometry,w=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?D.environment:null,P=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,Y=t.get(S.envMap||w,P),J=Y&&Y.mapping===Tf?Y.image.height:null,nt=p[S.type];S.precision!==null&&(c=i.getMaxPrecision(S.precision),c!==S.precision&&Rt("WebGLProgram.getParameters:",S.precision,"not supported, using",c,"instead."));const gt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,yt=gt!==void 0?gt.length:0;let Ht=0;z.morphAttributes.position!==void 0&&(Ht=1),z.morphAttributes.normal!==void 0&&(Ht=2),z.morphAttributes.color!==void 0&&(Ht=3);let Vt,Nt,H,at;if(nt){const It=zi[nt];Vt=It.vertexShader,Nt=It.fragmentShader}else Vt=S.vertexShader,Nt=S.fragmentShader,o.update(S),H=o.getVertexShaderID(S),at=o.getFragmentShaderID(S);const it=e.getRenderTarget(),Ct=e.state.buffers.depth.getReversed(),Ot=B.isInstancedMesh===!0,wt=B.isBatchedMesh===!0,Ce=!!S.map,Kt=!!S.matcap,fe=!!Y,Ae=!!S.aoMap,jt=!!S.lightMap,Ye=!!S.bumpMap,we=!!S.normalMap,Vn=!!S.displacementMap,L=!!S.emissiveMap,qe=!!S.metalnessMap,Qt=!!S.roughnessMap,Se=S.anisotropy>0,ht=S.clearcoat>0,Ne=S.dispersion>0,b=S.iridescence>0,x=S.sheen>0,F=S.transmission>0,Q=Se&&!!S.anisotropyMap,et=ht&&!!S.clearcoatMap,st=ht&&!!S.clearcoatNormalMap,ct=ht&&!!S.clearcoatRoughnessMap,q=b&&!!S.iridescenceMap,$=b&&!!S.iridescenceThicknessMap,mt=x&&!!S.sheenColorMap,xt=x&&!!S.sheenRoughnessMap,lt=!!S.specularMap,rt=!!S.specularColorMap,Lt=!!S.specularIntensityMap,Bt=F&&!!S.transmissionMap,ne=F&&!!S.thicknessMap,U=!!S.gradientMap,ot=!!S.alphaMap,Z=S.alphaTest>0,_t=!!S.alphaHash,ut=!!S.extensions;let tt=Wi;S.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(tt=e.toneMapping);const Et={shaderID:nt,shaderType:S.type,shaderName:S.name,vertexShader:Vt,fragmentShader:Nt,defines:S.defines,customVertexShaderID:H,customFragmentShaderID:at,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:c,batching:wt,batchingColor:wt&&B._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&B.instanceColor!==null,instancingMorph:Ot&&B.morphTexture!==null,outputColorSpace:it===null?e.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Jt.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:Ce,matcap:Kt,envMap:fe,envMapMode:fe&&Y.mapping,envMapCubeUVHeight:J,aoMap:Ae,lightMap:jt,bumpMap:Ye,normalMap:we,displacementMap:Vn,emissiveMap:L,normalMapObjectSpace:we&&S.normalMapType===nA,normalMapTangentSpace:we&&S.normalMapType===I_,packedNormalMap:we&&S.normalMapType===I_&&Iw(S.normalMap.format),metalnessMap:qe,roughnessMap:Qt,anisotropy:Se,anisotropyMap:Q,clearcoat:ht,clearcoatMap:et,clearcoatNormalMap:st,clearcoatRoughnessMap:ct,dispersion:Ne,iridescence:b,iridescenceMap:q,iridescenceThicknessMap:$,sheen:x,sheenColorMap:mt,sheenRoughnessMap:xt,specularMap:lt,specularColorMap:rt,specularIntensityMap:Lt,transmission:F,transmissionMap:Bt,thicknessMap:ne,gradientMap:U,opaque:S.transparent===!1&&S.blending===Kr&&S.alphaToCoverage===!1,alphaMap:ot,alphaTest:Z,alphaHash:_t,combine:S.combine,mapUv:Ce&&_(S.map.channel),aoMapUv:Ae&&_(S.aoMap.channel),lightMapUv:jt&&_(S.lightMap.channel),bumpMapUv:Ye&&_(S.bumpMap.channel),normalMapUv:we&&_(S.normalMap.channel),displacementMapUv:Vn&&_(S.displacementMap.channel),emissiveMapUv:L&&_(S.emissiveMap.channel),metalnessMapUv:qe&&_(S.metalnessMap.channel),roughnessMapUv:Qt&&_(S.roughnessMap.channel),anisotropyMapUv:Q&&_(S.anisotropyMap.channel),clearcoatMapUv:et&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:st&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:q&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:$&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:xt&&_(S.sheenRoughnessMap.channel),specularMapUv:lt&&_(S.specularMap.channel),specularColorMapUv:rt&&_(S.specularColorMap.channel),specularIntensityMapUv:Lt&&_(S.specularIntensityMap.channel),transmissionMapUv:Bt&&_(S.transmissionMap.channel),thicknessMapUv:ne&&_(S.thicknessMap.channel),alphaMapUv:ot&&_(S.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(we||Se),vertexNormals:!!z.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!z.attributes.uv&&(Ce||ot),fog:!!W,useFog:S.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||z.attributes.normal===void 0&&we===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ct,skinning:B.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Ht,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:j.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:S.dithering,shadowMapEnabled:e.shadowMap.enabled&&N.length>0,shadowMapType:e.shadowMap.type,toneMapping:tt,decodeVideoTexture:Ce&&S.map.isVideoTexture===!0&&Jt.getTransfer(S.map.colorSpace)===re,decodeVideoTextureEmissive:L&&S.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(S.emissiveMap.colorSpace)===re,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===fa,flipSided:S.side===zn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ut&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&S.extensions.multiDraw===!0||wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function g(S){const R=[];if(S.shaderID?R.push(S.shaderID):(R.push(S.customVertexShaderID),R.push(S.customFragmentShaderID)),S.defines!==void 0)for(const N in S.defines)R.push(N),R.push(S.defines[N]);return S.isRawShaderMaterial===!1&&(f(R,S),m(R,S),R.push(e.outputColorSpace)),R.push(S.customProgramCacheKey),R.join()}function f(S,R){S.push(R.precision),S.push(R.outputColorSpace),S.push(R.envMapMode),S.push(R.envMapCubeUVHeight),S.push(R.mapUv),S.push(R.alphaMapUv),S.push(R.lightMapUv),S.push(R.aoMapUv),S.push(R.bumpMapUv),S.push(R.normalMapUv),S.push(R.displacementMapUv),S.push(R.emissiveMapUv),S.push(R.metalnessMapUv),S.push(R.roughnessMapUv),S.push(R.anisotropyMapUv),S.push(R.clearcoatMapUv),S.push(R.clearcoatNormalMapUv),S.push(R.clearcoatRoughnessMapUv),S.push(R.iridescenceMapUv),S.push(R.iridescenceThicknessMapUv),S.push(R.sheenColorMapUv),S.push(R.sheenRoughnessMapUv),S.push(R.specularMapUv),S.push(R.specularColorMapUv),S.push(R.specularIntensityMapUv),S.push(R.transmissionMapUv),S.push(R.thicknessMapUv),S.push(R.combine),S.push(R.fogExp2),S.push(R.sizeAttenuation),S.push(R.morphTargetsCount),S.push(R.morphAttributeCount),S.push(R.numDirLights),S.push(R.numPointLights),S.push(R.numSpotLights),S.push(R.numSpotLightMaps),S.push(R.numHemiLights),S.push(R.numRectAreaLights),S.push(R.numDirLightShadows),S.push(R.numPointLightShadows),S.push(R.numSpotLightShadows),S.push(R.numSpotLightShadowsWithMaps),S.push(R.numLightProbes),S.push(R.shadowMapType),S.push(R.toneMapping),S.push(R.numClippingPlanes),S.push(R.numClipIntersection),S.push(R.depthPacking)}function m(S,R){r.disableAll(),R.instancing&&r.enable(0),R.instancingColor&&r.enable(1),R.instancingMorph&&r.enable(2),R.matcap&&r.enable(3),R.envMap&&r.enable(4),R.normalMapObjectSpace&&r.enable(5),R.normalMapTangentSpace&&r.enable(6),R.clearcoat&&r.enable(7),R.iridescence&&r.enable(8),R.alphaTest&&r.enable(9),R.vertexColors&&r.enable(10),R.vertexAlphas&&r.enable(11),R.vertexUv1s&&r.enable(12),R.vertexUv2s&&r.enable(13),R.vertexUv3s&&r.enable(14),R.vertexTangents&&r.enable(15),R.anisotropy&&r.enable(16),R.alphaHash&&r.enable(17),R.batching&&r.enable(18),R.dispersion&&r.enable(19),R.batchingColor&&r.enable(20),R.gradientMap&&r.enable(21),R.packedNormalMap&&r.enable(22),R.vertexNormals&&r.enable(23),S.push(r.mask),r.disableAll(),R.fog&&r.enable(0),R.useFog&&r.enable(1),R.flatShading&&r.enable(2),R.logarithmicDepthBuffer&&r.enable(3),R.reversedDepthBuffer&&r.enable(4),R.skinning&&r.enable(5),R.morphTargets&&r.enable(6),R.morphNormals&&r.enable(7),R.morphColors&&r.enable(8),R.premultipliedAlpha&&r.enable(9),R.shadowMapEnabled&&r.enable(10),R.doubleSided&&r.enable(11),R.flipSided&&r.enable(12),R.useDepthPacking&&r.enable(13),R.dithering&&r.enable(14),R.transmission&&r.enable(15),R.sheen&&r.enable(16),R.opaque&&r.enable(17),R.pointsUvs&&r.enable(18),R.decodeVideoTexture&&r.enable(19),R.decodeVideoTextureEmissive&&r.enable(20),R.alphaToCoverage&&r.enable(21),R.numLightProbeGrids>0&&r.enable(22),S.push(r.mask)}function v(S){const R=p[S.type];let N;if(R){const D=zi[R];N=go.clone(D.uniforms)}else N=S.uniforms;return N}function y(S,R){let N=h.get(R);return N!==void 0?++N.usedTimes:(N=new Uw(e,R,S,a),u.push(N),h.set(R,N)),N}function A(S){if(--S.usedTimes===0){const R=u.indexOf(S);u[R]=u[u.length-1],u.pop(),h.delete(S.cacheKey),S.destroy()}}function T(S){o.remove(S)}function C(){o.dispose()}return{getParameters:M,getProgramCacheKey:g,getUniforms:v,acquireProgram:y,releaseProgram:A,releaseShaderCache:T,programs:u,dispose:C}}function Fw(){let e=new WeakMap;function t(r){return e.has(r)}function n(r){let o=e.get(r);return o===void 0&&(o={},e.set(r,o)),o}function i(r){e.delete(r)}function a(r,o,l){e.get(r)[o]=l}function s(){e=new WeakMap}return{has:t,get:n,remove:i,update:a,dispose:s}}function Bw(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function Iv(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function zv(){const e=[];let t=0;const n=[],i=[],a=[];function s(){t=0,n.length=0,i.length=0,a.length=0}function r(c){let p=0;return c.isInstancedMesh&&(p+=2),c.isSkinnedMesh&&(p+=1),p}function o(c,p,_,M,g,f){let m=e[t];return m===void 0?(m={id:c.id,object:c,geometry:p,material:_,materialVariant:r(c),groupOrder:M,renderOrder:c.renderOrder,z:g,group:f},e[t]=m):(m.id=c.id,m.object=c,m.geometry=p,m.material=_,m.materialVariant=r(c),m.groupOrder=M,m.renderOrder=c.renderOrder,m.z=g,m.group=f),t++,m}function l(c,p,_,M,g,f){const m=o(c,p,_,M,g,f);_.transmission>0?i.push(m):_.transparent===!0?a.push(m):n.push(m)}function u(c,p,_,M,g,f){const m=o(c,p,_,M,g,f);_.transmission>0?i.unshift(m):_.transparent===!0?a.unshift(m):n.unshift(m)}function h(c,p){n.length>1&&n.sort(c||Bw),i.length>1&&i.sort(p||Iv),a.length>1&&a.sort(p||Iv)}function d(){for(let c=t,p=e.length;c<p;c++){const _=e[c];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:a,init:s,push:l,unshift:u,finish:d,sort:h}}function Hw(){let e=new WeakMap;function t(i,a){const s=e.get(i);let r;return s===void 0?(r=new zv,e.set(i,[r])):a>=s.length?(r=new zv,s.push(r)):r=s[a],r}function n(){e=new WeakMap}return{get:t,dispose:n}}function Gw(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new O,color:new qt};break;case"SpotLight":n={position:new O,direction:new O,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new O,color:new qt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new O,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":n={color:new qt,position:new O,halfWidth:new O,halfHeight:new O};break}return e[t.id]=n,n}}}function Vw(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}let Xw=0;function kw(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Yw(e){const t=new Gw,n=Vw(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new O);const a=new O,s=new Pe,r=new Pe;function o(u){let h=0,d=0,c=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let p=0,_=0,M=0,g=0,f=0,m=0,v=0,y=0,A=0,T=0,C=0;u.sort(kw);for(let R=0,N=u.length;R<N;R++){const D=u[R],B=D.color,j=D.intensity,W=D.distance;let z=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ks?z=D.shadow.map.texture:z=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=B.r*j,d+=B.g*j,c+=B.b*j;else if(D.isLightProbe){for(let w=0;w<9;w++)i.probe[w].addScaledVector(D.sh.coefficients[w],j);C++}else if(D.isDirectionalLight){const w=t.get(D);if(w.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const P=D.shadow,Y=n.get(D);Y.shadowIntensity=P.intensity,Y.shadowBias=P.bias,Y.shadowNormalBias=P.normalBias,Y.shadowRadius=P.radius,Y.shadowMapSize=P.mapSize,i.directionalShadow[p]=Y,i.directionalShadowMap[p]=z,i.directionalShadowMatrix[p]=D.shadow.matrix,m++}i.directional[p]=w,p++}else if(D.isSpotLight){const w=t.get(D);w.position.setFromMatrixPosition(D.matrixWorld),w.color.copy(B).multiplyScalar(j),w.distance=W,w.coneCos=Math.cos(D.angle),w.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),w.decay=D.decay,i.spot[M]=w;const P=D.shadow;if(D.map&&(i.spotLightMap[A]=D.map,A++,P.updateMatrices(D),D.castShadow&&T++),i.spotLightMatrix[M]=P.matrix,D.castShadow){const Y=n.get(D);Y.shadowIntensity=P.intensity,Y.shadowBias=P.bias,Y.shadowNormalBias=P.normalBias,Y.shadowRadius=P.radius,Y.shadowMapSize=P.mapSize,i.spotShadow[M]=Y,i.spotShadowMap[M]=z,y++}M++}else if(D.isRectAreaLight){const w=t.get(D);w.color.copy(B).multiplyScalar(j),w.halfWidth.set(D.width*.5,0,0),w.halfHeight.set(0,D.height*.5,0),i.rectArea[g]=w,g++}else if(D.isPointLight){const w=t.get(D);if(w.color.copy(D.color).multiplyScalar(D.intensity),w.distance=D.distance,w.decay=D.decay,D.castShadow){const P=D.shadow,Y=n.get(D);Y.shadowIntensity=P.intensity,Y.shadowBias=P.bias,Y.shadowNormalBias=P.normalBias,Y.shadowRadius=P.radius,Y.shadowMapSize=P.mapSize,Y.shadowCameraNear=P.camera.near,Y.shadowCameraFar=P.camera.far,i.pointShadow[_]=Y,i.pointShadowMap[_]=z,i.pointShadowMatrix[_]=D.shadow.matrix,v++}i.point[_]=w,_++}else if(D.isHemisphereLight){const w=t.get(D);w.skyColor.copy(D.color).multiplyScalar(j),w.groundColor.copy(D.groundColor).multiplyScalar(j),i.hemi[f]=w,f++}}g>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ft.LTC_FLOAT_1,i.rectAreaLTC2=ft.LTC_FLOAT_2):(i.rectAreaLTC1=ft.LTC_HALF_1,i.rectAreaLTC2=ft.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=c;const S=i.hash;(S.directionalLength!==p||S.pointLength!==_||S.spotLength!==M||S.rectAreaLength!==g||S.hemiLength!==f||S.numDirectionalShadows!==m||S.numPointShadows!==v||S.numSpotShadows!==y||S.numSpotMaps!==A||S.numLightProbes!==C)&&(i.directional.length=p,i.spot.length=M,i.rectArea.length=g,i.point.length=_,i.hemi.length=f,i.directionalShadow.length=m,i.directionalShadowMap.length=m,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=m,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+A-T,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=C,S.directionalLength=p,S.pointLength=_,S.spotLength=M,S.rectAreaLength=g,S.hemiLength=f,S.numDirectionalShadows=m,S.numPointShadows=v,S.numSpotShadows=y,S.numSpotMaps=A,S.numLightProbes=C,i.version=Xw++)}function l(u,h){let d=0,c=0,p=0,_=0,M=0;const g=h.matrixWorldInverse;for(let f=0,m=u.length;f<m;f++){const v=u[f];if(v.isDirectionalLight){const y=i.directional[d];y.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(a),y.direction.transformDirection(g),d++}else if(v.isSpotLight){const y=i.spot[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(a),y.direction.transformDirection(g),p++}else if(v.isRectAreaLight){const y=i.rectArea[_];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),r.identity(),s.copy(v.matrixWorld),s.premultiply(g),r.extractRotation(s),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),_++}else if(v.isPointLight){const y=i.point[c];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),c++}else if(v.isHemisphereLight){const y=i.hemi[M];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(g),M++}}}return{setup:o,setupView:l,state:i}}function Fv(e){const t=new Yw(e),n=[],i=[],a=[];function s(c){d.camera=c,n.length=0,i.length=0,a.length=0}function r(c){n.push(c)}function o(c){i.push(c)}function l(c){a.push(c)}function u(){t.setup(n)}function h(c){t.setupView(n,c)}const d={lightsArray:n,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:u,setupLightsView:h,pushLight:r,pushShadow:o,pushLightProbeGrid:l}}function qw(e){let t=new WeakMap;function n(a,s=0){const r=t.get(a);let o;return r===void 0?(o=new Fv(e),t.set(a,[o])):s>=r.length?(o=new Fv(e),r.push(o)):o=r[s],o}function i(){t=new WeakMap}return{get:n,dispose:i}}const jw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ww=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Zw=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Kw=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Bv=new Pe,Vo=new O,Xh=new O;function Qw(e,t,n){let i=new bM;const a=new At,s=new At,r=new Be,o=new oR,l=new lR,u={},h=n.maxTextureSize,d={[ps]:zn,[zn]:ps,[fa]:fa},c=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:jw,fragmentShader:Ww}),p=c.clone();p.defines.HORIZONTAL_PASS=1;const _=new ii;_.setAttribute("position",new Zi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Ji(_,c),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cc;let f=this.type;this.render=function(T,C,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===L1&&(Rt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=cc);const R=e.getRenderTarget(),N=e.getActiveCubeFace(),D=e.getActiveMipmapLevel(),B=e.state;B.setBlending(ji),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const j=f!==this.type;j&&C.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(z=>z.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,z=T.length;W<z;W++){const w=T[W],P=w.shadow;if(P===void 0){Rt("WebGLShadowMap:",w,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;a.copy(P.mapSize);const Y=P.getFrameExtents();a.multiply(Y),s.copy(P.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(s.x=Math.floor(h/Y.x),a.x=s.x*Y.x,P.mapSize.x=s.x),a.y>h&&(s.y=Math.floor(h/Y.y),a.y=s.y*Y.y,P.mapSize.y=s.y));const J=e.state.buffers.depth.getReversed();if(P.camera._reversedDepth=J,P.map===null||j===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===Wo){if(w.isPointLight){Rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new Rn(a.x,a.y,{format:Ks,type:Fn,minFilter:_n,magFilter:_n,generateMipmaps:!1}),P.map.texture.name=w.name+".shadowMap",P.map.depthTexture=new po(a.x,a.y,Xi),P.map.depthTexture.name=w.name+".shadowMapDepth",P.map.depthTexture.format=Ea,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=ln,P.map.depthTexture.magFilter=ln}else w.isPointLight?(P.map=new UM(a.x),P.map.depthTexture=new iR(a.x,Qi)):(P.map=new Rn(a.x,a.y),P.map.depthTexture=new po(a.x,a.y,Qi)),P.map.depthTexture.name=w.name+".shadowMap",P.map.depthTexture.format=Ea,this.type===cc?(P.map.depthTexture.compareFunction=J?yg:Sg,P.map.depthTexture.minFilter=_n,P.map.depthTexture.magFilter=_n):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=ln,P.map.depthTexture.magFilter=ln);P.camera.updateProjectionMatrix()}const nt=P.map.isWebGLCubeRenderTarget?6:1;for(let gt=0;gt<nt;gt++){if(P.map.isWebGLCubeRenderTarget)e.setRenderTarget(P.map,gt),e.clear();else{gt===0&&(e.setRenderTarget(P.map),e.clear());const yt=P.getViewport(gt);r.set(s.x*yt.x,s.y*yt.y,s.x*yt.z,s.y*yt.w),B.viewport(r)}if(w.isPointLight){const yt=P.camera,Ht=P.matrix,Vt=w.distance||yt.far;Vt!==yt.far&&(yt.far=Vt,yt.updateProjectionMatrix()),Vo.setFromMatrixPosition(w.matrixWorld),yt.position.copy(Vo),Xh.copy(yt.position),Xh.add(Zw[gt]),yt.up.copy(Kw[gt]),yt.lookAt(Xh),yt.updateMatrixWorld(),Ht.makeTranslation(-Vo.x,-Vo.y,-Vo.z),Bv.multiplyMatrices(yt.projectionMatrix,yt.matrixWorldInverse),P._frustum.setFromProjectionMatrix(Bv,yt.coordinateSystem,yt.reversedDepth)}else P.updateMatrices(w);i=P.getFrustum(),y(C,S,P.camera,w,this.type)}P.isPointLightShadow!==!0&&this.type===Wo&&m(P,S),P.needsUpdate=!1}f=this.type,g.needsUpdate=!1,e.setRenderTarget(R,N,D)};function m(T,C){const S=t.update(M);c.defines.VSM_SAMPLES!==T.blurSamples&&(c.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,c.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Rn(a.x,a.y,{format:Ks,type:Fn})),c.uniforms.shadow_pass.value=T.map.depthTexture,c.uniforms.resolution.value=T.mapSize,c.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(C,null,S,c,M,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(C,null,S,p,M,null)}function v(T,C,S,R){let N=null;const D=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)N=D;else if(N=S.isPointLight===!0?l:o,e.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const B=N.uuid,j=C.uuid;let W=u[B];W===void 0&&(W={},u[B]=W);let z=W[j];z===void 0&&(z=N.clone(),W[j]=z,C.addEventListener("dispose",A)),N=z}if(N.visible=C.visible,N.wireframe=C.wireframe,R===Wo?N.side=C.shadowSide!==null?C.shadowSide:C.side:N.side=C.shadowSide!==null?C.shadowSide:d[C.side],N.alphaMap=C.alphaMap,N.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,N.map=C.map,N.clipShadows=C.clipShadows,N.clippingPlanes=C.clippingPlanes,N.clipIntersection=C.clipIntersection,N.displacementMap=C.displacementMap,N.displacementScale=C.displacementScale,N.displacementBias=C.displacementBias,N.wireframeLinewidth=C.wireframeLinewidth,N.linewidth=C.linewidth,S.isPointLight===!0&&N.isMeshDistanceMaterial===!0){const B=e.properties.get(N);B.light=S}return N}function y(T,C,S,R,N){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&N===Wo)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);const j=t.update(T),W=T.material;if(Array.isArray(W)){const z=j.groups;for(let w=0,P=z.length;w<P;w++){const Y=z[w],J=W[Y.materialIndex];if(J&&J.visible){const nt=v(T,J,R,N);T.onBeforeShadow(e,T,C,S,j,nt,Y),e.renderBufferDirect(S,null,j,nt,T,Y),T.onAfterShadow(e,T,C,S,j,nt,Y)}}}else if(W.visible){const z=v(T,W,R,N);T.onBeforeShadow(e,T,C,S,j,z,null),e.renderBufferDirect(S,null,j,z,T,null),T.onAfterShadow(e,T,C,S,j,z,null)}}const B=T.children;for(let j=0,W=B.length;j<W;j++)y(B[j],C,S,R,N)}function A(T){T.target.removeEventListener("dispose",A);for(const S in u){const R=u[S],N=T.target.uuid;N in R&&(R[N].dispose(),delete R[N])}}}function Jw(e,t){function n(){let U=!1;const ot=new Be;let Z=null;const _t=new Be(0,0,0,0);return{setMask:function(ut){Z!==ut&&!U&&(e.colorMask(ut,ut,ut,ut),Z=ut)},setLocked:function(ut){U=ut},setClear:function(ut,tt,Et,It,Ie){Ie===!0&&(ut*=It,tt*=It,Et*=It),ot.set(ut,tt,Et,It),_t.equals(ot)===!1&&(e.clearColor(ut,tt,Et,It),_t.copy(ot))},reset:function(){U=!1,Z=null,_t.set(-1,0,0,0)}}}function i(){let U=!1,ot=!1,Z=null,_t=null,ut=null;return{setReversed:function(tt){if(ot!==tt){const Et=t.get("EXT_clip_control");tt?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT),ot=tt;const It=ut;ut=null,this.setClear(It)}},getReversed:function(){return ot},setTest:function(tt){tt?it(e.DEPTH_TEST):Ct(e.DEPTH_TEST)},setMask:function(tt){Z!==tt&&!U&&(e.depthMask(tt),Z=tt)},setFunc:function(tt){if(ot&&(tt=hA[tt]),_t!==tt){switch(tt){case lp:e.depthFunc(e.NEVER);break;case up:e.depthFunc(e.ALWAYS);break;case cp:e.depthFunc(e.LESS);break;case fo:e.depthFunc(e.LEQUAL);break;case fp:e.depthFunc(e.EQUAL);break;case hp:e.depthFunc(e.GEQUAL);break;case dp:e.depthFunc(e.GREATER);break;case pp:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}_t=tt}},setLocked:function(tt){U=tt},setClear:function(tt){ut!==tt&&(ut=tt,ot&&(tt=1-tt),e.clearDepth(tt))},reset:function(){U=!1,Z=null,_t=null,ut=null,ot=!1}}}function a(){let U=!1,ot=null,Z=null,_t=null,ut=null,tt=null,Et=null,It=null,Ie=null;return{setTest:function(he){U||(he?it(e.STENCIL_TEST):Ct(e.STENCIL_TEST))},setMask:function(he){ot!==he&&!U&&(e.stencilMask(he),ot=he)},setFunc:function(he,ea,wi){(Z!==he||_t!==ea||ut!==wi)&&(e.stencilFunc(he,ea,wi),Z=he,_t=ea,ut=wi)},setOp:function(he,ea,wi){(tt!==he||Et!==ea||It!==wi)&&(e.stencilOp(he,ea,wi),tt=he,Et=ea,It=wi)},setLocked:function(he){U=he},setClear:function(he){Ie!==he&&(e.clearStencil(he),Ie=he)},reset:function(){U=!1,ot=null,Z=null,_t=null,ut=null,tt=null,Et=null,It=null,Ie=null}}}const s=new n,r=new i,o=new a,l=new WeakMap,u=new WeakMap;let h={},d={},c={},p=new WeakMap,_=[],M=null,g=!1,f=null,m=null,v=null,y=null,A=null,T=null,C=null,S=new qt(0,0,0),R=0,N=!1,D=null,B=null,j=null,W=null,z=null;const w=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let P=!1,Y=0;const J=e.getParameter(e.VERSION);J.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(J)[1]),P=Y>=1):J.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),P=Y>=2);let nt=null,gt={};const yt=e.getParameter(e.SCISSOR_BOX),Ht=e.getParameter(e.VIEWPORT),Vt=new Be().fromArray(yt),Nt=new Be().fromArray(Ht);function H(U,ot,Z,_t){const ut=new Uint8Array(4),tt=e.createTexture();e.bindTexture(U,tt),e.texParameteri(U,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(U,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Et=0;Et<Z;Et++)U===e.TEXTURE_3D||U===e.TEXTURE_2D_ARRAY?e.texImage3D(ot,0,e.RGBA,1,1,_t,0,e.RGBA,e.UNSIGNED_BYTE,ut):e.texImage2D(ot+Et,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ut);return tt}const at={};at[e.TEXTURE_2D]=H(e.TEXTURE_2D,e.TEXTURE_2D,1),at[e.TEXTURE_CUBE_MAP]=H(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[e.TEXTURE_2D_ARRAY]=H(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),at[e.TEXTURE_3D]=H(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),it(e.DEPTH_TEST),r.setFunc(fo),Ye(!1),we(L_),it(e.CULL_FACE),Ae(ji);function it(U){h[U]!==!0&&(e.enable(U),h[U]=!0)}function Ct(U){h[U]!==!1&&(e.disable(U),h[U]=!1)}function Ot(U,ot){return c[U]!==ot?(e.bindFramebuffer(U,ot),c[U]=ot,U===e.DRAW_FRAMEBUFFER&&(c[e.FRAMEBUFFER]=ot),U===e.FRAMEBUFFER&&(c[e.DRAW_FRAMEBUFFER]=ot),!0):!1}function wt(U,ot){let Z=_,_t=!1;if(U){Z=p.get(ot),Z===void 0&&(Z=[],p.set(ot,Z));const ut=U.textures;if(Z.length!==ut.length||Z[0]!==e.COLOR_ATTACHMENT0){for(let tt=0,Et=ut.length;tt<Et;tt++)Z[tt]=e.COLOR_ATTACHMENT0+tt;Z.length=ut.length,_t=!0}}else Z[0]!==e.BACK&&(Z[0]=e.BACK,_t=!0);_t&&e.drawBuffers(Z)}function Ce(U){return M!==U?(e.useProgram(U),M=U,!0):!1}const Kt={[ws]:e.FUNC_ADD,[P1]:e.FUNC_SUBTRACT,[I1]:e.FUNC_REVERSE_SUBTRACT};Kt[z1]=e.MIN,Kt[F1]=e.MAX;const fe={[B1]:e.ZERO,[H1]:e.ONE,[G1]:e.SRC_COLOR,[rp]:e.SRC_ALPHA,[j1]:e.SRC_ALPHA_SATURATE,[Y1]:e.DST_COLOR,[X1]:e.DST_ALPHA,[V1]:e.ONE_MINUS_SRC_COLOR,[op]:e.ONE_MINUS_SRC_ALPHA,[q1]:e.ONE_MINUS_DST_COLOR,[k1]:e.ONE_MINUS_DST_ALPHA,[W1]:e.CONSTANT_COLOR,[Z1]:e.ONE_MINUS_CONSTANT_COLOR,[K1]:e.CONSTANT_ALPHA,[Q1]:e.ONE_MINUS_CONSTANT_ALPHA};function Ae(U,ot,Z,_t,ut,tt,Et,It,Ie,he){if(U===ji){g===!0&&(Ct(e.BLEND),g=!1);return}if(g===!1&&(it(e.BLEND),g=!0),U!==O1){if(U!==f||he!==N){if((m!==ws||A!==ws)&&(e.blendEquation(e.FUNC_ADD),m=ws,A=ws),he)switch(U){case Kr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case qc:e.blendFunc(e.ONE,e.ONE);break;case O_:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case P_:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:te("WebGLState: Invalid blending: ",U);break}else switch(U){case Kr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case qc:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case O_:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case P_:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",U);break}v=null,y=null,T=null,C=null,S.set(0,0,0),R=0,f=U,N=he}return}ut=ut||ot,tt=tt||Z,Et=Et||_t,(ot!==m||ut!==A)&&(e.blendEquationSeparate(Kt[ot],Kt[ut]),m=ot,A=ut),(Z!==v||_t!==y||tt!==T||Et!==C)&&(e.blendFuncSeparate(fe[Z],fe[_t],fe[tt],fe[Et]),v=Z,y=_t,T=tt,C=Et),(It.equals(S)===!1||Ie!==R)&&(e.blendColor(It.r,It.g,It.b,Ie),S.copy(It),R=Ie),f=U,N=!1}function jt(U,ot){U.side===fa?Ct(e.CULL_FACE):it(e.CULL_FACE);let Z=U.side===zn;ot&&(Z=!Z),Ye(Z),U.blending===Kr&&U.transparent===!1?Ae(ji):Ae(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),s.setMask(U.colorWrite);const _t=U.stencilWrite;o.setTest(_t),_t&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),L(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?it(e.SAMPLE_ALPHA_TO_COVERAGE):Ct(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(U){D!==U&&(U?e.frontFace(e.CW):e.frontFace(e.CCW),D=U)}function we(U){U!==N1?(it(e.CULL_FACE),U!==B&&(U===L_?e.cullFace(e.BACK):U===U1?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ct(e.CULL_FACE),B=U}function Vn(U){U!==j&&(P&&e.lineWidth(U),j=U)}function L(U,ot,Z){U?(it(e.POLYGON_OFFSET_FILL),(W!==ot||z!==Z)&&(W=ot,z=Z,r.getReversed()&&(ot=-ot),e.polygonOffset(ot,Z))):Ct(e.POLYGON_OFFSET_FILL)}function qe(U){U?it(e.SCISSOR_TEST):Ct(e.SCISSOR_TEST)}function Qt(U){U===void 0&&(U=e.TEXTURE0+w-1),nt!==U&&(e.activeTexture(U),nt=U)}function Se(U,ot,Z){Z===void 0&&(nt===null?Z=e.TEXTURE0+w-1:Z=nt);let _t=gt[Z];_t===void 0&&(_t={type:void 0,texture:void 0},gt[Z]=_t),(_t.type!==U||_t.texture!==ot)&&(nt!==Z&&(e.activeTexture(Z),nt=Z),e.bindTexture(U,ot||at[U]),_t.type=U,_t.texture=ot)}function ht(){const U=gt[nt];U!==void 0&&U.type!==void 0&&(e.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Ne(){try{e.compressedTexImage2D(...arguments)}catch(U){te("WebGLState:",U)}}function b(){try{e.compressedTexImage3D(...arguments)}catch(U){te("WebGLState:",U)}}function x(){try{e.texSubImage2D(...arguments)}catch(U){te("WebGLState:",U)}}function F(){try{e.texSubImage3D(...arguments)}catch(U){te("WebGLState:",U)}}function Q(){try{e.compressedTexSubImage2D(...arguments)}catch(U){te("WebGLState:",U)}}function et(){try{e.compressedTexSubImage3D(...arguments)}catch(U){te("WebGLState:",U)}}function st(){try{e.texStorage2D(...arguments)}catch(U){te("WebGLState:",U)}}function ct(){try{e.texStorage3D(...arguments)}catch(U){te("WebGLState:",U)}}function q(){try{e.texImage2D(...arguments)}catch(U){te("WebGLState:",U)}}function $(){try{e.texImage3D(...arguments)}catch(U){te("WebGLState:",U)}}function mt(U){return d[U]!==void 0?d[U]:e.getParameter(U)}function xt(U,ot){d[U]!==ot&&(e.pixelStorei(U,ot),d[U]=ot)}function lt(U){Vt.equals(U)===!1&&(e.scissor(U.x,U.y,U.z,U.w),Vt.copy(U))}function rt(U){Nt.equals(U)===!1&&(e.viewport(U.x,U.y,U.z,U.w),Nt.copy(U))}function Lt(U,ot){let Z=u.get(ot);Z===void 0&&(Z=new WeakMap,u.set(ot,Z));let _t=Z.get(U);_t===void 0&&(_t=e.getUniformBlockIndex(ot,U.name),Z.set(U,_t))}function Bt(U,ot){const _t=u.get(ot).get(U);l.get(ot)!==_t&&(e.uniformBlockBinding(ot,_t,U.__bindingPointIndex),l.set(ot,_t))}function ne(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},d={},nt=null,gt={},c={},p=new WeakMap,_=[],M=null,g=!1,f=null,m=null,v=null,y=null,A=null,T=null,C=null,S=new qt(0,0,0),R=0,N=!1,D=null,B=null,j=null,W=null,z=null,Vt.set(0,0,e.canvas.width,e.canvas.height),Nt.set(0,0,e.canvas.width,e.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:it,disable:Ct,bindFramebuffer:Ot,drawBuffers:wt,useProgram:Ce,setBlending:Ae,setMaterial:jt,setFlipSided:Ye,setCullFace:we,setLineWidth:Vn,setPolygonOffset:L,setScissorTest:qe,activeTexture:Qt,bindTexture:Se,unbindTexture:ht,compressedTexImage2D:Ne,compressedTexImage3D:b,texImage2D:q,texImage3D:$,pixelStorei:xt,getParameter:mt,updateUBOMapping:Lt,uniformBlockBinding:Bt,texStorage2D:st,texStorage3D:ct,texSubImage2D:x,texSubImage3D:F,compressedTexSubImage2D:Q,compressedTexSubImage3D:et,scissor:lt,viewport:rt,reset:ne}}function $w(e,t,n,i,a,s,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new At,h=new WeakMap,d=new Set;let c;const p=new WeakMap;let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(b,x){return _?new OffscreenCanvas(b,x):Jc("canvas")}function g(b,x,F){let Q=1;const et=Ne(b);if((et.width>F||et.height>F)&&(Q=F/Math.max(et.width,et.height)),Q<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const st=Math.floor(Q*et.width),ct=Math.floor(Q*et.height);c===void 0&&(c=M(st,ct));const q=x?M(st,ct):c;return q.width=st,q.height=ct,q.getContext("2d").drawImage(b,0,0,st,ct),Rt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+st+"x"+ct+")."),q}else return"data"in b&&Rt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),b;return b}function f(b){return b.generateMipmaps}function m(b){e.generateMipmap(b)}function v(b){return b.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?e.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function y(b,x,F,Q,et,st=!1){if(b!==null){if(e[b]!==void 0)return e[b];Rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let ct;Q&&(ct=t.get("EXT_texture_norm16"),ct||Rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=x;if(x===e.RED&&(F===e.FLOAT&&(q=e.R32F),F===e.HALF_FLOAT&&(q=e.R16F),F===e.UNSIGNED_BYTE&&(q=e.R8),F===e.UNSIGNED_SHORT&&ct&&(q=ct.R16_EXT),F===e.SHORT&&ct&&(q=ct.R16_SNORM_EXT)),x===e.RED_INTEGER&&(F===e.UNSIGNED_BYTE&&(q=e.R8UI),F===e.UNSIGNED_SHORT&&(q=e.R16UI),F===e.UNSIGNED_INT&&(q=e.R32UI),F===e.BYTE&&(q=e.R8I),F===e.SHORT&&(q=e.R16I),F===e.INT&&(q=e.R32I)),x===e.RG&&(F===e.FLOAT&&(q=e.RG32F),F===e.HALF_FLOAT&&(q=e.RG16F),F===e.UNSIGNED_BYTE&&(q=e.RG8),F===e.UNSIGNED_SHORT&&ct&&(q=ct.RG16_EXT),F===e.SHORT&&ct&&(q=ct.RG16_SNORM_EXT)),x===e.RG_INTEGER&&(F===e.UNSIGNED_BYTE&&(q=e.RG8UI),F===e.UNSIGNED_SHORT&&(q=e.RG16UI),F===e.UNSIGNED_INT&&(q=e.RG32UI),F===e.BYTE&&(q=e.RG8I),F===e.SHORT&&(q=e.RG16I),F===e.INT&&(q=e.RG32I)),x===e.RGB_INTEGER&&(F===e.UNSIGNED_BYTE&&(q=e.RGB8UI),F===e.UNSIGNED_SHORT&&(q=e.RGB16UI),F===e.UNSIGNED_INT&&(q=e.RGB32UI),F===e.BYTE&&(q=e.RGB8I),F===e.SHORT&&(q=e.RGB16I),F===e.INT&&(q=e.RGB32I)),x===e.RGBA_INTEGER&&(F===e.UNSIGNED_BYTE&&(q=e.RGBA8UI),F===e.UNSIGNED_SHORT&&(q=e.RGBA16UI),F===e.UNSIGNED_INT&&(q=e.RGBA32UI),F===e.BYTE&&(q=e.RGBA8I),F===e.SHORT&&(q=e.RGBA16I),F===e.INT&&(q=e.RGBA32I)),x===e.RGB&&(F===e.UNSIGNED_SHORT&&ct&&(q=ct.RGB16_EXT),F===e.SHORT&&ct&&(q=ct.RGB16_SNORM_EXT),F===e.UNSIGNED_INT_5_9_9_9_REV&&(q=e.RGB9_E5),F===e.UNSIGNED_INT_10F_11F_11F_REV&&(q=e.R11F_G11F_B10F)),x===e.RGBA){const $=st?Kc:Jt.getTransfer(et);F===e.FLOAT&&(q=e.RGBA32F),F===e.HALF_FLOAT&&(q=e.RGBA16F),F===e.UNSIGNED_BYTE&&(q=$===re?e.SRGB8_ALPHA8:e.RGBA8),F===e.UNSIGNED_SHORT&&ct&&(q=ct.RGBA16_EXT),F===e.SHORT&&ct&&(q=ct.RGBA16_SNORM_EXT),F===e.UNSIGNED_SHORT_4_4_4_4&&(q=e.RGBA4),F===e.UNSIGNED_SHORT_5_5_5_1&&(q=e.RGB5_A1)}return(q===e.R16F||q===e.R32F||q===e.RG16F||q===e.RG32F||q===e.RGBA16F||q===e.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function A(b,x){let F;return b?x===null||x===Qi||x===Dl?F=e.DEPTH24_STENCIL8:x===Xi?F=e.DEPTH32F_STENCIL8:x===wl&&(F=e.DEPTH24_STENCIL8,Rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Qi||x===Dl?F=e.DEPTH_COMPONENT24:x===Xi?F=e.DEPTH_COMPONENT32F:x===wl&&(F=e.DEPTH_COMPONENT16),F}function T(b,x){return f(b)===!0||b.isFramebufferTexture&&b.minFilter!==ln&&b.minFilter!==_n?Math.log2(Math.max(x.width,x.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?x.mipmaps.length:1}function C(b){const x=b.target;x.removeEventListener("dispose",C),R(x),x.isVideoTexture&&h.delete(x),x.isHTMLTexture&&d.delete(x)}function S(b){const x=b.target;x.removeEventListener("dispose",S),D(x)}function R(b){const x=i.get(b);if(x.__webglInit===void 0)return;const F=b.source,Q=p.get(F);if(Q){const et=Q[x.__cacheKey];et.usedTimes--,et.usedTimes===0&&N(b),Object.keys(Q).length===0&&p.delete(F)}i.remove(b)}function N(b){const x=i.get(b);e.deleteTexture(x.__webglTexture);const F=b.source,Q=p.get(F);delete Q[x.__cacheKey],r.memory.textures--}function D(b){const x=i.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),i.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(x.__webglFramebuffer[Q]))for(let et=0;et<x.__webglFramebuffer[Q].length;et++)e.deleteFramebuffer(x.__webglFramebuffer[Q][et]);else e.deleteFramebuffer(x.__webglFramebuffer[Q]);x.__webglDepthbuffer&&e.deleteRenderbuffer(x.__webglDepthbuffer[Q])}else{if(Array.isArray(x.__webglFramebuffer))for(let Q=0;Q<x.__webglFramebuffer.length;Q++)e.deleteFramebuffer(x.__webglFramebuffer[Q]);else e.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&e.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&e.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Q=0;Q<x.__webglColorRenderbuffer.length;Q++)x.__webglColorRenderbuffer[Q]&&e.deleteRenderbuffer(x.__webglColorRenderbuffer[Q]);x.__webglDepthRenderbuffer&&e.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const F=b.textures;for(let Q=0,et=F.length;Q<et;Q++){const st=i.get(F[Q]);st.__webglTexture&&(e.deleteTexture(st.__webglTexture),r.memory.textures--),i.remove(F[Q])}i.remove(b)}let B=0;function j(){B=0}function W(){return B}function z(b){B=b}function w(){const b=B;return b>=a.maxTextures&&Rt("WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+a.maxTextures),B+=1,b}function P(b){const x=[];return x.push(b.wrapS),x.push(b.wrapT),x.push(b.wrapR||0),x.push(b.magFilter),x.push(b.minFilter),x.push(b.anisotropy),x.push(b.internalFormat),x.push(b.format),x.push(b.type),x.push(b.generateMipmaps),x.push(b.premultiplyAlpha),x.push(b.flipY),x.push(b.unpackAlignment),x.push(b.colorSpace),x.join()}function Y(b,x){const F=i.get(b);if(b.isVideoTexture&&Se(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&F.__version!==b.version){const Q=b.image;if(Q===null)Rt("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Rt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ct(F,b,x);return}}else b.isExternalTexture&&(F.__webglTexture=b.sourceTexture?b.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,F.__webglTexture,e.TEXTURE0+x)}function J(b,x){const F=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&F.__version!==b.version){Ct(F,b,x);return}else b.isExternalTexture&&(F.__webglTexture=b.sourceTexture?b.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,F.__webglTexture,e.TEXTURE0+x)}function nt(b,x){const F=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&F.__version!==b.version){Ct(F,b,x);return}n.bindTexture(e.TEXTURE_3D,F.__webglTexture,e.TEXTURE0+x)}function gt(b,x){const F=i.get(b);if(b.isCubeDepthTexture!==!0&&b.version>0&&F.__version!==b.version){Ot(F,b,x);return}n.bindTexture(e.TEXTURE_CUBE_MAP,F.__webglTexture,e.TEXTURE0+x)}const yt={[mp]:e.REPEAT,[da]:e.CLAMP_TO_EDGE,[gp]:e.MIRRORED_REPEAT},Ht={[ln]:e.NEAREST,[tA]:e.NEAREST_MIPMAP_NEAREST,[mu]:e.NEAREST_MIPMAP_LINEAR,[_n]:e.LINEAR,[ph]:e.LINEAR_MIPMAP_NEAREST,[Ls]:e.LINEAR_MIPMAP_LINEAR},Vt={[iA]:e.NEVER,[lA]:e.ALWAYS,[aA]:e.LESS,[Sg]:e.LEQUAL,[sA]:e.EQUAL,[yg]:e.GEQUAL,[rA]:e.GREATER,[oA]:e.NOTEQUAL};function Nt(b,x){if(x.type===Xi&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===_n||x.magFilter===ph||x.magFilter===mu||x.magFilter===Ls||x.minFilter===_n||x.minFilter===ph||x.minFilter===mu||x.minFilter===Ls)&&Rt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(b,e.TEXTURE_WRAP_S,yt[x.wrapS]),e.texParameteri(b,e.TEXTURE_WRAP_T,yt[x.wrapT]),(b===e.TEXTURE_3D||b===e.TEXTURE_2D_ARRAY)&&e.texParameteri(b,e.TEXTURE_WRAP_R,yt[x.wrapR]),e.texParameteri(b,e.TEXTURE_MAG_FILTER,Ht[x.magFilter]),e.texParameteri(b,e.TEXTURE_MIN_FILTER,Ht[x.minFilter]),x.compareFunction&&(e.texParameteri(b,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(b,e.TEXTURE_COMPARE_FUNC,Vt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ln||x.minFilter!==mu&&x.minFilter!==Ls||x.type===Xi&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");e.texParameterf(b,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,a.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function H(b,x){let F=!1;b.__webglInit===void 0&&(b.__webglInit=!0,x.addEventListener("dispose",C));const Q=x.source;let et=p.get(Q);et===void 0&&(et={},p.set(Q,et));const st=P(x);if(st!==b.__cacheKey){et[st]===void 0&&(et[st]={texture:e.createTexture(),usedTimes:0},r.memory.textures++,F=!0),et[st].usedTimes++;const ct=et[b.__cacheKey];ct!==void 0&&(et[b.__cacheKey].usedTimes--,ct.usedTimes===0&&N(x)),b.__cacheKey=st,b.__webglTexture=et[st].texture}return F}function at(b,x,F){return Math.floor(Math.floor(b/F)/x)}function it(b,x,F,Q){const st=b.updateRanges;if(st.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,x.width,x.height,F,Q,x.data);else{st.sort((xt,lt)=>xt.start-lt.start);let ct=0;for(let xt=1;xt<st.length;xt++){const lt=st[ct],rt=st[xt],Lt=lt.start+lt.count,Bt=at(rt.start,x.width,4),ne=at(lt.start,x.width,4);rt.start<=Lt+1&&Bt===ne&&at(rt.start+rt.count-1,x.width,4)===Bt?lt.count=Math.max(lt.count,rt.start+rt.count-lt.start):(++ct,st[ct]=rt)}st.length=ct+1;const q=n.getParameter(e.UNPACK_ROW_LENGTH),$=n.getParameter(e.UNPACK_SKIP_PIXELS),mt=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,x.width);for(let xt=0,lt=st.length;xt<lt;xt++){const rt=st[xt],Lt=Math.floor(rt.start/4),Bt=Math.ceil(rt.count/4),ne=Lt%x.width,U=Math.floor(Lt/x.width),ot=Bt,Z=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,ne),n.pixelStorei(e.UNPACK_SKIP_ROWS,U),n.texSubImage2D(e.TEXTURE_2D,0,ne,U,ot,Z,F,Q,x.data)}b.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,q),n.pixelStorei(e.UNPACK_SKIP_PIXELS,$),n.pixelStorei(e.UNPACK_SKIP_ROWS,mt)}}function Ct(b,x,F){let Q=e.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Q=e.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Q=e.TEXTURE_3D);const et=H(b,x),st=x.source;n.bindTexture(Q,b.__webglTexture,e.TEXTURE0+F);const ct=i.get(st);if(st.version!==ct.__version||et===!0){if(n.activeTexture(e.TEXTURE0+F),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){const Z=Jt.getPrimaries(Jt.workingColorSpace),_t=x.colorSpace===Ya?null:Jt.getPrimaries(x.colorSpace),ut=x.colorSpace===Ya||Z===_t?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut)}n.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment);let $=g(x.image,!1,a.maxTextureSize);$=ht(x,$);const mt=s.convert(x.format,x.colorSpace),xt=s.convert(x.type);let lt=y(x.internalFormat,mt,xt,x.normalized,x.colorSpace,x.isVideoTexture);Nt(Q,x);let rt;const Lt=x.mipmaps,Bt=x.isVideoTexture!==!0,ne=ct.__version===void 0||et===!0,U=st.dataReady,ot=T(x,$);if(x.isDepthTexture)lt=A(x.format===Os,x.type),ne&&(Bt?n.texStorage2D(e.TEXTURE_2D,1,lt,$.width,$.height):n.texImage2D(e.TEXTURE_2D,0,lt,$.width,$.height,0,mt,xt,null));else if(x.isDataTexture)if(Lt.length>0){Bt&&ne&&n.texStorage2D(e.TEXTURE_2D,ot,lt,Lt[0].width,Lt[0].height);for(let Z=0,_t=Lt.length;Z<_t;Z++)rt=Lt[Z],Bt?U&&n.texSubImage2D(e.TEXTURE_2D,Z,0,0,rt.width,rt.height,mt,xt,rt.data):n.texImage2D(e.TEXTURE_2D,Z,lt,rt.width,rt.height,0,mt,xt,rt.data);x.generateMipmaps=!1}else Bt?(ne&&n.texStorage2D(e.TEXTURE_2D,ot,lt,$.width,$.height),U&&it(x,$,mt,xt)):n.texImage2D(e.TEXTURE_2D,0,lt,$.width,$.height,0,mt,xt,$.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Bt&&ne&&n.texStorage3D(e.TEXTURE_2D_ARRAY,ot,lt,Lt[0].width,Lt[0].height,$.depth);for(let Z=0,_t=Lt.length;Z<_t;Z++)if(rt=Lt[Z],x.format!==Ai)if(mt!==null)if(Bt){if(U)if(x.layerUpdates.size>0){const ut=gv(rt.width,rt.height,x.format,x.type);for(const tt of x.layerUpdates){const Et=rt.data.subarray(tt*ut/rt.data.BYTES_PER_ELEMENT,(tt+1)*ut/rt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,tt,rt.width,rt.height,1,mt,Et)}x.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,rt.width,rt.height,$.depth,mt,rt.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Z,lt,rt.width,rt.height,$.depth,0,rt.data,0,0);else Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?U&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,rt.width,rt.height,$.depth,mt,xt,rt.data):n.texImage3D(e.TEXTURE_2D_ARRAY,Z,lt,rt.width,rt.height,$.depth,0,mt,xt,rt.data)}else{Bt&&ne&&n.texStorage2D(e.TEXTURE_2D,ot,lt,Lt[0].width,Lt[0].height);for(let Z=0,_t=Lt.length;Z<_t;Z++)rt=Lt[Z],x.format!==Ai?mt!==null?Bt?U&&n.compressedTexSubImage2D(e.TEXTURE_2D,Z,0,0,rt.width,rt.height,mt,rt.data):n.compressedTexImage2D(e.TEXTURE_2D,Z,lt,rt.width,rt.height,0,rt.data):Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?U&&n.texSubImage2D(e.TEXTURE_2D,Z,0,0,rt.width,rt.height,mt,xt,rt.data):n.texImage2D(e.TEXTURE_2D,Z,lt,rt.width,rt.height,0,mt,xt,rt.data)}else if(x.isDataArrayTexture)if(Bt){if(ne&&n.texStorage3D(e.TEXTURE_2D_ARRAY,ot,lt,$.width,$.height,$.depth),U)if(x.layerUpdates.size>0){const Z=gv($.width,$.height,x.format,x.type);for(const _t of x.layerUpdates){const ut=$.data.subarray(_t*Z/$.data.BYTES_PER_ELEMENT,(_t+1)*Z/$.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,_t,$.width,$.height,1,mt,xt,ut)}x.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,mt,xt,$.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,lt,$.width,$.height,$.depth,0,mt,xt,$.data);else if(x.isData3DTexture)Bt?(ne&&n.texStorage3D(e.TEXTURE_3D,ot,lt,$.width,$.height,$.depth),U&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,mt,xt,$.data)):n.texImage3D(e.TEXTURE_3D,0,lt,$.width,$.height,$.depth,0,mt,xt,$.data);else if(x.isFramebufferTexture){if(ne)if(Bt)n.texStorage2D(e.TEXTURE_2D,ot,lt,$.width,$.height);else{let Z=$.width,_t=$.height;for(let ut=0;ut<ot;ut++)n.texImage2D(e.TEXTURE_2D,ut,lt,Z,_t,0,mt,xt,null),Z>>=1,_t>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in e){const Z=e.canvas;if(Z.hasAttribute("layoutsubtree")||Z.setAttribute("layoutsubtree","true"),$.parentNode!==Z){Z.appendChild($),d.add(x),Z.onpaint=It=>{const Ie=It.changedElements;for(const he of d)Ie.includes(he.image)&&(he.needsUpdate=!0)},Z.requestPaint();return}const _t=0,ut=e.RGBA,tt=e.RGBA,Et=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,_t,ut,tt,Et,$),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(Lt.length>0){if(Bt&&ne){const Z=Ne(Lt[0]);n.texStorage2D(e.TEXTURE_2D,ot,lt,Z.width,Z.height)}for(let Z=0,_t=Lt.length;Z<_t;Z++)rt=Lt[Z],Bt?U&&n.texSubImage2D(e.TEXTURE_2D,Z,0,0,mt,xt,rt):n.texImage2D(e.TEXTURE_2D,Z,lt,mt,xt,rt);x.generateMipmaps=!1}else if(Bt){if(ne){const Z=Ne($);n.texStorage2D(e.TEXTURE_2D,ot,lt,Z.width,Z.height)}U&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,mt,xt,$)}else n.texImage2D(e.TEXTURE_2D,0,lt,mt,xt,$);f(x)&&m(Q),ct.__version=st.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function Ot(b,x,F){if(x.image.length!==6)return;const Q=H(b,x),et=x.source;n.bindTexture(e.TEXTURE_CUBE_MAP,b.__webglTexture,e.TEXTURE0+F);const st=i.get(et);if(et.version!==st.__version||Q===!0){n.activeTexture(e.TEXTURE0+F);const ct=Jt.getPrimaries(Jt.workingColorSpace),q=x.colorSpace===Ya?null:Jt.getPrimaries(x.colorSpace),$=x.colorSpace===Ya||ct===q?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);const mt=x.isCompressedTexture||x.image[0].isCompressedTexture,xt=x.image[0]&&x.image[0].isDataTexture,lt=[];for(let tt=0;tt<6;tt++)!mt&&!xt?lt[tt]=g(x.image[tt],!0,a.maxCubemapSize):lt[tt]=xt?x.image[tt].image:x.image[tt],lt[tt]=ht(x,lt[tt]);const rt=lt[0],Lt=s.convert(x.format,x.colorSpace),Bt=s.convert(x.type),ne=y(x.internalFormat,Lt,Bt,x.normalized,x.colorSpace),U=x.isVideoTexture!==!0,ot=st.__version===void 0||Q===!0,Z=et.dataReady;let _t=T(x,rt);Nt(e.TEXTURE_CUBE_MAP,x);let ut;if(mt){U&&ot&&n.texStorage2D(e.TEXTURE_CUBE_MAP,_t,ne,rt.width,rt.height);for(let tt=0;tt<6;tt++){ut=lt[tt].mipmaps;for(let Et=0;Et<ut.length;Et++){const It=ut[Et];x.format!==Ai?Lt!==null?U?Z&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et,0,0,It.width,It.height,Lt,It.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et,ne,It.width,It.height,0,It.data):Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?Z&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et,0,0,It.width,It.height,Lt,Bt,It.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et,ne,It.width,It.height,0,Lt,Bt,It.data)}}}else{if(ut=x.mipmaps,U&&ot){ut.length>0&&_t++;const tt=Ne(lt[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,_t,ne,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(xt){U?Z&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,lt[tt].width,lt[tt].height,Lt,Bt,lt[tt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ne,lt[tt].width,lt[tt].height,0,Lt,Bt,lt[tt].data);for(let Et=0;Et<ut.length;Et++){const Ie=ut[Et].image[tt].image;U?Z&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et+1,0,0,Ie.width,Ie.height,Lt,Bt,Ie.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et+1,ne,Ie.width,Ie.height,0,Lt,Bt,Ie.data)}}else{U?Z&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Lt,Bt,lt[tt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ne,Lt,Bt,lt[tt]);for(let Et=0;Et<ut.length;Et++){const It=ut[Et];U?Z&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et+1,0,0,Lt,Bt,It.image[tt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et+1,ne,Lt,Bt,It.image[tt])}}}f(x)&&m(e.TEXTURE_CUBE_MAP),st.__version=et.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function wt(b,x,F,Q,et,st){const ct=s.convert(F.format,F.colorSpace),q=s.convert(F.type),$=y(F.internalFormat,ct,q,F.normalized,F.colorSpace),mt=i.get(x),xt=i.get(F);if(xt.__renderTarget=x,!mt.__hasExternalTextures){const lt=Math.max(1,x.width>>st),rt=Math.max(1,x.height>>st);et===e.TEXTURE_3D||et===e.TEXTURE_2D_ARRAY?n.texImage3D(et,st,$,lt,rt,x.depth,0,ct,q,null):n.texImage2D(et,st,$,lt,rt,0,ct,q,null)}n.bindFramebuffer(e.FRAMEBUFFER,b),Qt(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Q,et,xt.__webglTexture,0,qe(x)):(et===e.TEXTURE_2D||et>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Q,et,xt.__webglTexture,st),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ce(b,x,F){if(e.bindRenderbuffer(e.RENDERBUFFER,b),x.depthBuffer){const Q=x.depthTexture,et=Q&&Q.isDepthTexture?Q.type:null,st=A(x.stencilBuffer,et),ct=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Qt(x)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,qe(x),st,x.width,x.height):F?e.renderbufferStorageMultisample(e.RENDERBUFFER,qe(x),st,x.width,x.height):e.renderbufferStorage(e.RENDERBUFFER,st,x.width,x.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ct,e.RENDERBUFFER,b)}else{const Q=x.textures;for(let et=0;et<Q.length;et++){const st=Q[et],ct=s.convert(st.format,st.colorSpace),q=s.convert(st.type),$=y(st.internalFormat,ct,q,st.normalized,st.colorSpace);Qt(x)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,qe(x),$,x.width,x.height):F?e.renderbufferStorageMultisample(e.RENDERBUFFER,qe(x),$,x.width,x.height):e.renderbufferStorage(e.RENDERBUFFER,$,x.width,x.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Kt(b,x,F){const Q=x.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,b),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const et=i.get(x.depthTexture);if(et.__renderTarget=x,(!et.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Q){if(et.__webglInit===void 0&&(et.__webglInit=!0,x.depthTexture.addEventListener("dispose",C)),et.__webglTexture===void 0){et.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,et.__webglTexture),Nt(e.TEXTURE_CUBE_MAP,x.depthTexture);const mt=s.convert(x.depthTexture.format),xt=s.convert(x.depthTexture.type);let lt;x.depthTexture.format===Ea?lt=e.DEPTH_COMPONENT24:x.depthTexture.format===Os&&(lt=e.DEPTH24_STENCIL8);for(let rt=0;rt<6;rt++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,lt,x.width,x.height,0,mt,xt,null)}}else Y(x.depthTexture,0);const st=et.__webglTexture,ct=qe(x),q=Q?e.TEXTURE_CUBE_MAP_POSITIVE_X+F:e.TEXTURE_2D,$=x.depthTexture.format===Os?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(x.depthTexture.format===Ea)Qt(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,$,q,st,0,ct):e.framebufferTexture2D(e.FRAMEBUFFER,$,q,st,0);else if(x.depthTexture.format===Os)Qt(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,$,q,st,0,ct):e.framebufferTexture2D(e.FRAMEBUFFER,$,q,st,0);else throw new Error("Unknown depthTexture format")}function fe(b){const x=i.get(b),F=b.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==b.depthTexture){const Q=b.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Q){const et=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Q.removeEventListener("dispose",et)};Q.addEventListener("dispose",et),x.__depthDisposeCallback=et}x.__boundDepthTexture=Q}if(b.depthTexture&&!x.__autoAllocateDepthBuffer)if(F)for(let Q=0;Q<6;Q++)Kt(x.__webglFramebuffer[Q],b,Q);else{const Q=b.texture.mipmaps;Q&&Q.length>0?Kt(x.__webglFramebuffer[0],b,0):Kt(x.__webglFramebuffer,b,0)}else if(F){x.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(n.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[Q]),x.__webglDepthbuffer[Q]===void 0)x.__webglDepthbuffer[Q]=e.createRenderbuffer(),Ce(x.__webglDepthbuffer[Q],b,!1);else{const et=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,st=x.__webglDepthbuffer[Q];e.bindRenderbuffer(e.RENDERBUFFER,st),e.framebufferRenderbuffer(e.FRAMEBUFFER,et,e.RENDERBUFFER,st)}}else{const Q=b.texture.mipmaps;if(Q&&Q.length>0?n.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=e.createRenderbuffer(),Ce(x.__webglDepthbuffer,b,!1);else{const et=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,st=x.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,st),e.framebufferRenderbuffer(e.FRAMEBUFFER,et,e.RENDERBUFFER,st)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ae(b,x,F){const Q=i.get(b);x!==void 0&&wt(Q.__webglFramebuffer,b,b.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),F!==void 0&&fe(b)}function jt(b){const x=b.texture,F=i.get(b),Q=i.get(x);b.addEventListener("dispose",S);const et=b.textures,st=b.isWebGLCubeRenderTarget===!0,ct=et.length>1;if(ct||(Q.__webglTexture===void 0&&(Q.__webglTexture=e.createTexture()),Q.__version=x.version,r.memory.textures++),st){F.__webglFramebuffer=[];for(let q=0;q<6;q++)if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer[q]=[];for(let $=0;$<x.mipmaps.length;$++)F.__webglFramebuffer[q][$]=e.createFramebuffer()}else F.__webglFramebuffer[q]=e.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer=[];for(let q=0;q<x.mipmaps.length;q++)F.__webglFramebuffer[q]=e.createFramebuffer()}else F.__webglFramebuffer=e.createFramebuffer();if(ct)for(let q=0,$=et.length;q<$;q++){const mt=i.get(et[q]);mt.__webglTexture===void 0&&(mt.__webglTexture=e.createTexture(),r.memory.textures++)}if(b.samples>0&&Qt(b)===!1){F.__webglMultisampledFramebuffer=e.createFramebuffer(),F.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let q=0;q<et.length;q++){const $=et[q];F.__webglColorRenderbuffer[q]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,F.__webglColorRenderbuffer[q]);const mt=s.convert($.format,$.colorSpace),xt=s.convert($.type),lt=y($.internalFormat,mt,xt,$.normalized,$.colorSpace,b.isXRRenderTarget===!0),rt=qe(b);e.renderbufferStorageMultisample(e.RENDERBUFFER,rt,lt,b.width,b.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+q,e.RENDERBUFFER,F.__webglColorRenderbuffer[q])}e.bindRenderbuffer(e.RENDERBUFFER,null),b.depthBuffer&&(F.__webglDepthRenderbuffer=e.createRenderbuffer(),Ce(F.__webglDepthRenderbuffer,b,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(st){n.bindTexture(e.TEXTURE_CUBE_MAP,Q.__webglTexture),Nt(e.TEXTURE_CUBE_MAP,x);for(let q=0;q<6;q++)if(x.mipmaps&&x.mipmaps.length>0)for(let $=0;$<x.mipmaps.length;$++)wt(F.__webglFramebuffer[q][$],b,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+q,$);else wt(F.__webglFramebuffer[q],b,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);f(x)&&m(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(ct){for(let q=0,$=et.length;q<$;q++){const mt=et[q],xt=i.get(mt);let lt=e.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(lt=b.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(lt,xt.__webglTexture),Nt(lt,mt),wt(F.__webglFramebuffer,b,mt,e.COLOR_ATTACHMENT0+q,lt,0),f(mt)&&m(lt)}n.unbindTexture()}else{let q=e.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(q=b.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(q,Q.__webglTexture),Nt(q,x),x.mipmaps&&x.mipmaps.length>0)for(let $=0;$<x.mipmaps.length;$++)wt(F.__webglFramebuffer[$],b,x,e.COLOR_ATTACHMENT0,q,$);else wt(F.__webglFramebuffer,b,x,e.COLOR_ATTACHMENT0,q,0);f(x)&&m(q),n.unbindTexture()}b.depthBuffer&&fe(b)}function Ye(b){const x=b.textures;for(let F=0,Q=x.length;F<Q;F++){const et=x[F];if(f(et)){const st=v(b),ct=i.get(et).__webglTexture;n.bindTexture(st,ct),m(st),n.unbindTexture()}}}const we=[],Vn=[];function L(b){if(b.samples>0){if(Qt(b)===!1){const x=b.textures,F=b.width,Q=b.height;let et=e.COLOR_BUFFER_BIT;const st=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ct=i.get(b),q=x.length>1;if(q)for(let mt=0;mt<x.length;mt++)n.bindFramebuffer(e.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+mt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ct.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+mt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer);const $=b.texture.mipmaps;$&&$.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let mt=0;mt<x.length;mt++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(et|=e.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(et|=e.STENCIL_BUFFER_BIT)),q){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ct.__webglColorRenderbuffer[mt]);const xt=i.get(x[mt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,xt,0)}e.blitFramebuffer(0,0,F,Q,0,0,F,Q,et,e.NEAREST),l===!0&&(we.length=0,Vn.length=0,we.push(e.COLOR_ATTACHMENT0+mt),b.depthBuffer&&b.resolveDepthBuffer===!1&&(we.push(st),Vn.push(st),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Vn)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,we))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),q)for(let mt=0;mt<x.length;mt++){n.bindFramebuffer(e.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+mt,e.RENDERBUFFER,ct.__webglColorRenderbuffer[mt]);const xt=i.get(x[mt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ct.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+mt,e.TEXTURE_2D,xt,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){const x=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[x])}}}function qe(b){return Math.min(a.maxSamples,b.samples)}function Qt(b){const x=i.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Se(b){const x=r.render.frame;h.get(b)!==x&&(h.set(b,x),b.update())}function ht(b,x){const F=b.colorSpace,Q=b.format,et=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||F!==Zc&&F!==Ya&&(Jt.getTransfer(F)===re?(Q!==Ai||et!==mi)&&Rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",F)),x}function Ne(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(u.width=b.naturalWidth||b.width,u.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(u.width=b.displayWidth,u.height=b.displayHeight):(u.width=b.width,u.height=b.height),u}this.allocateTextureUnit=w,this.resetTextureUnits=j,this.getTextureUnits=W,this.setTextureUnits=z,this.setTexture2D=Y,this.setTexture2DArray=J,this.setTexture3D=nt,this.setTextureCube=gt,this.rebindTextures=Ae,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=Ye,this.updateMultisampleRenderTarget=L,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=Qt,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function tD(e,t){function n(i,a=Ya){let s;const r=Jt.getTransfer(a);if(i===mi)return e.UNSIGNED_BYTE;if(i===mg)return e.UNSIGNED_SHORT_4_4_4_4;if(i===gg)return e.UNSIGNED_SHORT_5_5_5_1;if(i===pM)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===mM)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===hM)return e.BYTE;if(i===dM)return e.SHORT;if(i===wl)return e.UNSIGNED_SHORT;if(i===pg)return e.INT;if(i===Qi)return e.UNSIGNED_INT;if(i===Xi)return e.FLOAT;if(i===Fn)return e.HALF_FLOAT;if(i===gM)return e.ALPHA;if(i===_M)return e.RGB;if(i===Ai)return e.RGBA;if(i===Ea)return e.DEPTH_COMPONENT;if(i===Os)return e.DEPTH_STENCIL;if(i===vM)return e.RED;if(i===_g)return e.RED_INTEGER;if(i===Ks)return e.RG;if(i===vg)return e.RG_INTEGER;if(i===xg)return e.RGBA_INTEGER;if(i===fc||i===hc||i===dc||i===pc)if(r===re)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===fc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===hc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===dc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===pc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===fc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===hc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===dc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===pc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_p||i===vp||i===xp||i===Sp)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===_p)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vp)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xp)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Sp)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yp||i===Mp||i===Ep||i===bp||i===Tp||i===jc||i===Ap)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===yp||i===Mp)return r===re?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ep)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===bp)return s.COMPRESSED_R11_EAC;if(i===Tp)return s.COMPRESSED_SIGNED_R11_EAC;if(i===jc)return s.COMPRESSED_RG11_EAC;if(i===Ap)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Rp||i===Cp||i===wp||i===Dp||i===Np||i===Up||i===Lp||i===Op||i===Pp||i===Ip||i===zp||i===Fp||i===Bp||i===Hp)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Rp)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Cp)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wp)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Dp)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Np)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Up)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Lp)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Op)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Pp)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ip)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zp)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Fp)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bp)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hp)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Gp||i===Vp||i===Xp)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Gp)return r===re?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Vp)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xp)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===kp||i===Yp||i===Wc||i===qp)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===kp)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Yp)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qp)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Dl?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}const eD=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nD=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class iD{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){const i=new AM(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,i=new un({vertexShader:eD,fragmentShader:nD,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ji(new Af(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class aD extends vs{constructor(t,n){super();const i=this;let a=null,s=1,r=null,o="local-floor",l=1,u=null,h=null,d=null,c=null,p=null,_=null;const M=typeof XRWebGLBinding<"u",g=new iD,f={},m=n.getContextAttributes();let v=null,y=null;const A=[],T=[],C=new At;let S=null;const R=new fi;R.viewport=new Be;const N=new fi;N.viewport=new Be;const D=[R,N],B=new cR;let j=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let at=A[H];return at===void 0&&(at=new Sh,A[H]=at),at.getTargetRaySpace()},this.getControllerGrip=function(H){let at=A[H];return at===void 0&&(at=new Sh,A[H]=at),at.getGripSpace()},this.getHand=function(H){let at=A[H];return at===void 0&&(at=new Sh,A[H]=at),at.getHandSpace()};function z(H){const at=T.indexOf(H.inputSource);if(at===-1)return;const it=A[at];it!==void 0&&(it.update(H.inputSource,H.frame,u||r),it.dispatchEvent({type:H.type,data:H.inputSource}))}function w(){a.removeEventListener("select",z),a.removeEventListener("selectstart",z),a.removeEventListener("selectend",z),a.removeEventListener("squeeze",z),a.removeEventListener("squeezestart",z),a.removeEventListener("squeezeend",z),a.removeEventListener("end",w),a.removeEventListener("inputsourceschange",P);for(let H=0;H<A.length;H++){const at=T[H];at!==null&&(T[H]=null,A[H].disconnect(at))}j=null,W=null,g.reset();for(const H in f)delete f[H];t.setRenderTarget(v),p=null,c=null,d=null,a=null,y=null,Nt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){s=H,i.isPresenting===!0&&Rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,i.isPresenting===!0&&Rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(H){u=H},this.getBaseLayer=function(){return c!==null?c:p},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(a,n)),d},this.getFrame=function(){return _},this.getSession=function(){return a},this.setSession=async function(H){if(a=H,a!==null){if(v=t.getRenderTarget(),a.addEventListener("select",z),a.addEventListener("selectstart",z),a.addEventListener("selectend",z),a.addEventListener("squeeze",z),a.addEventListener("squeezestart",z),a.addEventListener("squeezeend",z),a.addEventListener("end",w),a.addEventListener("inputsourceschange",P),m.xrCompatible!==!0&&await n.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(C),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let it=null,Ct=null,Ot=null;m.depth&&(Ot=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,it=m.stencil?Os:Ea,Ct=m.stencil?Dl:Qi);const wt={colorFormat:n.RGBA8,depthFormat:Ot,scaleFactor:s};d=this.getBinding(),c=d.createProjectionLayer(wt),a.updateRenderState({layers:[c]}),t.setPixelRatio(1),t.setSize(c.textureWidth,c.textureHeight,!1),y=new Rn(c.textureWidth,c.textureHeight,{format:Ai,type:mi,depthTexture:new po(c.textureWidth,c.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1})}else{const it={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(a,n,it),a.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Rn(p.framebufferWidth,p.framebufferHeight,{format:Ai,type:mi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,r=await a.requestReferenceSpace(o),Nt.setContext(a),Nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function P(H){for(let at=0;at<H.removed.length;at++){const it=H.removed[at],Ct=T.indexOf(it);Ct>=0&&(T[Ct]=null,A[Ct].disconnect(it))}for(let at=0;at<H.added.length;at++){const it=H.added[at];let Ct=T.indexOf(it);if(Ct===-1){for(let wt=0;wt<A.length;wt++)if(wt>=T.length){T.push(it),Ct=wt;break}else if(T[wt]===null){T[wt]=it,Ct=wt;break}if(Ct===-1)break}const Ot=A[Ct];Ot&&Ot.connect(it)}}const Y=new O,J=new O;function nt(H,at,it){Y.setFromMatrixPosition(at.matrixWorld),J.setFromMatrixPosition(it.matrixWorld);const Ct=Y.distanceTo(J),Ot=at.projectionMatrix.elements,wt=it.projectionMatrix.elements,Ce=Ot[14]/(Ot[10]-1),Kt=Ot[14]/(Ot[10]+1),fe=(Ot[9]+1)/Ot[5],Ae=(Ot[9]-1)/Ot[5],jt=(Ot[8]-1)/Ot[0],Ye=(wt[8]+1)/wt[0],we=Ce*jt,Vn=Ce*Ye,L=Ct/(-jt+Ye),qe=L*-jt;if(at.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(qe),H.translateZ(L),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),Ot[10]===-1)H.projectionMatrix.copy(at.projectionMatrix),H.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{const Qt=Ce+L,Se=Kt+L,ht=we-qe,Ne=Vn+(Ct-qe),b=fe*Kt/Se*Qt,x=Ae*Kt/Se*Qt;H.projectionMatrix.makePerspective(ht,Ne,b,x,Qt,Se),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function gt(H,at){at===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(at.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(a===null)return;let at=H.near,it=H.far;g.texture!==null&&(g.depthNear>0&&(at=g.depthNear),g.depthFar>0&&(it=g.depthFar)),B.near=N.near=R.near=at,B.far=N.far=R.far=it,(j!==B.near||W!==B.far)&&(a.updateRenderState({depthNear:B.near,depthFar:B.far}),j=B.near,W=B.far),B.layers.mask=H.layers.mask|6,R.layers.mask=B.layers.mask&-5,N.layers.mask=B.layers.mask&-3;const Ct=H.parent,Ot=B.cameras;gt(B,Ct);for(let wt=0;wt<Ot.length;wt++)gt(Ot[wt],Ct);Ot.length===2?nt(B,R,N):B.projectionMatrix.copy(R.projectionMatrix),yt(H,B,Ct)};function yt(H,at,it){it===null?H.matrix.copy(at.matrixWorld):(H.matrix.copy(it.matrixWorld),H.matrix.invert(),H.matrix.multiply(at.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(at.projectionMatrix),H.projectionMatrixInverse.copy(at.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Nl*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(c===null&&p===null))return l},this.setFoveation=function(H){l=H,c!==null&&(c.fixedFoveation=H),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=H)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(B)},this.getCameraTexture=function(H){return f[H]};let Ht=null;function Vt(H,at){if(h=at.getViewerPose(u||r),_=at,h!==null){const it=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let Ct=!1;it.length!==B.cameras.length&&(B.cameras.length=0,Ct=!0);for(let Kt=0;Kt<it.length;Kt++){const fe=it[Kt];let Ae=null;if(p!==null)Ae=p.getViewport(fe);else{const Ye=d.getViewSubImage(c,fe);Ae=Ye.viewport,Kt===0&&(t.setRenderTargetTextures(y,Ye.colorTexture,Ye.depthStencilTexture),t.setRenderTarget(y))}let jt=D[Kt];jt===void 0&&(jt=new fi,jt.layers.enable(Kt),jt.viewport=new Be,D[Kt]=jt),jt.matrix.fromArray(fe.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(fe.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),Kt===0&&(B.matrix.copy(jt.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Ct===!0&&B.cameras.push(jt)}const Ot=a.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&M){d=i.getBinding();const Kt=d.getDepthInformation(it[0]);Kt&&Kt.isValid&&Kt.texture&&g.init(Kt,a.renderState)}if(Ot&&Ot.includes("camera-access")&&M){t.state.unbindTexture(),d=i.getBinding();for(let Kt=0;Kt<it.length;Kt++){const fe=it[Kt].camera;if(fe){let Ae=f[fe];Ae||(Ae=new AM,f[fe]=Ae);const jt=d.getCameraImage(fe);Ae.sourceTexture=jt}}}}for(let it=0;it<A.length;it++){const Ct=T[it],Ot=A[it];Ct!==null&&Ot!==void 0&&Ot.update(Ct,at,u||r)}Ht&&Ht(H,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),_=null}const Nt=new DM;Nt.setAnimationLoop(Vt),this.setAnimationLoop=function(H){Ht=H},this.dispose=function(){}}}const sD=new Pe,zM=new Pt;zM.set(-1,0,0,0,1,0,0,0,1);function rD(e,t){function n(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,RM(e)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function a(g,f,m,v,y){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(g,f):f.isMeshLambertMaterial?(s(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(g,f),d(g,f)):f.isMeshPhongMaterial?(s(g,f),h(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(g,f),c(g,f),f.isMeshPhysicalMaterial&&p(g,f,y)):f.isMeshMatcapMaterial?(s(g,f),_(g,f)):f.isMeshDepthMaterial?s(g,f):f.isMeshDistanceMaterial?(s(g,f),M(g,f)):f.isMeshNormalMaterial?s(g,f):f.isLineBasicMaterial?(r(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,m,v):f.isSpriteMaterial?u(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,n(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,n(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===zn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,n(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===zn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,n(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,n(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);const m=t.get(f),v=m.envMap,y=m.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(sD.makeRotationFromEuler(y)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(zM),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,g.aoMapTransform))}function r(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,n(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,m,v){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*m,g.scale.value=v*.5,f.map&&(g.map.value=f.map,n(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,n(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function d(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function c(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,m){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===zn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,f){f.matcap&&(g.matcap.value=f.matcap)}function M(g,f){const m=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function oD(e,t,n,i){let a={},s={},r=[];const o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(m,v){const y=v.program;i.uniformBlockBinding(m,y)}function u(m,v){let y=a[m.id];y===void 0&&(_(m),y=h(m),a[m.id]=y,m.addEventListener("dispose",g));const A=v.program;i.updateUBOMapping(m,A);const T=t.render.frame;s[m.id]!==T&&(c(m),s[m.id]=T)}function h(m){const v=d();m.__bindingPointIndex=v;const y=e.createBuffer(),A=m.__size,T=m.usage;return e.bindBuffer(e.UNIFORM_BUFFER,y),e.bufferData(e.UNIFORM_BUFFER,A,T),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,v,y),y}function d(){for(let m=0;m<o;m++)if(r.indexOf(m)===-1)return r.push(m),m;return te("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function c(m){const v=a[m.id],y=m.uniforms,A=m.__cache;e.bindBuffer(e.UNIFORM_BUFFER,v);for(let T=0,C=y.length;T<C;T++){const S=Array.isArray(y[T])?y[T]:[y[T]];for(let R=0,N=S.length;R<N;R++){const D=S[R];if(p(D,T,R,A)===!0){const B=D.__offset,j=Array.isArray(D.value)?D.value:[D.value];let W=0;for(let z=0;z<j.length;z++){const w=j[z],P=M(w);typeof w=="number"||typeof w=="boolean"?(D.__data[0]=w,e.bufferSubData(e.UNIFORM_BUFFER,B+W,D.__data)):w.isMatrix3?(D.__data[0]=w.elements[0],D.__data[1]=w.elements[1],D.__data[2]=w.elements[2],D.__data[3]=0,D.__data[4]=w.elements[3],D.__data[5]=w.elements[4],D.__data[6]=w.elements[5],D.__data[7]=0,D.__data[8]=w.elements[6],D.__data[9]=w.elements[7],D.__data[10]=w.elements[8],D.__data[11]=0):ArrayBuffer.isView(w)?D.__data.set(new w.constructor(w.buffer,w.byteOffset,D.__data.length)):(w.toArray(D.__data,W),W+=P.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,B,D.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(m,v,y,A){const T=m.value,C=v+"_"+y;if(A[C]===void 0)return typeof T=="number"||typeof T=="boolean"?A[C]=T:ArrayBuffer.isView(T)?A[C]=T.slice():A[C]=T.clone(),!0;{const S=A[C];if(typeof T=="number"||typeof T=="boolean"){if(S!==T)return A[C]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(S.equals(T)===!1)return S.copy(T),!0}}return!1}function _(m){const v=m.uniforms;let y=0;const A=16;for(let C=0,S=v.length;C<S;C++){const R=Array.isArray(v[C])?v[C]:[v[C]];for(let N=0,D=R.length;N<D;N++){const B=R[N],j=Array.isArray(B.value)?B.value:[B.value];for(let W=0,z=j.length;W<z;W++){const w=j[W],P=M(w),Y=y%A,J=Y%P.boundary,nt=Y+J;y+=J,nt!==0&&A-nt<P.storage&&(y+=A-nt),B.__data=new Float32Array(P.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=y,y+=P.storage}}}const T=y%A;return T>0&&(y+=A-T),m.__size=y,m.__cache={},this}function M(m){const v={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(v.boundary=4,v.storage=4):m.isVector2?(v.boundary=8,v.storage=8):m.isVector3||m.isColor?(v.boundary=16,v.storage=12):m.isVector4?(v.boundary=16,v.storage=16):m.isMatrix3?(v.boundary=48,v.storage=48):m.isMatrix4?(v.boundary=64,v.storage=64):m.isTexture?Rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(v.boundary=16,v.storage=m.byteLength):Rt("WebGLRenderer: Unsupported uniform value type.",m),v}function g(m){const v=m.target;v.removeEventListener("dispose",g);const y=r.indexOf(v.__bindingPointIndex);r.splice(y,1),e.deleteBuffer(a[v.id]),delete a[v.id],delete s[v.id]}function f(){for(const m in a)e.deleteBuffer(a[m]);r=[],a={},s={}}return{bind:l,update:u,dispose:f}}const lD=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Pi=null;function uD(){return Pi===null&&(Pi=new WA(lD,16,16,Ks,Fn),Pi.name="DFG_LUT",Pi.minFilter=_n,Pi.magFilter=_n,Pi.wrapS=da,Pi.wrapT=da,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}class cD{constructor(t={}){const{canvas:n=cA(),context:i=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:c=!1,outputBufferType:p=mi}=t;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=r;const M=p,g=new Set([xg,vg,_g]),f=new Set([mi,Qi,wl,Dl,mg,gg]),m=new Uint32Array(4),v=new Int32Array(4),y=new O;let A=null,T=null;const C=[],S=[];let R=null;this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const N=this;let D=!1,B=null;this._outputColorSpace=li;let j=0,W=0,z=null,w=-1,P=null;const Y=new Be,J=new Be;let nt=null;const gt=new qt(0);let yt=0,Ht=n.width,Vt=n.height,Nt=1,H=null,at=null;const it=new Be(0,0,Ht,Vt),Ct=new Be(0,0,Ht,Vt);let Ot=!1;const wt=new bM;let Ce=!1,Kt=!1;const fe=new Pe,Ae=new O,jt=new Be,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let we=!1;function Vn(){return z===null?Nt:1}let L=i;function qe(E,I){return n.getContext(E,I)}try{const E={alpha:!0,depth:a,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${rg}`),n.addEventListener("webglcontextlost",tt,!1),n.addEventListener("webglcontextrestored",Et,!1),n.addEventListener("webglcontextcreationerror",It,!1),L===null){const I="webgl2";if(L=qe(I,E),L===null)throw qe(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw te("WebGLRenderer: "+E.message),E}let Qt,Se,ht,Ne,b,x,F,Q,et,st,ct,q,$,mt,xt,lt,rt,Lt,Bt,ne,U,ot,Z;function _t(){Qt=new u2(L),Qt.init(),U=new tD(L,Qt),Se=new e2(L,Qt,t,U),ht=new Jw(L,Qt),Se.reversedDepthBuffer&&c&&ht.buffers.depth.setReversed(!0),Ne=new h2(L),b=new Fw,x=new $w(L,Qt,ht,b,Se,U,Ne),F=new l2(N),Q=new gR(L),ot=new $3(L,Q),et=new c2(L,Q,Ne,ot),st=new p2(L,et,Q,ot,Ne),Lt=new d2(L,Se,x),xt=new n2(b),ct=new zw(N,F,Qt,Se,ot,xt),q=new rD(N,b),$=new Hw,mt=new qw(Qt),rt=new J3(N,F,ht,st,_,l),lt=new Qw(N,st,Se),Z=new oD(L,Ne,Se,ht),Bt=new t2(L,Qt,Ne),ne=new f2(L,Qt,Ne),Ne.programs=ct.programs,N.capabilities=Se,N.extensions=Qt,N.properties=b,N.renderLists=$,N.shadowMap=lt,N.state=ht,N.info=Ne}_t(),M!==mi&&(R=new g2(M,n.width,n.height,a,s));const ut=new aD(N,L);this.xr=ut,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const E=Qt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Qt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Nt},this.setPixelRatio=function(E){E!==void 0&&(Nt=E,this.setSize(Ht,Vt,!1))},this.getSize=function(E){return E.set(Ht,Vt)},this.setSize=function(E,I,k=!0){if(ut.isPresenting){Rt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ht=E,Vt=I,n.width=Math.floor(E*Nt),n.height=Math.floor(I*Nt),k===!0&&(n.style.width=E+"px",n.style.height=I+"px"),R!==null&&R.setSize(n.width,n.height),this.setViewport(0,0,E,I)},this.getDrawingBufferSize=function(E){return E.set(Ht*Nt,Vt*Nt).floor()},this.setDrawingBufferSize=function(E,I,k){Ht=E,Vt=I,Nt=k,n.width=Math.floor(E*k),n.height=Math.floor(I*k),this.setViewport(0,0,E,I)},this.setEffects=function(E){if(M===mi){te("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let I=0;I<E.length;I++)if(E[I].isOutputPass===!0){Rt("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(Y)},this.getViewport=function(E){return E.copy(it)},this.setViewport=function(E,I,k,G){E.isVector4?it.set(E.x,E.y,E.z,E.w):it.set(E,I,k,G),ht.viewport(Y.copy(it).multiplyScalar(Nt).round())},this.getScissor=function(E){return E.copy(Ct)},this.setScissor=function(E,I,k,G){E.isVector4?Ct.set(E.x,E.y,E.z,E.w):Ct.set(E,I,k,G),ht.scissor(J.copy(Ct).multiplyScalar(Nt).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(E){ht.setScissorTest(Ot=E)},this.setOpaqueSort=function(E){H=E},this.setTransparentSort=function(E){at=E},this.getClearColor=function(E){return E.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor(...arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha(...arguments)},this.clear=function(E=!0,I=!0,k=!0){let G=0;if(E){let V=!1;if(z!==null){const pt=z.texture.format;V=g.has(pt)}if(V){const pt=z.texture.type,St=f.has(pt),dt=rt.getClearColor(),Mt=rt.getClearAlpha(),bt=dt.r,zt=dt.g,Xt=dt.b;St?(m[0]=bt,m[1]=zt,m[2]=Xt,m[3]=Mt,L.clearBufferuiv(L.COLOR,0,m)):(v[0]=bt,v[1]=zt,v[2]=Xt,v[3]=Mt,L.clearBufferiv(L.COLOR,0,v))}else G|=L.COLOR_BUFFER_BIT}I&&(G|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),k&&(G|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&L.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),B=E},this.dispose=function(){n.removeEventListener("webglcontextlost",tt,!1),n.removeEventListener("webglcontextrestored",Et,!1),n.removeEventListener("webglcontextcreationerror",It,!1),rt.dispose(),$.dispose(),mt.dispose(),b.dispose(),F.dispose(),st.dispose(),ot.dispose(),Z.dispose(),ct.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",zg),ut.removeEventListener("sessionend",Fg),xs.stop()};function tt(E){E.preventDefault(),G_("WebGLRenderer: Context Lost."),D=!0}function Et(){G_("WebGLRenderer: Context Restored."),D=!1;const E=Ne.autoReset,I=lt.enabled,k=lt.autoUpdate,G=lt.needsUpdate,V=lt.type;_t(),Ne.autoReset=E,lt.enabled=I,lt.autoUpdate=k,lt.needsUpdate=G,lt.type=V}function It(E){te("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ie(E){const I=E.target;I.removeEventListener("dispose",Ie),he(I)}function he(E){ea(E),b.remove(E)}function ea(E){const I=b.get(E).programs;I!==void 0&&(I.forEach(function(k){ct.releaseProgram(k)}),E.isShaderMaterial&&ct.releaseShaderCache(E))}this.renderBufferDirect=function(E,I,k,G,V,pt){I===null&&(I=Ye);const St=V.isMesh&&V.matrixWorld.determinant()<0,dt=jM(E,I,k,G,V);ht.setMaterial(G,St);let Mt=k.index,bt=1;if(G.wireframe===!0){if(Mt=et.getWireframeAttribute(k),Mt===void 0)return;bt=2}const zt=k.drawRange,Xt=k.attributes.position;let Tt=zt.start*bt,de=(zt.start+zt.count)*bt;pt!==null&&(Tt=Math.max(Tt,pt.start*bt),de=Math.min(de,(pt.start+pt.count)*bt)),Mt!==null?(Tt=Math.max(Tt,0),de=Math.min(de,Mt.count)):Xt!=null&&(Tt=Math.max(Tt,0),de=Math.min(de,Xt.count));const ze=de-Tt;if(ze<0||ze===1/0)return;ot.setup(V,G,dt,k,Mt);let Ue,ge=Bt;if(Mt!==null&&(Ue=Q.get(Mt),ge=ne,ge.setIndex(Ue)),V.isMesh)G.wireframe===!0?(ht.setLineWidth(G.wireframeLinewidth*Vn()),ge.setMode(L.LINES)):ge.setMode(L.TRIANGLES);else if(V.isLine){let pn=G.linewidth;pn===void 0&&(pn=1),ht.setLineWidth(pn*Vn()),V.isLineSegments?ge.setMode(L.LINES):V.isLineLoop?ge.setMode(L.LINE_LOOP):ge.setMode(L.LINE_STRIP)}else V.isPoints?ge.setMode(L.POINTS):V.isSprite&&ge.setMode(L.TRIANGLES);if(V.isBatchedMesh)if(Qt.get("WEBGL_multi_draw"))ge.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const pn=V._multiDrawStarts,vt=V._multiDrawCounts,Xn=V._multiDrawCount,ee=Mt?Q.get(Mt).bytesPerElement:1,ai=b.get(G).currentProgram.getUniforms();for(let Di=0;Di<Xn;Di++)ai.setValue(L,"_gl_DrawID",Di),ge.render(pn[Di]/ee,vt[Di])}else if(V.isInstancedMesh)ge.renderInstances(Tt,ze,V.count);else if(k.isInstancedBufferGeometry){const pn=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,vt=Math.min(k.instanceCount,pn);ge.renderInstances(Tt,ze,vt)}else ge.render(Tt,ze)};function wi(E,I,k){E.transparent===!0&&E.side===fa&&E.forceSinglePass===!1?(E.side=zn,E.needsUpdate=!0,Zl(E,I,k),E.side=ps,E.needsUpdate=!0,Zl(E,I,k),E.side=fa):Zl(E,I,k)}this.compile=function(E,I,k=null){k===null&&(k=E),T=mt.get(k),T.init(I),S.push(T),k.traverseVisible(function(V){V.isLight&&V.layers.test(I.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),E!==k&&E.traverseVisible(function(V){V.isLight&&V.layers.test(I.layers)&&(T.pushLight(V),V.castShadow&&T.pushShadow(V))}),T.setupLights();const G=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const pt=V.material;if(pt)if(Array.isArray(pt))for(let St=0;St<pt.length;St++){const dt=pt[St];wi(dt,k,V),G.add(dt)}else wi(pt,k,V),G.add(pt)}),T=S.pop(),G},this.compileAsync=function(E,I,k=null){const G=this.compile(E,I,k);return new Promise(V=>{function pt(){if(G.forEach(function(St){b.get(St).currentProgram.isReady()&&G.delete(St)}),G.size===0){V(E);return}setTimeout(pt,10)}Qt.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let wf=null;function YM(E){wf&&wf(E)}function zg(){xs.stop()}function Fg(){xs.start()}const xs=new DM;xs.setAnimationLoop(YM),typeof self<"u"&&xs.setContext(self),this.setAnimationLoop=function(E){wf=E,ut.setAnimationLoop(E),E===null?xs.stop():xs.start()},ut.addEventListener("sessionstart",zg),ut.addEventListener("sessionend",Fg),this.render=function(E,I){if(I!==void 0&&I.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;B!==null&&B.renderStart(E,I);const k=ut.enabled===!0&&ut.isPresenting===!0,G=R!==null&&(z===null||k)&&R.begin(N,z);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(I),I=ut.getCamera()),E.isScene===!0&&E.onBeforeRender(N,E,I,z),T=mt.get(E,S.length),T.init(I),T.state.textureUnits=x.getTextureUnits(),S.push(T),fe.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),wt.setFromProjectionMatrix(fe,ki,I.reversedDepth),Kt=this.localClippingEnabled,Ce=xt.init(this.clippingPlanes,Kt),A=$.get(E,C.length),A.init(),C.push(A),ut.enabled===!0&&ut.isPresenting===!0){const St=N.xr.getDepthSensingMesh();St!==null&&Df(St,I,-1/0,N.sortObjects)}Df(E,I,0,N.sortObjects),A.finish(),N.sortObjects===!0&&A.sort(H,at),we=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,we&&rt.addToRenderList(A,E),this.info.render.frame++,Ce===!0&&xt.beginShadows();const V=T.state.shadowsArray;if(lt.render(V,E,I),Ce===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(G&&R.hasRenderPass())===!1){const St=A.opaque,dt=A.transmissive;if(T.setupLights(),I.isArrayCamera){const Mt=I.cameras;if(dt.length>0)for(let bt=0,zt=Mt.length;bt<zt;bt++){const Xt=Mt[bt];Hg(St,dt,E,Xt)}we&&rt.render(E);for(let bt=0,zt=Mt.length;bt<zt;bt++){const Xt=Mt[bt];Bg(A,E,Xt,Xt.viewport)}}else dt.length>0&&Hg(St,dt,E,I),we&&rt.render(E),Bg(A,E,I)}z!==null&&W===0&&(x.updateMultisampleRenderTarget(z),x.updateRenderTargetMipmap(z)),G&&R.end(N),E.isScene===!0&&E.onAfterRender(N,E,I),ot.resetDefaultState(),w=-1,P=null,S.pop(),S.length>0?(T=S[S.length-1],x.setTextureUnits(T.state.textureUnits),Ce===!0&&xt.setGlobalState(N.clippingPlanes,T.state.camera)):T=null,C.pop(),C.length>0?A=C[C.length-1]:A=null,B!==null&&B.renderEnd()};function Df(E,I,k,G){if(E.visible===!1)return;if(E.layers.test(I.layers)){if(E.isGroup)k=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(I);else if(E.isLightProbeGrid)T.pushLightProbeGrid(E);else if(E.isLight)T.pushLight(E),E.castShadow&&T.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||wt.intersectsSprite(E)){G&&jt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(fe);const St=st.update(E),dt=E.material;dt.visible&&A.push(E,St,dt,k,jt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||wt.intersectsObject(E))){const St=st.update(E),dt=E.material;if(G&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),jt.copy(E.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),jt.copy(St.boundingSphere.center)),jt.applyMatrix4(E.matrixWorld).applyMatrix4(fe)),Array.isArray(dt)){const Mt=St.groups;for(let bt=0,zt=Mt.length;bt<zt;bt++){const Xt=Mt[bt],Tt=dt[Xt.materialIndex];Tt&&Tt.visible&&A.push(E,St,Tt,k,jt.z,Xt)}}else dt.visible&&A.push(E,St,dt,k,jt.z,null)}}const pt=E.children;for(let St=0,dt=pt.length;St<dt;St++)Df(pt[St],I,k,G)}function Bg(E,I,k,G){const{opaque:V,transmissive:pt,transparent:St}=E;T.setupLightsView(k),Ce===!0&&xt.setGlobalState(N.clippingPlanes,k),G&&ht.viewport(Y.copy(G)),V.length>0&&Wl(V,I,k),pt.length>0&&Wl(pt,I,k),St.length>0&&Wl(St,I,k),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Hg(E,I,k,G){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[G.id]===void 0){const Tt=Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[G.id]=new Rn(1,1,{generateMipmaps:!0,type:Tt?Fn:mi,minFilter:Ls,samples:Math.max(4,Se.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace})}const pt=T.state.transmissionRenderTarget[G.id],St=G.viewport||Y;pt.setSize(St.z*N.transmissionResolutionScale,St.w*N.transmissionResolutionScale);const dt=N.getRenderTarget(),Mt=N.getActiveCubeFace(),bt=N.getActiveMipmapLevel();N.setRenderTarget(pt),N.getClearColor(gt),yt=N.getClearAlpha(),yt<1&&N.setClearColor(16777215,.5),N.clear(),we&&rt.render(k);const zt=N.toneMapping;N.toneMapping=Wi;const Xt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),T.setupLightsView(G),Ce===!0&&xt.setGlobalState(N.clippingPlanes,G),Wl(E,k,G),x.updateMultisampleRenderTarget(pt),x.updateRenderTargetMipmap(pt),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let de=0,ze=I.length;de<ze;de++){const Ue=I[de],{object:ge,geometry:pn,material:vt,group:Xn}=Ue;if(vt.side===fa&&ge.layers.test(G.layers)){const ee=vt.side;vt.side=zn,vt.needsUpdate=!0,Gg(ge,k,G,pn,vt,Xn),vt.side=ee,vt.needsUpdate=!0,Tt=!0}}Tt===!0&&(x.updateMultisampleRenderTarget(pt),x.updateRenderTargetMipmap(pt))}N.setRenderTarget(dt,Mt,bt),N.setClearColor(gt,yt),Xt!==void 0&&(G.viewport=Xt),N.toneMapping=zt}function Wl(E,I,k){const G=I.isScene===!0?I.overrideMaterial:null;for(let V=0,pt=E.length;V<pt;V++){const St=E[V],{object:dt,geometry:Mt,group:bt}=St;let zt=St.material;zt.allowOverride===!0&&G!==null&&(zt=G),dt.layers.test(k.layers)&&Gg(dt,I,k,Mt,zt,bt)}}function Gg(E,I,k,G,V,pt){E.onBeforeRender(N,I,k,G,V,pt),E.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(N,I,k,G,E,pt),V.transparent===!0&&V.side===fa&&V.forceSinglePass===!1?(V.side=zn,V.needsUpdate=!0,N.renderBufferDirect(k,I,G,V,E,pt),V.side=ps,V.needsUpdate=!0,N.renderBufferDirect(k,I,G,V,E,pt),V.side=fa):N.renderBufferDirect(k,I,G,V,E,pt),E.onAfterRender(N,I,k,G,V,pt)}function Zl(E,I,k){I.isScene!==!0&&(I=Ye);const G=b.get(E),V=T.state.lights,pt=T.state.shadowsArray,St=V.state.version,dt=ct.getParameters(E,V.state,pt,I,k,T.state.lightProbeGridArray),Mt=ct.getProgramCacheKey(dt);let bt=G.programs;G.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?I.environment:null,G.fog=I.fog;const zt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;G.envMap=F.get(E.envMap||G.environment,zt),G.envMapRotation=G.environment!==null&&E.envMap===null?I.environmentRotation:E.envMapRotation,bt===void 0&&(E.addEventListener("dispose",Ie),bt=new Map,G.programs=bt);let Xt=bt.get(Mt);if(Xt!==void 0){if(G.currentProgram===Xt&&G.lightsStateVersion===St)return Xg(E,dt),Xt}else dt.uniforms=ct.getUniforms(E),B!==null&&E.isNodeMaterial&&B.build(E,k,dt),E.onBeforeCompile(dt,N),Xt=ct.acquireProgram(dt,Mt),bt.set(Mt,Xt),G.uniforms=dt.uniforms;const Tt=G.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Tt.clippingPlanes=xt.uniform),Xg(E,dt),G.needsLights=ZM(E),G.lightsStateVersion=St,G.needsLights&&(Tt.ambientLightColor.value=V.state.ambient,Tt.lightProbe.value=V.state.probe,Tt.directionalLights.value=V.state.directional,Tt.directionalLightShadows.value=V.state.directionalShadow,Tt.spotLights.value=V.state.spot,Tt.spotLightShadows.value=V.state.spotShadow,Tt.rectAreaLights.value=V.state.rectArea,Tt.ltc_1.value=V.state.rectAreaLTC1,Tt.ltc_2.value=V.state.rectAreaLTC2,Tt.pointLights.value=V.state.point,Tt.pointLightShadows.value=V.state.pointShadow,Tt.hemisphereLights.value=V.state.hemi,Tt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Tt.spotLightMatrix.value=V.state.spotLightMatrix,Tt.spotLightMap.value=V.state.spotLightMap,Tt.pointShadowMatrix.value=V.state.pointShadowMatrix),G.lightProbeGrid=T.state.lightProbeGridArray.length>0,G.currentProgram=Xt,G.uniformsList=null,Xt}function Vg(E){if(E.uniformsList===null){const I=E.currentProgram.getUniforms();E.uniformsList=mc.seqWithValue(I.seq,E.uniforms)}return E.uniformsList}function Xg(E,I){const k=b.get(E);k.outputColorSpace=I.outputColorSpace,k.batching=I.batching,k.batchingColor=I.batchingColor,k.instancing=I.instancing,k.instancingColor=I.instancingColor,k.instancingMorph=I.instancingMorph,k.skinning=I.skinning,k.morphTargets=I.morphTargets,k.morphNormals=I.morphNormals,k.morphColors=I.morphColors,k.morphTargetsCount=I.morphTargetsCount,k.numClippingPlanes=I.numClippingPlanes,k.numIntersection=I.numClipIntersection,k.vertexAlphas=I.vertexAlphas,k.vertexTangents=I.vertexTangents,k.toneMapping=I.toneMapping}function qM(E,I){if(E.length===0)return null;if(E.length===1)return E[0].texture!==null?E[0]:null;y.setFromMatrixPosition(I.matrixWorld);for(let k=0,G=E.length;k<G;k++){const V=E[k];if(V.texture!==null&&V.boundingBox.containsPoint(y))return V}return null}function jM(E,I,k,G,V){I.isScene!==!0&&(I=Ye),x.resetTextureUnits();const pt=I.fog,St=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?I.environment:null,dt=z===null?N.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Jt.workingColorSpace,Mt=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,bt=F.get(G.envMap||St,Mt),zt=G.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Xt=!!k.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Tt=!!k.morphAttributes.position,de=!!k.morphAttributes.normal,ze=!!k.morphAttributes.color;let Ue=Wi;G.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Ue=N.toneMapping);const ge=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,pn=ge!==void 0?ge.length:0,vt=b.get(G),Xn=T.state.lights;if(Ce===!0&&(Kt===!0||E!==P)){const ye=E===P&&G.id===w;xt.setState(G,E,ye)}let ee=!1;G.version===vt.__version?(vt.needsLights&&vt.lightsStateVersion!==Xn.state.version||vt.outputColorSpace!==dt||V.isBatchedMesh&&vt.batching===!1||!V.isBatchedMesh&&vt.batching===!0||V.isBatchedMesh&&vt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&vt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&vt.instancing===!1||!V.isInstancedMesh&&vt.instancing===!0||V.isSkinnedMesh&&vt.skinning===!1||!V.isSkinnedMesh&&vt.skinning===!0||V.isInstancedMesh&&vt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&vt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&vt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&vt.instancingMorph===!1&&V.morphTexture!==null||vt.envMap!==bt||G.fog===!0&&vt.fog!==pt||vt.numClippingPlanes!==void 0&&(vt.numClippingPlanes!==xt.numPlanes||vt.numIntersection!==xt.numIntersection)||vt.vertexAlphas!==zt||vt.vertexTangents!==Xt||vt.morphTargets!==Tt||vt.morphNormals!==de||vt.morphColors!==ze||vt.toneMapping!==Ue||vt.morphTargetsCount!==pn||!!vt.lightProbeGrid!=T.state.lightProbeGridArray.length>0)&&(ee=!0):(ee=!0,vt.__version=G.version);let ai=vt.currentProgram;ee===!0&&(ai=Zl(G,I,V),B&&G.isNodeMaterial&&B.onUpdateProgram(G,ai,vt));let Di=!1,Ra=!1,ir=!1;const _e=ai.getUniforms(),Fe=vt.uniforms;if(ht.useProgram(ai.program)&&(Di=!0,Ra=!0,ir=!0),G.id!==w&&(w=G.id,Ra=!0),vt.needsLights){const ye=qM(T.state.lightProbeGridArray,V);vt.lightProbeGrid!==ye&&(vt.lightProbeGrid=ye,Ra=!0)}if(Di||P!==E){ht.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),_e.setValue(L,"projectionMatrix",E.projectionMatrix),_e.setValue(L,"viewMatrix",E.matrixWorldInverse);const wa=_e.map.cameraPosition;wa!==void 0&&wa.setValue(L,Ae.setFromMatrixPosition(E.matrixWorld)),Se.logarithmicDepthBuffer&&_e.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&_e.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),P!==E&&(P=E,Ra=!0,ir=!0)}if(vt.needsLights&&(Xn.state.directionalShadowMap.length>0&&_e.setValue(L,"directionalShadowMap",Xn.state.directionalShadowMap,x),Xn.state.spotShadowMap.length>0&&_e.setValue(L,"spotShadowMap",Xn.state.spotShadowMap,x),Xn.state.pointShadowMap.length>0&&_e.setValue(L,"pointShadowMap",Xn.state.pointShadowMap,x)),V.isSkinnedMesh){_e.setOptional(L,V,"bindMatrix"),_e.setOptional(L,V,"bindMatrixInverse");const ye=V.skeleton;ye&&(ye.boneTexture===null&&ye.computeBoneTexture(),_e.setValue(L,"boneTexture",ye.boneTexture,x))}V.isBatchedMesh&&(_e.setOptional(L,V,"batchingTexture"),_e.setValue(L,"batchingTexture",V._matricesTexture,x),_e.setOptional(L,V,"batchingIdTexture"),_e.setValue(L,"batchingIdTexture",V._indirectTexture,x),_e.setOptional(L,V,"batchingColorTexture"),V._colorsTexture!==null&&_e.setValue(L,"batchingColorTexture",V._colorsTexture,x));const Ca=k.morphAttributes;if((Ca.position!==void 0||Ca.normal!==void 0||Ca.color!==void 0)&&Lt.update(V,k,ai),(Ra||vt.receiveShadow!==V.receiveShadow)&&(vt.receiveShadow=V.receiveShadow,_e.setValue(L,"receiveShadow",V.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&I.environment!==null&&(Fe.envMapIntensity.value=I.environmentIntensity),Fe.dfgLUT!==void 0&&(Fe.dfgLUT.value=uD()),Ra){if(_e.setValue(L,"toneMappingExposure",N.toneMappingExposure),vt.needsLights&&WM(Fe,ir),pt&&G.fog===!0&&q.refreshFogUniforms(Fe,pt),q.refreshMaterialUniforms(Fe,G,Nt,Vt,T.state.transmissionRenderTarget[E.id]),vt.needsLights&&vt.lightProbeGrid){const ye=vt.lightProbeGrid;Fe.probesSH.value=ye.texture,Fe.probesMin.value.copy(ye.boundingBox.min),Fe.probesMax.value.copy(ye.boundingBox.max),Fe.probesResolution.value.copy(ye.resolution)}mc.upload(L,Vg(vt),Fe,x)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(mc.upload(L,Vg(vt),Fe,x),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&_e.setValue(L,"center",V.center),_e.setValue(L,"modelViewMatrix",V.modelViewMatrix),_e.setValue(L,"normalMatrix",V.normalMatrix),_e.setValue(L,"modelMatrix",V.matrixWorld),G.uniformsGroups!==void 0){const ye=G.uniformsGroups;for(let wa=0,ar=ye.length;wa<ar;wa++){const kg=ye[wa];Z.update(kg,ai),Z.bind(kg,ai)}}return ai}function WM(E,I){E.ambientLightColor.needsUpdate=I,E.lightProbe.needsUpdate=I,E.directionalLights.needsUpdate=I,E.directionalLightShadows.needsUpdate=I,E.pointLights.needsUpdate=I,E.pointLightShadows.needsUpdate=I,E.spotLights.needsUpdate=I,E.spotLightShadows.needsUpdate=I,E.rectAreaLights.needsUpdate=I,E.hemisphereLights.needsUpdate=I}function ZM(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(E,I,k){const G=b.get(E);G.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),b.get(E.texture).__webglTexture=I,b.get(E.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:k,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,I){const k=b.get(E);k.__webglFramebuffer=I,k.__useDefaultFramebuffer=I===void 0};const KM=L.createFramebuffer();this.setRenderTarget=function(E,I=0,k=0){z=E,j=I,W=k;let G=null,V=!1,pt=!1;if(E){const dt=b.get(E);if(dt.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(L.FRAMEBUFFER,dt.__webglFramebuffer),Y.copy(E.viewport),J.copy(E.scissor),nt=E.scissorTest,ht.viewport(Y),ht.scissor(J),ht.setScissorTest(nt),w=-1;return}else if(dt.__webglFramebuffer===void 0)x.setupRenderTarget(E);else if(dt.__hasExternalTextures)x.rebindTextures(E,b.get(E.texture).__webglTexture,b.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const zt=E.depthTexture;if(dt.__boundDepthTexture!==zt){if(zt!==null&&b.has(zt)&&(E.width!==zt.image.width||E.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");x.setupDepthRenderbuffer(E)}}const Mt=E.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(pt=!0);const bt=b.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(bt[I])?G=bt[I][k]:G=bt[I],V=!0):E.samples>0&&x.useMultisampledRTT(E)===!1?G=b.get(E).__webglMultisampledFramebuffer:Array.isArray(bt)?G=bt[k]:G=bt,Y.copy(E.viewport),J.copy(E.scissor),nt=E.scissorTest}else Y.copy(it).multiplyScalar(Nt).floor(),J.copy(Ct).multiplyScalar(Nt).floor(),nt=Ot;if(k!==0&&(G=KM),ht.bindFramebuffer(L.FRAMEBUFFER,G)&&ht.drawBuffers(E,G),ht.viewport(Y),ht.scissor(J),ht.setScissorTest(nt),V){const dt=b.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+I,dt.__webglTexture,k)}else if(pt){const dt=I;for(let Mt=0;Mt<E.textures.length;Mt++){const bt=b.get(E.textures[Mt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Mt,bt.__webglTexture,k,dt)}}else if(E!==null&&k!==0){const dt=b.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,dt.__webglTexture,k)}w=-1},this.readRenderTargetPixels=function(E,I,k,G,V,pt,St,dt=0){if(!(E&&E.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=b.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&St!==void 0&&(Mt=Mt[St]),Mt){ht.bindFramebuffer(L.FRAMEBUFFER,Mt);try{const bt=E.textures[dt],zt=bt.format,Xt=bt.type;if(E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+dt),!Se.textureFormatReadable(zt)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Se.textureTypeReadable(Xt)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=E.width-G&&k>=0&&k<=E.height-V&&L.readPixels(I,k,G,V,U.convert(zt),U.convert(Xt),pt)}finally{const bt=z!==null?b.get(z).__webglFramebuffer:null;ht.bindFramebuffer(L.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(E,I,k,G,V,pt,St,dt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=b.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&St!==void 0&&(Mt=Mt[St]),Mt)if(I>=0&&I<=E.width-G&&k>=0&&k<=E.height-V){ht.bindFramebuffer(L.FRAMEBUFFER,Mt);const bt=E.textures[dt],zt=bt.format,Xt=bt.type;if(E.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+dt),!Se.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Se.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Tt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Tt),L.bufferData(L.PIXEL_PACK_BUFFER,pt.byteLength,L.STREAM_READ),L.readPixels(I,k,G,V,U.convert(zt),U.convert(Xt),0);const de=z!==null?b.get(z).__webglFramebuffer:null;ht.bindFramebuffer(L.FRAMEBUFFER,de);const ze=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await fA(L,ze,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Tt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,pt),L.deleteBuffer(Tt),L.deleteSync(ze),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,I=null,k=0){const G=Math.pow(2,-k),V=Math.floor(E.image.width*G),pt=Math.floor(E.image.height*G),St=I!==null?I.x:0,dt=I!==null?I.y:0;x.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,k,0,0,St,dt,V,pt),ht.unbindTexture()};const QM=L.createFramebuffer(),JM=L.createFramebuffer();this.copyTextureToTexture=function(E,I,k=null,G=null,V=0,pt=0){let St,dt,Mt,bt,zt,Xt,Tt,de,ze;const Ue=E.isCompressedTexture?E.mipmaps[pt]:E.image;if(k!==null)St=k.max.x-k.min.x,dt=k.max.y-k.min.y,Mt=k.isBox3?k.max.z-k.min.z:1,bt=k.min.x,zt=k.min.y,Xt=k.isBox3?k.min.z:0;else{const Fe=Math.pow(2,-V);St=Math.floor(Ue.width*Fe),dt=Math.floor(Ue.height*Fe),E.isDataArrayTexture?Mt=Ue.depth:E.isData3DTexture?Mt=Math.floor(Ue.depth*Fe):Mt=1,bt=0,zt=0,Xt=0}G!==null?(Tt=G.x,de=G.y,ze=G.z):(Tt=0,de=0,ze=0);const ge=U.convert(I.format),pn=U.convert(I.type);let vt;I.isData3DTexture?(x.setTexture3D(I,0),vt=L.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(x.setTexture2DArray(I,0),vt=L.TEXTURE_2D_ARRAY):(x.setTexture2D(I,0),vt=L.TEXTURE_2D),ht.activeTexture(L.TEXTURE0),ht.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,I.flipY),ht.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),ht.pixelStorei(L.UNPACK_ALIGNMENT,I.unpackAlignment);const Xn=ht.getParameter(L.UNPACK_ROW_LENGTH),ee=ht.getParameter(L.UNPACK_IMAGE_HEIGHT),ai=ht.getParameter(L.UNPACK_SKIP_PIXELS),Di=ht.getParameter(L.UNPACK_SKIP_ROWS),Ra=ht.getParameter(L.UNPACK_SKIP_IMAGES);ht.pixelStorei(L.UNPACK_ROW_LENGTH,Ue.width),ht.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ue.height),ht.pixelStorei(L.UNPACK_SKIP_PIXELS,bt),ht.pixelStorei(L.UNPACK_SKIP_ROWS,zt),ht.pixelStorei(L.UNPACK_SKIP_IMAGES,Xt);const ir=E.isDataArrayTexture||E.isData3DTexture,_e=I.isDataArrayTexture||I.isData3DTexture;if(E.isDepthTexture){const Fe=b.get(E),Ca=b.get(I),ye=b.get(Fe.__renderTarget),wa=b.get(Ca.__renderTarget);ht.bindFramebuffer(L.READ_FRAMEBUFFER,ye.__webglFramebuffer),ht.bindFramebuffer(L.DRAW_FRAMEBUFFER,wa.__webglFramebuffer);for(let ar=0;ar<Mt;ar++)ir&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,b.get(E).__webglTexture,V,Xt+ar),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,b.get(I).__webglTexture,pt,ze+ar)),L.blitFramebuffer(bt,zt,St,dt,Tt,de,St,dt,L.DEPTH_BUFFER_BIT,L.NEAREST);ht.bindFramebuffer(L.READ_FRAMEBUFFER,null),ht.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||b.has(E)){const Fe=b.get(E),Ca=b.get(I);ht.bindFramebuffer(L.READ_FRAMEBUFFER,QM),ht.bindFramebuffer(L.DRAW_FRAMEBUFFER,JM);for(let ye=0;ye<Mt;ye++)ir?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Fe.__webglTexture,V,Xt+ye):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Fe.__webglTexture,V),_e?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ca.__webglTexture,pt,ze+ye):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ca.__webglTexture,pt),V!==0?L.blitFramebuffer(bt,zt,St,dt,Tt,de,St,dt,L.COLOR_BUFFER_BIT,L.NEAREST):_e?L.copyTexSubImage3D(vt,pt,Tt,de,ze+ye,bt,zt,St,dt):L.copyTexSubImage2D(vt,pt,Tt,de,bt,zt,St,dt);ht.bindFramebuffer(L.READ_FRAMEBUFFER,null),ht.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else _e?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(vt,pt,Tt,de,ze,St,dt,Mt,ge,pn,Ue.data):I.isCompressedArrayTexture?L.compressedTexSubImage3D(vt,pt,Tt,de,ze,St,dt,Mt,ge,Ue.data):L.texSubImage3D(vt,pt,Tt,de,ze,St,dt,Mt,ge,pn,Ue):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,pt,Tt,de,St,dt,ge,pn,Ue.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,pt,Tt,de,Ue.width,Ue.height,ge,Ue.data):L.texSubImage2D(L.TEXTURE_2D,pt,Tt,de,St,dt,ge,pn,Ue);ht.pixelStorei(L.UNPACK_ROW_LENGTH,Xn),ht.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ee),ht.pixelStorei(L.UNPACK_SKIP_PIXELS,ai),ht.pixelStorei(L.UNPACK_SKIP_ROWS,Di),ht.pixelStorei(L.UNPACK_SKIP_IMAGES,Ra),pt===0&&I.generateMipmaps&&L.generateMipmap(vt),ht.unbindTexture()},this.initRenderTarget=function(E){b.get(E).__webglFramebuffer===void 0&&x.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?x.setTextureCube(E,0):E.isData3DTexture?x.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?x.setTexture2DArray(E,0):x.setTexture2D(E,0),ht.unbindTexture()},this.resetState=function(){j=0,W=0,z=null,ht.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(t),n.unpackColorSpace=Jt._getUnpackColorSpace()}}const Hv={type:"change"},wg={type:"start"},FM={type:"end"},Vu=new ql,Gv=new ca,fD=Math.cos(70*Eg.DEG2RAD),je=new O,Dn=2*Math.PI,me={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},kh=1e-6;class hD extends pR{constructor(t,n=null){super(t,n),this.state=me.NONE,this.target=new O,this.cursor=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Zr.ROTATE,MIDDLE:Zr.DOLLY,RIGHT:Zr.PAN},this.touches={ONE:Fr.ROTATE,TWO:Fr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new O,this._lastQuaternion=new ms,this._lastTargetPosition=new O,this._quat=new ms().setFromUnitVectors(t.up,new O(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new pv,this._sphericalDelta=new pv,this._scale=1,this._panOffset=new O,this._rotateStart=new At,this._rotateEnd=new At,this._rotateDelta=new At,this._panStart=new At,this._panEnd=new At,this._panDelta=new At,this._dollyStart=new At,this._dollyEnd=new At,this._dollyDelta=new At,this._dollyDirection=new O,this._mouse=new At,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=pD.bind(this),this._onPointerDown=dD.bind(this),this._onPointerUp=mD.bind(this),this._onContextMenu=MD.bind(this),this._onMouseWheel=vD.bind(this),this._onKeyDown=xD.bind(this),this._onTouchStart=SD.bind(this),this._onTouchMove=yD.bind(this),this._onMouseDown=gD.bind(this),this._onMouseMove=_D.bind(this),this._interceptControlDown=ED.bind(this),this._interceptControlUp=bD.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Hv),this.update(),this.state=me.NONE}pan(t,n){this._pan(t,n),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){const n=this.object.position;je.copy(n).sub(this.target),je.applyQuaternion(this._quat),this._spherical.setFromVector3(je),this.autoRotate&&this.state===me.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,a=this.maxAzimuthAngle;isFinite(i)&&isFinite(a)&&(i<-Math.PI?i+=Dn:i>Math.PI&&(i-=Dn),a<-Math.PI?a+=Dn:a>Math.PI&&(a-=Dn),i<=a?this._spherical.theta=Math.max(i,Math.min(a,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+a)/2?Math.max(i,this._spherical.theta):Math.min(a,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(je.setFromSpherical(this._spherical),je.applyQuaternion(this._quatInverse),n.copy(this.target).add(je),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const o=je.length();r=this._clampDistance(o*this._scale);const l=o-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const o=new O(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const u=new O(this._mouse.x,this._mouse.y,0);u.unproject(this.object),this.object.position.sub(u).add(o),this.object.updateMatrixWorld(),r=je.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Vu.origin.copy(this.object.position),Vu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Vu.direction))<fD?this.object.lookAt(this.target):(Gv.setFromNormalAndCoplanarPoint(this.object.up,this.target),Vu.intersectPlane(Gv,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>kh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>kh||this._lastTargetPosition.distanceToSquared(this.target)>kh?(this.dispatchEvent(Hv),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Dn/60*this.autoRotateSpeed*t:Dn/60/60*this.autoRotateSpeed}_getZoomScale(t){const n=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,n){je.setFromMatrixColumn(n,0),je.multiplyScalar(-t),this._panOffset.add(je)}_panUp(t,n){this.screenSpacePanning===!0?je.setFromMatrixColumn(n,1):(je.setFromMatrixColumn(n,0),je.crossVectors(this.object.up,je)),je.multiplyScalar(t),this._panOffset.add(je)}_pan(t,n){const i=this.domElement;if(this.object.isPerspectiveCamera){const a=this.object.position;je.copy(a).sub(this.target);let s=je.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/i.clientHeight,this.object.matrix),this._panUp(2*n*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),a=t-i.left,s=n-i.top,r=i.width,o=i.height;this._mouse.x=a/r*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(Dn*this._rotateDelta.x/n.clientHeight),this._rotateUp(Dn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let n=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),a=.5*(t.pageY+n.y);this._rotateStart.set(i,a)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),a=.5*(t.pageY+n.y);this._panStart.set(i,a)}}_handleTouchStartDolly(t){const n=this._getSecondPointerPosition(t),i=t.pageX-n.x,a=t.pageY-n.y,s=Math.sqrt(i*i+a*a);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),a=.5*(t.pageX+i.x),s=.5*(t.pageY+i.y);this._rotateEnd.set(a,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(Dn*this._rotateDelta.x/n.clientHeight),this._rotateUp(Dn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),a=.5*(t.pageY+n.y);this._panEnd.set(i,a)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const n=this._getSecondPointerPosition(t),i=t.pageX-n.x,a=t.pageY-n.y,s=Math.sqrt(i*i+a*a);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+n.x)*.5,o=(t.pageY+n.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==t.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(t){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==t.pointerId)return!0;return!1}_trackPointer(t){let n=this._pointerPositions[t.pointerId];n===void 0&&(n=new At,this._pointerPositions[t.pointerId]=n),n.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const n=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(t){const n=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(n){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function dD(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(e)&&(this._addPointer(e),e.pointerType==="touch"?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function pD(e){this.enabled!==!1&&(e.pointerType==="touch"?this._onTouchMove(e):this._onMouseMove(e))}function mD(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(FM),this.state=me.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y});break}}function gD(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Zr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=me.DOLLY;break;case Zr.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=me.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=me.ROTATE}break;case Zr.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=me.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=me.PAN}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(wg)}function _D(e){switch(this.state){case me.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case me.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case me.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function vD(e){this.enabled===!1||this.enableZoom===!1||this.state!==me.NONE||(e.preventDefault(),this.dispatchEvent(wg),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(FM))}function xD(e){this.enabled!==!1&&this._handleKeyDown(e)}function SD(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case Fr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=me.TOUCH_ROTATE;break;case Fr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=me.TOUCH_PAN;break;default:this.state=me.NONE}break;case 2:switch(this.touches.TWO){case Fr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=me.TOUCH_DOLLY_PAN;break;case Fr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=me.TOUCH_DOLLY_ROTATE;break;default:this.state=me.NONE}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(wg)}function yD(e){switch(this._trackPointer(e),this.state){case me.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case me.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case me.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case me.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=me.NONE}}function MD(e){this.enabled!==!1&&e.preventDefault()}function ED(e){e.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function bD(e){e.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const gc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class wo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const TD=new Cg(-1,1,1,-1,0,1);class AD extends ii{constructor(){super(),this.setAttribute("position",new Bn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Bn([0,2,0,0,2,0],2))}}const RD=new AD;class Dg{constructor(t){this._mesh=new Ji(RD,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,TD)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class CD extends wo{constructor(t,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,t instanceof un?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=go.clone(t.uniforms),this.material=new un({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Dg(this.material)}render(t,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Vv extends wo{constructor(t,n){super(),this.scene=t,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,n,i){const a=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),s.buffers.stencil.setFunc(a.ALWAYS,r,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(a.EQUAL,1,4294967295),s.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),s.buffers.stencil.setLocked(!0)}}class wD extends wo{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class DD{constructor(t,n){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),n===void 0){const i=t.getSize(new At);this._width=i.width,this._height=i.height,n=new Rn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Fn}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new CD(gc),this.copyPass.material.blending=ji,this.timer=new fR}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,n){this.passes.splice(n,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const n=this.passes.indexOf(t);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(t){for(let n=t+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let a=0,s=this.passes.length;a<s;a++){const r=this.passes[a];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),r.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Vv!==void 0&&(r instanceof Vv?i=!0:r instanceof wD&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(t){if(t===void 0){const n=this.renderer.getSize(new At);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,n){this._width=t,this._height=n;const i=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(i,a),this.renderTarget2.setSize(i,a);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,a)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class ND extends wo{constructor(t,n,i=null,a=null,s=null){super(),this.scene=t,this.camera=n,this.overrideMaterial=i,this.clearColor=a,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new qt}render(t,n,i){const a=t.autoClear;t.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=a}}const UD={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new qt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class _o extends wo{constructor(t,n=1,i,a){super(),this.strength=n,this.radius=i,this.threshold=a,this.resolution=t!==void 0?new At(t.x,t.y):new At(256,256),this.clearColor=new qt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Rn(s,r,{type:Fn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const d=new Rn(s,r,{type:Fn});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const c=new Rn(s,r,{type:Fn});c.texture.name="UnrealBloomPass.v"+h,c.texture.generateMipmaps=!1,this.renderTargetsVertical.push(c),s=Math.round(s/2),r=Math.round(r/2)}const o=UD;this.highPassUniforms=go.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new un({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new At(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=go.clone(gc.uniforms),this.blendMaterial=new un({uniforms:this.copyUniforms,vertexShader:gc.vertexShader,fragmentShader:gc.fragmentShader,premultipliedAlpha:!0,blending:qc,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new qt,this._oldClearAlpha=1,this._basic=new Rg,this._fsQuad=new Dg(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,n){let i=Math.round(t/2),a=Math.round(n/2);this.renderTargetBright.setSize(i,a);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,a),this.renderTargetsVertical[s].setSize(i,a),this.separableBlurMaterials[s].uniforms.invSize.value=new At(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2)}render(t,n,i,a,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=_o.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=_o.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){const n=[],i=t/3;for(let a=0;a<t;a++)n.push(.39894*Math.exp(-.5*a*a/(i*i))/i);return new un({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new At(.5,.5)},direction:{value:new At(.5,.5)},gaussianCoefficients:{value:n}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {

					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;

					for ( int i = 1; i < KERNEL_RADIUS; i ++ ) {

						float x = float( i );
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * w;

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new un({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}_o.BlurDirectionX=new At(1,0);_o.BlurDirectionY=new At(0,1);const Xu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class LD extends wo{constructor(){super(),this.isOutputPass=!0,this.uniforms=go.clone(Xu.uniforms),this.material=new CM({name:Xu.name,uniforms:this.uniforms,vertexShader:Xu.vertexShader,fragmentShader:Xu.fragmentShader}),this._fsQuad=new Dg(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Jt.getTransfer(this._outputColorSpace)===re&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===og?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===lg?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ug?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===cg?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===hg?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===dg?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===fg&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const ku=["#a5b4fc","#667eea","#5b6ff0","#764ba2","#9d6bdc"].map(e=>new qt(e)),Yh=8,Jp=Math.PI*(3-Math.sqrt(5));function OD(e){let t=e;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function Ng(){const e=[],t=[],n=new Set;return{nodes:e,links:t,add(i,a,s){return e.push({position:i,depth:a,size:s}),e.length-1},link(i,a,s){const r=i<a?`${i}-${a}`:`${a}-${i}`;i===a||n.has(r)||(n.add(r),t.push({a:i,b:a,strength:s}))},nearest(i,a,s){const r=e[i].position;return a.filter(o=>o!==i).map(o=>[o,r.distanceToSquared(e[o].position)]).sort((o,l)=>o[1]-l[1]).slice(0,s).map(([o])=>o)}}}function PD(e){const t=e()*2-1,n=e()*Math.PI*2,i=Math.sqrt(1-t*t);return new O(Math.cos(n)*i,t,Math.sin(n)*i)}function BM(e){const t=Ng(),n=5;let i=[t.add(new O,0,2.4)];for(let a=1;a<=n;a++){const s=10*a*a+2,r=[];for(let o=0;o<s;o++){const l=1-2*(o+.5)/s,u=Math.sqrt(1-l*l),h=Jp*o+a,d=a*1.25*(1+(e()-.5)*.08),c=new O(Math.cos(h)*u,l,Math.sin(h)*u).multiplyScalar(d);r.push(t.add(c,a/n,.55+e()*.9))}for(const o of r){for(const l of t.nearest(o,r,3))t.link(o,l,.55);(a===1||e()<.6)&&t.link(o,t.nearest(o,i,1)[0],1)}i=r}return t}function ID(e){const t=Ng(),n=4,i=90,a=14,s=[];for(let r=0;r<i;r++){const o=r/(i-1),l=(o-.5)*a,u=3.2+Math.sin(o*Math.PI*3)*.9,h=Math.abs(o-.5)*2,d=[t.add(new O(0,l,0),h,.7)];for(let c=0;c<n;c++){const p=o*Math.PI*5+c/n*Math.PI*2,_=u*(1+(e()-.5)*.06);d.push(t.add(new O(Math.cos(p)*_,l,Math.sin(p)*_),h,.6+e()*.9))}s.push(d)}return s.forEach((r,o)=>{const l=s[o+1];for(let u=0;u<r.length;u++)l&&t.link(r[u],l[u],1),l&&u>0&&o%2===0&&t.link(r[u],l[u%n+1],.5),u>0&&o%4===0&&t.link(r[0],r[u],.6)}),t}function zD(e){const t=Ng(),n=4,i=[],a=(r,o,l,u)=>{const h=t.nodes[r].position.clone().addScaledVector(o,u),d=t.add(h,l/n,1.4-l*.2+e()*.4);if(t.link(r,d,1-l*.15),l===n){i.push(d);return}for(let c=0;c<3;c++){const p=o.clone().addScaledVector(PD(e),.85).normalize();a(d,p,l+1,u*.8)}},s=t.add(new O,0,2.4);for(let r=0;r<14;r++){const o=1-2*(r+.5)/14,l=Math.sqrt(1-o*o);a(s,new O(Math.cos(Jp*r)*l,o,Math.sin(Jp*r)*l),1,2.1)}for(const r of i)for(const o of t.nearest(r,i,2))t.link(r,o,.4);return t}const FD={sphere:BM,helix:ID,fractal:zD};function Xv(e,t,n){const i=Eg.clamp(e+t,0,1)*(ku.length-1),a=Math.min(Math.floor(i),ku.length-2);return n.lerpColors(ku[a],ku[a+1],i-a)}function BD(e="sphere"){const t=OD(7),{nodes:n,links:i}=(FD[e]??BM)(t),a=new qt,s={position:[],aDepth:[],aSize:[],aSeed:[],aColor:[]};for(const l of n)s.position.push(...l.position.toArray()),s.aDepth.push(l.depth),s.aSize.push(l.size),s.aSeed.push(t()),s.aColor.push(...Xv(l.depth,(t()-.5)*.4,a).toArray());const r={position:[],aDepth:[],aPath:[],aStrength:[],aSeed:[],aColor:[]},o=new O;for(const{a:l,b:u,strength:h}of i){const d=n[l],c=n[u],p=t(),_=M=>{const g=Eg.lerp(d.depth,c.depth,M);r.position.push(...o.lerpVectors(d.position,c.position,M).toArray()),r.aDepth.push(g),r.aPath.push(M),r.aStrength.push(h),r.aSeed.push(p),r.aColor.push(...Xv(g,0,a).toArray())};for(let M=0;M<Yh;M++)_(M/Yh),_((M+1)/Yh)}return{nodesGeometry:kv(s),connectionsGeometry:kv(r)}}function kv(e){const t=new ii;for(const[n,i]of Object.entries(e)){const a=n==="position"||n==="aColor"?3:1;t.setAttribute(n,new Bn(i,a))}return t}const Ps=4,HD=`
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
    i.z + vec4(0.0, i1.z, i2.z, 1.0))
    + i.y + vec4(0.0, i1.y, i2.y, 1.0))
    + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  vec3 ns = 0.142857142857 * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}
`,HM=`
#include <fog_pars_vertex>
${HD}
uniform float uTime;
uniform vec3 uPulsePositions[${Ps}];
uniform float uPulseTimes[${Ps}];
uniform vec3 uPulseColors[${Ps}];

attribute float aDepth;
attribute float aSeed;
attribute vec3 aColor;

varying vec3 vColor;
varying vec3 vPulseColor;
varying float vPulse;
varying float vDistance;

vec3 displace(vec3 p, float depth) {
  vec3 q = p * 0.22;
  float t = uTime * 0.12;
  vec3 n = vec3(
    snoise(q + vec3(t, 0.0, 0.0)),
    snoise(q + vec3(31.4, t, 0.0)),
    snoise(q + vec3(0.0, 47.2, t))
  );
  return p * (1.0 + 0.02 * sin(uTime * 0.6 - depth * 4.0)) + n * mix(0.05, 0.5, depth);
}

void applyPulses(vec3 p) {
  vPulse = 0.0;
  vec3 sum = vec3(0.0);
  for (int i = 0; i < ${Ps}; i++) {
    float age = uTime - uPulseTimes[i];
    if (age < 0.0 || age > 3.0) continue;
    float front = distance(p, uPulsePositions[i]) - age * 6.0;
    float wave = exp(-front * front * 2.6) * 0.8 * (1.0 - smoothstep(1.2, 3.0, age));
    vPulse += wave;
    sum += uPulseColors[i] * wave;
  }
  vPulseColor = sum / max(vPulse, 0.0001);
  vPulse = min(vPulse, 1.0);
}
`,GM=`
#include <fog_pars_fragment>
uniform float uTime;
varying vec3 vColor;
varying vec3 vPulseColor;
varying float vPulse;
varying float vDistance;

uniform vec2 uFade;
float distanceFade() { return mix(1.0, 0.12, smoothstep(uFade.x, uFade.y, vDistance)); }
`,GD=`
${HM}
uniform float uPointScale;
attribute float aSize;

void main() {
  vec3 p = displace(position, aDepth);
  applyPulses(p);
  vColor = aColor;

  vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
  vDistance = -mvPosition.z;
  float twinkle = 0.85 + 0.15 * sin(uTime * 1.6 + aSeed * 6.2831);
  gl_PointSize = aSize * 0.17 * twinkle * (1.0 + vPulse * 0.6) * uPointScale / vDistance;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}
`,VD=`
${GM}
void main() {
  float r = length(gl_PointCoord * 2.0 - 1.0);
  if (r > 1.0) discard;
  float halo = pow(1.0 - r, 2.2);
  float core = 1.0 - smoothstep(0.12, 0.38, r);
  vec3 color = mix(vColor, vPulseColor, vPulse * 0.8);
  color = mix(color, vec3(1.0), core * 0.45);
  float alpha = (halo * 0.6 + core * 0.8) * distanceFade();
  gl_FragColor = vec4(color * (1.0 + vPulse * 0.25), alpha);
  #include <fog_fragment>
}
`,XD=`
${HM}
attribute float aPath;
attribute float aStrength;
varying float vPath;
varying float vStrength;
varying float vSeed;

void main() {
  vec3 p = displace(position, aDepth);
  applyPulses(p);
  vColor = aColor;
  vPath = aPath;
  vStrength = aStrength;
  vSeed = aSeed;

  vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
  vDistance = -mvPosition.z;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}
`,kD=`
${GM}
varying float vPath;
varying float vStrength;
varying float vSeed;

void main() {
  // A small packet of light travels along each connection.
  float head = fract(uTime * (0.12 + vSeed * 0.12) + vSeed * 7.0) * 1.6 - 0.3;
  float packet = exp(-pow((vPath - head) * 9.0, 2.0));
  vec3 color = mix(vColor, vPulseColor, vPulse * 0.85);
  float alpha = (0.2 * vStrength + packet * 0.45 + vPulse * 0.35) * distanceFade();
  gl_FragColor = vec4(color * (1.0 + vPulse * 0.3), alpha);
  #include <fog_fragment>
}
`,YD=["#a5b4fc","#f0abfc","#67e8f9","#c4b5fd"];function qD(e,{formation:t="sphere",offset:n=!0,zoom:i=!0,distance:a}={}){const s=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let r;try{r=new cD({antialias:!0,powerPreference:"high-performance"})}catch(H){return console.warn("WebGL is unavailable; showing the hero without its 3D background.",H),null}r.setClearColor(0,1);const o=r.domElement;o.setAttribute("aria-hidden","true"),o.style.display="block",e.appendChild(o);const l=new VA;l.fog=new Ag(0,.002);const u=new fi(60,1,.1,200);u.position.set(0,2.66,9.33),a&&u.position.setLength(a);const h=u.position.length(),d=new hD(u,o);d.enableDamping=!0,d.enablePan=!1,d.enableZoom=i,i||(o.style.touchAction="pan-y"),d.autoRotate=!s,d.autoRotateSpeed=.2,d.minDistance=8,d.maxDistance=80;const c={uPulsePositions:{value:Array.from({length:Ps},()=>new O)},uPulseTimes:{value:new Array(Ps).fill(-1e3)},uPulseColors:{value:YD.map(H=>new qt(H))}},p={value:0},_={value:1},M={value:new At(h-4.7,h+6.3)},g=(H,at)=>new un({uniforms:{...go.clone(ft.fog),...c,uTime:p,uPointScale:_,uFade:M},vertexShader:H,fragmentShader:at,transparent:!0,depthWrite:!1,blending:qc,fog:!0}),{nodesGeometry:f,connectionsGeometry:m}=BD(t),v=new nR(f,g(GD,VD)),y=new tR(m,g(XD,kD));l.add(y,v);const A=new Rn(1,1,{type:Fn,samples:4}),T=new DD(r,A),C=new _o(new At(1,1),1.2,.6,0);T.addPass(new ND(l,u)),T.addPass(C),T.addPass(new LD);const S=()=>{const H=Math.max(e.clientWidth,1),at=Math.max(e.clientHeight,1),it=Math.min(window.devicePixelRatio,2);r.setPixelRatio(it),r.setSize(H,at),T.setPixelRatio(it),T.setSize(H,at),_.value=at*it,u.aspect=H/at,n&&window.innerWidth>768?u.setViewOffset(H,at,H*-.5,0,H,at):u.clearViewOffset(),u.updateProjectionMatrix()};S();const R=new ResizeObserver(S);R.observe(e);const N=new dR,D=new ca,B=new At,j=new O,W=new O,z=new At;let w=0,P=-1/0;const Y=(H,at)=>{const it=o.getBoundingClientRect();B.set((H-it.left)/it.width*2-1,-((at-it.top)/it.height)*2+1),D.setFromNormalAndCoplanarPoint(u.getWorldDirection(j),d.target),N.setFromCamera(B,u),N.ray.intersectPlane(D,W)&&(c.uPulsePositions.value[w].copy(W),c.uPulseTimes.value[w]=p.value,w=(w+1)%Ps)},J=H=>z.set(H.clientX,H.clientY),nt=H=>{const at=Math.hypot(H.clientX-z.x,H.clientY-z.y)>6,it=H.timeStamp-P<800;!at&&!it&&Y(H.clientX,H.clientY)},gt=H=>{P=H.timeStamp,H.touches.length===1&&Y(H.touches[0].clientX,H.touches[0].clientY)};o.addEventListener("pointerdown",J),o.addEventListener("click",nt),o.addEventListener("touchstart",gt,{passive:!0});let yt=0,Ht=performance.now();const Vt=H=>{yt=requestAnimationFrame(Vt);const at=Math.min(Math.max(H-Ht,0)/1e3,.1);Ht=H,p.value+=at,d.update(at),T.render(at)};return yt=requestAnimationFrame(Vt),{dispose:()=>{cancelAnimationFrame(yt),R.disconnect(),o.removeEventListener("pointerdown",J),o.removeEventListener("click",nt),o.removeEventListener("touchstart",gt),d.dispose();for(const H of[v,y])l.remove(H),H.geometry.dispose(),H.material.dispose();T.passes.forEach(H=>H.dispose()),T.dispose(),r.dispose(),o.remove()},setAutoRotate:H=>{d.autoRotate=H},pulse:()=>{const H=o.getBoundingClientRect();Y(H.left+H.width/2,H.top+H.height/2)}}}function jD({active:e,children:t}){const n=Pn.useRef(null);return Pn.useEffect(()=>{const i=qD(n.current);return()=>i?.dispose()},[]),X.jsxs(X.Fragment,{children:[X.jsx("div",{ref:n,className:"absolute inset-0 z-0 opacity-85"}),X.jsx("div",{className:"absolute inset-0 z-0 pointer-events-none bg-gradient-to-r from-void via-void/60 to-transparent"}),X.jsx("div",{className:`absolute inset-0 z-0 pointer-events-none bg-void transition-opacity duration-700 ${e?"opacity-0":"opacity-60"}`}),X.jsx("main",{className:`absolute inset-0 z-10 overflow-y-auto overscroll-contain ${e?"pointer-events-none":"pointer-events-none max-xl:pointer-events-auto"}`,children:e?X.jsxs("section",{id:"inicio",className:"screen-in min-h-full flex flex-col items-center justify-center text-center px-6 pt-20",children:[X.jsx("span",{className:"inline-block px-4 py-1.5 mb-6 rounded-full bg-[#667eea]/10 border border-[#667eea]/30 text-[#a5b4fc] text-xs font-semibold tracking-wider uppercase",children:"Asevig Liderman Cia. Ltda."}),X.jsxs("h1",{className:"text-[2.6rem] sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight bg-clip-text text-transparent bg-gradient-to-br from-white via-white to-[#a5b4fc] drop-shadow-lg mb-6",children:["Implementación",X.jsx("br",{}),"Tecnológica 2026"]}),X.jsx("p",{className:"max-w-2xl text-lg md:text-xl text-white/60 mb-10 leading-relaxed font-light",children:"Valemos tanto como lo que cuidamos"}),X.jsxs("div",{className:"flex flex-col sm:flex-row justify-center gap-4 pointer-events-auto",children:[X.jsx("a",{href:"#plataformas",className:"px-8 py-4 rounded-full bg-gradient-to-r from-[#667eea] to-[#764ba2] font-medium shadow-[0_10px_20px_rgba(102,126,234,0.3)] transition-all duration-300 hover:shadow-[0_15px_30px_rgba(102,126,234,0.4)] hover:-translate-y-0.5",children:"Ver plataformas"}),X.jsx("a",{href:"#ai-security",className:"px-8 py-4 rounded-full bg-white/5 border border-white/10 font-medium backdrop-blur-md transition-all duration-300 hover:bg-white/10 hover:border-white/30",children:"Liderman AI Security"})]})]}):t})]})}function Fa({id:e,eyebrow:t,title:n,intro:i,children:a}){return X.jsx("section",{id:e,className:"screen-in min-h-full flex flex-col justify-center pt-28 pb-20",children:X.jsxs("div",{className:"w-full max-w-7xl mx-auto px-5 sm:px-6",children:[X.jsx("p",{className:"mb-1.5 text-brand-soft text-xs font-semibold tracking-wider uppercase",children:t}),X.jsx("h2",{className:"text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-balance",children:n}),i&&X.jsx("p",{className:"mt-2 max-w-3xl text-lg text-white/75 font-light",children:i}),X.jsx("div",{className:"mt-6 [&>*]:pointer-events-auto",children:a})]})})}const $p=({items:e})=>X.jsx("ul",{className:"flex flex-wrap gap-2",children:e.map(t=>X.jsx("li",{className:"px-3 py-1 rounded-full bg-white/10 border border-white/15 text-sm",children:t},t))}),tm=({items:e,className:t=""})=>X.jsx("ul",{className:`grid gap-x-6 gap-y-2 ${t}`,children:e.map(n=>X.jsxs("li",{className:"flex items-baseline gap-2.5",children:[X.jsx("i",{className:"size-2 shrink-0 rounded-full bg-brand"}),n]},n))});function VM({value:e,label:t}){return X.jsxs("div",{children:[X.jsxs("div",{className:"flex items-baseline justify-between text-sm",children:[X.jsx("span",{className:"text-white/70",children:t}),X.jsxs("b",{className:"text-lg",children:[e," %"]})]}),X.jsx("div",{className:"mt-1 h-1.5 rounded-full bg-white/15",children:X.jsx("div",{className:"h-full rounded-full bg-brand",style:{width:`${e}%`}})})]})}function hl({image:e,video:t,alt:n,className:i=""}){const[a,s]=Pn.useState(!1),r=Pn.useRef(null),o=Pn.useRef(null);return Pn.useEffect(()=>{a&&r.current.showModal()},[a]),Pn.useEffect(()=>{const l=o.current;if(!l||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const u=new IntersectionObserver(([h])=>{h.isIntersecting?l.play().catch(()=>{}):l.pause()},{threshold:.4});return u.observe(l),()=>u.disconnect()},[]),X.jsxs(X.Fragment,{children:[X.jsx("button",{type:"button",onClick:()=>s(!0),"aria-label":`Ampliar: ${n}`,className:`block w-full overflow-hidden cursor-zoom-in ${i}`,children:t?X.jsx("video",{ref:o,src:t,poster:e,muted:!0,loop:!0,playsInline:!0,className:"w-full h-full object-cover object-top"}):X.jsx("img",{src:e,alt:n,className:"w-full h-full object-cover object-top"})}),a&&X.jsxs("dialog",{ref:r,onClose:()=>s(!1),onClick:()=>r.current.close(),"aria-label":n,className:"m-auto max-w-[94vw] max-h-[94vh] bg-transparent text-white",children:[X.jsx("button",{type:"button",className:"block ml-auto mb-2 px-4 py-2 rounded-xl bg-white/15 text-sm font-medium",children:"Cerrar"}),t?X.jsx("video",{src:t,autoPlay:!0,muted:!0,loop:!0,controls:!0,playsInline:!0,onClick:l=>l.stopPropagation(),className:"w-[90vw] max-h-[82vh] rounded-xl"}):X.jsx("img",{src:e,alt:n,className:"w-[90vw] max-h-[82vh] object-contain rounded-xl"})]})]})}const WD=""+new URL("wialon-C_6yE1Yr.webp",import.meta.url).href,ZD=""+new URL("power-B1ivV90i.webp",import.meta.url).href,KD=""+new URL("dsc-DwRrnAqR.webp",import.meta.url).href,QD=""+new URL("iot-CcCL9YCb.webp",import.meta.url).href,JD=""+new URL("sira-ReZWUXlk.webp",import.meta.url).href,$D=""+new URL("traslado-DMAPByFW.webp",import.meta.url).href,tN=""+new URL("traslado-app-1QSFggPs.webp",import.meta.url).href,eN=""+new URL("alarmas-D5g5KKww.webp",import.meta.url).href,nN=""+new URL("alarmas-app-BjiDWsHz.webp",import.meta.url).href,iN=""+new URL("cora-Dod5wgG0.webp",import.meta.url).href,aN=""+new URL("custodia-CK9YlPyC.webp",import.meta.url).href,sN=""+new URL("custodia-app-DOGpg8cS.webp",import.meta.url).href,rN=""+new URL("geocrime-B2-AKsTe.webp",import.meta.url).href,oN=""+new URL("saferoute-Ha7eYYjL.webp",import.meta.url).href,lN=""+new URL("command-DR_jVfwx.webp",import.meta.url).href,uN=""+new URL("geocrime-D__qOTcH.mp4",import.meta.url).href,cN=""+new URL("saferoute-BSSfcDsh.mp4",import.meta.url).href,fN=""+new URL("command-Cu6BCJLu.mp4",import.meta.url).href,hN=[{name:"Liderman AI Security",type:"Inteligencia preventiva",scope:"6 módulos con información relevante para la operación",level:100,href:"#ai-security"},{name:"APP Liderman",type:"Bitácora digital",scope:"Bitácora digital con información en tiempo real",level:100,href:"#app"},{name:"Total Risk",type:"Valoración de riesgos",scope:"206 clientes activos en la plataforma",level:100,href:"#total-risk"},{name:"Control Access",type:"Gestión de control de accesos",scope:"4 clientes activos en la plataforma",level:100,href:"#accesos"},{name:"SIRA",type:"Reportes de incidencias con IA",scope:"Reportes de incidencias en HTML y PDF para cada cliente",level:100,href:"#sira"},{name:"Wialon Hosting",type:"Rastreo satelital",scope:"Rastreo satelital de vehículos",level:80,href:"#rastreo"},{name:"Power Manager",type:"Receptora de monitoreo",scope:"Recepta eventos de paneles de alarmas y módulos IP",level:75,href:"#rastreo"},{name:"DSC Connect Installer",type:"Administrador",scope:"Recepta eventos de paneles M2M y administra la App DSC",level:100,href:"#rastreo"},{name:"IOT CUBE",type:"Administradora SIM",scope:"Gestión de control de SIM para GPS",level:100,href:"#rastreo"}],dN=[{name:"Geocrime",tag:"Qué delitos ocurren y dónde",text:"Mapa de calor por tipo de delito, provincia y horario, con los actores delictivos de cada zona.",image:rN,video:uN},{name:"SafeRoute",tag:"La ruta más segura antes de salir",text:"Mide el riesgo de cada tramo, sugiere el mejor horario y alerta desvíos o paradas no autorizadas.",image:oN,video:cN},{name:"Command Center",tag:"Vigilancia del Fenómeno del Niño",text:"Sigue lluvias, ríos e inundaciones, y convierte los avisos oficiales en protocolos de reacción.",image:lN,video:fN}],XM=["Anticipa las amenazas","Decide con datos en tiempo real","Optimiza guardias y equipos","Protege la operación"],pN=["Análisis de transitabilidad","Análisis del rubro del negocio","Tablero de incidencias","Recomendaciones de seguridad","Boletín informativo semanal"],mN=[["Bitácora","Ingreso y salida de visitas, contratistas y transporte"],["Rondas","Registro y control del recorrido de los agentes"],["Incidencias","Novedades del servicio reportadas al momento"],["Asistencia","Ingreso y salida del personal de la empresa"],["Hombre operativo","El agente confirma por audio que está activo"],["Supervisión","Seguimiento y reporte en tiempo real"],["Accesos","Control de personas, vehículos y empleados"],["Consignas","Cuaderno digital con las órdenes del puesto"],["Botón de pánico","Aviso inmediato ante una emergencia"]],gN=["Vehicular","Visitantes","Asistencia de agentes","Asistencia administrativa","Rondas de agentes","Rondas de supervisión","Botón de pánico","Agendamiento de visitas"],_N=[["Identifica","El zonal registra en sitio los riesgos físicos, electrónicos y operativos."],["Valora","El líder de zona estima en dólares la pérdida que causaría cada riesgo."],["Reduce","Liderman y el cliente acuerdan tareas para eliminarlo o bajarlo."],["Da seguimiento","El historial muestra cuánto bajó el riesgo con cada acción."]],vN=[["Protege a su gente","Las amenazas graves se ven antes del incidente."],["Evita pérdidas","Sabe cuánto le costaría cada riesgo si ocurre."],["Invierte mejor","Corrige primero lo que más dinero expone."]],xN=[["Registro ágil","Escaneo inmediato de QR, barras y documentos."],["Trazabilidad real","Sincronización instantánea con la central de monitoreo."],["Evidencia digital","Respaldo fotográfico de visitantes, placas y guías."],["Reportes auditables","Informes por fecha, turno o instalación."]],SN=[{name:"Wialon Hosting",type:"Rastreo satelital",level:80,image:WD,text:"Plataforma para el rastreo satelital de los vehículos que trasladan mercadería de nuestros clientes y de la flota vehicular.",modules:["GPS personal","GPS vehicular","Candados satelitales","Aplicativos Wiatag"],advantages:!0},{name:"Power Manager",type:"Receptora de monitoreo y administradora de app móvil",level:75,image:ZD,text:"Recepta eventos de paneles de alarmas y módulos IP.",modules:["GPRS universales","DSC","EBS","Módulos IP","Módulos M2M"]},{name:"DSC Connect Installer",type:"Administrador",level:100,image:KD,text:"Recepta eventos de paneles M2M y es administrador de la App DSC.",modules:["Módulos M2M DSC","Módulos M2M universales"]},{name:"IOT CUBE",type:"Administradora SIM",level:100,image:QD,text:"Plataforma de gestión de control de SIM para GPS.",modules:["Tableros","Administración de SimCard"]}],qh={image:JD,steps:[["Genera","Un agente con inteligencia artificial elabora el reporte de incidencias de cada cliente."],["Entrega","El reporte queda disponible en HTML interactivo y en PDF."],["Reporta","Lo envía a cada uno de nuestros clientes."]],categories:["Security","Safety","Medio ambiente","Salud ocupacional"]},yN=[{name:"Plantilla de traslado",type:"Movimientos del personal operativo",level:100,start:"1 de enero de 2027",image:$D,phone:tN,text:"Plataforma web y móvil (APK) que permite controlar los movimientos del personal operativo en cada unidad.",modules:["Web","Celular (APK)"]},{name:"Liderman Alarmas",type:"Seguridad electrónica",level:50,start:"En proyecto",image:eN,phone:nN,text:"Control y gestión del servicio de instalación de alarmas, cámaras y proyectos de seguridad electrónica.",modules:["Alarmas","Cámaras","Seguridad electrónica"]},{name:"CORA",type:"Control Operativo de Reportes Automatizados",level:50,start:"En proceso, falta la central telefónica",image:iN,text:"Reportes automatizados mediante llamadas telefónicas que realiza un bot con soporte de inteligencia artificial.",modules:["Llamadas automáticas","Inteligencia artificial"]},{name:"Administración Custodia",type:"Control de custodias",level:50,start:"En proceso",image:aN,phone:sN,text:"Lleva el control de las custodias realizadas, con trazabilidad hacia finanzas y el cliente, para mejorar la atención y el servicio.",modules:["Trazabilidad","Finanzas","Clientes"]}],MN=""+new URL("telefono-hOMYBoCG.webp",import.meta.url).href,EN=""+new URL("equipo-AI8Qk2c5.webp",import.meta.url).href,bN=""+new URL("totalrisk-BcliRtqJ.webp",import.meta.url).href,kM=[["plataformas","Plataformas"],["ai-security","AI Security"],["app","APP"],["total-risk","Total Risk"],["accesos","Accesos"],["sira","SIRA"],["rastreo","Rastreo"],["implementacion","En implementación"]];function Yv({items:e,meterLabel:t}){const[n,i]=Pn.useState(0),a=e[n];return X.jsxs("div",{children:[X.jsx("div",{className:"flex flex-wrap gap-2",role:"group","aria-label":"Plataforma",children:e.map((s,r)=>X.jsx("button",{type:"button","aria-pressed":r===n,onClick:()=>i(r),className:`px-5 py-2.5 rounded-full border font-medium transition-colors ${r===n?"bg-gradient-to-r from-[#667eea] to-[#764ba2] border-transparent":"bg-[#12131b]/80 border-white/15 hover:bg-white/15"}`,children:s.name},s.name))}),X.jsxs("div",{className:"mt-4 grid lg:grid-cols-[5fr_8fr] gap-5",children:[X.jsxs("div",{className:"glass p-6 flex flex-col gap-4",children:[X.jsxs("div",{children:[X.jsx("h3",{className:"text-2xl font-semibold",children:a.name}),X.jsx("p",{className:"text-brand-soft",children:a.type})]}),X.jsx("p",{className:"text-white/80",children:a.text}),X.jsx($p,{items:a.modules}),a.advantages&&X.jsx(tm,{items:XM,className:"sm:grid-cols-2"}),X.jsxs("div",{className:"mt-auto grid gap-3",children:[a.start&&X.jsxs("p",{children:[X.jsx("span",{className:"text-white/70",children:"Inicio: "}),X.jsx("b",{className:"font-semibold",children:a.start})]}),X.jsx(VM,{value:a.level,label:t})]})]}),X.jsxs("div",{className:"flex items-center gap-4",children:[X.jsx("div",{className:"flex-1 min-w-0",children:X.jsx(hl,{image:a.image,alt:`Pantalla de ${a.name}`,className:`rounded-2xl border border-white/15 ${a.start?"aspect-[13/7]":"aspect-[7/4]"}`})}),a.phone&&X.jsx("div",{className:"w-[24%] shrink-0",children:X.jsx(hl,{image:a.phone,alt:`${a.name} en el celular`,className:"rounded-2xl border border-white/15"})})]},a.name)]})]})}const TN={plataformas:()=>X.jsx(Fa,{id:"plataformas",eyebrow:"Tecnología implementada",title:"Nueve plataformas activas, siete al 100 %",children:X.jsx("div",{className:"grid sm:grid-cols-2 lg:grid-cols-3 gap-4",children:hN.map(e=>X.jsxs("a",{href:e.href,className:"glass px-5 py-3.5 flex flex-col transition-colors hover:border-white/40",children:[X.jsxs("div",{className:"flex flex-wrap items-baseline justify-between gap-x-3",children:[X.jsx("h3",{className:"text-xl font-semibold",children:e.name}),X.jsx("p",{className:"text-sm text-brand-soft",children:e.type})]}),X.jsx("p",{className:"mt-1 mb-1.5 leading-snug text-white/80",children:e.scope}),X.jsx("div",{className:"mt-auto",children:X.jsx(VM,{value:e.level,label:"Funcionamiento"})})]},e.name))})}),"ai-security":()=>X.jsxs(Fa,{id:"ai-security",eyebrow:"Plataforma",title:"Liderman AI Security",children:[X.jsx("div",{className:"grid md:grid-cols-3 gap-5",children:dN.map(e=>X.jsxs("article",{className:"glass overflow-hidden",children:[X.jsx(hl,{image:e.image,video:e.video,alt:`Demostración de ${e.name}`,className:"aspect-video lg:aspect-[2.1]"}),X.jsxs("div",{className:"p-5",children:[X.jsx("h3",{className:"text-xl font-semibold",children:e.name}),X.jsx("p",{className:"text-brand-soft",children:e.tag}),X.jsx("p",{className:"mt-2 text-white/80",children:e.text})]})]},e.name))}),X.jsxs("div",{className:"mt-5 grid md:grid-cols-2 gap-5",children:[X.jsxs("div",{className:"glass p-5",children:[X.jsx("h3",{className:"mb-3 font-semibold",children:"Ventajas para el cliente"}),X.jsx(tm,{items:XM,className:"sm:grid-cols-2"})]}),X.jsxs("div",{className:"glass p-5",children:[X.jsx("h3",{className:"mb-3 font-semibold",children:"También incluye"}),X.jsx(tm,{items:pN,className:"sm:grid-cols-2 xl:grid-cols-[auto_auto_auto] xl:text-[15px]"})]})]})]}),app:()=>X.jsx(Fa,{id:"app",eyebrow:"Plataforma",title:"APP Liderman",intro:"Un celular por unidad. El cliente ve los registros y los informes en la plataforma web.",children:X.jsxs("div",{className:"grid lg:grid-cols-[3fr_9fr] gap-8 items-end",children:[X.jsx("img",{src:MN,alt:"Aplicación Liderman en un celular, pantalla de asistencia de personal",className:"hidden lg:block w-full max-h-[56vh] object-contain object-bottom"}),X.jsxs("div",{children:[X.jsx("div",{className:"grid sm:grid-cols-2 lg:grid-cols-3 gap-3",children:mN.map(([e,t])=>X.jsxs("div",{className:"glass px-5 py-4",children:[X.jsx("h3",{className:"text-lg font-semibold",children:e}),X.jsx("p",{className:"text-white/80",children:t})]},e))}),X.jsx("h3",{className:"mt-5 mb-2 font-semibold",children:"Módulos activos"}),X.jsx($p,{items:gN})]})]})}),"total-risk":()=>X.jsxs(Fa,{id:"total-risk",eyebrow:"Plataforma",title:"Total Risk: control de riesgos",intro:"206 clientes activos en la plataforma, con información en tiempo real.",children:[X.jsx("ol",{className:"grid sm:grid-cols-2 lg:grid-cols-4 gap-4",children:_N.map(([e,t],n)=>X.jsxs("li",{className:"glass p-5",children:[X.jsxs("h3",{className:"flex items-center gap-3 text-xl font-semibold",children:[X.jsx("span",{className:"grid place-items-center size-9 rounded-full bg-brand",children:n+1}),e]}),X.jsx("p",{className:"mt-3 text-white/80",children:t})]},e))}),X.jsxs("div",{className:"mt-5 grid lg:grid-cols-2 gap-5",children:[X.jsxs("div",{className:"glass p-6 flex flex-col justify-center gap-4",children:[X.jsx("h3",{className:"text-xl font-semibold",children:"Qué gana el cliente"}),vN.map(([e,t])=>X.jsxs("div",{children:[X.jsx("h4",{className:"font-semibold text-brand-soft",children:e}),X.jsx("p",{className:"text-white/80",children:t})]},e))]}),X.jsx(hl,{image:bN,alt:"Tablero de Total Risk",className:"rounded-2xl border border-white/15"})]})]}),accesos:()=>X.jsx(Fa,{id:"accesos",eyebrow:"Plataforma",title:"Control Access: gestión de control de accesos",intro:"4 clientes activos en la plataforma.",children:X.jsxs("div",{className:"grid lg:grid-cols-[7fr_5fr] gap-8 items-center",children:[X.jsx("div",{className:"grid sm:grid-cols-2 gap-4",children:xN.map(([e,t])=>X.jsxs("div",{className:"glass p-6",children:[X.jsx("h3",{className:"text-xl font-semibold",children:e}),X.jsx("p",{className:"mt-2 text-white/80",children:t})]},e))}),X.jsx("img",{src:EN,alt:"Equipo portátil de escaneo, vista frontal y posterior",className:"mx-auto max-h-[46vh]"})]})}),sira:()=>X.jsx(Fa,{id:"sira",eyebrow:"Plataforma",title:"SIRA: reportes de incidencias con IA",intro:"System Incident Reporting Automated. En funcionamiento, con 100 % de operatividad.",children:X.jsxs("div",{className:"grid lg:grid-cols-[5fr_8fr] gap-5",children:[X.jsxs("div",{className:"grid gap-4",children:[qh.steps.map(([e,t],n)=>X.jsxs("div",{className:"glass px-5 py-4",children:[X.jsxs("h3",{className:"flex items-center gap-3 text-xl font-semibold",children:[X.jsx("span",{className:"grid place-items-center size-8 rounded-full bg-gradient-to-r from-[#667eea] to-[#764ba2] text-base",children:n+1}),e]}),X.jsx("p",{className:"mt-2 text-white/80",children:t})]},e)),X.jsxs("div",{children:[X.jsx("h3",{className:"mb-2 font-semibold",children:"Clasifica las incidencias en"}),X.jsx($p,{items:qh.categories})]})]}),X.jsx(hl,{image:qh.image,alt:"Resumen ejecutivo de un reporte de SIRA",className:"rounded-2xl border border-white/15 self-center"})]})}),implementacion:()=>X.jsx(Fa,{id:"implementacion",eyebrow:"Próximas plataformas",title:"Cuatro proyectos en proceso de implementación",children:X.jsx(Yv,{items:yN,meterLabel:"Operatividad"})}),rastreo:()=>X.jsx(Fa,{id:"rastreo",eyebrow:"Plataformas",title:"Rastreo y monitoreo de alarmas",children:X.jsx(Yv,{items:SN,meterLabel:"Funcionamiento"})})},Ga=["inicio",...kM.map(([e])=>e)],jh=()=>{const e=window.location.hash.slice(1);return Ga.includes(e)?e:"inicio"};function AN(){const[e,t]=Pn.useState(jh),n=Ga.indexOf(e),i=TN[e];Pn.useEffect(()=>{const s=()=>t(jh()),r=d=>{const c=Ga[Ga.indexOf(jh())+d];c&&(window.location.hash=c)},o=d=>{const c={ArrowRight:1,PageDown:1,ArrowLeft:-1,PageUp:-1}[d.key];!c||document.querySelector("dialog[open]")||(d.preventDefault(),r(c))};let l=null;const u=d=>{const c=d.touches[0];l=d.touches.length===1&&d.target.tagName!=="CANVAS"&&!document.querySelector("dialog[open]")?[c.clientX,c.clientY]:null},h=d=>{if(!l)return;const c=d.changedTouches[0].clientX-l[0],p=d.changedTouches[0].clientY-l[1];l=null,Math.abs(c)>70&&Math.abs(c)>2*Math.abs(p)&&r(c<0?1:-1)};return window.addEventListener("hashchange",s),window.addEventListener("keydown",o),window.addEventListener("touchstart",u,{passive:!0}),window.addEventListener("touchend",h,{passive:!0}),()=>{window.removeEventListener("hashchange",s),window.removeEventListener("keydown",o),window.removeEventListener("touchstart",u),window.removeEventListener("touchend",h)}},[]);const a="pointer-events-auto grid place-items-center size-11 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 transition-colors";return X.jsxs("div",{className:"relative w-full h-screen supports-[height:100dvh]:h-dvh overflow-hidden bg-void",children:[X.jsx(D1,{links:kM,active:e}),X.jsx(jD,{active:!i,children:i&&X.jsx(i,{},e)}),X.jsxs("div",{className:"fixed bottom-[max(1rem,env(safe-area-inset-bottom))] inset-x-0 z-40 pointer-events-none flex items-center justify-center gap-4 text-sm",children:[n>0&&X.jsx("a",{href:`#${Ga[n-1]}`,"aria-label":"Pantalla anterior",className:a,children:"←"}),X.jsxs("span",{className:"px-3 py-1 rounded-full bg-void/80 text-white/75 tabular-nums",children:[n+1," / ",Ga.length]}),n<Ga.length-1&&X.jsx("a",{href:`#${Ga[n+1]}`,"aria-label":"Pantalla siguiente",className:a,children:"→"})]})]})}C1.createRoot(document.getElementById("root")).render(X.jsx(Pn.StrictMode,{children:X.jsx(AN,{})}));
