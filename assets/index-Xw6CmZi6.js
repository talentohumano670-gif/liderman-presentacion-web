(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function n(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(a){if(a.ep)return;a.ep=!0;const s=n(a);fetch(a.href,s)}})();var Kv={exports:{}},cf={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var iE=Symbol.for("react.transitional.element"),aE=Symbol.for("react.fragment");function Qv(e,t,n){var i=null;if(n!==void 0&&(i=""+n),t.key!==void 0&&(i=""+t.key),"key"in t){n={};for(var a in t)a!=="key"&&(n[a]=t[a])}else n=t;return t=n.ref,{$$typeof:iE,type:e,key:i,ref:t!==void 0?t:null,props:n}}cf.Fragment=aE;cf.jsx=Qv;cf.jsxs=Qv;Kv.exports=cf;var N=Kv.exports,Jv={exports:{}},Ut={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sm=Symbol.for("react.transitional.element"),sE=Symbol.for("react.portal"),rE=Symbol.for("react.fragment"),oE=Symbol.for("react.strict_mode"),lE=Symbol.for("react.profiler"),cE=Symbol.for("react.consumer"),uE=Symbol.for("react.context"),fE=Symbol.for("react.forward_ref"),hE=Symbol.for("react.suspense"),dE=Symbol.for("react.memo"),$v=Symbol.for("react.lazy"),pE=Symbol.for("react.activity"),mE=Symbol.for("react.view_transition"),Zg=Symbol.iterator;function gE(e){return e===null||typeof e!="object"?null:(e=Zg&&e[Zg]||e["@@iterator"],typeof e=="function"?e:null)}var tx={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ex=Object.assign,nx={};function So(e,t,n){this.props=e,this.context=t,this.refs=nx,this.updater=n||tx}So.prototype.isReactComponent={};So.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};So.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function ix(){}ix.prototype=So.prototype;function rm(e,t,n){this.props=e,this.context=t,this.refs=nx,this.updater=n||tx}var om=rm.prototype=new ix;om.constructor=rm;ex(om,So.prototype);om.isPureReactComponent=!0;var Kg=Array.isArray;function td(){}var be={H:null,A:null,T:null,S:null},ax=Object.prototype.hasOwnProperty;function lm(e,t,n){var i=n.ref;return{$$typeof:sm,type:e,key:t,ref:i!==void 0?i:null,props:n}}function _E(e,t){return lm(e.type,t,e.props)}function cm(e){return typeof e=="object"&&e!==null&&e.$$typeof===sm}function vE(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Qg=/\/+/g;function zf(e,t){return typeof e=="object"&&e!==null&&e.key!=null?vE(""+e.key):t.toString(36)}function xE(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(td,td):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Er(e,t,n,i,a){var s=typeof e;(s==="undefined"||s==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(s){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case sm:case sE:r=!0;break;case $v:return r=e._init,Er(r(e._payload),t,n,i,a)}}if(r)return a=a(e),r=i===""?"."+zf(e,0):i,Kg(a)?(n="",r!=null&&(n=r.replace(Qg,"$&/")+"/"),Er(a,t,n,"",function(c){return c})):a!=null&&(cm(a)&&(a=_E(a,n+(a.key==null||e&&e.key===a.key?"":(""+a.key).replace(Qg,"$&/")+"/")+r)),t.push(a)),1;r=0;var o=i===""?".":i+":";if(Kg(e))for(var l=0;l<e.length;l++)i=e[l],s=o+zf(i,l),r+=Er(i,t,n,s,a);else if(l=gE(e),typeof l=="function")for(e=l.call(e),l=0;!(i=e.next()).done;)i=i.value,s=o+zf(i,l++),r+=Er(i,t,n,s,a);else if(s==="object"){if(typeof e.then=="function")return Er(xE(e),t,n,i,a);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return r}function Jl(e,t,n){if(e==null)return e;var i=[],a=0;return Er(e,i,"","",function(s){return t.call(n,s,a++)}),i}function SE(e){if(e._status===-1){var t=e._result,n=t();n.then(function(i){(e._status===0||e._status===-1)&&(e._status=1,e._result=i,n.status===void 0&&(n.status="fulfilled",n.value=i))},function(i){(e._status===0||e._status===-1)&&(e._status=2,e._result=i,n.status===void 0&&(n.status="rejected",n.reason=i))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var Jg=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function sx(e){var t=be.T,n={};n.types=t!==null?t.types:null,be.T=n;try{var i=e(),a=be.S;a!==null&&a(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(td,Jg)}catch(s){Jg(s)}finally{t!==null&&n.types!==null&&(t.types=n.types),be.T=t}}function rx(e){var t=be.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else sx(rx.bind(null,e))}var yE={map:Jl,forEach:function(e,t,n){Jl(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Jl(e,function(){t++}),t},toArray:function(e){return Jl(e,function(t){return t})||[]},only:function(e){if(!cm(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Ut.Activity=pE;Ut.Children=yE;Ut.Component=So;Ut.Fragment=rE;Ut.Profiler=lE;Ut.PureComponent=rm;Ut.StrictMode=oE;Ut.Suspense=hE;Ut.ViewTransition=mE;Ut.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=be;Ut.__COMPILER_RUNTIME={__proto__:null,c:function(e){return be.H.useMemoCache(e)}};Ut.addTransitionType=rx;Ut.cache=function(e){return function(){return e.apply(null,arguments)}};Ut.cacheSignal=function(){return null};Ut.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=ex({},e.props),a=e.key;if(t!=null)for(s in t.key!==void 0&&(a=""+t.key),t)!ax.call(t,s)||s==="key"||s==="__self"||s==="__source"||s==="ref"&&t.ref===void 0||(i[s]=t[s]);var s=arguments.length-2;if(s===1)i.children=n;else if(1<s){for(var r=Array(s),o=0;o<s;o++)r[o]=arguments[o+2];i.children=r}return lm(e.type,a,i)};Ut.createContext=function(e){return e={$$typeof:uE,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:cE,_context:e},e};Ut.createElement=function(e,t,n){var i,a={},s=null;if(t!=null)for(i in t.key!==void 0&&(s=""+t.key),t)ax.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(a[i]=t[i]);var r=arguments.length-2;if(r===1)a.children=n;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];a.children=o}if(e&&e.defaultProps)for(i in r=e.defaultProps,r)a[i]===void 0&&(a[i]=r[i]);return lm(e,s,a)};Ut.createRef=function(){return{current:null}};Ut.forwardRef=function(e){return{$$typeof:fE,render:e}};Ut.isValidElement=cm;Ut.lazy=function(e){return{$$typeof:$v,_payload:{_status:-1,_result:e},_init:SE}};Ut.memo=function(e,t){return{$$typeof:dE,type:e,compare:t===void 0?null:t}};Ut.startTransition=sx;Ut.unstable_useCacheRefresh=function(){return be.H.useCacheRefresh()};Ut.use=function(e){return be.H.use(e)};Ut.useActionState=function(e,t,n){return be.H.useActionState(e,t,n)};Ut.useCallback=function(e,t){return be.H.useCallback(e,t)};Ut.useContext=function(e){return be.H.useContext(e)};Ut.useDebugValue=function(){};Ut.useDeferredValue=function(e,t){return be.H.useDeferredValue(e,t)};Ut.useEffect=function(e,t){return be.H.useEffect(e,t)};Ut.useEffectEvent=function(e){return be.H.useEffectEvent(e)};Ut.useId=function(){return be.H.useId()};Ut.useImperativeHandle=function(e,t,n){return be.H.useImperativeHandle(e,t,n)};Ut.useInsertionEffect=function(e,t){return be.H.useInsertionEffect(e,t)};Ut.useLayoutEffect=function(e,t){return be.H.useLayoutEffect(e,t)};Ut.useMemo=function(e,t){return be.H.useMemo(e,t)};Ut.useOptimistic=function(e,t){return be.H.useOptimistic(e,t)};Ut.useReducer=function(e,t,n){return be.H.useReducer(e,t,n)};Ut.useRef=function(e){return be.H.useRef(e)};Ut.useState=function(e){return be.H.useState(e)};Ut.useSyncExternalStore=function(e,t,n){return be.H.useSyncExternalStore(e,t,n)};Ut.useTransition=function(){return be.H.useTransition()};Ut.version="19.3.1";Jv.exports=Ut;var Pn=Jv.exports,ox={exports:{}},uf={},lx={exports:{}},cx={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(w,I){var j=w.length;w.push(I);t:for(;0<j;){var J=j-1>>>1,nt=w[J];if(0<a(nt,I))w[J]=I,w[j]=nt,j=J;else break t}}function n(w){return w.length===0?null:w[0]}function i(w){if(w.length===0)return null;var I=w[0],j=w.pop();if(j!==I){w[0]=j;t:for(var J=0,nt=w.length,gt=nt>>>1;J<gt;){var yt=2*(J+1)-1,Ht=w[yt],Vt=yt+1,Nt=w[Vt];if(0>a(Ht,j))Vt<nt&&0>a(Nt,Ht)?(w[J]=Nt,w[Vt]=j,J=Vt):(w[J]=Ht,w[yt]=j,J=yt);else if(Vt<nt&&0>a(Nt,j))w[J]=Nt,w[Vt]=j,J=Vt;else break t}}return I}function a(w,I){var j=w.sortIndex-I.sortIndex;return j!==0?j:w.id-I.id}if(e.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var s=performance;e.unstable_now=function(){return s.now()}}else{var r=Date,o=r.now();e.unstable_now=function(){return r.now()-o}}var l=[],c=[],h=1,d=null,u=3,p=!1,_=!1,M=!1,g=!1,f=typeof setTimeout=="function"?setTimeout:null,m=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;function y(w){for(var I=n(c);I!==null;){if(I.callback===null)i(c);else if(I.startTime<=w)i(c),I.sortIndex=I.expirationTime,t(l,I);else break;I=n(c)}}function A(w){if(M=!1,y(w),!_)if(n(l)!==null)_=!0,T||(T=!0,H());else{var I=n(c);I!==null&&F(A,I.startTime-w)}}var T=!1,C=-1,S=5,R=-1;function U(){return g?!0:!(e.unstable_now()-R<S)}function D(){if(g=!1,T){var w=e.unstable_now();R=w;var I=!0;try{t:{_=!1,M&&(M=!1,m(C),C=-1),p=!0;var j=u;try{e:{for(y(w),d=n(l);d!==null&&!(d.expirationTime>w&&U());){var J=d.callback;if(typeof J=="function"){d.callback=null,u=d.priorityLevel;var nt=J(d.expirationTime<=w);if(w=e.unstable_now(),typeof nt=="function"){d.callback=nt,y(w),I=!0;break e}d===n(l)&&i(l),y(w)}else i(l);d=n(l)}if(d!==null)I=!0;else{var gt=n(c);gt!==null&&F(A,gt.startTime-w),I=!1}}break t}finally{d=null,u=j,p=!1}I=void 0}}finally{I?H():T=!1}}}var H;if(typeof v=="function")H=function(){v(D)};else if(typeof MessageChannel<"u"){var q=new MessageChannel,W=q.port2;q.port1.onmessage=D,H=function(){W.postMessage(null)}}else H=function(){f(D,0)};function F(w,I){C=f(function(){w(e.unstable_now())},I)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(w){w.callback=null},e.unstable_forceFrameRate=function(w){0>w||125<w?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):S=0<w?Math.floor(1e3/w):5},e.unstable_getCurrentPriorityLevel=function(){return u},e.unstable_next=function(w){switch(u){case 1:case 2:case 3:var I=3;break;default:I=u}var j=u;u=I;try{return w()}finally{u=j}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(w,I){switch(w){case 1:case 2:case 3:case 4:case 5:break;default:w=3}var j=u;u=w;try{return I()}finally{u=j}},e.unstable_scheduleCallback=function(w,I,j){var J=e.unstable_now();switch(typeof j=="object"&&j!==null?(j=j.delay,j=typeof j=="number"&&0<j?J+j:J):j=J,w){case 1:var nt=-1;break;case 2:nt=250;break;case 5:nt=1073741823;break;case 4:nt=1e4;break;default:nt=5e3}return nt=j+nt,w={id:h++,callback:I,priorityLevel:w,startTime:j,expirationTime:nt,sortIndex:-1},j>J?(w.sortIndex=j,t(c,w),n(l)===null&&w===n(c)&&(M?(m(C),C=-1):M=!0,F(A,j-J))):(w.sortIndex=nt,t(l,w),_||p||(_=!0,T||(T=!0,H()))),w},e.unstable_shouldYield=U,e.unstable_wrapCallback=function(w){var I=u;return function(){var j=u;u=I;try{return w.apply(this,arguments)}finally{u=j}}}})(cx);lx.exports=cx;var ME=lx.exports,ux={exports:{}},xn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var EE=Pn;function fx(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Na(){}var Tn={d:{f:Na,r:function(){throw Error(fx(522))},D:Na,C:Na,L:Na,m:Na,X:Na,S:Na,M:Na},p:0,findDOMNode:null},bE=Symbol.for("react.portal"),TE=Symbol.for("react.recoverable"),$g=Symbol.for("react.optimistic_key");function AE(e,t,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:bE,key:i==null?null:i===$g?$g:""+i,children:e,containerInfo:t,implementation:n}}var $o=EE.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function ff(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}xn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Tn;xn.browser=function(e){return{$$typeof:TE,_reason:e}};xn.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(fx(299));return AE(e,t,null,n)};xn.flushSync=function(e){var t=$o.T,n=Tn.p;try{if($o.T=null,Tn.p=2,e)return e()}finally{$o.T=t,Tn.p=n,Tn.d.f()}};xn.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Tn.d.C(e,t))};xn.prefetchDNS=function(e){typeof e=="string"&&Tn.d.D(e)};xn.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,i=ff(n,t.crossOrigin),a=typeof t.integrity=="string"?t.integrity:void 0,s=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?Tn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:a,fetchPriority:s}):n==="script"&&Tn.d.X(e,{crossOrigin:i,integrity:a,fetchPriority:s,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};xn.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=ff(t.as,t.crossOrigin);Tn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&Tn.d.M(e)};xn.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,i=ff(n,t.crossOrigin);Tn.d.L(e,n,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};xn.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=ff(t.as,t.crossOrigin);Tn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else Tn.d.m(e)};xn.requestFormReset=function(e){Tn.d.r(e)};xn.unstable_batchedUpdates=function(e,t){return e(t)};xn.useFormState=function(e,t,n){return $o.H.useFormState(e,t,n)};xn.useFormStatus=function(){return $o.H.useHostTransitionStatus()};xn.version="19.3.1";function hx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(hx)}catch(e){console.error(e)}}hx(),ux.exports=xn;var RE=ux.exports;/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ke=ME,dx=Pn,CE=RE;function K(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function px(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Ol(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function mx(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function gx(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function t0(e){if(Ol(e)!==e)throw Error(K(188))}function wE(e){var t=e.alternate;if(!t){if(t=Ol(e),t===null)throw Error(K(188));return t!==e?null:e}for(var n=e,i=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(i=a.return,i!==null){n=i;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return t0(a),e;if(s===i)return t0(a),t;s=s.sibling}throw Error(K(188))}if(n.return!==i.return)n=a,i=s;else{for(var r=!1,o=a.child;o;){if(o===n){r=!0,n=a,i=s;break}if(o===i){r=!0,i=a,n=s;break}o=o.sibling}if(!r){for(o=s.child;o;){if(o===n){r=!0,n=s,i=a;break}if(o===i){r=!0,i=s,n=a;break}o=o.sibling}if(!r)throw Error(K(189))}}if(n.alternate!==i)throw Error(K(190))}if(n.tag!==3)throw Error(K(188));return n.stateNode.current===n?e:t}function _x(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=_x(e),t!==null)return t;e=e.sibling}return null}function Hn(e,t,n,i,a,s){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,i,a,s)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&Hn(e.child,t,n,i,a,s))return!0;e=e.sibling}return!1}function tr(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function e0(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function vx(e){var t=[null,null],n=tr(e);return n===null||xx(t,e,n.child,{foundSelf:!1}),t}function xx(e,t,n,i){for(;n!==null;){if(n===t)i.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(i.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&xx(e,t,n.child,i))return!0;n=n.sibling}return!1}function Ze(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(K(559))}}var Cr=null,ed=null;function DE(e,t,n){return e===n?!0:e===t?(Cr=e,!0):!1}function NE(e,t,n){return e===n?(ed=e,!1):e===t?(ed!==null&&(Cr=e),!0):!1}function n0(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function nd(e,t,n){for(var i=0,a=e;a;a=n(a))i++;a=0;for(var s=t;s;s=n(s))a++;for(;0<i-a;)e=n(e),i--;for(;0<a-i;)t=n(t),a--;for(;i--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var xe=Object.assign,UE=Symbol.for("react.element"),$l=Symbol.for("react.transitional.element"),Yo=Symbol.for("react.portal"),wr=Symbol.for("react.fragment"),Sx=Symbol.for("react.strict_mode"),id=Symbol.for("react.profiler"),yx=Symbol.for("react.consumer"),Hi=Symbol.for("react.context"),um=Symbol.for("react.forward_ref"),ad=Symbol.for("react.suspense"),sd=Symbol.for("react.suspense_list"),fm=Symbol.for("react.memo"),Xa=Symbol.for("react.lazy"),rd=Symbol.for("react.activity"),LE=Symbol.for("react.legacy_hidden"),OE=Symbol.for("react.memo_cache_sentinel"),od=Symbol.for("react.view_transition"),PE=Symbol.for("react.recoverable"),i0=Symbol.iterator;function Uo(e){return e===null||typeof e!="object"?null:(e=i0&&e[i0]||e["@@iterator"],typeof e=="function"?e:null)}var IE=Symbol.for("react.client.reference");function ld(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===IE?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case wr:return"Fragment";case id:return"Profiler";case Sx:return"StrictMode";case ad:return"Suspense";case sd:return"SuspenseList";case rd:return"Activity";case od:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Yo:return"Portal";case Hi:return e.displayName||"Context";case yx:return(e._context.displayName||"Context")+".Consumer";case um:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case fm:return t=e.displayName||null,t!==null?t:ld(e.type)||"Memo";case Xa:t=e._payload,e=e._init;try{return ld(e(t))}catch{}}return null}var qo=Array.isArray,Dt=dx.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,se=CE.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Fs={pending:!1,data:null,method:null,action:null},cd=[],Dr=-1;function ta(e){return{current:e}}function un(e){0>Dr||(e.current=cd[Dr],cd[Dr]=null,Dr--)}function Te(e,t){Dr++,cd[Dr]=e.current,e.current=t}var Yi=ta(null),ml=ta(null),es=ta(null),Eu=ta(null);function bu(e,t){switch(Te(es,t),Te(ml,e),Te(Yi,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?g_(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=g_(t),e=Xy(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}un(Yi),Te(Yi,e)}function to(){un(Yi),un(ml),un(es)}function ud(e){var t=e.memoizedState;t!==null&&(uo._currentValue=t.memoizedState,Te(Eu,e)),t=Yi.current;var n=Xy(t,e.type);t!==n&&(Te(ml,e),Te(Yi,n))}function Tu(e){ml.current===e&&(un(Yi),un(ml)),Eu.current===e&&(un(Eu),uo._currentValue=Fs)}var Ff,a0;function Ba(e){if(Ff===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Ff=t&&t[1]||"",a0=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ff+e+a0}var Bf=!1;function Hf(e,t){if(!e||Bf)return"";Bf=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var d=function(){throw Error()};if(Object.defineProperty(d.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(d,[])}catch(_){var u=_}Reflect.construct(e,[],d)}else{try{d.call()}catch(_){u=_}d=!1;try{var p=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),d=!0,new e}finally{d&&(p!==void 0?Object.defineProperty(e.prototype,"props",p):delete e.prototype.props)}}}else{try{throw Error()}catch(_){u=_}(d=e())&&typeof d.catch=="function"&&d.catch(function(){})}}catch(_){if(_&&u&&typeof _.stack=="string")return[_.stack,u.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=i.DetermineComponentFrameRoot(),r=s[0],o=s[1];if(r&&o){var l=r.split(`
`),c=o.split(`
`);for(a=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;a<c.length&&!c[a].includes("DetermineComponentFrameRoot");)a++;if(i===l.length||a===c.length)for(i=l.length-1,a=c.length-1;1<=i&&0<=a&&l[i]!==c[a];)a--;for(;1<=i&&0<=a;i--,a--)if(l[i]!==c[a]){if(i!==1||a!==1)do if(i--,a--,0>a||l[i]!==c[a]){var h=`
`+l[i].replace(" at new "," at ");return e.displayName&&h.includes("<anonymous>")&&(h=h.replace("<anonymous>",e.displayName)),h}while(1<=i&&0<=a);break}}}finally{Bf=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?Ba(n):""}function zE(e,t){switch(e.tag){case 26:case 27:case 5:return Ba(e.type);case 16:return Ba("Lazy");case 13:return e.child!==t&&t!==null?Ba("Suspense Fallback"):Ba("Suspense");case 19:return Ba("SuspenseList");case 0:case 15:return Hf(e.type,!1);case 11:return Hf(e.type.render,!1);case 1:return Hf(e.type,!0);case 31:return Ba("Activity");case 30:return Ba("ViewTransition");default:return""}}function s0(e){try{var t="",n=null;do t+=zE(e,n),n=e,e=e.return;while(e);return t}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var fd=Object.prototype.hasOwnProperty,hm=Ke.unstable_scheduleCallback,Gf=Ke.unstable_cancelCallback,FE=Ke.unstable_shouldYield,BE=Ke.unstable_requestPaint,Qn=Ke.unstable_now,HE=Ke.unstable_getCurrentPriorityLevel,Mx=Ke.unstable_ImmediatePriority,Ex=Ke.unstable_UserBlockingPriority,Au=Ke.unstable_NormalPriority,GE=Ke.unstable_LowPriority,bx=Ke.unstable_IdlePriority,VE=Ke.log,XE=Ke.unstable_setDisableYieldValue,Pl=null,Jn=null;function Wa(e){if(typeof VE=="function"&&XE(e),Jn&&typeof Jn.setStrictMode=="function")try{Jn.setStrictMode(Pl,e)}catch{}}var $n=Math.clz32?Math.clz32:YE,kE=Math.log,jE=Math.LN2;function YE(e){return e>>>=0,e===0?32:31-(kE(e)/jE|0)|0}var tc=256,ec=262144,nc=4194304;function Cs(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function hf(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var a=0,s=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var o=i&134217727;return o!==0?(i=o&~s,i!==0?a=Cs(i):(r&=o,r!==0?a=Cs(r):n||(n=o&~e,n!==0&&(a=Cs(n))))):(o=i&~s,o!==0?a=Cs(o):r!==0?a=Cs(r):n||(n=i&~e,n!==0&&(a=Cs(n)))),a===0?0:t!==0&&t!==a&&!(t&s)&&(s=a&-a,n=t&-t,s>=n||s===32&&(n&4194048)!==0)?t:a}function Il(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function Tx(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var i=31-$n(n),a=1<<i;t|=e[i],n&=~a}return t}function qE(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ax(){var e=nc;return nc<<=1,!(nc&62914560)&&(nc=4194304),e}function Vf(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function zl(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function WE(e,t,n,i,a,s){var r=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,l=e.expirationTimes,c=e.hiddenUpdates;for(n=r&~n;0<n;){var h=31-$n(n),d=1<<h;o[h]=0,l[h]=-1;var u=c[h];if(u!==null)for(c[h]=null,h=0;h<u.length;h++){var p=u[h];p!==null&&(p.lane&=-536870913)}n&=~d}i!==0&&Rx(e,i,0),s!==0&&a===0&&e.tag!==0&&(e.suspendedLanes|=s&~(r&~t))}function Rx(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-$n(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&261930}function Cx(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-$n(n),a=1<<i;a&t|e[i]&t&&(e[i]|=t),n&=~a}}function wx(e,t){var n=t&-t;return n=n&42?1:dm(n),n&(e.suspendedLanes|t)?0:n}function dm(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function pm(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function Dx(){var e=se.p;return e!==0?e:(e=window.event,e===void 0?32:uM(e.type))}function r0(e,t){var n=se.p;try{return se.p=e,t()}finally{se.p=n}}var Ta=Math.random().toString(36).slice(2),rn="__reactFiber$"+Ta,Gn="__reactProps$"+Ta,yo="__reactContainer$"+Ta,o0="__reactEvents$"+Ta,ZE="__reactListeners$"+Ta,KE="__reactHandles$"+Ta,l0="__reactResources$"+Ta,Fl="__reactMarker$"+Ta,Ru="__reactLoad$"+Ta;function df(e){delete e[rn],delete e[Gn],delete e[ZE],delete e[KE]}function Ls(e){var t;if(t=e[rn])return t;for(var n=e.parentNode;n;){if(t=n[yo]||n[rn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=b_(e);e!==null;){if(n=e[rn])return n;e=b_(e)}return t}e=n,n=e.parentNode}return null}function Mo(e){if(e=e[rn]||e[yo]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Wo(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(K(33))}function Gr(e){var t=e[l0];return t||(t=e[l0]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function nn(e){e[Fl]=!0}function Nx(e){e[Ru]=void 0}var Ux=new Set,Lx={};function er(e,t){eo(e,t),eo(e+"Capture",t)}function eo(e,t){for(Lx[e]=t,e=0;e<t.length;e++)Ux.add(t[e])}var QE=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),c0={},u0={};function JE(e){return fd.call(u0,e)?!0:fd.call(c0,e)?!1:QE.test(e)?u0[e]=!0:(c0[e]=!0,!1)}var ie=!1;function f0(){var e=ie;return ie=!1,e}function Kc(e,t,n){if(JE(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function ic(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function ia(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,i)}}function qn(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Ox(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function $E(e,t,n){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var a=i.get,s=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(r){n=""+r,s.call(this,r)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function hd(e){if(!e._valueTracker){var t=Ox(e)?"checked":"value";e._valueTracker=$E(e,t,""+e[t])}}function Px(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=Ox(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}var tb=/[\n"\\]/g;function di(e){return e.replace(tb,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function dd(e,t,n,i,a,s,r,o){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),t!=null?r==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+qn(t)):e.value!==""+qn(t)&&(e.value=""+qn(t)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),t!=null?r==="number"&&e.value==t?Xf(e,qn(e.value)):Xf(e,qn(t)):n!=null?Xf(e,qn(n)):i!=null&&e.removeAttribute("value"),a==null&&s!=null&&(e.defaultChecked=!!s),a!=null&&(e.checked=a&&typeof a!="function"&&typeof a!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+qn(o):e.removeAttribute("name")}function Ix(e,t,n,i,a,s,r,o){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(e.type=s),t!=null||n!=null){if(!(s!=="submit"&&s!=="reset"||t!=null)){hd(e);return}n=n!=null?""+qn(n):"",t=t!=null?""+qn(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}i=i??a,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=o?e.checked:!!i,e.defaultChecked=!!i,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),hd(e)}function Xf(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Vr(e,t,n,i){if(e=e.options,t){t={};for(var a=0;a<n.length;a++)t["$"+n[a]]=!0;for(n=0;n<e.length;n++)a=t.hasOwnProperty("$"+e[n].value),e[n].selected!==a&&(e[n].selected=a),a&&i&&(e[n].defaultSelected=!0)}else{for(n=""+qn(n),t=null,a=0;a<e.length;a++){if(e[a].value===n){e[a].selected=!0,i&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function zx(e,t,n){if(t!=null&&(t=""+qn(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+qn(n):""}function Fx(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(K(92));if(qo(i)){if(1<i.length)throw Error(K(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=qn(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i),hd(e)}function no(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var eb=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function h0(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||eb.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function Bx(e,t,n){if(t!=null&&typeof t!="object")throw Error(K(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="",ie=!0);for(var a in t)i=t[a],t.hasOwnProperty(a)&&n[a]!==i&&(h0(e,a,i),ie=!0)}else for(var s in t)t.hasOwnProperty(s)&&h0(e,s,t[s])}function mm(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var nb=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),ib=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Qc(e){return ib.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Gi(){}var pd=null;function gm(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Nr=null,Xr=null;function d0(e){var t=Mo(e);if(t&&(e=t.stateNode)){var n=e[Gn]||null;t:switch(e=t.stateNode,t.type){case"input":if(dd(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+di(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var a=i[Gn]||null;if(!a)throw Error(K(90));dd(i,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&Px(i)}break t;case"textarea":zx(e,n.value,n.defaultValue);break t;case"select":t=n.value,t!=null&&Vr(e,!!n.multiple,t,!1)}}}var kf=!1;function Hx(e,t,n){if(kf)return e(t,n);kf=!0;try{var i=e(t);return i}finally{if(kf=!1,(Nr!==null||Xr!==null)&&(Rf(),Nr&&(t=Nr,e=Xr,Xr=Nr=null,d0(t),e)))for(t=0;t<e.length;t++)d0(e[t])}}function gl(e,t){var n=e.stateNode;if(n===null)return null;var i=n[Gn]||null;if(i===null)return null;n=i[t];t:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break t;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(K(231,t,typeof n));return n}var va=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),md=!1;if(va)try{var Lo={};Object.defineProperty(Lo,"passive",{get:function(){md=!0}}),window.addEventListener("test",Lo,Lo),window.removeEventListener("test",Lo,Lo)}catch{md=!1}var Za=null,_m=null,Jc=null;function Gx(){if(Jc)return Jc;var e,t=_m,n=t.length,i,a="value"in Za?Za.value:Za.textContent,s=a.length;for(e=0;e<n&&t[e]===a[e];e++);var r=n-e;for(i=1;i<=r&&t[n-i]===a[s-i];i++);return Jc=a.slice(e,1<i?1-i:void 0)}function $c(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function ac(){return!0}function p0(){return!1}function wn(e){function t(n,i,a,s,r){this._reactName=n,this._targetInst=a,this.type=i,this.nativeEvent=s,this.target=r,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?ac:p0,this.isPropagationStopped=p0,this}return xe(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=ac)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=ac)},persist:function(){},isPersistent:ac}),t}var vs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},pf=wn(vs),Bl=xe({},vs,{view:0,detail:0}),ab=wn(Bl),jf,Yf,Oo,mf=xe({},Bl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:vm,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Oo&&(Oo&&e.type==="mousemove"?(jf=e.screenX-Oo.screenX,Yf=e.screenY-Oo.screenY):Yf=jf=0,Oo=e),jf)},movementY:function(e){return"movementY"in e?e.movementY:Yf}}),m0=wn(mf),sb=xe({},mf,{dataTransfer:0}),rb=wn(sb),ob=xe({},Bl,{relatedTarget:0}),qf=wn(ob),lb=xe({},vs,{animationName:0,elapsedTime:0,pseudoElement:0}),cb=wn(lb),ub=xe({},vs,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),fb=wn(ub),hb=xe({},vs,{data:0}),g0=wn(hb),db={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},pb={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},mb={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function gb(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=mb[e])?!!t[e]:!1}function vm(){return gb}var _b=xe({},Bl,{key:function(e){if(e.key){var t=db[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=$c(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?pb[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:vm,charCode:function(e){return e.type==="keypress"?$c(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?$c(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),vb=wn(_b),xb=xe({},mf,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),_0=wn(xb),Sb=xe({},vs,{submitter:0}),yb=wn(Sb),Mb=xe({},Bl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:vm}),Eb=wn(Mb),bb=xe({},vs,{propertyName:0,elapsedTime:0,pseudoElement:0}),Tb=wn(bb),Ab=xe({},mf,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Rb=wn(Ab),Cb=xe({},vs,{newState:0,oldState:0,source:0}),wb=wn(Cb),Db=[9,13,27,32],xm=va&&"CompositionEvent"in window,tl=null;va&&"documentMode"in document&&(tl=document.documentMode);var Nb=va&&"TextEvent"in window&&!tl,Vx=va&&(!xm||tl&&8<tl&&11>=tl),v0=" ",x0=!1;function Xx(e,t){switch(e){case"keyup":return Db.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function kx(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ur=!1;function Ub(e,t){switch(e){case"compositionend":return kx(t);case"keypress":return t.which!==32?null:(x0=!0,v0);case"textInput":return e=t.data,e===v0&&x0?null:e;default:return null}}function Lb(e,t){if(Ur)return e==="compositionend"||!xm&&Xx(e,t)?(e=Gx(),Jc=_m=Za=null,Ur=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Vx&&t.locale!=="ko"?null:t.data;default:return null}}var Ob={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function S0(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Ob[e.type]:t==="textarea"}function jx(e,t,n,i){Nr?Xr?Xr.push(i):Xr=[i]:Nr=i,t=Zu(t,"onChange"),0<t.length&&(n=new pf("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var el=null,_l=null;function Pb(e){Hy(e,0)}function gf(e){var t=Wo(e);if(Px(t))return e}function y0(e,t){if(e==="change")return t}var Yx=!1;if(va){var Wf;if(va){var Zf="oninput"in document;if(!Zf){var M0=document.createElement("div");M0.setAttribute("oninput","return;"),Zf=typeof M0.oninput=="function"}Wf=Zf}else Wf=!1;Yx=Wf&&(!document.documentMode||9<document.documentMode)}function E0(){el&&(el.detachEvent("onpropertychange",qx),_l=el=null)}function qx(e){if(e.propertyName==="value"&&gf(_l)){var t=[];jx(t,_l,e,gm(e)),Hx(Pb,t)}}function Ib(e,t,n){e==="focusin"?(E0(),el=t,_l=n,el.attachEvent("onpropertychange",qx)):e==="focusout"&&E0()}function zb(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return gf(_l)}function Fb(e,t){if(e==="click")return gf(t)}function Bb(e,t){if(e==="input"||e==="change")return gf(t)}function Hb(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var ei=typeof Object.is=="function"?Object.is:Hb;function vl(e,t){if(ei(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var a=n[i];if(!fd.call(t,a)||!ei(e[a],t[a]))return!1}return!0}function gd(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function b0(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function T0(e,t){var n=b0(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=b0(n)}}function Wx(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Wx(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Zx(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=gd(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=gd(e.document)}return t}function Sm(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var Gb=va&&"documentMode"in document&&11>=document.documentMode,Lr=null,_d=null,nl=null,vd=!1;function A0(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;vd||Lr==null||Lr!==gd(i)||(i=Lr,"selectionStart"in i&&Sm(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),nl&&vl(nl,i)||(nl=i,i=Zu(_d,"onSelect"),0<i.length&&(t=new pf("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=Lr)))}function Ms(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Or={animationend:Ms("Animation","AnimationEnd"),animationiteration:Ms("Animation","AnimationIteration"),animationstart:Ms("Animation","AnimationStart"),transitionrun:Ms("Transition","TransitionRun"),transitionstart:Ms("Transition","TransitionStart"),transitioncancel:Ms("Transition","TransitionCancel"),transitionend:Ms("Transition","TransitionEnd")},Kf={},Kx={};va&&(Kx=document.createElement("div").style,"AnimationEvent"in window||(delete Or.animationend.animation,delete Or.animationiteration.animation,delete Or.animationstart.animation),"TransitionEvent"in window||delete Or.transitionend.transition);function nr(e){if(Kf[e])return Kf[e];if(!Or[e])return e;var t=Or[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Kx)return Kf[e]=t[n];return e}var Qx=nr("animationend"),Jx=nr("animationiteration"),$x=nr("animationstart"),Vb=nr("transitionrun"),Xb=nr("transitionstart"),kb=nr("transitioncancel"),tS=nr("transitionend"),eS=new Map,xd="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");xd.push("scrollEnd");function wi(e,t){eS.set(e,t),er(t,[e])}var jb=0;function xa(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=Ci.identifierPrefix;var n=jb++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function R0(e){if(e==null||typeof e=="string")return e;var t=null,n=Kr;if(n!==null)for(var i=0;i<n.length;i++){var a=e[n[i]];if(a!=null){if(a==="none")return"none";t=t==null?a:t+(" "+a)}}return t??e.default}function Aa(e,t){return e=R0(e),t=R0(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Cu=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},li=[],Pr=0,ym=0;function _f(){for(var e=Pr,t=ym=Pr=0;t<e;){var n=li[t];li[t++]=null;var i=li[t];li[t++]=null;var a=li[t];li[t++]=null;var s=li[t];if(li[t++]=null,i!==null&&a!==null){var r=i.pending;r===null?a.next=a:(a.next=r.next,r.next=a),i.pending=a}s!==0&&nS(n,a,s)}}function vf(e,t,n,i){li[Pr++]=e,li[Pr++]=t,li[Pr++]=n,li[Pr++]=i,ym|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function Mm(e,t,n,i){return vf(e,t,n,i),wu(e)}function ir(e,t){return vf(e,null,null,t),wu(e)}function nS(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var a=!1,s=e.return;s!==null;)s.childLanes|=n,i=s.alternate,i!==null&&(i.childLanes|=n),s.tag===22&&(e=s.stateNode,e===null||e._visibility&1||(a=!0)),e=s,s=s.return;return e.tag===3?(s=e.stateNode,a&&t!==null&&(a=31-$n(n),e=s.hiddenUpdates,i=e[a],i===null?e[a]=[t]:i.push(t),t.lane=n|536870912),s):null}function wu(e){if(50<hl)throw hl=0,cu=null,Error(K(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Ir={};function Yb(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function On(e,t,n,i){return new Yb(e,t,n,i)}function Em(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ma(e,t){var n=e.alternate;return n===null?(n=On(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function iS(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function tu(e,t,n,i,a,s){var r=0;if(i=e,typeof i=="function")Em(i)&&(r=1);else if(typeof i=="string")r=S1(e,n,Yi.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(i){case rd:return e=On(31,n,t,a),e.elementType=rd,e.lanes=s,e;case wr:return Bs(n.children,a,s,t);case Sx:r=8,a|=24;break;case id:return e=On(12,n,t,a|2),e.elementType=id,e.lanes=s,e;case ad:return e=On(13,n,t,a),e.elementType=ad,e.lanes=s,e;case sd:return e=On(19,n,t,a),e.elementType=sd,e.lanes=s,e;case LE:case od:return e=a|32,e=On(30,n,t,e),e.elementType=od,e.lanes=s,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case Hi:r=10;break t;case yx:r=9;break t;case um:r=11;break t;case fm:r=14;break t;case Xa:r=16,i=null;break t}r=29,n=Error(K(130,e===null?"null":typeof e,"")),i=null}return t=On(r,n,t,a),t.elementType=e,t.type=i,t.lanes=s,t}function Bs(e,t,n,i){return e=On(7,e,i,t),e.lanes=n,e}function Qf(e,t,n){return e=On(6,e,null,t),e.lanes=n,e}function aS(e){var t=On(18,null,null,0);return t.stateNode=e,t}function Jf(e,t,n){return t=On(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var C0=new WeakMap;function pi(e,t){if(typeof e=="object"&&e!==null){var n=C0.get(e);return n!==void 0?n:(t={value:e,source:t,stack:s0(t)},C0.set(e,t),t)}return{value:e,source:t,stack:s0(t)}}var zr=[],Fr=0,Du=null,xl=0,ui=[],fi=0,fs=null,Vi=1,Xi="";function ua(e,t){zr[Fr++]=xl,zr[Fr++]=Du,Du=e,xl=t}function sS(e,t,n){ui[fi++]=Vi,ui[fi++]=Xi,ui[fi++]=fs,fs=e;var i=Vi;e=Xi;var a=32-$n(i)-1;i&=~(1<<a),n+=1;var s=32-$n(t)+a;if(30<s){var r=a-a%5;s=(i&(1<<r)-1).toString(32),i>>=r,a-=r,Vi=1<<32-$n(t)+a|n<<a|i,Xi=s+e}else Vi=1<<s|n<<a|i,Xi=e}function xf(e){e.return!==null&&(ua(e,1),sS(e,1,0))}function bm(e){for(;e===Du;)Du=zr[--Fr],zr[Fr]=null,xl=zr[--Fr],zr[Fr]=null;for(;e===fs;)fs=ui[--fi],ui[fi]=null,Xi=ui[--fi],ui[fi]=null,Vi=ui[--fi],ui[fi]=null}function rS(e,t){ui[fi++]=Vi,ui[fi++]=Xi,ui[fi++]=fs,Vi=t.id,Xi=t.overflow,fs=e}var an=null,Ee=null,kt=!1,ns=null,mi=!1,Sd=Error(K(519));function hs(e){var t=Error(K(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Sl(pi(t,e)),Sd}function w0(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[rn]=e,t[Gn]=i,n){case"dialog":Wt("cancel",t),Wt("close",t);break;case"iframe":case"object":case"embed":Wt("load",t);break;case"video":case"audio":for(n=0;n<bl.length;n++)Wt(bl[n],t);break;case"source":Wt("error",t);break;case"img":case"image":case"link":Wt("error",t),Wt("load",t);break;case"details":Wt("toggle",t);break;case"input":Wt("invalid",t),Ix(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":Wt("invalid",t);break;case"textarea":Wt("invalid",t),Fx(t,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||Vy(t.textContent,n)?(i.popover!=null&&(Wt("beforetoggle",t),Wt("toggle",t)),i.onScroll!=null&&Wt("scroll",t),i.onScrollEnd!=null&&Wt("scrollend",t),i.onClick!=null&&(t.onclick=Gi),t=!0):t=!1,t||hs(e,!0)}function Nu(e){for(an=e.return;an;)switch(an.tag){case 5:case 31:case 13:mi=!1;return;case 27:case 3:mi=!0;return;default:an=an.return}}function or(e){if(e!==an)return!1;if(!kt)return Nu(e),kt=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||ap(e.type,e.memoizedProps)),n=!n),n&&Ee&&hs(e),Nu(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(K(317));Ee=E_(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(K(317));Ee=E_(e)}else t===27?(t=Ee,xs(e.type)?(e=lp,lp=null,Ee=e):Ee=t):Ee=an?_i(e.stateNode.nextSibling):null;return!0}function Xs(){Ee=an=null,kt=!1}function $f(){var e=ns;return e!==null&&(Un===null?Un=e:Un.push.apply(Un,e),ns=null),e}function Sl(e){ns===null?ns=[e]:ns.push(e)}var yd=ta(null),ar=null,da=null;function Ka(e,t,n){Te(yd,t._currentValue),t._currentValue=n}function ga(e){e._currentValue=yd.current,un(yd)}function eu(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function Md(e,t,n,i){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var s=a.dependencies;if(s!==null){var r=a.child;s=s.firstContext;t:for(;s!==null;){var o=s;s=a;for(var l=0;l<t.length;l++)if(o.context===t[l]){s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),eu(s.return,n,e),i||(r=null);break t}s=o.next}}else if(a.tag===18){if(r=a.return,r===null)throw Error(K(341));r.lanes|=n,s=r.alternate,s!==null&&(s.lanes|=n),eu(r,n,e),r=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,r=a.alternate,r!==null&&(r.lanes|=n),eu(a.return,n,e),r=a.child,r=r!==null?r.sibling:null):r=a.child;if(r!==null)r.return=a;else for(r=a;r!==null;){if(r===e){r=null;break}if(a=r.sibling,a!==null){a.return=r.return,r=a;break}r=r.return}a=r}}function ks(e,t,n,i){e=null;for(var a=t,s=!1;a!==null;){if(!s){if(a.flags&524288)s=!0;else if(a.flags&262144)break}if(a.tag===10){var r=a.alternate;if(r===null)throw Error(K(387));if(r=r.memoizedProps,r!==null){var o=a.type;ei(a.pendingProps.value,r.value)||(e!==null?e.push(o):e=[o])}}else if(a===Eu.current){if(r=a.alternate,r===null)throw Error(K(387));r.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e!==null?e.push(uo):e=[uo])}a=a.return}return e!==null&&Md(t,e,n,i),t.flags|=262144,e!==null}function Uu(e){for(e=e.firstContext;e!==null;){if(!ei(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function js(e){ar=e,da=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function on(e){return oS(ar,e)}function sc(e,t){return ar===null&&js(e),oS(e,t)}function oS(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},da===null){if(e===null)throw Error(K(308));da=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else da=da.next=t;return n}var qb=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},Wb=Ke.unstable_scheduleCallback,Zb=Ke.unstable_NormalPriority,Xe={$$typeof:Hi,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Tm(){return{controller:new qb,data:new Map,refCount:0}}function Hl(e){e.refCount--,e.refCount===0&&Wb(Zb,function(){e.controller.abort()})}function D0(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var i=t[e];n.indexOf(i)===-1&&n.push(i)}}}var Zo=null;function Kb(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var il=null,Ed=0,Ys=0,kr=null;function Qb(e,t){if(il===null){var n=il=[];Ed=0,Ys=$m(),kr={status:"pending",value:void 0,then:function(i){n.push(i)}}}return Ed++,t.then(N0,N0),t}function N0(){if(--Ed===0&&(Zo=null,il!==null)){kr!==null&&(kr.status="fulfilled");var e=il;il=null,Ys=0,kr=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Jb(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(a){n.push(a)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var a=0;a<n.length;a++)(0,n[a])(t)},function(a){for(i.status="rejected",i.reason=a,a=0;a<n.length;a++)(0,n[a])(void 0)}),i}var U0=Dt.S;Dt.S=function(e,t){if(Ty=Qn(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&Qb(e,t),Zo!==null)for(var n=oo;n!==null;)D0(n,Zo),n=n.next;if(n=e.types,n!==null){for(var i=oo;i!==null;)D0(i,n),i=i.next;if(Ys!==0){i=Zo,i===null&&(i=Zo=[]);for(var a=0;a<n.length;a++){var s=n[a];i.indexOf(s)===-1&&i.push(s)}}}U0!==null&&U0(e,t)};var Hs=ta(null);function Am(){var e=Hs.current;return e!==null?e:ve.pooledCache}function nu(e,t){t===null?Te(Hs,Hs.current):Te(Hs,t.pool)}function lS(){var e=Am();return e===null?null:{parent:Xe._currentValue,pool:e}}var Eo=Error(K(460)),Rm=Error(K(474)),Sf=Error(K(542)),Lu={then:function(){}};function L0(e){return e=e.status,e==="fulfilled"||e==="rejected"}function cS(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Gi,Gi),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,P0(e),e===void 0&&!("reason"in t)?Error(K(600)):e;default:if(typeof t.status=="string")t.then(Gi,Gi);else{if(e=ve,e!==null&&100<e.shellSuspendCounter)throw Error(K(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var a=t;a.status="fulfilled",a.value=i}},function(i){if(t.status==="pending"){var a=t;a.status="rejected",a.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,P0(e),e}throw Gs=t,Eo}}function ws(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Gs=n,Eo):n}}var Gs=null;function O0(){if(Gs===null)throw Error(K(459));var e=Gs;return Gs=null,e}function P0(e){if(e===Eo||e===Sf)throw Error(K(483))}var jr=null,yl=0;function rc(e){var t=yl;return yl+=1,jr===null&&(jr=[]),cS(jr,e,t)}function Ua(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function oc(e,t){throw t.$$typeof===UE?Error(K(525)):(e=Object.prototype.toString.call(t),Error(K(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function uS(e){function t(f,m){if(e){var v=f.deletions;v===null?(f.deletions=[m],f.flags|=16):v.push(m)}}function n(f,m){if(!e)return null;for(;m!==null;)t(f,m),m=m.sibling;return null}function i(f){for(var m=new Map;f!==null;)f.key===null?m.set(f.index,f):m.set(f.key,f),f=f.sibling;return m}function a(f,m){return f=ma(f,m),f.index=0,f.sibling=null,f}function s(f,m,v){return f.index=v,e?(v=f.alternate,v!==null?(v=v.index,v<m?(f.flags|=2,m):v):(f.flags|=134217730,m)):(f.flags|=1048576,m)}function r(f){return e&&f.alternate===null&&(f.flags|=134217730),f}function o(f,m,v,y){return m===null||m.tag!==6?(m=Qf(v,f.mode,y),m.return=f,m):(m=a(m,v),m.return=f,m)}function l(f,m,v,y){var A=v.type;return A===wr?(f=h(f,m,v.props.children,y,v.key),Ua(f,v),f):m!==null&&(m.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===Xa&&ws(A)===m.type)?(m=a(m,v.props),Ua(m,v),m.return=f,m):(m=tu(v.type,v.key,v.props,null,f.mode,y),Ua(m,v),m.return=f,m)}function c(f,m,v,y){return m===null||m.tag!==4||m.stateNode.containerInfo!==v.containerInfo||m.stateNode.implementation!==v.implementation?(m=Jf(v,f.mode,y),m.return=f,m):(m=a(m,v.children||[]),m.return=f,m)}function h(f,m,v,y,A){return m===null||m.tag!==7?(m=Bs(v,f.mode,y,A),m.return=f,m):(m=a(m,v),m.return=f,m)}function d(f,m,v){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=Qf(""+m,f.mode,v),m.return=f,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case $l:return v=tu(m.type,m.key,m.props,null,f.mode,v),Ua(v,m),v.return=f,v;case Yo:return m=Jf(m,f.mode,v),m.return=f,m;case Xa:return m=ws(m),d(f,m,v)}if(qo(m)||Uo(m))return m=Bs(m,f.mode,v,null),m.return=f,m;if(typeof m.then=="function")return d(f,rc(m),v);if(m.$$typeof===Hi)return d(f,sc(f,m),v);oc(f,m)}return null}function u(f,m,v,y){var A=m!==null?m.key:null;if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return A!==null?null:o(f,m,""+v,y);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case $l:return v.key===A?l(f,m,v,y):null;case Yo:return v.key===A?c(f,m,v,y):null;case Xa:return v=ws(v),u(f,m,v,y)}if(qo(v)||Uo(v))return A!==null?null:h(f,m,v,y,null);if(typeof v.then=="function")return u(f,m,rc(v),y);if(v.$$typeof===Hi)return u(f,m,sc(f,v),y);oc(f,v)}return null}function p(f,m,v,y,A){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return f=f.get(v)||null,o(m,f,""+y,A);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case $l:return f=f.get(y.key===null?v:y.key)||null,l(m,f,y,A);case Yo:return f=f.get(y.key===null?v:y.key)||null,c(m,f,y,A);case Xa:return y=ws(y),p(f,m,v,y,A)}if(qo(y)||Uo(y))return f=f.get(v)||null,h(m,f,y,A,null);if(typeof y.then=="function")return p(f,m,v,rc(y),A);if(y.$$typeof===Hi)return p(f,m,v,sc(m,y),A);oc(m,y)}return null}function _(f,m,v,y){for(var A=null,T=null,C=m,S=m=0,R=null;C!==null&&S<v.length;S++){C.index>S?(R=C,C=null):R=C.sibling;var U=u(f,C,v[S],y);if(U===null){C===null&&(C=R);break}e&&C&&U.alternate===null&&t(f,C),m=s(U,m,S),T===null?A=U:T.sibling=U,T=U,C=R}if(S===v.length)return n(f,C),kt&&ua(f,S),A;if(C===null){for(;S<v.length;S++)C=d(f,v[S],y),C!==null&&(m=s(C,m,S),T===null?A=C:T.sibling=C,T=C);return kt&&ua(f,S),A}for(C=i(C);S<v.length;S++)R=p(C,f,S,v[S],y),R!==null&&(e&&(U=R.alternate,U!==null&&C.delete(U.key===null?S:U.key)),m=s(R,m,S),T===null?A=R:T.sibling=R,T=R);return e&&C.forEach(function(D){return t(f,D)}),kt&&ua(f,S),A}function M(f,m,v,y){if(v==null)throw Error(K(151));for(var A=null,T=null,C=m,S=m=0,R=null,U=v.next();C!==null&&!U.done;S++,U=v.next()){C.index>S?(R=C,C=null):R=C.sibling;var D=u(f,C,U.value,y);if(D===null){C===null&&(C=R);break}e&&C&&D.alternate===null&&t(f,C),m=s(D,m,S),T===null?A=D:T.sibling=D,T=D,C=R}if(U.done)return n(f,C),kt&&ua(f,S),A;if(C===null){for(;!U.done;S++,U=v.next())U=d(f,U.value,y),U!==null&&(m=s(U,m,S),T===null?A=U:T.sibling=U,T=U);return kt&&ua(f,S),A}for(C=i(C);!U.done;S++,U=v.next())U=p(C,f,S,U.value,y),U!==null&&(e&&(R=U.alternate,R!==null&&C.delete(R.key===null?S:R.key)),m=s(U,m,S),T===null?A=U:T.sibling=U,T=U);return e&&C.forEach(function(H){return t(f,H)}),kt&&ua(f,S),A}function g(f,m,v,y){if(typeof v=="object"&&v!==null&&v.type===wr&&v.key===null&&v.props.ref===void 0&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case $l:t:{for(var A=v.key;m!==null;){if(m.key===A){if(A=v.type,A===wr){if(m.tag===7){n(f,m.sibling),y=a(m,v.props.children),Ua(y,v),y.return=f,f=y;break t}}else if(m.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===Xa&&ws(A)===m.type){n(f,m.sibling),y=a(m,v.props),Ua(y,v),y.return=f,f=y;break t}n(f,m);break}else t(f,m);m=m.sibling}v.type===wr?(y=Bs(v.props.children,f.mode,y,v.key),Ua(y,v),y.return=f,f=y):(y=tu(v.type,v.key,v.props,null,f.mode,y),Ua(y,v),y.return=f,f=y)}return r(f);case Yo:t:{for(A=v.key;m!==null;){if(m.key===A)if(m.tag===4&&m.stateNode.containerInfo===v.containerInfo&&m.stateNode.implementation===v.implementation){n(f,m.sibling),y=a(m,v.children||[]),y.return=f,f=y;break t}else{n(f,m);break}else t(f,m);m=m.sibling}y=Jf(v,f.mode,y),y.return=f,f=y}return r(f);case Xa:return v=ws(v),g(f,m,v,y)}if(qo(v))return _(f,m,v,y);if(Uo(v)){if(A=Uo(v),typeof A!="function")throw Error(K(150));return v=A.call(v),M(f,m,v,y)}if(typeof v.then=="function")return g(f,m,rc(v),y);if(v.$$typeof===Hi)return g(f,m,sc(f,v),y);oc(f,v)}return typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint"?(v=""+v,m!==null&&m.tag===6?(n(f,m.sibling),y=a(m,v),y.return=f,f=y):(n(f,m),y=Qf(v,f.mode,y),y.return=f,f=y),r(f)):n(f,m)}return function(f,m,v,y){try{yl=0;var A=g(f,m,v,y);return jr=null,A}catch(C){if(C===Eo||C===Sf)throw C;var T=On(29,C,null,f.mode);return T.lanes=y,T.return=f,T}finally{}}}var qs=uS(!0),fS=uS(!1),ka=!1;function Cm(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function bd(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function is(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function as(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,ae&2){var a=i.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),i.pending=t,t=wu(e),nS(e,null,n),t}return vf(e,i,t,n),wu(e)}function al(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,Cx(e,n)}}function th(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var a=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};s===null?a=s=r:s=s.next=r,n=n.next}while(n!==null);s===null?a=s=t:s=s.next=t}else a=s=t;n={baseState:i.baseState,firstBaseUpdate:a,lastBaseUpdate:s,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Td=!1;function sl(){if(Td){var e=kr;if(e!==null)throw e}}function rl(e,t,n,i){Td=!1;var a=e.updateQueue;ka=!1;var s=a.firstBaseUpdate,r=a.lastBaseUpdate,o=a.shared.pending;if(o!==null){a.shared.pending=null;var l=o,c=l.next;l.next=null,r===null?s=c:r.next=c,r=l;var h=e.alternate;h!==null&&(h=h.updateQueue,o=h.lastBaseUpdate,o!==r&&(o===null?h.firstBaseUpdate=c:o.next=c,h.lastBaseUpdate=l))}if(s!==null){var d=a.baseState;r=0,h=c=l=null,o=s;do{var u=o.lane&-536870913,p=u!==o.lane;if(p?($t&u)===u:(i&u)===u){u!==0&&u===Ys&&(Td=!0),h!==null&&(h=h.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var _=e,M=o;u=t;var g=n;switch(M.tag){case 1:if(_=M.payload,typeof _=="function"){d=_.call(g,d,u);break t}d=_;break t;case 3:_.flags=_.flags&-65537|128;case 0:if(_=M.payload,u=typeof _=="function"?_.call(g,d,u):_,u==null)break t;d=xe({},d,u);break t;case 2:ka=!0}}u=o.callback,u!==null&&(e.flags|=64,p&&(e.flags|=8192),p=a.callbacks,p===null?a.callbacks=[u]:p.push(u))}else p={lane:u,tag:o.tag,payload:o.payload,callback:o.callback,next:null},h===null?(c=h=p,l=d):h=h.next=p,r|=u;if(o=o.next,o===null){if(o=a.shared.pending,o===null)break;p=o,o=p.next,p.next=null,a.lastBaseUpdate=p,a.shared.pending=null}}while(!0);h===null&&(l=d),a.baseState=l,a.firstBaseUpdate=c,a.lastBaseUpdate=h,s===null&&(a.shared.lanes=0),ms|=r,e.lanes=r,e.memoizedState=d}}function hS(e,t){if(typeof e!="function")throw Error(K(191,e));e.call(t)}function dS(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)hS(n[e],t)}var ds=ta(null),Ou=ta(0);function I0(e,t){e=Ea,Te(Ou,e),Te(ds,t),Ea=e|t.baseLanes}function Ad(){Te(Ou,Ea),Te(ds,ds.current)}function wm(){Ea=Ou.current,un(ds),un(Ou)}var dn=ta(null),vn=null;function ss(e){var t=e.alternate;Te(fn,fn.current&1),Te(dn,e),vn===null&&(t===null||ds.current!==null||t.memoizedState!==null)&&(vn=e)}function Rd(e){Te(fn,fn.current),Te(dn,e),vn===null&&(vn=e)}function pS(e){e.tag===22?(Te(fn,fn.current),Te(dn,e),vn===null&&(vn=e)):rs()}function rs(){Te(fn,fn.current),Te(dn,dn.current)}function Wn(e){un(dn),vn===e&&(vn=null),un(fn)}var fn=ta(0);function Ml(e,t){Te(dn,dn.current),Te(fn,t)}function Dm(e){un(fn),un(dn),vn===e&&(vn=null)}function Pu(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||op(n)||ig(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Sa=0,Ft=null,pe=null,Ve=null,Iu=!1,Yr=!1,Ws=!1,zu=0,El=0,qr=null,$b=0;function Le(){throw Error(K(321))}function Nm(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!ei(e[n],t[n]))return!1;return!0}function Um(e,t,n,i,a,s){return Sa=s,Ft=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Dt.H=e===null||e.memoizedState===null?jS:YS,Ws=!1,s=n(i,a),Ws=!1,Yr&&(s=gS(t,n,i,a)),mS(e),s}function mS(e){Dt.H=Fu;var t=pe!==null&&pe.next!==null;if(Sa=0,Ve=pe=Ft=null,Iu=!1,El=0,qr=null,t)throw Error(K(300));e===null||ke||(e=e.dependencies,e!==null&&Uu(e)&&(ke=!0))}function gS(e,t,n,i){Ft=e;var a=0;do{if(Yr&&(qr=null),El=0,Yr=!1,25<=a)throw Error(K(301));if(a+=1,Ve=pe=null,e.updateQueue!=null){var s=e.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}Dt.H=oT,s=t(n,i)}while(Yr);return s}function tT(){var e=Dt.H,t=e.useState()[0];return t=typeof t.then=="function"?Gl(t):t,e=e.useState()[0],(pe!==null?pe.memoizedState:null)!==e&&(Ft.flags|=1024),t}function Lm(){var e=zu!==0;return zu=0,e}function Om(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Pm(e){if(Iu){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Iu=!1}Sa=0,Ve=pe=Ft=null,Yr=!1,El=zu=0,qr=null}function bn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ve===null?Ft.memoizedState=Ve=e:Ve=Ve.next=e,Ve}function He(){if(pe===null){var e=Ft.alternate;e=e!==null?e.memoizedState:null}else e=pe.next;var t=Ve===null?Ft.memoizedState:Ve.next;if(t!==null)Ve=t,pe=e;else{if(e===null)throw Ft.alternate===null?Error(K(467)):Error(K(310));pe=e,e={memoizedState:pe.memoizedState,baseState:pe.baseState,baseQueue:pe.baseQueue,queue:pe.queue,next:null},Ve===null?Ft.memoizedState=Ve=e:Ve=Ve.next=e}return Ve}function yf(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Gl(e){var t=El;return El+=1,qr===null&&(qr=[]),e=cS(qr,e,t),t=Ft,(Ve===null?t.memoizedState:Ve.next)===null&&(t=t.alternate,Dt.H=t===null||t.memoizedState===null?jS:YS),e}function Mf(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Gl(e);if(e.$$typeof===PE)return;if(e.$$typeof===Hi)return on(e)}throw Error(K(438,String(e)))}function Im(e){var t=null,n=Ft.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=Ft.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(a){return a.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=yf(),Ft.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=OE;return t.index++,n}function ya(e,t){return typeof t=="function"?t(e):t}function iu(e){var t=He();return zm(t,pe,e)}function zm(e,t,n){var i=e.queue;if(i===null)throw Error(K(311));i.lastRenderedReducer=n;var a=e.baseQueue,s=i.pending;if(s!==null){if(a!==null){var r=a.next;a.next=s.next,s.next=r}t.baseQueue=a=s,i.pending=null}if(s=e.baseState,a===null)e.memoizedState=s;else{t=a.next;var o=r=null,l=null,c=t,h=!1;do{var d=c.lane&-536870913;if(d!==c.lane?($t&d)===d:(Sa&d)===d){var u=c.revertLane;if(u===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),d===Ys&&(h=!0);else if((Sa&u)===u){c=c.next,u===Ys&&(h=!0);continue}else d={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=d,r=s):l=l.next=d,Ft.lanes|=u,ms|=u;d=c.action,Ws&&n(s,d),s=c.hasEagerState?c.eagerState:n(s,d)}else u={lane:d,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},l===null?(o=l=u,r=s):l=l.next=u,Ft.lanes|=d,ms|=d;c=c.next}while(c!==null&&c!==t);if(l===null?r=s:l.next=o,!ei(s,e.memoizedState)&&(ke=!0,h&&(n=kr,n!==null)))throw n;e.memoizedState=s,e.baseState=r,e.baseQueue=l,i.lastRenderedState=s}return a===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function eh(e){var t=He(),n=t.queue;if(n===null)throw Error(K(311));n.lastRenderedReducer=e;var i=n.dispatch,a=n.pending,s=t.memoizedState;if(a!==null){n.pending=null;var r=a=a.next;do s=e(s,r.action),r=r.next;while(r!==a);ei(s,t.memoizedState)||(ke=!0),t.memoizedState=s,t.baseQueue===null&&(t.baseState=s),n.lastRenderedState=s}return[s,i]}function _S(e,t,n){var i=Ft,a=He(),s=kt;if(s){if(n===void 0)throw Error(K(407));n=n()}else n=t();var r=!ei((pe||a).memoizedState,n);if(r&&(a.memoizedState=n,ke=!0),a=a.queue,Fm(SS.bind(null,i,a,e),[e]),e=a.getSnapshot!==t||r||Ve!==null&&(Ve.memoizedState.tag&1)!==0,io(e?9:8,{destroy:void 0},xS.bind(null,i,a,n,t),null),e){if(i.flags|=2048,ve===null)throw Error(K(349));s||Sa&127||vS(i,t,n)}return n}function vS(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Ft.updateQueue,t===null?(t=yf(),Ft.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function xS(e,t,n,i){t.value=n,t.getSnapshot=i,yS(t)&&MS(e)}function SS(e,t,n){return n(function(){yS(t)&&MS(e)})}function yS(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!ei(e,n)}catch{return!0}}function MS(e){var t=ir(e,2);t!==null&&In(t,e,2)}function Cd(e){var t=bn();if(typeof e=="function"){var n=e;if(e=n(),Ws){Wa(!0);try{n()}finally{Wa(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ya,lastRenderedState:e},t}function ES(e,t,n,i){return e.baseState=n,zm(e,pe,typeof i=="function"?i:ya)}function eT(e,t,n,i,a){if(bf(e))throw Error(K(485));if(e=t.action,e!==null){var s={payload:a,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){s.listeners.push(r)}};Dt.T!==null?n(!0):s.isTransition=!1,i(s),n=t.pending,n===null?(s.next=t.pending=s,bS(t,s)):(s.next=n.next,t.pending=n.next=s)}}function bS(e,t){var n=t.action,i=t.payload,a=e.state;if(t.isTransition){var s=Dt.T,r={};r.types=s!==null?s.types:null,Dt.T=r;try{var o=n(a,i),l=Dt.S;l!==null&&l(r,o),z0(e,t,o)}catch(c){wd(e,t,c)}finally{s!==null&&r.types!==null&&(s.types=r.types),Dt.T=s}}else try{s=n(a,i),z0(e,t,s)}catch(c){wd(e,t,c)}}function z0(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){F0(e,t,i)},function(i){return wd(e,t,i)}):F0(e,t,n)}function F0(e,t,n){t.status="fulfilled",t.value=n,TS(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,bS(e,n)))}function wd(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,TS(t),t=t.next;while(t!==i)}e.action=null}function TS(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function AS(e,t){return t}function B0(e,t){if(kt){var n=ve.formState;if(n!==null){t:{var i=Ft;if(kt){if(Ee){e:{for(var a=Ee,s=mi;a.nodeType!==8;){if(!s){a=null;break e}if(a=_i(a.nextSibling),a===null){a=null;break e}}s=a.data,a=s==="F!"||s==="F"?a:null}if(a){Ee=_i(a.nextSibling),i=a.data==="F!";break t}}hs(i)}i=!1}i&&(t=n[0])}}return n=bn(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:AS,lastRenderedState:t},n.queue=i,n=VS.bind(null,Ft,i),i.dispatch=n,i=Cd(!1),s=Vm.bind(null,Ft,!1,i.queue),i=bn(),a={state:t,dispatch:null,action:e,pending:null},i.queue=a,n=eT.bind(null,Ft,a,s,n),a.dispatch=n,i.memoizedState=e,[t,n,!1]}function H0(e){var t=He();return RS(t,pe,e)}function RS(e,t,n){if(t=zm(e,t,AS)[0],e=iu(ya)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=Gl(t)}catch(r){throw r===Eo?Sf:r}else i=t;t=He();var a=t.queue,s=a.dispatch;return n!==t.memoizedState&&(Ft.flags|=2048,io(9,{destroy:void 0},nT.bind(null,a,n),null)),[i,s,e]}function nT(e,t){e.action=t}function G0(e){var t=He(),n=pe;if(n!==null)return RS(t,n,e);He(),t=t.memoizedState,n=He();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function io(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=Ft.updateQueue,t===null&&(t=yf(),Ft.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function CS(){return He().memoizedState}function au(e,t,n,i){var a=bn();Ft.flags|=e,a.memoizedState=io(1|t,{destroy:void 0},n,i===void 0?null:i)}function Ef(e,t,n,i){var a=He();i=i===void 0?null:i;var s=a.memoizedState.inst;pe!==null&&i!==null&&Nm(i,pe.memoizedState.deps)?a.memoizedState=io(t,s,n,i):(Ft.flags|=e,a.memoizedState=io(1|t,s,n,i))}function V0(e,t){au(8390656,8,e,t)}function Fm(e,t){Ef(2048,8,e,t)}function iT(e){Ft.flags|=4;var t=Ft.updateQueue;if(t===null)t=yf(),Ft.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function wS(e){var t=He().memoizedState;return iT({ref:t,nextImpl:e}),function(){if(ae&2)throw Error(K(440));return t.impl.apply(void 0,arguments)}}function DS(e,t){return Ef(4,2,e,t)}function NS(e,t){return Ef(4,4,e,t)}function US(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function LS(e,t,n){n=n!=null?n.concat([e]):null,Ef(4,4,US.bind(null,t,e),n)}function Bm(){}function OS(e,t){var n=He();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&Nm(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function PS(e,t){var n=He();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&Nm(t,i[1]))return i[0];if(i=e(),Ws){Wa(!0);try{e()}finally{Wa(!1)}}return n.memoizedState=[i,t],i}function Hm(e,t,n){return n===void 0||Sa&1073741824&&!($t&261930)?e.memoizedState=t:(e.memoizedState=n,e=Ry(),Ft.lanes|=e,ms|=e,n)}function IS(e,t,n,i){return ei(n,t)?n:ds.current!==null?(e=Hm(e,n,i),ei(e,t)||(ke=!0),e):!(Sa&106)||Sa&1073741824&&!($t&261930)?(ke=!0,e.memoizedState=n):(e=Ry(),Ft.lanes|=e,ms|=e,t)}function zS(e,t,n,i,a){var s=se.p;se.p=s!==0&&8>s?s:8;var r=Dt.T,o={};o.types=r!==null?r.types:null,Dt.T=o,Vm(e,!1,t,n);try{var l=a(),c=Dt.S;if(c!==null&&c(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var h=Jb(l,i);ol(e,t,h,ti(e))}else ol(e,t,i,ti(e))}catch(d){ol(e,t,{then:function(){},status:"rejected",reason:d},ti())}finally{se.p=s,r!==null&&o.types!==null&&(r.types=o.types),Dt.T=r}}function aT(){}function Dd(e,t,n,i){if(e.tag!==5)throw Error(K(476));var a=FS(e).queue;zS(e,a,t,Fs,n===null?aT:function(){return BS(e),n(i)})}function FS(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Fs,baseState:Fs,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ya,lastRenderedState:Fs},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ya,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function BS(e){var t=FS(e);t.next===null&&(t=e.alternate.memoizedState),ol(e,t.next.queue,{},ti())}function Gm(){return on(uo)}function HS(){return He().memoizedState}function GS(){return He().memoizedState}function sT(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=ti();e=is(n);var i=as(t,e,n);i!==null&&(In(i,t,n),al(i,t,n)),t={cache:Tm()},e.payload=t;return}t=t.return}}function rT(e,t,n){var i=ti();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},bf(e)?XS(t,n):(n=Mm(e,t,n,i),n!==null&&(In(n,e,i),kS(n,t,i)))}function VS(e,t,n){var i=ti();ol(e,t,n,i)}function ol(e,t,n,i){var a={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(bf(e))XS(t,a);else{var s=e.alternate;if(e.lanes===0&&(s===null||s.lanes===0)&&(s=t.lastRenderedReducer,s!==null))try{var r=t.lastRenderedState,o=s(r,n);if(a.hasEagerState=!0,a.eagerState=o,ei(o,r))return vf(e,t,a,0),ve===null&&_f(),!1}catch{}finally{}if(n=Mm(e,t,a,i),n!==null)return In(n,e,i),kS(n,t,i),!0}return!1}function Vm(e,t,n,i){if(i={lane:2,revertLane:$m(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},bf(e)){if(t)throw Error(K(479))}else t=Mm(e,n,i,2),t!==null&&In(t,e,2)}function bf(e){var t=e.alternate;return e===Ft||t!==null&&t===Ft}function XS(e,t){Yr=Iu=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function kS(e,t,n){if(n&4194048){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,Cx(e,n)}}var Fu={readContext:on,use:Mf,useCallback:Le,useContext:Le,useEffect:Le,useImperativeHandle:Le,useLayoutEffect:Le,useInsertionEffect:Le,useMemo:Le,useReducer:Le,useRef:Le,useState:Le,useDebugValue:Le,useDeferredValue:Le,useTransition:Le,useSyncExternalStore:Le,useId:Le,useHostTransitionStatus:Le,useFormState:Le,useActionState:Le,useOptimistic:Le,useMemoCache:Le,useCacheRefresh:Le,useEffectEvent:Le},jS={readContext:on,use:Mf,useCallback:function(e,t){return bn().memoizedState=[e,t===void 0?null:t],e},useContext:on,useEffect:V0,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,au(4194308,4,US.bind(null,t,e),n)},useLayoutEffect:function(e,t){return au(4194308,4,e,t)},useInsertionEffect:function(e,t){au(4,2,e,t)},useMemo:function(e,t){var n=bn();t=t===void 0?null:t;var i=e();if(Ws){Wa(!0);try{e()}finally{Wa(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=bn();if(n!==void 0){var a=n(t);if(Ws){Wa(!0);try{n(t)}finally{Wa(!1)}}}else a=t;return i.memoizedState=i.baseState=a,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:a},i.queue=e,e=e.dispatch=rT.bind(null,Ft,e),[i.memoizedState,e]},useRef:function(e){var t=bn();return e={current:e},t.memoizedState=e},useState:function(e){e=Cd(e);var t=e.queue,n=VS.bind(null,Ft,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Bm,useDeferredValue:function(e,t){var n=bn();return Hm(n,e,t)},useTransition:function(){var e=Cd(!1);return e=zS.bind(null,Ft,e.queue,!0,!1),bn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=Ft,a=bn();if(kt){if(n===void 0)throw Error(K(407));n=n()}else{if(n=t(),ve===null)throw Error(K(349));$t&127||vS(i,t,n)}a.memoizedState=n;var s={value:n,getSnapshot:t};return a.queue=s,V0(SS.bind(null,i,s,e),[e]),i.flags|=2048,io(9,{destroy:void 0},xS.bind(null,i,s,n,t),null),n},useId:function(){var e=bn(),t=ve.identifierPrefix;if(kt){var n=Xi,i=Vi;n=(i&~(1<<32-$n(i)-1)).toString(32)+n,t="_"+t+"R_"+n,n=zu++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=$b++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Gm,useFormState:B0,useActionState:B0,useOptimistic:function(e){var t=bn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Vm.bind(null,Ft,!0,n),n.dispatch=t,[e,t]},useMemoCache:Im,useCacheRefresh:function(){return bn().memoizedState=sT.bind(null,Ft)},useEffectEvent:function(e){var t=bn(),n={impl:e};return t.memoizedState=n,function(){if(ae&2)throw Error(K(440));return n.impl.apply(void 0,arguments)}}},YS={readContext:on,use:Mf,useCallback:OS,useContext:on,useEffect:Fm,useImperativeHandle:LS,useInsertionEffect:DS,useLayoutEffect:NS,useMemo:PS,useReducer:iu,useRef:CS,useState:function(){return iu(ya)},useDebugValue:Bm,useDeferredValue:function(e,t){var n=He();return IS(n,pe.memoizedState,e,t)},useTransition:function(){var e=iu(ya)[0],t=He().memoizedState;return[typeof e=="boolean"?e:Gl(e),t]},useSyncExternalStore:_S,useId:HS,useHostTransitionStatus:Gm,useFormState:H0,useActionState:H0,useOptimistic:function(e,t){var n=He();return ES(n,pe,e,t)},useMemoCache:Im,useCacheRefresh:GS,useEffectEvent:wS},oT={readContext:on,use:Mf,useCallback:OS,useContext:on,useEffect:Fm,useImperativeHandle:LS,useInsertionEffect:DS,useLayoutEffect:NS,useMemo:PS,useReducer:eh,useRef:CS,useState:function(){return eh(ya)},useDebugValue:Bm,useDeferredValue:function(e,t){var n=He();return pe===null?Hm(n,e,t):IS(n,pe.memoizedState,e,t)},useTransition:function(){var e=eh(ya)[0],t=He().memoizedState;return[typeof e=="boolean"?e:Gl(e),t]},useSyncExternalStore:_S,useId:HS,useHostTransitionStatus:Gm,useFormState:G0,useActionState:G0,useOptimistic:function(e,t){var n=He();return pe!==null?ES(n,pe,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:Im,useCacheRefresh:GS,useEffectEvent:wS};function nh(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:xe({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Nd={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=ti(),a=is(i);a.payload=t,n!=null&&(a.callback=n),t=as(e,a,i),t!==null&&(In(t,e,i),al(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=ti(),a=is(i);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=as(e,a,i),t!==null&&(In(t,e,i),al(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=ti(),i=is(n);i.tag=2,t!=null&&(i.callback=t),t=as(e,i,n),t!==null&&(In(t,e,n),al(t,e,n))}};function X0(e,t,n,i,a,s,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,s,r):t.prototype&&t.prototype.isPureReactComponent?!vl(n,i)||!vl(a,s):!0}function k0(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&Nd.enqueueReplaceState(t,t.state,null)}function Zs(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=xe({},n));for(var a in e)n[a]===void 0&&(n[a]=e[a])}return n}function qS(e){Cu(e)}function WS(e){console.error(e)}function ZS(e){Cu(e)}function Bu(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function j0(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function Ud(e,t,n){return n=is(n),n.tag=3,n.payload={element:null},n.callback=function(){Bu(e,t)},n}function KS(e){return e=is(e),e.tag=3,e}function QS(e,t,n,i){var a=n.type.getDerivedStateFromError;if(typeof a=="function"){var s=i.value;e.payload=function(){return a(s)},e.callback=function(){j0(t,n,i)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){j0(t,n,i),typeof a!="function"&&(os===null?os=new Set([this]):os.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function lT(e,t,n,i,a){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&ks(t,n,a,!0),n=dn.current,n!==null){switch(n.tag){case 31:case 13:case 19:return vn===null?qu():n.alternate===null&&Oe===0&&(Oe=3),n.flags&=-257,n.flags|=65536,n.lanes=a,i===Lu?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),ch(e,i,a)),!1;case 22:return n.flags|=65536,i===Lu?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),ch(e,i,a)),!1}throw Error(K(435,n.tag))}return ch(e,i,a),qu(),!1}if(kt)return t=dn.current,t!==null?(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,i!==Sd&&(e=Error(K(422),{cause:i}),Sl(pi(e,n)))):(i!==Sd&&(t=Error(K(423),{cause:i}),Sl(pi(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,i=pi(i,n),a=Ud(e.stateNode,i,a),th(e,a),Oe!==4&&(Oe=2)),!1;var s=Error(K(520),{cause:i});if(s=pi(s,n),fl===null?fl=[s]:fl.push(s),Oe!==4&&(Oe=2),t===null)return!0;i=pi(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Ud(n.stateNode,i,e),th(n,e),!1;case 1:if(t=n.type,s=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(os===null||!os.has(s))))return n.flags|=65536,a&=-a,n.lanes|=a,a=KS(a),QS(a,e,n,i),th(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Xm=Error(K(461)),ke=!1;function We(e,t,n,i){t.child=e===null?fS(t,null,n,i):qs(t,e.child,n,i)}function Y0(e,t,n,i,a){n=n.render;var s=t.ref;if("ref"in i){var r={};for(var o in i)o!=="ref"&&(r[o]=i[o])}else r=i;return js(t),i=Um(e,t,n,r,s,a),o=Lm(),e!==null&&!ke?(Om(e,t,a),Ma(e,t,a)):(kt&&o&&xf(t),t.flags|=1,We(e,t,i,a),t.child)}function q0(e,t,n,i,a){if(e===null){var s=n.type;return typeof s=="function"&&!Em(s)&&s.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=s,JS(e,t,s,i,a)):(e=tu(n.type,null,i,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(s=e.child,!jm(e,a)){var r=s.memoizedProps;if(n=n.compare,n=n!==null?n:vl,n(r,i)&&e.ref===t.ref)return Ma(e,t,a)}return t.flags|=1,e=ma(s,i),e.ref=t.ref,e.return=t,t.child=e}function JS(e,t,n,i,a){if(e!==null){var s=e.memoizedProps;if(vl(s,i)&&e.ref===t.ref)if(ke=!1,t.pendingProps=i=s,jm(e,a))e.flags&131072&&(ke=!0);else return t.lanes=e.lanes,Ma(e,t,a)}return Ld(e,t,n,i,a)}function $S(e,t,n,i){var a=i.children,s=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if(t.flags&128){if(s=s!==null?s.baseLanes|n:n,e!==null){for(i=t.child=e.child,a=0;i!==null;)a=a|i.lanes|i.childLanes,i=i.sibling;i=a&~s}else i=0,t.child=null;return W0(e,t,s,n,i)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&nu(t,s!==null?s.cachePool:null),s!==null?I0(t,s):Ad(),pS(t);else return i=t.lanes=536870912,W0(e,t,s!==null?s.baseLanes|n:n,n,i)}else s!==null?(nu(t,s.cachePool),I0(t,s),rs(),t.memoizedState=null):(e!==null&&nu(t,null),Ad(),rs());return We(e,t,a,n),t.child}function ll(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function W0(e,t,n,i,a){var s=Am();return s=s===null?null:{parent:Xe._currentValue,pool:s},t.memoizedState={baseLanes:n,cachePool:s},e!==null&&nu(t,null),Ad(),pS(t),e!==null&&ks(e,t,i,!0),t.childLanes=a,null}function su(e,t){return t=Tf({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Z0(e,t,n){return qs(t,e.child,null,n),e=su(t,t.pendingProps),e.flags|=2,Wn(t),t.memoizedState=null,e}function cT(e,t,n){var i=t.pendingProps,a=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(kt){if(i.mode==="hidden")return e=su(t,i),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},ll(null,e);if(Rd(t),(e=Ee)?(e=Jy(e,mi),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:fs!==null?{id:Vi,overflow:Xi}:null,retryLane:536870912,hydrationErrors:null},n=aS(e),n.return=t,t.child=n,an=t,Ee=null)):e=null,e===null)throw hs(t);return t.lanes=536870912,null}return su(t,i)}var s=e.memoizedState;if(s!==null){var r=s.dehydrated;if(Rd(t),a)if(t.flags&256)t.flags&=-257,t=Z0(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(K(558));else if(ke||ks(e,t,n,!1),a=(n&e.childLanes)!==0,ke||a){if(ds.current===null){if(i=ve,i!==null&&(r=wx(i,n),r!==0&&r!==s.retryLane))throw s.retryLane=r,ir(e,r),In(i,e,r),Xm;qu()}t=Z0(e,t,n)}else e=s.treeContext,Ee=_i(r.nextSibling),an=t,kt=!0,ns=null,mi=!1,e!==null&&rS(t,e),t=su(t,i),t.flags|=134221824;return t}return e=ma(e.child,{mode:i.mode,children:i.children}),e.ref=t.ref,t.child=e,e.return=t,e}function br(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(K(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Ld(e,t,n,i,a){return js(t),n=Um(e,t,n,i,void 0,a),i=Lm(),e!==null&&!ke?(Om(e,t,a),Ma(e,t,a)):(kt&&i&&xf(t),t.flags|=1,We(e,t,n,a),t.child)}function K0(e,t,n,i,a,s){return js(t),t.updateQueue=null,n=gS(t,i,n,a),mS(e),i=Lm(),e!==null&&!ke?(Om(e,t,s),Ma(e,t,s)):(kt&&i&&xf(t),t.flags|=1,We(e,t,n,s),t.child)}function Q0(e,t,n,i,a){if(js(t),t.stateNode===null){var s=Ir,r=n.contextType;typeof r=="object"&&r!==null&&(s=on(r)),s=new n(i,s),t.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=Nd,t.stateNode=s,s._reactInternals=t,s=t.stateNode,s.props=i,s.state=t.memoizedState,s.refs={},Cm(t),r=n.contextType,s.context=typeof r=="object"&&r!==null?on(r):Ir,s.state=t.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(nh(t,n,r,i),s.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(r=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),r!==s.state&&Nd.enqueueReplaceState(s,s.state,null),rl(t,i,s,a),sl(),s.state=t.memoizedState),typeof s.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){s=t.stateNode;var o=t.memoizedProps,l=Zs(n,o);s.props=l;var c=s.context,h=n.contextType;r=Ir,typeof h=="object"&&h!==null&&(r=on(h));var d=n.getDerivedStateFromProps;h=typeof d=="function"||typeof s.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,h||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o||c!==r)&&k0(t,s,i,r),ka=!1;var u=t.memoizedState;s.state=u,rl(t,i,s,a),sl(),c=t.memoizedState,o||u!==c||ka?(typeof d=="function"&&(nh(t,n,d,i),c=t.memoizedState),(l=ka||X0(t,n,l,i,u,c,r))?(h||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=c),s.props=i,s.state=c,s.context=r,i=l):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{s=t.stateNode,bd(e,t),r=t.memoizedProps,h=Zs(n,r),s.props=h,d=t.pendingProps,u=s.context,c=n.contextType,l=Ir,typeof c=="object"&&c!==null&&(l=on(c)),o=n.getDerivedStateFromProps,(c=typeof o=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(r!==d||u!==l)&&k0(t,s,i,l),ka=!1,u=t.memoizedState,s.state=u,rl(t,i,s,a),sl();var p=t.memoizedState;r!==d||u!==p||ka||e!==null&&e.dependencies!==null&&Uu(e.dependencies)?(typeof o=="function"&&(nh(t,n,o,i),p=t.memoizedState),(h=ka||X0(t,n,h,i,u,p,l)||e!==null&&e.dependencies!==null&&Uu(e.dependencies))?(c||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(i,p,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(i,p,l)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=p),s.props=i,s.state=p,s.context=l,i=h):(typeof s.componentDidUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&u===e.memoizedState||(t.flags|=1024),i=!1)}return s=i,br(e,t),i=(t.flags&128)!==0,s||i?(s=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:s.render(),t.flags|=1,e!==null&&i?(t.child=qs(t,e.child,null,a),t.child=qs(t,null,n,a)):We(e,t,n,a),t.memoizedState=s.state,e=t.child):e=Ma(e,t,a),e}function J0(e,t,n,i){return Xs(),t.flags|=256,We(e,t,n,i),t.child}var Od={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Pd(e){return{baseLanes:e,cachePool:lS()}}function Id(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=Kn),e}function ty(e,t,n){var i=t.pendingProps,a=!1,s=(t.flags&128)!==0,r;if((r=s)||(r=e!==null&&e.memoizedState===null?!1:(fn.current&2)!==0),r&&(a=!0,t.flags&=-129),r=(t.flags&32)!==0,t.flags&=-33,e===null){if(kt){if(a?ss(t):rs(),(e=Ee)?(e=Jy(e,mi),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:fs!==null?{id:Vi,overflow:Xi}:null,retryLane:536870912,hydrationErrors:null},n=aS(e),n.return=t,t.child=n,an=t,Ee=null)):e=null,e===null)throw hs(t);return ig(e)?t.lanes=32:t.lanes=536870912,null}return s=i.children,i=i.fallback,a?(rs(),a=t.mode,s=Tf({mode:"hidden",children:s},a),i=Bs(i,a,n,null),s.return=t,i.return=t,s.sibling=i,t.child=s,i=t.child,i.memoizedState=Pd(n),i.childLanes=Id(e,r,n),t.memoizedState=Od,ll(null,i)):(ss(t),km(t,s))}var o=e.memoizedState;if(o!==null){var l=o.dehydrated;if(l!==null)return uT(e,t,s,r,i,l,o,n)}return a?(rs(),a=i.fallback,s=t.mode,o=e.child,l=o.sibling,i=ma(o,{mode:"hidden",children:i.children}),i.subtreeFlags=o.subtreeFlags&1206910976,l!==null?a=ma(l,a):(a=Bs(a,s,n,null),a.flags|=2),a.return=t,i.return=t,i.sibling=a,t.child=i,ll(null,i),i=t.child,a=e.child.memoizedState,a===null?a=Pd(n):(s=a.cachePool,s!==null?(o=Xe._currentValue,s=s.parent!==o?{parent:o,pool:o}:s):s=lS(),a={baseLanes:a.baseLanes|n,cachePool:s}),i.memoizedState=a,i.childLanes=Id(e,r,n),t.memoizedState=Od,ll(e.child,i)):(ss(t),n=e.child,e=n.sibling,n=ma(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n)}function km(e,t){return t=Tf({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function Tf(e,t){return e=On(22,e,null,t),e.lanes=0,e}function lc(e,t,n){return qs(t,e.child,null,n),e=km(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function uT(e,t,n,i,a,s,r,o){if(n)return t.flags&256?(ss(t),t.flags&=-257,lc(e,t,o)):t.memoizedState!==null?(rs(),t.child=e.child,t.flags|=128,null):(rs(),s=a.fallback,r=t.mode,a=Tf({mode:"visible",children:a.children},r),s=Bs(s,r,o,null),s.flags|=2,a.return=t,s.return=t,a.sibling=s,t.child=a,qs(t,e.child,null,o),a=t.child,a.memoizedState=Pd(o),a.childLanes=Id(e,i,o),t.memoizedState=Od,ll(null,a));if(ss(t),ig(s)){if(i=s.nextSibling&&s.nextSibling.dataset,i)var l=i.dgst;return i=l,i!==""&&(a=Error(K(419)),a.stack="",a.digest=i,Sl({value:a,source:null,stack:null})),lc(e,t,o)}if(ke||ks(e,t,o,!1),i=(o&e.childLanes)!==0,ke||i){if(ds.current!==null)return lc(e,t,o);if(i=ve,i!==null&&(a=wx(i,o),a!==0&&a!==r.retryLane))throw r.retryLane=a,ir(e,a),In(i,e,a),Xm;return op(s)||qu(),lc(e,t,o)}return op(s)?(t.flags|=192,t.child=e.child,null):(e=r.treeContext,Ee=_i(s.nextSibling),an=t,kt=!0,ns=null,mi=!1,e!==null&&rS(t,e),t=km(t,a.children),t.flags|=134221824,t)}function $0(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),eu(e.return,t,n)}function t_(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Pu(n)===null&&(t=e),e=e.sibling}return t}function cc(e,t,n,i,a,s){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:a,treeForkCount:s}:(r.isBackwards=t,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=a,r.treeForkCount=s)}function ih(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function zd(e,t,n){var i=t.pendingProps,a=i.revealOrder,s=i.tail;i=i.children;var r=fn.current;if(t.flags&128)return Ml(t,r),null;var o=(r&2)!==0;if(o?(r=r&1|2,t.flags|=128):r&=1,Ml(t,r),a==="backwards"&&e!==null?(ih(e),We(e,t,i,n),ih(e)):We(e,t,i,n),i=kt?xl:0,!o&&e!==null&&e.flags&128)t:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&$0(e,n,t);else if(e.tag===19)$0(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(a){case"backwards":n=t_(t.child),n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null,ih(t)),cc(t,!0,a,null,s,i);break;case"unstable_legacy-backwards":for(n=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&Pu(e)===null){t.child=a;break}e=a.sibling,a.sibling=n,n=a,a=e}cc(t,!0,n,null,s,i);break;case"together":cc(t,!1,null,null,void 0,i);break;case"independent":t.memoizedState=null;break;default:n=t_(t.child),n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null),cc(t,!1,a,n,s,i)}return t.child}function e_(e,t,n){var i=t.pendingProps;return Ka(t,t.type,i.value),We(e,t,i.children,n),t.child}function Ma(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),ms|=t.lanes,!(n&t.childLanes))if(e!==null){if(ks(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(K(153));if(t.child!==null){for(e=t.child,n=ma(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=ma(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function jm(e,t){return e.lanes&t?!0:(e=e.dependencies,!!(e!==null&&Uu(e)))}function fT(e,t,n){switch(t.tag){case 3:bu(t,t.stateNode.containerInfo),Ka(t,Xe,e.memoizedState.cache),Xs();break;case 27:case 5:ud(t);break;case 4:bu(t,t.stateNode.containerInfo);break;case 10:Ka(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Rd(t),null;break;case 13:var i=t.memoizedState;if(i!==null){if(i.dehydrated!==null)return ss(t),t.flags|=128,null;i=ks(e,t,n,!1);var a=t.child.childLanes;return i||n&a?ty(e,t,n):(ss(t),e=Ma(e,t,n),e!==null?e.sibling:null)}ss(t);break;case 19:if(t.flags&128)return zd(e,t,n);if(a=(e.flags&128)!==0,i=(n&t.childLanes)!==0,i||(ks(e,t,n,!1),i=(n&t.childLanes)!==0),a){if(i)return zd(e,t,n);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),Ml(t,fn.current),i)break;return null;case 22:return t.lanes=0,$S(e,t,n,t.pendingProps);case 24:Ka(t,Xe,e.memoizedState.cache)}return Ma(e,t,n)}function ey(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)ke=!0;else{if(!jm(e,n)&&!(t.flags&128))return ke=!1,fT(e,t,n);ke=!!(e.flags&131072)}else ke=!1,kt&&t.flags&1048576&&sS(t,xl,t.index);switch(t.lanes=0,t.tag){case 16:t:{var i=t.pendingProps;if(e=ws(t.elementType),t.type=e,typeof e=="function")Em(e)?(i=Zs(e,i),t.tag=1,t=Q0(null,t,e,i,n)):(t.tag=0,t=Ld(null,t,e,i,n));else{if(e!=null){var a=e.$$typeof;if(a===um){t.tag=11,t=Y0(null,t,e,i,n);break t}else if(a===fm){t.tag=14,t=q0(null,t,e,i,n);break t}else if(a===Hi){t.tag=10,t.type=e,t=e_(null,t,n);break t}}throw t=ld(e)||e,Error(K(306,t,""))}}return t;case 0:return Ld(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,a=Zs(i,t.pendingProps),Q0(e,t,i,a,n);case 3:t:{if(bu(t,t.stateNode.containerInfo),e===null)throw Error(K(387));i=t.pendingProps;var s=t.memoizedState;a=s.element,bd(e,t),rl(t,i,null,n);var r=t.memoizedState;if(i=r.cache,Ka(t,Xe,i),i!==s.cache&&Md(t,[Xe],n,!0),sl(),i=r.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:r.cache},t.updateQueue.baseState=s,t.memoizedState=s,t.flags&256){t=J0(e,t,i,n);break t}else if(i!==a){a=pi(Error(K(424)),t),Sl(a),t=J0(e,t,i,n);break t}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(Ee=_i(e.firstChild),an=t,kt=!0,ns=null,mi=!0,n=fS(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(Xs(),i===a){t=Ma(e,t,n);break t}We(e,t,i,n)}t=t.child}return t;case 26:return br(e,t),e===null?(n=A_(t.type,null,t.pendingProps,null))?t.memoizedState=n:kt||(t.stateNode=ky(t.type,t.pendingProps,es.current,t)):t.memoizedState=A_(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return ud(t),e===null&&kt&&(i=t.stateNode=$y(t.type,t.pendingProps,es.current),an=t,mi=!0,a=Ee,xs(t.type)?(lp=a,Ee=_i(i.firstChild)):Ee=a),We(e,t,t.pendingProps.children,n),br(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&kt&&((a=i=Ee)&&(i=s1(i,t.type,t.pendingProps,mi),i!==null?(t.stateNode=i,an=t,Ee=_i(i.firstChild),mi=!1,a=!0):a=!1),a||hs(t)),ud(t),a=t.type,s=t.pendingProps,r=e!==null?e.memoizedProps:null,i=s.children,ap(a,s)?i=null:r!==null&&ap(a,r)&&(t.flags|=32),t.memoizedState!==null&&(a=Um(e,t,tT,null,null,n),uo._currentValue=a),br(e,t),We(e,t,i,n),t.child;case 6:return e===null&&kt&&((e=n=Ee)&&(n=r1(n,t.pendingProps,mi),n!==null?(t.stateNode=n,an=t,Ee=null,e=!0):e=!1),e||hs(t)),null;case 13:return ty(e,t,n);case 4:return bu(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=qs(t,null,i,n):We(e,t,i,n),t.child;case 11:return Y0(e,t,t.type,t.pendingProps,n);case 7:return i=t.pendingProps,br(e,t),We(e,t,i,n),t.child;case 8:return We(e,t,t.pendingProps.children,n),t.child;case 12:return We(e,t,t.pendingProps.children,n),t.child;case 10:return e_(e,t,n);case 9:return a=t.type._context,i=t.pendingProps.children,js(t),a=on(a),i=i(a),t.flags|=1,We(e,t,i,n),t.child;case 14:return q0(e,t,t.type,t.pendingProps,n);case 15:return JS(e,t,t.type,t.pendingProps,n);case 19:return zd(e,t,n);case 31:return cT(e,t,n);case 22:return $S(e,t,n,t.pendingProps);case 24:return js(t),i=on(Xe),e===null?(a=Am(),a===null&&(a=ve,s=Tm(),a.pooledCache=s,s.refCount++,s!==null&&(a.pooledCacheLanes|=n),a=s),t.memoizedState={parent:i,cache:a},Cm(t),Ka(t,Xe,a)):(e.lanes&n&&(bd(e,t),rl(t,null,null,n),sl()),a=e.memoizedState,s=t.memoizedState,a.parent!==i?(a={parent:i,cache:i},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Ka(t,Xe,i)):(i=s.cache,Ka(t,Xe,i),i!==a.cache&&Md(t,[Xe],n,!0))),We(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),i=t.pendingProps,i.name!=null&&i.name!=="auto"?t.flags|=e===null?18882560:18874368:kt&&xf(t),e!==null&&e.memoizedProps.name!==i.name?t.flags|=4194816:br(e,t),We(e,t,i.children,n),t.child;case 29:throw t.pendingProps}throw Error(K(156,t.tag))}function aa(e){e.flags|=4}function ah(e,t,n,i,a){var s;if((s=(e.mode&32)!==0)&&(s=n===null?w_(t,i):w_(t,i)&&(i.src!==n.src||i.srcSet!==n.srcSet)),s){if(e.flags|=16777216,(a&335544128)===a)if(e.stateNode.complete)e.flags|=8192;else if(Dy())e.flags|=8192;else throw Gs=Lu,Rm}else e.flags&=-16777217}function n_(e,t){if(t.type!=="stylesheet"||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!iM(t))if(Dy())e.flags|=8192;else throw Gs=Lu,Rm}function uc(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Ax():536870912,e.lanes|=t,ao|=t)}function Po(e,t){if(!kt)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Me(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var a=e.child;a!==null;)n|=a.lanes|a.childLanes,i|=a.subtreeFlags&1206910976,i|=a.flags&1206910976,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)n|=a.lanes|a.childLanes,i|=a.subtreeFlags,i|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function hT(e,t,n){var i=t.pendingProps;switch(bm(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Me(t),null;case 1:return Me(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),ga(Xe),to(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(or(t)?aa(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,$f())),Me(t),null;case 26:var a=t.type,s=t.memoizedState;return e===null?(aa(t),s!==null?(Me(t),n_(t,s)):(Me(t),ah(t,a,null,i,n))):s?s!==e.memoizedState?(aa(t),Me(t),n_(t,s)):(Me(t),t.flags&=-16777217):(e=e.memoizedProps,e!==i&&aa(t),Me(t),ah(t,a,e,i,n)),null;case 27:if(Tu(t),n=es.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&aa(t);else{if(!i){if(t.stateNode===null)throw Error(K(166));return Me(t),t.subtreeFlags&=-33554433,null}e=Yi.current,or(t)?w0(t):(e=$y(a,i,n),t.stateNode=e,aa(t))}return Me(t),t.subtreeFlags&=-33554433,null;case 5:if(Tu(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&aa(t);else{if(!i){if(t.stateNode===null)throw Error(K(166));return Me(t),t.subtreeFlags&=-33554433,null}if(s=Yi.current,or(t))w0(t);else{var r=Al(es.current);switch(s){case 1:s=r.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:s=r.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":s=r.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":s=r.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":s=r.createElement("div"),s.innerHTML="<script><\/script>",s=s.removeChild(s.firstChild);break;case"select":s=typeof i.is=="string"?r.createElement("select",{is:i.is}):r.createElement("select"),i.multiple?s.multiple=!0:i.size&&(s.size=i.size);break;default:s=typeof i.is=="string"?r.createElement(a,{is:i.is}):r.createElement(a)}}s[rn]=t,s[Gn]=i;t:for(r=t.child;r!==null;){if(r.tag===5||r.tag===6)s.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break t;for(;r.sibling===null;){if(r.return===null||r.return===t)break t;r=r.return}r.sibling.return=r.return,r=r.sibling}t.stateNode=s;t:switch(hn(s,a,i),a){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break t;case"img":i=!0;break t;default:i=!1}i&&aa(t)}}return Me(t),t.subtreeFlags&=-33554433,ah(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&aa(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(K(166));if(e=es.current,or(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,a=an,a!==null)switch(a.tag){case 27:case 5:i=a.memoizedProps}e[rn]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||Vy(e.nodeValue,n)),e||hs(t,!0)}else e=Al(e).createTextNode(i),e[rn]=t,t.stateNode=e}return Me(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(i=or(t),n!==null){if(e===null){if(!i)throw Error(K(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(K(557));e[rn]=t}else Xs(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Me(t),e=!1}else n=$f(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Wn(t),t):(Wn(t),null);if(t.flags&128)throw Error(K(558))}return Me(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=or(t),i!==null&&i.dehydrated!==null){if(e===null){if(!a)throw Error(K(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(K(317));a[rn]=t}else Xs(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;Me(t),a=!1}else a=$f(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Wn(t),t):(Wn(t),null)}return Wn(t),t.flags&128?(t.lanes=n,t):(n=i!==null,e=e!==null&&e.memoizedState!==null,n&&(i=t.child,a=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(a=i.alternate.memoizedState.cachePool.pool),s=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(s=i.memoizedState.cachePool.pool),s!==a&&(i.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),uc(t,t.updateQueue),Me(t),null);case 4:return to(),e===null&&tg(t.stateNode.containerInfo),t.flags|=67108864,Me(t),null;case 10:return ga(t.type),Me(t),null;case 19:if(Dm(t),i=t.memoizedState,i===null)return Me(t),null;if(a=(t.flags&128)!==0,s=i.rendering,s===null)if(a)Po(i,!1);else{if(Oe!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(s=Pu(e),s!==null){for(t.flags|=128,Po(i,!1),e=s.updateQueue,t.updateQueue=e,uc(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)iS(n,e),n=n.sibling;return Ml(t,fn.current&1|2),kt&&ua(t,i.treeForkCount),t.child}e=e.sibling}i.tail!==null&&Qn()>ju&&(t.flags|=128,a=!0,Po(i,!1),t.lanes=4194304)}else{if(!a)if(e=Pu(s),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,uc(t,e),Po(i,!0),i.tail===null&&i.tailMode!=="collapsed"&&i.tailMode!=="visible"&&!s.alternate&&!kt)return Me(t),null}else 2*Qn()-i.renderingStartTime>ju&&n!==536870912&&(t.flags|=128,a=!0,Po(i,!1),t.lanes=4194304);i.isBackwards?(s.sibling=t.child,t.child=s):(e=i.last,e!==null?e.sibling=s:t.child=s,i.last=s)}if(i.tail!==null){e=i.tail;t:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break t}n=n.sibling}n=!0}return i.rendering=e,i.tail=e.sibling,i.renderingStartTime=Qn(),e.sibling=null,s=fn.current,s=a?s&1|2:s&1,i.tailMode==="visible"||i.tailMode==="collapsed"||!n||kt?Ml(t,s):(n=s,Te(dn,t),Te(fn,n),vn===null&&(vn=t)),kt&&ua(t,i.treeForkCount),e}return Me(t),null;case 22:case 23:return Wn(t),wm(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?n&536870912&&!(t.flags&128)&&(Me(t),t.subtreeFlags&6&&(t.flags|=8192)):Me(t),n=t.updateQueue,n!==null&&uc(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&un(Hs),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),ga(Xe),Me(t),null;case 25:return null;case 30:return t.flags|=33554432,Me(t),null}throw Error(K(156,t.tag))}function dT(e,t){switch(bm(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ga(Xe),to(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Tu(t),null;case 31:if(t.memoizedState!==null){if(Wn(t),t.alternate===null)throw Error(K(340));Xs()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Wn(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(K(340));Xs()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Dm(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return to(),null;case 10:return ga(t.type),null;case 22:case 23:return Wn(t),wm(),e!==null&&un(Hs),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ga(Xe),null;case 25:return null;default:return null}}function ny(e,t){switch(bm(t),t.tag){case 3:ga(Xe),to();break;case 26:case 27:case 5:Tu(t);break;case 4:to();break;case 31:t.memoizedState!==null&&Wn(t);break;case 13:Wn(t);break;case 19:Dm(t);break;case 10:ga(t.type);break;case 22:case 23:Wn(t),wm(),e!==null&&un(Hs);break;case 24:ga(Xe)}}function Vl(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var a=i.next;n=a;do{if((n.tag&e)===e){i=void 0;var s=n.create,r=n.inst;i=s(),r.destroy=i}n=n.next}while(n!==a)}}catch(o){ue(t,t.return,o)}}function ps(e,t,n){try{var i=t.updateQueue,a=i!==null?i.lastEffect:null;if(a!==null){var s=a.next;i=s;do{if((i.tag&e)===e){var r=i.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,a=t;var l=n,c=o;try{c()}catch(h){ue(a,l,h)}}}i=i.next}while(i!==s)}}catch(h){ue(t,t.return,h)}}function iy(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{dS(t,n)}catch(i){ue(e,e.return,i)}}}function ay(e,t,n){n.props=Zs(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){ue(e,t,i)}}function zi(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:var a=e.stateNode,s=xa(e.memoizedProps,a);(a.ref===null||a.ref.name!==s)&&(a.ref=qy(s)),i=a.ref;break;case 7:if(e.stateNode===null){var r=new ni(e);Hn(e.child,!1,i1,r,void 0,void 0),e.stateNode=r}i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(o){ue(e,t,o)}}function sn(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(a){ue(e,t,a)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(a){ue(e,t,a)}else n.current=null}function Hu(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)Qy(e.stateNode,t[n])}function i_(e){for(var t=e.return;t!==null&&(qm(t)&&Qy(e.stateNode,t.stateNode),!Ym(t));)t=t.return}function cl(e){for(var t=e.return;t!==null&&(qm(t)&&a1(e.stateNode,t.stateNode),!Ym(t));)t=t.return}function Ym(e){return e.tag===5||e.tag===3||e.tag===27}function qm(e){return e&&e.tag===7&&e.stateNode!==null}function Fd(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{t:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(a){ue(e,e.return,a)}}function sh(e,t,n){try{var i=e.stateNode;BT(i,e.type,n,t),i[Gn]=t}catch(a){ue(e,e.return,a)}}function sy(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&xs(e.type)||e.tag===4}function rh(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||sy(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&xs(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Bd(e,t,n,i){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(a,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(a),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Gi)),Hu(e,i),ie=!0;else if(a!==4&&(a===27&&(Hu(e,i),i=null,xs(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Bd(e,t,n,i),e=e.sibling;e!==null;)Bd(e,t,n,i),e=e.sibling}function Gu(e,t,n,i){var a=e.tag;if(a===5||a===6)a=e.stateNode,t?n.insertBefore(a,t):n.appendChild(a),Hu(e,i),ie=!0;else if(a!==4&&(a===27&&(Hu(e,i),i=null,xs(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Gu(e,t,n,i),e=e.sibling;e!==null;)Gu(e,t,n,i),e=e.sibling}function ry(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,a=t.attributes;a.length;)t.removeAttributeNode(a[0]);hn(t,i,n),t[rn]=e,t[Gn]=n}catch(s){ue(e,e.return,s)}}var Vu=!1,Zn=null;function a_(e){(e.tag===30||e.subtreeFlags&33554432)&&(Vu=!0)}var Bi=null;function s_(){var e=Bi;return Bi=null,e}var Ln=0;function bo(e,t,n,i,a){return Ln=0,oy(e.child,t,n,i,a)}function oy(e,t,n,i,a){for(var s=!1;e!==null;){if(e.tag===5){var r=e.stateNode;if(i!==null){var o=sp(r);i.push(o),o.view&&(s=!0)}else s||sp(r).view&&(s=!0);Vu=!0,jy(r,Ln===0?t:t+"_"+Ln,n),Ln++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&a||oy(e.child,t,n,i,a)&&(s=!0));e=e.sibling}return s}function Qi(e,t){for(;e!==null;)e.tag===5?Yy(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||Qi(e.child,t)),e=e.sibling}function ru(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(ru(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(K(544));var n=t.name;t=Aa(t.default,t.share),t!=="none"&&(bo(e,n,t,null,!1)||Qi(e.child,!1))}e=e.sibling}}function Hd(e,t){if(e.tag===30){var n=e.stateNode,i=e.memoizedProps,a=xa(i,n),s=Aa(i.default,n.paired?i.share:i.enter);s!=="none"?bo(e,a,s,null,!1)?(ru(e),n.paired||t||so(e,i.onEnter)):Qi(e.child,!1):ru(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Hd(e,t),e=e.sibling;else ru(e)}function Gd(e){if(Zn!==null&&Zn.size!==0){var t=Zn;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,i=n.name;if(i!=null&&i!=="auto"){var a=t.get(i);if(a!==void 0){var s=Aa(n.default,n.share);if(s!=="none"&&(bo(e,i,s,null,!1)?(s=e.stateNode,a.paired=s,s.paired=a,so(e,n.onShare)):Qi(e.child,!1)),t.delete(i),t.size===0)break}}}Gd(e)}e=e.sibling}}}function Vd(e){if(e.tag===30){var t=e.memoizedProps,n=xa(t,e.stateNode),i=Zn!==null?Zn.get(n):void 0,a=Aa(t.default,i!==void 0?t.share:t.exit);a!=="none"&&(bo(e,n,a,null,!1)?i!==void 0?(a=e.stateNode,i.paired=a,a.paired=i,Zn.delete(n),so(e,t.onShare)):so(e,t.onExit):Qi(e.child,!1)),Zn!==null&&Gd(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Vd(e),e=e.sibling;else Zn!==null&&Gd(e)}function ly(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=xa(t,e.stateNode);t=Aa(t.default,t.update),e.flags&=-5,t!=="none"&&bo(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&ly(e);e=e.sibling}}function Xd(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Qi(e.child,!1))}Xd(e)}e=e.sibling}}function ou(e){if(e.tag===30)e.stateNode.paired=null,Qi(e.child,!1),Xd(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)ou(e),e=e.sibling;else Xd(e)}function cy(e){for(e=e.child;e!==null;)e.tag===30?Qi(e.child,!1):e.subtreeFlags&33554432&&cy(e),e=e.sibling}function Wm(e,t,n,i,a,s,r){for(var o=!1;t!==null;){if(t.tag===5){var l=t.stateNode;if(s!==null&&Ln<s.length){var c=s[Ln],h=sp(l);(c.view||h.view)&&(o=!0);var d;if(d=(e.flags&4)===0)if(h.clip)d=!0;else{d=c.rect;var u=h.rect;d=d.y!==u.y||d.x!==u.x||d.height!==u.height||d.width!==u.width}d&&(e.flags|=4),h.abs?h=!c.abs:(c=c.rect,h=h.rect,h=c.height!==h.height||c.width!==h.width),h&&(e.flags|=32)}else e.flags|=32;e.flags&4&&jy(l,Ln===0?n:n+"_"+Ln,a),o&&e.flags&4||(Bi===null&&(Bi=[]),Bi.push(l,Ln===0?i:i+"_"+Ln,t.memoizedProps)),Ln++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&r?e.flags|=t.flags&32:Wm(e,t.child,n,i,a,s,r)&&(o=!0));t=t.sibling}return o}function uy(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,i=e.stateNode,a=xa(n,i),s=Aa(n.default,n.update),r;r=e.memoizedState,e.memoizedState=null,i=e;var o=e.child;Ln=0,a=Wm(i,o,a,a,s,r,!1),e.flags&4&&a&&so(e,n.onUpdate)}else e.subtreeFlags&33554432&&uy(e);e=e.sibling}}var tn=!1,oe=!1,Ui=!1,oh=!1,r_=typeof WeakSet=="function"?WeakSet:Set,en=null,Li=!1,Ko=!1,Xu=!1,kd=!1;function pT(e,t,n){if(e=e.containerInfo,np=fo,e=Zx(e),Sm(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else t:{i=(i=e.ownerDocument)&&i.defaultView||window;var a=i.getSelection&&i.getSelection();if(a&&a.rangeCount!==0){i=a.anchorNode;var s=a.anchorOffset,r=a.focusNode;a=a.focusOffset;try{i.nodeType,r.nodeType}catch{i=null;break t}var o=0,l=-1,c=-1,h=0,d=0,u=e,p=null;e:for(;;){for(var _;u!==i||s!==0&&u.nodeType!==3||(l=o+s),u!==r||a!==0&&u.nodeType!==3||(c=o+a),u.nodeType===3&&(o+=u.nodeValue.length),(_=u.firstChild)!==null;)p=u,u=_;for(;;){if(u===e)break e;if(p===i&&++h===s&&(l=o),p===r&&++d===a&&(c=o),(_=u.nextSibling)!==null)break;u=p,p=u.parentNode}u=_}i=l===-1||c===-1?null:{start:l,end:c}}else i=null}i=i||{start:0,end:0}}else i=null;for(ip={focusedElem:e,selectionRange:i},fo=!1,n=(n&335544064)===n,en=t,t=n?9270:1024;en!==null;){if(e=en,n&&(i=e.deletions,i!==null))for(s=0;s<i.length;s++)n&&Vd(i[s]);if(e.alternate===null&&e.flags&2)n&&a_(e),fc(n);else{if(e.tag===22){if(i=e.alternate,e.memoizedState!==null){i!==null&&i.memoizedState===null&&n&&Vd(i),fc(n);continue}else if(i!==null&&i.memoizedState!==null){n&&a_(e),fc(n);continue}}i=e.child,e.subtreeFlags&t&&i!==null?(i.return=e,en=i):(n&&ly(e),fc(n))}}Zn=null}function fc(e){for(;en!==null;){var t=en,n=e,i=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&i!==null){n=void 0,a=i.memoizedProps,i=i.memoizedState;var s=t.stateNode;try{var r=Zs(t.type,a);n=s.getSnapshotBeforeUpdate(r,i),s.__reactInternalSnapshotBeforeUpdate=n}catch(o){ue(t,t.return,o)}}break;case 3:if(a&1024){if(i=t.stateNode.containerInfo,n=i.nodeType,n===9)rp(i);else if(n===1)switch(i.nodeName){case"HEAD":case"HTML":case"BODY":rp(i);break;default:i.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&i!==null&&(n=xa(i.memoizedProps,i.stateNode),a=t.memoizedProps,a=Aa(a.default,a.update),a!=="none"&&bo(i,n,a,i.memoizedState=[],!0));break;default:if(a&1024)throw Error(K(163))}if(i=t.sibling,i!==null){i.return=t.return,en=i;break}en=t.return}}function fy(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:Oi(e,n),i&4&&Vl(5,n);break;case 1:if(Oi(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(r){ue(n,n.return,r)}else{var a=Zs(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(a,t,e.__reactInternalSnapshotBeforeUpdate)}catch(r){ue(n,n.return,r)}}i&64&&iy(n),i&512&&zi(n,n.return);break;case 3:if(Oi(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{dS(e,t)}catch(r){ue(n,n.return,r)}}break;case 27:t===null&&i&4&&ry(n);case 26:case 5:Oi(e,n),t===null&&i&4&&Fd(n),i&512&&zi(n,n.return);break;case 12:Oi(e,n);break;case 31:Oi(e,n),i&4&&my(e,n);break;case 13:Oi(e,n),i&4&&gy(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=AT.bind(null,n),o1(e,n))));break;case 22:if(i=n.memoizedState!==null||tn,!i){var s=t!==null&&t.memoizedState!==null||oe;t=tn,a=oe,tn=i,(oe=s)&&!a?(i=2,n.subtreeFlags&8772&&(i|=1),Ei(e,n,i)):Oi(e,n),tn=t,oe=a}break;case 30:Oi(e,n),i&512&&zi(n,n.return);break;case 7:i&512&&zi(n,n.return);default:Oi(e,n)}}function jd(e,t){for(e=e.child;e!==null;)hy(e,t),e=e.sibling}function hy(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var i=n.style;typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"}else{var a=e.stateNode,s=e.memoizedProps.style,r=s!=null&&s.hasOwnProperty("display")?s.display:null;a.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(l){ue(e,e.return,l)}Yd(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,ie=!0}catch(l){ue(e,e.return,l)}break;case 18:try{var o=e.stateNode;t?S_(o,!0):S_(e.stateNode,!1)}catch(l){ue(e,e.return,l)}break;case 22:case 23:e.memoizedState===null&&jd(e,t);break;default:jd(e,t)}}function Yd(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var n=e,i=t;switch(n.tag){case 4:hy(n,i);break t;case 22:n.memoizedState===null&&Yd(n,i);break t;default:Yd(n,i)}}e=e.sibling}}function dy(e){var t=e.alternate;t!==null&&(e.alternate=null,dy(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&df(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Re=null,Nn=!1;function xi(e,t,n){for(n=n.child;n!==null;)py(e,t,n),n=n.sibling}function py(e,t,n){if(Jn&&typeof Jn.onCommitFiberUnmount=="function")try{Jn.onCommitFiberUnmount(Pl,n)}catch{}switch(n.tag){case 26:oe||sn(n,t),xi(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!oe&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:oe||sn(n,t),cl(n);var i=Re,a=Nn;xs(n.type)&&(Re=n.stateNode,Nn=!1),xi(e,t,n),tM(n.stateNode,n.type,n.memoizedProps),Re=i,Nn=a;break;case 5:oe||sn(n,t),cl(n);case 6:if(n.tag===6&&cl(n),i=Re,a=Nn,Re=null,xi(e,t,n),Re=i,Nn=a,Re!==null)if(Nn)try{(Re.nodeType===9?Re.body:Re.nodeName==="HTML"?Re.ownerDocument.body:Re).removeChild(n.stateNode),ie=!0}catch(s){ue(n,t,s)}else try{Re.removeChild(n.stateNode),ie=!0}catch(s){ue(n,t,s)}break;case 18:Re!==null&&(Nn?(e=Re,x_(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),ho(e)):x_(Re,n.stateNode));break;case 4:i=Re,a=Nn,Re=n.stateNode.containerInfo,Nn=!0,xi(e,t,n),Re=i,Nn=a;break;case 0:case 11:case 14:case 15:ps(2,n,t),oe||ps(4,n,t),xi(e,t,n);break;case 1:oe||(sn(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&ay(n,t,i)),xi(e,t,n);break;case 21:xi(e,t,n);break;case 22:oe=(i=oe)||n.memoizedState!==null,xi(e,t,n),oe=i;break;case 30:sn(n,t),xi(e,t,n);break;case 7:oe||sn(n,t),xi(e,t,n);break;default:xi(e,t,n)}}function my(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{ho(e)}catch(n){ue(t,t.return,n)}}}function gy(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{ho(e)}catch(n){ue(t,t.return,n)}}function mT(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new r_),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new r_),t;default:throw Error(K(435,e.tag))}}function hc(e,t){var n=mT(e);t.forEach(function(i){if(!n.has(i)){n.add(i);var a=RT.bind(null,e,i);i.then(a,a)}})}function Sn(e,t,n){var i=t.deletions;if(i!==null)for(var a=0;a<i.length;a++){var s=i[a],r=e,o=t,l=o;t:for(;l!==null;){switch(l.tag){case 27:if(xs(l.type)){Re=l.stateNode,Nn=!1;break t}break;case 5:Re=l.stateNode,Nn=!1;break t;case 3:case 4:Re=l.stateNode.containerInfo,Nn=!0;break t}l=l.return}if(Re===null)throw Error(K(160));py(r,o,s),Re=null,Nn=!1,r=s.alternate,r!==null&&(r.return=null),s.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)_y(t,e,n),t=t.sibling}var bi=null;function _y(e,t,n){var i=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(i=e.updateQueue,i=i!==null?i.events:null,i!==null))for(var s=0;s<i.length;s++){var r=i[s];r.ref.impl=r.nextImpl}Sn(t,e,n),yn(e),a&4&&(ps(3,e,e.return),Vl(3,e),ps(5,e,e.return));break;case 1:Sn(t,e,n),yn(e),a&512&&(oe||i===null||sn(i,i.return)),a&64&&tn&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(s=bi,Sn(t,e,n),yn(e),a&512&&(oe||i===null||sn(i,i.return)),a&4)if(a=i!==null?i.memoizedState:null,n=e.memoizedState,i===null)if(n===null)if(e.stateNode===null)if(tn)e.stateNode=ky(e.type,e.memoizedProps,t.containerInfo,e);else{t:{t=e.type,n=e.memoizedProps,a=s.ownerDocument||s;e:switch(t){case"title":i=a.getElementsByTagName("title")[0],(!i||i[Fl]||i[rn]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=a.createElement(t),a.head.insertBefore(i,a.querySelector("head > title"))),hn(i,t,n),i[rn]=e,nn(i),t=i;break t;case"link":if(s=C_("link","href",a).get(t+(n.href||""))){for(r=0;r<s.length;r++)if(i=s[r],i.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&i.getAttribute("rel")===(n.rel==null?null:n.rel)&&i.getAttribute("title")===(n.title==null?null:n.title)&&i.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){s.splice(r,1);break e}}i=a.createElement(t),hn(i,t,n),a.head.appendChild(i);break;case"meta":if(s=C_("meta","content",a).get(t+(n.content||""))){for(r=0;r<s.length;r++)if(i=s[r],i.getAttribute("content")===(n.content==null?null:""+n.content)&&i.getAttribute("name")===(n.name==null?null:n.name)&&i.getAttribute("property")===(n.property==null?null:n.property)&&i.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&i.getAttribute("charset")===(n.charSet==null?null:n.charSet)){s.splice(r,1);break e}}i=a.createElement(t),hn(i,t,n),a.head.appendChild(i);break;default:throw Error(K(468,t))}i[rn]=e,nn(i),t=i}e.stateNode=t}else tn||cp(s,e.type,e.stateNode);else e.stateNode=R_(s,n,e.memoizedProps);else a!==n?(a===null?(t=i.stateNode,t===null||oe||t.parentNode.removeChild(t)):a.count--,n===null?tn||cp(s,e.type,e.stateNode):R_(s,n,e.memoizedProps)):n===null&&e.stateNode!==null&&sh(e,e.memoizedProps,i.memoizedProps);break;case 27:Sn(t,e,n),yn(e),a&512&&(oe||i===null||sn(i,i.return)),i!==null&&a&4&&sh(e,e.memoizedProps,i.memoizedProps);break;case 5:if(s=Ui,Ui=!1,Sn(t,e,n),Ui=s,yn(e),a&512&&(oe||i===null||sn(i,i.return)),e.flags&32){t=e.stateNode;try{no(t,""),ie=!0}catch(h){ue(e,e.return,h)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,sh(e,t,i!==null?i.memoizedProps:t)),a&1024&&(oh=!0);break;case 6:if(Sn(t,e,n),yn(e),a&4){if(e.stateNode===null)throw Error(K(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,ie=!0}catch(h){ue(e,e.return,h)}}break;case 3:if(ie=!1,fu=null,s=bi,bi=Rl(t.containerInfo),Sn(t,e,n),bi=s,yn(e),a&4&&i!==null&&i.memoizedState.isDehydrated)try{ho(t.containerInfo)}catch(h){ue(e,e.return,h)}oh&&(oh=!1,vy(e)),ie=!1;break;case 4:a=Ui,Ui=tn,i=f0(),s=bi,bi=Rl(e.stateNode.containerInfo),Sn(t,e,n),yn(e),bi=s,ie&&Ko&&(Xu=!0),ie=i,Ui=a;break;case 12:Sn(t,e,n),yn(e);break;case 31:Sn(t,e,n),yn(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,hc(e,t)));break;case 13:Sn(t,e,n),yn(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(Af=Qn()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,hc(e,t)));break;case 22:s=e.memoizedState!==null,r=i!==null&&i.memoizedState!==null;var o=tn,l=oe,c=Ui;tn=o||s,Ui=c||s,oe=l||r,Sn(t,e,n),oe=l,Ui=c,tn=o,yn(e),a&8192&&(t=e.stateNode,t._visibility=s?t._visibility&-2:t._visibility|1,!s||i===null||r||tn||oe||(t=r||oe,n=tn,i=oe,tn=s||tn,oe=t,Ha(e,2),tn=n,oe=i),!s&&Ui||jd(e,s)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,hc(e,n))));break;case 19:Sn(t,e,n),yn(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,hc(e,t)));break;case 30:a&512&&(oe||i===null||sn(i,i.return)),a=f0(),s=Ko,r=(n&335544064)===n,o=e.memoizedProps,Ko=r&&Aa(o.default,o.update)!=="none",Sn(t,e,n),yn(e),r&&i!==null&&ie&&(e.flags|=4),Ko=s,ie=a;break;case 21:break;case 7:a&512&&(oe||i===null||sn(i,i.return)),i&&i.stateNode!==null&&(i.stateNode._fragmentFiber=e);default:Sn(t,e,n),yn(e)}}function yn(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(sy(i)){n=i;break}i=i.return}i=null;for(var a=e.return;a!==null;){if(qm(a)){var s=a.stateNode;i===null?i=[s]:i.push(s)}if(Ym(a))break;a=a.return}var r=i;if(n==null)throw Error(K(160));switch(n.tag){case 27:var o=n.stateNode,l=rh(e);Gu(e,l,o,r);break;case 5:var c=n.stateNode;n.flags&32&&(no(c,""),n.flags&=-33);var h=rh(e);Gu(e,h,c,r);break;case 3:case 4:var d=n.stateNode.containerInfo,u=rh(e);Bd(e,u,d,r);break;default:throw Error(K(161))}}catch(p){ue(e,e.return,p)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function vy(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;vy(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,fo=!0,t.reset(),fo=!1),e=e.sibling}}function lr(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)xy(t,e),t=t.sibling;else uy(t)}function xy(e,t){var n=e.alternate;if(n===null)Hd(e,!1);else switch(e.tag){case 3:if(kd=Li=!1,s_(),lr(t,e),!Li&&!Xu){if(e=Bi,e!==null)for(var i=0;i<e.length;i+=3){n=e[i];var a=e[i+1];Yy(n,e[i+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+a+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),kd=!0}Bi=null;break;case 5:lr(t,e);break;case 4:i=Li,Li=!1,lr(t,e),Li&&(Xu=!0),Li=i;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?Hd(e,!1):lr(t,e));break;case 30:i=Li,a=s_(),Li=!1,lr(t,e),Li&&(e.flags|=4);var s=e.memoizedProps,r=e.stateNode;t=xa(s,r),r=xa(n.memoizedProps,r);var o=Aa(s.default,s.update);o==="none"?t=!1:(s=n.memoizedState,n.memoizedState=null,n=e.child,Ln=0,t=Wm(e,n,t,r,o,s,!0),Ln!==(s===null?0:s.length)&&(e.flags|=32)),e.flags&4&&t?(so(e,e.memoizedProps.onUpdate),Bi=a):a!==null&&(a.push.apply(a,Bi),Bi=a),Li=e.flags&32?!0:i;break;default:lr(t,e)}}function Oi(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)fy(e,t.alternate,t),t=t.sibling}function Ha(e,t){for(e=e.child;e!==null;){var n=e,i=t;switch(n.tag){case 0:case 11:case 14:case 15:ps(4,n,n.return),Ha(n,i);break;case 1:sn(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&ay(n,n.return,a),Ha(n,i);break;case 27:i&2&&tM(n.stateNode,n.type,n.memoizedProps);case 5:sn(n,n.return),n.tag!==5&&n.tag!==27||cl(n),Ha(n,i);break;case 6:cl(n);break;case 26:sn(n,n.return),a=n.stateNode,n.memoizedState!==null||a===null||oe||a.parentNode.removeChild(a),Ha(n,i);break;case 22:n.memoizedState===null&&Ha(n,i);break;case 30:sn(n,n.return),Ha(n,i);break;case 7:sn(n,n.return);default:Ha(n,i)}e=e.sibling}}function Ei(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var i=t.alternate,a=e,s=t,r=s.flags,o=(n&1)!==0;switch(s.tag){case 0:case 11:case 15:Ei(a,s,n),Vl(4,s);break;case 1:if(Ei(a,s,n),i=s,a=i.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(h){ue(i,i.return,h)}if(i=s,a=i.updateQueue,a!==null){var l=i.stateNode;try{var c=a.shared.hiddenCallbacks;if(c!==null)for(a.shared.hiddenCallbacks=null,a=0;a<c.length;a++)hS(c[a],l)}catch(h){ue(i,i.return,h)}}o&&r&64&&iy(s),zi(s,s.return);break;case 27:n&2&&ry(s);case 5:s.tag!==5&&s.tag!==27||i_(s),Ei(a,s,n),o&&i===null&&r&4&&Fd(s),zi(s,s.return);break;case 6:i_(s);break;case 26:l=s.stateNode,s.memoizedState!==null||l===null||tn||cp(Rl(l.ownerDocument),s.type,l),Ei(a,s,n),o&&i===null&&r&4&&Fd(s),zi(s,s.return);break;case 12:Ei(a,s,n);break;case 31:Ei(a,s,n),o&&r&4&&my(a,s);break;case 13:Ei(a,s,n),o&&r&4&&gy(a,s);break;case 22:s.memoizedState===null&&Ei(a,s,n),zi(s,s.return);break;case 30:Ei(a,s,n),zi(s,s.return);break;case 7:zi(s,s.return);default:Ei(a,s,n)}t=t.sibling}}function Zm(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Hl(n))}function Km(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Hl(e))}function si(e,t,n,i){var a=(n&335544064)===n;if(t.subtreeFlags&(a?10262:10256))for(t=t.child;t!==null;)Sy(e,t,n,i),t=t.sibling;else a&&cy(t)}function Sy(e,t,n,i){var a=(n&335544064)===n;a&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&ou(t);var s=t.flags;switch(t.tag){case 0:case 11:case 15:si(e,t,n,i),s&2048&&Vl(9,t);break;case 1:si(e,t,n,i);break;case 3:si(e,t,n,i),a&&kd&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),s&2048&&(s=null,t.alternate!==null&&(s=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==s&&(t.refCount++,s!=null&&Hl(s)));break;case 12:if(s&2048){si(e,t,n,i),s=t.stateNode;try{var r=t.memoizedProps,o=r.id,l=r.onPostCommit;typeof l=="function"&&l(o,t.alternate===null?"mount":"update",s.passiveEffectDuration,-0)}catch(c){ue(t,t.return,c)}}else si(e,t,n,i);break;case 31:si(e,t,n,i);break;case 13:si(e,t,n,i);break;case 23:break;case 22:r=t.stateNode,o=t.alternate,t.memoizedState!==null?(a&&o!==null&&o.memoizedState===null&&ou(o),r._visibility&2?si(e,t,n,i):ul(e,t)):(a&&o!==null&&o.memoizedState!==null&&ou(t),r._visibility&2?si(e,t,n,i):(r._visibility|=2,Tr(e,t,n,i,(t.subtreeFlags&10256)!==0||!1))),s&2048&&Zm(o,t);break;case 24:si(e,t,n,i),s&2048&&Km(t.alternate,t);break;case 30:a&&(s=t.alternate,s!==null&&(Qi(s.child,!0),Qi(t.child,!0))),si(e,t,n,i);break;default:si(e,t,n,i)}}function Tr(e,t,n,i,a){for(a=a&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var s=e,r=t,o=n,l=i,c=r.flags;switch(r.tag){case 0:case 11:case 15:Tr(s,r,o,l,a),Vl(8,r);break;case 23:break;case 22:var h=r.stateNode;r.memoizedState!==null?h._visibility&2?Tr(s,r,o,l,a):ul(s,r):(h._visibility|=2,Tr(s,r,o,l,a)),a&&c&2048&&Zm(r.alternate,r);break;case 24:Tr(s,r,o,l,a),a&&c&2048&&Km(r.alternate,r);break;default:Tr(s,r,o,l,a)}t=t.sibling}}function ul(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,a=i.flags;switch(i.tag){case 22:ul(n,i),a&2048&&Zm(i.alternate,i);break;case 24:ul(n,i),a&2048&&Km(i.alternate,i);break;default:ul(n,i)}t=t.sibling}}var Ds=8192;function Es(e,t,n){if(e.subtreeFlags&Ds)for(e=e.child;e!==null;)yy(e,t,n),e=e.sibling}function yy(e,t,n){switch(e.tag){case 26:Es(e,t,n),e.flags&Ds&&(e.memoizedState!==null?y1(n,bi,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&D_(n,e)));break;case 5:Es(e,t,n),e.flags&Ds&&(e=e.stateNode,(t&335544128)===t&&D_(n,e));break;case 3:case 4:var i=bi;bi=Rl(e.stateNode.containerInfo),Es(e,t,n),bi=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=Ds,Ds=16777216,Es(e,t,n),Ds=i):Es(e,t,n));break;case 30:if(e.flags&Ds&&(i=e.memoizedProps.name,i!=null&&i!=="auto")){var a=e.stateNode;a.paired=null,Zn===null&&(Zn=new Map),Zn.set(i,a)}Es(e,t,n);break;default:Es(e,t,n)}}function My(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Io(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];en=i,by(i,e)}My(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Ey(e),e=e.sibling}function Ey(e){switch(e.tag){case 0:case 11:case 15:Io(e),e.flags&2048&&ps(9,e,e.return);break;case 3:Io(e);break;case 12:Io(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,lu(e)):Io(e);break;default:Io(e)}}function lu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];en=i,by(i,e)}My(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:ps(8,t,t.return),lu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,lu(t));break;default:lu(t)}e=e.sibling}}function by(e,t){for(;en!==null;){var n=en;switch(n.tag){case 0:case 11:case 15:ps(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:Hl(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,en=i;else t:for(n=e;en!==null;){i=en;var a=i.sibling,s=i.return;if(dy(i),i===n){en=null;break t}if(a!==null){a.return=s,en=a;break t}en=s}}}var gT={getCacheForType:function(e){var t=on(Xe),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return on(Xe).controller.signal}},_T=typeof WeakMap=="function"?WeakMap:Map,ae=0,ve=null,Zt=null,$t=0,le=0,Yn=null,Qa=!1,To=!1,Qm=!1,Ea=0,Oe=0,ms=0,Vs=0,ku=0,Kn=0,ao=0,fl=null,Un=null,qd=!1,Af=0,Ty=0,ju=1/0,Yu=null,os=null,De=0,Ci=null,Ks=null,qi=0,Wd=0,Zd=null,Ay=null,Wr=null,Zr=null,Kr=null,hl=0,cu=null;function ti(){return ae&2&&$t!==0?$t&-$t:Dt.T!==null?$m():Dx()}function Ry(){if(Kn===0)if(!($t&536870912)||kt){var e=ec;ec<<=1,!(ec&3932160)&&(ec=262144),Kn=e}else Kn=536870912;return e=dn.current,e!==null&&(e.flags|=32),Kn}function so(e,t){if(t!=null){var n=e.stateNode,i=n.ref;i===null&&(i=n.ref=qy(xa(e.memoizedProps,n))),Zr===null&&(Zr=[]),Zr.push(t.bind(null,i))}}function In(e,t,n){(e===ve&&(le===2||le===9)||e.cancelPendingCommit!==null)&&(ro(e,0),Ja(e,$t,Kn,!1)),zl(e,n),(!(ae&2)||e!==ve)&&(e===ve&&(!(ae&2)&&(Vs|=n),Oe===4&&Ja(e,$t,Kn,!1)),ea(e))}function Cy(e,t,n){if(ae&6)throw Error(K(327));var i=!n&&(t&127)===0&&(t&e.expiredLanes)===0||Il(e,t),a=i?ST(e,t):lh(e,t,!0),s=i;do{if(a===0){To&&!i&&Ja(e,t,0,!1);break}else{if(n=e.current.alternate,s&&!vT(n)){a=lh(e,t,!1),s=!1;continue}if(a===2){if(s=t,e.errorRecoveryDisabledLanes&s)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){t=r;t:{var o=e;a=fl;var l=o.current.memoizedState.isDehydrated;if(l&&(ro(o,r).flags|=256),r=lh(o,r,!1),r!==2&&r!==6){if(Qm&&!l){o.errorRecoveryDisabledLanes|=s,Vs|=s,a=4;break t}s=Un,Un=a,s!==null&&(Un===null?Un=s:Un.push.apply(Un,s))}a=r}if(s=!1,a!==2)continue}}if(a===1){ro(e,0),Ja(e,t,0,!0);break}t:{switch(i=e,s=a,s){case 0:case 1:throw Error(K(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Ja(i,t,Kn,!Qa);break t;case 2:Un=null;break;case 3:case 5:break;default:throw Error(K(329))}if((t&62914560)===t&&(a=Af+300-Qn(),10<a)){if(Ja(i,t,Kn,!Qa),hf(i,0,!0)!==0)break t;qi=t,i.timeoutHandle=eg(o_.bind(null,i,n,Un,Yu,qd,t,Kn,Vs,ao,Qa,s,"Throttled",-0,0),a);break t}o_(i,n,Un,Yu,qd,t,Kn,Vs,ao,Qa,s,null,-0,0)}}break}while(!0);ea(e)}function o_(e,t,n,i,a,s,r,o,l,c,h,d,u,p){e.timeoutHandle=-1;var _=t.subtreeFlags,M=(s&335544064)===s;if(d=null,(M||_&8192||(_&16785408)===16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Gi},Zn=null,yy(t,s,d),M&&(_=d,M=e.containerInfo,M=(M.nodeType===9?M:M.ownerDocument).__reactViewTransition,M!=null&&(_.count++,_.waitingForViewTransition=!0,_=Cl.bind(_),M.finished.then(_,_))),_=(s&62914560)===s?Af-Qn():(s&4194048)===s?Ty-Qn():0,_=M1(d,_),_!==null)){qi=s,e.cancelPendingCommit=_(c_.bind(null,e,t,s,n,i,a,r,o,l,c,h,d,null,u,p)),Ja(e,s,r,!c);return}c_(e,t,s,n,i,a,r,o,l,c,h,d)}function vT(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var a=n[i],s=a.getSnapshot;a=a.value;try{if(!ei(s(),a))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Ja(e,t,n,i){t=Tx(e,t),t&=~ku,t&=~Vs,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var a=t;0<a;){var s=31-$n(a),r=1<<s;i[s]=-1,a&=~r}n!==0&&Rx(e,n,t)}function Rf(){return ae&6?!0:(Xl(0),!1)}function Jm(){if(Zt!==null){if(le===0)var e=Zt.return;else e=Zt,da=ar=null,Pm(e),jr=null,yl=0,e=Zt;for(;e!==null;)ny(e.alternate,e),e=e.return;Zt=null}}function ro(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,VT(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),qi=0,Jm(),ve=e,Zt=n=ma(e.current,null),$t=t,le=0,Yn=null,Qa=!1,To=Il(e,t),Qm=!1,ao=Kn=ku=Vs=ms=Oe=0,Un=fl=null,qd=!1,Ea=Tx(e,t),_f(),n}function wy(e,t){Ft=null,Dt.H=Fu,t===Eo||t===Sf?(t=O0(),le=3):t===Rm?(t=O0(),le=4):le=t===Xm?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Yn=t,Zt===null&&(Oe=1,Bu(e,pi(t,e.current)))}function Dy(){var e=dn.current;return e===null?!0:($t&4194048)===$t?vn===null:($t&62914560)===$t||$t&536870912?e===vn:!1}function Ny(){var e=Dt.H;return Dt.H=Fu,e===null?Fu:e}function Uy(){var e=Dt.A;return Dt.A=gT,e}function qu(){Oe=4,Qa||($t&4194048)!==$t&&dn.current!==null||(To=!0),!(ms&134217727)&&!(Vs&134217727)||ve===null||Ja(ve,$t,Kn,!1)}function lh(e,t,n){var i=ae;ae|=2;var a=Ny(),s=Uy();(ve!==e||$t!==t)&&(Yu=null,ro(e,t)),t=!1;var r=Oe;t:do try{if(le!==0&&Zt!==null){var o=Zt,l=Yn;switch(le){case 8:Jm(),r=6;break t;case 3:case 2:case 9:case 6:dn.current===null&&(t=!0);var c=le;if(le=0,Yn=null,Br(e,o,l,c),n&&To){r=0;break t}break;default:c=le,le=0,Yn=null,Br(e,o,l,c)}}xT(),r=Oe;break}catch(h){wy(e,h)}while(!0);return t&&e.shellSuspendCounter++,da=ar=null,ae=i,Dt.H=a,Dt.A=s,Zt===null&&(ve=null,$t=0,_f()),r}function xT(){for(;Zt!==null;)Ly(Zt)}function ST(e,t){var n=ae;ae|=2;var i=Ny(),a=Uy();ve!==e||$t!==t?(Yu=null,ju=Qn()+500,ro(e,t)):To=Il(e,t);t:do try{if(le!==0&&Zt!==null){t=Zt;var s=Yn;e:switch(le){case 1:le=0,Yn=null,Br(e,t,s,1);break;case 2:case 9:if(L0(s)){le=0,Yn=null,l_(t);break}t=function(){le!==2&&le!==9||ve!==e||(le=7),ea(e)},s.then(t,t);break t;case 3:le=7;break t;case 4:le=5;break t;case 7:L0(s)?(le=0,Yn=null,l_(t)):(le=0,Yn=null,Br(e,t,s,7));break;case 5:var r=null;switch(Zt.tag){case 26:r=Zt.memoizedState;case 5:case 27:var o=Zt;if(r?iM(r):o.stateNode.complete){le=0,Yn=null;var l=o.sibling;if(l!==null)Zt=l;else{var c=o.return;c!==null?(Zt=c,Cf(c)):Zt=null}break e}}le=0,Yn=null,Br(e,t,s,5);break;case 6:le=0,Yn=null,Br(e,t,s,6);break;case 8:Jm(),Oe=6;break t;default:throw Error(K(462))}}yT();break}catch(h){wy(e,h)}while(!0);return da=ar=null,Dt.H=i,Dt.A=a,ae=n,Zt!==null?0:(ve=null,$t=0,_f(),Oe)}function yT(){for(;Zt!==null&&!FE();)Ly(Zt)}function Ly(e){var t=ey(e.alternate,e,Ea);e.memoizedProps=e.pendingProps,t===null?Cf(e):Zt=t}function l_(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=K0(n,t,t.pendingProps,t.type,void 0,$t);break;case 11:t=K0(n,t,t.pendingProps,t.type.render,t.ref,$t);break;case 5:Pm(t);var i=t;i===an&&(kt?(Nu(i),i.tag===5&&i.stateNode!=null&&(Ee=i.stateNode)):(Nu(i),kt=!0));default:ny(n,t),t=Zt=iS(t,Ea),t=ey(n,t,Ea)}e.memoizedProps=e.pendingProps,t===null?Cf(e):Zt=t}function Br(e,t,n,i){da=ar=null,Pm(t),jr=null,yl=0;var a=t.return;try{if(lT(e,a,t,n,$t)){Oe=1,Bu(e,pi(n,e.current)),Zt=null;return}}catch(s){if(a!==null)throw Zt=a,s;Oe=1,Bu(e,pi(n,e.current)),Zt=null;return}t.flags&32768?(kt||i===1?e=!0:To||$t&536870912?e=!1:(Qa=e=!0,(i===2||i===9||i===3||i===6)&&(i=dn.current,i!==null&&i.tag===13&&(i.flags|=16384))),Oy(t,e)):Cf(t)}function Cf(e){var t=e;do{if(t.flags&32768){Oy(t,Qa);return}e=t.return;var n=hT(t.alternate,t,Ea);if(n!==null){Zt=n;return}if(t=t.sibling,t!==null){Zt=t;return}Zt=t=e}while(t!==null);Oe===0&&(Oe=5)}function Oy(e,t){do{var n=dT(e.alternate,e);if(n!==null){n.flags&=32767,Zt=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){Zt=e;return}Zt=e=n}while(e!==null);Oe=6,Zt=null}function c_(e,t,n,i,a,s,r,o,l,c,h,d){e.cancelPendingCommit=null;do wf();while(De!==0);if(ae&6)throw Error(K(327));if(t!==null){if(t===e.current)throw Error(K(177));e===ve&&(Zt=ve=null,$t=0),Ks=t,Ci=e,qi=n,Zd=a,Ay=i,MT(e,t,n,r,o,l,d)}}function MT(e,t,n,i,a,s,r){var o=t.lanes|t.childLanes;if(Wd=o,o|=ym,WE(e,n,o,i,a,s),Zr=null,(n&335544064)===n?(Kr=Kb(e),i=10262):(Kr=null,i=10256),t.subtreeFlags&i||t.flags&i?(e.callbackNode=null,e.callbackPriority=0,CT(Au,function(){return $d(),null})):(e.callbackNode=null,e.callbackPriority=0),Vu=!1,i=(t.flags&13878)!==0,t.subtreeFlags&13878||i){i=Dt.T,Dt.T=null,a=se.p,se.p=2,s=ae,ae|=4;try{pT(e,t,n)}finally{ae=s,se.p=a,Dt.T=i}}De=1,Vu?Wr=WT(r,e.containerInfo,Kr,Kd,Qd,bT,Jd,$d,ET):(Kd(),Qd(),Jd())}function ET(e){if(De!==0){var t=Ci.onRecoverableError;t(e,{componentStack:null})}}function bT(){De===3&&(De=0,xy(Ks,Ci),De=4)}function Kd(){if(De===1){De=0;var e=Ci,t=Ks,n=qi,i=(t.flags&13878)!==0;if(t.subtreeFlags&13878||i){i=Dt.T,Dt.T=null;var a=se.p;se.p=2;var s=ae;ae|=4;try{Ko=Xu=!1,_y(t,e,n),n=ip;var r=Zx(e.containerInfo),o=n.focusedElem,l=n.selectionRange;if(r!==o&&o&&o.ownerDocument&&Wx(o.ownerDocument.documentElement,o)){if(l!==null&&Sm(o)){var c=l.start,h=l.end;if(h===void 0&&(h=c),"selectionStart"in o)o.selectionStart=c,o.selectionEnd=Math.min(h,o.value.length);else{var d=o.ownerDocument||document,u=d&&d.defaultView||window;if(u.getSelection){var p=u.getSelection(),_=o.textContent.length,M=Math.min(l.start,_),g=l.end===void 0?M:Math.min(l.end,_);!p.extend&&M>g&&(r=g,g=M,M=r);var f=T0(o,M),m=T0(o,g);if(f&&m&&(p.rangeCount!==1||p.anchorNode!==f.node||p.anchorOffset!==f.offset||p.focusNode!==m.node||p.focusOffset!==m.offset)){var v=d.createRange();v.setStart(f.node,f.offset),p.removeAllRanges(),M>g?(p.addRange(v),p.extend(m.node,m.offset)):(v.setEnd(m.node,m.offset),p.addRange(v))}}}}for(d=[],p=o;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<d.length;o++){var y=d[o];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}fo=!!np,ip=np=null}finally{ae=s,se.p=a,Dt.T=i}}e.current=t,De=2}}function Qd(){if(De===2){De=0;var e=Ci,t=Ks,n=(t.flags&8772)!==0;if(t.subtreeFlags&8772||n){n=Dt.T,Dt.T=null;var i=se.p;se.p=2;var a=ae;ae|=4;try{fy(e,t.alternate,t)}finally{ae=a,se.p=i,Dt.T=n}}De=3}}function Jd(){if(De===4||De===3){De=0;var e=Wr;Wr=null,BE();var t=Ci,n=Ks,i=qi,a=Ay,s=(i&335544064)===i?10262:10256;if(n.subtreeFlags&s||n.flags&s?De=5:(De=0,Ks=Ci=null,Py(t,t.pendingLanes)),s=t.pendingLanes,s===0&&(os=null),pm(i),n=n.stateNode,Jn&&typeof Jn.onCommitFiberRoot=="function")try{Jn.onCommitFiberRoot(Pl,n,void 0,(n.current.flags&128)===128)}catch{}if(a!==null){n=Dt.T,s=se.p,se.p=2,Dt.T=null;try{for(var r=t.onRecoverableError,o=0;o<a.length;o++){var l=a[o];r(l.value,{componentStack:l.stack})}}finally{Dt.T=n,se.p=s}}if(a=Zr,r=Kr,Kr=null,a!==null&&(Zr=null,r===null&&(r=[]),e!==null))for(l=0;l<a.length;l++)n=(0,a[l])(r),n!==void 0&&e.finished.finally(n);qi&3&&wf(),ea(t),s=t.pendingLanes,i&261930&&s&42?t===cu?hl++:(hl=0,cu=t):(hl=0,cu=null),Xl(0)}}function Py(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Hl(t)))}function wf(){return Wr!==null&&(Wr.skipTransition(),Wr=null),Kd(),Qd(),Jd(),$d()}function $d(){if(De!==5)return!1;var e=Ci,t=Wd;Wd=0;var n=pm(qi),i=Dt.T,a=se.p;try{se.p=32>n?32:n,Dt.T=null,n=Zd,Zd=null;var s=Ci,r=qi;if(De=0,Ks=Ci=null,qi=0,ae&6)throw Error(K(331));var o=ae;if(ae|=4,Ey(s.current),Sy(s,s.current,r,n),ae=o,Xl(0,!1),Jn&&typeof Jn.onPostCommitFiberRoot=="function")try{Jn.onPostCommitFiberRoot(Pl,s)}catch{}return!0}finally{se.p=a,Dt.T=i,Py(e,t)}}function u_(e,t,n){t=pi(n,t),t=Ud(e.stateNode,t,2),e=as(e,t,2),e!==null&&(zl(e,2),ea(e))}function ue(e,t,n){if(e.tag===3)u_(e,e,n);else for(;t!==null;){if(t.tag===3){u_(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(os===null||!os.has(i))){e=pi(n,e),n=KS(2),i=as(t,n,2),i!==null&&(QS(n,i,t,e),zl(i,2),ea(i));break}}t=t.return}}function ch(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new _T;var a=new Set;i.set(t,a)}else a=i.get(t),a===void 0&&(a=new Set,i.set(t,a));a.has(n)||(Qm=!0,a.add(n),e=TT.bind(null,e,t,n),t.then(e,e))}function TT(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,ve===e&&($t&n)===n&&(Oe===4||Oe===3&&($t&62914560)===$t&&300>Qn()-Af?ae&2?ku|=n:ro(e,0):ku|=n,ao===$t&&(ao=0)),ea(e)}function Iy(e,t){t===0&&(t=Ax()),e=ir(e,t),e!==null&&(zl(e,t),ea(e))}function AT(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Iy(e,n)}function RT(e,t){var n=0;switch(e.tag){case 31:case 13:var i=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(K(314))}i!==null&&i.delete(t),Iy(e,n)}function CT(e,t){return hm(e,t)}var oo=null,Ar=null,tp=!1,Wu=!1,uh=!1,$a=0;function ea(e){e!==Ar&&e.next===null&&(Ar===null?oo=Ar=e:Ar=Ar.next=e),Wu=!0,tp||(tp=!0,DT())}function Xl(e,t){if(!uh&&Wu){uh=!0;do for(var n=!1,i=oo;i!==null;){if(e!==0){var a=i.pendingLanes;if(a===0)var s=0;else{var r=i.suspendedLanes,o=i.pingedLanes;s=(1<<31-$n(42|e)+1)-1,s&=a&~(r&~o),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(n=!0,f_(i,s))}else s=$t,s=hf(i,i===ve?s:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),!(s&3)||Il(i,s)||(n=!0,f_(i,s));i=i.next}while(n);uh=!1}}function wT(){zy()}function zy(){Wu=tp=!1;var e=0;$a!==0&&GT()&&(e=$a);for(var t=Qn(),n=null,i=oo;i!==null;){var a=i.next,s=Fy(i,t);s===0?(i.next=null,n===null?oo=a:n.next=a,a===null&&(Ar=n)):(n=i,(e!==0||s&3)&&(Wu=!0)),i=a}De!==0&&De!==5||Xl(e),$a!==0&&($a=0)}function Fy(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,a=e.expirationTimes,s=e.pendingLanes&-62914561;0<s;){var r=31-$n(s),o=1<<r,l=a[r];l===-1?(!(o&n)||o&i)&&(a[r]=qE(o,t)):l<=t&&(e.expiredLanes|=o),s&=~o}if(t=ve,n=$t,n=hf(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(le===2||le===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&Gf(i),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||Il(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&Gf(i),pm(n)){case 2:case 8:n=Ex;break;case 32:n=Au;break;case 268435456:n=bx;break;default:n=Au}return i=By.bind(null,e),n=hm(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&Gf(i),e.callbackPriority=2,e.callbackNode=null,2}function By(e,t){if(De!==0&&De!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(wf()&&e.callbackNode!==n)return null;var i=$t;return i=hf(e,e===ve?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(Cy(e,i,t),Fy(e,Qn()),e.callbackNode!=null&&e.callbackNode===n?By.bind(null,e):null)}function f_(e,t){if(wf())return null;Cy(e,t,!0)}function DT(){XT(function(){ae&6?hm(Mx,wT):zy()})}function $m(){if($a===0){var e=Ys;e===0&&(e=tc,tc<<=1,!(tc&261888)&&(tc=256)),$a=e}return $a}function h_(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Qc(e)}function NT(e,t,n,i,a){if(t==="submit"&&n&&n.stateNode===a){var s=h_((a[Gn]||null).action),r=i.submitter;r&&(t=(t=r[Gn]||null)?h_(t.formAction):r.getAttribute("formAction"),t!==null&&(s=t,r=null));var o=new pf("action","action",null,i,a);e.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if($a!==0){var l=new FormData(a,r);Dd(n,{pending:!0,data:l,method:a.method,action:s},null,l)}}else typeof s=="function"&&(o.preventDefault(),l=new FormData(a,r),Dd(n,{pending:!0,data:l,method:a.method,action:s},s,l))},currentTarget:a}]})}}for(var fh=0;fh<xd.length;fh++){var hh=xd[fh],UT=hh.toLowerCase(),LT=hh[0].toUpperCase()+hh.slice(1);wi(UT,"on"+LT)}wi(Qx,"onAnimationEnd");wi(Jx,"onAnimationIteration");wi($x,"onAnimationStart");wi("dblclick","onDoubleClick");wi("focusin","onFocus");wi("focusout","onBlur");wi(Vb,"onTransitionRun");wi(Xb,"onTransitionStart");wi(kb,"onTransitionCancel");wi(tS,"onTransitionEnd");eo("onMouseEnter",["mouseout","mouseover"]);eo("onMouseLeave",["mouseout","mouseover"]);eo("onPointerEnter",["pointerout","pointerover"]);eo("onPointerLeave",["pointerout","pointerover"]);er("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));er("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));er("onBeforeInput",["compositionend","keypress","textInput","paste"]);er("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));er("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));er("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var bl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),OT=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(bl));function Hy(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],a=i.event;i=i.listeners;t:{var s=void 0;if(t)for(var r=i.length-1;0<=r;r--){var o=i[r],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==s&&a.isPropagationStopped())break t;s=o,a.currentTarget=c;try{s(a)}catch(h){Cu(h)}a.currentTarget=null,s=l}else for(r=0;r<i.length;r++){if(o=i[r],l=o.instance,c=o.currentTarget,o=o.listener,l!==s&&a.isPropagationStopped())break t;s=o,a.currentTarget=c;try{s(a)}catch(h){Cu(h)}a.currentTarget=null,s=l}}}}function Wt(e,t){var n=t[o0];n===void 0&&(n=t[o0]=new Set);var i=e+"__bubble";n.has(i)||(Gy(t,e,2,!1),n.add(i))}function dh(e,t,n){var i=0;t&&(i|=4),Gy(n,e,i,t)}var dc="_reactListening"+Math.random().toString(36).slice(2);function tg(e){if(!e[dc]){e[dc]=!0,Ux.forEach(function(n){n!=="selectionchange"&&(OT.has(n)||dh(n,!1,e),dh(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[dc]||(t[dc]=!0,dh("selectionchange",!1,t))}}function Gy(e,t,n,i){switch(uM(t)){case 2:var a=A1;break;case 8:a=R1;break;default:a=og}n=a.bind(null,t,n,e),a=void 0,!md||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),i?a!==void 0?e.addEventListener(t,n,{capture:!0,passive:a}):e.addEventListener(t,n,!0):a!==void 0?e.addEventListener(t,n,{passive:a}):e.addEventListener(t,n,!1)}function ph(e,t,n,i,a){var s=i;if(!(t&1)&&!(t&2)&&i!==null)t:for(;;){if(i===null)return;var r=i.tag;if(r===3||r===4){var o=i.stateNode.containerInfo;if(o===a)break;if(r===4)for(r=i.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===a)return;r=r.return}for(;o!==null;){if(r=Ls(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){i=s=r;continue t}o=o.parentNode}}i=i.return}Hx(function(){var c=s,h=gm(n),d=[];t:{var u=eS.get(e);if(u!==void 0){var p=pf,_=e;switch(e){case"keypress":if($c(n)===0)break t;case"keydown":case"keyup":p=vb;break;case"focusin":_="focus",p=qf;break;case"focusout":_="blur",p=qf;break;case"beforeblur":case"afterblur":p=qf;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=m0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=rb;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=Eb;break;case Qx:case Jx:case $x:p=cb;break;case tS:p=Tb;break;case"scroll":case"scrollend":p=ab;break;case"wheel":p=Rb;break;case"copy":case"cut":case"paste":p=fb;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=_0;break;case"submit":p=yb;break;case"toggle":case"beforetoggle":p=wb}var M=(t&4)!==0,g=!M&&(e==="scroll"||e==="scrollend"),f=M?u!==null?u+"Capture":null:u;M=[];for(var m=c,v;m!==null;){var y=m;if(v=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||v===null||f===null||(y=gl(m,f),y!=null&&M.push(Tl(m,y,v))),g)break;m=m.return}0<M.length&&(u=new p(u,_,null,n,h),d.push({event:u,listeners:M}))}}if(!(t&7)){t:{if(p=e==="mouseover"||e==="pointerover",u=e==="mouseout"||e==="pointerout",p&&n!==pd&&(_=n.relatedTarget||n.fromElement)&&(Ls(_)||_[yo]))break t;(u||p)&&(_=h.window===h?h:(p=h.ownerDocument)?p.defaultView||p.parentWindow:window,u?(p=n.relatedTarget||n.toElement,u=c,p=p?Ls(p):null,p!==null&&(g=Ol(p),M=p.tag,p!==g||M!==5&&M!==27&&M!==6)&&(p=null)):(u=null,p=c),u!==p&&(M=m0,y="onMouseLeave",f="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(M=_0,y="onPointerLeave",f="onPointerEnter",m="pointer"),g=u==null?_:Wo(u),v=p==null?_:Wo(p),_=new M(y,m+"leave",u,n,h),_.target=g,_.relatedTarget=v,y=null,Ls(h)===c&&(M=new M(f,m+"enter",p,n,h),M.target=v,M.relatedTarget=g,y=M),g=y,M=u&&p?nd(u,p,PT):null,u!==null&&d_(d,_,u,M,!1),p!==null&&g!==null&&d_(d,g,p,M,!0)))}t:{if(u=c?Wo(c):window,p=u.nodeName&&u.nodeName.toLowerCase(),p==="select"||p==="input"&&u.type==="file")var A=y0;else if(S0(u))if(Yx)A=Bb;else{A=zb;var T=Ib}else p=u.nodeName,!p||p.toLowerCase()!=="input"||u.type!=="checkbox"&&u.type!=="radio"?c&&mm(c.elementType)&&(A=y0):A=Fb;if(A&&(A=A(e,c))){jx(d,A,n,h);break t}T&&T(e,u,c)}switch(T=c?Wo(c):window,e){case"focusin":(S0(T)||T.contentEditable==="true")&&(Lr=T,_d=c,nl=null);break;case"focusout":nl=_d=Lr=null;break;case"mousedown":vd=!0;break;case"contextmenu":case"mouseup":case"dragend":vd=!1,A0(d,n,h);break;case"selectionchange":if(Gb)break;case"keydown":case"keyup":A0(d,n,h)}var C;if(xm)t:{switch(e){case"compositionstart":var S="onCompositionStart";break t;case"compositionend":S="onCompositionEnd";break t;case"compositionupdate":S="onCompositionUpdate";break t}S=void 0}else Ur?Xx(e,n)&&(S="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(S="onCompositionStart");S&&(Vx&&n.locale!=="ko"&&(Ur||S!=="onCompositionStart"?S==="onCompositionEnd"&&Ur&&(C=Gx()):(Za=h,_m="value"in Za?Za.value:Za.textContent,Ur=!0)),T=Zu(c,S),0<T.length&&(S=new g0(S,e,null,n,h),d.push({event:S,listeners:T}),C?S.data=C:(C=kx(n),C!==null&&(S.data=C)))),(C=Nb?Ub(e,n):Lb(e,n))&&(S=Zu(c,"onBeforeInput"),0<S.length&&(T=new g0("onBeforeInput","beforeinput",null,n,h),d.push({event:T,listeners:S}),T.data=C)),NT(d,e,c,n,h)}Hy(d,t)})}function Tl(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Zu(e,t){for(var n=t+"Capture",i=[];e!==null;){var a=e,s=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||s===null||(a=gl(e,n),a!=null&&i.unshift(Tl(e,a,s)),a=gl(e,t),a!=null&&i.push(Tl(e,a,s))),e.tag===3)return i;e=e.return}return[]}function PT(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function d_(e,t,n,i,a){for(var s=t._reactName,r=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||c===null||(l=c,a?(c=gl(n,s),c!=null&&r.unshift(Tl(n,c,l))):a||(c=gl(n,s),c!=null&&r.push(Tl(n,c,l)))),n=n.return}r.length!==0&&e.push({event:t,listeners:r})}var IT=/\r\n?/g,zT=/\u0000|\uFFFD/g;function p_(e){return(typeof e=="string"?e:""+e).replace(IT,`
`).replace(zT,"")}function Vy(e,t){return t=p_(t),p_(e)===t}function ce(e,t,n,i,a,s){switch(n){case"children":if(typeof i=="string")t==="body"||t==="textarea"&&i===""||no(e,i);else if(typeof i=="number"||typeof i=="bigint")t!=="body"&&no(e,""+i);else return;break;case"className":ic(e,"class",i);break;case"tabIndex":ic(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":ic(e,n,i);break;case"style":Bx(e,i,s);return;case"data":if(t!=="object"){ic(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Qc(i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(n==="formAction"?(t!=="input"&&ce(e,t,"name",a.name,a,null),ce(e,t,"formEncType",a.formEncType,a,null),ce(e,t,"formMethod",a.formMethod,a,null),ce(e,t,"formTarget",a.formTarget,a,null)):(ce(e,t,"encType",a.encType,a,null),ce(e,t,"method",a.method,a,null),ce(e,t,"target",a.target,a,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Qc(i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=Gi);return;case"onScroll":i!=null&&Wt("scroll",e);return;case"onScrollEnd":i!=null&&Wt("scrollend",e);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(K(61));if(n=i.__html,n!=null){if(a.children!=null)throw Error(K(60));s?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=Qc(i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":Wt("beforetoggle",e),Wt("toggle",e),Kc(e,"popover",i);break;case"xlinkActuate":ia(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":ia(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":ia(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":ia(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":ia(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":ia(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":ia(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":ia(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":ia(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":Kc(e,"is",i);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=nb.get(n)||n,Kc(e,n,i);else return}ie=!0}function ep(e,t,n,i,a,s){switch(n){case"style":Bx(e,i,s);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(K(61));if(n=i.__html,n!=null){if(a.children!=null)throw Error(K(60));s?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof i=="string")no(e,i);else if(typeof i=="number"||typeof i=="bigint")no(e,""+i);else return;break;case"onScroll":i!=null&&Wt("scroll",e);return;case"onScrollEnd":i!=null&&Wt("scrollend",e);return;case"onClick":i!=null&&(e.onclick=Gi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Lx.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(a=n.endsWith("Capture"),s=n.slice(2,a?n.length-7:void 0),t=e[Gn]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(s,t,a),typeof i=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(s,i,a);break t}ie=!0,n in e?e[n]=i:i===!0?e.setAttribute(n,""):Kc(e,n,i)}return}ie=!0}function hn(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Wt("error",e),Wt("load",e);var i=!1,a=!1,s;for(s in n)if(n.hasOwnProperty(s)){var r=n[s];if(r!=null)switch(s){case"src":i=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(K(137,t));default:ce(e,t,s,r,n,null)}}a&&ce(e,t,"srcSet",n.srcSet,n,null),i&&ce(e,t,"src",n.src,n,null);return;case"input":Wt("invalid",e);var o=s=r=a=null,l=null,c=null;for(i in n)if(n.hasOwnProperty(i)){var h=n[i];if(h!=null)switch(i){case"name":a=h;break;case"type":r=h;break;case"checked":l=h;break;case"defaultChecked":c=h;break;case"value":s=h;break;case"defaultValue":o=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(K(137,t));break;default:ce(e,t,i,h,n,null)}}Ix(e,s,o,l,c,r,a,!1);return;case"select":Wt("invalid",e),i=r=s=null;for(a in n)if(n.hasOwnProperty(a)&&(o=n[a],o!=null))switch(a){case"value":s=o;break;case"defaultValue":r=o;break;case"multiple":i=o;default:ce(e,t,a,o,n,null)}t=s,n=r,e.multiple=!!i,t!=null?Vr(e,!!i,t,!1):n!=null&&Vr(e,!!i,n,!0);return;case"textarea":Wt("invalid",e),s=a=i=null;for(r in n)if(n.hasOwnProperty(r)&&(o=n[r],o!=null))switch(r){case"value":i=o;break;case"defaultValue":a=o;break;case"children":s=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(K(91));break;default:ce(e,t,r,o,n,null)}Fx(e,i,a,s);return;case"option":for(l in n)if(n.hasOwnProperty(l)&&(i=n[l],i!=null))switch(l){case"selected":e.selected=i&&typeof i!="function"&&typeof i!="symbol";break;default:ce(e,t,l,i,n,null)}return;case"dialog":Wt("beforetoggle",e),Wt("toggle",e),Wt("cancel",e),Wt("close",e);break;case"iframe":case"object":Wt("load",e);break;case"video":case"audio":for(i=0;i<bl.length;i++)Wt(bl[i],e);break;case"image":Wt("error",e),Wt("load",e);break;case"details":Wt("toggle",e);break;case"embed":case"source":case"link":Wt("error",e),Wt("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&(i=n[c],i!=null))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(K(137,t));default:ce(e,t,c,i,n,null)}return;default:if(mm(t)){for(h in n)n.hasOwnProperty(h)&&(i=n[h],i!==void 0&&ep(e,t,h,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&ce(e,t,o,i,n,null))}var FT={};function BT(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,s=null,r=null,o=null,l=null,c=null,h=null;for(p in n){var d=n[p];if(n.hasOwnProperty(p)&&d!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":l=d;default:i.hasOwnProperty(p)||ce(e,t,p,null,i,d)}}for(var u in i){var p=i[u];if(d=n[u],i.hasOwnProperty(u)&&(p!=null||d!=null))switch(u){case"type":p!==d&&(ie=!0),s=p;break;case"name":p!==d&&(ie=!0),a=p;break;case"checked":p!==d&&(ie=!0),c=p;break;case"defaultChecked":p!==d&&(ie=!0),h=p;break;case"value":p!==d&&(ie=!0),r=p;break;case"defaultValue":p!==d&&(ie=!0),o=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(K(137,t));break;default:p!==d&&ce(e,t,u,p,i,d)}}dd(e,r,o,l,c,h,s,a);return;case"select":p=r=o=u=null;for(s in n)if(l=n[s],n.hasOwnProperty(s)&&l!=null)switch(s){case"value":break;case"multiple":p=l;default:i.hasOwnProperty(s)||ce(e,t,s,null,i,l)}for(a in i)if(s=i[a],l=n[a],i.hasOwnProperty(a)&&(s!=null||l!=null))switch(a){case"value":s!==l&&(ie=!0),u=s;break;case"defaultValue":s!==l&&(ie=!0),o=s;break;case"multiple":s!==l&&(ie=!0),r=s;default:s!==l&&ce(e,t,a,s,i,l)}t=o,n=r,i=p,u!=null?Vr(e,!!n,u,!1):!!i!=!!n&&(t!=null?Vr(e,!!n,t,!0):Vr(e,!!n,n?[]:"",!1));return;case"textarea":p=u=null;for(o in n)if(a=n[o],n.hasOwnProperty(o)&&a!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:ce(e,t,o,null,i,a)}for(r in i)if(a=i[r],s=n[r],i.hasOwnProperty(r)&&(a!=null||s!=null))switch(r){case"value":a!==s&&(ie=!0),u=a;break;case"defaultValue":a!==s&&(ie=!0),p=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(K(91));break;default:a!==s&&ce(e,t,r,a,i,s)}zx(e,u,p);return;case"option":for(var _ in n)if(u=n[_],n.hasOwnProperty(_)&&u!=null&&!i.hasOwnProperty(_))switch(_){case"selected":e.selected=!1;break;default:ce(e,t,_,null,i,u)}for(l in i)if(u=i[l],p=n[l],i.hasOwnProperty(l)&&u!==p&&(u!=null||p!=null))switch(l){case"selected":u!==p&&(ie=!0),e.selected=u&&typeof u!="function"&&typeof u!="symbol";break;default:ce(e,t,l,u,i,p)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var M in n)u=n[M],n.hasOwnProperty(M)&&u!=null&&!i.hasOwnProperty(M)&&ce(e,t,M,null,i,u);for(c in i)if(u=i[c],p=n[c],i.hasOwnProperty(c)&&u!==p&&(u!=null||p!=null))switch(c){case"children":case"dangerouslySetInnerHTML":if(u!=null)throw Error(K(137,t));break;default:ce(e,t,c,u,i,p)}return;default:if(mm(t)){for(var g in n)u=n[g],n.hasOwnProperty(g)&&u!==void 0&&!i.hasOwnProperty(g)&&ep(e,t,g,void 0,i,u);for(h in i)u=i[h],p=n[h],!i.hasOwnProperty(h)||u===p||u===void 0&&p===void 0||ep(e,t,h,u,i,p);return}}for(var f in n)u=n[f],n.hasOwnProperty(f)&&u!=null&&!i.hasOwnProperty(f)&&ce(e,t,f,null,i,u);for(d in i)u=i[d],p=n[d],!i.hasOwnProperty(d)||u===p||u==null&&p==null||ce(e,t,d,u,i,p)}function m_(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function HT(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var a=n[i],s=a.transferSize,r=a.initiatorType,o=a.duration;if(s&&o&&m_(r)){for(r=0,o=a.responseEnd,i+=1;i<n.length;i++){var l=n[i],c=l.startTime;if(c>o)break;var h=l.transferSize,d=l.initiatorType;h&&m_(d)&&(l=l.responseEnd,r+=h*(l<o?1:(o-c)/(l-c)))}if(--i,t+=8*(s+r)/(a.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var np=null,ip=null;function Al(e){return e.nodeType===9?e:e.ownerDocument}function g_(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Xy(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function ky(e,t,n,i){return n=Al(n).createElement(e),n[rn]=i,n[Gn]=t,hn(n,e,t),nn(n),n}function ap(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mh=null;function GT(){var e=window.event;return e&&e.type==="popstate"?e===mh?!1:(mh=e,!0):(mh=null,!1)}var eg=typeof setTimeout=="function"?setTimeout:void 0,VT=typeof clearTimeout=="function"?clearTimeout:void 0,__=typeof Promise=="function"?Promise:void 0,v_=typeof requestAnimationFrame=="function"?requestAnimationFrame:eg,XT=typeof queueMicrotask=="function"?queueMicrotask:typeof __<"u"?function(e){return __.resolve(null).then(e).catch(kT)}:eg;function kT(e){setTimeout(function(){throw e})}function xs(e){return e==="head"}function x_(e,t){var n=t,i=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"||n==="/&"){if(i===0){e.removeChild(a),ho(t);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")_h(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,_h(n);for(var s=n.firstChild;s;){var r=s.nextSibling,o=s.nodeName;s[Fl]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&s.rel.toLowerCase()==="stylesheet"||n.removeChild(s),s=r}}else n==="body"&&_h(e.ownerDocument.body);n=a}while(n);ho(t)}function S_(e,t){var n=e;e=0;do{var i=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=i}while(n)}function jy(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var i=1;else for(var a=i=0;a<t.length;a++){var s=t[a];0<s.width&&0<s.height&&i++}i===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function Yy(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function jT(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function sp(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return jT(t,n,e)}function YT(e){return e.documentElement.clientHeight}function qT(e){this.addEventListener("load",e),this.addEventListener("error",e)}function WT(e,t,n,i,a,s,r,o,l){var c=t.nodeType===9?t:t.ownerDocument;try{var h=c.startViewTransition({update:function(){var u=c.defaultView,p=u.navigation&&u.navigation.transition,_=c.fonts.status;i();var M=[];if(_==="loaded"&&(YT(c),c.fonts.status==="loading"&&M.push(c.fonts.ready)),_=M.length,e!==null)for(var g=e.suspenseyImages,f=0,m=0;m<g.length;m++){var v=g[m];if(!v.complete){var y=v.getBoundingClientRect();if(0<y.bottom&&0<y.right&&y.top<u.innerHeight&&y.left<u.innerWidth){if(f+=aM(v),f>hu){M.length=_;break}v=new Promise(qT.bind(v)),M.push(v)}}}if(0<M.length)return u=Promise.race([Promise.all(M),new Promise(function(A){return setTimeout(A,500)})]).then(a,a),(p?Promise.allSettled([p.finished,u]):u).then(s,s);if(a(),p)return p.finished.then(s,s);s()},types:n});c.__reactViewTransition=h;var d=[];return h.ready.then(function(){for(var u=c.documentElement.getAnimations({subtree:!0}),p=0;p<u.length;p++){var _=u[p],M=_.effect,g=M.pseudoElement;if(g!=null&&g.startsWith("::view-transition")){d.push(_),_=M.getKeyframes();for(var f=g=void 0,m=!0,v=0;v<_.length;v++){var y=_[v],A=y.width;if(g===void 0)g=A;else if(g!==A){m=!1;break}if(A=y.height,f===void 0)f=A;else if(f!==A){m=!1;break}delete y.width,delete y.height,y.transform==="none"&&delete y.transform}m&&g!==void 0&&f!==void 0&&(M.setKeyframes(_),m=getComputedStyle(M.target,M.pseudoElement),m.width!==g||m.height!==f)&&(m=_[0],m.width=g,m.height=f,m=_[_.length-1],m.width=g,m.height=f,M.setKeyframes(_))}}r()},function(u){c.__reactViewTransition===h&&(c.__reactViewTransition=null);try{if(typeof u=="object"&&u!==null)switch(u.name){case"InvalidStateError":(u.message==="View transition was skipped because document visibility state is hidden."||u.message==="Skipping view transition because document visibility state has become hidden."||u.message==="Skipping view transition because viewport size changed."||u.message==="Transition was aborted because of invalid state")&&(u=null)}u!==null&&l(u)}finally{i(),a(),r()}}),h.finished.finally(function(){for(var u=0;u<d.length;u++)d[u].cancel();c.__reactViewTransition===h&&(c.__reactViewTransition=null),o()}),h}catch{return i(),a(),r(),null}}function Os(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Os.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:xe({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};Os.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),i=[],a=0;a<n.length;a++){var s=n[a].effect;s!==null&&s.target===e&&s.pseudoElement===t&&i.push(n[a])}return i};Os.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function qy(e){return{name:e,group:new Os("group",e),imagePair:new Os("image-pair",e),old:new Os("old",e),new:new Os("new",e)}}function ni(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}ni.prototype.addEventListener=function(e,t,n){var i=null,a=null;if(!(n!=null&&typeof n!="boolean"&&(i=n.signal||null,i!==null&&i.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var s=this._eventListeners;if(Wy(s,e,t,n)===-1){var r=this,o=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(o=function(l){r.removeEventListener(e,t,n),typeof t=="function"?t.call(this,l):t.handleEvent(l)}),i!==null&&(a=r.removeEventListener.bind(r,e,t,n),i.addEventListener("abort",a,{once:!0}),a=i.removeEventListener.bind(i,"abort",a)),i=lo(n),s.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:o,cleanup:a}),Hn(this._fragmentFiber.child,!1,ZT,e,o,i)}this._eventListeners=s}};function ZT(e,t,n,i){return Ze(e).addEventListener(t,n,i),!1}ni.prototype.removeEventListener=function(e,t,n){var i=this._eventListeners;if(i!==null&&(t=Wy(i,e,t,n),t!==-1)){var a=i[t];n=a.attachedListener;var s=a.cleanup;a=lo(a.optionsOrUseCapture),Hn(this._fragmentFiber.child,!1,KT,e,n,a),i.splice(t,1),s!==null&&s()}};function KT(e,t,n,i){return Ze(e).removeEventListener(t,n,i),!1}function lo(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function y_(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function Wy(e,t,n,i){if(e.length===0)return-1;i=y_(i);for(var a=0;a<e.length;a++){var s=e[a];if(s.type===t&&s.listener===n&&y_(s.optionsOrUseCapture)===i)return a}return-1}ni.prototype.dispatchEvent=function(e){var t=tr(this._fragmentFiber);if(t===null)return!0;t=Ze(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var i=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var a=0;a<n.length;a++){var s=n[a];i.addEventListener(s.type,s.attachedListener,lo(s.optionsOrUseCapture))}if(t.appendChild(i),e=i.dispatchEvent(e),n)for(a=0;a<n.length;a++)s=n[a],i.removeEventListener(s.type,s.attachedListener,lo(s.optionsOrUseCapture));return t.removeChild(i),e}return t.dispatchEvent(e)};ni.prototype.focus=function(e){Hn(this._fragmentFiber.child,!0,Zy,e,void 0,void 0)};function Zy(e,t){return e.tag===6?!1:(e=Ze(e),l1(e,t))}ni.prototype.focusLast=function(e){var t=[];Hn(this._fragmentFiber.child,!0,ng,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Zy(t[n],e);n--);};function ng(e,t){return t.push(e),!1}ni.prototype.blur=function(){var e=tr(this._fragmentFiber);e!==null&&(e=Ze(e),e=Al(e).activeElement,e!==null&&Hn(this._fragmentFiber.child,!1,QT,e,void 0,void 0))};function QT(e,t){return e.tag===6?!1:(e=Ze(e),e===t||e.contains(t)?(t.blur(),!0):!1)}ni.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),Hn(this._fragmentFiber.child,!1,JT,e,void 0,void 0)};function JT(e,t){return e.tag===6||(e=Ze(e),t.observe(e)),!1}ni.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),Hn(this._fragmentFiber.child,!1,$T,e,void 0,void 0);for(var n=t=0;n<Ai.length;n++){var i=Ai[n];i.fragmentInstance===this&&i.observer===e?e.unobserve(i.instance):Ai[t++]=i}Ai.length=t}};function $T(e,t){return e.tag===6||(e=Ze(e),t.unobserve(e)),!1}var Ai=[],gh=!1;function t1(e,t,n){Ai.push({fragmentInstance:e,observer:t,instance:n}),gh||(gh=!0,c1(function(){gh=!1;var i=Ai;Ai=[];for(var a=0;a<i.length;a++){var s=i[a];s.observer.unobserve(s.instance)}}))}ni.prototype.getClientRects=function(){var e=[];return Hn(this._fragmentFiber.child,!1,e1,e,void 0,void 0),e};function e1(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=Ze(e),t.push.apply(t,e.getClientRects());return!1}ni.prototype.getRootNode=function(e){var t=tr(this._fragmentFiber);return t===null?this:Ze(t).getRootNode(e)};ni.prototype.compareDocumentPosition=function(e){var t=tr(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];Hn(this._fragmentFiber.child,!1,ng,n,void 0,void 0);var i=Ze(t);if(n.length===0){if(n=i,e0(this._fragmentFiber)){t:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break t}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var a=i=n.compareDocumentPosition(e);return n===e?a=Node.DOCUMENT_POSITION_CONTAINS:i&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=vx(t)[1],n===null?a=Node.DOCUMENT_POSITION_PRECEDING:(e=Ze(n).compareDocumentPosition(e),a=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),a|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=Ze(n[0]),a=Ze(n[n.length-1]);var s=e0(this._fragmentFiber)?t.parentElement:i;if(s==null)return Node.DOCUMENT_POSITION_DISCONNECTED;i=s.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,s=s.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=t.compareDocumentPosition(e),o=a.compareDocumentPosition(e),l=r&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=i&&s&&r&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,t=i&&t===e||s&&a===e||l||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!i&&t===e||!s&&a===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||n1(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function n1(e,t,n,i,a){var s=Ls(a);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!s)t:{for(;s!==null;){if(s.tag===7&&(s===t||s.alternate===t)){n=!0;break t}s=s.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(s===null)return s=a.ownerDocument,a===s||a===s.documentElement||a===s.body;t:{for(s=t,t=tr(t);s!==null;){if(!(s.tag!==5&&s.tag!==3&&s.tag!==27||s!==t&&s.alternate!==t)){s=!0;break t}s=s.return}s=!1}return s}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!s)&&!(t=s===n)&&(t=nd(n,s,n0),t===null?t=!1:(Hn(t,!0,DE,s,n),s=Cr,Cr=null,t=s!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!s)&&!(t=s===i)&&(t=nd(i,s,n0),t===null?t=!1:(Hn(t,!0,NE,s,i),s=Cr,ed=Cr=null,t=s!==null)),t):!1}function M_(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}ni.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(K(566));var t=[];Hn(this._fragmentFiber.child,!1,ng,t,void 0,void 0);var n=e!==!1;if(t.length===0){var i=vx(this._fragmentFiber);if(i=n?i[1]||i[0]||tr(this._fragmentFiber):i[0]||i[1],i===null)return;if(i.tag===6){e=Ze(i),M_(e,n);return}if(i=Ze(i),i.nodeType!==9){if(i.nodeType===11){n="host"in i?i.host:null,n!==null&&n.scrollIntoView(e);return}i.scrollIntoView(e)}}for(i=n?t.length-1:0;i!==(n?-1:t.length);){var a=t[i];a.tag===6?(a=Ze(a),M_(a,n)):Ze(a).scrollIntoView(e),i+=n?-1:1}};function i1(e,t){return e=Ze(e),Ky(e,t),!1}function Ky(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function Qy(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var a=n[i];e.addEventListener(a.type,a.attachedListener,lo(a.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(s){for(var r=0,o=0;o<Ai.length;o++){var l=Ai[o];(l.fragmentInstance!==t||l.observer!==s||l.instance!==e)&&(Ai[r++]=l)}Ai.length=r,s.observe(e)}),Ky(e,t))}function a1(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var a=n[i];e.removeEventListener(a.type,a.attachedListener,lo(a.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(s){typeof s.rootMargin=="string"?t1(t,s,e):s.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function rp(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":rp(n),df(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function s1(e,t,n,i){for(;e.nodeType===1;){var a=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[Fl])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(s=e.getAttribute("rel"),s==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(s!==a.rel||e.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||e.getAttribute("title")!==(a.title==null?null:a.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(s=e.getAttribute("src"),(s!==(a.src==null?null:a.src)||e.getAttribute("type")!==(a.type==null?null:a.type)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&s&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var s=a.name==null?null:""+a.name;if(a.type==="hidden"&&e.getAttribute("name")===s)return e}else return e;if(e=_i(e.nextSibling),e===null)break}return null}function r1(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=_i(e.nextSibling),e===null))return null;return e}function Jy(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=_i(e.nextSibling),e===null))return null;return e}function op(e){return e.data==="$?"||e.data==="$~"}function ig(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function o1(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function _i(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var lp=null;function E_(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return _i(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function b_(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function l1(e,t){function n(){i=!0}if(e.ownerDocument.activeElement===e)return!0;var i=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return i}function c1(e){v_(function(){v_(function(t){return e(t)})})}function $y(e,t,n){switch(t=Al(n),e){case"html":if(e=t.documentElement,!e)throw Error(K(452));return e;case"head":if(e=t.head,!e)throw Error(K(453));return e;case"body":if(e=t.body,!e)throw Error(K(454));return e;default:throw Error(K(451))}}function tM(e,t,n){for(var i in n){var a=n[i];n.hasOwnProperty(i)&&a!=null&&ce(e,t,i,null,FT,a)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Gi&&(e.onclick=null),df(e)}function _h(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);df(e)}var vi=new Map,T_=new Set;function Rl(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var Ra=se.d;se.d={f:u1,r:f1,D:h1,C:d1,L:p1,m:m1,X:_1,S:g1,M:v1};function u1(){var e=Ra.f(),t=Rf();return e||t}function f1(e){var t=Mo(e);t!==null&&t.tag===5&&t.type==="form"?BS(t):Ra.r(e)}var Ao=typeof document>"u"?null:document;function eM(e,t,n){var i=Ao;if(i&&typeof t=="string"&&t){var a=di(t);a='link[rel="'+e+'"][href="'+a+'"]',typeof n=="string"&&(a+='[crossorigin="'+n+'"]'),T_.has(a)||(T_.add(a),e={rel:e,crossOrigin:n,href:t},i.querySelector(a)===null&&(t=i.createElement("link"),hn(t,"link",e),nn(t),i.head.appendChild(t)))}}function h1(e){Ra.D(e),eM("dns-prefetch",e,null)}function d1(e,t){Ra.C(e,t),eM("preconnect",e,t)}function p1(e,t,n){Ra.L(e,t,n);var i=Ao;if(i&&e&&t){var a='link[rel="preload"][as="'+di(t)+'"]';t==="image"&&n&&n.imageSrcSet?(a+='[imagesrcset="'+di(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(a+='[imagesizes="'+di(n.imageSizes)+'"]')):a+='[href="'+di(e)+'"]';var s=a;switch(t){case"style":s=co(e);break;case"script":s=Ro(e)}if(!(vi.has(s)||(e=xe({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),vi.set(s,e),i.querySelector(a)!==null||t==="style"&&i.querySelector(kl(s))||t==="script"&&i.querySelector(jl(s))))){var r=i.createElement("link");hn(r,"link",e),t==="style"&&(r[Ru]=!0,r.onload=r.onerror=function(){Nx(r)}),nn(r),i.head.appendChild(r)}}}function m1(e,t){Ra.m(e,t);var n=Ao;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",a='link[rel="modulepreload"][as="'+di(i)+'"][href="'+di(e)+'"]',s=a;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=Ro(e)}if(!vi.has(s)&&(e=xe({rel:"modulepreload",href:e},t),vi.set(s,e),n.querySelector(a)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(jl(s)))return}i=n.createElement("link"),hn(i,"link",e),nn(i),n.head.appendChild(i)}}}function g1(e,t,n){Ra.S(e,t,n);var i=Ao;if(i&&e){var a=Gr(i).hoistableStyles,s=co(e);t=t||"default";var r=a.get(s);if(!r){var o={loading:0,preload:null};if(r=i.querySelector(kl(s)))o.loading=5;else{e=xe({rel:"stylesheet",href:e,"data-precedence":t},n),(n=vi.get(s))&&ag(e,n);var l=r=i.createElement("link");nn(l),hn(l,"link",e),l._p=new Promise(function(c,h){l.onload=c,l.onerror=h}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,uu(r,t,i)}r={type:"stylesheet",instance:r,count:1,state:o},a.set(s,r)}}}function _1(e,t){Ra.X(e,t);var n=Ao;if(n&&e){var i=Gr(n).hoistableScripts,a=Ro(e),s=i.get(a);s||(s=n.querySelector(jl(a)),s||(e=xe({src:e,async:!0},t),(t=vi.get(a))&&sg(e,t),s=n.createElement("script"),nn(s),hn(s,"link",e),n.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},i.set(a,s))}}function v1(e,t){Ra.M(e,t);var n=Ao;if(n&&e){var i=Gr(n).hoistableScripts,a=Ro(e),s=i.get(a);s||(s=n.querySelector(jl(a)),s||(e=xe({src:e,async:!0,type:"module"},t),(t=vi.get(a))&&sg(e,t),s=n.createElement("script"),nn(s),hn(s,"link",e),n.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},i.set(a,s))}}function A_(e,t,n,i){var a=(a=es.current)?Rl(a):null;if(!a)throw Error(K(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=co(n.href),t=Gr(a).hoistableStyles,i=t.get(n),i||(i={type:"style",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=co(n.href);var s=Gr(a).hoistableStyles,r=s.get(e);if(r||(a=a.ownerDocument||a,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(e,r),(s=a.querySelector(kl(e)))?s._p||(r.instance=s,r.state.loading=5):(s=vi.get(e),s||(s={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vi.set(e,s)),x1(a,e,s,r.state))),t&&i===null)throw Error(K(528,""));return r}if(t&&i!==null)throw Error(K(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=Ro(n),t=Gr(a).hoistableScripts,i=t.get(n),i||(i={type:"script",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(K(444,e))}}function co(e){return'href="'+di(e)+'"'}function kl(e){return'link[rel="stylesheet"]['+e+"]"}function nM(e){return xe({},e,{"data-precedence":e.precedence,precedence:null})}function x1(e,t,n,i){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Ru]!==!0){i.loading=1;return}}else t=e.createElement("link"),t[Ru]=!0,t.onload=t.onerror=Nx.bind(null,t),hn(t,"link",n),nn(t),e.head.appendChild(t);i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2})}function Ro(e){return'[src="'+di(e)+'"]'}function jl(e){return"script[async]"+e}function R_(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+di(n.href)+'"]');if(i)return t.instance=i,nn(i),i;var a=xe({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),nn(i),hn(i,"style",a),uu(i,n.precedence,e),t.instance=i;case"stylesheet":a=co(n.href);var s=e.querySelector(kl(a));if(s)return t.state.loading|=4,t.instance=s,nn(s),s;i=nM(n),(a=vi.get(a))&&ag(i,a),s=(e.ownerDocument||e).createElement("link"),nn(s);var r=s;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),hn(s,"link",i),t.state.loading|=4,uu(s,n.precedence,e),t.instance=s;case"script":return s=Ro(n.src),(a=e.querySelector(jl(s)))?(t.instance=a,nn(a),a):(i=n,(a=vi.get(s))&&(i=xe({},n),sg(i,a)),e=e.ownerDocument||e,a=e.createElement("script"),nn(a),hn(a,"link",i),e.head.appendChild(a),t.instance=a);case"void":return null;default:throw Error(K(443,t.type))}else t.type==="stylesheet"&&!(t.state.loading&4)&&(i=t.instance,t.state.loading|=4,uu(i,n.precedence,e));return t.instance}function uu(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=i.length?i[i.length-1]:null,s=a,r=0;r<i.length;r++){var o=i[r];if(o.dataset.precedence===t)s=o;else if(s!==a)break}s?s.parentNode.insertBefore(e,s.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function ag(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function sg(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var fu=null;function C_(e,t,n){if(fu===null){var i=new Map,a=fu=new Map;a.set(n,i)}else a=fu,i=a.get(n),i||(i=new Map,a.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),a=0;a<n.length;a++){var s=n[a];if(!(s[Fl]||s[rn]||e==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var r=s.getAttribute(t)||"";r=e+r;var o=i.get(r);o?o.push(s):i.set(r,[s])}}return i}function cp(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function S1(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function w_(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function iM(e){return!(e.type==="stylesheet"&&!(e.state.loading&3))}function aM(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function D_(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=aM(t),e.suspenseyImages.push(t)),e=E1.bind(e),t.decode().then(e,e))}function y1(e,t,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&!(n.state.loading&4)){if(n.instance===null){var a=co(i.href),s=t.querySelector(kl(a));if(s){t=s._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Cl.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=s,nn(s);return}s=t.ownerDocument||t,i=nM(i),(a=vi.get(a))&&ag(i,a),s=s.createElement("link"),nn(s);var r=s;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),hn(s,"link",i),n.instance=s}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=Cl.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var hu=0;function M1(e,t){return e.stylesheets&&e.count===0&&du(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var i=setTimeout(function(){if(e.stylesheets&&du(e,e.stylesheets),e.unsuspend){var s=e.unsuspend;e.unsuspend=null,s()}},6e4+t);0<e.imgBytes&&hu===0&&(hu=62500*HT());var a=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&du(e,e.stylesheets),e.unsuspend)){var s=e.unsuspend;e.unsuspend=null,s()}},(e.imgBytes>hu?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(a)}}:null}function sM(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)du(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function Cl(){this.count--,sM(this)}function E1(){this.imgCount--,sM(this)}var Ku=null;function du(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Ku=new Map,t.forEach(b1,e),Ku=null,Cl.call(e))}function b1(e,t){if(!(t.state.loading&4)){var n=Ku.get(e);if(n)var i=n.get(null);else{n=new Map,Ku.set(e,n);for(var a=e.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<a.length;s++){var r=a[s];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),i=r)}i&&n.set(null,i)}a=t.instance,r=a.getAttribute("data-precedence"),s=n.get(r)||i,s===i&&n.set(null,a),n.set(r,a),this.count++,i=Cl.bind(this),a.addEventListener("load",i),a.addEventListener("error",i),s?s.parentNode.insertBefore(a,s.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(a,e.firstChild)),t.state.loading|=4}}var uo={$$typeof:Hi,Provider:null,Consumer:null,_currentValue:Fs,_currentValue2:Fs,_threadCount:0};function T1(e,t,n,i,a,s,r,o,l){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Vf(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Vf(0),this.hiddenUpdates=Vf(null),this.identifierPrefix=i,this.onUncaughtError=a,this.onCaughtError=s,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.transitionTypes=null,this.incompleteTransitions=new Map}function rM(e,t,n,i,a,s,r,o,l,c,h,d){return e=new T1(e,t,n,r,l,c,h,d,o),t=1,s===!0&&(t|=24),s=On(3,null,null,t),e.current=s,s.stateNode=e,t=Tm(),t.refCount++,e.pooledCache=t,t.refCount++,s.memoizedState={element:i,isDehydrated:n,cache:t},Cm(s),e}function oM(e){return e?(e=Ir,e):Ir}function lM(e,t,n,i,a,s){a=oM(a),i.context===null?i.context=a:i.pendingContext=a,i=is(t),i.payload={element:n},s=s===void 0?null:s,s!==null&&(i.callback=s),n=as(e,i,t),n!==null&&(In(n,e,t),al(n,e,t))}function N_(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function rg(e,t){N_(e,t),(e=e.alternate)&&N_(e,t)}function cM(e){if(e.tag===13||e.tag===31){var t=ir(e,67108864);t!==null&&In(t,e,67108864),rg(e,67108864)}}function U_(e){if(e.tag===13||e.tag===31){var t=ti();t=dm(t);var n=ir(e,t);n!==null&&In(n,e,t),rg(e,t)}}var fo=!0;function A1(e,t,n,i){var a=Dt.T;Dt.T=null;var s=se.p;try{se.p=2,og(e,t,n,i)}finally{se.p=s,Dt.T=a}}function R1(e,t,n,i){var a=Dt.T;Dt.T=null;var s=se.p;try{se.p=8,og(e,t,n,i)}finally{se.p=s,Dt.T=a}}function og(e,t,n,i){if(fo){var a=up(i);if(a===null)ph(e,t,i,Qu,n),L_(e,i);else if(w1(a,e,t,n,i))i.stopPropagation();else if(L_(e,i),t&4&&-1<C1.indexOf(e)){for(;a!==null;){var s=Mo(a);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var r=Cs(s.pendingLanes);if(r!==0){var o=s;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-$n(r);o.entanglements[1]|=l,r&=~l}ea(s),!(ae&6)&&(ju=Qn()+500,Xl(0))}}break;case 31:case 13:o=ir(s,2),o!==null&&In(o,s,2),Rf(),rg(s,2)}if(s=up(i),s===null&&ph(e,t,i,Qu,n),s===a)break;a=s}a!==null&&i.stopPropagation()}else ph(e,t,i,null,n)}}function up(e){return e=gm(e),lg(e)}var Qu=null;function lg(e){if(Qu=null,e=Ls(e),e!==null){var t=Ol(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=mx(t),e!==null)return e;e=null}else if(n===31){if(e=gx(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Qu=e,null}function uM(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(HE()){case Mx:return 2;case Ex:return 8;case Au:case GE:return 32;case bx:return 268435456;default:return 32}default:return 32}}var fp=!1,ls=null,cs=null,us=null,wl=new Map,Dl=new Map,Ya=[],C1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function L_(e,t){switch(e){case"focusin":case"focusout":ls=null;break;case"dragenter":case"dragleave":cs=null;break;case"mouseover":case"mouseout":us=null;break;case"pointerover":case"pointerout":wl.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Dl.delete(t.pointerId)}}function zo(e,t,n,i,a,s){return e===null||e.nativeEvent!==s?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[a]},t!==null&&(t=Mo(t),t!==null&&cM(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function w1(e,t,n,i,a){switch(t){case"focusin":return ls=zo(ls,e,t,n,i,a),!0;case"dragenter":return cs=zo(cs,e,t,n,i,a),!0;case"mouseover":return us=zo(us,e,t,n,i,a),!0;case"pointerover":var s=a.pointerId;return wl.set(s,zo(wl.get(s)||null,e,t,n,i,a)),!0;case"gotpointercapture":return s=a.pointerId,Dl.set(s,zo(Dl.get(s)||null,e,t,n,i,a)),!0}return!1}function fM(e){var t=Ls(e.target);if(t!==null){var n=Ol(t);if(n!==null){if(t=n.tag,t===13){if(t=mx(n),t!==null){e.blockedOn=t,r0(e.priority,function(){U_(n)});return}}else if(t===31){if(t=gx(n),t!==null){e.blockedOn=t,r0(e.priority,function(){U_(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function pu(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=up(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);pd=i,n.target.dispatchEvent(i),pd=null}else return t=Mo(n),t!==null&&cM(t),e.blockedOn=n,!1;t.shift()}return!0}function O_(e,t,n){pu(e)&&n.delete(t)}function D1(){fp=!1,ls!==null&&pu(ls)&&(ls=null),cs!==null&&pu(cs)&&(cs=null),us!==null&&pu(us)&&(us=null),wl.forEach(O_),Dl.forEach(O_)}function pc(e,t){e.blockedOn===t&&(e.blockedOn=null,fp||(fp=!0,Ke.unstable_scheduleCallback(Ke.unstable_NormalPriority,D1)))}var mc=null;function P_(e){mc!==e&&(mc=e,Ke.unstable_scheduleCallback(Ke.unstable_NormalPriority,function(){mc===e&&(mc=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],a=e[t+2];if(typeof i!="function"){if(lg(i||n)===null)continue;break}var s=Mo(n);s!==null&&(e.splice(t,3),t-=3,Dd(s,{pending:!0,data:a,method:n.method,action:i},i,a))}}))}function ho(e){function t(l){return pc(l,e)}ls!==null&&pc(ls,e),cs!==null&&pc(cs,e),us!==null&&pc(us,e),wl.forEach(t),Dl.forEach(t);for(var n=0;n<Ya.length;n++){var i=Ya[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<Ya.length&&(n=Ya[0],n.blockedOn===null);)fM(n),n.blockedOn===null&&Ya.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var a=n[i],s=n[i+1],r=a[Gn]||null;if(typeof s=="function")r||P_(n);else if(r){var o=null;if(s&&s.hasAttribute("formAction")){if(a=s,r=s[Gn]||null)o=r.formAction;else if(lg(a)!==null)continue}else o=r.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),P_(n)}}}function hM(){function e(s){s.canIntercept&&s.info==="react-transition"&&s.intercept({handler:function(){return new Promise(function(r){return a=r})},focusReset:"manual",scroll:"manual"})}function t(){a!==null&&(a(),a=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var s=navigation.currentEntry;s&&s.url!=null&&navigation.navigate(s.url,{state:s.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,a=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),a!==null&&(a(),a=null)}}}function cg(e){this._internalRoot=e}Df.prototype.render=cg.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(K(409));var n=t.current,i=ti();lM(n,i,e,t,null,null)};Df.prototype.unmount=cg.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;lM(e.current,2,null,e,null,null),Rf(),t[yo]=null}};function Df(e){this._internalRoot=e}Df.prototype.unstable_scheduleHydration=function(e){if(e){var t=Dx();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ya.length&&t!==0&&t<Ya[n].priority;n++);Ya.splice(n,0,e),n===0&&fM(e)}};var I_=dx.version;if(I_!=="19.3.1")throw Error(K(527,I_,"19.3.1"));se.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(K(188)):(e=Object.keys(e).join(","),Error(K(268,e)));return e=wE(t),e=e!==null?_x(e):null,e=e===null?null:e.stateNode,e};var N1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Dt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var gc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!gc.isDisabled&&gc.supportsFiber)try{Pl=gc.inject(N1),Jn=gc}catch{}}uf.createRoot=function(e,t){if(!px(e))throw Error(K(299));var n=!1,i="",a=qS,s=WS,r=ZS;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=rM(e,1,!1,null,null,n,i,null,a,s,r,hM),e[yo]=t.current,tg(e),new cg(t)};uf.hydrateRoot=function(e,t,n){if(!px(e))throw Error(K(299));var i=!1,a="",s=qS,r=WS,o=ZS,l=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(s=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(l=n.formState)),t=rM(e,1,!0,t,n??null,i,a,l,s,r,o,hM),t.context=oM(null),n=t.current,i=ti(),i=dm(i),a=is(i),a.callback=null,as(n,a,i),n=i,t.current.lanes=n,zl(t,n),ea(t),e[yo]=t.current,tg(e),new Df(t)};uf.version="19.3.1";function dM(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(dM)}catch(e){console.error(e)}}dM(),ox.exports=uf;var U1=ox.exports;const L1=""+new URL("logo-BkL223OF.webp",import.meta.url).href;function O1({links:e,active:t}){const[n,i]=Pn.useState(!1),a=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.(),s=r=>`transition-colors text-[13px] font-medium ${t===r?"text-white":"text-white/70 hover:text-white"}`;return N.jsx("nav",{"aria-label":"Principal",className:`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${t==="inicio"?"py-6":"py-4"}`,children:N.jsxs("div",{className:"max-w-7xl mx-auto px-4 sm:px-6",children:[N.jsxs("div",{className:"relative flex items-center justify-between gap-4 px-5 py-2.5",children:[N.jsx("div",{className:"absolute inset-0 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.3)]"}),N.jsx("a",{href:"#inicio",className:"relative shrink-0",children:N.jsx("img",{src:L1,alt:"Liderman, inicio",className:"h-10 w-auto"})}),N.jsx("div",{className:"relative hidden xl:flex items-center gap-3 whitespace-nowrap",children:e.map(([r,o])=>N.jsx("a",{href:`#${r}`,"aria-current":t===r?"true":void 0,className:s(r),children:o},r))}),N.jsx("button",{type:"button",onClick:a,"aria-label":"Pantalla completa",title:"Pantalla completa",className:"relative hidden xl:grid place-items-center size-10 shrink-0 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl transition-all duration-300",children:N.jsx("svg",{"aria-hidden":"true",viewBox:"0 0 24 24",className:"size-5",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:N.jsx("path",{d:"M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"})})}),N.jsx("button",{type:"button","aria-expanded":n,onClick:()=>i(!n),className:"relative xl:hidden bg-white/10 border border-white/20 px-4 py-2 rounded-xl text-sm font-medium",children:n?"Cerrar":"Menú"})]}),n&&N.jsx("div",{className:"xl:hidden mt-2 max-h-[75vh] overflow-y-auto p-3 rounded-2xl bg-[#0b0c12]/95 border border-white/10 grid",children:e.map(([r,o])=>N.jsx("a",{href:`#${r}`,onClick:()=>i(!1),className:"px-3 py-3 text-base font-medium",children:o},r))})]})})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ug="184",Qr={ROTATE:0,DOLLY:1,PAN:2},Hr={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},P1=0,z_=1,I1=2,mu=1,z1=2,Qo=3,gs=0,zn=1,ha=2,Wi=0,Jr=1,Ju=2,F_=3,B_=4,F1=5,Ns=100,B1=101,H1=102,G1=103,V1=104,X1=200,k1=201,j1=202,Y1=203,hp=204,dp=205,q1=206,W1=207,Z1=208,K1=209,Q1=210,J1=211,$1=212,tA=213,eA=214,pp=0,mp=1,gp=2,po=3,_p=4,vp=5,xp=6,Sp=7,pM=0,nA=1,iA=2,Zi=0,fg=1,hg=2,dg=3,pg=4,mg=5,gg=6,_g=7,mM=300,Qs=301,mo=302,vh=303,xh=304,Nf=306,yp=1e3,pa=1001,Mp=1002,ln=1003,aA=1004,_c=1005,_n=1006,Sh=1007,Ps=1008,gi=1009,gM=1010,_M=1011,Nl=1012,vg=1013,Ji=1014,ki=1015,Fn=1016,xg=1017,Sg=1018,Ul=1020,vM=35902,xM=35899,SM=1021,yM=1022,Ri=1023,ba=1026,Is=1027,MM=1028,yg=1029,Js=1030,Mg=1031,Eg=1033,gu=33776,_u=33777,vu=33778,xu=33779,Ep=35840,bp=35841,Tp=35842,Ap=35843,Rp=36196,Cp=37492,wp=37496,Dp=37488,Np=37489,$u=37490,Up=37491,Lp=37808,Op=37809,Pp=37810,Ip=37811,zp=37812,Fp=37813,Bp=37814,Hp=37815,Gp=37816,Vp=37817,Xp=37818,kp=37819,jp=37820,Yp=37821,qp=36492,Wp=36494,Zp=36495,Kp=36283,Qp=36284,tf=36285,Jp=36286,sA=3200,H_=0,rA=1,qa="",ci="srgb",ef="srgb-linear",nf="linear",re="srgb",cr=7680,G_=519,oA=512,lA=513,cA=514,bg=515,uA=516,fA=517,Tg=518,hA=519,V_=35044,X_="300 es",ji=2e3,af=2001;function dA(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function sf(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function pA(){const e=sf("canvas");return e.style.display="block",e}const k_={};function j_(...e){const t="THREE."+e.shift();console.log(t,...e)}function EM(e){const t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){const n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function Rt(...e){e=EM(e);const t="THREE."+e.shift();{const n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function te(...e){e=EM(e);const t="THREE."+e.shift();{const n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function $p(...e){const t=e.join(" ");t in k_||(k_[t]=!0,Rt(...e))}function mA(e,t,n){return new Promise(function(i,a){function s(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:a();break;case e.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const gA={[pp]:mp,[gp]:xp,[_p]:Sp,[po]:vp,[mp]:pp,[xp]:gp,[Sp]:_p,[vp]:po};class Ss{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){const i=this._listeners;if(i===void 0)return;const a=i[t];if(a!==void 0){const s=a.indexOf(n);s!==-1&&a.splice(s,1)}}dispatchEvent(t){const n=this._listeners;if(n===void 0)return;const i=n[t.type];if(i!==void 0){t.target=this;const a=i.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,t);t.target=null}}}const mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Y_=1234567;const dl=Math.PI/180,Ll=180/Math.PI;function Co(){const e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[e&255]+mn[e>>8&255]+mn[e>>16&255]+mn[e>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[n&63|128]+mn[n>>8&255]+"-"+mn[n>>16&255]+mn[n>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function jt(e,t,n){return Math.max(t,Math.min(n,e))}function Ag(e,t){return(e%t+t)%t}function _A(e,t,n,i,a){return i+(e-t)*(a-i)/(n-t)}function vA(e,t,n){return e!==t?(n-e)/(t-e):0}function pl(e,t,n){return(1-n)*e+n*t}function xA(e,t,n,i){return pl(e,t,1-Math.exp(-n*i))}function SA(e,t=1){return t-Math.abs(Ag(e,t*2)-t)}function yA(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function MA(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function EA(e,t){return e+Math.floor(Math.random()*(t-e+1))}function bA(e,t){return e+Math.random()*(t-e)}function TA(e){return e*(.5-Math.random())}function AA(e){e!==void 0&&(Y_=e);let t=Y_+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function RA(e){return e*dl}function CA(e){return e*Ll}function wA(e){return(e&e-1)===0&&e!==0}function DA(e){return Math.pow(2,Math.ceil(Math.log(e)/Math.LN2))}function NA(e){return Math.pow(2,Math.floor(Math.log(e)/Math.LN2))}function UA(e,t,n,i,a){const s=Math.cos,r=Math.sin,o=s(n/2),l=r(n/2),c=s((t+i)/2),h=r((t+i)/2),d=s((t-i)/2),u=r((t-i)/2),p=s((i-t)/2),_=r((i-t)/2);switch(a){case"XYX":e.set(o*h,l*d,l*u,o*c);break;case"YZY":e.set(l*u,o*h,l*d,o*c);break;case"ZXZ":e.set(l*d,l*u,o*h,o*c);break;case"XZX":e.set(o*h,l*_,l*p,o*c);break;case"YXY":e.set(l*p,o*h,l*_,o*c);break;case"ZYZ":e.set(l*_,l*p,o*h,o*c);break;default:Rt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Rr(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function Mn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}const Rg={DEG2RAD:dl,RAD2DEG:Ll,generateUUID:Co,clamp:jt,euclideanModulo:Ag,mapLinear:_A,inverseLerp:vA,lerp:pl,damp:xA,pingpong:SA,smoothstep:yA,smootherstep:MA,randInt:EA,randFloat:bA,randFloatSpread:TA,seededRandom:AA,degToRad:RA,radToDeg:CA,isPowerOfTwo:wA,ceilPowerOfTwo:DA,floorPowerOfTwo:NA,setQuaternionFromProperEuler:UA,normalize:Mn,denormalize:Rr},Ig=class Ig{constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const n=this.x,i=this.y,a=t.elements;return this.x=a[0]*n+a[3]*i+a[6],this.y=a[1]*n+a[4]*i+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=jt(this.x,t.x,n.x),this.y=jt(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=jt(this.x,t,n),this.y=jt(this.y,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){const i=Math.cos(n),a=Math.sin(n),s=this.x-t.x,r=this.y-t.y;return this.x=s*i-r*a+t.x,this.y=s*a+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ig.prototype.isVector2=!0;let At=Ig;class _s{constructor(t=0,n=0,i=0,a=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=a}static slerpFlat(t,n,i,a,s,r,o){let l=i[a+0],c=i[a+1],h=i[a+2],d=i[a+3],u=s[r+0],p=s[r+1],_=s[r+2],M=s[r+3];if(d!==M||l!==u||c!==p||h!==_){let g=l*u+c*p+h*_+d*M;g<0&&(u=-u,p=-p,_=-_,M=-M,g=-g);let f=1-o;if(g<.9995){const m=Math.acos(g),v=Math.sin(m);f=Math.sin(f*m)/v,o=Math.sin(o*m)/v,l=l*f+u*o,c=c*f+p*o,h=h*f+_*o,d=d*f+M*o}else{l=l*f+u*o,c=c*f+p*o,h=h*f+_*o,d=d*f+M*o;const m=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=m,c*=m,h*=m,d*=m}}t[n]=l,t[n+1]=c,t[n+2]=h,t[n+3]=d}static multiplyQuaternionsFlat(t,n,i,a,s,r){const o=i[a],l=i[a+1],c=i[a+2],h=i[a+3],d=s[r],u=s[r+1],p=s[r+2],_=s[r+3];return t[n]=o*_+h*d+l*p-c*u,t[n+1]=l*_+h*u+c*d-o*p,t[n+2]=c*_+h*p+o*u-l*d,t[n+3]=h*_-o*d-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,a){return this._x=t,this._y=n,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){const i=t._x,a=t._y,s=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(a/2),d=o(s/2),u=l(i/2),p=l(a/2),_=l(s/2);switch(r){case"XYZ":this._x=u*h*d+c*p*_,this._y=c*p*d-u*h*_,this._z=c*h*_+u*p*d,this._w=c*h*d-u*p*_;break;case"YXZ":this._x=u*h*d+c*p*_,this._y=c*p*d-u*h*_,this._z=c*h*_-u*p*d,this._w=c*h*d+u*p*_;break;case"ZXY":this._x=u*h*d-c*p*_,this._y=c*p*d+u*h*_,this._z=c*h*_+u*p*d,this._w=c*h*d-u*p*_;break;case"ZYX":this._x=u*h*d-c*p*_,this._y=c*p*d+u*h*_,this._z=c*h*_-u*p*d,this._w=c*h*d+u*p*_;break;case"YZX":this._x=u*h*d+c*p*_,this._y=c*p*d+u*h*_,this._z=c*h*_-u*p*d,this._w=c*h*d-u*p*_;break;case"XZY":this._x=u*h*d-c*p*_,this._y=c*p*d-u*h*_,this._z=c*h*_+u*p*d,this._w=c*h*d+u*p*_;break;default:Rt("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){const i=n/2,a=Math.sin(i);return this._x=t.x*a,this._y=t.y*a,this._z=t.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const n=t.elements,i=n[0],a=n[4],s=n[8],r=n[1],o=n[5],l=n[9],c=n[2],h=n[6],d=n[10],u=i+o+d;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(r-a)*p}else if(i>o&&i>d){const p=2*Math.sqrt(1+i-o-d);this._w=(h-l)/p,this._x=.25*p,this._y=(a+r)/p,this._z=(s+c)/p}else if(o>d){const p=2*Math.sqrt(1+o-i-d);this._w=(s-c)/p,this._x=(a+r)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+d-i-o);this._w=(r-a)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,n){const i=this.angleTo(t);if(i===0)return this;const a=Math.min(1,n/i);return this.slerp(t,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){const i=t._x,a=t._y,s=t._z,r=t._w,o=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+r*o+a*c-s*l,this._y=a*h+r*l+s*o-i*c,this._z=s*h+r*c+i*l-a*o,this._w=r*h-i*o-a*l-s*c,this._onChangeCallback(),this}slerp(t,n){let i=t._x,a=t._y,s=t._z,r=t._w,o=this.dot(t);o<0&&(i=-i,a=-a,s=-s,r=-r,o=-o);let l=1-n;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,n=Math.sin(n*c)/h,this._x=this._x*l+i*n,this._y=this._y*l+a*n,this._z=this._z*l+s*n,this._w=this._w*l+r*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+a*n,this._z=this._z*l+s*n,this._w=this._w*l+r*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){const t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(a*Math.sin(t),a*Math.cos(t),s*Math.sin(n),s*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const zg=class zg{constructor(t=0,n=0,i=0){this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(q_.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(q_.setFromAxisAngle(t,n))}applyMatrix3(t){const n=this.x,i=this.y,a=this.z,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6]*a,this.y=s[1]*n+s[4]*i+s[7]*a,this.z=s[2]*n+s[5]*i+s[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const n=this.x,i=this.y,a=this.z,s=t.elements,r=1/(s[3]*n+s[7]*i+s[11]*a+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*a+s[12])*r,this.y=(s[1]*n+s[5]*i+s[9]*a+s[13])*r,this.z=(s[2]*n+s[6]*i+s[10]*a+s[14])*r,this}applyQuaternion(t){const n=this.x,i=this.y,a=this.z,s=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*a-o*i),h=2*(o*n-s*a),d=2*(s*i-r*n);return this.x=n+l*c+r*d-o*h,this.y=i+l*h+o*c-s*d,this.z=a+l*d+s*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const n=this.x,i=this.y,a=this.z,s=t.elements;return this.x=s[0]*n+s[4]*i+s[8]*a,this.y=s[1]*n+s[5]*i+s[9]*a,this.z=s[2]*n+s[6]*i+s[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=jt(this.x,t.x,n.x),this.y=jt(this.y,t.y,n.y),this.z=jt(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=jt(this.x,t,n),this.y=jt(this.y,t,n),this.z=jt(this.z,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){const i=t.x,a=t.y,s=t.z,r=n.x,o=n.y,l=n.z;return this.x=a*l-s*o,this.y=s*r-i*l,this.z=i*o-a*r,this}projectOnVector(t){const n=t.lengthSq();if(n===0)return this.set(0,0,0);const i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return yh.copy(this).projectOnVector(t),this.sub(yh)}reflect(t){return this.sub(yh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y,a=this.z-t.z;return n*n+i*i+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){const a=Math.sin(n)*t;return this.x=a*Math.sin(i),this.y=Math.cos(n)*t,this.z=a*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){const n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=a,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};zg.prototype.isVector3=!0;let P=zg;const yh=new P,q_=new _s,Fg=class Fg{constructor(t,n,i,a,s,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,a,s,r,o,l,c)}set(t,n,i,a,s,r,o,l,c){const h=this.elements;return h[0]=t,h[1]=a,h[2]=o,h[3]=n,h[4]=s,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,a=n.elements,s=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],p=i[5],_=i[8],M=a[0],g=a[3],f=a[6],m=a[1],v=a[4],y=a[7],A=a[2],T=a[5],C=a[8];return s[0]=r*M+o*m+l*A,s[3]=r*g+o*v+l*T,s[6]=r*f+o*y+l*C,s[1]=c*M+h*m+d*A,s[4]=c*g+h*v+d*T,s[7]=c*f+h*y+d*C,s[2]=u*M+p*m+_*A,s[5]=u*g+p*v+_*T,s[8]=u*f+p*y+_*C,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[1],a=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return n*r*h-n*o*c-i*s*h+i*o*l+a*s*c-a*r*l}invert(){const t=this.elements,n=t[0],i=t[1],a=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*r-o*c,u=o*l-h*s,p=c*s-r*l,_=n*d+i*u+a*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return t[0]=d*M,t[1]=(a*c-h*i)*M,t[2]=(o*i-a*r)*M,t[3]=u*M,t[4]=(h*n-a*l)*M,t[5]=(a*s-o*n)*M,t[6]=p*M,t[7]=(i*l-c*n)*M,t[8]=(r*n-i*s)*M,this}transpose(){let t;const n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,a,s,r,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-a*c,a*l,-a*(-c*r+l*o)+o+n,0,0,1),this}scale(t,n){return this.premultiply(Mh.makeScale(t,n)),this}rotate(t){return this.premultiply(Mh.makeRotation(-t)),this}translate(t,n){return this.premultiply(Mh.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){const n=this.elements,i=t.elements;for(let a=0;a<9;a++)if(n[a]!==i[a])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Fg.prototype.isMatrix3=!0;let Pt=Fg;const Mh=new Pt,W_=new Pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Z_=new Pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function LA(){const e={enabled:!0,workingColorSpace:ef,spaces:{},convert:function(a,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===re&&(a.r=_a(a.r),a.g=_a(a.g),a.b=_a(a.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===re&&(a.r=$r(a.r),a.g=$r(a.g),a.b=$r(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===qa?nf:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,r){return a.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,s){return $p("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(a,s)},toWorkingColorSpace:function(a,s){return $p("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(a,s)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[ef]:{primaries:t,whitePoint:i,transfer:nf,toXYZ:W_,fromXYZ:Z_,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ci},outputColorSpaceConfig:{drawingBufferColorSpace:ci}},[ci]:{primaries:t,whitePoint:i,transfer:re,toXYZ:W_,fromXYZ:Z_,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ci}}}),e}const Jt=LA();function _a(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function $r(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}let ur;class OA{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ur===void 0&&(ur=sf("canvas")),ur.width=t.width,ur.height=t.height;const a=ur.getContext("2d");t instanceof ImageData?a.putImageData(t,0,0):a.drawImage(t,0,0,t.width,t.height),i=ur}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const n=sf("canvas");n.width=t.width,n.height=t.height;const i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const a=i.getImageData(0,0,t.width,t.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=_a(s[r]/255)*255;return i.putImageData(a,0,0),n}else if(t.data){const n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(_a(n[i]/255)*255):n[i]=_a(n[i]);return{data:n,width:t.width,height:t.height}}else return Rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let PA=0;class Cg{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:PA++}),this.uuid=Co(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,o=a.length;r<o;r++)a[r].isDataTexture?s.push(Eh(a[r].image)):s.push(Eh(a[r]))}else s=Eh(a);i.url=s}return n||(t.images[this.uuid]=i),i}}function Eh(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?OA.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Rt("Texture: Unable to serialize Texture."),{})}let IA=0;const bh=new P;class An extends Ss{constructor(t=An.DEFAULT_IMAGE,n=An.DEFAULT_MAPPING,i=pa,a=pa,s=_n,r=Ps,o=Ri,l=gi,c=An.DEFAULT_ANISOTROPY,h=qa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:IA++}),this.uuid=Co(),this.name="",this.source=new Cg(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(bh).x}get height(){return this.source.getSize(bh).y}get depth(){return this.source.getSize(bh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const n in t){const i=t[n];if(i===void 0){Rt(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const a=this[n];if(a===void 0){Rt(`Texture.setValues(): property '${n}' does not exist.`);continue}a&&i&&a.isVector2&&i.isVector2||a&&i&&a.isVector3&&i.isVector3||a&&i&&a.isMatrix3&&i.isMatrix3?a.copy(i):this[n]=i}}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mM)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yp:t.x=t.x-Math.floor(t.x);break;case pa:t.x=t.x<0?0:1;break;case Mp:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yp:t.y=t.y-Math.floor(t.y);break;case pa:t.y=t.y<0?0:1;break;case Mp:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=mM;An.DEFAULT_ANISOTROPY=1;const Bg=class Bg{constructor(t=0,n=0,i=0,a=1){this.x=t,this.y=n,this.z=i,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,a){return this.x=t,this.y=n,this.z=i,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const n=this.x,i=this.y,a=this.z,s=this.w,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*a+r[12]*s,this.y=r[1]*n+r[5]*i+r[9]*a+r[13]*s,this.z=r[2]*n+r[6]*i+r[10]*a+r[14]*s,this.w=r[3]*n+r[7]*i+r[11]*a+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,a,s;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],p=l[5],_=l[9],M=l[2],g=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-M)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+M)<.1&&Math.abs(_+g)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const v=(c+1)/2,y=(p+1)/2,A=(f+1)/2,T=(h+u)/4,C=(d+M)/4,S=(_+g)/4;return v>y&&v>A?v<.01?(i=0,a=.707106781,s=.707106781):(i=Math.sqrt(v),a=T/i,s=C/i):y>A?y<.01?(i=.707106781,a=0,s=.707106781):(a=Math.sqrt(y),i=T/a,s=S/a):A<.01?(i=.707106781,a=.707106781,s=0):(s=Math.sqrt(A),i=C/s,a=S/s),this.set(i,a,s,n),this}let m=Math.sqrt((g-_)*(g-_)+(d-M)*(d-M)+(u-h)*(u-h));return Math.abs(m)<.001&&(m=1),this.x=(g-_)/m,this.y=(d-M)/m,this.z=(u-h)/m,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=jt(this.x,t.x,n.x),this.y=jt(this.y,t.y,n.y),this.z=jt(this.z,t.z,n.z),this.w=jt(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=jt(this.x,t,n),this.y=jt(this.y,t,n),this.z=jt(this.z,t,n),this.w=jt(this.w,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(jt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bg.prototype.isVector4=!0;let Be=Bg;class zA extends Ss{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new Be(0,0,t,n),this.scissorTest=!1,this.viewport=new Be(0,0,t,n),this.textures=[];const a={width:t,height:n,depth:i.depth},s=new An(a),r=i.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const n={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let a=0,s=this.textures.length;a<s;a++)this.textures[a].image.width=t,this.textures[a].image.height=n,this.textures[a].image.depth=i,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const a=Object.assign({},t.textures[n].image);this.textures[n].source=new Cg(a)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this.multiview=t.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rn extends zA{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}}class bM extends An{constructor(t=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:a},this.magFilter=ln,this.minFilter=ln,this.wrapR=pa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class FA extends An{constructor(t=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:a},this.magFilter=ln,this.minFilter=ln,this.wrapR=pa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const lf=class lf{constructor(t,n,i,a,s,r,o,l,c,h,d,u,p,_,M,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,a,s,r,o,l,c,h,d,u,p,_,M,g)}set(t,n,i,a,s,r,o,l,c,h,d,u,p,_,M,g){const f=this.elements;return f[0]=t,f[4]=n,f[8]=i,f[12]=a,f[1]=s,f[5]=r,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=_,f[11]=M,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lf().fromArray(this.elements)}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){const n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){const n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinant()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinant()===0)return this.identity();const n=this.elements,i=t.elements,a=1/fr.setFromMatrixColumn(t,0).length(),s=1/fr.setFromMatrixColumn(t,1).length(),r=1/fr.setFromMatrixColumn(t,2).length();return n[0]=i[0]*a,n[1]=i[1]*a,n[2]=i[2]*a,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*r,n[9]=i[9]*r,n[10]=i[10]*r,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){const n=this.elements,i=t.x,a=t.y,s=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(a),c=Math.sin(a),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){const u=r*h,p=r*d,_=o*h,M=o*d;n[0]=l*h,n[4]=-l*d,n[8]=c,n[1]=p+_*c,n[5]=u-M*c,n[9]=-o*l,n[2]=M-u*c,n[6]=_+p*c,n[10]=r*l}else if(t.order==="YXZ"){const u=l*h,p=l*d,_=c*h,M=c*d;n[0]=u+M*o,n[4]=_*o-p,n[8]=r*c,n[1]=r*d,n[5]=r*h,n[9]=-o,n[2]=p*o-_,n[6]=M+u*o,n[10]=r*l}else if(t.order==="ZXY"){const u=l*h,p=l*d,_=c*h,M=c*d;n[0]=u-M*o,n[4]=-r*d,n[8]=_+p*o,n[1]=p+_*o,n[5]=r*h,n[9]=M-u*o,n[2]=-r*c,n[6]=o,n[10]=r*l}else if(t.order==="ZYX"){const u=r*h,p=r*d,_=o*h,M=o*d;n[0]=l*h,n[4]=_*c-p,n[8]=u*c+M,n[1]=l*d,n[5]=M*c+u,n[9]=p*c-_,n[2]=-c,n[6]=o*l,n[10]=r*l}else if(t.order==="YZX"){const u=r*l,p=r*c,_=o*l,M=o*c;n[0]=l*h,n[4]=M-u*d,n[8]=_*d+p,n[1]=d,n[5]=r*h,n[9]=-o*h,n[2]=-c*h,n[6]=p*d+_,n[10]=u-M*d}else if(t.order==="XZY"){const u=r*l,p=r*c,_=o*l,M=o*c;n[0]=l*h,n[4]=-d,n[8]=c*h,n[1]=u*d+M,n[5]=r*h,n[9]=p*d-_,n[2]=_*d-p,n[6]=o*h,n[10]=M*d+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(BA,t,HA)}lookAt(t,n,i){const a=this.elements;return kn.subVectors(t,n),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),La.crossVectors(i,kn),La.lengthSq()===0&&(Math.abs(i.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),La.crossVectors(i,kn)),La.normalize(),vc.crossVectors(kn,La),a[0]=La.x,a[4]=vc.x,a[8]=kn.x,a[1]=La.y,a[5]=vc.y,a[9]=kn.y,a[2]=La.z,a[6]=vc.z,a[10]=kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,a=n.elements,s=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],p=i[13],_=i[2],M=i[6],g=i[10],f=i[14],m=i[3],v=i[7],y=i[11],A=i[15],T=a[0],C=a[4],S=a[8],R=a[12],U=a[1],D=a[5],H=a[9],q=a[13],W=a[2],F=a[6],w=a[10],I=a[14],j=a[3],J=a[7],nt=a[11],gt=a[15];return s[0]=r*T+o*U+l*W+c*j,s[4]=r*C+o*D+l*F+c*J,s[8]=r*S+o*H+l*w+c*nt,s[12]=r*R+o*q+l*I+c*gt,s[1]=h*T+d*U+u*W+p*j,s[5]=h*C+d*D+u*F+p*J,s[9]=h*S+d*H+u*w+p*nt,s[13]=h*R+d*q+u*I+p*gt,s[2]=_*T+M*U+g*W+f*j,s[6]=_*C+M*D+g*F+f*J,s[10]=_*S+M*H+g*w+f*nt,s[14]=_*R+M*q+g*I+f*gt,s[3]=m*T+v*U+y*W+A*j,s[7]=m*C+v*D+y*F+A*J,s[11]=m*S+v*H+y*w+A*nt,s[15]=m*R+v*q+y*I+A*gt,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[4],a=t[8],s=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],p=t[14],_=t[3],M=t[7],g=t[11],f=t[15],m=l*p-c*u,v=o*p-c*d,y=o*u-l*d,A=r*p-c*h,T=r*u-l*h,C=r*d-o*h;return n*(M*m-g*v+f*y)-i*(_*m-g*A+f*T)+a*(_*v-M*A+f*C)-s*(_*y-M*T+g*C)}transpose(){const t=this.elements;let n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){const a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=n,a[14]=i),this}invert(){const t=this.elements,n=t[0],i=t[1],a=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],p=t[11],_=t[12],M=t[13],g=t[14],f=t[15],m=n*o-i*r,v=n*l-a*r,y=n*c-s*r,A=i*l-a*o,T=i*c-s*o,C=a*c-s*l,S=h*M-d*_,R=h*g-u*_,U=h*f-p*_,D=d*g-u*M,H=d*f-p*M,q=u*f-p*g,W=m*q-v*H+y*D+A*U-T*R+C*S;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/W;return t[0]=(o*q-l*H+c*D)*F,t[1]=(a*H-i*q-s*D)*F,t[2]=(M*C-g*T+f*A)*F,t[3]=(u*T-d*C-p*A)*F,t[4]=(l*U-r*q-c*R)*F,t[5]=(n*q-a*U+s*R)*F,t[6]=(g*y-_*C-f*v)*F,t[7]=(h*C-u*y+p*v)*F,t[8]=(r*H-o*U+c*S)*F,t[9]=(i*U-n*H-s*S)*F,t[10]=(_*T-M*y+f*m)*F,t[11]=(d*y-h*T-p*m)*F,t[12]=(o*R-r*D-l*S)*F,t[13]=(n*D-i*R+a*S)*F,t[14]=(M*v-_*A-g*m)*F,t[15]=(h*A-d*v+u*m)*F,this}scale(t){const n=this.elements,i=t.x,a=t.y,s=t.z;return n[0]*=i,n[4]*=a,n[8]*=s,n[1]*=i,n[5]*=a,n[9]*=s,n[2]*=i,n[6]*=a,n[10]*=s,n[3]*=i,n[7]*=a,n[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,a))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){const n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){const i=Math.cos(n),a=Math.sin(n),s=1-i,r=t.x,o=t.y,l=t.z,c=s*r,h=s*o;return this.set(c*r+i,c*o-a*l,c*l+a*o,0,c*o+a*l,h*o+i,h*l-a*r,0,c*l-a*o,h*l+a*r,s*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,a,s,r){return this.set(1,i,s,0,t,1,r,0,n,a,1,0,0,0,0,1),this}compose(t,n,i){const a=this.elements,s=n._x,r=n._y,o=n._z,l=n._w,c=s+s,h=r+r,d=o+o,u=s*c,p=s*h,_=s*d,M=r*h,g=r*d,f=o*d,m=l*c,v=l*h,y=l*d,A=i.x,T=i.y,C=i.z;return a[0]=(1-(M+f))*A,a[1]=(p+y)*A,a[2]=(_-v)*A,a[3]=0,a[4]=(p-y)*T,a[5]=(1-(u+f))*T,a[6]=(g+m)*T,a[7]=0,a[8]=(_+v)*C,a[9]=(g-m)*C,a[10]=(1-(u+M))*C,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,n,i){const a=this.elements;t.x=a[12],t.y=a[13],t.z=a[14];const s=this.determinant();if(s===0)return i.set(1,1,1),n.identity(),this;let r=fr.set(a[0],a[1],a[2]).length();const o=fr.set(a[4],a[5],a[6]).length(),l=fr.set(a[8],a[9],a[10]).length();s<0&&(r=-r),Si.copy(this);const c=1/r,h=1/o,d=1/l;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=h,Si.elements[5]*=h,Si.elements[6]*=h,Si.elements[8]*=d,Si.elements[9]*=d,Si.elements[10]*=d,n.setFromRotationMatrix(Si),i.x=r,i.y=o,i.z=l,this}makePerspective(t,n,i,a,s,r,o=ji,l=!1){const c=this.elements,h=2*s/(n-t),d=2*s/(i-a),u=(n+t)/(n-t),p=(i+a)/(i-a);let _,M;if(l)_=s/(r-s),M=r*s/(r-s);else if(o===ji)_=-(r+s)/(r-s),M=-2*r*s/(r-s);else if(o===af)_=-r/(r-s),M=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,n,i,a,s,r,o=ji,l=!1){const c=this.elements,h=2/(n-t),d=2/(i-a),u=-(n+t)/(n-t),p=-(i+a)/(i-a);let _,M;if(l)_=1/(r-s),M=r/(r-s);else if(o===ji)_=-2/(r-s),M=-(r+s)/(r-s);else if(o===af)_=-1/(r-s),M=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=_,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const n=this.elements,i=t.elements;for(let a=0;a<16;a++)if(n[a]!==i[a])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}};lf.prototype.isMatrix4=!0;let Pe=lf;const fr=new P,Si=new Pe,BA=new P(0,0,0),HA=new P(1,1,1),La=new P,vc=new P,kn=new P,K_=new Pe,Q_=new _s;class $s{constructor(t=0,n=0,i=0,a=$s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,a=this._order){return this._x=t,this._y=n,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){const a=t.elements,s=a[0],r=a[4],o=a[8],l=a[1],c=a[5],h=a[9],d=a[2],u=a[6],p=a[10];switch(n){case"XYZ":this._y=Math.asin(jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-jt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-jt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return K_.makeRotationFromQuaternion(t),this.setFromRotationMatrix(K_,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Q_.setFromEuler(this),this.setFromQuaternion(Q_,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}$s.DEFAULT_ORDER="XYZ";class wg{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let GA=0;const J_=new P,hr=new _s,sa=new Pe,xc=new P,Fo=new P,VA=new P,XA=new _s,$_=new P(1,0,0),tv=new P(0,1,0),ev=new P(0,0,1),nv={type:"added"},kA={type:"removed"},dr={type:"childadded",child:null},Th={type:"childremoved",child:null};class Cn extends Ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:GA++}),this.uuid=Co(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Cn.DEFAULT_UP.clone();const t=new P,n=new $s,i=new _s,a=new P(1,1,1);function s(){i.setFromEuler(n,!1)}function r(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Pe},normalMatrix:{value:new Pt}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=Cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wg,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return hr.setFromAxisAngle(t,n),this.quaternion.multiply(hr),this}rotateOnWorldAxis(t,n){return hr.setFromAxisAngle(t,n),this.quaternion.premultiply(hr),this}rotateX(t){return this.rotateOnAxis($_,t)}rotateY(t){return this.rotateOnAxis(tv,t)}rotateZ(t){return this.rotateOnAxis(ev,t)}translateOnAxis(t,n){return J_.copy(t).applyQuaternion(this.quaternion),this.position.add(J_.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis($_,t)}translateY(t){return this.translateOnAxis(tv,t)}translateZ(t){return this.translateOnAxis(ev,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(sa.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?xc.copy(t):xc.set(t,n,i);const a=this.parent;this.updateWorldMatrix(!0,!1),Fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sa.lookAt(Fo,xc,this.up):sa.lookAt(xc,Fo,this.up),this.quaternion.setFromRotationMatrix(sa),a&&(sa.extractRotation(a.matrixWorld),hr.setFromRotationMatrix(sa),this.quaternion.premultiply(hr.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nv),dr.child=t,this.dispatchEvent(dr),dr.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(kA),Th.child=t,this.dispatchEvent(Th),Th.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),sa.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),sa.multiply(t.parent.matrixWorld)),t.applyMatrix4(sa),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nv),dr.child=t,this.dispatchEvent(dr),dr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,a=this.children.length;i<a;i++){const r=this.children[i].getObjectByProperty(t,n);if(r!==void 0)return r}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fo,t,VA),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fo,XA,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);const n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].traverseVisible(t)}traverseAncestors(t){const n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const n=t.x,i=t.y,a=t.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*a,s[13]+=i-s[1]*n-s[5]*i-s[9]*a,s[14]+=a-s[2]*n-s[6]*i-s[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const n=this.children;for(let i=0,a=n.length;i<a;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].updateWorldMatrix(!1,!0)}}toJSON(t){const n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),this.static!==!1&&(a.static=this.static),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(t.shapes,d)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));a.material=o}else a.material=s(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];a.animations.push(s(t.animations,l))}}if(n){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),d=r(t.shapes),u=r(t.skeletons),p=r(t.animations),_=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=a,i;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){const a=t.children[i];this.add(a.clone())}return this}}Cn.DEFAULT_UP=new P(0,1,0);Cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Sc extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const jA={type:"move"};class Ah{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Sc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Sc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Sc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const n=this._hand;if(n)for(const i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let a=null,s=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const M of t.hand.values()){const g=n.getJointPose(M,i),f=this._getHandJoint(c,M);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,_=.005;c.inputState.pinching&&u>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=n.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(a=n.getPose(t.targetRaySpace,i),a===null&&s!==null&&(a=s),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jA)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){const i=new Sc;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}}const TM={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oa={h:0,s:0,l:0},yc={h:0,s:0,l:0};function Rh(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}class Yt{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){const a=t;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=ci){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.colorSpaceToWorking(this,n),this}setRGB(t,n,i,a=Jt.workingColorSpace){return this.r=t,this.g=n,this.b=i,Jt.colorSpaceToWorking(this,a),this}setHSL(t,n,i,a=Jt.workingColorSpace){if(t=Ag(t,1),n=jt(n,0,1),i=jt(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,r=2*i-s;this.r=Rh(r,s,t+1/3),this.g=Rh(r,s,t),this.b=Rh(r,s,t-1/3)}return Jt.colorSpaceToWorking(this,a),this}setStyle(t,n=ci){function i(s){s!==void 0&&parseFloat(s)<1&&Rt("Color: Alpha component of "+t+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=a[1],o=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:Rt("Color: Unknown color model "+t)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(r===6)return this.setHex(parseInt(s,16),n);Rt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=ci){const i=TM[t.toLowerCase()];return i!==void 0?this.setHex(i,n):Rt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_a(t.r),this.g=_a(t.g),this.b=_a(t.b),this}copyLinearToSRGB(t){return this.r=$r(t.r),this.g=$r(t.g),this.b=$r(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ci){return Jt.workingToColorSpace(gn.copy(this),t),Math.round(jt(gn.r*255,0,255))*65536+Math.round(jt(gn.g*255,0,255))*256+Math.round(jt(gn.b*255,0,255))}getHexString(t=ci){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=Jt.workingColorSpace){Jt.workingToColorSpace(gn.copy(this),n);const i=gn.r,a=gn.g,s=gn.b,r=Math.max(i,a,s),o=Math.min(i,a,s);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const d=r-o;switch(c=h<=.5?d/(r+o):d/(2-r-o),r){case i:l=(a-s)/d+(a<s?6:0);break;case a:l=(s-i)/d+2;break;case s:l=(i-a)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,n=Jt.workingColorSpace){return Jt.workingToColorSpace(gn.copy(this),n),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=ci){Jt.workingToColorSpace(gn.copy(this),t);const n=gn.r,i=gn.g,a=gn.b;return t!==ci?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(t,n,i){return this.getHSL(Oa),this.setHSL(Oa.h+t,Oa.s+n,Oa.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(Oa),t.getHSL(yc);const i=pl(Oa.h,yc.h,n),a=pl(Oa.s,yc.s,n),s=pl(Oa.l,yc.l,n);return this.setHSL(i,a,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const n=this.r,i=this.g,a=this.b,s=t.elements;return this.r=s[0]*n+s[3]*i+s[6]*a,this.g=s[1]*n+s[4]*i+s[7]*a,this.b=s[2]*n+s[5]*i+s[8]*a,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const gn=new Yt;Yt.NAMES=TM;class Dg{constructor(t,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new Yt(t),this.density=n}clone(){return new Dg(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class YA extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $s,this.environmentIntensity=1,this.environmentRotation=new $s,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}const yi=new P,ra=new P,Ch=new P,oa=new P,pr=new P,mr=new P,iv=new P,wh=new P,Dh=new P,Nh=new P,Uh=new Be,Lh=new Be,Oh=new Be;class Ti{constructor(t=new P,n=new P,i=new P){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,a){a.subVectors(i,n),yi.subVectors(t,n),a.cross(yi);const s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(t,n,i,a,s){yi.subVectors(a,n),ra.subVectors(i,n),Ch.subVectors(t,n);const r=yi.dot(yi),o=yi.dot(ra),l=yi.dot(Ch),c=ra.dot(ra),h=ra.dot(Ch),d=r*c-o*o;if(d===0)return s.set(0,0,0),null;const u=1/d,p=(c*l-o*h)*u,_=(r*h-o*l)*u;return s.set(1-p-_,_,p)}static containsPoint(t,n,i,a){return this.getBarycoord(t,n,i,a,oa)===null?!1:oa.x>=0&&oa.y>=0&&oa.x+oa.y<=1}static getInterpolation(t,n,i,a,s,r,o,l){return this.getBarycoord(t,n,i,a,oa)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,oa.x),l.addScaledVector(r,oa.y),l.addScaledVector(o,oa.z),l)}static getInterpolatedAttribute(t,n,i,a,s,r){return Uh.setScalar(0),Lh.setScalar(0),Oh.setScalar(0),Uh.fromBufferAttribute(t,n),Lh.fromBufferAttribute(t,i),Oh.fromBufferAttribute(t,a),r.setScalar(0),r.addScaledVector(Uh,s.x),r.addScaledVector(Lh,s.y),r.addScaledVector(Oh,s.z),r}static isFrontFacing(t,n,i,a){return yi.subVectors(i,n),ra.subVectors(t,n),yi.cross(ra).dot(a)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,a){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,n,i,a){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yi.subVectors(this.c,this.b),ra.subVectors(this.a,this.b),yi.cross(ra).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ti.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return Ti.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,a,s){return Ti.getInterpolation(t,this.a,this.b,this.c,n,i,a,s)}containsPoint(t){return Ti.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ti.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){const i=this.a,a=this.b,s=this.c;let r,o;pr.subVectors(a,i),mr.subVectors(s,i),wh.subVectors(t,i);const l=pr.dot(wh),c=mr.dot(wh);if(l<=0&&c<=0)return n.copy(i);Dh.subVectors(t,a);const h=pr.dot(Dh),d=mr.dot(Dh);if(h>=0&&d<=h)return n.copy(a);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return r=l/(l-h),n.copy(i).addScaledVector(pr,r);Nh.subVectors(t,s);const p=pr.dot(Nh),_=mr.dot(Nh);if(_>=0&&p<=_)return n.copy(s);const M=p*c-l*_;if(M<=0&&c>=0&&_<=0)return o=c/(c-_),n.copy(i).addScaledVector(mr,o);const g=h*_-p*d;if(g<=0&&d-h>=0&&p-_>=0)return iv.subVectors(s,a),o=(d-h)/(d-h+(p-_)),n.copy(a).addScaledVector(iv,o);const f=1/(g+M+u);return r=M*f,o=u*f,n.copy(i).addScaledVector(pr,r).addScaledVector(mr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Yl{constructor(t=new P(1/0,1/0,1/0),n=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Mi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Mi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){const i=Mi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,Mi):Mi.fromBufferAttribute(s,r),Mi.applyMatrix4(t.matrixWorld),this.expandByPoint(Mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mc.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Mc.copy(i.boundingBox)),Mc.applyMatrix4(t.matrixWorld),this.union(Mc)}const a=t.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mi),Mi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bo),Ec.subVectors(this.max,Bo),gr.subVectors(t.a,Bo),_r.subVectors(t.b,Bo),vr.subVectors(t.c,Bo),Pa.subVectors(_r,gr),Ia.subVectors(vr,_r),bs.subVectors(gr,vr);let n=[0,-Pa.z,Pa.y,0,-Ia.z,Ia.y,0,-bs.z,bs.y,Pa.z,0,-Pa.x,Ia.z,0,-Ia.x,bs.z,0,-bs.x,-Pa.y,Pa.x,0,-Ia.y,Ia.x,0,-bs.y,bs.x,0];return!Ph(n,gr,_r,vr,Ec)||(n=[1,0,0,0,1,0,0,0,1],!Ph(n,gr,_r,vr,Ec))?!1:(bc.crossVectors(Pa,Ia),n=[bc.x,bc.y,bc.z],Ph(n,gr,_r,vr,Ec))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(la[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),la[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),la[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),la[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),la[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),la[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),la[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),la[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(la),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const la=[new P,new P,new P,new P,new P,new P,new P,new P],Mi=new P,Mc=new Yl,gr=new P,_r=new P,vr=new P,Pa=new P,Ia=new P,bs=new P,Bo=new P,Ec=new P,bc=new P,Ts=new P;function Ph(e,t,n,i,a){for(let s=0,r=e.length-3;s<=r;s+=3){Ts.fromArray(e,s);const o=a.x*Math.abs(Ts.x)+a.y*Math.abs(Ts.y)+a.z*Math.abs(Ts.z),l=t.dot(Ts),c=n.dot(Ts),h=i.dot(Ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Ge=new P,Tc=new At;let qA=0;class Ki extends Ss{constructor(t,n,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qA++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=V_,this.updateRanges=[],this.gpuType=ki,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[t+a]=n.array[i+a];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Tc.fromBufferAttribute(this,n),Tc.applyMatrix3(t),this.setXY(n,Tc.x,Tc.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Ge.fromBufferAttribute(this,n),Ge.applyMatrix3(t),this.setXYZ(n,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)Ge.fromBufferAttribute(this,n),Ge.applyMatrix4(t),this.setXYZ(n,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)Ge.fromBufferAttribute(this,n),Ge.applyNormalMatrix(t),this.setXYZ(n,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)Ge.fromBufferAttribute(this,n),Ge.transformDirection(t),this.setXYZ(n,Ge.x,Ge.y,Ge.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=Rr(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=Mn(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=Rr(n,this.array)),n}setX(t,n){return this.normalized&&(n=Mn(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=Rr(n,this.array)),n}setY(t,n){return this.normalized&&(n=Mn(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=Rr(n,this.array)),n}setZ(t,n){return this.normalized&&(n=Mn(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=Rr(n,this.array)),n}setW(t,n){return this.normalized&&(n=Mn(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=Mn(n,this.array),i=Mn(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,a){return t*=this.itemSize,this.normalized&&(n=Mn(n,this.array),i=Mn(i,this.array),a=Mn(a,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=a,this}setXYZW(t,n,i,a,s){return t*=this.itemSize,this.normalized&&(n=Mn(n,this.array),i=Mn(i,this.array),a=Mn(a,this.array),s=Mn(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=a,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==V_&&(t.usage=this.usage),t}dispose(){this.dispatchEvent({type:"dispose"})}}class AM extends Ki{constructor(t,n,i){super(new Uint16Array(t),n,i)}}class RM extends Ki{constructor(t,n,i){super(new Uint32Array(t),n,i)}}class Bn extends Ki{constructor(t,n,i){super(new Float32Array(t),n,i)}}const WA=new Yl,Ho=new P,Ih=new P;class ql{constructor(t=new P,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){const i=this.center;n!==void 0?i.copy(n):WA.setFromPoints(t).getCenter(i);let a=0;for(let s=0,r=t.length;s<r;s++)a=Math.max(a,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(a),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){const i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ho.subVectors(t,this.center);const n=Ho.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),a=(i-this.radius)*.5;this.center.addScaledVector(Ho,a/i),this.radius+=a}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ih.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ho.copy(t.center).add(Ih)),this.expandByPoint(Ho.copy(t.center).sub(Ih))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let ZA=0;const ri=new Pe,zh=new Cn,xr=new P,jn=new Yl,Go=new Yl,$e=new P;class ii extends Ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ZA++}),this.uuid=Co(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(dA(t)?RM:AM)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Pt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ri.makeRotationFromQuaternion(t),this.applyMatrix4(ri),this}rotateX(t){return ri.makeRotationX(t),this.applyMatrix4(ri),this}rotateY(t){return ri.makeRotationY(t),this.applyMatrix4(ri),this}rotateZ(t){return ri.makeRotationZ(t),this.applyMatrix4(ri),this}translate(t,n,i){return ri.makeTranslation(t,n,i),this.applyMatrix4(ri),this}scale(t,n,i){return ri.makeScale(t,n,i),this.applyMatrix4(ri),this}lookAt(t){return zh.lookAt(t),zh.updateMatrix(),this.applyMatrix4(zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(t){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let a=0,s=t.length;a<s;a++){const r=t[a];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Bn(i,3))}else{const i=Math.min(t.length,n.count);for(let a=0;a<i;a++){const s=t[a];n.setXYZ(a,s.x,s.y,s.z||0)}t.length>n.count&&Rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yl);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,a=n.length;i<a;i++){const s=n[i];jn.setFromBufferAttribute(s),this.morphTargetsRelative?($e.addVectors(this.boundingBox.min,jn.min),this.boundingBox.expandByPoint($e),$e.addVectors(this.boundingBox.max,jn.max),this.boundingBox.expandByPoint($e)):(this.boundingBox.expandByPoint(jn.min),this.boundingBox.expandByPoint(jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ql);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const i=this.boundingSphere.center;if(jn.setFromBufferAttribute(t),n)for(let s=0,r=n.length;s<r;s++){const o=n[s];Go.setFromBufferAttribute(o),this.morphTargetsRelative?($e.addVectors(jn.min,Go.min),jn.expandByPoint($e),$e.addVectors(jn.max,Go.max),jn.expandByPoint($e)):(jn.expandByPoint(Go.min),jn.expandByPoint(Go.max))}jn.getCenter(i);let a=0;for(let s=0,r=t.count;s<r;s++)$e.fromBufferAttribute(t,s),a=Math.max(a,i.distanceToSquared($e));if(n)for(let s=0,r=n.length;s<r;s++){const o=n[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)$e.fromBufferAttribute(o,c),l&&(xr.fromBufferAttribute(t,c),$e.add(xr)),a=Math.max(a,i.distanceToSquared($e))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,a=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ki(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let S=0;S<i.count;S++)o[S]=new P,l[S]=new P;const c=new P,h=new P,d=new P,u=new At,p=new At,_=new At,M=new P,g=new P;function f(S,R,U){c.fromBufferAttribute(i,S),h.fromBufferAttribute(i,R),d.fromBufferAttribute(i,U),u.fromBufferAttribute(s,S),p.fromBufferAttribute(s,R),_.fromBufferAttribute(s,U),h.sub(c),d.sub(c),p.sub(u),_.sub(u);const D=1/(p.x*_.y-_.x*p.y);isFinite(D)&&(M.copy(h).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(D),g.copy(d).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(D),o[S].add(M),o[R].add(M),o[U].add(M),l[S].add(g),l[R].add(g),l[U].add(g))}let m=this.groups;m.length===0&&(m=[{start:0,count:t.count}]);for(let S=0,R=m.length;S<R;++S){const U=m[S],D=U.start,H=U.count;for(let q=D,W=D+H;q<W;q+=3)f(t.getX(q+0),t.getX(q+1),t.getX(q+2))}const v=new P,y=new P,A=new P,T=new P;function C(S){A.fromBufferAttribute(a,S),T.copy(A);const R=o[S];v.copy(R),v.sub(A.multiplyScalar(A.dot(R))).normalize(),y.crossVectors(T,R);const D=y.dot(l[S])<0?-1:1;r.setXYZW(S,v.x,v.y,v.z,D)}for(let S=0,R=m.length;S<R;++S){const U=m[S],D=U.start,H=U.count;for(let q=D,W=D+H;q<W;q+=3)C(t.getX(q+0)),C(t.getX(q+1)),C(t.getX(q+2))}}computeVertexNormals(){const t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ki(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);const a=new P,s=new P,r=new P,o=new P,l=new P,c=new P,h=new P,d=new P;if(t)for(let u=0,p=t.count;u<p;u+=3){const _=t.getX(u+0),M=t.getX(u+1),g=t.getX(u+2);a.fromBufferAttribute(n,_),s.fromBufferAttribute(n,M),r.fromBufferAttribute(n,g),h.subVectors(r,s),d.subVectors(a,s),h.cross(d),o.fromBufferAttribute(i,_),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=n.count;u<p;u+=3)a.fromBufferAttribute(n,u+0),s.fromBufferAttribute(n,u+1),r.fromBufferAttribute(n,u+2),h.subVectors(r,s),d.subVectors(a,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)$e.fromBufferAttribute(t,n),$e.normalize(),t.setXYZ(n,$e.x,$e.y,$e.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let p=0,_=0;for(let M=0,g=l.length;M<g;M++){o.isInterleavedBufferAttribute?p=l[M]*o.data.stride+o.offset:p=l[M]*h;for(let f=0;f<h;f++)u[_++]=c[p++]}return new Ki(u,h,d)}if(this.index===null)return Rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new ii,i=this.index.array,a=this.attributes;for(const o in a){const l=a[o],c=t(l,i);n.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],p=t(u,i);l.push(p)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const a={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const p=c[d];h.push(p.toJSON(t.data))}h.length>0&&(a[l]=h,s=!0)}s&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const a=t.attributes;for(const c in a){const h=a[c];this.setAttribute(c,h.clone(n))}const s=t.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let KA=0;class wo extends Ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:KA++}),this.uuid=Co(),this.name="",this.type="Material",this.blending=Jr,this.side=gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hp,this.blendDst=dp,this.blendEquation=Ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=G_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cr,this.stencilZFail=cr,this.stencilZPass=cr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const n in t){const i=t[n];if(i===void 0){Rt(`Material: parameter '${n}' has value of undefined.`);continue}const a=this[n];if(a===void 0){Rt(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[n]=i}}toJSON(t){const n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Jr&&(i.blending=this.blending),this.side!==gs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==hp&&(i.blendSrc=this.blendSrc),this.blendDst!==dp&&(i.blendDst=this.blendDst),this.blendEquation!==Ns&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==po&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==G_&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==cr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==cr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(s){const r=[];for(const o in s){const l=s[o];delete l.metadata,r.push(l)}return r}if(n){const s=a(t.textures),r=a(t.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const n=t.clippingPlanes;let i=null;if(n!==null){const a=n.length;i=new Array(a);for(let s=0;s!==a;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const ca=new P,Fh=new P,Ac=new P,za=new P,Bh=new P,Rc=new P,Hh=new P;class Wl{constructor(t=new P,n=new P(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ca)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const n=ca.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(ca.copy(this.origin).addScaledVector(this.direction,n),ca.distanceToSquared(t))}distanceSqToSegment(t,n,i,a){Fh.copy(t).add(n).multiplyScalar(.5),Ac.copy(n).sub(t).normalize(),za.copy(this.origin).sub(Fh);const s=t.distanceTo(n)*.5,r=-this.direction.dot(Ac),o=za.dot(this.direction),l=-za.dot(Ac),c=za.lengthSq(),h=Math.abs(1-r*r);let d,u,p,_;if(h>0)if(d=r*l-o,u=r*o-l,_=s*h,d>=0)if(u>=-_)if(u<=_){const M=1/h;d*=M,u*=M,p=d*(d+r*u+2*o)+u*(r*d+u+2*l)+c}else u=s,d=Math.max(0,-(r*u+o)),p=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(r*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-_?(d=Math.max(0,-(-r*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c):u<=_?(d=0,u=Math.min(Math.max(-s,-l),s),p=u*(u+2*l)+c):(d=Math.max(0,-(r*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),p=-d*d+u*(u+2*l)+c);else u=r>0?-s:s,d=Math.max(0,-(r*u+o)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),a&&a.copy(Fh).addScaledVector(Ac,u),p}intersectSphere(t,n){ca.subVectors(t.center,this.origin);const i=ca.dot(this.direction),a=ca.dot(ca)-i*i,s=t.radius*t.radius;if(a>s)return null;const r=Math.sqrt(s-a),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){const i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){const n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,a,s,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,a=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,a=(t.min.x-u.x)*c),h>=0?(s=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),i>r||s>a||((s>i||isNaN(i))&&(i=s),(r<a||isNaN(a))&&(a=r),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>a)||((o>i||i!==i)&&(i=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(i>=0?i:a,n)}intersectsBox(t){return this.intersectBox(t,ca)!==null}intersectTriangle(t,n,i,a,s){Bh.subVectors(n,t),Rc.subVectors(i,t),Hh.crossVectors(Bh,Rc);let r=this.direction.dot(Hh),o;if(r>0){if(a)return null;o=1}else if(r<0)o=-1,r=-r;else return null;za.subVectors(this.origin,t);const l=o*this.direction.dot(Rc.crossVectors(za,Rc));if(l<0)return null;const c=o*this.direction.dot(Bh.cross(za));if(c<0||l+c>r)return null;const h=-o*za.dot(Hh);return h<0?null:this.at(h/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ng extends wo{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $s,this.combine=pM,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const av=new Pe,As=new Wl,Cc=new ql,sv=new P,wc=new P,Dc=new P,Nc=new P,Gh=new P,Uc=new P,rv=new P,Lc=new P;class $i extends Cn{constructor(t=new ii,n=new Ng){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const a=n[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,n){const i=this.geometry,a=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;n.fromBufferAttribute(a,t);const o=this.morphTargetInfluences;if(s&&o){Uc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],d=s[l];h!==0&&(Gh.fromBufferAttribute(d,t),r?Uc.addScaledVector(Gh,h):Uc.addScaledVector(Gh.sub(n),h))}n.add(Uc)}return n}raycast(t,n){const i=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Cc.copy(i.boundingSphere),Cc.applyMatrix4(s),As.copy(t.ray).recast(t.near),!(Cc.containsPoint(As.origin)===!1&&(As.intersectSphere(Cc,sv)===null||As.origin.distanceToSquared(sv)>(t.far-t.near)**2))&&(av.copy(s).invert(),As.copy(t.ray).applyMatrix4(av),!(i.boundingBox!==null&&As.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,As)))}_computeIntersections(t,n,i){let a;const s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(r))for(let _=0,M=u.length;_<M;_++){const g=u[_],f=r[g.materialIndex],m=Math.max(g.start,p.start),v=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let y=m,A=v;y<A;y+=3){const T=o.getX(y),C=o.getX(y+1),S=o.getX(y+2);a=Oc(this,f,t,i,c,h,d,T,C,S),a&&(a.faceIndex=Math.floor(y/3),a.face.materialIndex=g.materialIndex,n.push(a))}}else{const _=Math.max(0,p.start),M=Math.min(o.count,p.start+p.count);for(let g=_,f=M;g<f;g+=3){const m=o.getX(g),v=o.getX(g+1),y=o.getX(g+2);a=Oc(this,r,t,i,c,h,d,m,v,y),a&&(a.faceIndex=Math.floor(g/3),n.push(a))}}else if(l!==void 0)if(Array.isArray(r))for(let _=0,M=u.length;_<M;_++){const g=u[_],f=r[g.materialIndex],m=Math.max(g.start,p.start),v=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let y=m,A=v;y<A;y+=3){const T=y,C=y+1,S=y+2;a=Oc(this,f,t,i,c,h,d,T,C,S),a&&(a.faceIndex=Math.floor(y/3),a.face.materialIndex=g.materialIndex,n.push(a))}}else{const _=Math.max(0,p.start),M=Math.min(l.count,p.start+p.count);for(let g=_,f=M;g<f;g+=3){const m=g,v=g+1,y=g+2;a=Oc(this,r,t,i,c,h,d,m,v,y),a&&(a.faceIndex=Math.floor(g/3),n.push(a))}}}}function QA(e,t,n,i,a,s,r,o){let l;if(t.side===zn?l=i.intersectTriangle(r,s,a,!0,o):l=i.intersectTriangle(a,s,r,t.side===gs,o),l===null)return null;Lc.copy(o),Lc.applyMatrix4(e.matrixWorld);const c=n.ray.origin.distanceTo(Lc);return c<n.near||c>n.far?null:{distance:c,point:Lc.clone(),object:e}}function Oc(e,t,n,i,a,s,r,o,l,c){e.getVertexPosition(o,wc),e.getVertexPosition(l,Dc),e.getVertexPosition(c,Nc);const h=QA(e,t,n,i,wc,Dc,Nc,rv);if(h){const d=new P;Ti.getBarycoord(rv,wc,Dc,Nc,d),a&&(h.uv=Ti.getInterpolatedAttribute(a,o,l,c,d,new At)),s&&(h.uv1=Ti.getInterpolatedAttribute(s,o,l,c,d,new At)),r&&(h.normal=Ti.getInterpolatedAttribute(r,o,l,c,d,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new P,materialIndex:0};Ti.getNormal(wc,Dc,Nc,u.normal),h.face=u,h.barycoord=d}return h}class JA extends An{constructor(t=null,n=1,i=1,a,s,r,o,l,c=ln,h=ln,d,u){super(null,r,o,l,c,h,a,s,d,u),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Vh=new P,$A=new P,tR=new Pt;class fa{constructor(t=new P(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,a){return this.normal.set(t,n,i),this.constant=a,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){const a=Vh.subVectors(i,n).cross($A.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(a,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,i=!0){const a=t.delta(Vh),s=this.normal.dot(a);if(s===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(r<0||r>1)?null:n.copy(t.start).addScaledVector(a,r)}intersectsLine(t){const n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){const i=n||tR.getNormalMatrix(t),a=this.coplanarPoint(Vh).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Rs=new ql,eR=new At(.5,.5),Pc=new P;class CM{constructor(t=new fa,n=new fa,i=new fa,a=new fa,s=new fa,r=new fa){this.planes=[t,n,i,a,s,r]}set(t,n,i,a,s,r){const o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(a),o[4].copy(s),o[5].copy(r),this}copy(t){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=ji,i=!1){const a=this.planes,s=t.elements,r=s[0],o=s[1],l=s[2],c=s[3],h=s[4],d=s[5],u=s[6],p=s[7],_=s[8],M=s[9],g=s[10],f=s[11],m=s[12],v=s[13],y=s[14],A=s[15];if(a[0].setComponents(c-r,p-h,f-_,A-m).normalize(),a[1].setComponents(c+r,p+h,f+_,A+m).normalize(),a[2].setComponents(c+o,p+d,f+M,A+v).normalize(),a[3].setComponents(c-o,p-d,f-M,A-v).normalize(),i)a[4].setComponents(l,u,g,y).normalize(),a[5].setComponents(c-l,p-u,f-g,A-y).normalize();else if(a[4].setComponents(c-l,p-u,f-g,A-y).normalize(),n===ji)a[5].setComponents(c+l,p+u,f+g,A+y).normalize();else if(n===af)a[5].setComponents(l,u,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Rs.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(t){Rs.center.set(0,0,0);const n=eR.distanceTo(t.center);return Rs.radius=.7071067811865476+n,Rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(t){const n=this.planes,i=t.center,a=-t.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<a)return!1;return!0}intersectsBox(t){const n=this.planes;for(let i=0;i<6;i++){const a=n[i];if(Pc.x=a.normal.x>0?t.max.x:t.min.x,Pc.y=a.normal.y>0?t.max.y:t.min.y,Pc.z=a.normal.z>0?t.max.z:t.min.z,a.distanceToPoint(Pc)<0)return!1}return!0}containsPoint(t){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class nR extends wo{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const rf=new P,of=new P,ov=new Pe,Vo=new Wl,Ic=new ql,Xh=new P,lv=new P;class iR extends Cn{constructor(t=new ii,n=new nR){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const n=t.attributes.position,i=[0];for(let a=1,s=n.count;a<s;a++)rf.fromBufferAttribute(n,a-1),of.fromBufferAttribute(n,a),i[a]=i[a-1],i[a]+=rf.distanceTo(of);t.setAttribute("lineDistance",new Bn(i,1))}else Rt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,n){const i=this.geometry,a=this.matrixWorld,s=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ic.copy(i.boundingSphere),Ic.applyMatrix4(a),Ic.radius+=s,t.ray.intersectsSphere(Ic)===!1)return;ov.copy(a).invert(),Vo.copy(t.ray).applyMatrix4(ov);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){const p=Math.max(0,r.start),_=Math.min(h.count,r.start+r.count);for(let M=p,g=_-1;M<g;M+=c){const f=h.getX(M),m=h.getX(M+1),v=zc(this,t,Vo,l,f,m,M);v&&n.push(v)}if(this.isLineLoop){const M=h.getX(_-1),g=h.getX(p),f=zc(this,t,Vo,l,M,g,_-1);f&&n.push(f)}}else{const p=Math.max(0,r.start),_=Math.min(u.count,r.start+r.count);for(let M=p,g=_-1;M<g;M+=c){const f=zc(this,t,Vo,l,M,M+1,M);f&&n.push(f)}if(this.isLineLoop){const M=zc(this,t,Vo,l,_-1,p,_-1);M&&n.push(M)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const a=n[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function zc(e,t,n,i,a,s,r){const o=e.geometry.attributes.position;if(rf.fromBufferAttribute(o,a),of.fromBufferAttribute(o,s),n.distanceSqToSegment(rf,of,Xh,lv)>i)return;Xh.applyMatrix4(e.matrixWorld);const c=t.ray.origin.distanceTo(Xh);if(!(c<t.near||c>t.far))return{distance:c,point:lv.clone().applyMatrix4(e.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:e}}const cv=new P,uv=new P;class aR extends iR{constructor(t,n){super(t,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const n=t.attributes.position,i=[];for(let a=0,s=n.count;a<s;a+=2)cv.fromBufferAttribute(n,a),uv.fromBufferAttribute(n,a+1),i[a]=a===0?0:i[a-1],i[a+1]=i[a]+cv.distanceTo(uv);t.setAttribute("lineDistance",new Bn(i,1))}else Rt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class sR extends wo{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const fv=new Pe,tm=new Wl,Fc=new ql,Bc=new P;class rR extends Cn{constructor(t=new ii,n=new sR){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){const i=this.geometry,a=this.matrixWorld,s=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fc.copy(i.boundingSphere),Fc.applyMatrix4(a),Fc.radius+=s,t.ray.intersectsSphere(Fc)===!1)return;fv.copy(a).invert(),tm.copy(t.ray).applyMatrix4(fv);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){const u=Math.max(0,r.start),p=Math.min(c.count,r.start+r.count);for(let _=u,M=p;_<M;_++){const g=c.getX(_);Bc.fromBufferAttribute(d,g),hv(Bc,g,l,a,t,n,this)}}else{const u=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let _=u,M=p;_<M;_++)Bc.fromBufferAttribute(d,_),hv(Bc,_,l,a,t,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const a=n[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function hv(e,t,n,i,a,s,r){const o=tm.distanceSqToPoint(e);if(o<n){const l=new P;tm.closestPointToPoint(e,l),l.applyMatrix4(i);const c=a.ray.origin.distanceTo(l);if(c<a.near||c>a.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class wM extends An{constructor(t=[],n=Qs,i,a,s,r,o,l,c,h){super(t,n,i,a,s,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class go extends An{constructor(t,n,i=Ji,a,s,r,o=ln,l=ln,c,h=ba,d=1){if(h!==ba&&h!==Is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:n,depth:d};super(u,a,s,r,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Cg(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class oR extends go{constructor(t,n=Ji,i=Qs,a,s,r=ln,o=ln,l,c=ba){const h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,n,i,a,s,r,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class DM extends An{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Zl extends ii{constructor(t=1,n=1,i=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:a,heightSegments:s,depthSegments:r};const o=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],h=[],d=[];let u=0,p=0;_("z","y","x",-1,-1,i,n,t,r,s,0),_("z","y","x",1,-1,i,n,-t,r,s,1),_("x","z","y",1,1,t,i,n,a,r,2),_("x","z","y",1,-1,t,i,-n,a,r,3),_("x","y","z",1,-1,t,n,i,a,s,4),_("x","y","z",-1,-1,t,n,-i,a,s,5),this.setIndex(l),this.setAttribute("position",new Bn(c,3)),this.setAttribute("normal",new Bn(h,3)),this.setAttribute("uv",new Bn(d,2));function _(M,g,f,m,v,y,A,T,C,S,R){const U=y/C,D=A/S,H=y/2,q=A/2,W=T/2,F=C+1,w=S+1;let I=0,j=0;const J=new P;for(let nt=0;nt<w;nt++){const gt=nt*D-q;for(let yt=0;yt<F;yt++){const Ht=yt*U-H;J[M]=Ht*m,J[g]=gt*v,J[f]=W,c.push(J.x,J.y,J.z),J[M]=0,J[g]=0,J[f]=T>0?1:-1,h.push(J.x,J.y,J.z),d.push(yt/C),d.push(1-nt/S),I+=1}}for(let nt=0;nt<S;nt++)for(let gt=0;gt<C;gt++){const yt=u+gt+F*nt,Ht=u+gt+F*(nt+1),Vt=u+(gt+1)+F*(nt+1),Nt=u+(gt+1)+F*nt;l.push(yt,Ht,Nt),l.push(Ht,Vt,Nt),j+=6}o.addGroup(p,j,R),p+=j,u+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zl(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Uf extends ii{constructor(t=1,n=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:a};const s=t/2,r=n/2,o=Math.floor(i),l=Math.floor(a),c=o+1,h=l+1,d=t/o,u=n/l,p=[],_=[],M=[],g=[];for(let f=0;f<h;f++){const m=f*u-r;for(let v=0;v<c;v++){const y=v*d-s;_.push(y,-m,0),M.push(0,0,1),g.push(v/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let m=0;m<o;m++){const v=m+c*f,y=m+c*(f+1),A=m+1+c*(f+1),T=m+1+c*f;p.push(v,y,T),p.push(y,A,T)}this.setIndex(p),this.setAttribute("position",new Bn(_,3)),this.setAttribute("normal",new Bn(M,3)),this.setAttribute("uv",new Bn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Uf(t.width,t.height,t.widthSegments,t.heightSegments)}}function _o(e){const t={};for(const n in e){t[n]={};for(const i in e[n]){const a=e[n][i];if(dv(a))a.isRenderTargetTexture?(Rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=a.clone();else if(Array.isArray(a))if(dv(a[0])){const s=[];for(let r=0,o=a.length;r<o;r++)s[r]=a[r].clone();t[n][i]=s}else t[n][i]=a.slice();else t[n][i]=a}}return t}function En(e){const t={};for(let n=0;n<e.length;n++){const i=_o(e[n]);for(const a in i)t[a]=i[a]}return t}function dv(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function lR(e){const t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function NM(e){const t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}const vo={clone:_o,merge:En};var cR=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uR=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class cn extends wo{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cR,this.fragmentShader=uR,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_o(t.uniforms),this.uniformsGroups=lR(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(const a in this.uniforms){const r=this.uniforms[a].value;r&&r.isTexture?n.uniforms[a]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?n.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?n.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?n.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?n.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?n.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?n.uniforms[a]={type:"m4",value:r.toArray()}:n.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class UM extends cn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class fR extends wo{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sA,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class hR extends wo{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Hc=new P,Gc=new _s,Pi=new P;class LM extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=ji,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Hc,Gc,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hc,Gc,Pi.set(1,1,1)).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorld.decompose(Hc,Gc,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hc,Gc,Pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Fa=new P,pv=new At,mv=new At;class hi extends LM{constructor(t=50,n=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const n=.5*this.getFilmHeight()/t;this.fov=Ll*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(dl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ll*2*Math.atan(Math.tan(dl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Fa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fa.x,Fa.y).multiplyScalar(-t/Fa.z),Fa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fa.x,Fa.y).multiplyScalar(-t/Fa.z)}getViewSize(t,n){return this.getViewBounds(t,pv,mv),n.subVectors(mv,pv)}setViewOffset(t,n,i,a,s,r){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let n=t*Math.tan(dl*.5*this.fov)/this.zoom,i=2*n,a=this.aspect*i,s=-.5*a;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*a/l,n-=r.offsetY*i/c,a*=r.width/l,i*=r.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class Ug extends LM{constructor(t=-1,n=1,i=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let s=i-t,r=i+t,o=a+n,l=a-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}const Sr=-90,yr=1;class dR extends Cn{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new hi(Sr,yr,t,n);a.layers=this.layers,this.add(a);const s=new hi(Sr,yr,t,n);s.layers=this.layers,this.add(s);const r=new hi(Sr,yr,t,n);r.layers=this.layers,this.add(r);const o=new hi(Sr,yr,t,n);o.layers=this.layers,this.add(o);const l=new hi(Sr,yr,t,n);l.layers=this.layers,this.add(l);const c=new hi(Sr,yr,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,n=this.children.concat(),[i,a,s,r,o,l]=n;for(const c of n)this.remove(c);if(t===ji)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===af)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const M=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,a),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,s),t.setRenderTarget(i,1,a),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,r),t.setRenderTarget(i,2,a),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,o),t.setRenderTarget(i,3,a),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),t.setRenderTarget(i,4,a),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),i.texture.generateMipmaps=M,t.setRenderTarget(i,5,a),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,h),t.setRenderTarget(d,u,p),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class pR extends hi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class mR{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=gR.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function gR(){this._document.hidden===!1&&this.reset()}const gv=new Pe;class _R{constructor(t,n,i=0,a=1/0){this.ray=new Wl(t,n),this.near=i,this.far=a,this.camera=null,this.layers=new wg,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,n){this.ray.set(t,n)}setFromCamera(t,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):te("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(t){return gv.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gv),this}intersectObject(t,n=!0,i=[]){return em(t,this,i,n),i.sort(_v),i}intersectObjects(t,n=!0,i=[]){for(let a=0,s=t.length;a<s;a++)em(t[a],this,i,n);return i.sort(_v),i}}function _v(e,t){return e.distance-t.distance}function em(e,t,n,i){let a=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(a=!1),a===!0&&i===!0){const s=e.children;for(let r=0,o=s.length;r<o;r++)em(s[r],t,n,!0)}}class vv{constructor(t=1,n=0,i=0){this.radius=t,this.phi=n,this.theta=i}set(t,n,i){return this.radius=t,this.phi=n,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=jt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,n,i){return this.radius=Math.sqrt(t*t+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(jt(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const Hg=class Hg{constructor(t,n,i,a){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,i,a)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let i=0;i<4;i++)this.elements[i]=t[i+n];return this}set(t,n,i,a){const s=this.elements;return s[0]=t,s[2]=n,s[1]=i,s[3]=a,this}};Hg.prototype.isMatrix2=!0;let xv=Hg;class vR extends Ss{constructor(t,n=null){super(),this.object=t,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){Rt("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Sv(e,t,n,i){const a=xR(i);switch(n){case SM:return e*t;case MM:return e*t/a.components*a.byteLength;case yg:return e*t/a.components*a.byteLength;case Js:return e*t*2/a.components*a.byteLength;case Mg:return e*t*2/a.components*a.byteLength;case yM:return e*t*3/a.components*a.byteLength;case Ri:return e*t*4/a.components*a.byteLength;case Eg:return e*t*4/a.components*a.byteLength;case gu:case _u:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case vu:case xu:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case bp:case Ap:return Math.max(e,16)*Math.max(t,8)/4;case Ep:case Tp:return Math.max(e,8)*Math.max(t,8)/2;case Rp:case Cp:case Dp:case Np:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case wp:case $u:case Up:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Lp:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Op:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Pp:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Ip:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case zp:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Fp:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Bp:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Hp:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Gp:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Vp:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Xp:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case kp:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case jp:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Yp:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case qp:case Wp:case Zp:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Kp:case Qp:return Math.ceil(e/4)*Math.ceil(t/4)*8;case tf:case Jp:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function xR(e){switch(e){case gi:case gM:return{byteLength:1,components:1};case Nl:case _M:case Fn:return{byteLength:2,components:1};case xg:case Sg:return{byteLength:2,components:4};case Ji:case vg:case ki:return{byteLength:4,components:1};case vM:case xM:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ug}}));typeof window<"u"&&(window.__THREE__?Rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ug);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function OM(){let e=null,t=!1,n=null,i=null;function a(s,r){n(s,r),i=e.requestAnimationFrame(a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(i=e.requestAnimationFrame(a),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){n=s},setContext:function(s){e=s}}}function SR(e){const t=new WeakMap;function n(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=e.createBuffer();e.bindBuffer(l,u),e.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=e.HALF_FLOAT:p=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=e.SHORT;else if(c instanceof Uint32Array)p=e.UNSIGNED_INT;else if(c instanceof Int32Array)p=e.INT;else if(c instanceof Int8Array)p=e.BYTE;else if(c instanceof Uint8Array)p=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const h=l.array,d=l.updateRanges;if(e.bindBuffer(c,o),d.length===0)e.bufferSubData(c,0,h);else{d.sort((p,_)=>p.start-_.start);let u=0;for(let p=1;p<d.length;p++){const _=d[u],M=d[p];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++u,d[u]=M)}d.length=u+1;for(let p=0,_=d.length;p<_;p++){const M=d[p];e.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:a,remove:s,update:r}}var yR=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,MR=`#ifdef USE_ALPHAHASH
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
#endif`,ER=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bR=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,TR=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,AR=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,RR=`#ifdef USE_AOMAP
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
#endif`,CR=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wR=`#ifdef USE_BATCHING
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
#endif`,DR=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,NR=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,UR=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,LR=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,OR=`#ifdef USE_IRIDESCENCE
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
#endif`,PR=`#ifdef USE_BUMPMAP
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
#endif`,IR=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zR=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,FR=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,BR=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,HR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,GR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,VR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,XR=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,kR=`#define PI 3.141592653589793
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
} // validated`,jR=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,YR=`vec3 transformedNormal = objectNormal;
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
#endif`,qR=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,WR=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ZR=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,KR=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,QR="gl_FragColor = linearToOutputTexel( gl_FragColor );",JR=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$R=`#ifdef USE_ENVMAP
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
#endif`,tC=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,eC=`#ifdef USE_ENVMAP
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
#endif`,nC=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,iC=`#ifdef USE_ENVMAP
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
#endif`,aC=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sC=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rC=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,oC=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lC=`#ifdef USE_GRADIENTMAP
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
}`,cC=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uC=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hC=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,dC=`#ifdef USE_ENVMAP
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
#endif`,pC=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mC=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gC=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_C=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vC=`PhysicalMaterial material;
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
#endif`,xC=`uniform sampler2D dfgLUT;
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
}`,SC=`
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
#endif`,yC=`#if defined( RE_IndirectDiffuse )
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
#endif`,MC=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,EC=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,bC=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,TC=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,AC=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,RC=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,CC=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wC=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,DC=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,NC=`#if defined( USE_POINTS_UV )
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
#endif`,UC=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,LC=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,OC=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,PC=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,IC=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zC=`#ifdef USE_MORPHTARGETS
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
#endif`,FC=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,BC=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,HC=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,GC=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,VC=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,XC=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kC=`#ifdef USE_NORMALMAP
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
#endif`,jC=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,YC=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qC=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,WC=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ZC=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,KC=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,QC=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,JC=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$C=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,r3=`float getShadowMask() {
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
}`,o3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,l3=`#ifdef USE_SKINNING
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
#endif`,c3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,u3=`#ifdef USE_SKINNING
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
#endif`,f3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,h3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,d3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,p3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,m3=`#ifdef USE_TRANSMISSION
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
#endif`,g3=`#ifdef USE_TRANSMISSION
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
#endif`,_3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const y3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M3=`uniform sampler2D t2D;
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
}`,E3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,T3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R3=`#include <common>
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
}`,C3=`#if DEPTH_PACKING == 3200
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
}`,w3=`#define DISTANCE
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
}`,D3=`#define DISTANCE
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
}`,N3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,U3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L3=`uniform float scale;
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
}`,O3=`uniform vec3 diffuse;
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
}`,P3=`#include <common>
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
}`,I3=`uniform vec3 diffuse;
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
}`,z3=`#define LAMBERT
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
}`,F3=`#define LAMBERT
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
}`,B3=`#define MATCAP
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
}`,H3=`#define MATCAP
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
}`,G3=`#define NORMAL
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
}`,V3=`#define NORMAL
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
}`,X3=`#define PHONG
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
}`,k3=`#define PHONG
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
}`,j3=`#define STANDARD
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
}`,Y3=`#define STANDARD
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
}`,q3=`#define TOON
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
}`,W3=`#define TOON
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
}`,Z3=`uniform float size;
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
}`,K3=`uniform vec3 diffuse;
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
}`,Q3=`#include <common>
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
}`,J3=`uniform vec3 color;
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
}`,$3=`uniform float rotation;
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
}`,tw=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:yR,alphahash_pars_fragment:MR,alphamap_fragment:ER,alphamap_pars_fragment:bR,alphatest_fragment:TR,alphatest_pars_fragment:AR,aomap_fragment:RR,aomap_pars_fragment:CR,batching_pars_vertex:wR,batching_vertex:DR,begin_vertex:NR,beginnormal_vertex:UR,bsdfs:LR,iridescence_fragment:OR,bumpmap_pars_fragment:PR,clipping_planes_fragment:IR,clipping_planes_pars_fragment:zR,clipping_planes_pars_vertex:FR,clipping_planes_vertex:BR,color_fragment:HR,color_pars_fragment:GR,color_pars_vertex:VR,color_vertex:XR,common:kR,cube_uv_reflection_fragment:jR,defaultnormal_vertex:YR,displacementmap_pars_vertex:qR,displacementmap_vertex:WR,emissivemap_fragment:ZR,emissivemap_pars_fragment:KR,colorspace_fragment:QR,colorspace_pars_fragment:JR,envmap_fragment:$R,envmap_common_pars_fragment:tC,envmap_pars_fragment:eC,envmap_pars_vertex:nC,envmap_physical_pars_fragment:dC,envmap_vertex:iC,fog_vertex:aC,fog_pars_vertex:sC,fog_fragment:rC,fog_pars_fragment:oC,gradientmap_pars_fragment:lC,lightmap_pars_fragment:cC,lights_lambert_fragment:uC,lights_lambert_pars_fragment:fC,lights_pars_begin:hC,lights_toon_fragment:pC,lights_toon_pars_fragment:mC,lights_phong_fragment:gC,lights_phong_pars_fragment:_C,lights_physical_fragment:vC,lights_physical_pars_fragment:xC,lights_fragment_begin:SC,lights_fragment_maps:yC,lights_fragment_end:MC,lightprobes_pars_fragment:EC,logdepthbuf_fragment:bC,logdepthbuf_pars_fragment:TC,logdepthbuf_pars_vertex:AC,logdepthbuf_vertex:RC,map_fragment:CC,map_pars_fragment:wC,map_particle_fragment:DC,map_particle_pars_fragment:NC,metalnessmap_fragment:UC,metalnessmap_pars_fragment:LC,morphinstance_vertex:OC,morphcolor_vertex:PC,morphnormal_vertex:IC,morphtarget_pars_vertex:zC,morphtarget_vertex:FC,normal_fragment_begin:BC,normal_fragment_maps:HC,normal_pars_fragment:GC,normal_pars_vertex:VC,normal_vertex:XC,normalmap_pars_fragment:kC,clearcoat_normal_fragment_begin:jC,clearcoat_normal_fragment_maps:YC,clearcoat_pars_fragment:qC,iridescence_pars_fragment:WC,opaque_fragment:ZC,packing:KC,premultiplied_alpha_fragment:QC,project_vertex:JC,dithering_fragment:$C,dithering_pars_fragment:t3,roughnessmap_fragment:e3,roughnessmap_pars_fragment:n3,shadowmap_pars_fragment:i3,shadowmap_pars_vertex:a3,shadowmap_vertex:s3,shadowmask_pars_fragment:r3,skinbase_vertex:o3,skinning_pars_vertex:l3,skinning_vertex:c3,skinnormal_vertex:u3,specularmap_fragment:f3,specularmap_pars_fragment:h3,tonemapping_fragment:d3,tonemapping_pars_fragment:p3,transmission_fragment:m3,transmission_pars_fragment:g3,uv_pars_fragment:_3,uv_pars_vertex:v3,uv_vertex:x3,worldpos_vertex:S3,background_vert:y3,background_frag:M3,backgroundCube_vert:E3,backgroundCube_frag:b3,cube_vert:T3,cube_frag:A3,depth_vert:R3,depth_frag:C3,distance_vert:w3,distance_frag:D3,equirect_vert:N3,equirect_frag:U3,linedashed_vert:L3,linedashed_frag:O3,meshbasic_vert:P3,meshbasic_frag:I3,meshlambert_vert:z3,meshlambert_frag:F3,meshmatcap_vert:B3,meshmatcap_frag:H3,meshnormal_vert:G3,meshnormal_frag:V3,meshphong_vert:X3,meshphong_frag:k3,meshphysical_vert:j3,meshphysical_frag:Y3,meshtoon_vert:q3,meshtoon_frag:W3,points_vert:Z3,points_frag:K3,shadow_vert:Q3,shadow_frag:J3,sprite_vert:$3,sprite_frag:tw},ft={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new P},probesMax:{value:new P},probesResolution:{value:new P}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},Fi={basic:{uniforms:En([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:En([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:En([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:En([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:En([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Yt(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:En([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:En([ft.points,ft.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:En([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:En([ft.common,ft.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:En([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:En([ft.sprite,ft.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distance:{uniforms:En([ft.common,ft.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distance_vert,fragmentShader:Gt.distance_frag},shadow:{uniforms:En([ft.lights,ft.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};Fi.physical={uniforms:En([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};const Vc={r:0,b:0,g:0},ew=new Pe,PM=new Pt;PM.set(-1,0,0,0,1,0,0,0,1);function nw(e,t,n,i,a,s){const r=new Yt(0);let o=a===!0?0:1,l,c,h=null,d=0,u=null;function p(m){let v=m.isScene===!0?m.background:null;if(v&&v.isTexture){const y=m.backgroundBlurriness>0;v=t.get(v,y)}return v}function _(m){let v=!1;const y=p(m);y===null?g(r,o):y&&y.isColor&&(g(y,1),v=!0);const A=e.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(e.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function M(m,v){const y=p(v);y&&(y.isCubeTexture||y.mapping===Nf)?(c===void 0&&(c=new $i(new Zl(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:_o(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ew.makeRotationFromEuler(v.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(PM),c.material.toneMapped=Jt.getTransfer(y.colorSpace)!==re,(h!==y||d!==y.version||u!==e.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=e.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new $i(new Uf(2,2),new cn({name:"BackgroundMaterial",uniforms:_o(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:gs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(y.colorSpace)!==re,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==e.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=e.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function g(m,v){m.getRGB(Vc,NM(e)),n.buffers.color.setClear(Vc.r,Vc.g,Vc.b,v,s)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return r},setClearColor:function(m,v=1){r.set(m),o=v,g(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,g(r,o)},render:_,addToRenderList:M,dispose:f}}function iw(e,t){const n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},a=u(null);let s=a,r=!1;function o(D,H,q,W,F){let w=!1;const I=d(D,W,q,H);s!==I&&(s=I,c(s.object)),w=p(D,W,q,F),w&&_(D,W,q,F),F!==null&&t.update(F,e.ELEMENT_ARRAY_BUFFER),(w||r)&&(r=!1,y(D,H,q,W),F!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return e.createVertexArray()}function c(D){return e.bindVertexArray(D)}function h(D){return e.deleteVertexArray(D)}function d(D,H,q,W){const F=W.wireframe===!0;let w=i[H.id];w===void 0&&(w={},i[H.id]=w);const I=D.isInstancedMesh===!0?D.id:0;let j=w[I];j===void 0&&(j={},w[I]=j);let J=j[q.id];J===void 0&&(J={},j[q.id]=J);let nt=J[F];return nt===void 0&&(nt=u(l()),J[F]=nt),nt}function u(D){const H=[],q=[],W=[];for(let F=0;F<n;F++)H[F]=0,q[F]=0,W[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:q,attributeDivisors:W,object:D,attributes:{},index:null}}function p(D,H,q,W){const F=s.attributes,w=H.attributes;let I=0;const j=q.getAttributes();for(const J in j)if(j[J].location>=0){const gt=F[J];let yt=w[J];if(yt===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&(yt=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&(yt=D.instanceColor)),gt===void 0||gt.attribute!==yt||yt&&gt.data!==yt.data)return!0;I++}return s.attributesNum!==I||s.index!==W}function _(D,H,q,W){const F={},w=H.attributes;let I=0;const j=q.getAttributes();for(const J in j)if(j[J].location>=0){let gt=w[J];gt===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&(gt=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&(gt=D.instanceColor));const yt={};yt.attribute=gt,gt&&gt.data&&(yt.data=gt.data),F[J]=yt,I++}s.attributes=F,s.attributesNum=I,s.index=W}function M(){const D=s.newAttributes;for(let H=0,q=D.length;H<q;H++)D[H]=0}function g(D){f(D,0)}function f(D,H){const q=s.newAttributes,W=s.enabledAttributes,F=s.attributeDivisors;q[D]=1,W[D]===0&&(e.enableVertexAttribArray(D),W[D]=1),F[D]!==H&&(e.vertexAttribDivisor(D,H),F[D]=H)}function m(){const D=s.newAttributes,H=s.enabledAttributes;for(let q=0,W=H.length;q<W;q++)H[q]!==D[q]&&(e.disableVertexAttribArray(q),H[q]=0)}function v(D,H,q,W,F,w,I){I===!0?e.vertexAttribIPointer(D,H,q,F,w):e.vertexAttribPointer(D,H,q,W,F,w)}function y(D,H,q,W){M();const F=W.attributes,w=q.getAttributes(),I=H.defaultAttributeValues;for(const j in w){const J=w[j];if(J.location>=0){let nt=F[j];if(nt===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(nt=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(nt=D.instanceColor)),nt!==void 0){const gt=nt.normalized,yt=nt.itemSize,Ht=t.get(nt);if(Ht===void 0)continue;const Vt=Ht.buffer,Nt=Ht.type,G=Ht.bytesPerElement,at=Nt===e.INT||Nt===e.UNSIGNED_INT||nt.gpuType===vg;if(nt.isInterleavedBufferAttribute){const it=nt.data,Ct=it.stride,Ot=nt.offset;if(it.isInstancedInterleavedBuffer){for(let wt=0;wt<J.locationSize;wt++)f(J.location+wt,it.meshPerAttribute);D.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let wt=0;wt<J.locationSize;wt++)g(J.location+wt);e.bindBuffer(e.ARRAY_BUFFER,Vt);for(let wt=0;wt<J.locationSize;wt++)v(J.location+wt,yt/J.locationSize,Nt,gt,Ct*G,(Ot+yt/J.locationSize*wt)*G,at)}else{if(nt.isInstancedBufferAttribute){for(let it=0;it<J.locationSize;it++)f(J.location+it,nt.meshPerAttribute);D.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let it=0;it<J.locationSize;it++)g(J.location+it);e.bindBuffer(e.ARRAY_BUFFER,Vt);for(let it=0;it<J.locationSize;it++)v(J.location+it,yt/J.locationSize,Nt,gt,yt*G,yt/J.locationSize*it*G,at)}}else if(I!==void 0){const gt=I[j];if(gt!==void 0)switch(gt.length){case 2:e.vertexAttrib2fv(J.location,gt);break;case 3:e.vertexAttrib3fv(J.location,gt);break;case 4:e.vertexAttrib4fv(J.location,gt);break;default:e.vertexAttrib1fv(J.location,gt)}}}}m()}function A(){R();for(const D in i){const H=i[D];for(const q in H){const W=H[q];for(const F in W){const w=W[F];for(const I in w)h(w[I].object),delete w[I];delete W[F]}}delete i[D]}}function T(D){if(i[D.id]===void 0)return;const H=i[D.id];for(const q in H){const W=H[q];for(const F in W){const w=W[F];for(const I in w)h(w[I].object),delete w[I];delete W[F]}}delete i[D.id]}function C(D){for(const H in i){const q=i[H];for(const W in q){const F=q[W];if(F[D.id]===void 0)continue;const w=F[D.id];for(const I in w)h(w[I].object),delete w[I];delete F[D.id]}}}function S(D){for(const H in i){const q=i[H],W=D.isInstancedMesh===!0?D.id:0,F=q[W];if(F!==void 0){for(const w in F){const I=F[w];for(const j in I)h(I[j].object),delete I[j];delete F[w]}delete q[W],Object.keys(q).length===0&&delete i[H]}}}function R(){U(),r=!0,s!==a&&(s=a,c(s.object))}function U(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:R,resetDefaultState:U,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:C,initAttributes:M,enableAttribute:g,disableUnusedAttributes:m}}function aw(e,t,n){let i;function a(l){i=l}function s(l,c){e.drawArrays(i,l,c),n.update(c,i,1)}function r(l,c,h){h!==0&&(e.drawArraysInstanced(i,l,c,h),n.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let p=0;p<h;p++)u+=c[p];n.update(u,i,1)}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=o}function sw(e,t,n,i){let a;function s(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");a=e.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(C){return!(C!==Ri&&i.convert(C)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const S=C===Fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==gi&&i.convert(C)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==ki&&!S)}function l(C){if(C==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const h=l(c);h!==c&&(Rt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=n.logarithmicDepthBuffer===!0,u=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control");n.reversedDepthBuffer===!0&&u===!1&&Rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),m=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),v=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),A=e.getParameter(e.MAX_SAMPLES),T=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:m,maxVaryings:v,maxFragmentUniforms:y,maxSamples:A,samples:T}}function rw(e){const t=this;let n=null,i=0,a=!1,s=!1;const r=new fa,o=new Pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const p=d.length!==0||u||i!==0||a;return a=u,i=d.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){n=h(d,u,0)},this.setState=function(d,u,p){const _=d.clippingPlanes,M=d.clipIntersection,g=d.clipShadows,f=e.get(d);if(!a||_===null||_.length===0||s&&!g)s?h(null):c();else{const m=s?0:i,v=m*4;let y=f.clippingState||null;l.value=y,y=h(_,u,v,p);for(let A=0;A!==v;++A)y[A]=n[A];f.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,p,_){const M=d!==null?d.length:0;let g=null;if(M!==0){if(g=l.value,_!==!0||g===null){const f=p+M*4,m=u.matrixWorldInverse;o.getNormalMatrix(m),(g===null||g.length<f)&&(g=new Float32Array(f));for(let v=0,y=p;v!==M;++v,y+=4)r.copy(d[v]).applyMatrix4(m,o),r.normal.toArray(g,y),g[y+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}const ts=4,yv=[.125,.215,.35,.446,.526,.582],Us=20,ow=256,Xo=new Ug,Mv=new Yt;let kh=null,jh=0,Yh=0,qh=!1;const lw=new P;class Ev{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(t,n=0,i=.1,a=100,s={}){const{size:r=256,position:o=lw}=s;kh=this._renderer.getRenderTarget(),jh=this._renderer.getActiveCubeFace(),Yh=this._renderer.getActiveMipmapLevel(),qh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,a,l,o),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Av(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodMeshes.length;t++)this._lodMeshes[t].geometry.dispose()}_cleanup(t){this._renderer.setRenderTarget(kh,jh,Yh),this._renderer.xr.enabled=qh,t.scissorTest=!1,Mr(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Qs||t.mapping===mo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),kh=this._renderer.getRenderTarget(),jh=this._renderer.getActiveCubeFace(),Yh=this._renderer.getActiveMipmapLevel(),qh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:Fn,format:Ri,colorSpace:ef,depthBuffer:!1},a=bv(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bv(t,n,i);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=cw(s)),this._blurMaterial=fw(s,t,n),this._ggxMaterial=uw(s,t,n)}return a}_compileMaterial(t){const n=new $i(new ii,t);this._renderer.compile(n,Xo)}_sceneToCubeUV(t,n,i,a,s){const l=new hi(90,1,n,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,p=d.toneMapping;d.getClearColor(Mv),d.toneMapping=Zi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(a),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new $i(new Zl,new Ng({name:"PMREM.Background",side:zn,depthWrite:!1,depthTest:!1})));const M=this._backgroundBox,g=M.material;let f=!1;const m=t.background;m?m.isColor&&(g.color.copy(m),t.background=null,f=!0):(g.color.copy(Mv),f=!0);for(let v=0;v<6;v++){const y=v%3;y===0?(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+h[v],s.y,s.z)):y===1?(l.up.set(0,0,c[v]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+h[v],s.z)):(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+h[v]));const A=this._cubeSize;Mr(a,y*A,v>2?A:0,A,A),d.setRenderTarget(a),f&&d.render(M,l),d.render(t,l)}d.toneMapping=p,d.autoClear=u,t.background=m}_textureToCubeUV(t,n){const i=this._renderer,a=t.mapping===Qs||t.mapping===mo;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Av()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tv());const s=a?this._cubemapMaterial:this._equirectMaterial,r=this._lodMeshes[0];r.material=s;const o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;Mr(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(r,Xo)}_applyPMREM(t){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const a=this._lodMeshes.length;for(let s=1;s<a;s++)this._applyGGXFilter(t,s-1,s);n.autoClear=i}_applyGGXFilter(t,n,i){const a=this._renderer,s=this._pingPongRenderTarget,r=this._ggxMaterial,o=this._lodMeshes[i];o.material=r;const l=r.uniforms,c=i/(this._lodMeshes.length-1),h=n/(this._lodMeshes.length-1),d=Math.sqrt(c*c-h*h),u=0+c*1.25,p=d*u,{_lodMax:_}=this,M=this._sizeLods[i],g=3*M*(i>_-ts?i-_+ts:0),f=4*(this._cubeSize-M);l.envMap.value=t.texture,l.roughness.value=p,l.mipInt.value=_-n,Mr(s,g,f,3*M,2*M),a.setRenderTarget(s),a.render(o,Xo),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=_-i,Mr(t,g,f,3*M,2*M),a.setRenderTarget(t),a.render(o,Xo)}_blur(t,n,i,a,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,n,i,a,"latitudinal",s),this._halfBlur(r,t,i,i,a,"longitudinal",s)}_halfBlur(t,n,i,a,s,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&te("blur direction must be either latitudinal or longitudinal!");const h=3,d=this._lodMeshes[a];d.material=c;const u=c.uniforms,p=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Us-1),M=s/_,g=isFinite(s)?1+Math.floor(h*M):Us;g>Us&&Rt(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Us}`);const f=[];let m=0;for(let C=0;C<Us;++C){const S=C/M,R=Math.exp(-S*S/2);f.push(R),C===0?m+=R:C<g&&(m+=2*R)}for(let C=0;C<f.length;C++)f[C]=f[C]/m;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=f,u.latitudinal.value=r==="latitudinal",o&&(u.poleAxis.value=o);const{_lodMax:v}=this;u.dTheta.value=_,u.mipInt.value=v-i;const y=this._sizeLods[a],A=3*y*(a>v-ts?a-v+ts:0),T=4*(this._cubeSize-y);Mr(n,A,T,3*y,2*y),l.setRenderTarget(n),l.render(d,Xo)}}function cw(e){const t=[],n=[],i=[];let a=e;const s=e-ts+1+yv.length;for(let r=0;r<s;r++){const o=Math.pow(2,a);t.push(o);let l=1/o;r>e-ts?l=yv[r-e+ts-1]:r===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,_=6,M=3,g=2,f=1,m=new Float32Array(M*_*p),v=new Float32Array(g*_*p),y=new Float32Array(f*_*p);for(let T=0;T<p;T++){const C=T%3*2/3-1,S=T>2?0:-1,R=[C,S,0,C+2/3,S,0,C+2/3,S+1,0,C,S,0,C+2/3,S+1,0,C,S+1,0];m.set(R,M*_*T),v.set(u,g*_*T);const U=[T,T,T,T,T,T];y.set(U,f*_*T)}const A=new ii;A.setAttribute("position",new Ki(m,M)),A.setAttribute("uv",new Ki(v,g)),A.setAttribute("faceIndex",new Ki(y,f)),i.push(new $i(A,null)),a>ts&&a--}return{lodMeshes:i,sizeLods:t,sigmas:n}}function bv(e,t,n){const i=new Rn(e,t,n);return i.texture.mapping=Nf,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Mr(e,t,n,i,a){e.viewport.set(t,n,i,a),e.scissor.set(t,n,i,a)}function uw(e,t,n){return new cn({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:ow,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Lf(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function fw(e,t,n){const i=new Float32Array(Us),a=new P(0,1,0);return new cn({name:"SphericalGaussianBlur",defines:{n:Us,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Lf(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Tv(){return new cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lf(),fragmentShader:`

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
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Av(){return new cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wi,depthTest:!1,depthWrite:!1})}function Lf(){return`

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
	`}class IM extends Rn{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},a=[i,i,i,i,i,i];this.texture=new wM(a),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Zl(5,5,5),s=new cn({name:"CubemapFromEquirect",uniforms:_o(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:zn,blending:Wi});s.uniforms.tEquirect.value=n;const r=new $i(a,s),o=n.minFilter;return n.minFilter===Ps&&(n.minFilter=_n),new dR(1,10,this).update(t,r),n.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,n=!0,i=!0,a=!0){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(n,i,a);t.setRenderTarget(s)}}function hw(e){let t=new WeakMap,n=new WeakMap,i=null;function a(u,p=!1){return u==null?null:p?r(u):s(u)}function s(u){if(u&&u.isTexture){const p=u.mapping;if(p===vh||p===xh)if(t.has(u)){const _=t.get(u).texture;return o(_,u.mapping)}else{const _=u.image;if(_&&_.height>0){const M=new IM(_.height);return M.fromEquirectangularTexture(e,u),t.set(u,M),u.addEventListener("dispose",c),o(M.texture,u.mapping)}else return null}}return u}function r(u){if(u&&u.isTexture){const p=u.mapping,_=p===vh||p===xh,M=p===Qs||p===mo;if(_||M){let g=n.get(u);const f=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return i===null&&(i=new Ev(e)),g=_?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),g.texture;if(g!==void 0)return g.texture;{const m=u.image;return _&&m&&m.height>0||M&&m&&l(m)?(i===null&&(i=new Ev(e)),g=_?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,p){return p===vh?u.mapping=Qs:p===xh&&(u.mapping=mo),u}function l(u){let p=0;const _=6;for(let M=0;M<_;M++)u[M]!==void 0&&p++;return p===_}function c(u){const p=u.target;p.removeEventListener("dispose",c);const _=t.get(p);_!==void 0&&(t.delete(p),_.dispose())}function h(u){const p=u.target;p.removeEventListener("dispose",h);const _=n.get(p);_!==void 0&&(n.delete(p),_.dispose())}function d(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:a,dispose:d}}function dw(e){const t={};function n(i){if(t[i]!==void 0)return t[i];const a=e.getExtension(i);return t[i]=a,a}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const a=n(i);return a===null&&$p("WebGLRenderer: "+i+" extension not supported."),a}}}function pw(e,t,n,i){const a={},s=new WeakMap;function r(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const _ in u.attributes)t.remove(u.attributes[_]);u.removeEventListener("dispose",r),delete a[u.id];const p=s.get(u);p&&(t.remove(p),s.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,n.memory.geometries--}function o(d,u){return a[u.id]===!0||(u.addEventListener("dispose",r),a[u.id]=!0,n.memory.geometries++),u}function l(d){const u=d.attributes;for(const p in u)t.update(u[p],e.ARRAY_BUFFER)}function c(d){const u=[],p=d.index,_=d.attributes.position;let M=0;if(_===void 0)return;if(p!==null){const m=p.array;M=p.version;for(let v=0,y=m.length;v<y;v+=3){const A=m[v+0],T=m[v+1],C=m[v+2];u.push(A,T,T,C,C,A)}}else{const m=_.array;M=_.version;for(let v=0,y=m.length/3-1;v<y;v+=3){const A=v+0,T=v+1,C=v+2;u.push(A,T,T,C,C,A)}}const g=new(_.count>=65535?RM:AM)(u,1);g.version=M;const f=s.get(d);f&&t.remove(f),s.set(d,g)}function h(d){const u=s.get(d);if(u){const p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function mw(e,t,n){let i;function a(d){i=d}let s,r;function o(d){s=d.type,r=d.bytesPerElement}function l(d,u){e.drawElements(i,u,s,d*r),n.update(u,i,1)}function c(d,u,p){p!==0&&(e.drawElementsInstanced(i,u,s,d*r,p),n.update(u,i,p))}function h(d,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,d,0,p);let M=0;for(let g=0;g<p;g++)M+=u[g];n.update(M,i,1)}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function gw(e){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=o*(s/3);break;case e.LINES:n.lines+=o*(s/2);break;case e.LINE_STRIP:n.lines+=o*(s-1);break;case e.LINE_LOOP:n.lines+=o*s;break;case e.POINTS:n.points+=o*s;break;default:te("WebGLInfo: Unknown draw mode:",r);break}}function a(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:a,update:i}}function _w(e,t,n){const i=new WeakMap,a=new Be;function s(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(o);if(u===void 0||u.count!==d){let R=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",R)};u!==void 0&&u.texture.dispose();const p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,M=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],m=o.morphAttributes.color||[];let v=0;p===!0&&(v=1),_===!0&&(v=2),M===!0&&(v=3);let y=o.attributes.position.count*v,A=1;y>t.maxTextureSize&&(A=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);const T=new Float32Array(y*A*4*d),C=new bM(T,y,A,d);C.type=ki,C.needsUpdate=!0;const S=v*4;for(let U=0;U<d;U++){const D=g[U],H=f[U],q=m[U],W=y*A*4*U;for(let F=0;F<D.count;F++){const w=F*S;p===!0&&(a.fromBufferAttribute(D,F),T[W+w+0]=a.x,T[W+w+1]=a.y,T[W+w+2]=a.z,T[W+w+3]=0),_===!0&&(a.fromBufferAttribute(H,F),T[W+w+4]=a.x,T[W+w+5]=a.y,T[W+w+6]=a.z,T[W+w+7]=0),M===!0&&(a.fromBufferAttribute(q,F),T[W+w+8]=a.x,T[W+w+9]=a.y,T[W+w+10]=a.z,T[W+w+11]=q.itemSize===4?a.w:1)}}u={count:d,texture:C,size:new At(y,A)},i.set(o,u),o.addEventListener("dispose",R)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",r.morphTexture,n);else{let p=0;for(let M=0;M<c.length;M++)p+=c[M];const _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",_),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",u.size)}return{update:s}}function vw(e,t,n,i,a){let s=new WeakMap;function r(c){const h=a.render.frame,d=c.geometry,u=t.get(c,d);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(n.update(c.instanceMatrix,e.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,e.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){const p=c.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return u}function o(){s=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:r,dispose:o}}const xw={[fg]:"LINEAR_TONE_MAPPING",[hg]:"REINHARD_TONE_MAPPING",[dg]:"CINEON_TONE_MAPPING",[pg]:"ACES_FILMIC_TONE_MAPPING",[gg]:"AGX_TONE_MAPPING",[_g]:"NEUTRAL_TONE_MAPPING",[mg]:"CUSTOM_TONE_MAPPING"};function Sw(e,t,n,i,a){const s=new Rn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,depthTexture:i?new go(t,n):void 0}),r=new Rn(t,n,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),o=new ii;o.setAttribute("position",new Bn([-1,3,0,-1,-1,0,3,-1,0],3)),o.setAttribute("uv",new Bn([0,2,0,0,2,0],2));const l=new UM({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new $i(o,l),h=new Ug(-1,1,1,-1,0,1);let d=null,u=null,p=!1,_,M=null,g=[],f=!1;this.setSize=function(m,v){s.setSize(m,v),r.setSize(m,v);for(let y=0;y<g.length;y++){const A=g[y];A.setSize&&A.setSize(m,v)}},this.setEffects=function(m){g=m,f=g.length>0&&g[0].isRenderPass===!0;const v=s.width,y=s.height;for(let A=0;A<g.length;A++){const T=g[A];T.setSize&&T.setSize(v,y)}},this.begin=function(m,v){if(p||m.toneMapping===Zi&&g.length===0)return!1;if(M=v,v!==null){const y=v.width,A=v.height;(s.width!==y||s.height!==A)&&this.setSize(y,A)}return f===!1&&m.setRenderTarget(s),_=m.toneMapping,m.toneMapping=Zi,!0},this.hasRenderPass=function(){return f},this.end=function(m,v){m.toneMapping=_,p=!0;let y=s,A=r;for(let T=0;T<g.length;T++){const C=g[T];if(C.enabled!==!1&&(C.render(m,A,y,v),C.needsSwap!==!1)){const S=y;y=A,A=S}}if(d!==m.outputColorSpace||u!==m.toneMapping){d=m.outputColorSpace,u=m.toneMapping,l.defines={},Jt.getTransfer(d)===re&&(l.defines.SRGB_TRANSFER="");const T=xw[u];T&&(l.defines[T]=""),l.needsUpdate=!0}l.uniforms.tDiffuse.value=y.texture,m.setRenderTarget(M),m.render(c,h),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){s.depthTexture&&s.depthTexture.dispose(),s.dispose(),r.dispose(),o.dispose(),l.dispose()}}const zM=new An,nm=new go(1,1),FM=new bM,BM=new FA,HM=new wM,Rv=[],Cv=[],wv=new Float32Array(16),Dv=new Float32Array(9),Nv=new Float32Array(4);function Do(e,t,n){const i=e[0];if(i<=0||i>0)return e;const a=t*n;let s=Rv[a];if(s===void 0&&(s=new Float32Array(a),Rv[a]=s),t!==0){i.toArray(s,0);for(let r=1,o=0;r!==t;++r)o+=n,e[r].toArray(s,o)}return s}function Qe(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Je(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function Of(e,t){let n=Cv[t];n===void 0&&(n=new Int32Array(t),Cv[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function yw(e,t){const n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Mw(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Qe(n,t))return;e.uniform2fv(this.addr,t),Je(n,t)}}function Ew(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Qe(n,t))return;e.uniform3fv(this.addr,t),Je(n,t)}}function bw(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Qe(n,t))return;e.uniform4fv(this.addr,t),Je(n,t)}}function Tw(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Qe(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Je(n,t)}else{if(Qe(n,i))return;Nv.set(i),e.uniformMatrix2fv(this.addr,!1,Nv),Je(n,i)}}function Aw(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Qe(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Je(n,t)}else{if(Qe(n,i))return;Dv.set(i),e.uniformMatrix3fv(this.addr,!1,Dv),Je(n,i)}}function Rw(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Qe(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Je(n,t)}else{if(Qe(n,i))return;wv.set(i),e.uniformMatrix4fv(this.addr,!1,wv),Je(n,i)}}function Cw(e,t){const n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ww(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Qe(n,t))return;e.uniform2iv(this.addr,t),Je(n,t)}}function Dw(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Qe(n,t))return;e.uniform3iv(this.addr,t),Je(n,t)}}function Nw(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Qe(n,t))return;e.uniform4iv(this.addr,t),Je(n,t)}}function Uw(e,t){const n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Lw(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Qe(n,t))return;e.uniform2uiv(this.addr,t),Je(n,t)}}function Ow(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Qe(n,t))return;e.uniform3uiv(this.addr,t),Je(n,t)}}function Pw(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Qe(n,t))return;e.uniform4uiv(this.addr,t),Je(n,t)}}function Iw(e,t,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a);let s;this.type===e.SAMPLER_2D_SHADOW?(nm.compareFunction=n.isReversedDepthBuffer()?Tg:bg,s=nm):s=zM,n.setTexture2D(t||s,a)}function zw(e,t,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),n.setTexture3D(t||BM,a)}function Fw(e,t,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),n.setTextureCube(t||HM,a)}function Bw(e,t,n){const i=this.cache,a=n.allocateTextureUnit();i[0]!==a&&(e.uniform1i(this.addr,a),i[0]=a),n.setTexture2DArray(t||FM,a)}function Hw(e){switch(e){case 5126:return yw;case 35664:return Mw;case 35665:return Ew;case 35666:return bw;case 35674:return Tw;case 35675:return Aw;case 35676:return Rw;case 5124:case 35670:return Cw;case 35667:case 35671:return ww;case 35668:case 35672:return Dw;case 35669:case 35673:return Nw;case 5125:return Uw;case 36294:return Lw;case 36295:return Ow;case 36296:return Pw;case 35678:case 36198:case 36298:case 36306:case 35682:return Iw;case 35679:case 36299:case 36307:return zw;case 35680:case 36300:case 36308:case 36293:return Fw;case 36289:case 36303:case 36311:case 36292:return Bw}}function Gw(e,t){e.uniform1fv(this.addr,t)}function Vw(e,t){const n=Do(t,this.size,2);e.uniform2fv(this.addr,n)}function Xw(e,t){const n=Do(t,this.size,3);e.uniform3fv(this.addr,n)}function kw(e,t){const n=Do(t,this.size,4);e.uniform4fv(this.addr,n)}function jw(e,t){const n=Do(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Yw(e,t){const n=Do(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function qw(e,t){const n=Do(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Ww(e,t){e.uniform1iv(this.addr,t)}function Zw(e,t){e.uniform2iv(this.addr,t)}function Kw(e,t){e.uniform3iv(this.addr,t)}function Qw(e,t){e.uniform4iv(this.addr,t)}function Jw(e,t){e.uniform1uiv(this.addr,t)}function $w(e,t){e.uniform2uiv(this.addr,t)}function t2(e,t){e.uniform3uiv(this.addr,t)}function e2(e,t){e.uniform4uiv(this.addr,t)}function n2(e,t,n){const i=this.cache,a=t.length,s=Of(n,a);Qe(i,s)||(e.uniform1iv(this.addr,s),Je(i,s));let r;this.type===e.SAMPLER_2D_SHADOW?r=nm:r=zM;for(let o=0;o!==a;++o)n.setTexture2D(t[o]||r,s[o])}function i2(e,t,n){const i=this.cache,a=t.length,s=Of(n,a);Qe(i,s)||(e.uniform1iv(this.addr,s),Je(i,s));for(let r=0;r!==a;++r)n.setTexture3D(t[r]||BM,s[r])}function a2(e,t,n){const i=this.cache,a=t.length,s=Of(n,a);Qe(i,s)||(e.uniform1iv(this.addr,s),Je(i,s));for(let r=0;r!==a;++r)n.setTextureCube(t[r]||HM,s[r])}function s2(e,t,n){const i=this.cache,a=t.length,s=Of(n,a);Qe(i,s)||(e.uniform1iv(this.addr,s),Je(i,s));for(let r=0;r!==a;++r)n.setTexture2DArray(t[r]||FM,s[r])}function r2(e){switch(e){case 5126:return Gw;case 35664:return Vw;case 35665:return Xw;case 35666:return kw;case 35674:return jw;case 35675:return Yw;case 35676:return qw;case 5124:case 35670:return Ww;case 35667:case 35671:return Zw;case 35668:case 35672:return Kw;case 35669:case 35673:return Qw;case 5125:return Jw;case 36294:return $w;case 36295:return t2;case 36296:return e2;case 35678:case 36198:case 36298:case 36306:case 35682:return n2;case 35679:case 36299:case 36307:return i2;case 35680:case 36300:case 36308:case 36293:return a2;case 36289:case 36303:case 36311:case 36292:return s2}}class o2{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Hw(n.type)}}class l2{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=r2(n.type)}}class c2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){const a=this.seq;for(let s=0,r=a.length;s!==r;++s){const o=a[s];o.setValue(t,n[o.id],i)}}}const Wh=/(\w+)(\])?(\[|\.)?/g;function Uv(e,t){e.seq.push(t),e.map[t.id]=t}function u2(e,t,n){const i=e.name,a=i.length;for(Wh.lastIndex=0;;){const s=Wh.exec(i),r=Wh.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===a){Uv(n,c===void 0?new o2(o,e,t):new l2(o,e,t));break}else{let d=n.map[o];d===void 0&&(d=new c2(o),Uv(n,d)),n=d}}}class Su{constructor(t,n){this.seq=[],this.map={};const i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=t.getActiveUniform(n,r),l=t.getUniformLocation(n,o.name);u2(o,l,this)}const a=[],s=[];for(const r of this.seq)r.type===t.SAMPLER_2D_SHADOW||r.type===t.SAMPLER_CUBE_SHADOW||r.type===t.SAMPLER_2D_ARRAY_SHADOW?a.push(r):s.push(r);a.length>0&&(this.seq=a.concat(s))}setValue(t,n,i,a){const s=this.map[n];s!==void 0&&s.setValue(t,i,a)}setOptional(t,n,i){const a=n[i];a!==void 0&&this.setValue(t,i,a)}static upload(t,n,i,a){for(let s=0,r=n.length;s!==r;++s){const o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,a)}}static seqWithValue(t,n){const i=[];for(let a=0,s=t.length;a!==s;++a){const r=t[a];r.id in n&&i.push(r)}return i}}function Lv(e,t,n){const i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}const f2=37297;let h2=0;function d2(e,t){const n=e.split(`
`),i=[],a=Math.max(t-6,0),s=Math.min(t+6,n.length);for(let r=a;r<s;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${n[r]}`)}return i.join(`
`)}const Ov=new Pt;function p2(e){Jt._getMatrix(Ov,Jt.workingColorSpace,e);const t=`mat3( ${Ov.elements.map(n=>n.toFixed(4))} )`;switch(Jt.getTransfer(e)){case nf:return[t,"LinearTransferOETF"];case re:return[t,"sRGBTransferOETF"];default:return Rt("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Pv(e,t,n){const i=e.getShaderParameter(t,e.COMPILE_STATUS),s=(e.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+d2(e.getShaderSource(t),o)}else return s}function m2(e,t){const n=p2(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}const g2={[fg]:"Linear",[hg]:"Reinhard",[dg]:"Cineon",[pg]:"ACESFilmic",[gg]:"AgX",[_g]:"Neutral",[mg]:"Custom"};function _2(e,t){const n=g2[t];return n===void 0?(Rt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Xc=new P;function v2(){Jt.getLuminanceCoefficients(Xc);const e=Xc.x.toFixed(4),t=Xc.y.toFixed(4),n=Xc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function x2(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jo).join(`
`)}function S2(e){const t=[];for(const n in e){const i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function y2(e,t){const n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const s=e.getActiveAttrib(t,a),r=s.name;let o=1;s.type===e.FLOAT_MAT2&&(o=2),s.type===e.FLOAT_MAT3&&(o=3),s.type===e.FLOAT_MAT4&&(o=4),n[r]={type:s.type,location:e.getAttribLocation(t,r),locationSize:o}}return n}function Jo(e){return e!==""}function Iv(e,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function zv(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const M2=/^[ \t]*#include +<([\w\d./]+)>/gm;function im(e){return e.replace(M2,b2)}const E2=new Map;function b2(e,t){let n=Gt[t];if(n===void 0){const i=E2.get(t);if(i!==void 0)n=Gt[i],Rt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return im(n)}const T2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fv(e){return e.replace(T2,A2)}function A2(e,t,n,i){let a="";for(let s=parseInt(t);s<parseInt(n);s++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function Bv(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}const R2={[mu]:"SHADOWMAP_TYPE_PCF",[Qo]:"SHADOWMAP_TYPE_VSM"};function C2(e){return R2[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const w2={[Qs]:"ENVMAP_TYPE_CUBE",[mo]:"ENVMAP_TYPE_CUBE",[Nf]:"ENVMAP_TYPE_CUBE_UV"};function D2(e){return e.envMap===!1?"ENVMAP_TYPE_CUBE":w2[e.envMapMode]||"ENVMAP_TYPE_CUBE"}const N2={[mo]:"ENVMAP_MODE_REFRACTION"};function U2(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":N2[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}const L2={[pM]:"ENVMAP_BLENDING_MULTIPLY",[nA]:"ENVMAP_BLENDING_MIX",[iA]:"ENVMAP_BLENDING_ADD"};function O2(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":L2[e.combine]||"ENVMAP_BLENDING_NONE"}function P2(e){const t=e.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),7*16)),texelHeight:i,maxMip:n}}function I2(e,t,n,i){const a=e.getContext(),s=n.defines;let r=n.vertexShader,o=n.fragmentShader;const l=C2(n),c=D2(n),h=U2(n),d=O2(n),u=P2(n),p=x2(n),_=S2(s),M=a.createProgram();let g,f,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(Jo).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(Jo).join(`
`),f.length>0&&(f+=`
`)):(g=[Bv(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jo).join(`
`),f=[Bv(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Zi?"#define TONE_MAPPING":"",n.toneMapping!==Zi?Gt.tonemapping_pars_fragment:"",n.toneMapping!==Zi?_2("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,m2("linearToOutputTexel",n.outputColorSpace),v2(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Jo).join(`
`)),r=im(r),r=Iv(r,n),r=zv(r,n),o=im(o),o=Iv(o,n),o=zv(o,n),r=Fv(r),o=Fv(o),n.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",n.glslVersion===X_?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===X_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const v=m+g+r,y=m+f+o,A=Lv(a,a.VERTEX_SHADER,v),T=Lv(a,a.FRAGMENT_SHADER,y);a.attachShader(M,A),a.attachShader(M,T),n.index0AttributeName!==void 0?a.bindAttribLocation(M,0,n.index0AttributeName):n.morphTargets===!0&&a.bindAttribLocation(M,0,"position"),a.linkProgram(M);function C(D){if(e.debug.checkShaderErrors){const H=a.getProgramInfoLog(M)||"",q=a.getShaderInfoLog(A)||"",W=a.getShaderInfoLog(T)||"",F=H.trim(),w=q.trim(),I=W.trim();let j=!0,J=!0;if(a.getProgramParameter(M,a.LINK_STATUS)===!1)if(j=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(a,M,A,T);else{const nt=Pv(a,A,"vertex"),gt=Pv(a,T,"fragment");te("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(M,a.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+F+`
`+nt+`
`+gt)}else F!==""?Rt("WebGLProgram: Program Info Log:",F):(w===""||I==="")&&(J=!1);J&&(D.diagnostics={runnable:j,programLog:F,vertexShader:{log:w,prefix:g},fragmentShader:{log:I,prefix:f}})}a.deleteShader(A),a.deleteShader(T),S=new Su(a,M),R=y2(a,M)}let S;this.getUniforms=function(){return S===void 0&&C(this),S};let R;this.getAttributes=function(){return R===void 0&&C(this),R};let U=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=a.getProgramParameter(M,f2)),U},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(M),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=h2++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=A,this.fragmentShader=T,this}let z2=0;class F2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,i=t.fragmentShader,a=this._getShaderStage(n),s=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(a)===!1&&(r.add(a),a.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){const n=this.shaderCache;let i=n.get(t);return i===void 0&&(i=new B2(t),n.set(t,i)),i}}class B2{constructor(t){this.id=z2++,this.code=t,this.usedTimes=0}}function H2(e){return e===Js||e===$u||e===tf}function G2(e,t,n,i,a,s){const r=new wg,o=new F2,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer;let u=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return l.add(S),S===0?"uv":`uv${S}`}function M(S,R,U,D,H,q){const W=D.fog,F=H.geometry,w=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?D.environment:null,I=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,j=t.get(S.envMap||w,I),J=j&&j.mapping===Nf?j.image.height:null,nt=p[S.type];S.precision!==null&&(u=i.getMaxPrecision(S.precision),u!==S.precision&&Rt("WebGLProgram.getParameters:",S.precision,"not supported, using",u,"instead."));const gt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,yt=gt!==void 0?gt.length:0;let Ht=0;F.morphAttributes.position!==void 0&&(Ht=1),F.morphAttributes.normal!==void 0&&(Ht=2),F.morphAttributes.color!==void 0&&(Ht=3);let Vt,Nt,G,at;if(nt){const It=Fi[nt];Vt=It.vertexShader,Nt=It.fragmentShader}else Vt=S.vertexShader,Nt=S.fragmentShader,o.update(S),G=o.getVertexShaderID(S),at=o.getFragmentShaderID(S);const it=e.getRenderTarget(),Ct=e.state.buffers.depth.getReversed(),Ot=H.isInstancedMesh===!0,wt=H.isBatchedMesh===!0,Ce=!!S.map,Kt=!!S.matcap,fe=!!j,Ae=!!S.aoMap,qt=!!S.lightMap,je=!!S.bumpMap,we=!!S.normalMap,Vn=!!S.displacementMap,O=!!S.emissiveMap,Ye=!!S.metalnessMap,Qt=!!S.roughnessMap,Se=S.anisotropy>0,ht=S.clearcoat>0,Ne=S.dispersion>0,b=S.iridescence>0,x=S.sheen>0,B=S.transmission>0,Q=Se&&!!S.anisotropyMap,et=ht&&!!S.clearcoatMap,st=ht&&!!S.clearcoatNormalMap,ut=ht&&!!S.clearcoatRoughnessMap,Y=b&&!!S.iridescenceMap,$=b&&!!S.iridescenceThicknessMap,mt=x&&!!S.sheenColorMap,xt=x&&!!S.sheenRoughnessMap,lt=!!S.specularMap,rt=!!S.specularColorMap,Lt=!!S.specularIntensityMap,Bt=B&&!!S.transmissionMap,ne=B&&!!S.thicknessMap,L=!!S.gradientMap,ot=!!S.alphaMap,Z=S.alphaTest>0,_t=!!S.alphaHash,ct=!!S.extensions;let tt=Zi;S.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(tt=e.toneMapping);const Et={shaderID:nt,shaderType:S.type,shaderName:S.name,vertexShader:Vt,fragmentShader:Nt,defines:S.defines,customVertexShaderID:G,customFragmentShaderID:at,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:u,batching:wt,batchingColor:wt&&H._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&H.instanceColor!==null,instancingMorph:Ot&&H.morphTexture!==null,outputColorSpace:it===null?e.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Jt.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:Ce,matcap:Kt,envMap:fe,envMapMode:fe&&j.mapping,envMapCubeUVHeight:J,aoMap:Ae,lightMap:qt,bumpMap:je,normalMap:we,displacementMap:Vn,emissiveMap:O,normalMapObjectSpace:we&&S.normalMapType===rA,normalMapTangentSpace:we&&S.normalMapType===H_,packedNormalMap:we&&S.normalMapType===H_&&H2(S.normalMap.format),metalnessMap:Ye,roughnessMap:Qt,anisotropy:Se,anisotropyMap:Q,clearcoat:ht,clearcoatMap:et,clearcoatNormalMap:st,clearcoatRoughnessMap:ut,dispersion:Ne,iridescence:b,iridescenceMap:Y,iridescenceThicknessMap:$,sheen:x,sheenColorMap:mt,sheenRoughnessMap:xt,specularMap:lt,specularColorMap:rt,specularIntensityMap:Lt,transmission:B,transmissionMap:Bt,thicknessMap:ne,gradientMap:L,opaque:S.transparent===!1&&S.blending===Jr&&S.alphaToCoverage===!1,alphaMap:ot,alphaTest:Z,alphaHash:_t,combine:S.combine,mapUv:Ce&&_(S.map.channel),aoMapUv:Ae&&_(S.aoMap.channel),lightMapUv:qt&&_(S.lightMap.channel),bumpMapUv:je&&_(S.bumpMap.channel),normalMapUv:we&&_(S.normalMap.channel),displacementMapUv:Vn&&_(S.displacementMap.channel),emissiveMapUv:O&&_(S.emissiveMap.channel),metalnessMapUv:Ye&&_(S.metalnessMap.channel),roughnessMapUv:Qt&&_(S.roughnessMap.channel),anisotropyMapUv:Q&&_(S.anisotropyMap.channel),clearcoatMapUv:et&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:st&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ut&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Y&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:$&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:xt&&_(S.sheenRoughnessMap.channel),specularMapUv:lt&&_(S.specularMap.channel),specularColorMapUv:rt&&_(S.specularColorMap.channel),specularIntensityMapUv:Lt&&_(S.specularIntensityMap.channel),transmissionMapUv:Bt&&_(S.transmissionMap.channel),thicknessMapUv:ne&&_(S.thicknessMap.channel),alphaMapUv:ot&&_(S.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(we||Se),vertexNormals:!!F.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!F.attributes.uv&&(Ce||ot),fog:!!W,useFog:S.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||F.attributes.normal===void 0&&we===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Ct,skinning:H.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Ht,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:q.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:S.dithering,shadowMapEnabled:e.shadowMap.enabled&&U.length>0,shadowMapType:e.shadowMap.type,toneMapping:tt,decodeVideoTexture:Ce&&S.map.isVideoTexture===!0&&Jt.getTransfer(S.map.colorSpace)===re,decodeVideoTextureEmissive:O&&S.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(S.emissiveMap.colorSpace)===re,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ha,flipSided:S.side===zn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ct&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&S.extensions.multiDraw===!0||wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function g(S){const R=[];if(S.shaderID?R.push(S.shaderID):(R.push(S.customVertexShaderID),R.push(S.customFragmentShaderID)),S.defines!==void 0)for(const U in S.defines)R.push(U),R.push(S.defines[U]);return S.isRawShaderMaterial===!1&&(f(R,S),m(R,S),R.push(e.outputColorSpace)),R.push(S.customProgramCacheKey),R.join()}function f(S,R){S.push(R.precision),S.push(R.outputColorSpace),S.push(R.envMapMode),S.push(R.envMapCubeUVHeight),S.push(R.mapUv),S.push(R.alphaMapUv),S.push(R.lightMapUv),S.push(R.aoMapUv),S.push(R.bumpMapUv),S.push(R.normalMapUv),S.push(R.displacementMapUv),S.push(R.emissiveMapUv),S.push(R.metalnessMapUv),S.push(R.roughnessMapUv),S.push(R.anisotropyMapUv),S.push(R.clearcoatMapUv),S.push(R.clearcoatNormalMapUv),S.push(R.clearcoatRoughnessMapUv),S.push(R.iridescenceMapUv),S.push(R.iridescenceThicknessMapUv),S.push(R.sheenColorMapUv),S.push(R.sheenRoughnessMapUv),S.push(R.specularMapUv),S.push(R.specularColorMapUv),S.push(R.specularIntensityMapUv),S.push(R.transmissionMapUv),S.push(R.thicknessMapUv),S.push(R.combine),S.push(R.fogExp2),S.push(R.sizeAttenuation),S.push(R.morphTargetsCount),S.push(R.morphAttributeCount),S.push(R.numDirLights),S.push(R.numPointLights),S.push(R.numSpotLights),S.push(R.numSpotLightMaps),S.push(R.numHemiLights),S.push(R.numRectAreaLights),S.push(R.numDirLightShadows),S.push(R.numPointLightShadows),S.push(R.numSpotLightShadows),S.push(R.numSpotLightShadowsWithMaps),S.push(R.numLightProbes),S.push(R.shadowMapType),S.push(R.toneMapping),S.push(R.numClippingPlanes),S.push(R.numClipIntersection),S.push(R.depthPacking)}function m(S,R){r.disableAll(),R.instancing&&r.enable(0),R.instancingColor&&r.enable(1),R.instancingMorph&&r.enable(2),R.matcap&&r.enable(3),R.envMap&&r.enable(4),R.normalMapObjectSpace&&r.enable(5),R.normalMapTangentSpace&&r.enable(6),R.clearcoat&&r.enable(7),R.iridescence&&r.enable(8),R.alphaTest&&r.enable(9),R.vertexColors&&r.enable(10),R.vertexAlphas&&r.enable(11),R.vertexUv1s&&r.enable(12),R.vertexUv2s&&r.enable(13),R.vertexUv3s&&r.enable(14),R.vertexTangents&&r.enable(15),R.anisotropy&&r.enable(16),R.alphaHash&&r.enable(17),R.batching&&r.enable(18),R.dispersion&&r.enable(19),R.batchingColor&&r.enable(20),R.gradientMap&&r.enable(21),R.packedNormalMap&&r.enable(22),R.vertexNormals&&r.enable(23),S.push(r.mask),r.disableAll(),R.fog&&r.enable(0),R.useFog&&r.enable(1),R.flatShading&&r.enable(2),R.logarithmicDepthBuffer&&r.enable(3),R.reversedDepthBuffer&&r.enable(4),R.skinning&&r.enable(5),R.morphTargets&&r.enable(6),R.morphNormals&&r.enable(7),R.morphColors&&r.enable(8),R.premultipliedAlpha&&r.enable(9),R.shadowMapEnabled&&r.enable(10),R.doubleSided&&r.enable(11),R.flipSided&&r.enable(12),R.useDepthPacking&&r.enable(13),R.dithering&&r.enable(14),R.transmission&&r.enable(15),R.sheen&&r.enable(16),R.opaque&&r.enable(17),R.pointsUvs&&r.enable(18),R.decodeVideoTexture&&r.enable(19),R.decodeVideoTextureEmissive&&r.enable(20),R.alphaToCoverage&&r.enable(21),R.numLightProbeGrids>0&&r.enable(22),S.push(r.mask)}function v(S){const R=p[S.type];let U;if(R){const D=Fi[R];U=vo.clone(D.uniforms)}else U=S.uniforms;return U}function y(S,R){let U=h.get(R);return U!==void 0?++U.usedTimes:(U=new I2(e,R,S,a),c.push(U),h.set(R,U)),U}function A(S){if(--S.usedTimes===0){const R=c.indexOf(S);c[R]=c[c.length-1],c.pop(),h.delete(S.cacheKey),S.destroy()}}function T(S){o.remove(S)}function C(){o.dispose()}return{getParameters:M,getProgramCacheKey:g,getUniforms:v,acquireProgram:y,releaseProgram:A,releaseShaderCache:T,programs:c,dispose:C}}function V2(){let e=new WeakMap;function t(r){return e.has(r)}function n(r){let o=e.get(r);return o===void 0&&(o={},e.set(r,o)),o}function i(r){e.delete(r)}function a(r,o,l){e.get(r)[o]=l}function s(){e=new WeakMap}return{has:t,get:n,remove:i,update:a,dispose:s}}function X2(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function Hv(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Gv(){const e=[];let t=0;const n=[],i=[],a=[];function s(){t=0,n.length=0,i.length=0,a.length=0}function r(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,_,M,g,f){let m=e[t];return m===void 0?(m={id:u.id,object:u,geometry:p,material:_,materialVariant:r(u),groupOrder:M,renderOrder:u.renderOrder,z:g,group:f},e[t]=m):(m.id=u.id,m.object=u,m.geometry=p,m.material=_,m.materialVariant=r(u),m.groupOrder=M,m.renderOrder=u.renderOrder,m.z=g,m.group=f),t++,m}function l(u,p,_,M,g,f){const m=o(u,p,_,M,g,f);_.transmission>0?i.push(m):_.transparent===!0?a.push(m):n.push(m)}function c(u,p,_,M,g,f){const m=o(u,p,_,M,g,f);_.transmission>0?i.unshift(m):_.transparent===!0?a.unshift(m):n.unshift(m)}function h(u,p){n.length>1&&n.sort(u||X2),i.length>1&&i.sort(p||Hv),a.length>1&&a.sort(p||Hv)}function d(){for(let u=t,p=e.length;u<p;u++){const _=e[u];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:a,init:s,push:l,unshift:c,finish:d,sort:h}}function k2(){let e=new WeakMap;function t(i,a){const s=e.get(i);let r;return s===void 0?(r=new Gv,e.set(i,[r])):a>=s.length?(r=new Gv,s.push(r)):r=s[a],r}function n(){e=new WeakMap}return{get:t,dispose:n}}function j2(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new P,color:new Yt};break;case"SpotLight":n={position:new P,direction:new P,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new P,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new P,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":n={color:new Yt,position:new P,halfWidth:new P,halfHeight:new P};break}return e[t.id]=n,n}}}function Y2(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}let q2=0;function W2(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function Z2(e){const t=new j2,n=Y2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);const a=new P,s=new Pe,r=new Pe;function o(c){let h=0,d=0,u=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let p=0,_=0,M=0,g=0,f=0,m=0,v=0,y=0,A=0,T=0,C=0;c.sort(W2);for(let R=0,U=c.length;R<U;R++){const D=c[R],H=D.color,q=D.intensity,W=D.distance;let F=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Js?F=D.shadow.map.texture:F=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=H.r*q,d+=H.g*q,u+=H.b*q;else if(D.isLightProbe){for(let w=0;w<9;w++)i.probe[w].addScaledVector(D.sh.coefficients[w],q);C++}else if(D.isDirectionalLight){const w=t.get(D);if(w.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const I=D.shadow,j=n.get(D);j.shadowIntensity=I.intensity,j.shadowBias=I.bias,j.shadowNormalBias=I.normalBias,j.shadowRadius=I.radius,j.shadowMapSize=I.mapSize,i.directionalShadow[p]=j,i.directionalShadowMap[p]=F,i.directionalShadowMatrix[p]=D.shadow.matrix,m++}i.directional[p]=w,p++}else if(D.isSpotLight){const w=t.get(D);w.position.setFromMatrixPosition(D.matrixWorld),w.color.copy(H).multiplyScalar(q),w.distance=W,w.coneCos=Math.cos(D.angle),w.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),w.decay=D.decay,i.spot[M]=w;const I=D.shadow;if(D.map&&(i.spotLightMap[A]=D.map,A++,I.updateMatrices(D),D.castShadow&&T++),i.spotLightMatrix[M]=I.matrix,D.castShadow){const j=n.get(D);j.shadowIntensity=I.intensity,j.shadowBias=I.bias,j.shadowNormalBias=I.normalBias,j.shadowRadius=I.radius,j.shadowMapSize=I.mapSize,i.spotShadow[M]=j,i.spotShadowMap[M]=F,y++}M++}else if(D.isRectAreaLight){const w=t.get(D);w.color.copy(H).multiplyScalar(q),w.halfWidth.set(D.width*.5,0,0),w.halfHeight.set(0,D.height*.5,0),i.rectArea[g]=w,g++}else if(D.isPointLight){const w=t.get(D);if(w.color.copy(D.color).multiplyScalar(D.intensity),w.distance=D.distance,w.decay=D.decay,D.castShadow){const I=D.shadow,j=n.get(D);j.shadowIntensity=I.intensity,j.shadowBias=I.bias,j.shadowNormalBias=I.normalBias,j.shadowRadius=I.radius,j.shadowMapSize=I.mapSize,j.shadowCameraNear=I.camera.near,j.shadowCameraFar=I.camera.far,i.pointShadow[_]=j,i.pointShadowMap[_]=F,i.pointShadowMatrix[_]=D.shadow.matrix,v++}i.point[_]=w,_++}else if(D.isHemisphereLight){const w=t.get(D);w.skyColor.copy(D.color).multiplyScalar(q),w.groundColor.copy(D.groundColor).multiplyScalar(q),i.hemi[f]=w,f++}}g>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ft.LTC_FLOAT_1,i.rectAreaLTC2=ft.LTC_FLOAT_2):(i.rectAreaLTC1=ft.LTC_HALF_1,i.rectAreaLTC2=ft.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const S=i.hash;(S.directionalLength!==p||S.pointLength!==_||S.spotLength!==M||S.rectAreaLength!==g||S.hemiLength!==f||S.numDirectionalShadows!==m||S.numPointShadows!==v||S.numSpotShadows!==y||S.numSpotMaps!==A||S.numLightProbes!==C)&&(i.directional.length=p,i.spot.length=M,i.rectArea.length=g,i.point.length=_,i.hemi.length=f,i.directionalShadow.length=m,i.directionalShadowMap.length=m,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=m,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+A-T,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=C,S.directionalLength=p,S.pointLength=_,S.spotLength=M,S.rectAreaLength=g,S.hemiLength=f,S.numDirectionalShadows=m,S.numPointShadows=v,S.numSpotShadows=y,S.numSpotMaps=A,S.numLightProbes=C,i.version=q2++)}function l(c,h){let d=0,u=0,p=0,_=0,M=0;const g=h.matrixWorldInverse;for(let f=0,m=c.length;f<m;f++){const v=c[f];if(v.isDirectionalLight){const y=i.directional[d];y.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(a),y.direction.transformDirection(g),d++}else if(v.isSpotLight){const y=i.spot[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(a),y.direction.transformDirection(g),p++}else if(v.isRectAreaLight){const y=i.rectArea[_];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),r.identity(),s.copy(v.matrixWorld),s.premultiply(g),r.extractRotation(s),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),_++}else if(v.isPointLight){const y=i.point[u];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(g),u++}else if(v.isHemisphereLight){const y=i.hemi[M];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(g),M++}}}return{setup:o,setupView:l,state:i}}function Vv(e){const t=new Z2(e),n=[],i=[],a=[];function s(u){d.camera=u,n.length=0,i.length=0,a.length=0}function r(u){n.push(u)}function o(u){i.push(u)}function l(u){a.push(u)}function c(){t.setup(n)}function h(u){t.setupView(n,u)}const d={lightsArray:n,shadowsArray:i,lightProbeGridArray:a,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:c,setupLightsView:h,pushLight:r,pushShadow:o,pushLightProbeGrid:l}}function K2(e){let t=new WeakMap;function n(a,s=0){const r=t.get(a);let o;return r===void 0?(o=new Vv(e),t.set(a,[o])):s>=r.length?(o=new Vv(e),r.push(o)):o=r[s],o}function i(){t=new WeakMap}return{get:n,dispose:i}}const Q2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J2=`uniform sampler2D shadow_pass;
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
}`,$2=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],tD=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Xv=new Pe,ko=new P,Zh=new P;function eD(e,t,n){let i=new CM;const a=new At,s=new At,r=new Be,o=new fR,l=new hR,c={},h=n.maxTextureSize,d={[gs]:zn,[zn]:gs,[ha]:ha},u=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:Q2,fragmentShader:J2}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const _=new ii;_.setAttribute("position",new Ki(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new $i(_,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mu;let f=this.type;this.render=function(T,C,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===z1&&(Rt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=mu);const R=e.getRenderTarget(),U=e.getActiveCubeFace(),D=e.getActiveMipmapLevel(),H=e.state;H.setBlending(Wi),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const q=f!==this.type;q&&C.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(F=>F.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,F=T.length;W<F;W++){const w=T[W],I=w.shadow;if(I===void 0){Rt("WebGLShadowMap:",w,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;a.copy(I.mapSize);const j=I.getFrameExtents();a.multiply(j),s.copy(I.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(s.x=Math.floor(h/j.x),a.x=s.x*j.x,I.mapSize.x=s.x),a.y>h&&(s.y=Math.floor(h/j.y),a.y=s.y*j.y,I.mapSize.y=s.y));const J=e.state.buffers.depth.getReversed();if(I.camera._reversedDepth=J,I.map===null||q===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===Qo){if(w.isPointLight){Rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new Rn(a.x,a.y,{format:Js,type:Fn,minFilter:_n,magFilter:_n,generateMipmaps:!1}),I.map.texture.name=w.name+".shadowMap",I.map.depthTexture=new go(a.x,a.y,ki),I.map.depthTexture.name=w.name+".shadowMapDepth",I.map.depthTexture.format=ba,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=ln,I.map.depthTexture.magFilter=ln}else w.isPointLight?(I.map=new IM(a.x),I.map.depthTexture=new oR(a.x,Ji)):(I.map=new Rn(a.x,a.y),I.map.depthTexture=new go(a.x,a.y,Ji)),I.map.depthTexture.name=w.name+".shadowMap",I.map.depthTexture.format=ba,this.type===mu?(I.map.depthTexture.compareFunction=J?Tg:bg,I.map.depthTexture.minFilter=_n,I.map.depthTexture.magFilter=_n):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=ln,I.map.depthTexture.magFilter=ln);I.camera.updateProjectionMatrix()}const nt=I.map.isWebGLCubeRenderTarget?6:1;for(let gt=0;gt<nt;gt++){if(I.map.isWebGLCubeRenderTarget)e.setRenderTarget(I.map,gt),e.clear();else{gt===0&&(e.setRenderTarget(I.map),e.clear());const yt=I.getViewport(gt);r.set(s.x*yt.x,s.y*yt.y,s.x*yt.z,s.y*yt.w),H.viewport(r)}if(w.isPointLight){const yt=I.camera,Ht=I.matrix,Vt=w.distance||yt.far;Vt!==yt.far&&(yt.far=Vt,yt.updateProjectionMatrix()),ko.setFromMatrixPosition(w.matrixWorld),yt.position.copy(ko),Zh.copy(yt.position),Zh.add($2[gt]),yt.up.copy(tD[gt]),yt.lookAt(Zh),yt.updateMatrixWorld(),Ht.makeTranslation(-ko.x,-ko.y,-ko.z),Xv.multiplyMatrices(yt.projectionMatrix,yt.matrixWorldInverse),I._frustum.setFromProjectionMatrix(Xv,yt.coordinateSystem,yt.reversedDepth)}else I.updateMatrices(w);i=I.getFrustum(),y(C,S,I.camera,w,this.type)}I.isPointLightShadow!==!0&&this.type===Qo&&m(I,S),I.needsUpdate=!1}f=this.type,g.needsUpdate=!1,e.setRenderTarget(R,U,D)};function m(T,C){const S=t.update(M);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Rn(a.x,a.y,{format:Js,type:Fn})),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(C,null,S,u,M,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(C,null,S,p,M,null)}function v(T,C,S,R){let U=null;const D=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)U=D;else if(U=S.isPointLight===!0?l:o,e.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const H=U.uuid,q=C.uuid;let W=c[H];W===void 0&&(W={},c[H]=W);let F=W[q];F===void 0&&(F=U.clone(),W[q]=F,C.addEventListener("dispose",A)),U=F}if(U.visible=C.visible,U.wireframe=C.wireframe,R===Qo?U.side=C.shadowSide!==null?C.shadowSide:C.side:U.side=C.shadowSide!==null?C.shadowSide:d[C.side],U.alphaMap=C.alphaMap,U.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,U.map=C.map,U.clipShadows=C.clipShadows,U.clippingPlanes=C.clippingPlanes,U.clipIntersection=C.clipIntersection,U.displacementMap=C.displacementMap,U.displacementScale=C.displacementScale,U.displacementBias=C.displacementBias,U.wireframeLinewidth=C.wireframeLinewidth,U.linewidth=C.linewidth,S.isPointLight===!0&&U.isMeshDistanceMaterial===!0){const H=e.properties.get(U);H.light=S}return U}function y(T,C,S,R,U){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&U===Qo)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);const q=t.update(T),W=T.material;if(Array.isArray(W)){const F=q.groups;for(let w=0,I=F.length;w<I;w++){const j=F[w],J=W[j.materialIndex];if(J&&J.visible){const nt=v(T,J,R,U);T.onBeforeShadow(e,T,C,S,q,nt,j),e.renderBufferDirect(S,null,q,nt,T,j),T.onAfterShadow(e,T,C,S,q,nt,j)}}}else if(W.visible){const F=v(T,W,R,U);T.onBeforeShadow(e,T,C,S,q,F,null),e.renderBufferDirect(S,null,q,F,T,null),T.onAfterShadow(e,T,C,S,q,F,null)}}const H=T.children;for(let q=0,W=H.length;q<W;q++)y(H[q],C,S,R,U)}function A(T){T.target.removeEventListener("dispose",A);for(const S in c){const R=c[S],U=T.target.uuid;U in R&&(R[U].dispose(),delete R[U])}}}function nD(e,t){function n(){let L=!1;const ot=new Be;let Z=null;const _t=new Be(0,0,0,0);return{setMask:function(ct){Z!==ct&&!L&&(e.colorMask(ct,ct,ct,ct),Z=ct)},setLocked:function(ct){L=ct},setClear:function(ct,tt,Et,It,Ie){Ie===!0&&(ct*=It,tt*=It,Et*=It),ot.set(ct,tt,Et,It),_t.equals(ot)===!1&&(e.clearColor(ct,tt,Et,It),_t.copy(ot))},reset:function(){L=!1,Z=null,_t.set(-1,0,0,0)}}}function i(){let L=!1,ot=!1,Z=null,_t=null,ct=null;return{setReversed:function(tt){if(ot!==tt){const Et=t.get("EXT_clip_control");tt?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT),ot=tt;const It=ct;ct=null,this.setClear(It)}},getReversed:function(){return ot},setTest:function(tt){tt?it(e.DEPTH_TEST):Ct(e.DEPTH_TEST)},setMask:function(tt){Z!==tt&&!L&&(e.depthMask(tt),Z=tt)},setFunc:function(tt){if(ot&&(tt=gA[tt]),_t!==tt){switch(tt){case pp:e.depthFunc(e.NEVER);break;case mp:e.depthFunc(e.ALWAYS);break;case gp:e.depthFunc(e.LESS);break;case po:e.depthFunc(e.LEQUAL);break;case _p:e.depthFunc(e.EQUAL);break;case vp:e.depthFunc(e.GEQUAL);break;case xp:e.depthFunc(e.GREATER);break;case Sp:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}_t=tt}},setLocked:function(tt){L=tt},setClear:function(tt){ct!==tt&&(ct=tt,ot&&(tt=1-tt),e.clearDepth(tt))},reset:function(){L=!1,Z=null,_t=null,ct=null,ot=!1}}}function a(){let L=!1,ot=null,Z=null,_t=null,ct=null,tt=null,Et=null,It=null,Ie=null;return{setTest:function(he){L||(he?it(e.STENCIL_TEST):Ct(e.STENCIL_TEST))},setMask:function(he){ot!==he&&!L&&(e.stencilMask(he),ot=he)},setFunc:function(he,na,Di){(Z!==he||_t!==na||ct!==Di)&&(e.stencilFunc(he,na,Di),Z=he,_t=na,ct=Di)},setOp:function(he,na,Di){(tt!==he||Et!==na||It!==Di)&&(e.stencilOp(he,na,Di),tt=he,Et=na,It=Di)},setLocked:function(he){L=he},setClear:function(he){Ie!==he&&(e.clearStencil(he),Ie=he)},reset:function(){L=!1,ot=null,Z=null,_t=null,ct=null,tt=null,Et=null,It=null,Ie=null}}}const s=new n,r=new i,o=new a,l=new WeakMap,c=new WeakMap;let h={},d={},u={},p=new WeakMap,_=[],M=null,g=!1,f=null,m=null,v=null,y=null,A=null,T=null,C=null,S=new Yt(0,0,0),R=0,U=!1,D=null,H=null,q=null,W=null,F=null;const w=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,j=0;const J=e.getParameter(e.VERSION);J.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(J)[1]),I=j>=1):J.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),I=j>=2);let nt=null,gt={};const yt=e.getParameter(e.SCISSOR_BOX),Ht=e.getParameter(e.VIEWPORT),Vt=new Be().fromArray(yt),Nt=new Be().fromArray(Ht);function G(L,ot,Z,_t){const ct=new Uint8Array(4),tt=e.createTexture();e.bindTexture(L,tt),e.texParameteri(L,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(L,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Et=0;Et<Z;Et++)L===e.TEXTURE_3D||L===e.TEXTURE_2D_ARRAY?e.texImage3D(ot,0,e.RGBA,1,1,_t,0,e.RGBA,e.UNSIGNED_BYTE,ct):e.texImage2D(ot+Et,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ct);return tt}const at={};at[e.TEXTURE_2D]=G(e.TEXTURE_2D,e.TEXTURE_2D,1),at[e.TEXTURE_CUBE_MAP]=G(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[e.TEXTURE_2D_ARRAY]=G(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),at[e.TEXTURE_3D]=G(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),it(e.DEPTH_TEST),r.setFunc(po),je(!1),we(z_),it(e.CULL_FACE),Ae(Wi);function it(L){h[L]!==!0&&(e.enable(L),h[L]=!0)}function Ct(L){h[L]!==!1&&(e.disable(L),h[L]=!1)}function Ot(L,ot){return u[L]!==ot?(e.bindFramebuffer(L,ot),u[L]=ot,L===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=ot),L===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=ot),!0):!1}function wt(L,ot){let Z=_,_t=!1;if(L){Z=p.get(ot),Z===void 0&&(Z=[],p.set(ot,Z));const ct=L.textures;if(Z.length!==ct.length||Z[0]!==e.COLOR_ATTACHMENT0){for(let tt=0,Et=ct.length;tt<Et;tt++)Z[tt]=e.COLOR_ATTACHMENT0+tt;Z.length=ct.length,_t=!0}}else Z[0]!==e.BACK&&(Z[0]=e.BACK,_t=!0);_t&&e.drawBuffers(Z)}function Ce(L){return M!==L?(e.useProgram(L),M=L,!0):!1}const Kt={[Ns]:e.FUNC_ADD,[B1]:e.FUNC_SUBTRACT,[H1]:e.FUNC_REVERSE_SUBTRACT};Kt[G1]=e.MIN,Kt[V1]=e.MAX;const fe={[X1]:e.ZERO,[k1]:e.ONE,[j1]:e.SRC_COLOR,[hp]:e.SRC_ALPHA,[Q1]:e.SRC_ALPHA_SATURATE,[Z1]:e.DST_COLOR,[q1]:e.DST_ALPHA,[Y1]:e.ONE_MINUS_SRC_COLOR,[dp]:e.ONE_MINUS_SRC_ALPHA,[K1]:e.ONE_MINUS_DST_COLOR,[W1]:e.ONE_MINUS_DST_ALPHA,[J1]:e.CONSTANT_COLOR,[$1]:e.ONE_MINUS_CONSTANT_COLOR,[tA]:e.CONSTANT_ALPHA,[eA]:e.ONE_MINUS_CONSTANT_ALPHA};function Ae(L,ot,Z,_t,ct,tt,Et,It,Ie,he){if(L===Wi){g===!0&&(Ct(e.BLEND),g=!1);return}if(g===!1&&(it(e.BLEND),g=!0),L!==F1){if(L!==f||he!==U){if((m!==Ns||A!==Ns)&&(e.blendEquation(e.FUNC_ADD),m=Ns,A=Ns),he)switch(L){case Jr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ju:e.blendFunc(e.ONE,e.ONE);break;case F_:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case B_:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:te("WebGLState: Invalid blending: ",L);break}else switch(L){case Jr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Ju:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case F_:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case B_:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",L);break}v=null,y=null,T=null,C=null,S.set(0,0,0),R=0,f=L,U=he}return}ct=ct||ot,tt=tt||Z,Et=Et||_t,(ot!==m||ct!==A)&&(e.blendEquationSeparate(Kt[ot],Kt[ct]),m=ot,A=ct),(Z!==v||_t!==y||tt!==T||Et!==C)&&(e.blendFuncSeparate(fe[Z],fe[_t],fe[tt],fe[Et]),v=Z,y=_t,T=tt,C=Et),(It.equals(S)===!1||Ie!==R)&&(e.blendColor(It.r,It.g,It.b,Ie),S.copy(It),R=Ie),f=L,U=!1}function qt(L,ot){L.side===ha?Ct(e.CULL_FACE):it(e.CULL_FACE);let Z=L.side===zn;ot&&(Z=!Z),je(Z),L.blending===Jr&&L.transparent===!1?Ae(Wi):Ae(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),r.setFunc(L.depthFunc),r.setTest(L.depthTest),r.setMask(L.depthWrite),s.setMask(L.colorWrite);const _t=L.stencilWrite;o.setTest(_t),_t&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),O(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?it(e.SAMPLE_ALPHA_TO_COVERAGE):Ct(e.SAMPLE_ALPHA_TO_COVERAGE)}function je(L){D!==L&&(L?e.frontFace(e.CW):e.frontFace(e.CCW),D=L)}function we(L){L!==P1?(it(e.CULL_FACE),L!==H&&(L===z_?e.cullFace(e.BACK):L===I1?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ct(e.CULL_FACE),H=L}function Vn(L){L!==q&&(I&&e.lineWidth(L),q=L)}function O(L,ot,Z){L?(it(e.POLYGON_OFFSET_FILL),(W!==ot||F!==Z)&&(W=ot,F=Z,r.getReversed()&&(ot=-ot),e.polygonOffset(ot,Z))):Ct(e.POLYGON_OFFSET_FILL)}function Ye(L){L?it(e.SCISSOR_TEST):Ct(e.SCISSOR_TEST)}function Qt(L){L===void 0&&(L=e.TEXTURE0+w-1),nt!==L&&(e.activeTexture(L),nt=L)}function Se(L,ot,Z){Z===void 0&&(nt===null?Z=e.TEXTURE0+w-1:Z=nt);let _t=gt[Z];_t===void 0&&(_t={type:void 0,texture:void 0},gt[Z]=_t),(_t.type!==L||_t.texture!==ot)&&(nt!==Z&&(e.activeTexture(Z),nt=Z),e.bindTexture(L,ot||at[L]),_t.type=L,_t.texture=ot)}function ht(){const L=gt[nt];L!==void 0&&L.type!==void 0&&(e.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Ne(){try{e.compressedTexImage2D(...arguments)}catch(L){te("WebGLState:",L)}}function b(){try{e.compressedTexImage3D(...arguments)}catch(L){te("WebGLState:",L)}}function x(){try{e.texSubImage2D(...arguments)}catch(L){te("WebGLState:",L)}}function B(){try{e.texSubImage3D(...arguments)}catch(L){te("WebGLState:",L)}}function Q(){try{e.compressedTexSubImage2D(...arguments)}catch(L){te("WebGLState:",L)}}function et(){try{e.compressedTexSubImage3D(...arguments)}catch(L){te("WebGLState:",L)}}function st(){try{e.texStorage2D(...arguments)}catch(L){te("WebGLState:",L)}}function ut(){try{e.texStorage3D(...arguments)}catch(L){te("WebGLState:",L)}}function Y(){try{e.texImage2D(...arguments)}catch(L){te("WebGLState:",L)}}function $(){try{e.texImage3D(...arguments)}catch(L){te("WebGLState:",L)}}function mt(L){return d[L]!==void 0?d[L]:e.getParameter(L)}function xt(L,ot){d[L]!==ot&&(e.pixelStorei(L,ot),d[L]=ot)}function lt(L){Vt.equals(L)===!1&&(e.scissor(L.x,L.y,L.z,L.w),Vt.copy(L))}function rt(L){Nt.equals(L)===!1&&(e.viewport(L.x,L.y,L.z,L.w),Nt.copy(L))}function Lt(L,ot){let Z=c.get(ot);Z===void 0&&(Z=new WeakMap,c.set(ot,Z));let _t=Z.get(L);_t===void 0&&(_t=e.getUniformBlockIndex(ot,L.name),Z.set(L,_t))}function Bt(L,ot){const _t=c.get(ot).get(L);l.get(ot)!==_t&&(e.uniformBlockBinding(ot,_t,L.__bindingPointIndex),l.set(ot,_t))}function ne(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),h={},d={},nt=null,gt={},u={},p=new WeakMap,_=[],M=null,g=!1,f=null,m=null,v=null,y=null,A=null,T=null,C=null,S=new Yt(0,0,0),R=0,U=!1,D=null,H=null,q=null,W=null,F=null,Vt.set(0,0,e.canvas.width,e.canvas.height),Nt.set(0,0,e.canvas.width,e.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:it,disable:Ct,bindFramebuffer:Ot,drawBuffers:wt,useProgram:Ce,setBlending:Ae,setMaterial:qt,setFlipSided:je,setCullFace:we,setLineWidth:Vn,setPolygonOffset:O,setScissorTest:Ye,activeTexture:Qt,bindTexture:Se,unbindTexture:ht,compressedTexImage2D:Ne,compressedTexImage3D:b,texImage2D:Y,texImage3D:$,pixelStorei:xt,getParameter:mt,updateUBOMapping:Lt,uniformBlockBinding:Bt,texStorage2D:st,texStorage3D:ut,texSubImage2D:x,texSubImage3D:B,compressedTexSubImage2D:Q,compressedTexSubImage3D:et,scissor:lt,viewport:rt,reset:ne}}function iD(e,t,n,i,a,s,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new At,h=new WeakMap,d=new Set;let u;const p=new WeakMap;let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(b,x){return _?new OffscreenCanvas(b,x):sf("canvas")}function g(b,x,B){let Q=1;const et=Ne(b);if((et.width>B||et.height>B)&&(Q=B/Math.max(et.width,et.height)),Q<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const st=Math.floor(Q*et.width),ut=Math.floor(Q*et.height);u===void 0&&(u=M(st,ut));const Y=x?M(st,ut):u;return Y.width=st,Y.height=ut,Y.getContext("2d").drawImage(b,0,0,st,ut),Rt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+st+"x"+ut+")."),Y}else return"data"in b&&Rt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),b;return b}function f(b){return b.generateMipmaps}function m(b){e.generateMipmap(b)}function v(b){return b.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?e.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function y(b,x,B,Q,et,st=!1){if(b!==null){if(e[b]!==void 0)return e[b];Rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let ut;Q&&(ut=t.get("EXT_texture_norm16"),ut||Rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=x;if(x===e.RED&&(B===e.FLOAT&&(Y=e.R32F),B===e.HALF_FLOAT&&(Y=e.R16F),B===e.UNSIGNED_BYTE&&(Y=e.R8),B===e.UNSIGNED_SHORT&&ut&&(Y=ut.R16_EXT),B===e.SHORT&&ut&&(Y=ut.R16_SNORM_EXT)),x===e.RED_INTEGER&&(B===e.UNSIGNED_BYTE&&(Y=e.R8UI),B===e.UNSIGNED_SHORT&&(Y=e.R16UI),B===e.UNSIGNED_INT&&(Y=e.R32UI),B===e.BYTE&&(Y=e.R8I),B===e.SHORT&&(Y=e.R16I),B===e.INT&&(Y=e.R32I)),x===e.RG&&(B===e.FLOAT&&(Y=e.RG32F),B===e.HALF_FLOAT&&(Y=e.RG16F),B===e.UNSIGNED_BYTE&&(Y=e.RG8),B===e.UNSIGNED_SHORT&&ut&&(Y=ut.RG16_EXT),B===e.SHORT&&ut&&(Y=ut.RG16_SNORM_EXT)),x===e.RG_INTEGER&&(B===e.UNSIGNED_BYTE&&(Y=e.RG8UI),B===e.UNSIGNED_SHORT&&(Y=e.RG16UI),B===e.UNSIGNED_INT&&(Y=e.RG32UI),B===e.BYTE&&(Y=e.RG8I),B===e.SHORT&&(Y=e.RG16I),B===e.INT&&(Y=e.RG32I)),x===e.RGB_INTEGER&&(B===e.UNSIGNED_BYTE&&(Y=e.RGB8UI),B===e.UNSIGNED_SHORT&&(Y=e.RGB16UI),B===e.UNSIGNED_INT&&(Y=e.RGB32UI),B===e.BYTE&&(Y=e.RGB8I),B===e.SHORT&&(Y=e.RGB16I),B===e.INT&&(Y=e.RGB32I)),x===e.RGBA_INTEGER&&(B===e.UNSIGNED_BYTE&&(Y=e.RGBA8UI),B===e.UNSIGNED_SHORT&&(Y=e.RGBA16UI),B===e.UNSIGNED_INT&&(Y=e.RGBA32UI),B===e.BYTE&&(Y=e.RGBA8I),B===e.SHORT&&(Y=e.RGBA16I),B===e.INT&&(Y=e.RGBA32I)),x===e.RGB&&(B===e.UNSIGNED_SHORT&&ut&&(Y=ut.RGB16_EXT),B===e.SHORT&&ut&&(Y=ut.RGB16_SNORM_EXT),B===e.UNSIGNED_INT_5_9_9_9_REV&&(Y=e.RGB9_E5),B===e.UNSIGNED_INT_10F_11F_11F_REV&&(Y=e.R11F_G11F_B10F)),x===e.RGBA){const $=st?nf:Jt.getTransfer(et);B===e.FLOAT&&(Y=e.RGBA32F),B===e.HALF_FLOAT&&(Y=e.RGBA16F),B===e.UNSIGNED_BYTE&&(Y=$===re?e.SRGB8_ALPHA8:e.RGBA8),B===e.UNSIGNED_SHORT&&ut&&(Y=ut.RGBA16_EXT),B===e.SHORT&&ut&&(Y=ut.RGBA16_SNORM_EXT),B===e.UNSIGNED_SHORT_4_4_4_4&&(Y=e.RGBA4),B===e.UNSIGNED_SHORT_5_5_5_1&&(Y=e.RGB5_A1)}return(Y===e.R16F||Y===e.R32F||Y===e.RG16F||Y===e.RG32F||Y===e.RGBA16F||Y===e.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function A(b,x){let B;return b?x===null||x===Ji||x===Ul?B=e.DEPTH24_STENCIL8:x===ki?B=e.DEPTH32F_STENCIL8:x===Nl&&(B=e.DEPTH24_STENCIL8,Rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Ji||x===Ul?B=e.DEPTH_COMPONENT24:x===ki?B=e.DEPTH_COMPONENT32F:x===Nl&&(B=e.DEPTH_COMPONENT16),B}function T(b,x){return f(b)===!0||b.isFramebufferTexture&&b.minFilter!==ln&&b.minFilter!==_n?Math.log2(Math.max(x.width,x.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?x.mipmaps.length:1}function C(b){const x=b.target;x.removeEventListener("dispose",C),R(x),x.isVideoTexture&&h.delete(x),x.isHTMLTexture&&d.delete(x)}function S(b){const x=b.target;x.removeEventListener("dispose",S),D(x)}function R(b){const x=i.get(b);if(x.__webglInit===void 0)return;const B=b.source,Q=p.get(B);if(Q){const et=Q[x.__cacheKey];et.usedTimes--,et.usedTimes===0&&U(b),Object.keys(Q).length===0&&p.delete(B)}i.remove(b)}function U(b){const x=i.get(b);e.deleteTexture(x.__webglTexture);const B=b.source,Q=p.get(B);delete Q[x.__cacheKey],r.memory.textures--}function D(b){const x=i.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),i.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(x.__webglFramebuffer[Q]))for(let et=0;et<x.__webglFramebuffer[Q].length;et++)e.deleteFramebuffer(x.__webglFramebuffer[Q][et]);else e.deleteFramebuffer(x.__webglFramebuffer[Q]);x.__webglDepthbuffer&&e.deleteRenderbuffer(x.__webglDepthbuffer[Q])}else{if(Array.isArray(x.__webglFramebuffer))for(let Q=0;Q<x.__webglFramebuffer.length;Q++)e.deleteFramebuffer(x.__webglFramebuffer[Q]);else e.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&e.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&e.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Q=0;Q<x.__webglColorRenderbuffer.length;Q++)x.__webglColorRenderbuffer[Q]&&e.deleteRenderbuffer(x.__webglColorRenderbuffer[Q]);x.__webglDepthRenderbuffer&&e.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const B=b.textures;for(let Q=0,et=B.length;Q<et;Q++){const st=i.get(B[Q]);st.__webglTexture&&(e.deleteTexture(st.__webglTexture),r.memory.textures--),i.remove(B[Q])}i.remove(b)}let H=0;function q(){H=0}function W(){return H}function F(b){H=b}function w(){const b=H;return b>=a.maxTextures&&Rt("WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+a.maxTextures),H+=1,b}function I(b){const x=[];return x.push(b.wrapS),x.push(b.wrapT),x.push(b.wrapR||0),x.push(b.magFilter),x.push(b.minFilter),x.push(b.anisotropy),x.push(b.internalFormat),x.push(b.format),x.push(b.type),x.push(b.generateMipmaps),x.push(b.premultiplyAlpha),x.push(b.flipY),x.push(b.unpackAlignment),x.push(b.colorSpace),x.join()}function j(b,x){const B=i.get(b);if(b.isVideoTexture&&Se(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&B.__version!==b.version){const Q=b.image;if(Q===null)Rt("WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)Rt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ct(B,b,x);return}}else b.isExternalTexture&&(B.__webglTexture=b.sourceTexture?b.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,B.__webglTexture,e.TEXTURE0+x)}function J(b,x){const B=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&B.__version!==b.version){Ct(B,b,x);return}else b.isExternalTexture&&(B.__webglTexture=b.sourceTexture?b.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,B.__webglTexture,e.TEXTURE0+x)}function nt(b,x){const B=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&B.__version!==b.version){Ct(B,b,x);return}n.bindTexture(e.TEXTURE_3D,B.__webglTexture,e.TEXTURE0+x)}function gt(b,x){const B=i.get(b);if(b.isCubeDepthTexture!==!0&&b.version>0&&B.__version!==b.version){Ot(B,b,x);return}n.bindTexture(e.TEXTURE_CUBE_MAP,B.__webglTexture,e.TEXTURE0+x)}const yt={[yp]:e.REPEAT,[pa]:e.CLAMP_TO_EDGE,[Mp]:e.MIRRORED_REPEAT},Ht={[ln]:e.NEAREST,[aA]:e.NEAREST_MIPMAP_NEAREST,[_c]:e.NEAREST_MIPMAP_LINEAR,[_n]:e.LINEAR,[Sh]:e.LINEAR_MIPMAP_NEAREST,[Ps]:e.LINEAR_MIPMAP_LINEAR},Vt={[oA]:e.NEVER,[hA]:e.ALWAYS,[lA]:e.LESS,[bg]:e.LEQUAL,[cA]:e.EQUAL,[Tg]:e.GEQUAL,[uA]:e.GREATER,[fA]:e.NOTEQUAL};function Nt(b,x){if(x.type===ki&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===_n||x.magFilter===Sh||x.magFilter===_c||x.magFilter===Ps||x.minFilter===_n||x.minFilter===Sh||x.minFilter===_c||x.minFilter===Ps)&&Rt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(b,e.TEXTURE_WRAP_S,yt[x.wrapS]),e.texParameteri(b,e.TEXTURE_WRAP_T,yt[x.wrapT]),(b===e.TEXTURE_3D||b===e.TEXTURE_2D_ARRAY)&&e.texParameteri(b,e.TEXTURE_WRAP_R,yt[x.wrapR]),e.texParameteri(b,e.TEXTURE_MAG_FILTER,Ht[x.magFilter]),e.texParameteri(b,e.TEXTURE_MIN_FILTER,Ht[x.minFilter]),x.compareFunction&&(e.texParameteri(b,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(b,e.TEXTURE_COMPARE_FUNC,Vt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ln||x.minFilter!==_c&&x.minFilter!==Ps||x.type===ki&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");e.texParameterf(b,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,a.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function G(b,x){let B=!1;b.__webglInit===void 0&&(b.__webglInit=!0,x.addEventListener("dispose",C));const Q=x.source;let et=p.get(Q);et===void 0&&(et={},p.set(Q,et));const st=I(x);if(st!==b.__cacheKey){et[st]===void 0&&(et[st]={texture:e.createTexture(),usedTimes:0},r.memory.textures++,B=!0),et[st].usedTimes++;const ut=et[b.__cacheKey];ut!==void 0&&(et[b.__cacheKey].usedTimes--,ut.usedTimes===0&&U(x)),b.__cacheKey=st,b.__webglTexture=et[st].texture}return B}function at(b,x,B){return Math.floor(Math.floor(b/B)/x)}function it(b,x,B,Q){const st=b.updateRanges;if(st.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,x.width,x.height,B,Q,x.data);else{st.sort((xt,lt)=>xt.start-lt.start);let ut=0;for(let xt=1;xt<st.length;xt++){const lt=st[ut],rt=st[xt],Lt=lt.start+lt.count,Bt=at(rt.start,x.width,4),ne=at(lt.start,x.width,4);rt.start<=Lt+1&&Bt===ne&&at(rt.start+rt.count-1,x.width,4)===Bt?lt.count=Math.max(lt.count,rt.start+rt.count-lt.start):(++ut,st[ut]=rt)}st.length=ut+1;const Y=n.getParameter(e.UNPACK_ROW_LENGTH),$=n.getParameter(e.UNPACK_SKIP_PIXELS),mt=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,x.width);for(let xt=0,lt=st.length;xt<lt;xt++){const rt=st[xt],Lt=Math.floor(rt.start/4),Bt=Math.ceil(rt.count/4),ne=Lt%x.width,L=Math.floor(Lt/x.width),ot=Bt,Z=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,ne),n.pixelStorei(e.UNPACK_SKIP_ROWS,L),n.texSubImage2D(e.TEXTURE_2D,0,ne,L,ot,Z,B,Q,x.data)}b.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,Y),n.pixelStorei(e.UNPACK_SKIP_PIXELS,$),n.pixelStorei(e.UNPACK_SKIP_ROWS,mt)}}function Ct(b,x,B){let Q=e.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Q=e.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Q=e.TEXTURE_3D);const et=G(b,x),st=x.source;n.bindTexture(Q,b.__webglTexture,e.TEXTURE0+B);const ut=i.get(st);if(st.version!==ut.__version||et===!0){if(n.activeTexture(e.TEXTURE0+B),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){const Z=Jt.getPrimaries(Jt.workingColorSpace),_t=x.colorSpace===qa?null:Jt.getPrimaries(x.colorSpace),ct=x.colorSpace===qa||Z===_t?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct)}n.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment);let $=g(x.image,!1,a.maxTextureSize);$=ht(x,$);const mt=s.convert(x.format,x.colorSpace),xt=s.convert(x.type);let lt=y(x.internalFormat,mt,xt,x.normalized,x.colorSpace,x.isVideoTexture);Nt(Q,x);let rt;const Lt=x.mipmaps,Bt=x.isVideoTexture!==!0,ne=ut.__version===void 0||et===!0,L=st.dataReady,ot=T(x,$);if(x.isDepthTexture)lt=A(x.format===Is,x.type),ne&&(Bt?n.texStorage2D(e.TEXTURE_2D,1,lt,$.width,$.height):n.texImage2D(e.TEXTURE_2D,0,lt,$.width,$.height,0,mt,xt,null));else if(x.isDataTexture)if(Lt.length>0){Bt&&ne&&n.texStorage2D(e.TEXTURE_2D,ot,lt,Lt[0].width,Lt[0].height);for(let Z=0,_t=Lt.length;Z<_t;Z++)rt=Lt[Z],Bt?L&&n.texSubImage2D(e.TEXTURE_2D,Z,0,0,rt.width,rt.height,mt,xt,rt.data):n.texImage2D(e.TEXTURE_2D,Z,lt,rt.width,rt.height,0,mt,xt,rt.data);x.generateMipmaps=!1}else Bt?(ne&&n.texStorage2D(e.TEXTURE_2D,ot,lt,$.width,$.height),L&&it(x,$,mt,xt)):n.texImage2D(e.TEXTURE_2D,0,lt,$.width,$.height,0,mt,xt,$.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Bt&&ne&&n.texStorage3D(e.TEXTURE_2D_ARRAY,ot,lt,Lt[0].width,Lt[0].height,$.depth);for(let Z=0,_t=Lt.length;Z<_t;Z++)if(rt=Lt[Z],x.format!==Ri)if(mt!==null)if(Bt){if(L)if(x.layerUpdates.size>0){const ct=Sv(rt.width,rt.height,x.format,x.type);for(const tt of x.layerUpdates){const Et=rt.data.subarray(tt*ct/rt.data.BYTES_PER_ELEMENT,(tt+1)*ct/rt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,tt,rt.width,rt.height,1,mt,Et)}x.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,rt.width,rt.height,$.depth,mt,rt.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Z,lt,rt.width,rt.height,$.depth,0,rt.data,0,0);else Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?L&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,Z,0,0,0,rt.width,rt.height,$.depth,mt,xt,rt.data):n.texImage3D(e.TEXTURE_2D_ARRAY,Z,lt,rt.width,rt.height,$.depth,0,mt,xt,rt.data)}else{Bt&&ne&&n.texStorage2D(e.TEXTURE_2D,ot,lt,Lt[0].width,Lt[0].height);for(let Z=0,_t=Lt.length;Z<_t;Z++)rt=Lt[Z],x.format!==Ri?mt!==null?Bt?L&&n.compressedTexSubImage2D(e.TEXTURE_2D,Z,0,0,rt.width,rt.height,mt,rt.data):n.compressedTexImage2D(e.TEXTURE_2D,Z,lt,rt.width,rt.height,0,rt.data):Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?L&&n.texSubImage2D(e.TEXTURE_2D,Z,0,0,rt.width,rt.height,mt,xt,rt.data):n.texImage2D(e.TEXTURE_2D,Z,lt,rt.width,rt.height,0,mt,xt,rt.data)}else if(x.isDataArrayTexture)if(Bt){if(ne&&n.texStorage3D(e.TEXTURE_2D_ARRAY,ot,lt,$.width,$.height,$.depth),L)if(x.layerUpdates.size>0){const Z=Sv($.width,$.height,x.format,x.type);for(const _t of x.layerUpdates){const ct=$.data.subarray(_t*Z/$.data.BYTES_PER_ELEMENT,(_t+1)*Z/$.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,_t,$.width,$.height,1,mt,xt,ct)}x.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,mt,xt,$.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,lt,$.width,$.height,$.depth,0,mt,xt,$.data);else if(x.isData3DTexture)Bt?(ne&&n.texStorage3D(e.TEXTURE_3D,ot,lt,$.width,$.height,$.depth),L&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,mt,xt,$.data)):n.texImage3D(e.TEXTURE_3D,0,lt,$.width,$.height,$.depth,0,mt,xt,$.data);else if(x.isFramebufferTexture){if(ne)if(Bt)n.texStorage2D(e.TEXTURE_2D,ot,lt,$.width,$.height);else{let Z=$.width,_t=$.height;for(let ct=0;ct<ot;ct++)n.texImage2D(e.TEXTURE_2D,ct,lt,Z,_t,0,mt,xt,null),Z>>=1,_t>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in e){const Z=e.canvas;if(Z.hasAttribute("layoutsubtree")||Z.setAttribute("layoutsubtree","true"),$.parentNode!==Z){Z.appendChild($),d.add(x),Z.onpaint=It=>{const Ie=It.changedElements;for(const he of d)Ie.includes(he.image)&&(he.needsUpdate=!0)},Z.requestPaint();return}const _t=0,ct=e.RGBA,tt=e.RGBA,Et=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,_t,ct,tt,Et,$),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(Lt.length>0){if(Bt&&ne){const Z=Ne(Lt[0]);n.texStorage2D(e.TEXTURE_2D,ot,lt,Z.width,Z.height)}for(let Z=0,_t=Lt.length;Z<_t;Z++)rt=Lt[Z],Bt?L&&n.texSubImage2D(e.TEXTURE_2D,Z,0,0,mt,xt,rt):n.texImage2D(e.TEXTURE_2D,Z,lt,mt,xt,rt);x.generateMipmaps=!1}else if(Bt){if(ne){const Z=Ne($);n.texStorage2D(e.TEXTURE_2D,ot,lt,Z.width,Z.height)}L&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,mt,xt,$)}else n.texImage2D(e.TEXTURE_2D,0,lt,mt,xt,$);f(x)&&m(Q),ut.__version=st.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function Ot(b,x,B){if(x.image.length!==6)return;const Q=G(b,x),et=x.source;n.bindTexture(e.TEXTURE_CUBE_MAP,b.__webglTexture,e.TEXTURE0+B);const st=i.get(et);if(et.version!==st.__version||Q===!0){n.activeTexture(e.TEXTURE0+B);const ut=Jt.getPrimaries(Jt.workingColorSpace),Y=x.colorSpace===qa?null:Jt.getPrimaries(x.colorSpace),$=x.colorSpace===qa||ut===Y?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);const mt=x.isCompressedTexture||x.image[0].isCompressedTexture,xt=x.image[0]&&x.image[0].isDataTexture,lt=[];for(let tt=0;tt<6;tt++)!mt&&!xt?lt[tt]=g(x.image[tt],!0,a.maxCubemapSize):lt[tt]=xt?x.image[tt].image:x.image[tt],lt[tt]=ht(x,lt[tt]);const rt=lt[0],Lt=s.convert(x.format,x.colorSpace),Bt=s.convert(x.type),ne=y(x.internalFormat,Lt,Bt,x.normalized,x.colorSpace),L=x.isVideoTexture!==!0,ot=st.__version===void 0||Q===!0,Z=et.dataReady;let _t=T(x,rt);Nt(e.TEXTURE_CUBE_MAP,x);let ct;if(mt){L&&ot&&n.texStorage2D(e.TEXTURE_CUBE_MAP,_t,ne,rt.width,rt.height);for(let tt=0;tt<6;tt++){ct=lt[tt].mipmaps;for(let Et=0;Et<ct.length;Et++){const It=ct[Et];x.format!==Ri?Lt!==null?L?Z&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et,0,0,It.width,It.height,Lt,It.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et,ne,It.width,It.height,0,It.data):Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?Z&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et,0,0,It.width,It.height,Lt,Bt,It.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et,ne,It.width,It.height,0,Lt,Bt,It.data)}}}else{if(ct=x.mipmaps,L&&ot){ct.length>0&&_t++;const tt=Ne(lt[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,_t,ne,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(xt){L?Z&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,lt[tt].width,lt[tt].height,Lt,Bt,lt[tt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ne,lt[tt].width,lt[tt].height,0,Lt,Bt,lt[tt].data);for(let Et=0;Et<ct.length;Et++){const Ie=ct[Et].image[tt].image;L?Z&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et+1,0,0,Ie.width,Ie.height,Lt,Bt,Ie.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et+1,ne,Ie.width,Ie.height,0,Lt,Bt,Ie.data)}}else{L?Z&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Lt,Bt,lt[tt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,ne,Lt,Bt,lt[tt]);for(let Et=0;Et<ct.length;Et++){const It=ct[Et];L?Z&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et+1,0,0,Lt,Bt,It.image[tt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Et+1,ne,Lt,Bt,It.image[tt])}}}f(x)&&m(e.TEXTURE_CUBE_MAP),st.__version=et.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function wt(b,x,B,Q,et,st){const ut=s.convert(B.format,B.colorSpace),Y=s.convert(B.type),$=y(B.internalFormat,ut,Y,B.normalized,B.colorSpace),mt=i.get(x),xt=i.get(B);if(xt.__renderTarget=x,!mt.__hasExternalTextures){const lt=Math.max(1,x.width>>st),rt=Math.max(1,x.height>>st);et===e.TEXTURE_3D||et===e.TEXTURE_2D_ARRAY?n.texImage3D(et,st,$,lt,rt,x.depth,0,ut,Y,null):n.texImage2D(et,st,$,lt,rt,0,ut,Y,null)}n.bindFramebuffer(e.FRAMEBUFFER,b),Qt(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,Q,et,xt.__webglTexture,0,Ye(x)):(et===e.TEXTURE_2D||et>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,Q,et,xt.__webglTexture,st),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ce(b,x,B){if(e.bindRenderbuffer(e.RENDERBUFFER,b),x.depthBuffer){const Q=x.depthTexture,et=Q&&Q.isDepthTexture?Q.type:null,st=A(x.stencilBuffer,et),ut=x.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Qt(x)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ye(x),st,x.width,x.height):B?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ye(x),st,x.width,x.height):e.renderbufferStorage(e.RENDERBUFFER,st,x.width,x.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ut,e.RENDERBUFFER,b)}else{const Q=x.textures;for(let et=0;et<Q.length;et++){const st=Q[et],ut=s.convert(st.format,st.colorSpace),Y=s.convert(st.type),$=y(st.internalFormat,ut,Y,st.normalized,st.colorSpace);Qt(x)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ye(x),$,x.width,x.height):B?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ye(x),$,x.width,x.height):e.renderbufferStorage(e.RENDERBUFFER,$,x.width,x.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Kt(b,x,B){const Q=x.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,b),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const et=i.get(x.depthTexture);if(et.__renderTarget=x,(!et.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Q){if(et.__webglInit===void 0&&(et.__webglInit=!0,x.depthTexture.addEventListener("dispose",C)),et.__webglTexture===void 0){et.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,et.__webglTexture),Nt(e.TEXTURE_CUBE_MAP,x.depthTexture);const mt=s.convert(x.depthTexture.format),xt=s.convert(x.depthTexture.type);let lt;x.depthTexture.format===ba?lt=e.DEPTH_COMPONENT24:x.depthTexture.format===Is&&(lt=e.DEPTH24_STENCIL8);for(let rt=0;rt<6;rt++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,lt,x.width,x.height,0,mt,xt,null)}}else j(x.depthTexture,0);const st=et.__webglTexture,ut=Ye(x),Y=Q?e.TEXTURE_CUBE_MAP_POSITIVE_X+B:e.TEXTURE_2D,$=x.depthTexture.format===Is?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(x.depthTexture.format===ba)Qt(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,$,Y,st,0,ut):e.framebufferTexture2D(e.FRAMEBUFFER,$,Y,st,0);else if(x.depthTexture.format===Is)Qt(x)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,$,Y,st,0,ut):e.framebufferTexture2D(e.FRAMEBUFFER,$,Y,st,0);else throw new Error("Unknown depthTexture format")}function fe(b){const x=i.get(b),B=b.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==b.depthTexture){const Q=b.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Q){const et=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Q.removeEventListener("dispose",et)};Q.addEventListener("dispose",et),x.__depthDisposeCallback=et}x.__boundDepthTexture=Q}if(b.depthTexture&&!x.__autoAllocateDepthBuffer)if(B)for(let Q=0;Q<6;Q++)Kt(x.__webglFramebuffer[Q],b,Q);else{const Q=b.texture.mipmaps;Q&&Q.length>0?Kt(x.__webglFramebuffer[0],b,0):Kt(x.__webglFramebuffer,b,0)}else if(B){x.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(n.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[Q]),x.__webglDepthbuffer[Q]===void 0)x.__webglDepthbuffer[Q]=e.createRenderbuffer(),Ce(x.__webglDepthbuffer[Q],b,!1);else{const et=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,st=x.__webglDepthbuffer[Q];e.bindRenderbuffer(e.RENDERBUFFER,st),e.framebufferRenderbuffer(e.FRAMEBUFFER,et,e.RENDERBUFFER,st)}}else{const Q=b.texture.mipmaps;if(Q&&Q.length>0?n.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=e.createRenderbuffer(),Ce(x.__webglDepthbuffer,b,!1);else{const et=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,st=x.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,st),e.framebufferRenderbuffer(e.FRAMEBUFFER,et,e.RENDERBUFFER,st)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ae(b,x,B){const Q=i.get(b);x!==void 0&&wt(Q.__webglFramebuffer,b,b.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),B!==void 0&&fe(b)}function qt(b){const x=b.texture,B=i.get(b),Q=i.get(x);b.addEventListener("dispose",S);const et=b.textures,st=b.isWebGLCubeRenderTarget===!0,ut=et.length>1;if(ut||(Q.__webglTexture===void 0&&(Q.__webglTexture=e.createTexture()),Q.__version=x.version,r.memory.textures++),st){B.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer[Y]=[];for(let $=0;$<x.mipmaps.length;$++)B.__webglFramebuffer[Y][$]=e.createFramebuffer()}else B.__webglFramebuffer[Y]=e.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer=[];for(let Y=0;Y<x.mipmaps.length;Y++)B.__webglFramebuffer[Y]=e.createFramebuffer()}else B.__webglFramebuffer=e.createFramebuffer();if(ut)for(let Y=0,$=et.length;Y<$;Y++){const mt=i.get(et[Y]);mt.__webglTexture===void 0&&(mt.__webglTexture=e.createTexture(),r.memory.textures++)}if(b.samples>0&&Qt(b)===!1){B.__webglMultisampledFramebuffer=e.createFramebuffer(),B.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Y=0;Y<et.length;Y++){const $=et[Y];B.__webglColorRenderbuffer[Y]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,B.__webglColorRenderbuffer[Y]);const mt=s.convert($.format,$.colorSpace),xt=s.convert($.type),lt=y($.internalFormat,mt,xt,$.normalized,$.colorSpace,b.isXRRenderTarget===!0),rt=Ye(b);e.renderbufferStorageMultisample(e.RENDERBUFFER,rt,lt,b.width,b.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Y,e.RENDERBUFFER,B.__webglColorRenderbuffer[Y])}e.bindRenderbuffer(e.RENDERBUFFER,null),b.depthBuffer&&(B.__webglDepthRenderbuffer=e.createRenderbuffer(),Ce(B.__webglDepthRenderbuffer,b,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(st){n.bindTexture(e.TEXTURE_CUBE_MAP,Q.__webglTexture),Nt(e.TEXTURE_CUBE_MAP,x);for(let Y=0;Y<6;Y++)if(x.mipmaps&&x.mipmaps.length>0)for(let $=0;$<x.mipmaps.length;$++)wt(B.__webglFramebuffer[Y][$],b,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,$);else wt(B.__webglFramebuffer[Y],b,x,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);f(x)&&m(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(ut){for(let Y=0,$=et.length;Y<$;Y++){const mt=et[Y],xt=i.get(mt);let lt=e.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(lt=b.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(lt,xt.__webglTexture),Nt(lt,mt),wt(B.__webglFramebuffer,b,mt,e.COLOR_ATTACHMENT0+Y,lt,0),f(mt)&&m(lt)}n.unbindTexture()}else{let Y=e.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(Y=b.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(Y,Q.__webglTexture),Nt(Y,x),x.mipmaps&&x.mipmaps.length>0)for(let $=0;$<x.mipmaps.length;$++)wt(B.__webglFramebuffer[$],b,x,e.COLOR_ATTACHMENT0,Y,$);else wt(B.__webglFramebuffer,b,x,e.COLOR_ATTACHMENT0,Y,0);f(x)&&m(Y),n.unbindTexture()}b.depthBuffer&&fe(b)}function je(b){const x=b.textures;for(let B=0,Q=x.length;B<Q;B++){const et=x[B];if(f(et)){const st=v(b),ut=i.get(et).__webglTexture;n.bindTexture(st,ut),m(st),n.unbindTexture()}}}const we=[],Vn=[];function O(b){if(b.samples>0){if(Qt(b)===!1){const x=b.textures,B=b.width,Q=b.height;let et=e.COLOR_BUFFER_BIT;const st=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ut=i.get(b),Y=x.length>1;if(Y)for(let mt=0;mt<x.length;mt++)n.bindFramebuffer(e.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+mt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,ut.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+mt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,ut.__webglMultisampledFramebuffer);const $=b.texture.mipmaps;$&&$.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ut.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ut.__webglFramebuffer);for(let mt=0;mt<x.length;mt++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(et|=e.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(et|=e.STENCIL_BUFFER_BIT)),Y){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ut.__webglColorRenderbuffer[mt]);const xt=i.get(x[mt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,xt,0)}e.blitFramebuffer(0,0,B,Q,0,0,B,Q,et,e.NEAREST),l===!0&&(we.length=0,Vn.length=0,we.push(e.COLOR_ATTACHMENT0+mt),b.depthBuffer&&b.resolveDepthBuffer===!1&&(we.push(st),Vn.push(st),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Vn)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,we))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Y)for(let mt=0;mt<x.length;mt++){n.bindFramebuffer(e.FRAMEBUFFER,ut.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+mt,e.RENDERBUFFER,ut.__webglColorRenderbuffer[mt]);const xt=i.get(x[mt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,ut.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+mt,e.TEXTURE_2D,xt,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,ut.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){const x=b.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[x])}}}function Ye(b){return Math.min(a.maxSamples,b.samples)}function Qt(b){const x=i.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Se(b){const x=r.render.frame;h.get(b)!==x&&(h.set(b,x),b.update())}function ht(b,x){const B=b.colorSpace,Q=b.format,et=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||B!==ef&&B!==qa&&(Jt.getTransfer(B)===re?(Q!==Ri||et!==gi)&&Rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",B)),x}function Ne(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=w,this.resetTextureUnits=q,this.getTextureUnits=W,this.setTextureUnits=F,this.setTexture2D=j,this.setTexture2DArray=J,this.setTexture3D=nt,this.setTextureCube=gt,this.rebindTextures=Ae,this.setupRenderTarget=qt,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=O,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=Qt,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function aD(e,t){function n(i,a=qa){let s;const r=Jt.getTransfer(a);if(i===gi)return e.UNSIGNED_BYTE;if(i===xg)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Sg)return e.UNSIGNED_SHORT_5_5_5_1;if(i===vM)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===xM)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===gM)return e.BYTE;if(i===_M)return e.SHORT;if(i===Nl)return e.UNSIGNED_SHORT;if(i===vg)return e.INT;if(i===Ji)return e.UNSIGNED_INT;if(i===ki)return e.FLOAT;if(i===Fn)return e.HALF_FLOAT;if(i===SM)return e.ALPHA;if(i===yM)return e.RGB;if(i===Ri)return e.RGBA;if(i===ba)return e.DEPTH_COMPONENT;if(i===Is)return e.DEPTH_STENCIL;if(i===MM)return e.RED;if(i===yg)return e.RED_INTEGER;if(i===Js)return e.RG;if(i===Mg)return e.RG_INTEGER;if(i===Eg)return e.RGBA_INTEGER;if(i===gu||i===_u||i===vu||i===xu)if(r===re)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===gu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===_u)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===vu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===xu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===gu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===_u)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===vu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===xu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ep||i===bp||i===Tp||i===Ap)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ep)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===bp)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Tp)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ap)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Rp||i===Cp||i===wp||i===Dp||i===Np||i===$u||i===Up)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Rp||i===Cp)return r===re?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===wp)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Dp)return s.COMPRESSED_R11_EAC;if(i===Np)return s.COMPRESSED_SIGNED_R11_EAC;if(i===$u)return s.COMPRESSED_RG11_EAC;if(i===Up)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Lp||i===Op||i===Pp||i===Ip||i===zp||i===Fp||i===Bp||i===Hp||i===Gp||i===Vp||i===Xp||i===kp||i===jp||i===Yp)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Lp)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Op)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pp)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ip)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===zp)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Fp)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Bp)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Hp)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Gp)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Vp)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xp)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===kp)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===jp)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yp)return r===re?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===qp||i===Wp||i===Zp)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===qp)return r===re?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wp)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Zp)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Kp||i===Qp||i===tf||i===Jp)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Kp)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Qp)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===tf)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Jp)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ul?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}const sD=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rD=`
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

}`;class oD{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){const i=new DM(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,i=new cn({vertexShader:sD,fragmentShader:rD,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new $i(new Uf(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class lD extends Ss{constructor(t,n){super();const i=this;let a=null,s=1,r=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,p=null,_=null;const M=typeof XRWebGLBinding<"u",g=new oD,f={},m=n.getContextAttributes();let v=null,y=null;const A=[],T=[],C=new At;let S=null;const R=new hi;R.viewport=new Be;const U=new hi;U.viewport=new Be;const D=[R,U],H=new pR;let q=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let at=A[G];return at===void 0&&(at=new Ah,A[G]=at),at.getTargetRaySpace()},this.getControllerGrip=function(G){let at=A[G];return at===void 0&&(at=new Ah,A[G]=at),at.getGripSpace()},this.getHand=function(G){let at=A[G];return at===void 0&&(at=new Ah,A[G]=at),at.getHandSpace()};function F(G){const at=T.indexOf(G.inputSource);if(at===-1)return;const it=A[at];it!==void 0&&(it.update(G.inputSource,G.frame,c||r),it.dispatchEvent({type:G.type,data:G.inputSource}))}function w(){a.removeEventListener("select",F),a.removeEventListener("selectstart",F),a.removeEventListener("selectend",F),a.removeEventListener("squeeze",F),a.removeEventListener("squeezestart",F),a.removeEventListener("squeezeend",F),a.removeEventListener("end",w),a.removeEventListener("inputsourceschange",I);for(let G=0;G<A.length;G++){const at=T[G];at!==null&&(T[G]=null,A[G].disconnect(at))}q=null,W=null,g.reset();for(const G in f)delete f[G];t.setRenderTarget(v),p=null,u=null,d=null,a=null,y=null,Nt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){s=G,i.isPresenting===!0&&Rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,i.isPresenting===!0&&Rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&M&&(d=new XRWebGLBinding(a,n)),d},this.getFrame=function(){return _},this.getSession=function(){return a},this.setSession=async function(G){if(a=G,a!==null){if(v=t.getRenderTarget(),a.addEventListener("select",F),a.addEventListener("selectstart",F),a.addEventListener("selectend",F),a.addEventListener("squeeze",F),a.addEventListener("squeezestart",F),a.addEventListener("squeezeend",F),a.addEventListener("end",w),a.addEventListener("inputsourceschange",I),m.xrCompatible!==!0&&await n.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(C),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let it=null,Ct=null,Ot=null;m.depth&&(Ot=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,it=m.stencil?Is:ba,Ct=m.stencil?Ul:Ji);const wt={colorFormat:n.RGBA8,depthFormat:Ot,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(wt),a.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Rn(u.textureWidth,u.textureHeight,{format:Ri,type:gi,depthTexture:new go(u.textureWidth,u.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const it={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(a,n,it),a.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Rn(p.framebufferWidth,p.framebufferHeight,{format:Ri,type:gi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await a.requestReferenceSpace(o),Nt.setContext(a),Nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function I(G){for(let at=0;at<G.removed.length;at++){const it=G.removed[at],Ct=T.indexOf(it);Ct>=0&&(T[Ct]=null,A[Ct].disconnect(it))}for(let at=0;at<G.added.length;at++){const it=G.added[at];let Ct=T.indexOf(it);if(Ct===-1){for(let wt=0;wt<A.length;wt++)if(wt>=T.length){T.push(it),Ct=wt;break}else if(T[wt]===null){T[wt]=it,Ct=wt;break}if(Ct===-1)break}const Ot=A[Ct];Ot&&Ot.connect(it)}}const j=new P,J=new P;function nt(G,at,it){j.setFromMatrixPosition(at.matrixWorld),J.setFromMatrixPosition(it.matrixWorld);const Ct=j.distanceTo(J),Ot=at.projectionMatrix.elements,wt=it.projectionMatrix.elements,Ce=Ot[14]/(Ot[10]-1),Kt=Ot[14]/(Ot[10]+1),fe=(Ot[9]+1)/Ot[5],Ae=(Ot[9]-1)/Ot[5],qt=(Ot[8]-1)/Ot[0],je=(wt[8]+1)/wt[0],we=Ce*qt,Vn=Ce*je,O=Ct/(-qt+je),Ye=O*-qt;if(at.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Ye),G.translateZ(O),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),Ot[10]===-1)G.projectionMatrix.copy(at.projectionMatrix),G.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{const Qt=Ce+O,Se=Kt+O,ht=we-Ye,Ne=Vn+(Ct-Ye),b=fe*Kt/Se*Qt,x=Ae*Kt/Se*Qt;G.projectionMatrix.makePerspective(ht,Ne,b,x,Qt,Se),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function gt(G,at){at===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(at.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(a===null)return;let at=G.near,it=G.far;g.texture!==null&&(g.depthNear>0&&(at=g.depthNear),g.depthFar>0&&(it=g.depthFar)),H.near=U.near=R.near=at,H.far=U.far=R.far=it,(q!==H.near||W!==H.far)&&(a.updateRenderState({depthNear:H.near,depthFar:H.far}),q=H.near,W=H.far),H.layers.mask=G.layers.mask|6,R.layers.mask=H.layers.mask&-5,U.layers.mask=H.layers.mask&-3;const Ct=G.parent,Ot=H.cameras;gt(H,Ct);for(let wt=0;wt<Ot.length;wt++)gt(Ot[wt],Ct);Ot.length===2?nt(H,R,U):H.projectionMatrix.copy(R.projectionMatrix),yt(G,H,Ct)};function yt(G,at,it){it===null?G.matrix.copy(at.matrixWorld):(G.matrix.copy(it.matrixWorld),G.matrix.invert(),G.matrix.multiply(at.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(at.projectionMatrix),G.projectionMatrixInverse.copy(at.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Ll*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(G){l=G,u!==null&&(u.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(H)},this.getCameraTexture=function(G){return f[G]};let Ht=null;function Vt(G,at){if(h=at.getViewerPose(c||r),_=at,h!==null){const it=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let Ct=!1;it.length!==H.cameras.length&&(H.cameras.length=0,Ct=!0);for(let Kt=0;Kt<it.length;Kt++){const fe=it[Kt];let Ae=null;if(p!==null)Ae=p.getViewport(fe);else{const je=d.getViewSubImage(u,fe);Ae=je.viewport,Kt===0&&(t.setRenderTargetTextures(y,je.colorTexture,je.depthStencilTexture),t.setRenderTarget(y))}let qt=D[Kt];qt===void 0&&(qt=new hi,qt.layers.enable(Kt),qt.viewport=new Be,D[Kt]=qt),qt.matrix.fromArray(fe.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(fe.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),Kt===0&&(H.matrix.copy(qt.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Ct===!0&&H.cameras.push(qt)}const Ot=a.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&M){d=i.getBinding();const Kt=d.getDepthInformation(it[0]);Kt&&Kt.isValid&&Kt.texture&&g.init(Kt,a.renderState)}if(Ot&&Ot.includes("camera-access")&&M){t.state.unbindTexture(),d=i.getBinding();for(let Kt=0;Kt<it.length;Kt++){const fe=it[Kt].camera;if(fe){let Ae=f[fe];Ae||(Ae=new DM,f[fe]=Ae);const qt=d.getCameraImage(fe);Ae.sourceTexture=qt}}}}for(let it=0;it<A.length;it++){const Ct=T[it],Ot=A[it];Ct!==null&&Ot!==void 0&&Ot.update(Ct,at,c||r)}Ht&&Ht(G,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),_=null}const Nt=new OM;Nt.setAnimationLoop(Vt),this.setAnimationLoop=function(G){Ht=G},this.dispose=function(){}}}const cD=new Pe,GM=new Pt;GM.set(-1,0,0,0,1,0,0,0,1);function uD(e,t){function n(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,NM(e)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function a(g,f,m,v,y){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(g,f):f.isMeshLambertMaterial?(s(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(g,f),d(g,f)):f.isMeshPhongMaterial?(s(g,f),h(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(g,f),u(g,f),f.isMeshPhysicalMaterial&&p(g,f,y)):f.isMeshMatcapMaterial?(s(g,f),_(g,f)):f.isMeshDepthMaterial?s(g,f):f.isMeshDistanceMaterial?(s(g,f),M(g,f)):f.isMeshNormalMaterial?s(g,f):f.isLineBasicMaterial?(r(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,m,v):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,n(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,n(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===zn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,n(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===zn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,n(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,n(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);const m=t.get(f),v=m.envMap,y=m.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(cD.makeRotationFromEuler(y)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(GM),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,g.aoMapTransform))}function r(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,n(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,m,v){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*m,g.scale.value=v*.5,f.map&&(g.map.value=f.map,n(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,n(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function d(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function u(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,m){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===zn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,f){f.matcap&&(g.matcap.value=f.matcap)}function M(g,f){const m=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function fD(e,t,n,i){let a={},s={},r=[];const o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(m,v){const y=v.program;i.uniformBlockBinding(m,y)}function c(m,v){let y=a[m.id];y===void 0&&(_(m),y=h(m),a[m.id]=y,m.addEventListener("dispose",g));const A=v.program;i.updateUBOMapping(m,A);const T=t.render.frame;s[m.id]!==T&&(u(m),s[m.id]=T)}function h(m){const v=d();m.__bindingPointIndex=v;const y=e.createBuffer(),A=m.__size,T=m.usage;return e.bindBuffer(e.UNIFORM_BUFFER,y),e.bufferData(e.UNIFORM_BUFFER,A,T),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,v,y),y}function d(){for(let m=0;m<o;m++)if(r.indexOf(m)===-1)return r.push(m),m;return te("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(m){const v=a[m.id],y=m.uniforms,A=m.__cache;e.bindBuffer(e.UNIFORM_BUFFER,v);for(let T=0,C=y.length;T<C;T++){const S=Array.isArray(y[T])?y[T]:[y[T]];for(let R=0,U=S.length;R<U;R++){const D=S[R];if(p(D,T,R,A)===!0){const H=D.__offset,q=Array.isArray(D.value)?D.value:[D.value];let W=0;for(let F=0;F<q.length;F++){const w=q[F],I=M(w);typeof w=="number"||typeof w=="boolean"?(D.__data[0]=w,e.bufferSubData(e.UNIFORM_BUFFER,H+W,D.__data)):w.isMatrix3?(D.__data[0]=w.elements[0],D.__data[1]=w.elements[1],D.__data[2]=w.elements[2],D.__data[3]=0,D.__data[4]=w.elements[3],D.__data[5]=w.elements[4],D.__data[6]=w.elements[5],D.__data[7]=0,D.__data[8]=w.elements[6],D.__data[9]=w.elements[7],D.__data[10]=w.elements[8],D.__data[11]=0):ArrayBuffer.isView(w)?D.__data.set(new w.constructor(w.buffer,w.byteOffset,D.__data.length)):(w.toArray(D.__data,W),W+=I.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,H,D.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(m,v,y,A){const T=m.value,C=v+"_"+y;if(A[C]===void 0)return typeof T=="number"||typeof T=="boolean"?A[C]=T:ArrayBuffer.isView(T)?A[C]=T.slice():A[C]=T.clone(),!0;{const S=A[C];if(typeof T=="number"||typeof T=="boolean"){if(S!==T)return A[C]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(S.equals(T)===!1)return S.copy(T),!0}}return!1}function _(m){const v=m.uniforms;let y=0;const A=16;for(let C=0,S=v.length;C<S;C++){const R=Array.isArray(v[C])?v[C]:[v[C]];for(let U=0,D=R.length;U<D;U++){const H=R[U],q=Array.isArray(H.value)?H.value:[H.value];for(let W=0,F=q.length;W<F;W++){const w=q[W],I=M(w),j=y%A,J=j%I.boundary,nt=j+J;y+=J,nt!==0&&A-nt<I.storage&&(y+=A-nt),H.__data=new Float32Array(I.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=y,y+=I.storage}}}const T=y%A;return T>0&&(y+=A-T),m.__size=y,m.__cache={},this}function M(m){const v={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(v.boundary=4,v.storage=4):m.isVector2?(v.boundary=8,v.storage=8):m.isVector3||m.isColor?(v.boundary=16,v.storage=12):m.isVector4?(v.boundary=16,v.storage=16):m.isMatrix3?(v.boundary=48,v.storage=48):m.isMatrix4?(v.boundary=64,v.storage=64):m.isTexture?Rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(v.boundary=16,v.storage=m.byteLength):Rt("WebGLRenderer: Unsupported uniform value type.",m),v}function g(m){const v=m.target;v.removeEventListener("dispose",g);const y=r.indexOf(v.__bindingPointIndex);r.splice(y,1),e.deleteBuffer(a[v.id]),delete a[v.id],delete s[v.id]}function f(){for(const m in a)e.deleteBuffer(a[m]);r=[],a={},s={}}return{bind:l,update:c,dispose:f}}const hD=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ii=null;function dD(){return Ii===null&&(Ii=new JA(hD,16,16,Js,Fn),Ii.name="DFG_LUT",Ii.minFilter=_n,Ii.magFilter=_n,Ii.wrapS=pa,Ii.wrapT=pa,Ii.generateMipmaps=!1,Ii.needsUpdate=!0),Ii}class pD{constructor(t={}){const{canvas:n=pA(),context:i=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=gi}=t;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=r;const M=p,g=new Set([Eg,Mg,yg]),f=new Set([gi,Ji,Nl,Ul,xg,Sg]),m=new Uint32Array(4),v=new Int32Array(4),y=new P;let A=null,T=null;const C=[],S=[];let R=null;this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const U=this;let D=!1,H=null;this._outputColorSpace=ci;let q=0,W=0,F=null,w=-1,I=null;const j=new Be,J=new Be;let nt=null;const gt=new Yt(0);let yt=0,Ht=n.width,Vt=n.height,Nt=1,G=null,at=null;const it=new Be(0,0,Ht,Vt),Ct=new Be(0,0,Ht,Vt);let Ot=!1;const wt=new CM;let Ce=!1,Kt=!1;const fe=new Pe,Ae=new P,qt=new Be,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let we=!1;function Vn(){return F===null?Nt:1}let O=i;function Ye(E,z){return n.getContext(E,z)}try{const E={alpha:!0,depth:a,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${ug}`),n.addEventListener("webglcontextlost",tt,!1),n.addEventListener("webglcontextrestored",Et,!1),n.addEventListener("webglcontextcreationerror",It,!1),O===null){const z="webgl2";if(O=Ye(z,E),O===null)throw Ye(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw te("WebGLRenderer: "+E.message),E}let Qt,Se,ht,Ne,b,x,B,Q,et,st,ut,Y,$,mt,xt,lt,rt,Lt,Bt,ne,L,ot,Z;function _t(){Qt=new dw(O),Qt.init(),L=new aD(O,Qt),Se=new sw(O,Qt,t,L),ht=new nD(O,Qt),Se.reversedDepthBuffer&&u&&ht.buffers.depth.setReversed(!0),Ne=new gw(O),b=new V2,x=new iD(O,Qt,ht,b,Se,L,Ne),B=new hw(U),Q=new SR(O),ot=new iw(O,Q),et=new pw(O,Q,Ne,ot),st=new vw(O,et,Q,ot,Ne),Lt=new _w(O,Se,x),xt=new rw(b),ut=new G2(U,B,Qt,Se,ot,xt),Y=new uD(U,b),$=new k2,mt=new K2(Qt),rt=new nw(U,B,ht,st,_,l),lt=new eD(U,st,Se),Z=new fD(O,Ne,Se,ht),Bt=new aw(O,Qt,Ne),ne=new mw(O,Qt,Ne),Ne.programs=ut.programs,U.capabilities=Se,U.extensions=Qt,U.properties=b,U.renderLists=$,U.shadowMap=lt,U.state=ht,U.info=Ne}_t(),M!==gi&&(R=new Sw(M,n.width,n.height,a,s));const ct=new lD(U,O);this.xr=ct,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const E=Qt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Qt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Nt},this.setPixelRatio=function(E){E!==void 0&&(Nt=E,this.setSize(Ht,Vt,!1))},this.getSize=function(E){return E.set(Ht,Vt)},this.setSize=function(E,z,k=!0){if(ct.isPresenting){Rt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ht=E,Vt=z,n.width=Math.floor(E*Nt),n.height=Math.floor(z*Nt),k===!0&&(n.style.width=E+"px",n.style.height=z+"px"),R!==null&&R.setSize(n.width,n.height),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(Ht*Nt,Vt*Nt).floor()},this.setDrawingBufferSize=function(E,z,k){Ht=E,Vt=z,Nt=k,n.width=Math.floor(E*k),n.height=Math.floor(z*k),this.setViewport(0,0,E,z)},this.setEffects=function(E){if(M===gi){te("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let z=0;z<E.length;z++)if(E[z].isOutputPass===!0){Rt("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(j)},this.getViewport=function(E){return E.copy(it)},this.setViewport=function(E,z,k,V){E.isVector4?it.set(E.x,E.y,E.z,E.w):it.set(E,z,k,V),ht.viewport(j.copy(it).multiplyScalar(Nt).round())},this.getScissor=function(E){return E.copy(Ct)},this.setScissor=function(E,z,k,V){E.isVector4?Ct.set(E.x,E.y,E.z,E.w):Ct.set(E,z,k,V),ht.scissor(J.copy(Ct).multiplyScalar(Nt).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(E){ht.setScissorTest(Ot=E)},this.setOpaqueSort=function(E){G=E},this.setTransparentSort=function(E){at=E},this.getClearColor=function(E){return E.copy(rt.getClearColor())},this.setClearColor=function(){rt.setClearColor(...arguments)},this.getClearAlpha=function(){return rt.getClearAlpha()},this.setClearAlpha=function(){rt.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,k=!0){let V=0;if(E){let X=!1;if(F!==null){const pt=F.texture.format;X=g.has(pt)}if(X){const pt=F.texture.type,St=f.has(pt),dt=rt.getClearColor(),Mt=rt.getClearAlpha(),bt=dt.r,zt=dt.g,Xt=dt.b;St?(m[0]=bt,m[1]=zt,m[2]=Xt,m[3]=Mt,O.clearBufferuiv(O.COLOR,0,m)):(v[0]=bt,v[1]=zt,v[2]=Xt,v[3]=Mt,O.clearBufferiv(O.COLOR,0,v))}else V|=O.COLOR_BUFFER_BIT}z&&(V|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),k&&(V|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&O.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),H=E},this.dispose=function(){n.removeEventListener("webglcontextlost",tt,!1),n.removeEventListener("webglcontextrestored",Et,!1),n.removeEventListener("webglcontextcreationerror",It,!1),rt.dispose(),$.dispose(),mt.dispose(),b.dispose(),B.dispose(),st.dispose(),ot.dispose(),Z.dispose(),ut.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Gg),ct.removeEventListener("sessionend",Vg),ys.stop()};function tt(E){E.preventDefault(),j_("WebGLRenderer: Context Lost."),D=!0}function Et(){j_("WebGLRenderer: Context Restored."),D=!1;const E=Ne.autoReset,z=lt.enabled,k=lt.autoUpdate,V=lt.needsUpdate,X=lt.type;_t(),Ne.autoReset=E,lt.enabled=z,lt.autoUpdate=k,lt.needsUpdate=V,lt.type=X}function It(E){te("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ie(E){const z=E.target;z.removeEventListener("dispose",Ie),he(z)}function he(E){na(E),b.remove(E)}function na(E){const z=b.get(E).programs;z!==void 0&&(z.forEach(function(k){ut.releaseProgram(k)}),E.isShaderMaterial&&ut.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,k,V,X,pt){z===null&&(z=je);const St=X.isMesh&&X.matrixWorld.determinant()<0,dt=QM(E,z,k,V,X);ht.setMaterial(V,St);let Mt=k.index,bt=1;if(V.wireframe===!0){if(Mt=et.getWireframeAttribute(k),Mt===void 0)return;bt=2}const zt=k.drawRange,Xt=k.attributes.position;let Tt=zt.start*bt,de=(zt.start+zt.count)*bt;pt!==null&&(Tt=Math.max(Tt,pt.start*bt),de=Math.min(de,(pt.start+pt.count)*bt)),Mt!==null?(Tt=Math.max(Tt,0),de=Math.min(de,Mt.count)):Xt!=null&&(Tt=Math.max(Tt,0),de=Math.min(de,Xt.count));const ze=de-Tt;if(ze<0||ze===1/0)return;ot.setup(X,V,dt,k,Mt);let Ue,ge=Bt;if(Mt!==null&&(Ue=Q.get(Mt),ge=ne,ge.setIndex(Ue)),X.isMesh)V.wireframe===!0?(ht.setLineWidth(V.wireframeLinewidth*Vn()),ge.setMode(O.LINES)):ge.setMode(O.TRIANGLES);else if(X.isLine){let pn=V.linewidth;pn===void 0&&(pn=1),ht.setLineWidth(pn*Vn()),X.isLineSegments?ge.setMode(O.LINES):X.isLineLoop?ge.setMode(O.LINE_LOOP):ge.setMode(O.LINE_STRIP)}else X.isPoints?ge.setMode(O.POINTS):X.isSprite&&ge.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(Qt.get("WEBGL_multi_draw"))ge.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const pn=X._multiDrawStarts,vt=X._multiDrawCounts,Xn=X._multiDrawCount,ee=Mt?Q.get(Mt).bytesPerElement:1,ai=b.get(V).currentProgram.getUniforms();for(let Ni=0;Ni<Xn;Ni++)ai.setValue(O,"_gl_DrawID",Ni),ge.render(pn[Ni]/ee,vt[Ni])}else if(X.isInstancedMesh)ge.renderInstances(Tt,ze,X.count);else if(k.isInstancedBufferGeometry){const pn=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,vt=Math.min(k.instanceCount,pn);ge.renderInstances(Tt,ze,vt)}else ge.render(Tt,ze)};function Di(E,z,k){E.transparent===!0&&E.side===ha&&E.forceSinglePass===!1?(E.side=zn,E.needsUpdate=!0,Ql(E,z,k),E.side=gs,E.needsUpdate=!0,Ql(E,z,k),E.side=ha):Ql(E,z,k)}this.compile=function(E,z,k=null){k===null&&(k=E),T=mt.get(k),T.init(z),S.push(T),k.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),E!==k&&E.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(T.pushLight(X),X.castShadow&&T.pushShadow(X))}),T.setupLights();const V=new Set;return E.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const pt=X.material;if(pt)if(Array.isArray(pt))for(let St=0;St<pt.length;St++){const dt=pt[St];Di(dt,k,X),V.add(dt)}else Di(pt,k,X),V.add(pt)}),T=S.pop(),V},this.compileAsync=function(E,z,k=null){const V=this.compile(E,z,k);return new Promise(X=>{function pt(){if(V.forEach(function(St){b.get(St).currentProgram.isReady()&&V.delete(St)}),V.size===0){X(E);return}setTimeout(pt,10)}Qt.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let Pf=null;function ZM(E){Pf&&Pf(E)}function Gg(){ys.stop()}function Vg(){ys.start()}const ys=new OM;ys.setAnimationLoop(ZM),typeof self<"u"&&ys.setContext(self),this.setAnimationLoop=function(E){Pf=E,ct.setAnimationLoop(E),E===null?ys.stop():ys.start()},ct.addEventListener("sessionstart",Gg),ct.addEventListener("sessionend",Vg),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;H!==null&&H.renderStart(E,z);const k=ct.enabled===!0&&ct.isPresenting===!0,V=R!==null&&(F===null||k)&&R.begin(U,F);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(z),z=ct.getCamera()),E.isScene===!0&&E.onBeforeRender(U,E,z,F),T=mt.get(E,S.length),T.init(z),T.state.textureUnits=x.getTextureUnits(),S.push(T),fe.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),wt.setFromProjectionMatrix(fe,ji,z.reversedDepth),Kt=this.localClippingEnabled,Ce=xt.init(this.clippingPlanes,Kt),A=$.get(E,C.length),A.init(),C.push(A),ct.enabled===!0&&ct.isPresenting===!0){const St=U.xr.getDepthSensingMesh();St!==null&&If(St,z,-1/0,U.sortObjects)}If(E,z,0,U.sortObjects),A.finish(),U.sortObjects===!0&&A.sort(G,at),we=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,we&&rt.addToRenderList(A,E),this.info.render.frame++,Ce===!0&&xt.beginShadows();const X=T.state.shadowsArray;if(lt.render(X,E,z),Ce===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(V&&R.hasRenderPass())===!1){const St=A.opaque,dt=A.transmissive;if(T.setupLights(),z.isArrayCamera){const Mt=z.cameras;if(dt.length>0)for(let bt=0,zt=Mt.length;bt<zt;bt++){const Xt=Mt[bt];kg(St,dt,E,Xt)}we&&rt.render(E);for(let bt=0,zt=Mt.length;bt<zt;bt++){const Xt=Mt[bt];Xg(A,E,Xt,Xt.viewport)}}else dt.length>0&&kg(St,dt,E,z),we&&rt.render(E),Xg(A,E,z)}F!==null&&W===0&&(x.updateMultisampleRenderTarget(F),x.updateRenderTargetMipmap(F)),V&&R.end(U),E.isScene===!0&&E.onAfterRender(U,E,z),ot.resetDefaultState(),w=-1,I=null,S.pop(),S.length>0?(T=S[S.length-1],x.setTextureUnits(T.state.textureUnits),Ce===!0&&xt.setGlobalState(U.clippingPlanes,T.state.camera)):T=null,C.pop(),C.length>0?A=C[C.length-1]:A=null,H!==null&&H.renderEnd()};function If(E,z,k,V){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)k=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLightProbeGrid)T.pushLightProbeGrid(E);else if(E.isLight)T.pushLight(E),E.castShadow&&T.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||wt.intersectsSprite(E)){V&&qt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(fe);const St=st.update(E),dt=E.material;dt.visible&&A.push(E,St,dt,k,qt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||wt.intersectsObject(E))){const St=st.update(E),dt=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),qt.copy(E.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),qt.copy(St.boundingSphere.center)),qt.applyMatrix4(E.matrixWorld).applyMatrix4(fe)),Array.isArray(dt)){const Mt=St.groups;for(let bt=0,zt=Mt.length;bt<zt;bt++){const Xt=Mt[bt],Tt=dt[Xt.materialIndex];Tt&&Tt.visible&&A.push(E,St,Tt,k,qt.z,Xt)}}else dt.visible&&A.push(E,St,dt,k,qt.z,null)}}const pt=E.children;for(let St=0,dt=pt.length;St<dt;St++)If(pt[St],z,k,V)}function Xg(E,z,k,V){const{opaque:X,transmissive:pt,transparent:St}=E;T.setupLightsView(k),Ce===!0&&xt.setGlobalState(U.clippingPlanes,k),V&&ht.viewport(j.copy(V)),X.length>0&&Kl(X,z,k),pt.length>0&&Kl(pt,z,k),St.length>0&&Kl(St,z,k),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function kg(E,z,k,V){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[V.id]===void 0){const Tt=Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[V.id]=new Rn(1,1,{generateMipmaps:!0,type:Tt?Fn:gi,minFilter:Ps,samples:Math.max(4,Se.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace})}const pt=T.state.transmissionRenderTarget[V.id],St=V.viewport||j;pt.setSize(St.z*U.transmissionResolutionScale,St.w*U.transmissionResolutionScale);const dt=U.getRenderTarget(),Mt=U.getActiveCubeFace(),bt=U.getActiveMipmapLevel();U.setRenderTarget(pt),U.getClearColor(gt),yt=U.getClearAlpha(),yt<1&&U.setClearColor(16777215,.5),U.clear(),we&&rt.render(k);const zt=U.toneMapping;U.toneMapping=Zi;const Xt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),T.setupLightsView(V),Ce===!0&&xt.setGlobalState(U.clippingPlanes,V),Kl(E,k,V),x.updateMultisampleRenderTarget(pt),x.updateRenderTargetMipmap(pt),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let de=0,ze=z.length;de<ze;de++){const Ue=z[de],{object:ge,geometry:pn,material:vt,group:Xn}=Ue;if(vt.side===ha&&ge.layers.test(V.layers)){const ee=vt.side;vt.side=zn,vt.needsUpdate=!0,jg(ge,k,V,pn,vt,Xn),vt.side=ee,vt.needsUpdate=!0,Tt=!0}}Tt===!0&&(x.updateMultisampleRenderTarget(pt),x.updateRenderTargetMipmap(pt))}U.setRenderTarget(dt,Mt,bt),U.setClearColor(gt,yt),Xt!==void 0&&(V.viewport=Xt),U.toneMapping=zt}function Kl(E,z,k){const V=z.isScene===!0?z.overrideMaterial:null;for(let X=0,pt=E.length;X<pt;X++){const St=E[X],{object:dt,geometry:Mt,group:bt}=St;let zt=St.material;zt.allowOverride===!0&&V!==null&&(zt=V),dt.layers.test(k.layers)&&jg(dt,z,k,Mt,zt,bt)}}function jg(E,z,k,V,X,pt){E.onBeforeRender(U,z,k,V,X,pt),E.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),X.onBeforeRender(U,z,k,V,E,pt),X.transparent===!0&&X.side===ha&&X.forceSinglePass===!1?(X.side=zn,X.needsUpdate=!0,U.renderBufferDirect(k,z,V,X,E,pt),X.side=gs,X.needsUpdate=!0,U.renderBufferDirect(k,z,V,X,E,pt),X.side=ha):U.renderBufferDirect(k,z,V,X,E,pt),E.onAfterRender(U,z,k,V,X,pt)}function Ql(E,z,k){z.isScene!==!0&&(z=je);const V=b.get(E),X=T.state.lights,pt=T.state.shadowsArray,St=X.state.version,dt=ut.getParameters(E,X.state,pt,z,k,T.state.lightProbeGridArray),Mt=ut.getProgramCacheKey(dt);let bt=V.programs;V.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?z.environment:null,V.fog=z.fog;const zt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;V.envMap=B.get(E.envMap||V.environment,zt),V.envMapRotation=V.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,bt===void 0&&(E.addEventListener("dispose",Ie),bt=new Map,V.programs=bt);let Xt=bt.get(Mt);if(Xt!==void 0){if(V.currentProgram===Xt&&V.lightsStateVersion===St)return qg(E,dt),Xt}else dt.uniforms=ut.getUniforms(E),H!==null&&E.isNodeMaterial&&H.build(E,k,dt),E.onBeforeCompile(dt,U),Xt=ut.acquireProgram(dt,Mt),bt.set(Mt,Xt),V.uniforms=dt.uniforms;const Tt=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Tt.clippingPlanes=xt.uniform),qg(E,dt),V.needsLights=$M(E),V.lightsStateVersion=St,V.needsLights&&(Tt.ambientLightColor.value=X.state.ambient,Tt.lightProbe.value=X.state.probe,Tt.directionalLights.value=X.state.directional,Tt.directionalLightShadows.value=X.state.directionalShadow,Tt.spotLights.value=X.state.spot,Tt.spotLightShadows.value=X.state.spotShadow,Tt.rectAreaLights.value=X.state.rectArea,Tt.ltc_1.value=X.state.rectAreaLTC1,Tt.ltc_2.value=X.state.rectAreaLTC2,Tt.pointLights.value=X.state.point,Tt.pointLightShadows.value=X.state.pointShadow,Tt.hemisphereLights.value=X.state.hemi,Tt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Tt.spotLightMatrix.value=X.state.spotLightMatrix,Tt.spotLightMap.value=X.state.spotLightMap,Tt.pointShadowMatrix.value=X.state.pointShadowMatrix),V.lightProbeGrid=T.state.lightProbeGridArray.length>0,V.currentProgram=Xt,V.uniformsList=null,Xt}function Yg(E){if(E.uniformsList===null){const z=E.currentProgram.getUniforms();E.uniformsList=Su.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function qg(E,z){const k=b.get(E);k.outputColorSpace=z.outputColorSpace,k.batching=z.batching,k.batchingColor=z.batchingColor,k.instancing=z.instancing,k.instancingColor=z.instancingColor,k.instancingMorph=z.instancingMorph,k.skinning=z.skinning,k.morphTargets=z.morphTargets,k.morphNormals=z.morphNormals,k.morphColors=z.morphColors,k.morphTargetsCount=z.morphTargetsCount,k.numClippingPlanes=z.numClippingPlanes,k.numIntersection=z.numClipIntersection,k.vertexAlphas=z.vertexAlphas,k.vertexTangents=z.vertexTangents,k.toneMapping=z.toneMapping}function KM(E,z){if(E.length===0)return null;if(E.length===1)return E[0].texture!==null?E[0]:null;y.setFromMatrixPosition(z.matrixWorld);for(let k=0,V=E.length;k<V;k++){const X=E[k];if(X.texture!==null&&X.boundingBox.containsPoint(y))return X}return null}function QM(E,z,k,V,X){z.isScene!==!0&&(z=je),x.resetTextureUnits();const pt=z.fog,St=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?z.environment:null,dt=F===null?U.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:Jt.workingColorSpace,Mt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,bt=B.get(V.envMap||St,Mt),zt=V.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Xt=!!k.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Tt=!!k.morphAttributes.position,de=!!k.morphAttributes.normal,ze=!!k.morphAttributes.color;let Ue=Zi;V.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Ue=U.toneMapping);const ge=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,pn=ge!==void 0?ge.length:0,vt=b.get(V),Xn=T.state.lights;if(Ce===!0&&(Kt===!0||E!==I)){const ye=E===I&&V.id===w;xt.setState(V,E,ye)}let ee=!1;V.version===vt.__version?(vt.needsLights&&vt.lightsStateVersion!==Xn.state.version||vt.outputColorSpace!==dt||X.isBatchedMesh&&vt.batching===!1||!X.isBatchedMesh&&vt.batching===!0||X.isBatchedMesh&&vt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&vt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&vt.instancing===!1||!X.isInstancedMesh&&vt.instancing===!0||X.isSkinnedMesh&&vt.skinning===!1||!X.isSkinnedMesh&&vt.skinning===!0||X.isInstancedMesh&&vt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&vt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&vt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&vt.instancingMorph===!1&&X.morphTexture!==null||vt.envMap!==bt||V.fog===!0&&vt.fog!==pt||vt.numClippingPlanes!==void 0&&(vt.numClippingPlanes!==xt.numPlanes||vt.numIntersection!==xt.numIntersection)||vt.vertexAlphas!==zt||vt.vertexTangents!==Xt||vt.morphTargets!==Tt||vt.morphNormals!==de||vt.morphColors!==ze||vt.toneMapping!==Ue||vt.morphTargetsCount!==pn||!!vt.lightProbeGrid!=T.state.lightProbeGridArray.length>0)&&(ee=!0):(ee=!0,vt.__version=V.version);let ai=vt.currentProgram;ee===!0&&(ai=Ql(V,z,X),H&&V.isNodeMaterial&&H.onUpdateProgram(V,ai,vt));let Ni=!1,Ca=!1,sr=!1;const _e=ai.getUniforms(),Fe=vt.uniforms;if(ht.useProgram(ai.program)&&(Ni=!0,Ca=!0,sr=!0),V.id!==w&&(w=V.id,Ca=!0),vt.needsLights){const ye=KM(T.state.lightProbeGridArray,X);vt.lightProbeGrid!==ye&&(vt.lightProbeGrid=ye,Ca=!0)}if(Ni||I!==E){ht.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),_e.setValue(O,"projectionMatrix",E.projectionMatrix),_e.setValue(O,"viewMatrix",E.matrixWorldInverse);const Da=_e.map.cameraPosition;Da!==void 0&&Da.setValue(O,Ae.setFromMatrixPosition(E.matrixWorld)),Se.logarithmicDepthBuffer&&_e.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&_e.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),I!==E&&(I=E,Ca=!0,sr=!0)}if(vt.needsLights&&(Xn.state.directionalShadowMap.length>0&&_e.setValue(O,"directionalShadowMap",Xn.state.directionalShadowMap,x),Xn.state.spotShadowMap.length>0&&_e.setValue(O,"spotShadowMap",Xn.state.spotShadowMap,x),Xn.state.pointShadowMap.length>0&&_e.setValue(O,"pointShadowMap",Xn.state.pointShadowMap,x)),X.isSkinnedMesh){_e.setOptional(O,X,"bindMatrix"),_e.setOptional(O,X,"bindMatrixInverse");const ye=X.skeleton;ye&&(ye.boneTexture===null&&ye.computeBoneTexture(),_e.setValue(O,"boneTexture",ye.boneTexture,x))}X.isBatchedMesh&&(_e.setOptional(O,X,"batchingTexture"),_e.setValue(O,"batchingTexture",X._matricesTexture,x),_e.setOptional(O,X,"batchingIdTexture"),_e.setValue(O,"batchingIdTexture",X._indirectTexture,x),_e.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&_e.setValue(O,"batchingColorTexture",X._colorsTexture,x));const wa=k.morphAttributes;if((wa.position!==void 0||wa.normal!==void 0||wa.color!==void 0)&&Lt.update(X,k,ai),(Ca||vt.receiveShadow!==X.receiveShadow)&&(vt.receiveShadow=X.receiveShadow,_e.setValue(O,"receiveShadow",X.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&z.environment!==null&&(Fe.envMapIntensity.value=z.environmentIntensity),Fe.dfgLUT!==void 0&&(Fe.dfgLUT.value=dD()),Ca){if(_e.setValue(O,"toneMappingExposure",U.toneMappingExposure),vt.needsLights&&JM(Fe,sr),pt&&V.fog===!0&&Y.refreshFogUniforms(Fe,pt),Y.refreshMaterialUniforms(Fe,V,Nt,Vt,T.state.transmissionRenderTarget[E.id]),vt.needsLights&&vt.lightProbeGrid){const ye=vt.lightProbeGrid;Fe.probesSH.value=ye.texture,Fe.probesMin.value.copy(ye.boundingBox.min),Fe.probesMax.value.copy(ye.boundingBox.max),Fe.probesResolution.value.copy(ye.resolution)}Su.upload(O,Yg(vt),Fe,x)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Su.upload(O,Yg(vt),Fe,x),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&_e.setValue(O,"center",X.center),_e.setValue(O,"modelViewMatrix",X.modelViewMatrix),_e.setValue(O,"normalMatrix",X.normalMatrix),_e.setValue(O,"modelMatrix",X.matrixWorld),V.uniformsGroups!==void 0){const ye=V.uniformsGroups;for(let Da=0,rr=ye.length;Da<rr;Da++){const Wg=ye[Da];Z.update(Wg,ai),Z.bind(Wg,ai)}}return ai}function JM(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function $M(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(E,z,k){const V=b.get(E);V.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),b.get(E.texture).__webglTexture=z,b.get(E.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:k,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){const k=b.get(E);k.__webglFramebuffer=z,k.__useDefaultFramebuffer=z===void 0};const tE=O.createFramebuffer();this.setRenderTarget=function(E,z=0,k=0){F=E,q=z,W=k;let V=null,X=!1,pt=!1;if(E){const dt=b.get(E);if(dt.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(O.FRAMEBUFFER,dt.__webglFramebuffer),j.copy(E.viewport),J.copy(E.scissor),nt=E.scissorTest,ht.viewport(j),ht.scissor(J),ht.setScissorTest(nt),w=-1;return}else if(dt.__webglFramebuffer===void 0)x.setupRenderTarget(E);else if(dt.__hasExternalTextures)x.rebindTextures(E,b.get(E.texture).__webglTexture,b.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const zt=E.depthTexture;if(dt.__boundDepthTexture!==zt){if(zt!==null&&b.has(zt)&&(E.width!==zt.image.width||E.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");x.setupDepthRenderbuffer(E)}}const Mt=E.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(pt=!0);const bt=b.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(bt[z])?V=bt[z][k]:V=bt[z],X=!0):E.samples>0&&x.useMultisampledRTT(E)===!1?V=b.get(E).__webglMultisampledFramebuffer:Array.isArray(bt)?V=bt[k]:V=bt,j.copy(E.viewport),J.copy(E.scissor),nt=E.scissorTest}else j.copy(it).multiplyScalar(Nt).floor(),J.copy(Ct).multiplyScalar(Nt).floor(),nt=Ot;if(k!==0&&(V=tE),ht.bindFramebuffer(O.FRAMEBUFFER,V)&&ht.drawBuffers(E,V),ht.viewport(j),ht.scissor(J),ht.setScissorTest(nt),X){const dt=b.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+z,dt.__webglTexture,k)}else if(pt){const dt=z;for(let Mt=0;Mt<E.textures.length;Mt++){const bt=b.get(E.textures[Mt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Mt,bt.__webglTexture,k,dt)}}else if(E!==null&&k!==0){const dt=b.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,dt.__webglTexture,k)}w=-1},this.readRenderTargetPixels=function(E,z,k,V,X,pt,St,dt=0){if(!(E&&E.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=b.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&St!==void 0&&(Mt=Mt[St]),Mt){ht.bindFramebuffer(O.FRAMEBUFFER,Mt);try{const bt=E.textures[dt],zt=bt.format,Xt=bt.type;if(E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+dt),!Se.textureFormatReadable(zt)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Se.textureTypeReadable(Xt)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-V&&k>=0&&k<=E.height-X&&O.readPixels(z,k,V,X,L.convert(zt),L.convert(Xt),pt)}finally{const bt=F!==null?b.get(F).__webglFramebuffer:null;ht.bindFramebuffer(O.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(E,z,k,V,X,pt,St,dt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=b.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&St!==void 0&&(Mt=Mt[St]),Mt)if(z>=0&&z<=E.width-V&&k>=0&&k<=E.height-X){ht.bindFramebuffer(O.FRAMEBUFFER,Mt);const bt=E.textures[dt],zt=bt.format,Xt=bt.type;if(E.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+dt),!Se.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Se.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Tt=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Tt),O.bufferData(O.PIXEL_PACK_BUFFER,pt.byteLength,O.STREAM_READ),O.readPixels(z,k,V,X,L.convert(zt),L.convert(Xt),0);const de=F!==null?b.get(F).__webglFramebuffer:null;ht.bindFramebuffer(O.FRAMEBUFFER,de);const ze=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await mA(O,ze,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Tt),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,pt),O.deleteBuffer(Tt),O.deleteSync(ze),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,k=0){const V=Math.pow(2,-k),X=Math.floor(E.image.width*V),pt=Math.floor(E.image.height*V),St=z!==null?z.x:0,dt=z!==null?z.y:0;x.setTexture2D(E,0),O.copyTexSubImage2D(O.TEXTURE_2D,k,0,0,St,dt,X,pt),ht.unbindTexture()};const eE=O.createFramebuffer(),nE=O.createFramebuffer();this.copyTextureToTexture=function(E,z,k=null,V=null,X=0,pt=0){let St,dt,Mt,bt,zt,Xt,Tt,de,ze;const Ue=E.isCompressedTexture?E.mipmaps[pt]:E.image;if(k!==null)St=k.max.x-k.min.x,dt=k.max.y-k.min.y,Mt=k.isBox3?k.max.z-k.min.z:1,bt=k.min.x,zt=k.min.y,Xt=k.isBox3?k.min.z:0;else{const Fe=Math.pow(2,-X);St=Math.floor(Ue.width*Fe),dt=Math.floor(Ue.height*Fe),E.isDataArrayTexture?Mt=Ue.depth:E.isData3DTexture?Mt=Math.floor(Ue.depth*Fe):Mt=1,bt=0,zt=0,Xt=0}V!==null?(Tt=V.x,de=V.y,ze=V.z):(Tt=0,de=0,ze=0);const ge=L.convert(z.format),pn=L.convert(z.type);let vt;z.isData3DTexture?(x.setTexture3D(z,0),vt=O.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(x.setTexture2DArray(z,0),vt=O.TEXTURE_2D_ARRAY):(x.setTexture2D(z,0),vt=O.TEXTURE_2D),ht.activeTexture(O.TEXTURE0),ht.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,z.flipY),ht.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),ht.pixelStorei(O.UNPACK_ALIGNMENT,z.unpackAlignment);const Xn=ht.getParameter(O.UNPACK_ROW_LENGTH),ee=ht.getParameter(O.UNPACK_IMAGE_HEIGHT),ai=ht.getParameter(O.UNPACK_SKIP_PIXELS),Ni=ht.getParameter(O.UNPACK_SKIP_ROWS),Ca=ht.getParameter(O.UNPACK_SKIP_IMAGES);ht.pixelStorei(O.UNPACK_ROW_LENGTH,Ue.width),ht.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ue.height),ht.pixelStorei(O.UNPACK_SKIP_PIXELS,bt),ht.pixelStorei(O.UNPACK_SKIP_ROWS,zt),ht.pixelStorei(O.UNPACK_SKIP_IMAGES,Xt);const sr=E.isDataArrayTexture||E.isData3DTexture,_e=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){const Fe=b.get(E),wa=b.get(z),ye=b.get(Fe.__renderTarget),Da=b.get(wa.__renderTarget);ht.bindFramebuffer(O.READ_FRAMEBUFFER,ye.__webglFramebuffer),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,Da.__webglFramebuffer);for(let rr=0;rr<Mt;rr++)sr&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,b.get(E).__webglTexture,X,Xt+rr),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,b.get(z).__webglTexture,pt,ze+rr)),O.blitFramebuffer(bt,zt,St,dt,Tt,de,St,dt,O.DEPTH_BUFFER_BIT,O.NEAREST);ht.bindFramebuffer(O.READ_FRAMEBUFFER,null),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||E.isRenderTargetTexture||b.has(E)){const Fe=b.get(E),wa=b.get(z);ht.bindFramebuffer(O.READ_FRAMEBUFFER,eE),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,nE);for(let ye=0;ye<Mt;ye++)sr?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Fe.__webglTexture,X,Xt+ye):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Fe.__webglTexture,X),_e?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,wa.__webglTexture,pt,ze+ye):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,wa.__webglTexture,pt),X!==0?O.blitFramebuffer(bt,zt,St,dt,Tt,de,St,dt,O.COLOR_BUFFER_BIT,O.NEAREST):_e?O.copyTexSubImage3D(vt,pt,Tt,de,ze+ye,bt,zt,St,dt):O.copyTexSubImage2D(vt,pt,Tt,de,bt,zt,St,dt);ht.bindFramebuffer(O.READ_FRAMEBUFFER,null),ht.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else _e?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(vt,pt,Tt,de,ze,St,dt,Mt,ge,pn,Ue.data):z.isCompressedArrayTexture?O.compressedTexSubImage3D(vt,pt,Tt,de,ze,St,dt,Mt,ge,Ue.data):O.texSubImage3D(vt,pt,Tt,de,ze,St,dt,Mt,ge,pn,Ue):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,pt,Tt,de,St,dt,ge,pn,Ue.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,pt,Tt,de,Ue.width,Ue.height,ge,Ue.data):O.texSubImage2D(O.TEXTURE_2D,pt,Tt,de,St,dt,ge,pn,Ue);ht.pixelStorei(O.UNPACK_ROW_LENGTH,Xn),ht.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ee),ht.pixelStorei(O.UNPACK_SKIP_PIXELS,ai),ht.pixelStorei(O.UNPACK_SKIP_ROWS,Ni),ht.pixelStorei(O.UNPACK_SKIP_IMAGES,Ca),pt===0&&z.generateMipmaps&&O.generateMipmap(vt),ht.unbindTexture()},this.initRenderTarget=function(E){b.get(E).__webglFramebuffer===void 0&&x.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?x.setTextureCube(E,0):E.isData3DTexture?x.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?x.setTexture2DArray(E,0):x.setTexture2D(E,0),ht.unbindTexture()},this.resetState=function(){q=0,W=0,F=null,ht.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(t),n.unpackColorSpace=Jt._getUnpackColorSpace()}}const kv={type:"change"},Lg={type:"start"},VM={type:"end"},kc=new Wl,jv=new fa,mD=Math.cos(70*Rg.DEG2RAD),qe=new P,Dn=2*Math.PI,me={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Kh=1e-6;class gD extends vR{constructor(t,n=null){super(t,n),this.state=me.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Qr.ROTATE,MIDDLE:Qr.DOLLY,RIGHT:Qr.PAN},this.touches={ONE:Hr.ROTATE,TWO:Hr.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new _s,this._lastTargetPosition=new P,this._quat=new _s().setFromUnitVectors(t.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new vv,this._sphericalDelta=new vv,this._scale=1,this._panOffset=new P,this._rotateStart=new At,this._rotateEnd=new At,this._rotateDelta=new At,this._panStart=new At,this._panEnd=new At,this._panDelta=new At,this._dollyStart=new At,this._dollyEnd=new At,this._dollyDelta=new At,this._dollyDirection=new P,this._mouse=new At,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=vD.bind(this),this._onPointerDown=_D.bind(this),this._onPointerUp=xD.bind(this),this._onContextMenu=AD.bind(this),this._onMouseWheel=MD.bind(this),this._onKeyDown=ED.bind(this),this._onTouchStart=bD.bind(this),this._onTouchMove=TD.bind(this),this._onMouseDown=SD.bind(this),this._onMouseMove=yD.bind(this),this._interceptControlDown=RD.bind(this),this._interceptControlUp=CD.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(kv),this.update(),this.state=me.NONE}pan(t,n){this._pan(t,n),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){const n=this.object.position;qe.copy(n).sub(this.target),qe.applyQuaternion(this._quat),this._spherical.setFromVector3(qe),this.autoRotate&&this.state===me.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,a=this.maxAzimuthAngle;isFinite(i)&&isFinite(a)&&(i<-Math.PI?i+=Dn:i>Math.PI&&(i-=Dn),a<-Math.PI?a+=Dn:a>Math.PI&&(a-=Dn),i<=a?this._spherical.theta=Math.max(i,Math.min(a,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+a)/2?Math.max(i,this._spherical.theta):Math.min(a,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(qe.setFromSpherical(this._spherical),qe.applyQuaternion(this._quatInverse),n.copy(this.target).add(qe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const o=qe.length();r=this._clampDistance(o*this._scale);const l=o-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const o=new P(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new P(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),r=qe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(kc.origin.copy(this.object.position),kc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(kc.direction))<mD?this.object.lookAt(this.target):(jv.setFromNormalAndCoplanarPoint(this.object.up,this.target),kc.intersectPlane(jv,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Kh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Kh||this._lastTargetPosition.distanceToSquared(this.target)>Kh?(this.dispatchEvent(kv),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Dn/60*this.autoRotateSpeed*t:Dn/60/60*this.autoRotateSpeed}_getZoomScale(t){const n=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,n){qe.setFromMatrixColumn(n,0),qe.multiplyScalar(-t),this._panOffset.add(qe)}_panUp(t,n){this.screenSpacePanning===!0?qe.setFromMatrixColumn(n,1):(qe.setFromMatrixColumn(n,0),qe.crossVectors(this.object.up,qe)),qe.multiplyScalar(t),this._panOffset.add(qe)}_pan(t,n){const i=this.domElement;if(this.object.isPerspectiveCamera){const a=this.object.position;qe.copy(a).sub(this.target);let s=qe.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/i.clientHeight,this.object.matrix),this._panUp(2*n*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),a=t-i.left,s=n-i.top,r=i.width,o=i.height;this._mouse.x=a/r*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(Dn*this._rotateDelta.x/n.clientHeight),this._rotateUp(Dn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let n=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),a=.5*(t.pageY+n.y);this._rotateStart.set(i,a)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),a=.5*(t.pageY+n.y);this._panStart.set(i,a)}}_handleTouchStartDolly(t){const n=this._getSecondPointerPosition(t),i=t.pageX-n.x,a=t.pageY-n.y,s=Math.sqrt(i*i+a*a);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),a=.5*(t.pageX+i.x),s=.5*(t.pageY+i.y);this._rotateEnd.set(a,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(Dn*this._rotateDelta.x/n.clientHeight),this._rotateUp(Dn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),i=.5*(t.pageX+n.x),a=.5*(t.pageY+n.y);this._panEnd.set(i,a)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const n=this._getSecondPointerPosition(t),i=t.pageX-n.x,a=t.pageY-n.y,s=Math.sqrt(i*i+a*a);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+n.x)*.5,o=(t.pageY+n.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==t.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(t){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==t.pointerId)return!0;return!1}_trackPointer(t){let n=this._pointerPositions[t.pointerId];n===void 0&&(n=new At,this._pointerPositions[t.pointerId]=n),n.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const n=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(t){const n=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(n){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function _D(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(e)&&(this._addPointer(e),e.pointerType==="touch"?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function vD(e){this.enabled!==!1&&(e.pointerType==="touch"?this._onTouchMove(e):this._onMouseMove(e))}function xD(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(VM),this.state=me.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y});break}}function SD(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Qr.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=me.DOLLY;break;case Qr.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=me.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=me.ROTATE}break;case Qr.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=me.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=me.PAN}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(Lg)}function yD(e){switch(this.state){case me.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case me.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case me.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e);break}}function MD(e){this.enabled===!1||this.enableZoom===!1||this.state!==me.NONE||(e.preventDefault(),this.dispatchEvent(Lg),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(VM))}function ED(e){this.enabled!==!1&&this._handleKeyDown(e)}function bD(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case Hr.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=me.TOUCH_ROTATE;break;case Hr.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=me.TOUCH_PAN;break;default:this.state=me.NONE}break;case 2:switch(this.touches.TWO){case Hr.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=me.TOUCH_DOLLY_PAN;break;case Hr.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=me.TOUCH_DOLLY_ROTATE;break;default:this.state=me.NONE}break;default:this.state=me.NONE}this.state!==me.NONE&&this.dispatchEvent(Lg)}function TD(e){switch(this._trackPointer(e),this.state){case me.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case me.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case me.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case me.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=me.NONE}}function AD(e){this.enabled!==!1&&e.preventDefault()}function RD(e){e.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function CD(e){e.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const yu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class No{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const wD=new Ug(-1,1,1,-1,0,1);class DD extends ii{constructor(){super(),this.setAttribute("position",new Bn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Bn([0,2,0,0,2,0],2))}}const ND=new DD;class Og{constructor(t){this._mesh=new $i(ND,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,wD)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class UD extends No{constructor(t,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,t instanceof cn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=vo.clone(t.uniforms),this.material=new cn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Og(this.material)}render(t,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Yv extends No{constructor(t,n){super(),this.scene=t,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,n,i){const a=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),s.buffers.stencil.setFunc(a.ALWAYS,r,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(a.EQUAL,1,4294967295),s.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),s.buffers.stencil.setLocked(!0)}}class LD extends No{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class OD{constructor(t,n){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),n===void 0){const i=t.getSize(new At);this._width=i.width,this._height=i.height,n=new Rn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Fn}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new UD(yu),this.copyPass.material.blending=Wi,this.timer=new mR}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,n){this.passes.splice(n,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const n=this.passes.indexOf(t);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(t){for(let n=t+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let a=0,s=this.passes.length;a<s;a++){const r=this.passes[a];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),r.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Yv!==void 0&&(r instanceof Yv?i=!0:r instanceof LD&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(t){if(t===void 0){const n=this.renderer.getSize(new At);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,n){this._width=t,this._height=n;const i=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(i,a),this.renderTarget2.setSize(i,a);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,a)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class PD extends No{constructor(t,n,i=null,a=null,s=null){super(),this.scene=t,this.camera=n,this.overrideMaterial=i,this.clearColor=a,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Yt}render(t,n,i){const a=t.autoClear;t.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=a}}const ID={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Yt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class xo extends No{constructor(t,n=1,i,a){super(),this.strength=n,this.radius=i,this.threshold=a,this.resolution=t!==void 0?new At(t.x,t.y):new At(256,256),this.clearColor=new Yt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Rn(s,r,{type:Fn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const d=new Rn(s,r,{type:Fn});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const u=new Rn(s,r,{type:Fn});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),s=Math.round(s/2),r=Math.round(r/2)}const o=ID;this.highPassUniforms=vo.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new cn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new At(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=vo.clone(yu.uniforms),this.blendMaterial=new cn({uniforms:this.copyUniforms,vertexShader:yu.vertexShader,fragmentShader:yu.fragmentShader,premultipliedAlpha:!0,blending:Ju,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Yt,this._oldClearAlpha=1,this._basic=new Ng,this._fsQuad=new Og(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,n){let i=Math.round(t/2),a=Math.round(n/2);this.renderTargetBright.setSize(i,a);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,a),this.renderTargetsVertical[s].setSize(i,a),this.separableBlurMaterials[s].uniforms.invSize.value=new At(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2)}render(t,n,i,a,s){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=xo.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=xo.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){const n=[],i=t/3;for(let a=0;a<t;a++)n.push(.39894*Math.exp(-.5*a*a/(i*i))/i);return new cn({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new At(.5,.5)},direction:{value:new At(.5,.5)},gaussianCoefficients:{value:n}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new cn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}xo.BlurDirectionX=new At(1,0);xo.BlurDirectionY=new At(0,1);const jc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class zD extends No{constructor(){super(),this.isOutputPass=!0,this.uniforms=vo.clone(jc.uniforms),this.material=new UM({name:jc.name,uniforms:this.uniforms,vertexShader:jc.vertexShader,fragmentShader:jc.fragmentShader}),this._fsQuad=new Og(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Jt.getTransfer(this._outputColorSpace)===re&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===fg?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===hg?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===dg?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===pg?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===gg?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===_g?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===mg&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Yc=["#a5b4fc","#667eea","#5b6ff0","#764ba2","#9d6bdc"].map(e=>new Yt(e)),Qh=8,am=Math.PI*(3-Math.sqrt(5));function FD(e){let t=e;return()=>{t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function Pg(){const e=[],t=[],n=new Set;return{nodes:e,links:t,add(i,a,s){return e.push({position:i,depth:a,size:s}),e.length-1},link(i,a,s){const r=i<a?`${i}-${a}`:`${a}-${i}`;i===a||n.has(r)||(n.add(r),t.push({a:i,b:a,strength:s}))},nearest(i,a,s){const r=e[i].position;return a.filter(o=>o!==i).map(o=>[o,r.distanceToSquared(e[o].position)]).sort((o,l)=>o[1]-l[1]).slice(0,s).map(([o])=>o)}}}function BD(e){const t=e()*2-1,n=e()*Math.PI*2,i=Math.sqrt(1-t*t);return new P(Math.cos(n)*i,t,Math.sin(n)*i)}function XM(e){const t=Pg(),n=5;let i=[t.add(new P,0,2.4)];for(let a=1;a<=n;a++){const s=10*a*a+2,r=[];for(let o=0;o<s;o++){const l=1-2*(o+.5)/s,c=Math.sqrt(1-l*l),h=am*o+a,d=a*1.25*(1+(e()-.5)*.08),u=new P(Math.cos(h)*c,l,Math.sin(h)*c).multiplyScalar(d);r.push(t.add(u,a/n,.55+e()*.9))}for(const o of r){for(const l of t.nearest(o,r,3))t.link(o,l,.55);(a===1||e()<.6)&&t.link(o,t.nearest(o,i,1)[0],1)}i=r}return t}function HD(e){const t=Pg(),n=4,i=90,a=14,s=[];for(let r=0;r<i;r++){const o=r/(i-1),l=(o-.5)*a,c=3.2+Math.sin(o*Math.PI*3)*.9,h=Math.abs(o-.5)*2,d=[t.add(new P(0,l,0),h,.7)];for(let u=0;u<n;u++){const p=o*Math.PI*5+u/n*Math.PI*2,_=c*(1+(e()-.5)*.06);d.push(t.add(new P(Math.cos(p)*_,l,Math.sin(p)*_),h,.6+e()*.9))}s.push(d)}return s.forEach((r,o)=>{const l=s[o+1];for(let c=0;c<r.length;c++)l&&t.link(r[c],l[c],1),l&&c>0&&o%2===0&&t.link(r[c],l[c%n+1],.5),c>0&&o%4===0&&t.link(r[0],r[c],.6)}),t}function GD(e){const t=Pg(),n=4,i=[],a=(r,o,l,c)=>{const h=t.nodes[r].position.clone().addScaledVector(o,c),d=t.add(h,l/n,1.4-l*.2+e()*.4);if(t.link(r,d,1-l*.15),l===n){i.push(d);return}for(let u=0;u<3;u++){const p=o.clone().addScaledVector(BD(e),.85).normalize();a(d,p,l+1,c*.8)}},s=t.add(new P,0,2.4);for(let r=0;r<14;r++){const o=1-2*(r+.5)/14,l=Math.sqrt(1-o*o);a(s,new P(Math.cos(am*r)*l,o,Math.sin(am*r)*l),1,2.1)}for(const r of i)for(const o of t.nearest(r,i,2))t.link(r,o,.4);return t}const VD={sphere:XM,helix:HD,fractal:GD};function qv(e,t,n){const i=Rg.clamp(e+t,0,1)*(Yc.length-1),a=Math.min(Math.floor(i),Yc.length-2);return n.lerpColors(Yc[a],Yc[a+1],i-a)}function XD(e="sphere"){const t=FD(7),{nodes:n,links:i}=(VD[e]??XM)(t),a=new Yt,s={position:[],aDepth:[],aSize:[],aSeed:[],aColor:[]};for(const l of n)s.position.push(...l.position.toArray()),s.aDepth.push(l.depth),s.aSize.push(l.size),s.aSeed.push(t()),s.aColor.push(...qv(l.depth,(t()-.5)*.4,a).toArray());const r={position:[],aDepth:[],aPath:[],aStrength:[],aSeed:[],aColor:[]},o=new P;for(const{a:l,b:c,strength:h}of i){const d=n[l],u=n[c],p=t(),_=M=>{const g=Rg.lerp(d.depth,u.depth,M);r.position.push(...o.lerpVectors(d.position,u.position,M).toArray()),r.aDepth.push(g),r.aPath.push(M),r.aStrength.push(h),r.aSeed.push(p),r.aColor.push(...qv(g,0,a).toArray())};for(let M=0;M<Qh;M++)_(M/Qh),_((M+1)/Qh)}return{nodesGeometry:Wv(s),connectionsGeometry:Wv(r)}}function Wv(e){const t=new ii;for(const[n,i]of Object.entries(e)){const a=n==="position"||n==="aColor"?3:1;t.setAttribute(n,new Bn(i,a))}return t}const zs=4,kD=`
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
`,kM=`
#include <fog_pars_vertex>
${kD}
uniform float uTime;
uniform vec3 uPulsePositions[${zs}];
uniform float uPulseTimes[${zs}];
uniform vec3 uPulseColors[${zs}];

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
  for (int i = 0; i < ${zs}; i++) {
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
`,jM=`
#include <fog_pars_fragment>
uniform float uTime;
varying vec3 vColor;
varying vec3 vPulseColor;
varying float vPulse;
varying float vDistance;

uniform vec2 uFade;
float distanceFade() { return mix(1.0, 0.12, smoothstep(uFade.x, uFade.y, vDistance)); }
`,jD=`
${kM}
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
`,YD=`
${jM}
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
`,qD=`
${kM}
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
`,WD=`
${jM}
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
`,ZD=["#a5b4fc","#f0abfc","#67e8f9","#c4b5fd"];function KD(e,{formation:t="sphere",offset:n=!0,zoom:i=!0,distance:a}={}){const s=window.matchMedia("(prefers-reduced-motion: reduce)").matches;let r;try{r=new pD({antialias:!0,powerPreference:"high-performance"})}catch(G){return console.warn("WebGL is unavailable; showing the hero without its 3D background.",G),null}r.setClearColor(0,1);const o=r.domElement;o.setAttribute("aria-hidden","true"),o.style.display="block",e.appendChild(o);const l=new YA;l.fog=new Dg(0,.002);const c=new hi(60,1,.1,200);c.position.set(0,2.66,9.33),a&&c.position.setLength(a);const h=c.position.length(),d=new gD(c,o);d.enableDamping=!0,d.enablePan=!1,d.enableZoom=i,i||(o.style.touchAction="pan-y"),d.autoRotate=!s,d.autoRotateSpeed=.2,d.minDistance=8,d.maxDistance=80;const u={uPulsePositions:{value:Array.from({length:zs},()=>new P)},uPulseTimes:{value:new Array(zs).fill(-1e3)},uPulseColors:{value:ZD.map(G=>new Yt(G))}},p={value:0},_={value:1},M={value:new At(h-4.7,h+6.3)},g=(G,at)=>new cn({uniforms:{...vo.clone(ft.fog),...u,uTime:p,uPointScale:_,uFade:M},vertexShader:G,fragmentShader:at,transparent:!0,depthWrite:!1,blending:Ju,fog:!0}),{nodesGeometry:f,connectionsGeometry:m}=XD(t),v=new rR(f,g(jD,YD)),y=new aR(m,g(qD,WD));l.add(y,v);const A=new Rn(1,1,{type:Fn,samples:4}),T=new OD(r,A),C=new xo(new At(1,1),1.2,.6,0);T.addPass(new PD(l,c)),T.addPass(C),T.addPass(new zD);const S=()=>{const G=Math.max(e.clientWidth,1),at=Math.max(e.clientHeight,1),it=Math.min(window.devicePixelRatio,2);r.setPixelRatio(it),r.setSize(G,at),T.setPixelRatio(it),T.setSize(G,at),_.value=at*it,c.aspect=G/at,n&&window.innerWidth>768?c.setViewOffset(G,at,G*-.5,0,G,at):c.clearViewOffset(),c.updateProjectionMatrix()};S();const R=new ResizeObserver(S);R.observe(e);const U=new _R,D=new fa,H=new At,q=new P,W=new P,F=new At;let w=0,I=-1/0;const j=(G,at)=>{const it=o.getBoundingClientRect();H.set((G-it.left)/it.width*2-1,-((at-it.top)/it.height)*2+1),D.setFromNormalAndCoplanarPoint(c.getWorldDirection(q),d.target),U.setFromCamera(H,c),U.ray.intersectPlane(D,W)&&(u.uPulsePositions.value[w].copy(W),u.uPulseTimes.value[w]=p.value,w=(w+1)%zs)},J=G=>F.set(G.clientX,G.clientY),nt=G=>{const at=Math.hypot(G.clientX-F.x,G.clientY-F.y)>6,it=G.timeStamp-I<800;!at&&!it&&j(G.clientX,G.clientY)},gt=G=>{I=G.timeStamp,G.touches.length===1&&j(G.touches[0].clientX,G.touches[0].clientY)};o.addEventListener("pointerdown",J),o.addEventListener("click",nt),o.addEventListener("touchstart",gt,{passive:!0});let yt=0,Ht=performance.now();const Vt=G=>{yt=requestAnimationFrame(Vt);const at=Math.min(Math.max(G-Ht,0)/1e3,.1);Ht=G,p.value+=at,d.update(at),T.render(at)};return yt=requestAnimationFrame(Vt),{dispose:()=>{cancelAnimationFrame(yt),R.disconnect(),o.removeEventListener("pointerdown",J),o.removeEventListener("click",nt),o.removeEventListener("touchstart",gt),d.dispose();for(const G of[v,y])l.remove(G),G.geometry.dispose(),G.material.dispose();T.passes.forEach(G=>G.dispose()),T.dispose(),r.dispose(),o.remove()},setAutoRotate:G=>{d.autoRotate=G},pulse:()=>{const G=o.getBoundingClientRect();j(G.left+G.width/2,G.top+G.height/2)}}}function QD({active:e,children:t}){const n=Pn.useRef(null);return Pn.useEffect(()=>{const i=KD(n.current);return()=>i?.dispose()},[]),N.jsxs(N.Fragment,{children:[N.jsx("div",{ref:n,className:"absolute inset-0 z-0 opacity-85"}),N.jsx("div",{className:"absolute inset-0 z-0 pointer-events-none bg-gradient-to-r from-void via-void/60 to-transparent"}),N.jsx("div",{className:`absolute inset-0 z-0 pointer-events-none bg-void transition-opacity duration-700 ${e?"opacity-0":"opacity-60"}`}),N.jsx("main",{className:`absolute inset-0 z-10 overflow-y-auto overscroll-contain ${e?"pointer-events-none":"pointer-events-none max-xl:pointer-events-auto"}`,children:e?N.jsxs("section",{id:"inicio",className:"screen-in min-h-full flex flex-col items-center justify-center text-center px-6 pt-20",children:[N.jsx("span",{className:"inline-block px-4 py-1.5 mb-6 rounded-full bg-[#667eea]/10 border border-[#667eea]/30 text-[#a5b4fc] text-xs font-semibold tracking-wider uppercase",children:"Asevig Liderman Cia. Ltda."}),N.jsxs("h1",{className:"text-[2.6rem] sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight bg-clip-text text-transparent bg-gradient-to-br from-white via-white to-[#a5b4fc] drop-shadow-lg mb-6",children:["Implementación",N.jsx("br",{}),"Tecnológica 2026"]}),N.jsx("p",{className:"max-w-2xl text-lg md:text-xl text-white/60 mb-10 leading-relaxed font-light",children:"Valemos tanto como lo que cuidamos"}),N.jsxs("div",{className:"flex flex-col sm:flex-row justify-center gap-4 pointer-events-auto",children:[N.jsx("a",{href:"#plataformas",className:"px-8 py-4 rounded-full bg-gradient-to-r from-[#667eea] to-[#764ba2] font-medium shadow-[0_10px_20px_rgba(102,126,234,0.3)] transition-all duration-300 hover:shadow-[0_15px_30px_rgba(102,126,234,0.4)] hover:-translate-y-0.5",children:"Ver plataformas"}),N.jsx("a",{href:"#ai-security",className:"px-8 py-4 rounded-full bg-white/5 border border-white/10 font-medium backdrop-blur-md transition-all duration-300 hover:bg-white/10 hover:border-white/30",children:"Liderman AI Security"})]})]}):t})]})}function oi({id:e,eyebrow:t,title:n,intro:i,children:a}){return N.jsx("section",{id:e,className:"screen-in min-h-full flex flex-col justify-center pt-28 pb-20",children:N.jsxs("div",{className:"w-full max-w-7xl mx-auto px-5 sm:px-6",children:[N.jsx("p",{className:"mb-1.5 text-brand-soft text-xs font-semibold tracking-wider uppercase",children:t}),N.jsx("h2",{className:"text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-balance",children:n}),i&&N.jsx("p",{className:"mt-2 max-w-3xl text-lg text-white/75 font-light",children:i}),N.jsx("div",{className:"mt-6 [&>*]:pointer-events-auto",children:a})]})})}const Ga=({items:e})=>N.jsx("ul",{className:"flex flex-wrap gap-2",children:e.map(t=>N.jsx("li",{className:"px-3 py-1 rounded-full bg-white/10 border border-white/15 text-sm",children:t},t))}),Mu=({items:e,className:t=""})=>N.jsx("ul",{className:`grid gap-x-6 gap-y-2 ${t}`,children:e.map(n=>N.jsxs("li",{className:"flex items-baseline gap-2.5",children:[N.jsx("i",{className:"size-2 shrink-0 rounded-full bg-brand"}),n]},n))});function YM({value:e,label:t}){return N.jsxs("div",{children:[N.jsxs("div",{className:"flex items-baseline justify-between text-sm",children:[N.jsx("span",{className:"text-white/70",children:t}),N.jsxs("b",{className:"text-lg",children:[e," %"]})]}),N.jsx("div",{className:"mt-1 h-1.5 rounded-full bg-white/15",children:N.jsx("div",{className:"h-full rounded-full bg-brand",style:{width:`${e}%`}})})]})}function ja({image:e,video:t,alt:n,className:i=""}){const[a,s]=Pn.useState(!1),r=Pn.useRef(null),o=Pn.useRef(null);return Pn.useEffect(()=>{a&&r.current.showModal()},[a]),Pn.useEffect(()=>{const l=o.current;if(!l||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;const c=new IntersectionObserver(([h])=>{h.isIntersecting?l.play().catch(()=>{}):l.pause()},{threshold:.4});return c.observe(l),()=>c.disconnect()},[]),N.jsxs(N.Fragment,{children:[N.jsx("button",{type:"button",onClick:()=>s(!0),"aria-label":`Ampliar: ${n}`,className:`block w-full overflow-hidden cursor-zoom-in ${i}`,children:t?N.jsx("video",{ref:o,src:t,poster:e,muted:!0,loop:!0,playsInline:!0,className:"w-full h-full object-cover object-top"}):N.jsx("img",{src:e,alt:n,className:"w-full h-full object-cover object-top"})}),a&&N.jsxs("dialog",{ref:r,onClose:()=>s(!1),onClick:()=>r.current.close(),"aria-label":n,className:"m-auto max-w-[94vw] max-h-[94vh] bg-transparent text-white",children:[N.jsx("button",{type:"button",className:"block ml-auto mb-2 px-4 py-2 rounded-xl bg-white/15 text-sm font-medium",children:"Cerrar"}),t?N.jsx("video",{src:t,autoPlay:!0,muted:!0,loop:!0,controls:!0,playsInline:!0,onClick:l=>l.stopPropagation(),className:"w-[90vw] max-h-[82vh] rounded-xl"}):N.jsx("img",{src:e,alt:n,className:"w-[90vw] max-h-[82vh] object-contain rounded-xl"})]})]})}const JD=""+new URL("wialon-C_6yE1Yr.webp",import.meta.url).href,$D=""+new URL("power-B1ivV90i.webp",import.meta.url).href,tN=""+new URL("dsc-DwRrnAqR.webp",import.meta.url).href,eN=""+new URL("iot-CcCL9YCb.webp",import.meta.url).href,nN=""+new URL("torre-CLWTO6HU.webp",import.meta.url).href,iN=""+new URL("smartpatrol-CCTiYTbH.webp",import.meta.url).href,aN=""+new URL("smartpatrol-DPWKnt86.mp4",import.meta.url).href,sN=""+new URL("ticket-B16RNY0v.webp",import.meta.url).href,rN=""+new URL("femsa-DrLl6eNu.webp",import.meta.url).href,oN=""+new URL("sira-ReZWUXlk.webp",import.meta.url).href,lN=""+new URL("traslado-DMAPByFW.webp",import.meta.url).href,cN=""+new URL("traslado-app-1QSFggPs.webp",import.meta.url).href,uN=""+new URL("alarmas-D5g5KKww.webp",import.meta.url).href,fN=""+new URL("alarmas-app-BjiDWsHz.webp",import.meta.url).href,hN=""+new URL("cora-Dod5wgG0.webp",import.meta.url).href,dN=""+new URL("custodia-CK9YlPyC.webp",import.meta.url).href,pN=""+new URL("custodia-app-DOGpg8cS.webp",import.meta.url).href,mN=""+new URL("geocrime-B2-AKsTe.webp",import.meta.url).href,gN=""+new URL("saferoute-Ha7eYYjL.webp",import.meta.url).href,_N=""+new URL("command-DR_jVfwx.webp",import.meta.url).href,vN=""+new URL("geocrime-D__qOTcH.mp4",import.meta.url).href,xN=""+new URL("saferoute-BSSfcDsh.mp4",import.meta.url).href,SN=""+new URL("command-Cu6BCJLu.mp4",import.meta.url).href,yN=[{name:"Liderman AI Security",type:"Inteligencia preventiva",scope:"6 módulos con información relevante para la operación",level:100,href:"#ai-security"},{name:"APP Liderman",type:"Bitácora digital",scope:"Bitácora digital con información en tiempo real",level:100,href:"#app"},{name:"Total Risk",type:"Valoración de riesgos",scope:"206 clientes activos en la plataforma",level:100,href:"#total-risk"},{name:"Control Access",type:"Gestión de control de accesos",scope:"4 clientes activos en la plataforma",level:100,href:"#accesos"},{name:"SIRA",type:"Reportes de incidencias con IA",scope:"Reportes de incidencias en HTML y PDF para cada cliente",level:100,href:"#sira"},{name:"Torre de Vigilancia Móvil",type:"CCTV solar autosustentable",scope:"Implementada en el cliente Schlumberger",level:100,href:"#torre"},{name:"Smart Patrol",type:"Seguimiento y control GPS",scope:"Control de flota, velocidad y rutas en tiempo real",level:100,href:"#smart-patrol"},{name:"Líder Ticket",type:"Gestión de tickets",scope:"Seguimiento de solicitudes de clientes por área",level:100,href:"#lider-ticket"},{name:"Wialon Hosting",type:"Rastreo satelital",scope:"Rastreo satelital de vehículos",level:80,href:"#rastreo"},{name:"Power Manager",type:"Receptora de monitoreo",scope:"Recepta eventos de paneles de alarmas y módulos IP",level:75,href:"#rastreo"},{name:"DSC Connect Installer",type:"Administrador",scope:"Recepta eventos de paneles M2M y administra la App DSC",level:100,href:"#rastreo"},{name:"IOT CUBE",type:"Administradora SIM",scope:"Gestión de control de SIM para GPS",level:100,href:"#rastreo"}],MN=[{name:"Geocrime",tag:"Qué delitos ocurren y dónde",text:"Mapa de calor por tipo de delito, provincia y horario, con los actores delictivos de cada zona.",image:mN,video:vN},{name:"SafeRoute",tag:"La ruta más segura antes de salir",text:"Mide el riesgo de cada tramo, sugiere el mejor horario y alerta desvíos o paradas no autorizadas.",image:gN,video:xN},{name:"Command Center",tag:"Vigilancia del Fenómeno del Niño",text:"Sigue lluvias, ríos e inundaciones, y convierte los avisos oficiales en protocolos de reacción.",image:_N,video:SN}],qM=["Anticipa las amenazas","Decide con datos en tiempo real","Optimiza guardias y equipos","Protege la operación"],EN=["Análisis de transitabilidad","Análisis del rubro del negocio","Tablero de incidencias","Recomendaciones de seguridad","Boletín informativo semanal"],bN=[["Bitácora","Ingreso y salida de visitas, contratistas y transporte"],["Rondas","Registro y control del recorrido de los agentes"],["Incidencias","Novedades del servicio reportadas al momento"],["Asistencia","Ingreso y salida del personal de la empresa"],["Hombre operativo","El agente confirma por audio que está activo"],["Supervisión","Seguimiento y reporte en tiempo real"],["Accesos","Control de personas, vehículos y empleados"],["Consignas","Cuaderno digital con las órdenes del puesto"],["Botón de pánico","Aviso inmediato ante una emergencia"]],TN=["Vehicular","Visitantes","Asistencia de agentes","Asistencia administrativa","Rondas de agentes","Rondas de supervisión","Botón de pánico","Agendamiento de visitas"],AN=[["Identifica","El zonal registra en sitio los riesgos físicos, electrónicos y operativos."],["Valora","El líder de zona estima en dólares la pérdida que causaría cada riesgo."],["Reduce","Liderman y el cliente acuerdan tareas para eliminarlo o bajarlo."],["Da seguimiento","El historial muestra cuánto bajó el riesgo con cada acción."]],RN=[["Protege a su gente","Las amenazas graves se ven antes del incidente."],["Evita pérdidas","Sabe cuánto le costaría cada riesgo si ocurre."],["Invierte mejor","Corrige primero lo que más dinero expone."]],CN=[["Registro ágil","Escaneo inmediato de QR, barras y documentos."],["Trazabilidad real","Sincronización instantánea con la central de monitoreo."],["Evidencia digital","Respaldo fotográfico de visitantes, placas y guías."],["Reportes auditables","Informes por fecha, turno o instalación."]],wN=[{name:"Wialon Hosting",type:"Rastreo satelital",level:80,image:JD,text:"Plataforma para el rastreo satelital de los vehículos que trasladan mercadería de nuestros clientes y de la flota vehicular.",modules:["GPS personal","GPS vehicular","Candados satelitales","Aplicativos Wiatag"],advantages:!0},{name:"Power Manager",type:"Receptora de monitoreo y administradora de app móvil",level:75,image:$D,text:"Recepta eventos de paneles de alarmas y módulos IP.",modules:["GPRS universales","DSC","EBS","Módulos IP","Módulos M2M"]},{name:"DSC Connect Installer",type:"Administrador",level:100,image:tN,text:"Recepta eventos de paneles M2M y es administrador de la App DSC.",modules:["Módulos M2M DSC","Módulos M2M universales"]},{name:"IOT CUBE",type:"Administradora SIM",level:100,image:eN,text:"Plataforma de gestión de control de SIM para GPS.",modules:["Tableros","Administración de SimCard"]}],jo={image:nN,benefits:[["Movilidad","Se desmonta, traslada y reubica según evoluciona el riesgo."],["Vigilancia 24/7","Cámara autónoma con panel solar propio."],["Energía autónoma","Paneles solares y batería, sin depender de la red eléctrica."],["Comunicación satelital","Starlink permite el monitoreo remoto del sitio."],["Resistencia","Estructura metálica y cableado protegido para lluvia, barro y vibración."],["Montaje rápido","Armado modular que evita obra civil pesada."]],flow:["Paneles solares","Controlador","Batería","Inversor","Starlink"],specs:["3,2 m de altura","Imagen 3K de 5 MP","Giro de 360°","Detecta personas y vehículos"]},qc={image:iN,video:aN,features:[["GPS en tiempo real","Ubicación de cada vehículo mientras está en movimiento."],["Alertas de velocidad","Muestra la velocidad actual y avisa los excesos."],["Control de rutas","Distancia, tiempo y hora estimada de llegada."],["Cumplimiento de SLA","Mide si las rutas cumplen el servicio acordado."]],fleet:["Unidades de la flota","Vehículos en ruta","Alertas","Incidencias"]},Wc={image:sN,features:[["Estado de cada ticket","Pendientes, en espera, urgentes y cerrados en un solo panel."],["Carga por área","Cuántos tickets atiende cada área, como Técnica y CAT."],["Volumen diario","Cuántos tickets ingresan cada día."],["Control de SLA","Mide los tickets atendidos dentro de 48 horas."]],queries:["Llamada informativa","Sin conexión remota","Problemas para armar el sistema"],tools:["Búsqueda por ID, cliente o asunto","Filtro por mes y año","Exportar datos"]},Zc={image:rN,steps:[["Alerta","Una farmacia activa la alarma o el botón de pánico."],["Despacho","El centro de reacción recibe el evento y envía al motorizado."],["Llegada","El motorizado acude de inmediato al local y verifica lo ocurrido."],["Reporte","Registra el resultado con fotos en la App Liderman."]],events:["Botón de pánico","Robo o intrusión","Hurto de mercadería","Persona sospechosa","Agresión o amenaza","Emergencia médica","Falla técnica"],results:["Evento real","Falsa alarma","Error de operación","Falla técnica"]},Jh={image:oN,steps:[["Genera","Un agente con inteligencia artificial elabora el reporte de incidencias de cada cliente."],["Entrega","El reporte queda disponible en HTML interactivo y en PDF."],["Reporta","Lo envía a cada uno de nuestros clientes."]],categories:["Security","Safety","Medio ambiente","Salud ocupacional"]},DN=[{name:"Plantilla de traslado",type:"Movimientos del personal operativo",level:100,start:"1 de enero de 2027",image:lN,phone:cN,text:"Plataforma web y móvil (APK) que permite controlar los movimientos del personal operativo en cada unidad.",modules:["Web","Celular (APK)"]},{name:"Liderman Alarmas",type:"Seguridad electrónica",level:50,start:"En proyecto",image:uN,phone:fN,text:"Control y gestión del servicio de instalación de alarmas, cámaras y proyectos de seguridad electrónica.",modules:["Alarmas","Cámaras","Seguridad electrónica"]},{name:"CORA",type:"Control Operativo de Reportes Automatizados",level:50,start:"En proceso, falta la central telefónica",image:hN,text:"Reportes automatizados mediante llamadas telefónicas que realiza un bot con soporte de inteligencia artificial.",modules:["Llamadas automáticas","Inteligencia artificial"]},{name:"Administración Custodia",type:"Control de custodias",level:50,start:"En proceso",image:dN,phone:pN,text:"Lleva el control de las custodias realizadas, con trazabilidad hacia finanzas y el cliente, para mejorar la atención y el servicio.",modules:["Trazabilidad","Finanzas","Clientes"]}],NN=""+new URL("telefono-hOMYBoCG.webp",import.meta.url).href,UN=""+new URL("equipo-AI8Qk2c5.webp",import.meta.url).href,LN=""+new URL("totalrisk-BcliRtqJ.webp",import.meta.url).href,WM=[["plataformas","Plataformas"],["ai-security","AI Security"],["app","APP"],["total-risk","Total Risk"],["accesos","Accesos"],["sira","SIRA"],["torre","CCTV Solar"],["smart-patrol","Smart Patrol"],["lider-ticket","Líder Ticket"],["rastreo","Rastreo"],["reaccion","Reacción"],["implementacion","En implementación"]];function Zv({items:e,meterLabel:t}){const[n,i]=Pn.useState(0),a=e[n];return N.jsxs("div",{children:[N.jsx("div",{className:"flex flex-wrap gap-2",role:"group","aria-label":"Plataforma",children:e.map((s,r)=>N.jsx("button",{type:"button","aria-pressed":r===n,onClick:()=>i(r),className:`px-5 py-2.5 rounded-full border font-medium transition-colors ${r===n?"bg-gradient-to-r from-[#667eea] to-[#764ba2] border-transparent":"bg-[#12131b]/80 border-white/15 hover:bg-white/15"}`,children:s.name},s.name))}),N.jsxs("div",{className:"mt-4 grid lg:grid-cols-[5fr_8fr] gap-5",children:[N.jsxs("div",{className:"glass p-6 flex flex-col gap-4",children:[N.jsxs("div",{children:[N.jsx("h3",{className:"text-2xl font-semibold",children:a.name}),N.jsx("p",{className:"text-brand-soft",children:a.type})]}),N.jsx("p",{className:"text-white/80",children:a.text}),N.jsx(Ga,{items:a.modules}),a.advantages&&N.jsx(Mu,{items:qM,className:"sm:grid-cols-2"}),N.jsxs("div",{className:"mt-auto grid gap-3",children:[a.start&&N.jsxs("p",{children:[N.jsx("span",{className:"text-white/70",children:"Inicio: "}),N.jsx("b",{className:"font-semibold",children:a.start})]}),N.jsx(YM,{value:a.level,label:t})]})]}),N.jsxs("div",{className:"flex items-center gap-4",children:[N.jsx("div",{className:"flex-1 min-w-0",children:N.jsx(ja,{image:a.image,alt:`Pantalla de ${a.name}`,className:`rounded-2xl border border-white/15 ${a.start?"aspect-[13/7]":"aspect-[7/4]"}`})}),a.phone&&N.jsx("div",{className:"w-[24%] shrink-0",children:N.jsx(ja,{image:a.phone,alt:`${a.name} en el celular`,className:"rounded-2xl border border-white/15"})})]},a.name)]})]})}const ON={plataformas:()=>N.jsx(oi,{id:"plataformas",eyebrow:"Tecnología implementada",title:"Doce plataformas activas, diez al 100 %",children:N.jsx("div",{className:"grid sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-3",children:yN.map(e=>N.jsxs("a",{href:e.href,className:"glass px-4 py-4 flex flex-col transition-colors hover:border-white/40",children:[N.jsx("h3",{className:"text-xl font-semibold leading-tight",children:e.name}),N.jsx("p",{className:"mt-1 text-sm text-brand-soft",children:e.type}),N.jsx("p",{className:"mt-2 mb-4 leading-snug text-white/80",children:e.scope}),N.jsx("div",{className:"mt-auto",children:N.jsx(YM,{value:e.level,label:"Funcionamiento"})})]},e.name))})}),"ai-security":()=>N.jsxs(oi,{id:"ai-security",eyebrow:"Plataforma",title:"Liderman AI Security",children:[N.jsx("div",{className:"grid md:grid-cols-3 gap-5",children:MN.map(e=>N.jsxs("article",{className:"glass overflow-hidden",children:[N.jsx(ja,{image:e.image,video:e.video,alt:`Demostración de ${e.name}`,className:"aspect-video lg:aspect-[2.1]"}),N.jsxs("div",{className:"p-5",children:[N.jsx("h3",{className:"text-xl font-semibold",children:e.name}),N.jsx("p",{className:"text-brand-soft",children:e.tag}),N.jsx("p",{className:"mt-2 text-white/80",children:e.text})]})]},e.name))}),N.jsxs("div",{className:"mt-5 grid md:grid-cols-2 gap-5",children:[N.jsxs("div",{className:"glass p-5",children:[N.jsx("h3",{className:"mb-3 font-semibold",children:"Ventajas para el cliente"}),N.jsx(Mu,{items:qM,className:"sm:grid-cols-2"})]}),N.jsxs("div",{className:"glass p-5",children:[N.jsx("h3",{className:"mb-3 font-semibold",children:"También incluye"}),N.jsx(Mu,{items:EN,className:"sm:grid-cols-2 xl:grid-cols-[auto_auto_auto] xl:text-[15px]"})]})]})]}),app:()=>N.jsx(oi,{id:"app",eyebrow:"Plataforma",title:"APP Liderman",intro:"Un celular por unidad. El cliente ve los registros y los informes en la plataforma web.",children:N.jsxs("div",{className:"grid lg:grid-cols-[3fr_9fr] gap-8 items-end",children:[N.jsx("img",{src:NN,alt:"Aplicación Liderman en un celular, pantalla de asistencia de personal",className:"hidden lg:block w-full max-h-[56vh] object-contain object-bottom"}),N.jsxs("div",{children:[N.jsx("div",{className:"grid sm:grid-cols-2 lg:grid-cols-3 gap-3",children:bN.map(([e,t])=>N.jsxs("div",{className:"glass px-5 py-4",children:[N.jsx("h3",{className:"text-lg font-semibold",children:e}),N.jsx("p",{className:"text-white/80",children:t})]},e))}),N.jsx("h3",{className:"mt-5 mb-2 font-semibold",children:"Módulos activos"}),N.jsx(Ga,{items:TN})]})]})}),"total-risk":()=>N.jsxs(oi,{id:"total-risk",eyebrow:"Plataforma",title:"Total Risk: control de riesgos",intro:"206 clientes activos en la plataforma, con información en tiempo real.",children:[N.jsx("ol",{className:"grid sm:grid-cols-2 lg:grid-cols-4 gap-4",children:AN.map(([e,t],n)=>N.jsxs("li",{className:"glass p-5",children:[N.jsxs("h3",{className:"flex items-center gap-3 text-xl font-semibold",children:[N.jsx("span",{className:"grid place-items-center size-9 rounded-full bg-brand",children:n+1}),e]}),N.jsx("p",{className:"mt-3 text-white/80",children:t})]},e))}),N.jsxs("div",{className:"mt-5 grid lg:grid-cols-2 gap-5",children:[N.jsxs("div",{className:"glass p-6 flex flex-col justify-center gap-4",children:[N.jsx("h3",{className:"text-xl font-semibold",children:"Qué gana el cliente"}),RN.map(([e,t])=>N.jsxs("div",{children:[N.jsx("h4",{className:"font-semibold text-brand-soft",children:e}),N.jsx("p",{className:"text-white/80",children:t})]},e))]}),N.jsx(ja,{image:LN,alt:"Tablero de Total Risk",className:"rounded-2xl border border-white/15"})]})]}),accesos:()=>N.jsx(oi,{id:"accesos",eyebrow:"Plataforma",title:"Control Access: gestión de control de accesos",intro:"4 clientes activos en la plataforma.",children:N.jsxs("div",{className:"grid lg:grid-cols-[7fr_5fr] gap-8 items-center",children:[N.jsx("div",{className:"grid sm:grid-cols-2 gap-4",children:CN.map(([e,t])=>N.jsxs("div",{className:"glass p-6",children:[N.jsx("h3",{className:"text-xl font-semibold",children:e}),N.jsx("p",{className:"mt-2 text-white/80",children:t})]},e))}),N.jsx("img",{src:UN,alt:"Equipo portátil de escaneo, vista frontal y posterior",className:"mx-auto max-h-[46vh]"})]})}),sira:()=>N.jsx(oi,{id:"sira",eyebrow:"Plataforma",title:"SIRA: reportes de incidencias con IA",intro:"System Incident Reporting Automated. En funcionamiento, con 100 % de operatividad.",children:N.jsxs("div",{className:"grid lg:grid-cols-[5fr_8fr] gap-5",children:[N.jsxs("div",{className:"grid gap-4",children:[Jh.steps.map(([e,t],n)=>N.jsxs("div",{className:"glass px-5 py-4",children:[N.jsxs("h3",{className:"flex items-center gap-3 text-xl font-semibold",children:[N.jsx("span",{className:"grid place-items-center size-8 rounded-full bg-gradient-to-r from-[#667eea] to-[#764ba2] text-base",children:n+1}),e]}),N.jsx("p",{className:"mt-2 text-white/80",children:t})]},e)),N.jsxs("div",{children:[N.jsx("h3",{className:"mb-2 font-semibold",children:"Clasifica las incidencias en"}),N.jsx(Ga,{items:Jh.categories})]})]}),N.jsx(ja,{image:Jh.image,alt:"Resumen ejecutivo de un reporte de SIRA",className:"rounded-2xl border border-white/15 self-center"})]})}),torre:()=>N.jsx(oi,{id:"torre",eyebrow:"Plataforma",title:"Torre de vigilancia móvil con energía solar",intro:"Implementada al 100 % en el cliente Schlumberger, para sitios remotos sin infraestructura fija.",children:N.jsxs("div",{className:"grid lg:grid-cols-[4fr_9fr] gap-6",children:[N.jsxs("figure",{className:"relative self-start",children:[N.jsx(ja,{image:jo.image,alt:"Torre de vigilancia móvil con paneles solares, cámara y Starlink",className:"rounded-2xl border border-white/15 h-72 lg:h-[56vh]"}),N.jsx("figcaption",{className:"absolute bottom-3 left-3 px-3 py-1 rounded-full bg-void/80 text-xs text-white/80 pointer-events-none",children:"Imagen referencial"})]}),N.jsxs("div",{children:[N.jsx("div",{className:"grid sm:grid-cols-2 lg:grid-cols-3 gap-3",children:jo.benefits.map(([e,t])=>N.jsxs("div",{className:"glass px-5 py-4",children:[N.jsx("h3",{className:"text-lg font-semibold",children:e}),N.jsx("p",{className:"mt-1 text-white/80",children:t})]},e))}),N.jsx("h3",{className:"mt-5 mb-2 font-semibold",children:"Cómo se alimenta la conexión"}),N.jsx("ol",{className:"flex flex-wrap items-center gap-2",children:jo.flow.map((e,t)=>N.jsxs("li",{className:"flex items-center gap-2",children:[N.jsx("span",{className:"px-4 py-1.5 rounded-full bg-gradient-to-r from-[#667eea] to-[#764ba2] text-sm font-medium",children:e}),t<jo.flow.length-1&&N.jsx("span",{"aria-hidden":"true",className:"text-white/60",children:"→"})]},e))}),N.jsx("h3",{className:"mt-5 mb-2 font-semibold",children:"Características"}),N.jsx(Ga,{items:jo.specs})]})]})}),"smart-patrol":()=>N.jsx(oi,{id:"smart-patrol",eyebrow:"Plataforma",title:"Smart Patrol: su flota bajo control",intro:"Seguimiento y control de vehículos por GPS. En funcionamiento, al 100 %.",children:N.jsxs("div",{className:"grid lg:grid-cols-[7fr_6fr] gap-5 items-center",children:[N.jsx(ja,{image:qc.image,video:qc.video,alt:"Video demostrativo de Smart Patrol",className:"rounded-2xl border border-white/15 aspect-video"}),N.jsxs("div",{children:[N.jsx("div",{className:"grid sm:grid-cols-2 gap-4",children:qc.features.map(([e,t])=>N.jsxs("div",{className:"glass px-5 py-4",children:[N.jsx("h3",{className:"text-lg font-semibold",children:e}),N.jsx("p",{className:"mt-1 text-white/80",children:t})]},e))}),N.jsx("h3",{className:"mt-5 mb-2 font-semibold",children:"Resumen de la flota"}),N.jsx(Ga,{items:qc.fleet})]})]})}),"lider-ticket":()=>N.jsx(oi,{id:"lider-ticket",eyebrow:"Plataforma",title:"Líder Ticket: solicitudes bajo seguimiento",intro:"Registra y mide la atención de cada solicitud de los clientes. En funcionamiento, al 100 %.",children:N.jsxs("div",{className:"grid lg:grid-cols-[5fr_8fr] gap-5 items-center",children:[N.jsx("div",{className:"grid gap-3",children:Wc.features.map(([e,t])=>N.jsxs("div",{className:"glass px-5 py-3.5",children:[N.jsx("h3",{className:"text-lg font-semibold",children:e}),N.jsx("p",{className:"text-white/80",children:t})]},e))}),N.jsxs("div",{children:[N.jsx(ja,{image:Wc.image,alt:"Panel de control de Líder Ticket",className:"rounded-2xl border border-white/15"}),N.jsx("h3",{className:"mt-4 mb-1.5 font-semibold",children:"Tipos de consulta"}),N.jsx(Ga,{items:Wc.queries}),N.jsx("h3",{className:"mt-3 mb-1.5 font-semibold",children:"Herramientas"}),N.jsx(Ga,{items:Wc.tools})]})]})}),reaccion:()=>N.jsxs(oi,{id:"reaccion",eyebrow:"Servicio de reacción",title:"Centro de reacción para FEMSA",intro:"Personal motorizado para reacción inmediata ante las alarmas de cada farmacia.",children:[N.jsx("ol",{className:"grid sm:grid-cols-2 lg:grid-cols-4 gap-4",children:Zc.steps.map(([e,t],n)=>N.jsxs("li",{className:"glass p-5",children:[N.jsxs("h3",{className:"flex items-center gap-3 text-xl font-semibold",children:[N.jsx("span",{className:"grid place-items-center size-9 rounded-full bg-gradient-to-r from-[#667eea] to-[#764ba2]",children:n+1}),e]}),N.jsx("p",{className:"mt-3 text-white/80",children:t})]},e))}),N.jsxs("div",{className:"mt-4 grid lg:grid-cols-[3fr_5fr_4fr] gap-4",children:[N.jsx("div",{className:"rounded-2xl bg-white grid place-items-center px-8 py-10",children:N.jsx("img",{src:Zc.image,alt:"FEMSA",className:"w-full max-w-60"})}),N.jsxs("div",{className:"glass p-6",children:[N.jsx("h3",{className:"mb-3 text-xl font-semibold",children:"Eventos que atiende"}),N.jsx(Ga,{items:Zc.events})]}),N.jsxs("div",{className:"glass p-6",children:[N.jsx("h3",{className:"mb-3 text-xl font-semibold",children:"Resultado de cada atención"}),N.jsx(Mu,{items:Zc.results,className:"sm:grid-cols-2 lg:grid-cols-1"})]})]})]}),implementacion:()=>N.jsx(oi,{id:"implementacion",eyebrow:"Próximas plataformas",title:"Cuatro proyectos en proceso de implementación",children:N.jsx(Zv,{items:DN,meterLabel:"Operatividad"})}),rastreo:()=>N.jsx(oi,{id:"rastreo",eyebrow:"Plataformas",title:"Rastreo y monitoreo de alarmas",children:N.jsx(Zv,{items:wN,meterLabel:"Funcionamiento"})})},Va=["inicio",...WM.map(([e])=>e)],$h=()=>{const e=window.location.hash.slice(1);return Va.includes(e)?e:"inicio"};function PN(){const[e,t]=Pn.useState($h),n=Va.indexOf(e),i=ON[e];Pn.useEffect(()=>{const s=()=>t($h()),r=d=>{const u=Va[Va.indexOf($h())+d];u&&(window.location.hash=u)},o=d=>{const u={ArrowRight:1,PageDown:1,ArrowLeft:-1,PageUp:-1}[d.key];!u||document.querySelector("dialog[open]")||(d.preventDefault(),r(u))};let l=null;const c=d=>{const u=d.touches[0];l=d.touches.length===1&&d.target.tagName!=="CANVAS"&&!document.querySelector("dialog[open]")?[u.clientX,u.clientY]:null},h=d=>{if(!l)return;const u=d.changedTouches[0].clientX-l[0],p=d.changedTouches[0].clientY-l[1];l=null,Math.abs(u)>70&&Math.abs(u)>2*Math.abs(p)&&r(u<0?1:-1)};return window.addEventListener("hashchange",s),window.addEventListener("keydown",o),window.addEventListener("touchstart",c,{passive:!0}),window.addEventListener("touchend",h,{passive:!0}),()=>{window.removeEventListener("hashchange",s),window.removeEventListener("keydown",o),window.removeEventListener("touchstart",c),window.removeEventListener("touchend",h)}},[]);const a="pointer-events-auto grid place-items-center size-11 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 transition-colors";return N.jsxs("div",{className:"relative w-full h-screen supports-[height:100dvh]:h-dvh overflow-hidden bg-void",children:[N.jsx(O1,{links:WM,active:e}),N.jsx(QD,{active:!i,children:i&&N.jsx(i,{},e)}),N.jsxs("div",{className:"fixed bottom-[max(1rem,env(safe-area-inset-bottom))] inset-x-0 z-40 pointer-events-none flex items-center justify-center gap-4 text-sm",children:[n>0&&N.jsx("a",{href:`#${Va[n-1]}`,"aria-label":"Pantalla anterior",className:a,children:"←"}),N.jsxs("span",{className:"px-3 py-1 rounded-full bg-void/80 text-white/75 tabular-nums",children:[n+1," / ",Va.length]}),n<Va.length-1&&N.jsx("a",{href:`#${Va[n+1]}`,"aria-label":"Pantalla siguiente",className:a,children:"→"})]})]})}U1.createRoot(document.getElementById("root")).render(N.jsx(Pn.StrictMode,{children:N.jsx(PN,{})}));
