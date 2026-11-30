var th=Object.defineProperty;var oh=(u,r,d)=>r in u?th(u,r,{enumerable:!0,configurable:!0,writable:!0,value:d}):u[r]=d;var Ce=(u,r,d)=>oh(u,typeof r!="symbol"?r+"":r,d);(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const f of document.querySelectorAll('link[rel="modulepreload"]'))c(f);new MutationObserver(f=>{for(const v of f)if(v.type==="childList")for(const O of v.addedNodes)O.tagName==="LINK"&&O.rel==="modulepreload"&&c(O)}).observe(document,{childList:!0,subtree:!0});function d(f){const v={};return f.integrity&&(v.integrity=f.integrity),f.referrerPolicy&&(v.referrerPolicy=f.referrerPolicy),f.crossOrigin==="use-credentials"?v.credentials="include":f.crossOrigin==="anonymous"?v.credentials="omit":v.credentials="same-origin",v}function c(f){if(f.ep)return;f.ep=!0;const v=d(f);fetch(f.href,v)}})();function ih(u){return u&&u.__esModule&&Object.prototype.hasOwnProperty.call(u,"default")?u.default:u}var Gs={exports:{}},I={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Nm;function rh(){if(Nm)return I;Nm=1;var u=Symbol.for("react.transitional.element"),r=Symbol.for("react.portal"),d=Symbol.for("react.fragment"),c=Symbol.for("react.strict_mode"),f=Symbol.for("react.profiler"),v=Symbol.for("react.consumer"),O=Symbol.for("react.context"),E=Symbol.for("react.forward_ref"),M=Symbol.for("react.suspense"),T=Symbol.for("react.memo"),C=Symbol.for("react.lazy"),z=Symbol.for("react.activity"),N=Symbol.for("react.view_transition"),P=Symbol.iterator;function Z(g){return g===null||typeof g!="object"?null:(g=P&&g[P]||g["@@iterator"],typeof g=="function"?g:null)}var pe={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},fe=Object.assign,De={};function Qe(g,_,Q){this.props=g,this.context=_,this.refs=De,this.updater=Q||pe}Qe.prototype.isReactComponent={},Qe.prototype.setState=function(g,_){if(typeof g!="object"&&typeof g!="function"&&g!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,g,_,"setState")},Qe.prototype.forceUpdate=function(g){this.updater.enqueueForceUpdate(this,g,"forceUpdate")};function Ne(){}Ne.prototype=Qe.prototype;function la(g,_,Q){this.props=g,this.context=_,this.refs=De,this.updater=Q||pe}var fa=la.prototype=new Ne;fa.constructor=la,fe(fa,Qe.prototype),fa.isPureReactComponent=!0;var Re=Array.isArray;function K(){}var oe={H:null,A:null,T:null,S:null},ta=Object.prototype.hasOwnProperty;function oa(g,_,Q){var H=Q.ref;return{$$typeof:u,type:g,key:_,ref:H!==void 0?H:null,props:Q}}function ia(g,_){return oa(g.type,_,g.props)}function ra(g){return typeof g=="object"&&g!==null&&g.$$typeof===u}function ka(g){var _={"=":"=0",":":"=2"};return"$"+g.replace(/[=:]/g,function(Q){return _[Q]})}var Ka=/\/+/g;function Ue(g,_){return typeof g=="object"&&g!==null&&g.key!=null?ka(""+g.key):_.toString(36)}function L(g){switch(g.status){case"fulfilled":return g.value;case"rejected":throw g.reason;default:switch(typeof g.status=="string"?g.then(K,K):(g.status="pending",g.then(function(_){g.status==="pending"&&(g.status="fulfilled",g.value=_)},function(_){g.status==="pending"&&(g.status="rejected",g.reason=_)})),g.status){case"fulfilled":return g.value;case"rejected":throw g.reason}}throw g}function X(g,_,Q,H,$){var W=typeof g;(W==="undefined"||W==="boolean")&&(g=null);var le=!1;if(g===null)le=!0;else switch(W){case"bigint":case"string":case"number":le=!0;break;case"object":switch(g.$$typeof){case u:case r:le=!0;break;case C:return le=g._init,X(le(g._payload),_,Q,H,$)}}if(le)return $=$(g),le=H===""?"."+Ue(g,0):H,Re($)?(Q="",le!=null&&(Q=le.replace(Ka,"$&/")+"/"),X($,_,Q,"",function(un){return un})):$!=null&&(ra($)&&($=ia($,Q+($.key==null||g&&g.key===$.key?"":(""+$.key).replace(Ka,"$&/")+"/")+le)),_.push($)),1;le=0;var G=H===""?".":H+":";if(Re(g))for(var J=0;J<g.length;J++)H=g[J],W=G+Ue(H,J),le+=X(H,_,Q,W,$);else if(J=Z(g),typeof J=="function")for(g=J.call(g),J=0;!(H=g.next()).done;)H=H.value,W=G+Ue(H,J++),le+=X(H,_,Q,W,$);else if(W==="object"){if(typeof g.then=="function")return X(L(g),_,Q,H,$);throw _=String(g),Error("Objects are not valid as a React child (found: "+(_==="[object Object]"?"object with keys {"+Object.keys(g).join(", ")+"}":_)+"). If you meant to render a collection of children, use an array instead.")}return le}function U(g,_,Q){if(g==null)return g;var H=[],$=0;return X(g,H,"","",function(W){return _.call(Q,W,$++)}),H}function V(g){if(g._status===-1){var _=g._result,Q=_();Q.then(function(H){(g._status===0||g._status===-1)&&(g._status=1,g._result=H,Q.status===void 0&&(Q.status="fulfilled",Q.value=H))},function(H){(g._status===0||g._status===-1)&&(g._status=2,g._result=H,Q.status===void 0&&(Q.status="rejected",Q.reason=H))}),g._status===-1&&(g._status=0,g._result=Q)}if(g._status===1)return g._result.default;throw g._result}var F=typeof reportError=="function"?reportError:function(g){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var _=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof g=="object"&&g!==null&&typeof g.message=="string"?String(g.message):String(g),error:g});if(!window.dispatchEvent(_))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",g);return}console.error(g)};function Xe(g){var _=oe.T,Q={};Q.types=_!==null?_.types:null,oe.T=Q;try{var H=g(),$=oe.S;$!==null&&$(Q,H),typeof H=="object"&&H!==null&&typeof H.then=="function"&&H.then(K,F)}catch(W){F(W)}finally{_!==null&&Q.types!==null&&(_.types=Q.types),oe.T=_}}function ke(g){var _=oe.T;if(_!==null){var Q=_.types;Q===null?_.types=[g]:Q.indexOf(g)===-1&&Q.push(g)}else Xe(ke.bind(null,g))}var ne={map:U,forEach:function(g,_,Q){U(g,function(){_.apply(this,arguments)},Q)},count:function(g){var _=0;return U(g,function(){_++}),_},toArray:function(g){return U(g,function(_){return _})||[]},only:function(g){if(!ra(g))throw Error("React.Children.only expected to receive a single React element child.");return g}};return I.Activity=z,I.Children=ne,I.Component=Qe,I.Fragment=d,I.Profiler=f,I.PureComponent=la,I.StrictMode=c,I.Suspense=M,I.ViewTransition=N,I.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=oe,I.__COMPILER_RUNTIME={__proto__:null,c:function(g){return oe.H.useMemoCache(g)}},I.addTransitionType=ke,I.cache=function(g){return function(){return g.apply(null,arguments)}},I.cacheSignal=function(){return null},I.cloneElement=function(g,_,Q){if(g==null)throw Error("The argument must be a React element, but you passed "+g+".");var H=fe({},g.props),$=g.key;if(_!=null)for(W in _.key!==void 0&&($=""+_.key),_)!ta.call(_,W)||W==="key"||W==="__self"||W==="__source"||W==="ref"&&_.ref===void 0||(H[W]=_[W]);var W=arguments.length-2;if(W===1)H.children=Q;else if(1<W){for(var le=Array(W),G=0;G<W;G++)le[G]=arguments[G+2];H.children=le}return oa(g.type,$,H)},I.createContext=function(g){return g={$$typeof:O,_currentValue:g,_currentValue2:g,_threadCount:0,Provider:null,Consumer:null},g.Provider=g,g.Consumer={$$typeof:v,_context:g},g},I.createElement=function(g,_,Q){var H,$={},W=null;if(_!=null)for(H in _.key!==void 0&&(W=""+_.key),_)ta.call(_,H)&&H!=="key"&&H!=="__self"&&H!=="__source"&&($[H]=_[H]);var le=arguments.length-2;if(le===1)$.children=Q;else if(1<le){for(var G=Array(le),J=0;J<le;J++)G[J]=arguments[J+2];$.children=G}if(g&&g.defaultProps)for(H in le=g.defaultProps,le)$[H]===void 0&&($[H]=le[H]);return oa(g,W,$)},I.createRef=function(){return{current:null}},I.forwardRef=function(g){return{$$typeof:E,render:g}},I.isValidElement=ra,I.lazy=function(g){return{$$typeof:C,_payload:{_status:-1,_result:g},_init:V}},I.memo=function(g,_){return{$$typeof:T,type:g,compare:_===void 0?null:_}},I.startTransition=Xe,I.unstable_useCacheRefresh=function(){return oe.H.useCacheRefresh()},I.use=function(g){return oe.H.use(g)},I.useActionState=function(g,_,Q){return oe.H.useActionState(g,_,Q)},I.useCallback=function(g,_){return oe.H.useCallback(g,_)},I.useContext=function(g){return oe.H.useContext(g)},I.useDebugValue=function(){},I.useDeferredValue=function(g,_){return oe.H.useDeferredValue(g,_)},I.useEffect=function(g,_){return oe.H.useEffect(g,_)},I.useEffectEvent=function(g){return oe.H.useEffectEvent(g)},I.useId=function(){return oe.H.useId()},I.useImperativeHandle=function(g,_,Q){return oe.H.useImperativeHandle(g,_,Q)},I.useInsertionEffect=function(g,_){return oe.H.useInsertionEffect(g,_)},I.useLayoutEffect=function(g,_){return oe.H.useLayoutEffect(g,_)},I.useMemo=function(g,_){return oe.H.useMemo(g,_)},I.useOptimistic=function(g,_){return oe.H.useOptimistic(g,_)},I.useReducer=function(g,_,Q){return oe.H.useReducer(g,_,Q)},I.useRef=function(g){return oe.H.useRef(g)},I.useState=function(g){return oe.H.useState(g)},I.useSyncExternalStore=function(g,_,Q){return oe.H.useSyncExternalStore(g,_,Q)},I.useTransition=function(){return oe.H.useTransition()},I.version="19.3.1",I}var xm;function Js(){return xm||(xm=1,Gs.exports=rh()),Gs.exports}var Sa=Js();const b=ih(Sa);var Qs={exports:{}},vo={},Ys={exports:{}},Ps={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mm;function ch(){return Mm||(Mm=1,(function(u){function r(L,X){var U=L.length;L.push(X);e:for(;0<U;){var V=U-1>>>1,F=L[V];if(0<f(F,X))L[V]=X,L[U]=F,U=V;else break e}}function d(L){return L.length===0?null:L[0]}function c(L){if(L.length===0)return null;var X=L[0],U=L.pop();if(U!==X){L[0]=U;e:for(var V=0,F=L.length,Xe=F>>>1;V<Xe;){var ke=2*(V+1)-1,ne=L[ke],g=ke+1,_=L[g];if(0>f(ne,U))g<F&&0>f(_,ne)?(L[V]=_,L[g]=U,V=g):(L[V]=ne,L[ke]=U,V=ke);else if(g<F&&0>f(_,U))L[V]=_,L[g]=U,V=g;else break e}}return X}function f(L,X){var U=L.sortIndex-X.sortIndex;return U!==0?U:L.id-X.id}if(u.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var v=performance;u.unstable_now=function(){return v.now()}}else{var O=Date,E=O.now();u.unstable_now=function(){return O.now()-E}}var M=[],T=[],C=1,z=null,N=3,P=!1,Z=!1,pe=!1,fe=!1,De=typeof setTimeout=="function"?setTimeout:null,Qe=typeof clearTimeout=="function"?clearTimeout:null,Ne=typeof setImmediate<"u"?setImmediate:null;function la(L){for(var X=d(T);X!==null;){if(X.callback===null)c(T);else if(X.startTime<=L)c(T),X.sortIndex=X.expirationTime,r(M,X);else break;X=d(T)}}function fa(L){if(pe=!1,la(L),!Z)if(d(M)!==null)Z=!0,Re||(Re=!0,ra());else{var X=d(T);X!==null&&Ue(fa,X.startTime-L)}}var Re=!1,K=-1,oe=5,ta=-1;function oa(){return fe?!0:!(u.unstable_now()-ta<oe)}function ia(){if(fe=!1,Re){var L=u.unstable_now();ta=L;var X=!0;try{e:{Z=!1,pe&&(pe=!1,Qe(K),K=-1),P=!0;var U=N;try{a:{for(la(L),z=d(M);z!==null&&!(z.expirationTime>L&&oa());){var V=z.callback;if(typeof V=="function"){z.callback=null,N=z.priorityLevel;var F=V(z.expirationTime<=L);if(L=u.unstable_now(),typeof F=="function"){z.callback=F,la(L),X=!0;break a}z===d(M)&&c(M),la(L)}else c(M);z=d(M)}if(z!==null)X=!0;else{var Xe=d(T);Xe!==null&&Ue(fa,Xe.startTime-L),X=!1}}break e}finally{z=null,N=U,P=!1}X=void 0}}finally{X?ra():Re=!1}}}var ra;if(typeof Ne=="function")ra=function(){Ne(ia)};else if(typeof MessageChannel<"u"){var ka=new MessageChannel,Ka=ka.port2;ka.port1.onmessage=ia,ra=function(){Ka.postMessage(null)}}else ra=function(){De(ia,0)};function Ue(L,X){K=De(function(){L(u.unstable_now())},X)}u.unstable_IdlePriority=5,u.unstable_ImmediatePriority=1,u.unstable_LowPriority=4,u.unstable_NormalPriority=3,u.unstable_Profiling=null,u.unstable_UserBlockingPriority=2,u.unstable_cancelCallback=function(L){L.callback=null},u.unstable_forceFrameRate=function(L){0>L||125<L?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):oe=0<L?Math.floor(1e3/L):5},u.unstable_getCurrentPriorityLevel=function(){return N},u.unstable_next=function(L){switch(N){case 1:case 2:case 3:var X=3;break;default:X=N}var U=N;N=X;try{return L()}finally{N=U}},u.unstable_requestPaint=function(){fe=!0},u.unstable_runWithPriority=function(L,X){switch(L){case 1:case 2:case 3:case 4:case 5:break;default:L=3}var U=N;N=L;try{return X()}finally{N=U}},u.unstable_scheduleCallback=function(L,X,U){var V=u.unstable_now();switch(typeof U=="object"&&U!==null?(U=U.delay,U=typeof U=="number"&&0<U?V+U:V):U=V,L){case 1:var F=-1;break;case 2:F=250;break;case 5:F=1073741823;break;case 4:F=1e4;break;default:F=5e3}return F=U+F,L={id:C++,callback:X,priorityLevel:L,startTime:U,expirationTime:F,sortIndex:-1},U>V?(L.sortIndex=U,r(T,L),d(M)===null&&L===d(T)&&(pe?(Qe(K),K=-1):pe=!0,Ue(fa,U-V))):(L.sortIndex=F,r(M,L),Z||P||(Z=!0,Re||(Re=!0,ra()))),L},u.unstable_shouldYield=oa,u.unstable_wrapCallback=function(L){var X=N;return function(){var U=N;N=X;try{return L.apply(this,arguments)}finally{N=U}}}})(Ps)),Ps}var _m;function sh(){return _m||(_m=1,Ys.exports=ch()),Ys.exports}var Vs={exports:{}},aa={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Dm;function uh(){if(Dm)return aa;Dm=1;var u=Js();function r(C){var z="https://react.dev/errors/"+C;if(1<arguments.length){z+="?args[]="+encodeURIComponent(arguments[1]);for(var N=2;N<arguments.length;N++)z+="&args[]="+encodeURIComponent(arguments[N])}return"Minified React error #"+C+"; visit "+z+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function d(){}var c={d:{f:d,r:function(){throw Error(r(522))},D:d,C:d,L:d,m:d,X:d,S:d,M:d},p:0,findDOMNode:null},f=Symbol.for("react.portal"),v=Symbol.for("react.recoverable"),O=Symbol.for("react.optimistic_key");function E(C,z,N){var P=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:f,key:P==null?null:P===O?O:""+P,children:C,containerInfo:z,implementation:N}}var M=u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function T(C,z){if(C==="font")return"";if(typeof z=="string")return z==="use-credentials"?z:""}return aa.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=c,aa.browser=function(C){return{$$typeof:v,_reason:C}},aa.createPortal=function(C,z){var N=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!z||z.nodeType!==1&&z.nodeType!==9&&z.nodeType!==11)throw Error(r(299));return E(C,z,null,N)},aa.flushSync=function(C){var z=M.T,N=c.p;try{if(M.T=null,c.p=2,C)return C()}finally{M.T=z,c.p=N,c.d.f()}},aa.preconnect=function(C,z){typeof C=="string"&&(z?(z=z.crossOrigin,z=typeof z=="string"?z==="use-credentials"?z:"":void 0):z=null,c.d.C(C,z))},aa.prefetchDNS=function(C){typeof C=="string"&&c.d.D(C)},aa.preinit=function(C,z){if(typeof C=="string"&&z&&typeof z.as=="string"){var N=z.as,P=T(N,z.crossOrigin),Z=typeof z.integrity=="string"?z.integrity:void 0,pe=typeof z.fetchPriority=="string"?z.fetchPriority:void 0;N==="style"?c.d.S(C,typeof z.precedence=="string"?z.precedence:void 0,{crossOrigin:P,integrity:Z,fetchPriority:pe}):N==="script"&&c.d.X(C,{crossOrigin:P,integrity:Z,fetchPriority:pe,nonce:typeof z.nonce=="string"?z.nonce:void 0})}},aa.preinitModule=function(C,z){if(typeof C=="string")if(typeof z=="object"&&z!==null){if(z.as==null||z.as==="script"){var N=T(z.as,z.crossOrigin);c.d.M(C,{crossOrigin:N,integrity:typeof z.integrity=="string"?z.integrity:void 0,nonce:typeof z.nonce=="string"?z.nonce:void 0,fetchPriority:typeof z.fetchPriority=="string"?z.fetchPriority:void 0})}}else z==null&&c.d.M(C)},aa.preload=function(C,z){if(typeof C=="string"&&typeof z=="object"&&z!==null&&typeof z.as=="string"){var N=z.as,P=T(N,z.crossOrigin);c.d.L(C,N,{crossOrigin:P,integrity:typeof z.integrity=="string"?z.integrity:void 0,nonce:typeof z.nonce=="string"?z.nonce:void 0,type:typeof z.type=="string"?z.type:void 0,fetchPriority:typeof z.fetchPriority=="string"?z.fetchPriority:void 0,referrerPolicy:typeof z.referrerPolicy=="string"?z.referrerPolicy:void 0,imageSrcSet:typeof z.imageSrcSet=="string"?z.imageSrcSet:void 0,imageSizes:typeof z.imageSizes=="string"?z.imageSizes:void 0,media:typeof z.media=="string"?z.media:void 0})}},aa.preloadModule=function(C,z){if(typeof C=="string")if(z){var N=T(z.as,z.crossOrigin);c.d.m(C,{as:typeof z.as=="string"&&z.as!=="script"?z.as:void 0,crossOrigin:N,integrity:typeof z.integrity=="string"?z.integrity:void 0,nonce:typeof z.nonce=="string"?z.nonce:void 0,fetchPriority:typeof z.fetchPriority=="string"?z.fetchPriority:void 0})}else c.d.m(C)},aa.requestFormReset=function(C){c.d.r(C)},aa.unstable_batchedUpdates=function(C,z){return C(z)},aa.useFormState=function(C,z,N){return M.H.useFormState(C,z,N)},aa.useFormStatus=function(){return M.H.useHostTransitionStatus()},aa.version="19.3.1",aa}var Um;function dh(){if(Um)return Vs.exports;Um=1;function u(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u)}catch(r){console.error(r)}}return u(),Vs.exports=uh(),Vs.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Lm;function ph(){if(Lm)return vo;Lm=1;var u=sh(),r=Js(),d=dh();function c(e){var a="https://react.dev/errors/"+e;if(1<arguments.length){a+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)a+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function f(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function v(e){for(var a=e,n=a;n&&!n.alternate;)a=n,(a.flags&4098)!==0&&(e=a.return),n=a.return;for(;a.return;)a=a.return;return a.tag===3?e:null}function O(e){if(e.tag===13){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function E(e){if(e.tag===31){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function M(e){if(v(e)!==e)throw Error(c(188))}function T(e){var a=e.alternate;if(!a){if(a=v(e),a===null)throw Error(c(188));return a!==e?null:e}for(var n=e,l=a;;){var t=n.return;if(t===null)break;var o=t.alternate;if(o===null){if(l=t.return,l!==null){n=l;continue}break}if(t.child===o.child){for(o=t.child;o;){if(o===n)return M(t),e;if(o===l)return M(t),a;o=o.sibling}throw Error(c(188))}if(n.return!==l.return)n=t,l=o;else{for(var i=!1,s=t.child;s;){if(s===n){i=!0,n=t,l=o;break}if(s===l){i=!0,l=t,n=o;break}s=s.sibling}if(!i){for(s=o.child;s;){if(s===n){i=!0,n=o,l=t;break}if(s===l){i=!0,l=o,n=t;break}s=s.sibling}if(!i)throw Error(c(189))}}if(n.alternate!==l)throw Error(c(190))}if(n.tag!==3)throw Error(c(188));return n.stateNode.current===n?e:a}function C(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e;for(e=e.child;e!==null;){if(a=C(e),a!==null)return a;e=e.sibling}return null}function z(e,a,n,l,t,o){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,l,t,o)||(e.tag!==22||e.memoizedState===null)&&(a||e.tag!==5&&e.tag!==27)&&z(e.child,a,n,l,t,o))return!0;e=e.sibling}return!1}function N(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function P(e){var a=!1;for(e=e.return;e!==null&&(e.tag===4&&(a=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return a}function Z(e){var a=[null,null],n=N(e);return n===null||pe(a,e,n.child,{foundSelf:!1}),a}function pe(e,a,n,l){for(;n!==null;){if(n===a)l.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(l.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&pe(e,a,n.child,l))return!0;n=n.sibling}return!1}function fe(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(c(559))}}var De=null,Qe=null;function Ne(e,a,n){return e===n?!0:e===a?(De=e,!0):!1}function la(e,a,n){return e===n?(Qe=e,!1):e===a?(Qe!==null&&(De=e),!0):!1}function fa(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Re(e,a,n){for(var l=0,t=e;t;t=n(t))l++;t=0;for(var o=a;o;o=n(o))t++;for(;0<l-t;)e=n(e),l--;for(;0<t-l;)a=n(a),t--;for(;l--;){if(e===a||a!==null&&e===a.alternate)return e;e=n(e),a=n(a)}return null}var K=Object.assign,oe=Symbol.for("react.element"),ta=Symbol.for("react.transitional.element"),oa=Symbol.for("react.portal"),ia=Symbol.for("react.fragment"),ra=Symbol.for("react.strict_mode"),ka=Symbol.for("react.profiler"),Ka=Symbol.for("react.consumer"),Ue=Symbol.for("react.context"),L=Symbol.for("react.forward_ref"),X=Symbol.for("react.suspense"),U=Symbol.for("react.suspense_list"),V=Symbol.for("react.memo"),F=Symbol.for("react.lazy"),Xe=Symbol.for("react.activity"),ke=Symbol.for("react.legacy_hidden"),ne=Symbol.for("react.memo_cache_sentinel"),g=Symbol.for("react.view_transition"),_=Symbol.for("react.recoverable"),Q=Symbol.iterator;function H(e){return e===null||typeof e!="object"?null:(e=Q&&e[Q]||e["@@iterator"],typeof e=="function"?e:null)}var $=Symbol.for("react.client.reference");function W(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===$?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case ia:return"Fragment";case ka:return"Profiler";case ra:return"StrictMode";case X:return"Suspense";case U:return"SuspenseList";case Xe:return"Activity";case g:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case oa:return"Portal";case Ue:return e.displayName||"Context";case Ka:return(e._context.displayName||"Context")+".Consumer";case L:var a=e.render;return e=e.displayName,e||(e=a.displayName||a.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case V:return a=e.displayName||null,a!==null?a:W(e.type)||"Memo";case F:a=e._payload,e=e._init;try{return W(e(a))}catch{}}return null}var le=Array.isArray,G=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,J=d.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,un={pending:!1,data:null,method:null,action:null},or=[],Al=-1;function Ja(e){return{current:e}}function Ke(e){0>Al||(e.current=or[Al],or[Al]=null,Al--)}function ze(e,a){Al++,or[Al]=e.current,e.current=a}var Ia=Ja(null),St=Ja(null),An=Ja(null),So=Ja(null);function Eo(e,a){switch(ze(An,a),ze(St,e),ze(Ia,null),a.nodeType){case 9:case 11:e=(e=a.documentElement)&&(e=e.namespaceURI)?wf(e):0;break;default:if(e=a.tagName,a=a.namespaceURI)a=wf(a),e=Gf(a,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Ke(Ia),ze(Ia,e)}function Nl(){Ke(Ia),Ke(St),Ke(An)}function ir(e){var a=e.memoizedState;a!==null&&(bt._currentValue=a.memoizedState,ze(So,e)),a=Ia.current;var n=Gf(a,e.type);a!==n&&(ze(St,e),ze(Ia,n))}function jo(e){St.current===e&&(Ke(Ia),Ke(St)),So.current===e&&(Ke(So),bt._currentValue=un)}var rr,ou;function Nn(e){if(rr===void 0)try{throw Error()}catch(n){var a=n.stack.trim().match(/\n( *(at )?)/);rr=a&&a[1]||"",ou=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+rr+e+ou}var cr=!1;function sr(e,a){if(!e||cr)return"";cr=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(a){var x=function(){throw Error()};if(Object.defineProperty(x.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(x,[])}catch(D){var h=D}Reflect.construct(e,[],x)}else{try{x.call()}catch(D){h=D}x=!1;try{var q=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),x=!0,new e}finally{x&&(q!==void 0?Object.defineProperty(e.prototype,"props",q):delete e.prototype.props)}}}else{try{throw Error()}catch(D){h=D}(x=e())&&typeof x.catch=="function"&&x.catch(function(){})}}catch(D){if(D&&h&&typeof D.stack=="string")return[D.stack,h.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var t=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");t&&t.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var o=l.DetermineComponentFrameRoot(),i=o[0],s=o[1];if(i&&s){var p=i.split(`
`),S=s.split(`
`);for(t=l=0;l<p.length&&!p[l].includes("DetermineComponentFrameRoot");)l++;for(;t<S.length&&!S[t].includes("DetermineComponentFrameRoot");)t++;if(l===p.length||t===S.length)for(l=p.length-1,t=S.length-1;1<=l&&0<=t&&p[l]!==S[t];)t--;for(;1<=l&&0<=t;l--,t--)if(p[l]!==S[t]){if(l!==1||t!==1)do if(l--,t--,0>t||p[l]!==S[t]){var R=`
`+p[l].replace(" at new "," at ");return e.displayName&&R.includes("<anonymous>")&&(R=R.replace("<anonymous>",e.displayName)),R}while(1<=l&&0<=t);break}}}finally{cr=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?Nn(n):""}function cv(e,a){switch(e.tag){case 26:case 27:case 5:return Nn(e.type);case 16:return Nn("Lazy");case 13:return e.child!==a&&a!==null?Nn("Suspense Fallback"):Nn("Suspense");case 19:return Nn("SuspenseList");case 0:case 15:return sr(e.type,!1);case 11:return sr(e.type.render,!1);case 1:return sr(e.type,!0);case 31:return Nn("Activity");case 30:return Nn("ViewTransition");default:return""}}function iu(e){try{var a="",n=null;do a+=cv(e,n),n=e,e=e.return;while(e);return a}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var ur=Object.prototype.hasOwnProperty,dr=u.unstable_scheduleCallback,pr=u.unstable_cancelCallback,sv=u.unstable_shouldYield,uv=u.unstable_requestPaint,Ea=u.unstable_now,dv=u.unstable_getCurrentPriorityLevel,ru=u.unstable_ImmediatePriority,cu=u.unstable_UserBlockingPriority,Co=u.unstable_NormalPriority,pv=u.unstable_LowPriority,su=u.unstable_IdlePriority,fv=u.log,mv=u.unstable_setDisableYieldValue,Et=null,ja=null;function xn(e){if(typeof fv=="function"&&mv(e),ja&&typeof ja.setStrictMode=="function")try{ja.setStrictMode(Et,e)}catch{}}var Ca=Math.clz32?Math.clz32:bv,vv=Math.log,gv=Math.LN2;function bv(e){return e>>>=0,e===0?32:31-(vv(e)/gv|0)|0}var zo=256,qo=262144,To=4194304;function tl(e){var a=e&42;if(a!==0)return a;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ro(e,a,n){var l=e.pendingLanes;if(l===0)return 0;var t=0,o=e.suspendedLanes,i=e.pingedLanes;e=e.warmLanes;var s=l&134217727;return s!==0?(l=s&~o,l!==0?t=tl(l):(i&=s,i!==0?t=tl(i):n||(n=s&~e,n!==0&&(t=tl(n))))):(s=l&~o,s!==0?t=tl(s):i!==0?t=tl(i):n||(n=l&~e,n!==0&&(t=tl(n)))),t===0?0:a!==0&&a!==t&&(a&o)===0&&(o=t&-t,n=a&-a,o>=n||o===32&&(n&4194048)!==0)?a:t}function jt(e,a){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&a)===0}function uu(e,a){(a&8)!==0&&(a|=a&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=a;0<n;){var l=31-Ca(n),t=1<<l;a|=e[l],n&=~t}return a}function hv(e,a){switch(e){case 1:case 2:case 4:case 8:case 64:return a+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function du(){var e=To;return To<<=1,(To&62914560)===0&&(To=4194304),e}function fr(e){for(var a=[],n=0;31>n;n++)a.push(e);return a}function Ct(e,a){e.pendingLanes|=a,a!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function yv(e,a,n,l,t,o){var i=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,p=e.expirationTimes,S=e.hiddenUpdates;for(n=i&~n;0<n;){var R=31-Ca(n),x=1<<R;s[R]=0,p[R]=-1;var h=S[R];if(h!==null)for(S[R]=null,R=0;R<h.length;R++){var q=h[R];q!==null&&(q.lane&=-536870913)}n&=~x}l!==0&&pu(e,l,0),o!==0&&t===0&&e.tag!==0&&(e.suspendedLanes|=o&~(i&~a))}function pu(e,a,n){e.pendingLanes|=a,e.suspendedLanes&=~a;var l=31-Ca(a);e.entangledLanes|=a,e.entanglements[l]=e.entanglements[l]|1073741824|n&261930}function fu(e,a){var n=e.entangledLanes|=a;for(e=e.entanglements;n;){var l=31-Ca(n),t=1<<l;t&a|e[l]&a&&(e[l]|=a),n&=~t}}function mu(e,a){var n=a&-a;return n=(n&42)!==0?1:mr(n),(n&(e.suspendedLanes|a))!==0?0:n}function mr(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function vr(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function vu(){var e=J.p;return e!==0?e:(e=window.event,e===void 0?32:Cm(e.type))}function gu(e,a){var n=J.p;try{return J.p=e,a()}finally{J.p=n}}var dn=Math.random().toString(36).slice(2),Je="__reactFiber$"+dn,ma="__reactProps$"+dn,xl="__reactContainer$"+dn,bu="__reactEvents$"+dn,Sv="__reactListeners$"+dn,Ev="__reactHandles$"+dn,hu="__reactResources$"+dn,zt="__reactMarker$"+dn,Oo="__reactLoad$"+dn;function Ao(e){delete e[Je],delete e[ma],delete e[Sv],delete e[Ev]}function ol(e){var a;if(a=e[Je])return a;for(var n=e.parentNode;n;){if(a=n[xl]||n[Je]){if(n=a.alternate,a.child!==null||n!==null&&n.child!==null)for(e=lm(e);e!==null;){if(n=e[Je])return n;e=lm(e)}return a}e=n,n=e.parentNode}return null}function Ml(e){if(e=e[Je]||e[xl]){var a=e.tag;if(a===5||a===6||a===13||a===31||a===26||a===27||a===3)return e}return null}function qt(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e.stateNode;throw Error(c(33))}function _l(e){var a=e[hu];return a||(a=e[hu]={hoistableStyles:new Map,hoistableScripts:new Map}),a}function Ye(e){e[zt]=!0}function yu(e){e[Oo]=void 0}var Su=new Set,Eu={};function il(e,a){Dl(e,a),Dl(e+"Capture",a)}function Dl(e,a){for(Eu[e]=a,e=0;e<a.length;e++)Su.add(a[e])}var jv=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),ju={},Cu={};function Cv(e){return ur.call(Cu,e)?!0:ur.call(ju,e)?!1:jv.test(e)?Cu[e]=!0:(ju[e]=!0,!1)}var de=!1;function zu(){var e=de;return de=!1,e}function No(e,a,n){if(Cv(a))if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(a);return;case"boolean":var l=a.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(a);return}}e.setAttribute(a,n)}}function xo(e,a,n){if(n===null)e.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttribute(a,n)}}function pn(e,a,n,l){if(l===null)e.removeAttribute(n);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(a,n,l)}}function za(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function qu(e){var a=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(a==="checkbox"||a==="radio")}function zv(e,a,n){var l=Object.getOwnPropertyDescriptor(e.constructor.prototype,a);if(!e.hasOwnProperty(a)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var t=l.get,o=l.set;return Object.defineProperty(e,a,{configurable:!0,get:function(){return t.call(this)},set:function(i){n=""+i,o.call(this,i)}}),Object.defineProperty(e,a,{enumerable:l.enumerable}),{getValue:function(){return n},setValue:function(i){n=""+i},stopTracking:function(){e._valueTracker=null,delete e[a]}}}}function gr(e){if(!e._valueTracker){var a=qu(e)?"checked":"value";e._valueTracker=zv(e,a,""+e[a])}}function Tu(e){if(!e)return!1;var a=e._valueTracker;if(!a)return!0;var n=a.getValue(),l="";return e&&(l=qu(e)?e.checked?"true":"false":e.value),e=l,e!==n?(a.setValue(e),!0):!1}var qv=/[\n"\\]/g;function Ma(e){return e.replace(qv,function(a){return"\\"+a.charCodeAt(0).toString(16)+" "})}function br(e,a,n,l,t,o,i,s){e.name="",i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"?e.type=i:e.removeAttribute("type"),a!=null?i==="number"?(a===0&&e.value===""||e.value!=a)&&(e.value=""+za(a)):e.value!==""+za(a)&&(e.value=""+za(a)):i!=="submit"&&i!=="reset"||e.removeAttribute("value"),a!=null?i==="number"&&e.value==a?hr(e,za(e.value)):hr(e,za(a)):n!=null?hr(e,za(n)):l!=null&&e.removeAttribute("value"),t==null&&o!=null&&(e.defaultChecked=!!o),t!=null&&(e.checked=t&&typeof t!="function"&&typeof t!="symbol"),s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.name=""+za(s):e.removeAttribute("name")}function Ru(e,a,n,l,t,o,i,s){if(o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.type=o),a!=null||n!=null){if(!(o!=="submit"&&o!=="reset"||a!=null)){gr(e);return}n=n!=null?""+za(n):"",a=a!=null?""+za(a):n,s||a===e.value||(e.value=a),e.defaultValue=a}l=l??t,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=s?e.checked:!!l,e.defaultChecked=!!l,i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(e.name=i),gr(e)}function hr(e,a){e.defaultValue!==""+a&&(e.defaultValue=""+a)}function Ul(e,a,n,l){if(e=e.options,a){a={};for(var t=0;t<n.length;t++)a["$"+n[t]]=!0;for(n=0;n<e.length;n++)t=a.hasOwnProperty("$"+e[n].value),e[n].selected!==t&&(e[n].selected=t),t&&l&&(e[n].defaultSelected=!0)}else{for(n=""+za(n),a=null,t=0;t<e.length;t++){if(e[t].value===n){e[t].selected=!0,l&&(e[t].defaultSelected=!0);return}a!==null||e[t].disabled||(a=e[t])}a!==null&&(a.selected=!0)}}function Ou(e,a,n){if(a!=null&&(a=""+za(a),a!==e.value&&(e.value=a),n==null)){e.defaultValue!==a&&(e.defaultValue=a);return}e.defaultValue=n!=null?""+za(n):""}function Au(e,a,n,l){if(a==null){if(l!=null){if(n!=null)throw Error(c(92));if(le(l)){if(1<l.length)throw Error(c(93));l=l[0]}n=l}n==null&&(n=""),a=n}n=za(a),e.defaultValue=n,l=e.textContent,l===n&&l!==""&&l!==null&&(e.value=l),gr(e)}function Ll(e,a){if(a){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=a;return}}e.textContent=a}var Tv=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Nu(e,a,n){var l=a.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?l?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="":l?e.setProperty(a,n):typeof n!="number"||n===0||Tv.has(a)?a==="float"?e.cssFloat=n:e[a]=(""+n).trim():e[a]=n+"px"}function xu(e,a,n){if(a!=null&&typeof a!="object")throw Error(c(62));if(e=e.style,n!=null){for(var l in n)!n.hasOwnProperty(l)||a!=null&&a.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="",de=!0);for(var t in a)l=a[t],a.hasOwnProperty(t)&&n[t]!==l&&(Nu(e,t,l),de=!0)}else for(var o in a)a.hasOwnProperty(o)&&Nu(e,o,a[o])}function yr(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Rv=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Ov=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Mo(e){return Ov.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function $a(){}var Sr=null;function Er(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Hl=null,Bl=null;function Mu(e){var a=Ml(e);if(a&&(e=a.stateNode)){var n=e[ma]||null;e:switch(e=a.stateNode,a.type){case"input":if(br(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),a=n.name,n.type==="radio"&&a!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Ma(""+a)+'"][type="radio"]'),a=0;a<n.length;a++){var l=n[a];if(l!==e&&l.form===e.form){var t=l[ma]||null;if(!t)throw Error(c(90));br(l,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name)}}for(a=0;a<n.length;a++)l=n[a],l.form===e.form&&Tu(l)}break e;case"textarea":Ou(e,n.value,n.defaultValue);break e;case"select":a=n.value,a!=null&&Ul(e,!!n.multiple,a,!1)}}}var jr=!1;function _u(e,a,n){if(jr)return e(a,n);jr=!0;try{var l=e(a);return l}finally{if(jr=!1,(Hl!==null||Bl!==null)&&(Mi(),Hl&&(a=Hl,e=Bl,Bl=Hl=null,Mu(a),e)))for(a=0;a<e.length;a++)Mu(e[a])}}function Tt(e,a){var n=e.stateNode;if(n===null)return null;var l=n[ma]||null;if(l===null)return null;n=l[a];e:switch(a){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(c(231,a,typeof n));return n}var fn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Cr=!1;if(fn)try{var Rt={};Object.defineProperty(Rt,"passive",{get:function(){Cr=!0}}),window.addEventListener("test",Rt,Rt),window.removeEventListener("test",Rt,Rt)}catch{Cr=!1}var Mn=null,zr=null,_o=null;function Du(){if(_o)return _o;var e,a=zr,n=a.length,l,t="value"in Mn?Mn.value:Mn.textContent,o=t.length;for(e=0;e<n&&a[e]===t[e];e++);var i=n-e;for(l=1;l<=i&&a[n-l]===t[o-l];l++);return _o=t.slice(e,1<l?1-l:void 0)}function Do(e){var a=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&a===13&&(e=13)):e=a,e===10&&(e=13),32<=e||e===13?e:0}function Uo(){return!0}function Uu(){return!1}function ca(e){function a(n,l,t,o,i){this._reactName=n,this._targetInst=t,this.type=l,this.nativeEvent=o,this.target=i,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(n=e[s],this[s]=n?n(o):o[s]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?Uo:Uu,this.isPropagationStopped=Uu,this}return K(a.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Uo)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Uo)},persist:function(){},isPersistent:Uo}),a}var _n={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Lo=ca(_n),Ot=K({},_n,{view:0,detail:0}),Av=ca(Ot),qr,Tr,At,Ho=K({},Ot,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Or,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==At&&(At&&e.type==="mousemove"?(qr=e.screenX-At.screenX,Tr=e.screenY-At.screenY):Tr=qr=0,At=e),qr)},movementY:function(e){return"movementY"in e?e.movementY:Tr}}),Lu=ca(Ho),Nv=K({},Ho,{dataTransfer:0}),xv=ca(Nv),Mv=K({},Ot,{relatedTarget:0}),Rr=ca(Mv),_v=K({},_n,{animationName:0,elapsedTime:0,pseudoElement:0}),Dv=ca(_v),Uv=K({},_n,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Lv=ca(Uv),Hv=K({},_n,{data:0}),Hu=ca(Hv),Bv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},wv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Gv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Qv(e){var a=this.nativeEvent;return a.getModifierState?a.getModifierState(e):(e=Gv[e])?!!a[e]:!1}function Or(){return Qv}var Yv=K({},Ot,{key:function(e){if(e.key){var a=Bv[e.key]||e.key;if(a!=="Unidentified")return a}return e.type==="keypress"?(e=Do(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?wv[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Or,charCode:function(e){return e.type==="keypress"?Do(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Do(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Pv=ca(Yv),Vv=K({},Ho,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Bu=ca(Vv),Zv=K({},_n,{submitter:0}),Xv=ca(Zv),kv=K({},Ot,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Or}),Kv=ca(kv),Jv=K({},_n,{propertyName:0,elapsedTime:0,pseudoElement:0}),Iv=ca(Jv),$v=K({},Ho,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Fv=ca($v),Wv=K({},_n,{newState:0,oldState:0,source:0}),eg=ca(Wv),ag=[9,13,27,32],Ar=fn&&"CompositionEvent"in window,Nt=null;fn&&"documentMode"in document&&(Nt=document.documentMode);var ng=fn&&"TextEvent"in window&&!Nt,wu=fn&&(!Ar||Nt&&8<Nt&&11>=Nt),Gu=" ",Qu=!1;function Yu(e,a){switch(e){case"keyup":return ag.indexOf(a.keyCode)!==-1;case"keydown":return a.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Pu(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var wl=!1;function lg(e,a){switch(e){case"compositionend":return Pu(a);case"keypress":return a.which!==32?null:(Qu=!0,Gu);case"textInput":return e=a.data,e===Gu&&Qu?null:e;default:return null}}function tg(e,a){if(wl)return e==="compositionend"||!Ar&&Yu(e,a)?(e=Du(),_o=zr=Mn=null,wl=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(a.ctrlKey||a.altKey||a.metaKey)||a.ctrlKey&&a.altKey){if(a.char&&1<a.char.length)return a.char;if(a.which)return String.fromCharCode(a.which)}return null;case"compositionend":return wu&&a.locale!=="ko"?null:a.data;default:return null}}var og={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Vu(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a==="input"?!!og[e.type]:a==="textarea"}function Zu(e,a,n,l){Hl?Bl?Bl.push(l):Bl=[l]:Hl=l,a=Bi(a,"onChange"),0<a.length&&(n=new Lo("onChange","change",null,n,l),e.push({event:n,listeners:a}))}var xt=null,Mt=null;function ig(e){_f(e,0)}function Bo(e){var a=qt(e);if(Tu(a))return e}function Xu(e,a){if(e==="change")return a}var ku=!1;if(fn){var Nr;if(fn){var xr="oninput"in document;if(!xr){var Ku=document.createElement("div");Ku.setAttribute("oninput","return;"),xr=typeof Ku.oninput=="function"}Nr=xr}else Nr=!1;ku=Nr&&(!document.documentMode||9<document.documentMode)}function Ju(){xt&&(xt.detachEvent("onpropertychange",Iu),Mt=xt=null)}function Iu(e){if(e.propertyName==="value"&&Bo(Mt)){var a=[];Zu(a,Mt,e,Er(e)),_u(ig,a)}}function rg(e,a,n){e==="focusin"?(Ju(),xt=a,Mt=n,xt.attachEvent("onpropertychange",Iu)):e==="focusout"&&Ju()}function cg(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Bo(Mt)}function sg(e,a){if(e==="click")return Bo(a)}function ug(e,a){if(e==="input"||e==="change")return Bo(a)}function dg(e,a){return e===a&&(e!==0||1/e===1/a)||e!==e&&a!==a}var qa=typeof Object.is=="function"?Object.is:dg;function _t(e,a){if(qa(e,a))return!0;if(typeof e!="object"||e===null||typeof a!="object"||a===null)return!1;var n=Object.keys(e),l=Object.keys(a);if(n.length!==l.length)return!1;for(l=0;l<n.length;l++){var t=n[l];if(!ur.call(a,t)||!qa(e[t],a[t]))return!1}return!0}function Mr(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function $u(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Fu(e,a){var n=$u(e);e=0;for(var l;n;){if(n.nodeType===3){if(l=e+n.textContent.length,e<=a&&l>=a)return{node:n,offset:a-e};e=l}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=$u(n)}}function Wu(e,a){return e&&a?e===a?!0:e&&e.nodeType===3?!1:a&&a.nodeType===3?Wu(e,a.parentNode):"contains"in e?e.contains(a):e.compareDocumentPosition?!!(e.compareDocumentPosition(a)&16):!1:!1}function ed(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var a=Mr(e.document);a instanceof e.HTMLIFrameElement;){try{var n=typeof a.contentWindow.location.href=="string"}catch{n=!1}if(n)e=a.contentWindow;else break;a=Mr(e.document)}return a}function _r(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a&&(a==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||a==="textarea"||e.contentEditable==="true")}var pg=fn&&"documentMode"in document&&11>=document.documentMode,Gl=null,Dr=null,Dt=null,Ur=!1;function ad(e,a,n){var l=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ur||Gl==null||Gl!==Mr(l)||(l=Gl,"selectionStart"in l&&_r(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),Dt&&_t(Dt,l)||(Dt=l,l=Bi(Dr,"onSelect"),0<l.length&&(a=new Lo("onSelect","select",null,a,n),e.push({event:a,listeners:l}),a.target=Gl)))}function rl(e,a){var n={};return n[e.toLowerCase()]=a.toLowerCase(),n["Webkit"+e]="webkit"+a,n["Moz"+e]="moz"+a,n}var Ql={animationend:rl("Animation","AnimationEnd"),animationiteration:rl("Animation","AnimationIteration"),animationstart:rl("Animation","AnimationStart"),transitionrun:rl("Transition","TransitionRun"),transitionstart:rl("Transition","TransitionStart"),transitioncancel:rl("Transition","TransitionCancel"),transitionend:rl("Transition","TransitionEnd")},Lr={},nd={};fn&&(nd=document.createElement("div").style,"AnimationEvent"in window||(delete Ql.animationend.animation,delete Ql.animationiteration.animation,delete Ql.animationstart.animation),"TransitionEvent"in window||delete Ql.transitionend.transition);function cl(e){if(Lr[e])return Lr[e];if(!Ql[e])return e;var a=Ql[e],n;for(n in a)if(a.hasOwnProperty(n)&&n in nd)return Lr[e]=a[n];return e}var ld=cl("animationend"),td=cl("animationiteration"),od=cl("animationstart"),fg=cl("transitionrun"),mg=cl("transitionstart"),vg=cl("transitioncancel"),id=cl("transitionend"),rd=new Map,Hr="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Hr.push("scrollEnd");function Qa(e,a){rd.set(e,a),il(a,[e])}var gg=0;function mn(e,a){if(e.name!=null&&e.name!=="auto")return e.name;if(a.autoName!==null)return a.autoName;e=Za.identifierPrefix;var n=gg++;return e="_"+e+"t_"+n.toString(32)+"_",a.autoName=e}function cd(e){if(e==null||typeof e=="string")return e;var a=null,n=rt;if(n!==null)for(var l=0;l<n.length;l++){var t=e[n[l]];if(t!=null){if(t==="none")return"none";a=a==null?t:a+(" "+t)}}return a??e.default}function vn(e,a){return e=cd(e),a=cd(a),a==null?e==="auto"?null:e:a==="auto"?null:a}var wo=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var a=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(a))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},_a=[],Yl=0,Br=0;function Go(){for(var e=Yl,a=Br=Yl=0;a<e;){var n=_a[a];_a[a++]=null;var l=_a[a];_a[a++]=null;var t=_a[a];_a[a++]=null;var o=_a[a];if(_a[a++]=null,l!==null&&t!==null){var i=l.pending;i===null?t.next=t:(t.next=i.next,i.next=t),l.pending=t}o!==0&&sd(n,t,o)}}function Qo(e,a,n,l){_a[Yl++]=e,_a[Yl++]=a,_a[Yl++]=n,_a[Yl++]=l,Br|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function wr(e,a,n,l){return Qo(e,a,n,l),Yo(e)}function sl(e,a){return Qo(e,null,null,a),Yo(e)}function sd(e,a,n){e.lanes|=n;var l=e.alternate;l!==null&&(l.lanes|=n);for(var t=!1,o=e.return;o!==null;)o.childLanes|=n,l=o.alternate,l!==null&&(l.childLanes|=n),o.tag===22&&(e=o.stateNode,e===null||e._visibility&1||(t=!0)),e=o,o=o.return;return e.tag===3?(o=e.stateNode,t&&a!==null&&(t=31-Ca(n),e=o.hiddenUpdates,l=e[t],l===null?e[t]=[a]:l.push(a),a.lane=n|536870912),o):null}function Yo(e){if(50<no)throw no=0,xi=null,Error(c(185));for(var a=e.return;a!==null;)e=a,a=e.return;return e.tag===3?e.stateNode:null}var Pl={};function bg(e,a,n,l){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=a,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function va(e,a,n,l){return new bg(e,a,n,l)}function Gr(e){return e=e.prototype,!(!e||!e.isReactComponent)}function gn(e,a){var n=e.alternate;return n===null?(n=va(e.tag,a,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=a,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,a=e.dependencies,n.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function ud(e,a){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=a,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,a=n.dependencies,e.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext}),e}function Po(e,a,n,l,t,o){var i=0;if(l=e,typeof l=="function")Gr(l)&&(i=1);else if(typeof l=="string")i=Zb(e,n,Ia.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(l){case Xe:return e=va(31,n,a,t),e.elementType=Xe,e.lanes=o,e;case ia:return ul(n.children,t,o,a);case ra:i=8,t|=24;break;case ka:return e=va(12,n,a,t|2),e.elementType=ka,e.lanes=o,e;case X:return e=va(13,n,a,t),e.elementType=X,e.lanes=o,e;case U:return e=va(19,n,a,t),e.elementType=U,e.lanes=o,e;case ke:case g:return e=t|32,e=va(30,n,a,e),e.elementType=g,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case Ue:i=10;break e;case Ka:i=9;break e;case L:i=11;break e;case V:i=14;break e;case F:i=16,l=null;break e}i=29,n=Error(c(130,e===null?"null":typeof e,"")),l=null}return a=va(i,n,a,t),a.elementType=e,a.type=l,a.lanes=o,a}function ul(e,a,n,l){return e=va(7,e,l,a),e.lanes=n,e}function Qr(e,a,n){return e=va(6,e,null,a),e.lanes=n,e}function dd(e){var a=va(18,null,null,0);return a.stateNode=e,a}function Yr(e,a,n){return a=va(4,e.children!==null?e.children:[],e.key,a),a.lanes=n,a.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},a}var pd=new WeakMap;function Da(e,a){if(typeof e=="object"&&e!==null){var n=pd.get(e);return n!==void 0?n:(a={value:e,source:a,stack:iu(a)},pd.set(e,a),a)}return{value:e,source:a,stack:iu(a)}}var Vl=[],Zl=0,Vo=null,Ut=0,Ua=[],La=0,Dn=null,Fa=1,Wa="";function bn(e,a){Vl[Zl++]=Ut,Vl[Zl++]=Vo,Vo=e,Ut=a}function fd(e,a,n){Ua[La++]=Fa,Ua[La++]=Wa,Ua[La++]=Dn,Dn=e;var l=Fa;e=Wa;var t=32-Ca(l)-1;l&=~(1<<t),n+=1;var o=32-Ca(a)+t;if(30<o){var i=t-t%5;o=(l&(1<<i)-1).toString(32),l>>=i,t-=i,Fa=1<<32-Ca(a)+t|n<<t|l,Wa=o+e}else Fa=1<<o|n<<t|l,Wa=e}function Zo(e){e.return!==null&&(bn(e,1),fd(e,1,0))}function Pr(e){for(;e===Vo;)Vo=Vl[--Zl],Vl[Zl]=null,Ut=Vl[--Zl],Vl[Zl]=null;for(;e===Dn;)Dn=Ua[--La],Ua[La]=null,Wa=Ua[--La],Ua[La]=null,Fa=Ua[--La],Ua[La]=null}function md(e,a){Ua[La++]=Fa,Ua[La++]=Wa,Ua[La++]=Dn,Fa=a.id,Wa=a.overflow,Dn=e}var Pe=null,qe=null,te=!1,Un=null,Ha=!1,Vr=Error(c(519));function Ln(e){var a=Error(c(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Lt(Da(a,e)),Vr}function vd(e){var a=e.stateNode,n=e.type,l=e.memoizedProps;switch(a[Je]=e,a[ma]=l,n){case"dialog":re("cancel",a),re("close",a);break;case"iframe":case"object":case"embed":re("load",a);break;case"video":case"audio":for(n=0;n<to.length;n++)re(to[n],a);break;case"source":re("error",a);break;case"img":case"image":case"link":re("error",a),re("load",a);break;case"details":re("toggle",a);break;case"input":re("invalid",a),Ru(a,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":re("invalid",a);break;case"textarea":re("invalid",a),Au(a,l.value,l.defaultValue,l.children)}n=l.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||a.textContent===""+n||l.suppressHydrationWarning===!0||Hf(a.textContent,n)?(l.popover!=null&&(re("beforetoggle",a),re("toggle",a)),l.onScroll!=null&&re("scroll",a),l.onScrollEnd!=null&&re("scrollend",a),l.onClick!=null&&(a.onclick=$a),a=!0):a=!1,a||Ln(e,!0)}function Xo(e){for(Pe=e.return;Pe;)switch(Pe.tag){case 5:case 31:case 13:Ha=!1;return;case 27:case 3:Ha=!0;return;default:Pe=Pe.return}}function Xl(e){if(e!==Pe)return!1;if(!te)return Xo(e),te=!0,!1;var a=e.tag,n;if((n=a!==3&&a!==27)&&((n=a===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||Ss(e.type,e.memoizedProps)),n=!n),n&&qe&&Ln(e),Xo(e),a===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));qe=nm(e)}else if(a===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(317));qe=nm(e)}else a===27?(a=qe,Fn(e.type)?(e=As,As=null,qe=e):qe=a):qe=Pe?wa(e.stateNode.nextSibling):null;return!0}function dl(){qe=Pe=null,te=!1}function Zr(){var e=Un;return e!==null&&(ha===null?ha=e:ha.push.apply(ha,e),Un=null),e}function Lt(e){Un===null?Un=[e]:Un.push(e)}var Xr=Ja(null),pl=null,hn=null;function Hn(e,a,n){ze(Xr,a._currentValue),a._currentValue=n}function yn(e){e._currentValue=Xr.current,Ke(Xr)}function ko(e,a,n){for(;e!==null;){var l=e.alternate;if((e.childLanes&a)!==a?(e.childLanes|=a,l!==null&&(l.childLanes|=a)):l!==null&&(l.childLanes&a)!==a&&(l.childLanes|=a),e===n)break;e=e.return}}function kr(e,a,n,l){var t=e.child;for(t!==null&&(t.return=e);t!==null;){var o=t.dependencies;if(o!==null){var i=t.child;o=o.firstContext;e:for(;o!==null;){var s=o;o=t;for(var p=0;p<a.length;p++)if(s.context===a[p]){o.lanes|=n,s=o.alternate,s!==null&&(s.lanes|=n),ko(o.return,n,e),l||(i=null);break e}o=s.next}}else if(t.tag===18){if(i=t.return,i===null)throw Error(c(341));i.lanes|=n,o=i.alternate,o!==null&&(o.lanes|=n),ko(i,n,e),i=null}else t.tag===13&&t.memoizedState!==null&&t.memoizedState.dehydrated===null?(t.lanes|=n,i=t.alternate,i!==null&&(i.lanes|=n),ko(t.return,n,e),i=t.child,i=i!==null?i.sibling:null):i=t.child;if(i!==null)i.return=t;else for(i=t;i!==null;){if(i===e){i=null;break}if(t=i.sibling,t!==null){t.return=i.return,i=t;break}i=i.return}t=i}}function fl(e,a,n,l){e=null;for(var t=a,o=!1;t!==null;){if(!o){if((t.flags&524288)!==0)o=!0;else if((t.flags&262144)!==0)break}if(t.tag===10){var i=t.alternate;if(i===null)throw Error(c(387));if(i=i.memoizedProps,i!==null){var s=t.type;qa(t.pendingProps.value,i.value)||(e!==null?e.push(s):e=[s])}}else if(t===So.current){if(i=t.alternate,i===null)throw Error(c(387));i.memoizedState.memoizedState!==t.memoizedState.memoizedState&&(e!==null?e.push(bt):e=[bt])}t=t.return}return e!==null&&kr(a,e,n,l),a.flags|=262144,e!==null}function Ko(e){for(e=e.firstContext;e!==null;){if(!qa(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ml(e){pl=e,hn=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ie(e){return gd(pl,e)}function Jo(e,a){return pl===null&&ml(e),gd(e,a)}function gd(e,a){var n=a._currentValue;if(a={context:a,memoizedValue:n,next:null},hn===null){if(e===null)throw Error(c(308));hn=a,e.dependencies={lanes:0,firstContext:a},e.flags|=524288}else hn=hn.next=a;return n}var hg=typeof AbortController<"u"?AbortController:function(){var e=[],a=this.signal={aborted:!1,addEventListener:function(n,l){e.push(l)}};this.abort=function(){a.aborted=!0,e.forEach(function(n){return n()})}},yg=u.unstable_scheduleCallback,Sg=u.unstable_NormalPriority,Le={$$typeof:Ue,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Kr(){return{controller:new hg,data:new Map,refCount:0}}function Ht(e){e.refCount--,e.refCount===0&&yg(Sg,function(){e.controller.abort()})}function bd(e,a){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<a.length;e++){var l=a[e];n.indexOf(l)===-1&&n.push(l)}}}var Bt=null;function Eg(e){var a=e.transitionTypes;return e.transitionTypes=null,a}var wt=null,Jr=0,vl=0,kl=null;function jg(e,a){if(wt===null){var n=wt=[];Jr=0,vl=ds(),kl={status:"pending",value:void 0,then:function(l){n.push(l)}}}return Jr++,a.then(hd,hd),a}function hd(){if(--Jr===0&&(Bt=null,wt!==null)){kl!==null&&(kl.status="fulfilled");var e=wt;wt=null,vl=0,kl=null;for(var a=0;a<e.length;a++)(0,e[a])()}}function Cg(e,a){var n=[],l={status:"pending",value:null,reason:null,then:function(t){n.push(t)}};return e.then(function(){l.status="fulfilled",l.value=a;for(var t=0;t<n.length;t++)(0,n[t])(a)},function(t){for(l.status="rejected",l.reason=t,t=0;t<n.length;t++)(0,n[t])(void 0)}),l}var yd=G.S;G.S=function(e,a){if(pf=Ea(),typeof a=="object"&&a!==null&&typeof a.then=="function"&&jg(e,a),Bt!==null)for(var n=dt;n!==null;)bd(n,Bt),n=n.next;if(n=e.types,n!==null){for(var l=dt;l!==null;)bd(l,n),l=l.next;if(vl!==0){l=Bt,l===null&&(l=Bt=[]);for(var t=0;t<n.length;t++){var o=n[t];l.indexOf(o)===-1&&l.push(o)}}}yd!==null&&yd(e,a)};var gl=Ja(null);function Ir(){var e=gl.current;return e!==null?e:je.pooledCache}function Io(e,a){a===null?ze(gl,gl.current):ze(gl,a.pool)}function Sd(){var e=Ir();return e===null?null:{parent:Le._currentValue,pool:e}}var Kl=Error(c(460)),$r=Error(c(474)),$o=Error(c(542)),Fo={then:function(){}};function Ed(e){return e=e.status,e==="fulfilled"||e==="rejected"}function jd(e,a,n){switch(n=e[n],n===void 0?e.push(a):n!==a&&(a.then($a,$a),a=n),a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,zd(e),e===void 0&&!("reason"in a)?Error(c(600)):e;default:if(typeof a.status=="string")a.then($a,$a);else{if(e=je,e!==null&&100<e.shellSuspendCounter)throw Error(c(482));e=a,e.status="pending",e.then(function(l){if(a.status==="pending"){var t=a;t.status="fulfilled",t.value=l}},function(l){if(a.status==="pending"){var t=a;t.status="rejected",t.reason=l}})}switch(a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,zd(e),e}throw hl=a,Kl}}function bl(e){try{var a=e._init;return a(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(hl=n,Kl):n}}var hl=null;function Cd(){if(hl===null)throw Error(c(459));var e=hl;return hl=null,e}function zd(e){if(e===Kl||e===$o)throw Error(c(483))}var Jl=null,Gt=0;function Wo(e){var a=Gt;return Gt+=1,Jl===null&&(Jl=[]),jd(Jl,e,a)}function Bn(e,a){a=a.props.ref,e.ref=a!==void 0?a:null}function ei(e,a){throw a.$$typeof===oe?Error(c(525)):(e=Object.prototype.toString.call(a),Error(c(31,e==="[object Object]"?"object with keys {"+Object.keys(a).join(", ")+"}":e)))}function qd(e){function a(y,m){if(e){var j=y.deletions;j===null?(y.deletions=[m],y.flags|=16):j.push(m)}}function n(y,m){if(!e)return null;for(;m!==null;)a(y,m),m=m.sibling;return null}function l(y){for(var m=new Map;y!==null;)y.key===null?m.set(y.index,y):m.set(y.key,y),y=y.sibling;return m}function t(y,m){return y=gn(y,m),y.index=0,y.sibling=null,y}function o(y,m,j){return y.index=j,e?(j=y.alternate,j!==null?(j=j.index,j<m?(y.flags|=2,m):j):(y.flags|=134217730,m)):(y.flags|=1048576,m)}function i(y){return e&&y.alternate===null&&(y.flags|=134217730),y}function s(y,m,j,A){return m===null||m.tag!==6?(m=Qr(j,y.mode,A),m.return=y,m):(m=t(m,j),m.return=y,m)}function p(y,m,j,A){var B=j.type;return B===ia?(y=R(y,m,j.props.children,A,j.key),Bn(y,j),y):m!==null&&(m.elementType===B||typeof B=="object"&&B!==null&&B.$$typeof===F&&bl(B)===m.type)?(m=t(m,j.props),Bn(m,j),m.return=y,m):(m=Po(j.type,j.key,j.props,null,y.mode,A),Bn(m,j),m.return=y,m)}function S(y,m,j,A){return m===null||m.tag!==4||m.stateNode.containerInfo!==j.containerInfo||m.stateNode.implementation!==j.implementation?(m=Yr(j,y.mode,A),m.return=y,m):(m=t(m,j.children||[]),m.return=y,m)}function R(y,m,j,A,B){return m===null||m.tag!==7?(m=ul(j,y.mode,A,B),m.return=y,m):(m=t(m,j),m.return=y,m)}function x(y,m,j){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=Qr(""+m,y.mode,j),m.return=y,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case ta:return j=Po(m.type,m.key,m.props,null,y.mode,j),Bn(j,m),j.return=y,j;case oa:return m=Yr(m,y.mode,j),m.return=y,m;case F:return m=bl(m),x(y,m,j)}if(le(m)||H(m))return m=ul(m,y.mode,j,null),m.return=y,m;if(typeof m.then=="function")return x(y,Wo(m),j);if(m.$$typeof===Ue)return x(y,Jo(y,m),j);ei(y,m)}return null}function h(y,m,j,A){var B=m!==null?m.key:null;if(typeof j=="string"&&j!==""||typeof j=="number"||typeof j=="bigint")return B!==null?null:s(y,m,""+j,A);if(typeof j=="object"&&j!==null){switch(j.$$typeof){case ta:return j.key===B?p(y,m,j,A):null;case oa:return j.key===B?S(y,m,j,A):null;case F:return j=bl(j),h(y,m,j,A)}if(le(j)||H(j))return B!==null?null:R(y,m,j,A,null);if(typeof j.then=="function")return h(y,m,Wo(j),A);if(j.$$typeof===Ue)return h(y,m,Jo(y,j),A);ei(y,j)}return null}function q(y,m,j,A,B){if(typeof A=="string"&&A!==""||typeof A=="number"||typeof A=="bigint")return y=y.get(j)||null,s(m,y,""+A,B);if(typeof A=="object"&&A!==null){switch(A.$$typeof){case ta:return y=y.get(A.key===null?j:A.key)||null,p(m,y,A,B);case oa:return y=y.get(A.key===null?j:A.key)||null,S(m,y,A,B);case F:return A=bl(A),q(y,m,j,A,B)}if(le(A)||H(A))return y=y.get(j)||null,R(m,y,A,B,null);if(typeof A.then=="function")return q(y,m,j,Wo(A),B);if(A.$$typeof===Ue)return q(y,m,j,Jo(m,A),B);ei(m,A)}return null}function D(y,m,j,A){for(var B=null,se=null,Y=m,k=m=0,we=null;Y!==null&&k<j.length;k++){Y.index>k?(we=Y,Y=null):we=Y.sibling;var ue=h(y,Y,j[k],A);if(ue===null){Y===null&&(Y=we);break}e&&Y&&ue.alternate===null&&a(y,Y),m=o(ue,m,k),se===null?B=ue:se.sibling=ue,se=ue,Y=we}if(k===j.length)return n(y,Y),te&&bn(y,k),B;if(Y===null){for(;k<j.length;k++)Y=x(y,j[k],A),Y!==null&&(m=o(Y,m,k),se===null?B=Y:se.sibling=Y,se=Y);return te&&bn(y,k),B}for(Y=l(Y);k<j.length;k++)we=q(Y,y,k,j[k],A),we!==null&&(e&&(ue=we.alternate,ue!==null&&Y.delete(ue.key===null?k:ue.key)),m=o(we,m,k),se===null?B=we:se.sibling=we,se=we);return e&&Y.forEach(function(ll){return a(y,ll)}),te&&bn(y,k),B}function w(y,m,j,A){if(j==null)throw Error(c(151));for(var B=null,se=null,Y=m,k=m=0,we=null,ue=j.next();Y!==null&&!ue.done;k++,ue=j.next()){Y.index>k?(we=Y,Y=null):we=Y.sibling;var ll=h(y,Y,ue.value,A);if(ll===null){Y===null&&(Y=we);break}e&&Y&&ll.alternate===null&&a(y,Y),m=o(ll,m,k),se===null?B=ll:se.sibling=ll,se=ll,Y=we}if(ue.done)return n(y,Y),te&&bn(y,k),B;if(Y===null){for(;!ue.done;k++,ue=j.next())ue=x(y,ue.value,A),ue!==null&&(m=o(ue,m,k),se===null?B=ue:se.sibling=ue,se=ue);return te&&bn(y,k),B}for(Y=l(Y);!ue.done;k++,ue=j.next())ue=q(Y,y,k,ue.value,A),ue!==null&&(e&&(we=ue.alternate,we!==null&&Y.delete(we.key===null?k:we.key)),m=o(ue,m,k),se===null?B=ue:se.sibling=ue,se=ue);return e&&Y.forEach(function(lh){return a(y,lh)}),te&&bn(y,k),B}function ae(y,m,j,A){if(typeof j=="object"&&j!==null&&j.type===ia&&j.key===null&&j.props.ref===void 0&&(j=j.props.children),typeof j=="object"&&j!==null){switch(j.$$typeof){case ta:e:{for(var B=j.key;m!==null;){if(m.key===B){if(B=j.type,B===ia){if(m.tag===7){n(y,m.sibling),A=t(m,j.props.children),Bn(A,j),A.return=y,y=A;break e}}else if(m.elementType===B||typeof B=="object"&&B!==null&&B.$$typeof===F&&bl(B)===m.type){n(y,m.sibling),A=t(m,j.props),Bn(A,j),A.return=y,y=A;break e}n(y,m);break}else a(y,m);m=m.sibling}j.type===ia?(A=ul(j.props.children,y.mode,A,j.key),Bn(A,j),A.return=y,y=A):(A=Po(j.type,j.key,j.props,null,y.mode,A),Bn(A,j),A.return=y,y=A)}return i(y);case oa:e:{for(B=j.key;m!==null;){if(m.key===B)if(m.tag===4&&m.stateNode.containerInfo===j.containerInfo&&m.stateNode.implementation===j.implementation){n(y,m.sibling),A=t(m,j.children||[]),A.return=y,y=A;break e}else{n(y,m);break}else a(y,m);m=m.sibling}A=Yr(j,y.mode,A),A.return=y,y=A}return i(y);case F:return j=bl(j),ae(y,m,j,A)}if(le(j))return D(y,m,j,A);if(H(j)){if(B=H(j),typeof B!="function")throw Error(c(150));return j=B.call(j),w(y,m,j,A)}if(typeof j.then=="function")return ae(y,m,Wo(j),A);if(j.$$typeof===Ue)return ae(y,m,Jo(y,j),A);ei(y,j)}return typeof j=="string"&&j!==""||typeof j=="number"||typeof j=="bigint"?(j=""+j,m!==null&&m.tag===6?(n(y,m.sibling),A=t(m,j),A.return=y,y=A):(n(y,m),A=Qr(j,y.mode,A),A.return=y,y=A),i(y)):n(y,m)}return function(y,m,j,A){try{Gt=0;var B=ae(y,m,j,A);return Jl=null,B}catch(Y){if(Y===Kl||Y===$o)throw Y;var se=va(29,Y,null,y.mode);return se.lanes=A,se.return=y,se}finally{}}}var yl=qd(!0),Td=qd(!1),wn=!1;function Fr(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Wr(e,a){e=e.updateQueue,a.updateQueue===e&&(a.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Gn(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Qn(e,a,n){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(me&2)!==0){var t=l.pending;return t===null?a.next=a:(a.next=t.next,t.next=a),l.pending=a,a=Yo(e),sd(e,null,n),a}return Qo(e,l,a,n),Yo(e)}function Qt(e,a,n){if(a=a.updateQueue,a!==null&&(a=a.shared,(n&4194048)!==0)){var l=a.lanes;l&=e.pendingLanes,n|=l,a.lanes=n,fu(e,n)}}function ec(e,a){var n=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,n===l)){var t=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var i={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};o===null?t=o=i:o=o.next=i,n=n.next}while(n!==null);o===null?t=o=a:o=o.next=a}else t=o=a;n={baseState:l.baseState,firstBaseUpdate:t,lastBaseUpdate:o,shared:l.shared,callbacks:l.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=a:e.next=a,n.lastBaseUpdate=a}var ac=!1;function Yt(){if(ac){var e=kl;if(e!==null)throw e}}function Pt(e,a,n,l){ac=!1;var t=e.updateQueue;wn=!1;var o=t.firstBaseUpdate,i=t.lastBaseUpdate,s=t.shared.pending;if(s!==null){t.shared.pending=null;var p=s,S=p.next;p.next=null,i===null?o=S:i.next=S,i=p;var R=e.alternate;R!==null&&(R=R.updateQueue,s=R.lastBaseUpdate,s!==i&&(s===null?R.firstBaseUpdate=S:s.next=S,R.lastBaseUpdate=p))}if(o!==null){var x=t.baseState;i=0,R=S=p=null,s=o;do{var h=s.lane&-536870913,q=h!==s.lane;if(q?(ce&h)===h:(l&h)===h){h!==0&&h===vl&&(ac=!0),R!==null&&(R=R.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var D=e,w=s;h=a;var ae=n;switch(w.tag){case 1:if(D=w.payload,typeof D=="function"){x=D.call(ae,x,h);break e}x=D;break e;case 3:D.flags=D.flags&-65537|128;case 0:if(D=w.payload,h=typeof D=="function"?D.call(ae,x,h):D,h==null)break e;x=K({},x,h);break e;case 2:wn=!0}}h=s.callback,h!==null&&(e.flags|=64,q&&(e.flags|=8192),q=t.callbacks,q===null?t.callbacks=[h]:q.push(h))}else q={lane:h,tag:s.tag,payload:s.payload,callback:s.callback,next:null},R===null?(S=R=q,p=x):R=R.next=q,i|=h;if(s=s.next,s===null){if(s=t.shared.pending,s===null)break;q=s,s=q.next,q.next=null,t.lastBaseUpdate=q,t.shared.pending=null}}while(!0);R===null&&(p=x),t.baseState=p,t.firstBaseUpdate=S,t.lastBaseUpdate=R,o===null&&(t.shared.lanes=0),Kn|=i,e.lanes=i,e.memoizedState=x}}function Rd(e,a){if(typeof e!="function")throw Error(c(191,e));e.call(a)}function Od(e,a){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Rd(n[e],a)}var Yn=Ja(null),ai=Ja(0);function Ad(e,a){e=zn,ze(ai,e),ze(Yn,a),zn=e|a.baseLanes}function nc(){ze(ai,zn),ze(Yn,Yn.current)}function lc(){zn=ai.current,Ke(Yn),Ke(ai)}var $e=Ja(null),na=null;function Pn(e){var a=e.alternate;ze(Fe,Fe.current&1),ze($e,e),na===null&&(a===null||Yn.current!==null||a.memoizedState!==null)&&(na=e)}function tc(e){ze(Fe,Fe.current),ze($e,e),na===null&&(na=e)}function Nd(e){e.tag===22?(ze(Fe,Fe.current),ze($e,e),na===null&&(na=e)):Vn()}function Vn(){ze(Fe,Fe.current),ze($e,$e.current)}function Ta(e){Ke($e),na===e&&(na=null),Ke(Fe)}var Fe=Ja(0);function Vt(e,a){ze($e,$e.current),ze(Fe,a)}function oc(e){Ke(Fe),Ke($e),na===e&&(na=null)}function ni(e){for(var a=e;a!==null;){if(a.tag===13){var n=a.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Rs(n)||Os(n)))return a}else if(a.tag===19&&a.memoizedProps.revealOrder!=="independent"){if((a.flags&128)!==0)return a}else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return null;a=a.return}a.sibling.return=a.return,a=a.sibling}return null}var Sn=0,ee=null,Ee=null,He=null,li=!1,Il=!1,Sl=!1,ti=0,Zt=0,$l=null,zg=0;function xe(){throw Error(c(321))}function ic(e,a){if(a===null)return!1;for(var n=0;n<a.length&&n<e.length;n++)if(!qa(e[n],a[n]))return!1;return!0}function rc(e,a,n,l,t,o){return Sn=o,ee=a,a.memoizedState=null,a.updateQueue=null,a.lanes=0,G.H=e===null||e.memoizedState===null?fp:mp,Sl=!1,o=n(l,t),Sl=!1,Il&&(o=Md(a,n,l,t)),xd(e),o}function xd(e){G.H=di;var a=Ee!==null&&Ee.next!==null;if(Sn=0,He=Ee=ee=null,li=!1,Zt=0,$l=null,a)throw Error(c(300));e===null||Be||(e=e.dependencies,e!==null&&Ko(e)&&(Be=!0))}function Md(e,a,n,l){ee=e;var t=0;do{if(Il&&($l=null),Zt=0,Il=!1,25<=t)throw Error(c(301));if(t+=1,He=Ee=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}G.H=Mg,o=a(n,l)}while(Il);return o}function qg(){var e=G.H,a=e.useState()[0];return a=typeof a.then=="function"?Xt(a):a,e=e.useState()[0],(Ee!==null?Ee.memoizedState:null)!==e&&(ee.flags|=1024),a}function cc(){var e=ti!==0;return ti=0,e}function sc(e,a,n){a.updateQueue=e.updateQueue,a.flags&=-2053,e.lanes&=~n}function uc(e){if(li){for(e=e.memoizedState;e!==null;){var a=e.queue;a!==null&&(a.pending=null),e=e.next}li=!1}Sn=0,He=Ee=ee=null,Il=!1,Zt=ti=0,$l=null}function sa(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return He===null?ee.memoizedState=He=e:He=He.next=e,He}function _e(){if(Ee===null){var e=ee.alternate;e=e!==null?e.memoizedState:null}else e=Ee.next;var a=He===null?ee.memoizedState:He.next;if(a!==null)He=a,Ee=e;else{if(e===null)throw ee.alternate===null?Error(c(467)):Error(c(310));Ee=e,e={memoizedState:Ee.memoizedState,baseState:Ee.baseState,baseQueue:Ee.baseQueue,queue:Ee.queue,next:null},He===null?ee.memoizedState=He=e:He=He.next=e}return He}function oi(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Xt(e){var a=Zt;return Zt+=1,$l===null&&($l=[]),e=jd($l,e,a),a=ee,(He===null?a.memoizedState:He.next)===null&&(a=a.alternate,G.H=a===null||a.memoizedState===null?fp:mp),e}function ii(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Xt(e);if(e.$$typeof===_)return;if(e.$$typeof===Ue)return Ie(e)}throw Error(c(438,String(e)))}function dc(e){var a=null,n=ee.updateQueue;if(n!==null&&(a=n.memoCache),a==null){var l=ee.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(a={data:l.data.map(function(t){return t.slice()}),index:0})))}if(a==null&&(a={data:[],index:0}),n===null&&(n=oi(),ee.updateQueue=n),n.memoCache=a,n=a.data[a.index],n===void 0)for(n=a.data[a.index]=Array(e),l=0;l<e;l++)n[l]=ne;return a.index++,n}function En(e,a){return typeof a=="function"?a(e):a}function ri(e){var a=_e();return pc(a,Ee,e)}function pc(e,a,n){var l=e.queue;if(l===null)throw Error(c(311));l.lastRenderedReducer=n;var t=e.baseQueue,o=l.pending;if(o!==null){if(t!==null){var i=t.next;t.next=o.next,o.next=i}a.baseQueue=t=o,l.pending=null}if(o=e.baseState,t===null)e.memoizedState=o;else{a=t.next;var s=i=null,p=null,S=a,R=!1;do{var x=S.lane&-536870913;if(x!==S.lane?(ce&x)===x:(Sn&x)===x){var h=S.revertLane;if(h===0)p!==null&&(p=p.next={lane:0,revertLane:0,gesture:null,action:S.action,hasEagerState:S.hasEagerState,eagerState:S.eagerState,next:null}),x===vl&&(R=!0);else if((Sn&h)===h){S=S.next,h===vl&&(R=!0);continue}else x={lane:0,revertLane:S.revertLane,gesture:null,action:S.action,hasEagerState:S.hasEagerState,eagerState:S.eagerState,next:null},p===null?(s=p=x,i=o):p=p.next=x,ee.lanes|=h,Kn|=h;x=S.action,Sl&&n(o,x),o=S.hasEagerState?S.eagerState:n(o,x)}else h={lane:x,revertLane:S.revertLane,gesture:S.gesture,action:S.action,hasEagerState:S.hasEagerState,eagerState:S.eagerState,next:null},p===null?(s=p=h,i=o):p=p.next=h,ee.lanes|=x,Kn|=x;S=S.next}while(S!==null&&S!==a);if(p===null?i=o:p.next=s,!qa(o,e.memoizedState)&&(Be=!0,R&&(n=kl,n!==null)))throw n;e.memoizedState=o,e.baseState=i,e.baseQueue=p,l.lastRenderedState=o}return t===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function fc(e){var a=_e(),n=a.queue;if(n===null)throw Error(c(311));n.lastRenderedReducer=e;var l=n.dispatch,t=n.pending,o=a.memoizedState;if(t!==null){n.pending=null;var i=t=t.next;do o=e(o,i.action),i=i.next;while(i!==t);qa(o,a.memoizedState)||(Be=!0),a.memoizedState=o,a.baseQueue===null&&(a.baseState=o),n.lastRenderedState=o}return[o,l]}function _d(e,a,n){var l=ee,t=_e(),o=te;if(o){if(n===void 0)throw Error(c(407));n=n()}else n=a();var i=!qa((Ee||t).memoizedState,n);if(i&&(t.memoizedState=n,Be=!0),t=t.queue,gc(Ld.bind(null,l,t,e),[e]),e=t.getSnapshot!==a||i||He!==null&&(He.memoizedState.tag&1)!==0,Fl(e?9:8,{destroy:void 0},Ud.bind(null,l,t,n,a),null),e){if(l.flags|=2048,je===null)throw Error(c(349));o||(Sn&127)!==0||Dd(l,a,n)}return n}function Dd(e,a,n){e.flags|=16384,e={getSnapshot:a,value:n},a=ee.updateQueue,a===null?(a=oi(),ee.updateQueue=a,a.stores=[e]):(n=a.stores,n===null?a.stores=[e]:n.push(e))}function Ud(e,a,n,l){a.value=n,a.getSnapshot=l,Hd(a)&&Bd(e)}function Ld(e,a,n){return n(function(){Hd(a)&&Bd(e)})}function Hd(e){var a=e.getSnapshot;e=e.value;try{var n=a();return!qa(e,n)}catch{return!0}}function Bd(e){var a=sl(e,2);a!==null&&ya(a,e,2)}function mc(e){var a=sa();if(typeof e=="function"){var n=e;if(e=n(),Sl){xn(!0);try{n()}finally{xn(!1)}}}return a.memoizedState=a.baseState=e,a.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:En,lastRenderedState:e},a}function wd(e,a,n,l){return e.baseState=n,pc(e,Ee,typeof l=="function"?l:En)}function Tg(e,a,n,l,t){if(ui(e))throw Error(c(485));if(e=a.action,e!==null){var o={payload:t,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(i){o.listeners.push(i)}};G.T!==null?n(!0):o.isTransition=!1,l(o),n=a.pending,n===null?(o.next=a.pending=o,Gd(a,o)):(o.next=n.next,a.pending=n.next=o)}}function Gd(e,a){var n=a.action,l=a.payload,t=e.state;if(a.isTransition){var o=G.T,i={};i.types=o!==null?o.types:null,G.T=i;try{var s=n(t,l),p=G.S;p!==null&&p(i,s),Qd(e,a,s)}catch(S){vc(e,a,S)}finally{o!==null&&i.types!==null&&(o.types=i.types),G.T=o}}else try{o=n(t,l),Qd(e,a,o)}catch(S){vc(e,a,S)}}function Qd(e,a,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(l){Yd(e,a,l)},function(l){return vc(e,a,l)}):Yd(e,a,n)}function Yd(e,a,n){a.status="fulfilled",a.value=n,Pd(a),e.state=n,a=e.pending,a!==null&&(n=a.next,n===a?e.pending=null:(n=n.next,a.next=n,Gd(e,n)))}function vc(e,a,n){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do a.status="rejected",a.reason=n,Pd(a),a=a.next;while(a!==l)}e.action=null}function Pd(e){e=e.listeners;for(var a=0;a<e.length;a++)(0,e[a])()}function Vd(e,a){return a}function Zd(e,a){if(te){var n=je.formState;if(n!==null){e:{var l=ee;if(te){if(qe){a:{for(var t=qe,o=Ha;t.nodeType!==8;){if(!o){t=null;break a}if(t=wa(t.nextSibling),t===null){t=null;break a}}o=t.data,t=o==="F!"||o==="F"?t:null}if(t){qe=wa(t.nextSibling),l=t.data==="F!";break e}}Ln(l)}l=!1}l&&(a=n[0])}}return n=sa(),n.memoizedState=n.baseState=a,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Vd,lastRenderedState:a},n.queue=l,n=up.bind(null,ee,l),l.dispatch=n,l=mc(!1),o=Ec.bind(null,ee,!1,l.queue),l=sa(),t={state:a,dispatch:null,action:e,pending:null},l.queue=t,n=Tg.bind(null,ee,t,o,n),t.dispatch=n,l.memoizedState=e,[a,n,!1]}function Xd(e){var a=_e();return kd(a,Ee,e)}function kd(e,a,n){if(a=pc(e,a,Vd)[0],e=ri(En)[0],typeof a=="object"&&a!==null&&typeof a.then=="function")try{var l=Xt(a)}catch(i){throw i===Kl?$o:i}else l=a;a=_e();var t=a.queue,o=t.dispatch;return n!==a.memoizedState&&(ee.flags|=2048,Fl(9,{destroy:void 0},Rg.bind(null,t,n),null)),[l,o,e]}function Rg(e,a){e.action=a}function Kd(e){var a=_e(),n=Ee;if(n!==null)return kd(a,n,e);_e(),a=a.memoizedState,n=_e();var l=n.queue.dispatch;return n.memoizedState=e,[a,l,!1]}function Fl(e,a,n,l){return e={tag:e,create:n,deps:l,inst:a,next:null},a=ee.updateQueue,a===null&&(a=oi(),ee.updateQueue=a),n=a.lastEffect,n===null?a.lastEffect=e.next=e:(l=n.next,n.next=e,e.next=l,a.lastEffect=e),e}function Jd(){return _e().memoizedState}function ci(e,a,n,l){var t=sa();ee.flags|=e,t.memoizedState=Fl(1|a,{destroy:void 0},n,l===void 0?null:l)}function si(e,a,n,l){var t=_e();l=l===void 0?null:l;var o=t.memoizedState.inst;Ee!==null&&l!==null&&ic(l,Ee.memoizedState.deps)?t.memoizedState=Fl(a,o,n,l):(ee.flags|=e,t.memoizedState=Fl(1|a,o,n,l))}function Id(e,a){ci(8390656,8,e,a)}function gc(e,a){si(2048,8,e,a)}function Og(e){ee.flags|=4;var a=ee.updateQueue;if(a===null)a=oi(),ee.updateQueue=a,a.events=[e];else{var n=a.events;n===null?a.events=[e]:n.push(e)}}function $d(e){var a=_e().memoizedState;return Og({ref:a,nextImpl:e}),function(){if((me&2)!==0)throw Error(c(440));return a.impl.apply(void 0,arguments)}}function Fd(e,a){return si(4,2,e,a)}function Wd(e,a){return si(4,4,e,a)}function ep(e,a){if(typeof a=="function"){e=e();var n=a(e);return function(){typeof n=="function"?n():a(null)}}if(a!=null)return e=e(),a.current=e,function(){a.current=null}}function ap(e,a,n){n=n!=null?n.concat([e]):null,si(4,4,ep.bind(null,a,e),n)}function bc(){}function np(e,a){var n=_e();a=a===void 0?null:a;var l=n.memoizedState;return a!==null&&ic(a,l[1])?l[0]:(n.memoizedState=[e,a],e)}function lp(e,a){var n=_e();a=a===void 0?null:a;var l=n.memoizedState;if(a!==null&&ic(a,l[1]))return l[0];if(l=e(),Sl){xn(!0);try{e()}finally{xn(!1)}}return n.memoizedState=[l,a],l}function hc(e,a,n){return n===void 0||(Sn&1073741824)!==0&&(ce&261930)===0?e.memoizedState=a:(e.memoizedState=n,e=mf(),ee.lanes|=e,Kn|=e,n)}function tp(e,a,n,l){return qa(n,a)?n:Yn.current!==null?(e=hc(e,n,l),qa(e,a)||(Be=!0),e):(Sn&106)===0||(Sn&1073741824)!==0&&(ce&261930)===0?(Be=!0,e.memoizedState=n):(e=mf(),ee.lanes|=e,Kn|=e,a)}function op(e,a,n,l,t){var o=J.p;J.p=o!==0&&8>o?o:8;var i=G.T,s={};s.types=i!==null?i.types:null,G.T=s,Ec(e,!1,a,n);try{var p=t(),S=G.S;if(S!==null&&S(s,p),p!==null&&typeof p=="object"&&typeof p.then=="function"){var R=Cg(p,l);kt(e,a,R,Na(e))}else kt(e,a,l,Na(e))}catch(x){kt(e,a,{then:function(){},status:"rejected",reason:x},Na())}finally{J.p=o,i!==null&&s.types!==null&&(i.types=s.types),G.T=i}}function Ag(){}function yc(e,a,n,l){if(e.tag!==5)throw Error(c(476));var t=ip(e).queue;op(e,t,a,un,n===null?Ag:function(){return rp(e),n(l)})}function ip(e){var a=e.memoizedState;if(a!==null)return a;a={memoizedState:un,baseState:un,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:En,lastRenderedState:un},next:null};var n={};return a.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:En,lastRenderedState:n},next:null},e.memoizedState=a,e=e.alternate,e!==null&&(e.memoizedState=a),a}function rp(e){var a=ip(e);a.next===null&&(a=e.alternate.memoizedState),kt(e,a.next.queue,{},Na())}function Sc(){return Ie(bt)}function cp(){return _e().memoizedState}function sp(){return _e().memoizedState}function Ng(e){for(var a=e.return;a!==null;){switch(a.tag){case 24:case 3:var n=Na();e=Gn(n);var l=Qn(a,e,n);l!==null&&(ya(l,a,n),Qt(l,a,n)),a={cache:Kr()},e.payload=a;return}a=a.return}}function xg(e,a,n){var l=Na();n={lane:l,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},ui(e)?dp(a,n):(n=wr(e,a,n,l),n!==null&&(ya(n,e,l),pp(n,a,l)))}function up(e,a,n){var l=Na();kt(e,a,n,l)}function kt(e,a,n,l){var t={lane:l,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(ui(e))dp(a,t);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=a.lastRenderedReducer,o!==null))try{var i=a.lastRenderedState,s=o(i,n);if(t.hasEagerState=!0,t.eagerState=s,qa(s,i))return Qo(e,a,t,0),je===null&&Go(),!1}catch{}finally{}if(n=wr(e,a,t,l),n!==null)return ya(n,e,l),pp(n,a,l),!0}return!1}function Ec(e,a,n,l){if(l={lane:2,revertLane:ds(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},ui(e)){if(a)throw Error(c(479))}else a=wr(e,n,l,2),a!==null&&ya(a,e,2)}function ui(e){var a=e.alternate;return e===ee||a!==null&&a===ee}function dp(e,a){Il=li=!0;var n=e.pending;n===null?a.next=a:(a.next=n.next,n.next=a),e.pending=a}function pp(e,a,n){if((n&4194048)!==0){var l=a.lanes;l&=e.pendingLanes,n|=l,a.lanes=n,fu(e,n)}}var di={readContext:Ie,use:ii,useCallback:xe,useContext:xe,useEffect:xe,useImperativeHandle:xe,useLayoutEffect:xe,useInsertionEffect:xe,useMemo:xe,useReducer:xe,useRef:xe,useState:xe,useDebugValue:xe,useDeferredValue:xe,useTransition:xe,useSyncExternalStore:xe,useId:xe,useHostTransitionStatus:xe,useFormState:xe,useActionState:xe,useOptimistic:xe,useMemoCache:xe,useCacheRefresh:xe,useEffectEvent:xe},fp={readContext:Ie,use:ii,useCallback:function(e,a){return sa().memoizedState=[e,a===void 0?null:a],e},useContext:Ie,useEffect:Id,useImperativeHandle:function(e,a,n){n=n!=null?n.concat([e]):null,ci(4194308,4,ep.bind(null,a,e),n)},useLayoutEffect:function(e,a){return ci(4194308,4,e,a)},useInsertionEffect:function(e,a){ci(4,2,e,a)},useMemo:function(e,a){var n=sa();a=a===void 0?null:a;var l=e();if(Sl){xn(!0);try{e()}finally{xn(!1)}}return n.memoizedState=[l,a],l},useReducer:function(e,a,n){var l=sa();if(n!==void 0){var t=n(a);if(Sl){xn(!0);try{n(a)}finally{xn(!1)}}}else t=a;return l.memoizedState=l.baseState=t,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},l.queue=e,e=e.dispatch=xg.bind(null,ee,e),[l.memoizedState,e]},useRef:function(e){var a=sa();return e={current:e},a.memoizedState=e},useState:function(e){e=mc(e);var a=e.queue,n=up.bind(null,ee,a);return a.dispatch=n,[e.memoizedState,n]},useDebugValue:bc,useDeferredValue:function(e,a){var n=sa();return hc(n,e,a)},useTransition:function(){var e=mc(!1);return e=op.bind(null,ee,e.queue,!0,!1),sa().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,a,n){var l=ee,t=sa();if(te){if(n===void 0)throw Error(c(407));n=n()}else{if(n=a(),je===null)throw Error(c(349));(ce&127)!==0||Dd(l,a,n)}t.memoizedState=n;var o={value:n,getSnapshot:a};return t.queue=o,Id(Ld.bind(null,l,o,e),[e]),l.flags|=2048,Fl(9,{destroy:void 0},Ud.bind(null,l,o,n,a),null),n},useId:function(){var e=sa(),a=je.identifierPrefix;if(te){var n=Wa,l=Fa;n=(l&~(1<<32-Ca(l)-1)).toString(32)+n,a="_"+a+"R_"+n,n=ti++,0<n&&(a+="H"+n.toString(32)),a+="_"}else n=zg++,a="_"+a+"r_"+n.toString(32)+"_";return e.memoizedState=a},useHostTransitionStatus:Sc,useFormState:Zd,useActionState:Zd,useOptimistic:function(e){var a=sa();a.memoizedState=a.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return a.queue=n,a=Ec.bind(null,ee,!0,n),n.dispatch=a,[e,a]},useMemoCache:dc,useCacheRefresh:function(){return sa().memoizedState=Ng.bind(null,ee)},useEffectEvent:function(e){var a=sa(),n={impl:e};return a.memoizedState=n,function(){if((me&2)!==0)throw Error(c(440));return n.impl.apply(void 0,arguments)}}},mp={readContext:Ie,use:ii,useCallback:np,useContext:Ie,useEffect:gc,useImperativeHandle:ap,useInsertionEffect:Fd,useLayoutEffect:Wd,useMemo:lp,useReducer:ri,useRef:Jd,useState:function(){return ri(En)},useDebugValue:bc,useDeferredValue:function(e,a){var n=_e();return tp(n,Ee.memoizedState,e,a)},useTransition:function(){var e=ri(En)[0],a=_e().memoizedState;return[typeof e=="boolean"?e:Xt(e),a]},useSyncExternalStore:_d,useId:cp,useHostTransitionStatus:Sc,useFormState:Xd,useActionState:Xd,useOptimistic:function(e,a){var n=_e();return wd(n,Ee,e,a)},useMemoCache:dc,useCacheRefresh:sp,useEffectEvent:$d},Mg={readContext:Ie,use:ii,useCallback:np,useContext:Ie,useEffect:gc,useImperativeHandle:ap,useInsertionEffect:Fd,useLayoutEffect:Wd,useMemo:lp,useReducer:fc,useRef:Jd,useState:function(){return fc(En)},useDebugValue:bc,useDeferredValue:function(e,a){var n=_e();return Ee===null?hc(n,e,a):tp(n,Ee.memoizedState,e,a)},useTransition:function(){var e=fc(En)[0],a=_e().memoizedState;return[typeof e=="boolean"?e:Xt(e),a]},useSyncExternalStore:_d,useId:cp,useHostTransitionStatus:Sc,useFormState:Kd,useActionState:Kd,useOptimistic:function(e,a){var n=_e();return Ee!==null?wd(n,Ee,e,a):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:dc,useCacheRefresh:sp,useEffectEvent:$d};function jc(e,a,n,l){a=e.memoizedState,n=n(l,a),n=n==null?a:K({},a,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Cc={enqueueSetState:function(e,a,n){e=e._reactInternals;var l=Na(),t=Gn(l);t.payload=a,n!=null&&(t.callback=n),a=Qn(e,t,l),a!==null&&(ya(a,e,l),Qt(a,e,l))},enqueueReplaceState:function(e,a,n){e=e._reactInternals;var l=Na(),t=Gn(l);t.tag=1,t.payload=a,n!=null&&(t.callback=n),a=Qn(e,t,l),a!==null&&(ya(a,e,l),Qt(a,e,l))},enqueueForceUpdate:function(e,a){e=e._reactInternals;var n=Na(),l=Gn(n);l.tag=2,a!=null&&(l.callback=a),a=Qn(e,l,n),a!==null&&(ya(a,e,n),Qt(a,e,n))}};function vp(e,a,n,l,t,o,i){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,o,i):a.prototype&&a.prototype.isPureReactComponent?!_t(n,l)||!_t(t,o):!0}function gp(e,a,n,l){e=a.state,typeof a.componentWillReceiveProps=="function"&&a.componentWillReceiveProps(n,l),typeof a.UNSAFE_componentWillReceiveProps=="function"&&a.UNSAFE_componentWillReceiveProps(n,l),a.state!==e&&Cc.enqueueReplaceState(a,a.state,null)}function El(e,a){var n=a;if("ref"in a){n={};for(var l in a)l!=="ref"&&(n[l]=a[l])}if(e=e.defaultProps){n===a&&(n=K({},n));for(var t in e)n[t]===void 0&&(n[t]=e[t])}return n}function bp(e){wo(e)}function hp(e){console.error(e)}function yp(e){wo(e)}function pi(e,a){try{var n=e.onUncaughtError;n(a.value,{componentStack:a.stack})}catch(l){setTimeout(function(){throw l})}}function Sp(e,a,n){try{var l=e.onCaughtError;l(n.value,{componentStack:n.stack,errorBoundary:a.tag===1?a.stateNode:null})}catch(t){setTimeout(function(){throw t})}}function zc(e,a,n){return n=Gn(n),n.tag=3,n.payload={element:null},n.callback=function(){pi(e,a)},n}function Ep(e){return e=Gn(e),e.tag=3,e}function jp(e,a,n,l){var t=n.type.getDerivedStateFromError;if(typeof t=="function"){var o=l.value;e.payload=function(){return t(o)},e.callback=function(){Sp(a,n,l)}}var i=n.stateNode;i!==null&&typeof i.componentDidCatch=="function"&&(e.callback=function(){Sp(a,n,l),typeof t!="function"&&(Jn===null?Jn=new Set([this]):Jn.add(this));var s=l.stack;this.componentDidCatch(l.value,{componentStack:s!==null?s:""})})}function _g(e,a,n,l,t){if(n.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(a=n.alternate,a!==null&&fl(a,n,t,!0),n=$e.current,n!==null){switch(n.tag){case 31:case 13:case 19:return na===null?_i():n.alternate===null&&Me===0&&(Me=3),n.flags&=-257,n.flags|=65536,n.lanes=t,l===Fo?n.flags|=16384:(a=n.updateQueue,a===null?n.updateQueue=new Set([l]):a.add(l),cs(e,l,t)),!1;case 22:return n.flags|=65536,l===Fo?n.flags|=16384:(a=n.updateQueue,a===null?(a={transitions:null,markerInstances:null,retryQueue:new Set([l])},n.updateQueue=a):(n=a.retryQueue,n===null?a.retryQueue=new Set([l]):n.add(l)),cs(e,l,t)),!1}throw Error(c(435,n.tag))}return cs(e,l,t),_i(),!1}if(te)return a=$e.current,a!==null?((a.flags&65536)===0&&(a.flags|=256),a.flags|=65536,a.lanes=t,l!==Vr&&(e=Error(c(422),{cause:l}),Lt(Da(e,n)))):(l!==Vr&&(a=Error(c(423),{cause:l}),Lt(Da(a,n))),e=e.current.alternate,e.flags|=65536,t&=-t,e.lanes|=t,l=Da(l,n),t=zc(e.stateNode,l,t),ec(e,t),Me!==4&&(Me=2)),!1;var o=Error(c(520),{cause:l});if(o=Da(o,n),ao===null?ao=[o]:ao.push(o),Me!==4&&(Me=2),a===null)return!0;l=Da(l,n),n=a;do{switch(n.tag){case 3:return n.flags|=65536,e=t&-t,n.lanes|=e,e=zc(n.stateNode,l,e),ec(n,e),!1;case 1:if(a=n.type,o=n.stateNode,(n.flags&128)===0&&(typeof a.getDerivedStateFromError=="function"||o!==null&&typeof o.componentDidCatch=="function"&&(Jn===null||!Jn.has(o))))return n.flags|=65536,t&=-t,n.lanes|=t,t=Ep(t),jp(t,e,n,l),ec(n,t),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var qc=Error(c(461)),Be=!1;function Ge(e,a,n,l){a.child=e===null?Td(a,null,n,l):yl(a,e.child,n,l)}function Cp(e,a,n,l,t){n=n.render;var o=a.ref;if("ref"in l){var i={};for(var s in l)s!=="ref"&&(i[s]=l[s])}else i=l;return ml(a),l=rc(e,a,n,i,o,t),s=cc(),e!==null&&!Be?(sc(e,a,t),jn(e,a,t)):(te&&s&&Zo(a),a.flags|=1,Ge(e,a,l,t),a.child)}function zp(e,a,n,l,t){if(e===null){var o=n.type;return typeof o=="function"&&!Gr(o)&&o.defaultProps===void 0&&n.compare===null?(a.tag=15,a.type=o,qp(e,a,o,l,t)):(e=Po(n.type,null,l,a,a.mode,t),e.ref=a.ref,e.return=a,a.child=e)}if(o=e.child,!_c(e,t)){var i=o.memoizedProps;if(n=n.compare,n=n!==null?n:_t,n(i,l)&&e.ref===a.ref)return jn(e,a,t)}return a.flags|=1,e=gn(o,l),e.ref=a.ref,e.return=a,a.child=e}function qp(e,a,n,l,t){if(e!==null){var o=e.memoizedProps;if(_t(o,l)&&e.ref===a.ref)if(Be=!1,a.pendingProps=l=o,_c(e,t))(e.flags&131072)!==0&&(Be=!0);else return a.lanes=e.lanes,jn(e,a,t)}return Tc(e,a,n,l,t)}function Tp(e,a,n,l){var t=l.children,o=e!==null?e.memoizedState:null;if(e===null&&a.stateNode===null&&(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((a.flags&128)!==0){if(o=o!==null?o.baseLanes|n:n,e!==null){for(l=a.child=e.child,t=0;l!==null;)t=t|l.lanes|l.childLanes,l=l.sibling;l=t&~o}else l=0,a.child=null;return Rp(e,a,o,n,l)}if((n&536870912)!==0)a.memoizedState={baseLanes:0,cachePool:null},e!==null&&Io(a,o!==null?o.cachePool:null),o!==null?Ad(a,o):nc(),Nd(a);else return l=a.lanes=536870912,Rp(e,a,o!==null?o.baseLanes|n:n,n,l)}else o!==null?(Io(a,o.cachePool),Ad(a,o),Vn(),a.memoizedState=null):(e!==null&&Io(a,null),nc(),Vn());return Ge(e,a,t,n),a.child}function Kt(e,a){return e!==null&&e.tag===22||a.stateNode!==null||(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.sibling}function Rp(e,a,n,l,t){var o=Ir();return o=o===null?null:{parent:Le._currentValue,pool:o},a.memoizedState={baseLanes:n,cachePool:o},e!==null&&Io(a,null),nc(),Nd(a),e!==null&&fl(e,a,l,!0),a.childLanes=t,null}function fi(e,a){return a=mi({mode:a.mode,children:a.children},e.mode),a.ref=e.ref,e.child=a,a.return=e,a}function Op(e,a,n){return yl(a,e.child,null,n),e=fi(a,a.pendingProps),e.flags|=2,Ta(a),a.memoizedState=null,e}function Dg(e,a,n){var l=a.pendingProps,t=(a.flags&128)!==0;if(a.flags&=-129,e===null){if(te){if(l.mode==="hidden")return e=fi(a,l),a.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Kt(null,e);if(tc(a),(e=qe)?(e=am(e,Ha),e=e!==null&&e.data==="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:Dn!==null?{id:Fa,overflow:Wa}:null,retryLane:536870912,hydrationErrors:null},n=dd(e),n.return=a,a.child=n,Pe=a,qe=null)):e=null,e===null)throw Ln(a);return a.lanes=536870912,null}return fi(a,l)}var o=e.memoizedState;if(o!==null){var i=o.dehydrated;if(tc(a),t)if(a.flags&256)a.flags&=-257,a=Op(e,a,n);else if(a.memoizedState!==null)a.child=e.child,a.flags|=128,a=null;else throw Error(c(558));else if(Be||fl(e,a,n,!1),t=(n&e.childLanes)!==0,Be||t){if(Yn.current===null){if(l=je,l!==null&&(i=mu(l,n),i!==0&&i!==o.retryLane))throw o.retryLane=i,sl(e,i),ya(l,e,i),qc;_i()}a=Op(e,a,n)}else e=o.treeContext,qe=wa(i.nextSibling),Pe=a,te=!0,Un=null,Ha=!1,e!==null&&md(a,e),a=fi(a,l),a.flags|=134221824;return a}return e=gn(e.child,{mode:l.mode,children:l.children}),e.ref=a.ref,a.child=e,e.return=a,e}function Wl(e,a){var n=a.ref;if(n===null)e!==null&&e.ref!==null&&(a.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(c(284));(e===null||e.ref!==n)&&(a.flags|=4194816)}}function Tc(e,a,n,l,t){return ml(a),n=rc(e,a,n,l,void 0,t),l=cc(),e!==null&&!Be?(sc(e,a,t),jn(e,a,t)):(te&&l&&Zo(a),a.flags|=1,Ge(e,a,n,t),a.child)}function Ap(e,a,n,l,t,o){return ml(a),a.updateQueue=null,n=Md(a,l,n,t),xd(e),l=cc(),e!==null&&!Be?(sc(e,a,o),jn(e,a,o)):(te&&l&&Zo(a),a.flags|=1,Ge(e,a,n,o),a.child)}function Np(e,a,n,l,t){if(ml(a),a.stateNode===null){var o=Pl,i=n.contextType;typeof i=="object"&&i!==null&&(o=Ie(i)),o=new n(l,o),a.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,o.updater=Cc,a.stateNode=o,o._reactInternals=a,o=a.stateNode,o.props=l,o.state=a.memoizedState,o.refs={},Fr(a),i=n.contextType,o.context=typeof i=="object"&&i!==null?Ie(i):Pl,o.state=a.memoizedState,i=n.getDerivedStateFromProps,typeof i=="function"&&(jc(a,n,i,l),o.state=a.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(i=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),i!==o.state&&Cc.enqueueReplaceState(o,o.state,null),Pt(a,l,o,t),Yt(),o.state=a.memoizedState),typeof o.componentDidMount=="function"&&(a.flags|=4194308),l=!0}else if(e===null){o=a.stateNode;var s=a.memoizedProps,p=El(n,s);o.props=p;var S=o.context,R=n.contextType;i=Pl,typeof R=="object"&&R!==null&&(i=Ie(R));var x=n.getDerivedStateFromProps;R=typeof x=="function"||typeof o.getSnapshotBeforeUpdate=="function",s=a.pendingProps!==s,R||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(s||S!==i)&&gp(a,o,l,i),wn=!1;var h=a.memoizedState;o.state=h,Pt(a,l,o,t),Yt(),S=a.memoizedState,s||h!==S||wn?(typeof x=="function"&&(jc(a,n,x,l),S=a.memoizedState),(p=wn||vp(a,n,p,l,h,S,i))?(R||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(a.flags|=4194308)):(typeof o.componentDidMount=="function"&&(a.flags|=4194308),a.memoizedProps=l,a.memoizedState=S),o.props=l,o.state=S,o.context=i,l=p):(typeof o.componentDidMount=="function"&&(a.flags|=4194308),l=!1)}else{o=a.stateNode,Wr(e,a),i=a.memoizedProps,R=El(n,i),o.props=R,x=a.pendingProps,h=o.context,S=n.contextType,p=Pl,typeof S=="object"&&S!==null&&(p=Ie(S)),s=n.getDerivedStateFromProps,(S=typeof s=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(i!==x||h!==p)&&gp(a,o,l,p),wn=!1,h=a.memoizedState,o.state=h,Pt(a,l,o,t),Yt();var q=a.memoizedState;i!==x||h!==q||wn||e!==null&&e.dependencies!==null&&Ko(e.dependencies)?(typeof s=="function"&&(jc(a,n,s,l),q=a.memoizedState),(R=wn||vp(a,n,R,l,h,q,p)||e!==null&&e.dependencies!==null&&Ko(e.dependencies))?(S||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(l,q,p),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(l,q,p)),typeof o.componentDidUpdate=="function"&&(a.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(a.flags|=1024)):(typeof o.componentDidUpdate!="function"||i===e.memoizedProps&&h===e.memoizedState||(a.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&h===e.memoizedState||(a.flags|=1024),a.memoizedProps=l,a.memoizedState=q),o.props=l,o.state=q,o.context=p,l=R):(typeof o.componentDidUpdate!="function"||i===e.memoizedProps&&h===e.memoizedState||(a.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||i===e.memoizedProps&&h===e.memoizedState||(a.flags|=1024),l=!1)}return o=l,Wl(e,a),l=(a.flags&128)!==0,o||l?(o=a.stateNode,n=l&&typeof n.getDerivedStateFromError!="function"?null:o.render(),a.flags|=1,e!==null&&l?(a.child=yl(a,e.child,null,t),a.child=yl(a,null,n,t)):Ge(e,a,n,t),a.memoizedState=o.state,e=a.child):e=jn(e,a,t),e}function xp(e,a,n,l){return dl(),a.flags|=256,Ge(e,a,n,l),a.child}var Rc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Oc(e){return{baseLanes:e,cachePool:Sd()}}function Ac(e,a,n){return e=e!==null?e.childLanes&~n:0,a&&(e|=Aa),e}function Mp(e,a,n){var l=a.pendingProps,t=!1,o=(a.flags&128)!==0,i;if((i=o)||(i=e!==null&&e.memoizedState===null?!1:(Fe.current&2)!==0),i&&(t=!0,a.flags&=-129),i=(a.flags&32)!==0,a.flags&=-33,e===null){if(te){if(t?Pn(a):Vn(),(e=qe)?(e=am(e,Ha),e=e!==null&&e.data!=="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:Dn!==null?{id:Fa,overflow:Wa}:null,retryLane:536870912,hydrationErrors:null},n=dd(e),n.return=a,a.child=n,Pe=a,qe=null)):e=null,e===null)throw Ln(a);return Os(e)?a.lanes=32:a.lanes=536870912,null}return o=l.children,l=l.fallback,t?(Vn(),t=a.mode,o=mi({mode:"hidden",children:o},t),l=ul(l,t,n,null),o.return=a,l.return=a,o.sibling=l,a.child=o,l=a.child,l.memoizedState=Oc(n),l.childLanes=Ac(e,i,n),a.memoizedState=Rc,Kt(null,l)):(Pn(a),Nc(a,o))}var s=e.memoizedState;if(s!==null){var p=s.dehydrated;if(p!==null)return Ug(e,a,o,i,l,p,s,n)}return t?(Vn(),t=l.fallback,o=a.mode,s=e.child,p=s.sibling,l=gn(s,{mode:"hidden",children:l.children}),l.subtreeFlags=s.subtreeFlags&1206910976,p!==null?t=gn(p,t):(t=ul(t,o,n,null),t.flags|=2),t.return=a,l.return=a,l.sibling=t,a.child=l,Kt(null,l),l=a.child,t=e.child.memoizedState,t===null?t=Oc(n):(o=t.cachePool,o!==null?(s=Le._currentValue,o=o.parent!==s?{parent:s,pool:s}:o):o=Sd(),t={baseLanes:t.baseLanes|n,cachePool:o}),l.memoizedState=t,l.childLanes=Ac(e,i,n),a.memoizedState=Rc,Kt(e.child,l)):(Pn(a),n=e.child,e=n.sibling,n=gn(n,{mode:"visible",children:l.children}),n.return=a,n.sibling=null,e!==null&&(i=a.deletions,i===null?(a.deletions=[e],a.flags|=16):i.push(e)),a.child=n,a.memoizedState=null,n)}function Nc(e,a){return a=mi({mode:"visible",children:a},e.mode),a.return=e,e.child=a}function mi(e,a){return e=va(22,e,null,a),e.lanes=0,e}function vi(e,a,n){return yl(a,e.child,null,n),e=Nc(a,a.pendingProps.children),e.flags|=2,a.memoizedState=null,e}function Ug(e,a,n,l,t,o,i,s){if(n)return a.flags&256?(Pn(a),a.flags&=-257,vi(e,a,s)):a.memoizedState!==null?(Vn(),a.child=e.child,a.flags|=128,null):(Vn(),o=t.fallback,i=a.mode,t=mi({mode:"visible",children:t.children},i),o=ul(o,i,s,null),o.flags|=2,t.return=a,o.return=a,t.sibling=o,a.child=t,yl(a,e.child,null,s),t=a.child,t.memoizedState=Oc(s),t.childLanes=Ac(e,l,s),a.memoizedState=Rc,Kt(null,t));if(Pn(a),Os(o)){if(l=o.nextSibling&&o.nextSibling.dataset,l)var p=l.dgst;return l=p,l!==""&&(t=Error(c(419)),t.stack="",t.digest=l,Lt({value:t,source:null,stack:null})),vi(e,a,s)}if(Be||fl(e,a,s,!1),l=(s&e.childLanes)!==0,Be||l){if(Yn.current!==null)return vi(e,a,s);if(l=je,l!==null&&(t=mu(l,s),t!==0&&t!==i.retryLane))throw i.retryLane=t,sl(e,t),ya(l,e,t),qc;return Rs(o)||_i(),vi(e,a,s)}return Rs(o)?(a.flags|=192,a.child=e.child,null):(e=i.treeContext,qe=wa(o.nextSibling),Pe=a,te=!0,Un=null,Ha=!1,e!==null&&md(a,e),a=Nc(a,t.children),a.flags|=134221824,a)}function _p(e,a,n){e.lanes|=a;var l=e.alternate;l!==null&&(l.lanes|=a),ko(e.return,a,n)}function Dp(e){for(var a=null;e!==null;){var n=e.alternate;n!==null&&ni(n)===null&&(a=e),e=e.sibling}return a}function gi(e,a,n,l,t,o){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:a,rendering:null,renderingStartTime:0,last:l,tail:n,tailMode:t,treeForkCount:o}:(i.isBackwards=a,i.rendering=null,i.renderingStartTime=0,i.last=l,i.tail=n,i.tailMode=t,i.treeForkCount=o)}function xc(e){var a=e.child;for(e.child=null;a!==null;){var n=a.sibling;a.sibling=e.child,e.child=a,a=n}}function Mc(e,a,n){var l=a.pendingProps,t=l.revealOrder,o=l.tail;l=l.children;var i=Fe.current;if(a.flags&128)return Vt(a,i),null;var s=(i&2)!==0;if(s?(i=i&1|2,a.flags|=128):i&=1,Vt(a,i),t==="backwards"&&e!==null?(xc(e),Ge(e,a,l,n),xc(e)):Ge(e,a,l,n),l=te?Ut:0,!s&&e!==null&&(e.flags&128)!==0)e:for(e=a.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&_p(e,n,a);else if(e.tag===19)_p(e,n,a);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break e;for(;e.sibling===null;){if(e.return===null||e.return===a)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(t){case"backwards":n=Dp(a.child),n===null?(t=a.child,a.child=null):(t=n.sibling,n.sibling=null,xc(a)),gi(a,!0,t,null,o,l);break;case"unstable_legacy-backwards":for(n=null,t=a.child,a.child=null;t!==null;){if(e=t.alternate,e!==null&&ni(e)===null){a.child=t;break}e=t.sibling,t.sibling=n,n=t,t=e}gi(a,!0,n,null,o,l);break;case"together":gi(a,!1,null,null,void 0,l);break;case"independent":a.memoizedState=null;break;default:n=Dp(a.child),n===null?(t=a.child,a.child=null):(t=n.sibling,n.sibling=null),gi(a,!1,t,n,o,l)}return a.child}function Up(e,a,n){var l=a.pendingProps;return Hn(a,a.type,l.value),Ge(e,a,l.children,n),a.child}function jn(e,a,n){if(e!==null&&(a.dependencies=e.dependencies),Kn|=a.lanes,(n&a.childLanes)===0)if(e!==null){if(fl(e,a,n,!1),(n&a.childLanes)===0)return null}else return null;if(e!==null&&a.child!==e.child)throw Error(c(153));if(a.child!==null){for(e=a.child,n=gn(e,e.pendingProps),a.child=n,n.return=a;e.sibling!==null;)e=e.sibling,n=n.sibling=gn(e,e.pendingProps),n.return=a;n.sibling=null}return a.child}function _c(e,a){return(e.lanes&a)!==0?!0:(e=e.dependencies,!!(e!==null&&Ko(e)))}function Lg(e,a,n){switch(a.tag){case 3:Eo(a,a.stateNode.containerInfo),Hn(a,Le,e.memoizedState.cache),dl();break;case 27:case 5:ir(a);break;case 4:Eo(a,a.stateNode.containerInfo);break;case 10:Hn(a,a.type,a.memoizedProps.value);break;case 31:if(a.memoizedState!==null)return a.flags|=128,tc(a),null;break;case 13:var l=a.memoizedState;if(l!==null){if(l.dehydrated!==null)return Pn(a),a.flags|=128,null;l=fl(e,a,n,!1);var t=a.child.childLanes;return l||(n&t)!==0?Mp(e,a,n):(Pn(a),e=jn(e,a,n),e!==null?e.sibling:null)}Pn(a);break;case 19:if(a.flags&128)return Mc(e,a,n);if(t=(e.flags&128)!==0,l=(n&a.childLanes)!==0,l||(fl(e,a,n,!1),l=(n&a.childLanes)!==0),t){if(l)return Mc(e,a,n);a.flags|=128}if(t=a.memoizedState,t!==null&&(t.rendering=null,t.tail=null,t.lastEffect=null),Vt(a,Fe.current),l)break;return null;case 22:return a.lanes=0,Tp(e,a,n,a.pendingProps);case 24:Hn(a,Le,e.memoizedState.cache)}return jn(e,a,n)}function Lp(e,a,n){if(e!==null)if(e.memoizedProps!==a.pendingProps)Be=!0;else{if(!_c(e,n)&&(a.flags&128)===0)return Be=!1,Lg(e,a,n);Be=(e.flags&131072)!==0}else Be=!1,te&&(a.flags&1048576)!==0&&fd(a,Ut,a.index);switch(a.lanes=0,a.tag){case 16:e:{var l=a.pendingProps;if(e=bl(a.elementType),a.type=e,typeof e=="function")Gr(e)?(l=El(e,l),a.tag=1,a=Np(null,a,e,l,n)):(a.tag=0,a=Tc(null,a,e,l,n));else{if(e!=null){var t=e.$$typeof;if(t===L){a.tag=11,a=Cp(null,a,e,l,n);break e}else if(t===V){a.tag=14,a=zp(null,a,e,l,n);break e}else if(t===Ue){a.tag=10,a.type=e,a=Up(null,a,n);break e}}throw a=W(e)||e,Error(c(306,a,""))}}return a;case 0:return Tc(e,a,a.type,a.pendingProps,n);case 1:return l=a.type,t=El(l,a.pendingProps),Np(e,a,l,t,n);case 3:e:{if(Eo(a,a.stateNode.containerInfo),e===null)throw Error(c(387));l=a.pendingProps;var o=a.memoizedState;t=o.element,Wr(e,a),Pt(a,l,null,n);var i=a.memoizedState;if(l=i.cache,Hn(a,Le,l),l!==o.cache&&kr(a,[Le],n,!0),Yt(),l=i.element,o.isDehydrated)if(o={element:l,isDehydrated:!1,cache:i.cache},a.updateQueue.baseState=o,a.memoizedState=o,a.flags&256){a=xp(e,a,l,n);break e}else if(l!==t){t=Da(Error(c(424)),a),Lt(t),a=xp(e,a,l,n);break e}else{switch(e=a.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(qe=wa(e.firstChild),Pe=a,te=!0,Un=null,Ha=!0,n=Td(a,null,l,n),a.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(dl(),l===t){a=jn(e,a,n);break e}Ge(e,a,l,n)}a=a.child}return a;case 26:return Wl(e,a),e===null?(n=cm(a.type,null,a.pendingProps,null))?a.memoizedState=n:te||(a.stateNode=Qf(a.type,a.pendingProps,An.current,a)):a.memoizedState=cm(a.type,e.memoizedProps,a.pendingProps,e.memoizedState),null;case 27:return ir(a),e===null&&te&&(l=a.stateNode=tm(a.type,a.pendingProps,An.current),Pe=a,Ha=!0,t=qe,Fn(a.type)?(As=t,qe=wa(l.firstChild)):qe=t),Ge(e,a,a.pendingProps.children,n),Wl(e,a),e===null&&(a.flags|=4194304),a.child;case 5:return e===null&&te&&((t=l=qe)&&(l=Nb(l,a.type,a.pendingProps,Ha),l!==null?(a.stateNode=l,Pe=a,qe=wa(l.firstChild),Ha=!1,t=!0):t=!1),t||Ln(a)),ir(a),t=a.type,o=a.pendingProps,i=e!==null?e.memoizedProps:null,l=o.children,Ss(t,o)?l=null:i!==null&&Ss(t,i)&&(a.flags|=32),a.memoizedState!==null&&(t=rc(e,a,qg,null,null,n),bt._currentValue=t),Wl(e,a),Ge(e,a,l,n),a.child;case 6:return e===null&&te&&((e=n=qe)&&(n=xb(n,a.pendingProps,Ha),n!==null?(a.stateNode=n,Pe=a,qe=null,e=!0):e=!1),e||Ln(a)),null;case 13:return Mp(e,a,n);case 4:return Eo(a,a.stateNode.containerInfo),l=a.pendingProps,e===null?a.child=yl(a,null,l,n):Ge(e,a,l,n),a.child;case 11:return Cp(e,a,a.type,a.pendingProps,n);case 7:return l=a.pendingProps,Wl(e,a),Ge(e,a,l,n),a.child;case 8:return Ge(e,a,a.pendingProps.children,n),a.child;case 12:return Ge(e,a,a.pendingProps.children,n),a.child;case 10:return Up(e,a,n);case 9:return t=a.type._context,l=a.pendingProps.children,ml(a),t=Ie(t),l=l(t),a.flags|=1,Ge(e,a,l,n),a.child;case 14:return zp(e,a,a.type,a.pendingProps,n);case 15:return qp(e,a,a.type,a.pendingProps,n);case 19:return Mc(e,a,n);case 31:return Dg(e,a,n);case 22:return Tp(e,a,n,a.pendingProps);case 24:return ml(a),l=Ie(Le),e===null?(t=Ir(),t===null&&(t=je,o=Kr(),t.pooledCache=o,o.refCount++,o!==null&&(t.pooledCacheLanes|=n),t=o),a.memoizedState={parent:l,cache:t},Fr(a),Hn(a,Le,t)):((e.lanes&n)!==0&&(Wr(e,a),Pt(a,null,null,n),Yt()),t=e.memoizedState,o=a.memoizedState,t.parent!==l?(t={parent:l,cache:l},a.memoizedState=t,a.lanes===0&&(a.memoizedState=a.updateQueue.baseState=t),Hn(a,Le,l)):(l=o.cache,Hn(a,Le,l),l!==t.cache&&kr(a,[Le],n,!0))),Ge(e,a,a.pendingProps.children,n),a.child;case 30:return a.stateNode===null&&(a.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=a.pendingProps,l.name!=null&&l.name!=="auto"?a.flags|=e===null?18882560:18874368:te&&Zo(a),e!==null&&e.memoizedProps.name!==l.name?a.flags|=4194816:Wl(e,a),Ge(e,a,l.children,n),a.child;case 29:throw a.pendingProps}throw Error(c(156,a.tag))}function Cn(e){e.flags|=4}function Dc(e,a,n,l,t){var o;if((o=(e.mode&32)!==0)&&(o=n===null?pm(a,l):pm(a,l)&&(l.src!==n.src||l.srcSet!==n.srcSet)),o){if(e.flags|=16777216,(t&335544128)===t)if(e.stateNode.complete)e.flags|=8192;else if(hf())e.flags|=8192;else throw hl=Fo,$r}else e.flags&=-16777217}function Hp(e,a){if(a.type!=="stylesheet"||(a.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!fm(a))if(hf())e.flags|=8192;else throw hl=Fo,$r}function bi(e,a){a!==null&&(e.flags|=4),e.flags&16384&&(a=e.tag!==22?du():536870912,e.lanes|=a,tt|=a)}function Jt(e,a){if(!te)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,l=null;n!==null;)n.alternate!==null&&(l=n),n=n.sibling;l===null?a||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null;break;default:for(a=e.tail,n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?e.tail=null:n.sibling=null}}function Te(e){var a=e.alternate!==null&&e.alternate.child===e.child,n=0,l=0;if(a)for(var t=e.child;t!==null;)n|=t.lanes|t.childLanes,l|=t.subtreeFlags&1206910976,l|=t.flags&1206910976,t.return=e,t=t.sibling;else for(t=e.child;t!==null;)n|=t.lanes|t.childLanes,l|=t.subtreeFlags,l|=t.flags,t.return=e,t=t.sibling;return e.subtreeFlags|=l,e.childLanes=n,a}function Hg(e,a,n){var l=a.pendingProps;switch(Pr(a),a.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Te(a),null;case 1:return Te(a),null;case 3:return n=a.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),a.memoizedState.cache!==l&&(a.flags|=2048),yn(Le),Nl(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Xl(a)?Cn(a):e===null||e.memoizedState.isDehydrated&&(a.flags&256)===0||(a.flags|=1024,Zr())),Te(a),null;case 26:var t=a.type,o=a.memoizedState;return e===null?(Cn(a),o!==null?(Te(a),Hp(a,o)):(Te(a),Dc(a,t,null,l,n))):o?o!==e.memoizedState?(Cn(a),Te(a),Hp(a,o)):(Te(a),a.flags&=-16777217):(e=e.memoizedProps,e!==l&&Cn(a),Te(a),Dc(a,t,e,l,n)),null;case 27:if(jo(a),n=An.current,t=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==l&&Cn(a);else{if(!l){if(a.stateNode===null)throw Error(c(166));return Te(a),a.subtreeFlags&=-33554433,null}e=Ia.current,Xl(a)?vd(a):(e=tm(t,l,n),a.stateNode=e,Cn(a))}return Te(a),a.subtreeFlags&=-33554433,null;case 5:if(jo(a),t=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==l&&Cn(a);else{if(!l){if(a.stateNode===null)throw Error(c(166));return Te(a),a.subtreeFlags&=-33554433,null}if(o=Ia.current,Xl(a))vd(a);else{var i=io(An.current);switch(o){case 1:o=i.createElementNS("http://www.w3.org/2000/svg",t);break;case 2:o=i.createElementNS("http://www.w3.org/1998/Math/MathML",t);break;default:switch(t){case"svg":o=i.createElementNS("http://www.w3.org/2000/svg",t);break;case"math":o=i.createElementNS("http://www.w3.org/1998/Math/MathML",t);break;case"script":o=i.createElement("div"),o.innerHTML="<script><\/script>",o=o.removeChild(o.firstChild);break;case"select":o=typeof l.is=="string"?i.createElement("select",{is:l.is}):i.createElement("select"),l.multiple?o.multiple=!0:l.size&&(o.size=l.size);break;default:o=typeof l.is=="string"?i.createElement(t,{is:l.is}):i.createElement(t)}}o[Je]=a,o[ma]=l;e:for(i=a.child;i!==null;){if(i.tag===5||i.tag===6)o.appendChild(i.stateNode);else if(i.tag!==4&&i.tag!==27&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===a)break e;for(;i.sibling===null;){if(i.return===null||i.return===a)break e;i=i.return}i.sibling.return=i.return,i=i.sibling}a.stateNode=o;e:switch(ea(o,t,l),t){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}l&&Cn(a)}}return Te(a),a.subtreeFlags&=-33554433,Dc(a,a.type,e===null?null:e.memoizedProps,a.pendingProps,n),null;case 6:if(e&&a.stateNode!=null)e.memoizedProps!==l&&Cn(a);else{if(typeof l!="string"&&a.stateNode===null)throw Error(c(166));if(e=An.current,Xl(a)){if(e=a.stateNode,n=a.memoizedProps,l=null,t=Pe,t!==null)switch(t.tag){case 27:case 5:l=t.memoizedProps}e[Je]=a,e=!!(e.nodeValue===n||l!==null&&l.suppressHydrationWarning===!0||Hf(e.nodeValue,n)),e||Ln(a,!0)}else e=io(e).createTextNode(l),e[Je]=a,a.stateNode=e}return Te(a),null;case 31:if(n=a.memoizedState,e===null||e.memoizedState!==null){if(l=Xl(a),n!==null){if(e===null){if(!l)throw Error(c(318));if(e=a.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(c(557));e[Je]=a}else dl(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;Te(a),e=!1}else n=Zr(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return a.flags&256?(Ta(a),a):(Ta(a),null);if((a.flags&128)!==0)throw Error(c(558))}return Te(a),null;case 13:if(l=a.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(t=Xl(a),l!==null&&l.dehydrated!==null){if(e===null){if(!t)throw Error(c(318));if(t=a.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(c(317));t[Je]=a}else dl(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;Te(a),t=!1}else t=Zr(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=t),t=!0;if(!t)return a.flags&256?(Ta(a),a):(Ta(a),null)}return Ta(a),(a.flags&128)!==0?(a.lanes=n,a):(n=l!==null,e=e!==null&&e.memoizedState!==null,n&&(l=a.child,t=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(t=l.alternate.memoizedState.cachePool.pool),o=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(o=l.memoizedState.cachePool.pool),o!==t&&(l.flags|=2048)),n!==e&&n&&(a.child.flags|=8192),bi(a,a.updateQueue),Te(a),null);case 4:return Nl(),e===null&&vs(a.stateNode.containerInfo),a.flags|=67108864,Te(a),null;case 10:return yn(a.type),Te(a),null;case 19:if(oc(a),l=a.memoizedState,l===null)return Te(a),null;if(t=(a.flags&128)!==0,o=l.rendering,o===null)if(t)Jt(l,!1);else{if(Me!==0||e!==null&&(e.flags&128)!==0)for(e=a.child;e!==null;){if(o=ni(e),o!==null){for(a.flags|=128,Jt(l,!1),e=o.updateQueue,a.updateQueue=e,bi(a,e),a.subtreeFlags=0,e=n,n=a.child;n!==null;)ud(n,e),n=n.sibling;return Vt(a,Fe.current&1|2),te&&bn(a,l.treeForkCount),a.child}e=e.sibling}l.tail!==null&&Ea()>Ai&&(a.flags|=128,t=!0,Jt(l,!1),a.lanes=4194304)}else{if(!t)if(e=ni(o),e!==null){if(a.flags|=128,t=!0,e=e.updateQueue,a.updateQueue=e,bi(a,e),Jt(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!o.alternate&&!te)return Te(a),null}else 2*Ea()-l.renderingStartTime>Ai&&n!==536870912&&(a.flags|=128,t=!0,Jt(l,!1),a.lanes=4194304);l.isBackwards?(o.sibling=a.child,a.child=o):(e=l.last,e!==null?e.sibling=o:a.child=o,l.last=o)}if(l.tail!==null){e=l.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return l.rendering=e,l.tail=e.sibling,l.renderingStartTime=Ea(),e.sibling=null,o=Fe.current,o=t?o&1|2:o&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!n||te?Vt(a,o):(n=o,ze($e,a),ze(Fe,n),na===null&&(na=a)),te&&bn(a,l.treeForkCount),e}return Te(a),null;case 22:case 23:return Ta(a),lc(),l=a.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(a.flags|=8192):l&&(a.flags|=8192),l?(n&536870912)!==0&&(a.flags&128)===0&&(Te(a),a.subtreeFlags&6&&(a.flags|=8192)):Te(a),n=a.updateQueue,n!==null&&bi(a,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),l=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(l=a.memoizedState.cachePool.pool),l!==n&&(a.flags|=2048),e!==null&&Ke(gl),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),a.memoizedState.cache!==n&&(a.flags|=2048),yn(Le),Te(a),null;case 25:return null;case 30:return a.flags|=33554432,Te(a),null}throw Error(c(156,a.tag))}function Bg(e,a){switch(Pr(a),a.tag){case 1:return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 3:return yn(Le),Nl(),e=a.flags,(e&65536)!==0&&(e&128)===0?(a.flags=e&-65537|128,a):null;case 26:case 27:case 5:return jo(a),null;case 31:if(a.memoizedState!==null){if(Ta(a),a.alternate===null)throw Error(c(340));dl()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 13:if(Ta(a),e=a.memoizedState,e!==null&&e.dehydrated!==null){if(a.alternate===null)throw Error(c(340));dl()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 19:return oc(a),e=a.flags,e&65536?(a.flags=e&-65537|128,e=a.memoizedState,e!==null&&(e.rendering=null,e.tail=null),a.flags|=4,a):null;case 4:return Nl(),null;case 10:return yn(a.type),null;case 22:case 23:return Ta(a),lc(),e!==null&&Ke(gl),e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 24:return yn(Le),null;case 25:return null;default:return null}}function Bp(e,a){switch(Pr(a),a.tag){case 3:yn(Le),Nl();break;case 26:case 27:case 5:jo(a);break;case 4:Nl();break;case 31:a.memoizedState!==null&&Ta(a);break;case 13:Ta(a);break;case 19:oc(a);break;case 10:yn(a.type);break;case 22:case 23:Ta(a),lc(),e!==null&&Ke(gl);break;case 24:yn(Le)}}function It(e,a){try{var n=a.updateQueue,l=n!==null?n.lastEffect:null;if(l!==null){var t=l.next;n=t;do{if((n.tag&e)===e){l=void 0;var o=n.create,i=n.inst;l=o(),i.destroy=l}n=n.next}while(n!==t)}}catch(s){ye(a,a.return,s)}}function Zn(e,a,n){try{var l=a.updateQueue,t=l!==null?l.lastEffect:null;if(t!==null){var o=t.next;l=o;do{if((l.tag&e)===e){var i=l.inst,s=i.destroy;if(s!==void 0){i.destroy=void 0,t=a;var p=n,S=s;try{S()}catch(R){ye(t,p,R)}}}l=l.next}while(l!==o)}}catch(R){ye(a,a.return,R)}}function wp(e){var a=e.updateQueue;if(a!==null){var n=e.stateNode;try{Od(a,n)}catch(l){ye(e,e.return,l)}}}function Gp(e,a,n){n.props=El(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(l){ye(e,a,l)}}function en(e,a){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:var t=e.stateNode,o=mn(e.memoizedProps,t);(t.ref===null||t.ref.name!==o)&&(t.ref=Kf(o)),l=t.ref;break;case 7:if(e.stateNode===null){var i=new xa(e);z(e.child,!1,Ob,i,void 0,void 0),e.stateNode=i}l=e.stateNode;break;default:l=e.stateNode}typeof n=="function"?e.refCleanup=n(l):n.current=l}}catch(s){ye(e,a,s)}}function We(e,a){var n=e.ref,l=e.refCleanup;if(n!==null)if(typeof l=="function")try{l()}catch(t){ye(e,a,t)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(t){ye(e,a,t)}else n.current=null}function hi(e,a){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&a!==null)for(var n=0;n<a.length;n++)em(e.stateNode,a[n])}function Qp(e){for(var a=e.return;a!==null&&(Lc(a)&&em(e.stateNode,a.stateNode),!Uc(a));)a=a.return}function $t(e){for(var a=e.return;a!==null&&(Lc(a)&&Ab(e.stateNode,a.stateNode),!Uc(a));)a=a.return}function Uc(e){return e.tag===5||e.tag===3||e.tag===27}function Lc(e){return e&&e.tag===7&&e.stateNode!==null}function Hc(e){var a=e.type,n=e.memoizedProps,l=e.stateNode;try{e:switch(a){case"button":case"input":case"select":case"textarea":n.autoFocus&&l.focus();break e;case"img":n.src?l.src=n.src:n.srcSet&&(l.srcset=n.srcSet)}}catch(t){ye(e,e.return,t)}}function Bc(e,a,n){try{var l=e.stateNode;ub(l,e.type,n,a),l[ma]=a}catch(t){ye(e,e.return,t)}}function Yp(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Fn(e.type)||e.tag===4}function wc(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Yp(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Fn(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Gc(e,a,n,l){var t=e.tag;if(t===5||t===6)t=e.stateNode,a?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(t,a):(a=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,a.appendChild(t),n=n._reactRootContainer,n!=null||a.onclick!==null||(a.onclick=$a)),hi(e,l),de=!0;else if(t!==4&&(t===27&&(hi(e,l),l=null,Fn(e.type)&&(n=e.stateNode,a=null)),e=e.child,e!==null))for(Gc(e,a,n,l),e=e.sibling;e!==null;)Gc(e,a,n,l),e=e.sibling}function yi(e,a,n,l){var t=e.tag;if(t===5||t===6)t=e.stateNode,a?n.insertBefore(t,a):n.appendChild(t),hi(e,l),de=!0;else if(t!==4&&(t===27&&(hi(e,l),l=null,Fn(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(yi(e,a,n,l),e=e.sibling;e!==null;)yi(e,a,n,l),e=e.sibling}function Pp(e){var a=e.stateNode,n=e.memoizedProps;try{for(var l=e.type,t=a.attributes;t.length;)a.removeAttributeNode(t[0]);ea(a,l,n),a[Je]=e,a[ma]=n}catch(o){ye(e,e.return,o)}}var Si=!1,Ra=null;function Vp(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Si=!0)}var an=null;function Zp(){var e=an;return an=null,e}var ga=0;function et(e,a,n,l,t){return ga=0,Xp(e.child,a,n,l,t)}function Xp(e,a,n,l,t){for(var o=!1;e!==null;){if(e.tag===5){var i=e.stateNode;if(l!==null){var s=Cs(i);l.push(s),s.view&&(o=!0)}else o||Cs(i).view&&(o=!0);Si=!0,Xf(i,ga===0?a:a+"_"+ga,n),ga++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||Xp(e.child,a,n,l,t)&&(o=!0));e=e.sibling}return o}function nn(e,a){for(;e!==null;)e.tag===5?kf(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&a||nn(e.child,a)),e=e.sibling}function Ei(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Ei(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var a=e.memoizedProps;if(a.name==null||a.name==="auto")throw Error(c(544));var n=a.name;a=vn(a.default,a.share),a!=="none"&&(et(e,n,a,null,!1)||nn(e.child,!1))}e=e.sibling}}function Qc(e,a){if(e.tag===30){var n=e.stateNode,l=e.memoizedProps,t=mn(l,n),o=vn(l.default,n.paired?l.share:l.enter);o!=="none"?et(e,t,o,null,!1)?(Ei(e),n.paired||a||ct(e,l.onEnter)):nn(e.child,!1):Ei(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Qc(e,a),e=e.sibling;else Ei(e)}function Yc(e){if(Ra!==null&&Ra.size!==0){var a=Ra;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,l=n.name;if(l!=null&&l!=="auto"){var t=a.get(l);if(t!==void 0){var o=vn(n.default,n.share);if(o!=="none"&&(et(e,l,o,null,!1)?(o=e.stateNode,t.paired=o,o.paired=t,ct(e,n.onShare)):nn(e.child,!1)),a.delete(l),a.size===0)break}}}Yc(e)}e=e.sibling}}}function Pc(e){if(e.tag===30){var a=e.memoizedProps,n=mn(a,e.stateNode),l=Ra!==null?Ra.get(n):void 0,t=vn(a.default,l!==void 0?a.share:a.exit);t!=="none"&&(et(e,n,t,null,!1)?l!==void 0?(t=e.stateNode,l.paired=t,t.paired=l,Ra.delete(n),ct(e,a.onShare)):ct(e,a.onExit):nn(e.child,!1)),Ra!==null&&Yc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Pc(e),e=e.sibling;else Ra!==null&&Yc(e)}function kp(e){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,n=mn(a,e.stateNode);a=vn(a.default,a.update),e.flags&=-5,a!=="none"&&et(e,n,a,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&kp(e);e=e.sibling}}function Vc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.stateNode;a.paired!==null&&(a.paired=null,nn(e.child,!1))}Vc(e)}e=e.sibling}}function ji(e){if(e.tag===30)e.stateNode.paired=null,nn(e.child,!1),Vc(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)ji(e),e=e.sibling;else Vc(e)}function Kp(e){for(e=e.child;e!==null;)e.tag===30?nn(e.child,!1):(e.subtreeFlags&33554432)!==0&&Kp(e),e=e.sibling}function Zc(e,a,n,l,t,o,i){for(var s=!1;a!==null;){if(a.tag===5){var p=a.stateNode;if(o!==null&&ga<o.length){var S=o[ga],R=Cs(p);(S.view||R.view)&&(s=!0);var x;if(x=(e.flags&4)===0)if(R.clip)x=!0;else{x=S.rect;var h=R.rect;x=x.y!==h.y||x.x!==h.x||x.height!==h.height||x.width!==h.width}x&&(e.flags|=4),R.abs?R=!S.abs:(S=S.rect,R=R.rect,R=S.height!==R.height||S.width!==R.width),R&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&Xf(p,ga===0?n:n+"_"+ga,t),s&&(e.flags&4)!==0||(an===null&&(an=[]),an.push(p,ga===0?l:l+"_"+ga,a.memoizedProps)),ga++}else(a.tag!==22||a.memoizedState===null)&&(a.tag===30&&i?e.flags|=a.flags&32:Zc(e,a.child,n,l,t,o,i)&&(s=!0));a=a.sibling}return s}function Jp(e,a){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,l=e.stateNode,t=mn(n,l),o=vn(n.default,n.update),i;i=e.memoizedState,e.memoizedState=null,l=e;var s=e.child;ga=0,t=Zc(l,s,t,t,o,i,!1),(e.flags&4)!==0&&t&&ct(e,n.onUpdate)}else(e.subtreeFlags&33554432)!==0&&Jp(e);e=e.sibling}}var Ve=!1,ve=!1,ln=!1,Xc=!1,Ip=typeof WeakSet=="function"?WeakSet:Set,Ze=null,tn=!1,Ft=!1,Ci=!1,kc=!1;function wg(e,a,n){if(e=e.containerInfo,hs=ht,e=ed(e),_r(e)){if("selectionStart"in e)var l={start:e.selectionStart,end:e.selectionEnd};else e:{l=(l=e.ownerDocument)&&l.defaultView||window;var t=l.getSelection&&l.getSelection();if(t&&t.rangeCount!==0){l=t.anchorNode;var o=t.anchorOffset,i=t.focusNode;t=t.focusOffset;try{l.nodeType,i.nodeType}catch{l=null;break e}var s=0,p=-1,S=-1,R=0,x=0,h=e,q=null;a:for(;;){for(var D;h!==l||o!==0&&h.nodeType!==3||(p=s+o),h!==i||t!==0&&h.nodeType!==3||(S=s+t),h.nodeType===3&&(s+=h.nodeValue.length),(D=h.firstChild)!==null;)q=h,h=D;for(;;){if(h===e)break a;if(q===l&&++R===o&&(p=s),q===i&&++x===t&&(S=s),(D=h.nextSibling)!==null)break;h=q,q=h.parentNode}h=D}l=p===-1||S===-1?null:{start:p,end:S}}else l=null}l=l||{start:0,end:0}}else l=null;for(ys={focusedElem:e,selectionRange:l},ht=!1,n=(n&335544064)===n,Ze=a,a=n?9270:1024;Ze!==null;){if(e=Ze,n&&(l=e.deletions,l!==null))for(o=0;o<l.length;o++)n&&Pc(l[o]);if(e.alternate===null&&(e.flags&2)!==0)n&&Vp(e),zi(n);else{if(e.tag===22){if(l=e.alternate,e.memoizedState!==null){l!==null&&l.memoizedState===null&&n&&Pc(l),zi(n);continue}else if(l!==null&&l.memoizedState!==null){n&&Vp(e),zi(n);continue}}l=e.child,(e.subtreeFlags&a)!==0&&l!==null?(l.return=e,Ze=l):(n&&kp(e),zi(n))}}Ra=null}function zi(e){for(;Ze!==null;){var a=Ze,n=e,l=a.alternate,t=a.flags;switch(a.tag){case 0:case 11:case 15:break;case 1:if((t&1024)!==0&&l!==null){n=void 0,t=l.memoizedProps,l=l.memoizedState;var o=a.stateNode;try{var i=El(a.type,t);n=o.getSnapshotBeforeUpdate(i,l),o.__reactInternalSnapshotBeforeUpdate=n}catch(s){ye(a,a.return,s)}}break;case 3:if((t&1024)!==0){if(l=a.stateNode.containerInfo,n=l.nodeType,n===9)Ts(l);else if(n===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":Ts(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&l!==null&&(n=mn(l.memoizedProps,l.stateNode),t=a.memoizedProps,t=vn(t.default,t.update),t!=="none"&&et(l,n,t,l.memoizedState=[],!0));break;default:if((t&1024)!==0)throw Error(c(163))}if(l=a.sibling,l!==null){l.return=a.return,Ze=l;break}Ze=a.return}}function $p(e,a,n){var l=n.flags;switch(n.tag){case 0:case 11:case 15:on(e,n),l&4&&It(5,n);break;case 1:if(on(e,n),l&4)if(e=n.stateNode,a===null)try{e.componentDidMount()}catch(i){ye(n,n.return,i)}else{var t=El(n.type,a.memoizedProps);a=a.memoizedState;try{e.componentDidUpdate(t,a,e.__reactInternalSnapshotBeforeUpdate)}catch(i){ye(n,n.return,i)}}l&64&&wp(n),l&512&&en(n,n.return);break;case 3:if(on(e,n),l&64&&(e=n.updateQueue,e!==null)){if(a=null,n.child!==null)switch(n.child.tag){case 27:case 5:a=n.child.stateNode;break;case 1:a=n.child.stateNode}try{Od(e,a)}catch(i){ye(n,n.return,i)}}break;case 27:a===null&&l&4&&Pp(n);case 26:case 5:on(e,n),a===null&&l&4&&Hc(n),l&512&&en(n,n.return);break;case 12:on(e,n);break;case 31:on(e,n),l&4&&af(e,n);break;case 13:on(e,n),l&4&&nf(e,n),l&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=$g.bind(null,n),Mb(e,n))));break;case 22:if(l=n.memoizedState!==null||Ve,!l){var o=a!==null&&a.memoizedState!==null||ve;a=Ve,t=ve,Ve=l,(ve=o)&&!t?(l=2,(n.subtreeFlags&8772)!==0&&(l|=1),Va(e,n,l)):on(e,n),Ve=a,ve=t}break;case 30:on(e,n),l&512&&en(n,n.return);break;case 7:l&512&&en(n,n.return);default:on(e,n)}}function Kc(e,a){for(e=e.child;e!==null;)Fp(e,a),e=e.sibling}function Fp(e,a){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(a){var l=n.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var t=e.stateNode,o=e.memoizedProps.style,i=o!=null&&o.hasOwnProperty("display")?o.display:null;t.style.display=i==null||typeof i=="boolean"?"":(""+i).trim()}}catch(p){ye(e,e.return,p)}Jc(e,a);break;case 6:try{e.stateNode.nodeValue=a?"":e.memoizedProps,de=!0}catch(p){ye(e,e.return,p)}break;case 18:try{var s=e.stateNode;a?Zf(s,!0):Zf(e.stateNode,!1)}catch(p){ye(e,e.return,p)}break;case 22:case 23:e.memoizedState===null&&Kc(e,a);break;default:Kc(e,a)}}function Jc(e,a){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,l=a;switch(n.tag){case 4:Fp(n,l);break e;case 22:n.memoizedState===null&&Jc(n,l);break e;default:Jc(n,l)}}e=e.sibling}}function Wp(e){var a=e.alternate;a!==null&&(e.alternate=null,Wp(a)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(a=e.stateNode,a!==null&&Ao(a)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Oe=null,ba=!1;function Ya(e,a,n){for(n=n.child;n!==null;)ef(e,a,n),n=n.sibling}function ef(e,a,n){if(ja&&typeof ja.onCommitFiberUnmount=="function")try{ja.onCommitFiberUnmount(Et,n)}catch{}switch(n.tag){case 26:ve||We(n,a),Ya(e,a,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!ve&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:ve||We(n,a),$t(n);var l=Oe,t=ba;Fn(n.type)&&(Oe=n.stateNode,ba=!1),Ya(e,a,n),om(n.stateNode,n.type,n.memoizedProps),Oe=l,ba=t;break;case 5:ve||We(n,a),$t(n);case 6:if(n.tag===6&&$t(n),l=Oe,t=ba,Oe=null,Ya(e,a,n),Oe=l,ba=t,Oe!==null)if(ba)try{(Oe.nodeType===9?Oe.body:Oe.nodeName==="HTML"?Oe.ownerDocument.body:Oe).removeChild(n.stateNode),de=!0}catch(o){ye(n,a,o)}else try{Oe.removeChild(n.stateNode),de=!0}catch(o){ye(n,a,o)}break;case 18:Oe!==null&&(ba?(e=Oe,Vf(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),yt(e)):Vf(Oe,n.stateNode));break;case 4:l=Oe,t=ba,Oe=n.stateNode.containerInfo,ba=!0,Ya(e,a,n),Oe=l,ba=t;break;case 0:case 11:case 14:case 15:Zn(2,n,a),ve||Zn(4,n,a),Ya(e,a,n);break;case 1:ve||(We(n,a),l=n.stateNode,typeof l.componentWillUnmount=="function"&&Gp(n,a,l)),Ya(e,a,n);break;case 21:Ya(e,a,n);break;case 22:ve=(l=ve)||n.memoizedState!==null,Ya(e,a,n),ve=l;break;case 30:We(n,a),Ya(e,a,n);break;case 7:ve||We(n,a),Ya(e,a,n);break;default:Ya(e,a,n)}}function af(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{yt(e)}catch(n){ye(a,a.return,n)}}}function nf(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{yt(e)}catch(n){ye(a,a.return,n)}}function Gg(e){switch(e.tag){case 31:case 13:case 19:var a=e.stateNode;return a===null&&(a=e.stateNode=new Ip),a;case 22:return e=e.stateNode,a=e._retryCache,a===null&&(a=e._retryCache=new Ip),a;default:throw Error(c(435,e.tag))}}function qi(e,a){var n=Gg(e);a.forEach(function(l){if(!n.has(l)){n.add(l);var t=Fg.bind(null,e,l);l.then(t,t)}})}function ua(e,a,n){var l=a.deletions;if(l!==null)for(var t=0;t<l.length;t++){var o=l[t],i=e,s=a,p=s;e:for(;p!==null;){switch(p.tag){case 27:if(Fn(p.type)){Oe=p.stateNode,ba=!1;break e}break;case 5:Oe=p.stateNode,ba=!1;break e;case 3:case 4:Oe=p.stateNode.containerInfo,ba=!0;break e}p=p.return}if(Oe===null)throw Error(c(160));ef(i,s,o),Oe=null,ba=!1,i=o.alternate,i!==null&&(i.return=null),o.return=null}if(a.subtreeFlags&13886)for(a=a.child;a!==null;)lf(a,e,n),a=a.sibling}var Pa=null;function lf(e,a,n){var l=e.alternate,t=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(t&4&&(l=e.updateQueue,l=l!==null?l.events:null,l!==null))for(var o=0;o<l.length;o++){var i=l[o];i.ref.impl=i.nextImpl}ua(a,e,n),da(e),t&4&&(Zn(3,e,e.return),It(3,e),Zn(5,e,e.return));break;case 1:ua(a,e,n),da(e),t&512&&(ve||l===null||We(l,l.return)),t&64&&Ve&&(e=e.updateQueue,e!==null&&(a=e.callbacks,a!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?a:n.concat(a))));break;case 26:if(o=Pa,ua(a,e,n),da(e),t&512&&(ve||l===null||We(l,l.return)),t&4)if(t=l!==null?l.memoizedState:null,n=e.memoizedState,l===null)if(n===null)if(e.stateNode===null)if(Ve)e.stateNode=Qf(e.type,e.memoizedProps,a.containerInfo,e);else{e:{a=e.type,n=e.memoizedProps,t=o.ownerDocument||o;a:switch(a){case"title":l=t.getElementsByTagName("title")[0],(!l||l[zt]||l[Je]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=t.createElement(a),t.head.insertBefore(l,t.querySelector("head > title"))),ea(l,a,n),l[Je]=e,Ye(l),a=l;break e;case"link":if(o=dm("link","href",t).get(a+(n.href||""))){for(i=0;i<o.length;i++)if(l=o[i],l.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&l.getAttribute("rel")===(n.rel==null?null:n.rel)&&l.getAttribute("title")===(n.title==null?null:n.title)&&l.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(i,1);break a}}l=t.createElement(a),ea(l,a,n),t.head.appendChild(l);break;case"meta":if(o=dm("meta","content",t).get(a+(n.content||""))){for(i=0;i<o.length;i++)if(l=o[i],l.getAttribute("content")===(n.content==null?null:""+n.content)&&l.getAttribute("name")===(n.name==null?null:n.name)&&l.getAttribute("property")===(n.property==null?null:n.property)&&l.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&l.getAttribute("charset")===(n.charSet==null?null:n.charSet)){o.splice(i,1);break a}}l=t.createElement(a),ea(l,a,n),t.head.appendChild(l);break;default:throw Error(c(468,a))}l[Je]=e,Ye(l),a=l}e.stateNode=a}else Ve||_s(o,e.type,e.stateNode);else e.stateNode=um(o,n,e.memoizedProps);else t!==n?(t===null?(a=l.stateNode,a===null||ve||a.parentNode.removeChild(a)):t.count--,n===null?Ve||_s(o,e.type,e.stateNode):um(o,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Bc(e,e.memoizedProps,l.memoizedProps);break;case 27:ua(a,e,n),da(e),t&512&&(ve||l===null||We(l,l.return)),l!==null&&t&4&&Bc(e,e.memoizedProps,l.memoizedProps);break;case 5:if(o=ln,ln=!1,ua(a,e,n),ln=o,da(e),t&512&&(ve||l===null||We(l,l.return)),e.flags&32){a=e.stateNode;try{Ll(a,""),de=!0}catch(R){ye(e,e.return,R)}}t&4&&e.stateNode!=null&&(a=e.memoizedProps,Bc(e,a,l!==null?l.memoizedProps:a)),t&1024&&(Xc=!0);break;case 6:if(ua(a,e,n),da(e),t&4){if(e.stateNode===null)throw Error(c(162));a=e.memoizedProps,n=e.stateNode;try{n.nodeValue=a,de=!0}catch(R){ye(e,e.return,R)}}break;case 3:if(de=!1,Gi=null,o=Pa,Pa=ro(a.containerInfo),ua(a,e,n),Pa=o,da(e),t&4&&l!==null&&l.memoizedState.isDehydrated)try{yt(a.containerInfo)}catch(R){ye(e,e.return,R)}Xc&&(Xc=!1,tf(e)),de=!1;break;case 4:t=ln,ln=Ve,l=zu(),o=Pa,Pa=ro(e.stateNode.containerInfo),ua(a,e,n),da(e),Pa=o,de&&Ft&&(Ci=!0),de=l,ln=t;break;case 12:ua(a,e,n),da(e);break;case 31:ua(a,e,n),da(e),t&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,qi(e,a)));break;case 13:ua(a,e,n),da(e),e.child.flags&8192&&e.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(Oi=Ea()),t&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,qi(e,a)));break;case 22:o=e.memoizedState!==null,i=l!==null&&l.memoizedState!==null;var s=Ve,p=ve,S=ln;Ve=s||o,ln=S||o,ve=p||i,ua(a,e,n),ve=p,ln=S,Ve=s,da(e),t&8192&&(a=e.stateNode,a._visibility=o?a._visibility&-2:a._visibility|1,!o||l===null||i||Ve||ve||(a=i||ve,n=Ve,l=ve,Ve=o||Ve,ve=a,Xn(e,2),Ve=n,ve=l),!o&&ln||Kc(e,o)),t&4&&(a=e.updateQueue,a!==null&&(n=a.retryQueue,n!==null&&(a.retryQueue=null,qi(e,n))));break;case 19:ua(a,e,n),da(e),t&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,qi(e,a)));break;case 30:t&512&&(ve||l===null||We(l,l.return)),t=zu(),o=Ft,i=(n&335544064)===n,s=e.memoizedProps,Ft=i&&vn(s.default,s.update)!=="none",ua(a,e,n),da(e),i&&l!==null&&de&&(e.flags|=4),Ft=o,de=t;break;case 21:break;case 7:t&512&&(ve||l===null||We(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=e);default:ua(a,e,n),da(e)}}function da(e){var a=e.flags;if(a&2){try{for(var n,l=e.return;l!==null;){if(Yp(l)){n=l;break}l=l.return}l=null;for(var t=e.return;t!==null;){if(Lc(t)){var o=t.stateNode;l===null?l=[o]:l.push(o)}if(Uc(t))break;t=t.return}var i=l;if(n==null)throw Error(c(160));switch(n.tag){case 27:var s=n.stateNode,p=wc(e);yi(e,p,s,i);break;case 5:var S=n.stateNode;n.flags&32&&(Ll(S,""),n.flags&=-33);var R=wc(e);yi(e,R,S,i);break;case 3:case 4:var x=n.stateNode.containerInfo,h=wc(e);Gc(e,h,x,i);break;default:throw Error(c(161))}}catch(q){ye(e,e.return,q)}e.flags&=-3}a&4096&&(e.flags&=-4097)}function tf(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var a=e;tf(a),a.tag===5&&a.flags&1024&&(a=a.stateNode,ht=!0,a.reset(),ht=!1),e=e.sibling}}function at(e,a){if(a.subtreeFlags&9270)for(a=a.child;a!==null;)of(a,e),a=a.sibling;else Jp(a)}function of(e,a){var n=e.alternate;if(n===null)Qc(e,!1);else switch(e.tag){case 3:if(kc=tn=!1,Zp(),at(a,e),!tn&&!Ci){if(e=an,e!==null)for(var l=0;l<e.length;l+=3){n=e[l];var t=e[l+1];kf(n,e[l+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+t+")"})}e=a.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),kc=!0}an=null;break;case 5:at(a,e);break;case 4:l=tn,tn=!1,at(a,e),tn&&(Ci=!0),tn=l;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?Qc(e,!1):at(a,e));break;case 30:l=tn,t=Zp(),tn=!1,at(a,e),tn&&(e.flags|=4);var o=e.memoizedProps,i=e.stateNode;a=mn(o,i),i=mn(n.memoizedProps,i);var s=vn(o.default,o.update);s==="none"?a=!1:(o=n.memoizedState,n.memoizedState=null,n=e.child,ga=0,a=Zc(e,n,a,i,s,o,!0),ga!==(o===null?0:o.length)&&(e.flags|=32)),(e.flags&4)!==0&&a?(ct(e,e.memoizedProps.onUpdate),an=t):t!==null&&(t.push.apply(t,an),an=t),tn=(e.flags&32)!==0?!0:l;break;default:at(a,e)}}function on(e,a){if(a.subtreeFlags&8772)for(a=a.child;a!==null;)$p(e,a.alternate,a),a=a.sibling}function Xn(e,a){for(e=e.child;e!==null;){var n=e,l=a;switch(n.tag){case 0:case 11:case 14:case 15:Zn(4,n,n.return),Xn(n,l);break;case 1:We(n,n.return);var t=n.stateNode;typeof t.componentWillUnmount=="function"&&Gp(n,n.return,t),Xn(n,l);break;case 27:(l&2)!==0&&om(n.stateNode,n.type,n.memoizedProps);case 5:We(n,n.return),n.tag!==5&&n.tag!==27||$t(n),Xn(n,l);break;case 6:$t(n);break;case 26:We(n,n.return),t=n.stateNode,n.memoizedState!==null||t===null||ve||t.parentNode.removeChild(t),Xn(n,l);break;case 22:n.memoizedState===null&&Xn(n,l);break;case 30:We(n,n.return),Xn(n,l);break;case 7:We(n,n.return);default:Xn(n,l)}e=e.sibling}}function Va(e,a,n){for(n=(a.subtreeFlags&8772)!==0?n:n&-2,a=a.child;a!==null;){var l=a.alternate,t=e,o=a,i=o.flags,s=(n&1)!==0;switch(o.tag){case 0:case 11:case 15:Va(t,o,n),It(4,o);break;case 1:if(Va(t,o,n),l=o,t=l.stateNode,typeof t.componentDidMount=="function")try{t.componentDidMount()}catch(R){ye(l,l.return,R)}if(l=o,t=l.updateQueue,t!==null){var p=l.stateNode;try{var S=t.shared.hiddenCallbacks;if(S!==null)for(t.shared.hiddenCallbacks=null,t=0;t<S.length;t++)Rd(S[t],p)}catch(R){ye(l,l.return,R)}}s&&i&64&&wp(o),en(o,o.return);break;case 27:(n&2)!==0&&Pp(o);case 5:o.tag!==5&&o.tag!==27||Qp(o),Va(t,o,n),s&&l===null&&i&4&&Hc(o),en(o,o.return);break;case 6:Qp(o);break;case 26:p=o.stateNode,o.memoizedState!==null||p===null||Ve||_s(ro(p.ownerDocument),o.type,p),Va(t,o,n),s&&l===null&&i&4&&Hc(o),en(o,o.return);break;case 12:Va(t,o,n);break;case 31:Va(t,o,n),s&&i&4&&af(t,o);break;case 13:Va(t,o,n),s&&i&4&&nf(t,o);break;case 22:o.memoizedState===null&&Va(t,o,n),en(o,o.return);break;case 30:Va(t,o,n),en(o,o.return);break;case 7:en(o,o.return);default:Va(t,o,n)}a=a.sibling}}function Ic(e,a){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(e=a.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Ht(n))}function $c(e,a){e=null,a.alternate!==null&&(e=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==e&&(a.refCount++,e!=null&&Ht(e))}function Ba(e,a,n,l){var t=(n&335544064)===n;if(a.subtreeFlags&(t?10262:10256))for(a=a.child;a!==null;)rf(e,a,n,l),a=a.sibling;else t&&Kp(a)}function rf(e,a,n,l){var t=(n&335544064)===n;t&&a.alternate===null&&a.return!==null&&a.return.alternate!==null&&ji(a);var o=a.flags;switch(a.tag){case 0:case 11:case 15:Ba(e,a,n,l),o&2048&&It(9,a);break;case 1:Ba(e,a,n,l);break;case 3:Ba(e,a,n,l),t&&kc&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),o&2048&&(o=null,a.alternate!==null&&(o=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==o&&(a.refCount++,o!=null&&Ht(o)));break;case 12:if(o&2048){Ba(e,a,n,l),o=a.stateNode;try{var i=a.memoizedProps,s=i.id,p=i.onPostCommit;typeof p=="function"&&p(s,a.alternate===null?"mount":"update",o.passiveEffectDuration,-0)}catch(S){ye(a,a.return,S)}}else Ba(e,a,n,l);break;case 31:Ba(e,a,n,l);break;case 13:Ba(e,a,n,l);break;case 23:break;case 22:i=a.stateNode,s=a.alternate,a.memoizedState!==null?(t&&s!==null&&s.memoizedState===null&&ji(s),i._visibility&2?Ba(e,a,n,l):Wt(e,a)):(t&&s!==null&&s.memoizedState!==null&&ji(a),i._visibility&2?Ba(e,a,n,l):(i._visibility|=2,nt(e,a,n,l,(a.subtreeFlags&10256)!==0||!1))),o&2048&&Ic(s,a);break;case 24:Ba(e,a,n,l),o&2048&&$c(a.alternate,a);break;case 30:t&&(o=a.alternate,o!==null&&(nn(o.child,!0),nn(a.child,!0))),Ba(e,a,n,l);break;default:Ba(e,a,n,l)}}function nt(e,a,n,l,t){for(t=t&&((a.subtreeFlags&10256)!==0||!1),a=a.child;a!==null;){var o=e,i=a,s=n,p=l,S=i.flags;switch(i.tag){case 0:case 11:case 15:nt(o,i,s,p,t),It(8,i);break;case 23:break;case 22:var R=i.stateNode;i.memoizedState!==null?R._visibility&2?nt(o,i,s,p,t):Wt(o,i):(R._visibility|=2,nt(o,i,s,p,t)),t&&S&2048&&Ic(i.alternate,i);break;case 24:nt(o,i,s,p,t),t&&S&2048&&$c(i.alternate,i);break;default:nt(o,i,s,p,t)}a=a.sibling}}function Wt(e,a){if(a.subtreeFlags&10256)for(a=a.child;a!==null;){var n=e,l=a,t=l.flags;switch(l.tag){case 22:Wt(n,l),t&2048&&Ic(l.alternate,l);break;case 24:Wt(n,l),t&2048&&$c(l.alternate,l);break;default:Wt(n,l)}a=a.sibling}}var jl=8192;function Cl(e,a,n){if(e.subtreeFlags&jl)for(e=e.child;e!==null;)cf(e,a,n),e=e.sibling}function cf(e,a,n){switch(e.tag){case 26:Cl(e,a,n),e.flags&jl&&(e.memoizedState!==null?Xb(n,Pa,e.memoizedState,e.memoizedProps):(e=e.stateNode,(a&335544128)===a&&vm(n,e)));break;case 5:Cl(e,a,n),e.flags&jl&&(e=e.stateNode,(a&335544128)===a&&vm(n,e));break;case 3:case 4:var l=Pa;Pa=ro(e.stateNode.containerInfo),Cl(e,a,n),Pa=l;break;case 22:e.memoizedState===null&&(l=e.alternate,l!==null&&l.memoizedState!==null?(l=jl,jl=16777216,Cl(e,a,n),jl=l):Cl(e,a,n));break;case 30:if((e.flags&jl)!==0&&(l=e.memoizedProps.name,l!=null&&l!=="auto")){var t=e.stateNode;t.paired=null,Ra===null&&(Ra=new Map),Ra.set(l,t)}Cl(e,a,n);break;default:Cl(e,a,n)}}function sf(e){var a=e.alternate;if(a!==null&&(e=a.child,e!==null)){a.child=null;do a=e.sibling,e.sibling=null,e=a;while(e!==null)}}function eo(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var n=0;n<a.length;n++){var l=a[n];Ze=l,df(l,e)}sf(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)uf(e),e=e.sibling}function uf(e){switch(e.tag){case 0:case 11:case 15:eo(e),e.flags&2048&&Zn(9,e,e.return);break;case 3:eo(e);break;case 12:eo(e);break;case 22:var a=e.stateNode;e.memoizedState!==null&&a._visibility&2&&(e.return===null||e.return.tag!==13)?(a._visibility&=-3,Ti(e)):eo(e);break;default:eo(e)}}function Ti(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var n=0;n<a.length;n++){var l=a[n];Ze=l,df(l,e)}sf(e)}for(e=e.child;e!==null;){switch(a=e,a.tag){case 0:case 11:case 15:Zn(8,a,a.return),Ti(a);break;case 22:n=a.stateNode,n._visibility&2&&(n._visibility&=-3,Ti(a));break;default:Ti(a)}e=e.sibling}}function df(e,a){for(;Ze!==null;){var n=Ze;switch(n.tag){case 0:case 11:case 15:Zn(8,n,a);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var l=n.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:Ht(n.memoizedState.cache)}if(l=n.child,l!==null)l.return=n,Ze=l;else e:for(n=e;Ze!==null;){l=Ze;var t=l.sibling,o=l.return;if(Wp(l),l===n){Ze=null;break e}if(t!==null){t.return=o,Ze=t;break e}Ze=o}}}var Qg={getCacheForType:function(e){var a=Ie(Le),n=a.data.get(e);return n===void 0&&(n=e(),a.data.set(e,n)),n},cacheSignal:function(){return Ie(Le).controller.signal}},Yg=typeof WeakMap=="function"?WeakMap:Map,me=0,je=null,ie=null,ce=0,he=0,Oa=null,kn=!1,lt=!1,Fc=!1,zn=0,Me=0,Kn=0,zl=0,Ri=0,Aa=0,tt=0,ao=null,ha=null,Wc=!1,Oi=0,pf=0,Ai=1/0,Ni=null,Jn=null,Ae=0,Za=null,ql=null,rn=0,es=0,as=null,ff=null,ot=null,it=null,rt=null,no=0,xi=null;function Na(){return(me&2)!==0&&ce!==0?ce&-ce:G.T!==null?ds():vu()}function mf(){if(Aa===0)if((ce&536870912)===0||te){var e=qo;qo<<=1,(qo&3932160)===0&&(qo=262144),Aa=e}else Aa=536870912;return e=$e.current,e!==null&&(e.flags|=32),Aa}function ct(e,a){if(a!=null){var n=e.stateNode,l=n.ref;l===null&&(l=n.ref=Kf(mn(e.memoizedProps,n))),it===null&&(it=[]),it.push(a.bind(null,l))}}function ya(e,a,n){(e===je&&(he===2||he===9)||e.cancelPendingCommit!==null)&&(st(e,0),In(e,ce,Aa,!1)),Ct(e,n),((me&2)===0||e!==je)&&(e===je&&((me&2)===0&&(zl|=n),Me===4&&In(e,ce,Aa,!1)),cn(e))}function vf(e,a,n){if((me&6)!==0)throw Error(c(327));var l=!n&&(a&127)===0&&(a&e.expiredLanes)===0||jt(e,a),t=l?Zg(e,a):ls(e,a,!0),o=l;do{if(t===0){lt&&!l&&In(e,a,0,!1);break}else{if(n=e.current.alternate,o&&!Pg(n)){t=ls(e,a,!1),o=!1;continue}if(t===2){if(o=a,e.errorRecoveryDisabledLanes&o)var i=0;else i=e.pendingLanes&-536870913,i=i!==0?i:i&536870912?536870912:0;if(i!==0){a=i;e:{var s=e;t=ao;var p=s.current.memoizedState.isDehydrated;if(p&&(st(s,i).flags|=256),i=ls(s,i,!1),i!==2&&i!==6){if(Fc&&!p){s.errorRecoveryDisabledLanes|=o,zl|=o,t=4;break e}o=ha,ha=t,o!==null&&(ha===null?ha=o:ha.push.apply(ha,o))}t=i}if(o=!1,t!==2)continue}}if(t===1){st(e,0),In(e,a,0,!0);break}e:{switch(l=e,o=t,o){case 0:case 1:throw Error(c(345));case 4:if((a&4194048)!==a&&(a&62914560)!==a)break;case 6:In(l,a,Aa,!kn);break e;case 2:ha=null;break;case 3:case 5:break;default:throw Error(c(329))}if((a&62914560)===a&&(t=Oi+300-Ea(),10<t)){if(In(l,a,Aa,!kn),Ro(l,0,!0)!==0)break e;rn=a,l.timeoutHandle=js(gf.bind(null,l,n,ha,Ni,Wc,a,Aa,zl,tt,kn,o,"Throttled",-0,0),t);break e}gf(l,n,ha,Ni,Wc,a,Aa,zl,tt,kn,o,null,-0,0)}}break}while(!0);cn(e)}function gf(e,a,n,l,t,o,i,s,p,S,R,x,h,q){e.timeoutHandle=-1;var D=a.subtreeFlags,w=(o&335544064)===o;if(x=null,(w||D&8192||(D&16785408)===16785408)&&(x={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:$a},Ra=null,cf(a,o,x),w&&(D=x,w=e.containerInfo,w=(w.nodeType===9?w:w.ownerDocument).__reactViewTransition,w!=null&&(D.count++,D.waitingForViewTransition=!0,D=uo.bind(D),w.finished.then(D,D))),D=(o&62914560)===o?Oi-Ea():(o&4194048)===o?pf-Ea():0,D=kb(x,D),D!==null)){rn=o,e.cancelPendingCommit=D(zf.bind(null,e,a,o,n,l,t,i,s,p,S,R,x,null,h,q)),In(e,o,i,!S);return}zf(e,a,o,n,l,t,i,s,p,S,R,x)}function Pg(e){for(var a=e;;){var n=a.tag;if((n===0||n===11||n===15)&&a.flags&16384&&(n=a.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var l=0;l<n.length;l++){var t=n[l],o=t.getSnapshot;t=t.value;try{if(!qa(o(),t))return!1}catch{return!1}}if(n=a.child,a.subtreeFlags&16384&&n!==null)n.return=a,a=n;else{if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return!0;a=a.return}a.sibling.return=a.return,a=a.sibling}}return!0}function In(e,a,n,l){a=uu(e,a),a&=~Ri,a&=~zl,e.suspendedLanes|=a,e.pingedLanes&=~a,l&&(e.warmLanes|=a),l=e.expirationTimes;for(var t=a;0<t;){var o=31-Ca(t),i=1<<o;l[o]=-1,t&=~i}n!==0&&pu(e,n,a)}function Mi(){return(me&6)===0?(lo(0),!1):!0}function ns(){if(ie!==null){if(he===0)var e=ie.return;else e=ie,hn=pl=null,uc(e),Jl=null,Gt=0,e=ie;for(;e!==null;)Bp(e.alternate,e),e=e.return;ie=null}}function st(e,a){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,fb(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),rn=0,ns(),je=e,ie=n=gn(e.current,null),ce=a,he=0,Oa=null,kn=!1,lt=jt(e,a),Fc=!1,tt=Aa=Ri=zl=Kn=Me=0,ha=ao=null,Wc=!1,zn=uu(e,a),Go(),n}function bf(e,a){ee=null,G.H=di,a===Kl||a===$o?(a=Cd(),he=3):a===$r?(a=Cd(),he=4):he=a===qc?8:a!==null&&typeof a=="object"&&typeof a.then=="function"?6:1,Oa=a,ie===null&&(Me=1,pi(e,Da(a,e.current)))}function hf(){var e=$e.current;return e===null?!0:(ce&4194048)===ce?na===null:(ce&62914560)===ce||(ce&536870912)!==0?e===na:!1}function yf(){var e=G.H;return G.H=di,e===null?di:e}function Sf(){var e=G.A;return G.A=Qg,e}function _i(){Me=4,kn||(ce&4194048)!==ce&&$e.current!==null||(lt=!0),(Kn&134217727)===0&&(zl&134217727)===0||je===null||In(je,ce,Aa,!1)}function ls(e,a,n){var l=me;me|=2;var t=yf(),o=Sf();(je!==e||ce!==a)&&(Ni=null,st(e,a)),a=!1;var i=Me;e:do try{if(he!==0&&ie!==null){var s=ie,p=Oa;switch(he){case 8:ns(),i=6;break e;case 3:case 2:case 9:case 6:$e.current===null&&(a=!0);var S=he;if(he=0,Oa=null,ut(e,s,p,S),n&&lt){i=0;break e}break;default:S=he,he=0,Oa=null,ut(e,s,p,S)}}Vg(),i=Me;break}catch(R){bf(e,R)}while(!0);return a&&e.shellSuspendCounter++,hn=pl=null,me=l,G.H=t,G.A=o,ie===null&&(je=null,ce=0,Go()),i}function Vg(){for(;ie!==null;)Ef(ie)}function Zg(e,a){var n=me;me|=2;var l=yf(),t=Sf();je!==e||ce!==a?(Ni=null,Ai=Ea()+500,st(e,a)):lt=jt(e,a);e:do try{if(he!==0&&ie!==null){a=ie;var o=Oa;a:switch(he){case 1:he=0,Oa=null,ut(e,a,o,1);break;case 2:case 9:if(Ed(o)){he=0,Oa=null,jf(a);break}a=function(){he!==2&&he!==9||je!==e||(he=7),cn(e)},o.then(a,a);break e;case 3:he=7;break e;case 4:he=5;break e;case 7:Ed(o)?(he=0,Oa=null,jf(a)):(he=0,Oa=null,ut(e,a,o,7));break;case 5:var i=null;switch(ie.tag){case 26:i=ie.memoizedState;case 5:case 27:var s=ie;if(i?fm(i):s.stateNode.complete){he=0,Oa=null;var p=s.sibling;if(p!==null)ie=p;else{var S=s.return;S!==null?(ie=S,Di(S)):ie=null}break a}}he=0,Oa=null,ut(e,a,o,5);break;case 6:he=0,Oa=null,ut(e,a,o,6);break;case 8:ns(),Me=6;break e;default:throw Error(c(462))}}Xg();break}catch(R){bf(e,R)}while(!0);return hn=pl=null,G.H=l,G.A=t,me=n,ie!==null?0:(je=null,ce=0,Go(),Me)}function Xg(){for(;ie!==null&&!sv();)Ef(ie)}function Ef(e){var a=Lp(e.alternate,e,zn);e.memoizedProps=e.pendingProps,a===null?Di(e):ie=a}function jf(e){var a=e,n=a.alternate;switch(a.tag){case 15:case 0:a=Ap(n,a,a.pendingProps,a.type,void 0,ce);break;case 11:a=Ap(n,a,a.pendingProps,a.type.render,a.ref,ce);break;case 5:uc(a);var l=a;l===Pe&&(te?(Xo(l),l.tag===5&&l.stateNode!=null&&(qe=l.stateNode)):(Xo(l),te=!0));default:Bp(n,a),a=ie=ud(a,zn),a=Lp(n,a,zn)}e.memoizedProps=e.pendingProps,a===null?Di(e):ie=a}function ut(e,a,n,l){hn=pl=null,uc(a),Jl=null,Gt=0;var t=a.return;try{if(_g(e,t,a,n,ce)){Me=1,pi(e,Da(n,e.current)),ie=null;return}}catch(o){if(t!==null)throw ie=t,o;Me=1,pi(e,Da(n,e.current)),ie=null;return}a.flags&32768?(te||l===1?e=!0:lt||(ce&536870912)!==0?e=!1:(kn=e=!0,(l===2||l===9||l===3||l===6)&&(l=$e.current,l!==null&&l.tag===13&&(l.flags|=16384))),Cf(a,e)):Di(a)}function Di(e){var a=e;do{if((a.flags&32768)!==0){Cf(a,kn);return}e=a.return;var n=Hg(a.alternate,a,zn);if(n!==null){ie=n;return}if(a=a.sibling,a!==null){ie=a;return}ie=a=e}while(a!==null);Me===0&&(Me=5)}function Cf(e,a){do{var n=Bg(e.alternate,e);if(n!==null){n.flags&=32767,ie=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!a&&(e=e.sibling,e!==null)){ie=e;return}ie=e=n}while(e!==null);Me=6,ie=null}function zf(e,a,n,l,t,o,i,s,p,S,R,x){e.cancelPendingCommit=null;do Ui();while(Ae!==0);if((me&6)!==0)throw Error(c(327));if(a!==null){if(a===e.current)throw Error(c(177));e===je&&(ie=je=null,ce=0),ql=a,Za=e,rn=n,as=t,ff=l,kg(e,a,n,i,s,p,x)}}function kg(e,a,n,l,t,o,i){var s=a.lanes|a.childLanes;if(es=s,s|=Br,yv(e,n,s,l,t,o),it=null,(n&335544064)===n?(rt=Eg(e),l=10262):(rt=null,l=10256),(a.subtreeFlags&l)!==0||(a.flags&l)!==0?(e.callbackNode=null,e.callbackPriority=0,Wg(Co,function(){return rs(),null})):(e.callbackNode=null,e.callbackPriority=0),Si=!1,l=(a.flags&13878)!==0,(a.subtreeFlags&13878)!==0||l){l=G.T,G.T=null,t=J.p,J.p=2,o=me,me|=4;try{wg(e,a,n)}finally{me=o,J.p=t,G.T=l}}Ae=1,Si?ot=yb(i,e.containerInfo,rt,ts,os,Jg,is,rs,Kg):(ts(),os(),is())}function Kg(e){if(Ae!==0){var a=Za.onRecoverableError;a(e,{componentStack:null})}}function Jg(){Ae===3&&(Ae=0,of(ql,Za),Ae=4)}function ts(){if(Ae===1){Ae=0;var e=Za,a=ql,n=rn,l=(a.flags&13878)!==0;if((a.subtreeFlags&13878)!==0||l){l=G.T,G.T=null;var t=J.p;J.p=2;var o=me;me|=4;try{Ft=Ci=!1,lf(a,e,n),n=ys;var i=ed(e.containerInfo),s=n.focusedElem,p=n.selectionRange;if(i!==s&&s&&s.ownerDocument&&Wu(s.ownerDocument.documentElement,s)){if(p!==null&&_r(s)){var S=p.start,R=p.end;if(R===void 0&&(R=S),"selectionStart"in s)s.selectionStart=S,s.selectionEnd=Math.min(R,s.value.length);else{var x=s.ownerDocument||document,h=x&&x.defaultView||window;if(h.getSelection){var q=h.getSelection(),D=s.textContent.length,w=Math.min(p.start,D),ae=p.end===void 0?w:Math.min(p.end,D);!q.extend&&w>ae&&(i=ae,ae=w,w=i);var y=Fu(s,w),m=Fu(s,ae);if(y&&m&&(q.rangeCount!==1||q.anchorNode!==y.node||q.anchorOffset!==y.offset||q.focusNode!==m.node||q.focusOffset!==m.offset)){var j=x.createRange();j.setStart(y.node,y.offset),q.removeAllRanges(),w>ae?(q.addRange(j),q.extend(m.node,m.offset)):(j.setEnd(m.node,m.offset),q.addRange(j))}}}}for(x=[],q=s;q=q.parentNode;)q.nodeType===1&&x.push({element:q,left:q.scrollLeft,top:q.scrollTop});for(typeof s.focus=="function"&&s.focus(),s=0;s<x.length;s++){var A=x[s];A.element.scrollLeft=A.left,A.element.scrollTop=A.top}}ht=!!hs,ys=hs=null}finally{me=o,J.p=t,G.T=l}}e.current=a,Ae=2}}function os(){if(Ae===2){Ae=0;var e=Za,a=ql,n=(a.flags&8772)!==0;if((a.subtreeFlags&8772)!==0||n){n=G.T,G.T=null;var l=J.p;J.p=2;var t=me;me|=4;try{$p(e,a.alternate,a)}finally{me=t,J.p=l,G.T=n}}Ae=3}}function is(){if(Ae===4||Ae===3){Ae=0;var e=ot;ot=null,uv();var a=Za,n=ql,l=rn,t=ff,o=(l&335544064)===l?10262:10256;if((n.subtreeFlags&o)!==0||(n.flags&o)!==0?Ae=5:(Ae=0,ql=Za=null,qf(a,a.pendingLanes)),o=a.pendingLanes,o===0&&(Jn=null),vr(l),n=n.stateNode,ja&&typeof ja.onCommitFiberRoot=="function")try{ja.onCommitFiberRoot(Et,n,void 0,(n.current.flags&128)===128)}catch{}if(t!==null){n=G.T,o=J.p,J.p=2,G.T=null;try{for(var i=a.onRecoverableError,s=0;s<t.length;s++){var p=t[s];i(p.value,{componentStack:p.stack})}}finally{G.T=n,J.p=o}}if(t=it,i=rt,rt=null,t!==null&&(it=null,i===null&&(i=[]),e!==null))for(p=0;p<t.length;p++)n=(0,t[p])(i),n!==void 0&&e.finished.finally(n);(rn&3)!==0&&Ui(),cn(a),o=a.pendingLanes,(l&261930)!==0&&(o&42)!==0?a===xi?no++:(no=0,xi=a):(no=0,xi=null),lo(0)}}function qf(e,a){(e.pooledCacheLanes&=a)===0&&(a=e.pooledCache,a!=null&&(e.pooledCache=null,Ht(a)))}function Ui(){return ot!==null&&(ot.skipTransition(),ot=null),ts(),os(),is(),rs()}function rs(){if(Ae!==5)return!1;var e=Za,a=es;es=0;var n=vr(rn),l=G.T,t=J.p;try{J.p=32>n?32:n,G.T=null,n=as,as=null;var o=Za,i=rn;if(Ae=0,ql=Za=null,rn=0,(me&6)!==0)throw Error(c(331));var s=me;if(me|=4,uf(o.current),rf(o,o.current,i,n),me=s,lo(0,!1),ja&&typeof ja.onPostCommitFiberRoot=="function")try{ja.onPostCommitFiberRoot(Et,o)}catch{}return!0}finally{J.p=t,G.T=l,qf(e,a)}}function Tf(e,a,n){a=Da(n,a),a=zc(e.stateNode,a,2),e=Qn(e,a,2),e!==null&&(Ct(e,2),cn(e))}function ye(e,a,n){if(e.tag===3)Tf(e,e,n);else for(;a!==null;){if(a.tag===3){Tf(a,e,n);break}else if(a.tag===1){var l=a.stateNode;if(typeof a.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Jn===null||!Jn.has(l))){e=Da(n,e),n=Ep(2),l=Qn(a,n,2),l!==null&&(jp(n,l,a,e),Ct(l,2),cn(l));break}}a=a.return}}function cs(e,a,n){var l=e.pingCache;if(l===null){l=e.pingCache=new Yg;var t=new Set;l.set(a,t)}else t=l.get(a),t===void 0&&(t=new Set,l.set(a,t));t.has(n)||(Fc=!0,t.add(n),e=Ig.bind(null,e,a,n),a.then(e,e))}function Ig(e,a,n){var l=e.pingCache;l!==null&&l.delete(a),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,je===e&&(ce&n)===n&&((Me===4||Me===3&&(ce&62914560)===ce&&300>Ea()-Oi)&&(me&2)===0?st(e,0):Ri|=n,tt===ce&&(tt=0)),cn(e)}function Rf(e,a){a===0&&(a=du()),e=sl(e,a),e!==null&&(Ct(e,a),cn(e))}function $g(e){var a=e.memoizedState,n=0;a!==null&&(n=a.retryLane),Rf(e,n)}function Fg(e,a){var n=0;switch(e.tag){case 31:case 13:var l=e.stateNode,t=e.memoizedState;t!==null&&(n=t.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(c(314))}l!==null&&l.delete(a),Rf(e,n)}function Wg(e,a){return dr(e,a)}var dt=null,pt=null,ss=!1,Li=!1,us=!1,$n=0;function cn(e){e!==pt&&e.next===null&&(pt===null?dt=pt=e:pt=pt.next=e),Li=!0,ss||(ss=!0,ab())}function lo(e,a){if(!us&&Li){us=!0;do for(var n=!1,l=dt;l!==null;){if(e!==0){var t=l.pendingLanes;if(t===0)var o=0;else{var i=l.suspendedLanes,s=l.pingedLanes;o=(1<<31-Ca(42|e)+1)-1,o&=t&~(i&~s),o=o&201326741?o&201326741|1:o?o|2:0}o!==0&&(n=!0,xf(l,o))}else o=ce,o=Ro(l,l===je?o:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(o&3)===0||jt(l,o)||(n=!0,xf(l,o));l=l.next}while(n);us=!1}}function eb(){Of()}function Of(){Li=ss=!1;var e=0;$n!==0&&pb()&&(e=$n);for(var a=Ea(),n=null,l=dt;l!==null;){var t=l.next,o=Af(l,a);o===0?(l.next=null,n===null?dt=t:n.next=t,t===null&&(pt=n)):(n=l,(e!==0||(o&3)!==0)&&(Li=!0)),l=t}Ae!==0&&Ae!==5||lo(e),$n!==0&&($n=0)}function Af(e,a){for(var n=e.suspendedLanes,l=e.pingedLanes,t=e.expirationTimes,o=e.pendingLanes&-62914561;0<o;){var i=31-Ca(o),s=1<<i,p=t[i];p===-1?((s&n)===0||(s&l)!==0)&&(t[i]=hv(s,a)):p<=a&&(e.expiredLanes|=s),o&=~s}if(a=je,n=ce,n=Ro(e,e===a?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,n===0||e===a&&(he===2||he===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&pr(l),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||jt(e,n)){if(a=n&-n,a===e.callbackPriority)return a;switch(l!==null&&pr(l),vr(n)){case 2:case 8:n=cu;break;case 32:n=Co;break;case 268435456:n=su;break;default:n=Co}return l=Nf.bind(null,e),n=dr(n,l),e.callbackPriority=a,e.callbackNode=n,a}return l!==null&&l!==null&&pr(l),e.callbackPriority=2,e.callbackNode=null,2}function Nf(e,a){if(Ae!==0&&Ae!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Ui()&&e.callbackNode!==n)return null;var l=ce;return l=Ro(e,e===je?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(vf(e,l,a),Af(e,Ea()),e.callbackNode!=null&&e.callbackNode===n?Nf.bind(null,e):null)}function xf(e,a){if(Ui())return null;vf(e,a,!0)}function ab(){mb(function(){(me&6)!==0?dr(ru,eb):Of()})}function ds(){if($n===0){var e=vl;e===0&&(e=zo,zo<<=1,(zo&261888)===0&&(zo=256)),$n=e}return $n}function Mf(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Mo(e)}function nb(e,a,n,l,t){if(a==="submit"&&n&&n.stateNode===t){var o=Mf((t[ma]||null).action),i=l.submitter;i&&(a=(a=i[ma]||null)?Mf(a.formAction):i.getAttribute("formAction"),a!==null&&(o=a,i=null));var s=new Lo("action","action",null,l,t);e.push({event:s,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if($n!==0){var p=new FormData(t,i);yc(n,{pending:!0,data:p,method:t.method,action:o},null,p)}}else typeof o=="function"&&(s.preventDefault(),p=new FormData(t,i),yc(n,{pending:!0,data:p,method:t.method,action:o},o,p))},currentTarget:t}]})}}for(var ps=0;ps<Hr.length;ps++){var fs=Hr[ps],lb=fs.toLowerCase(),tb=fs[0].toUpperCase()+fs.slice(1);Qa(lb,"on"+tb)}Qa(ld,"onAnimationEnd"),Qa(td,"onAnimationIteration"),Qa(od,"onAnimationStart"),Qa("dblclick","onDoubleClick"),Qa("focusin","onFocus"),Qa("focusout","onBlur"),Qa(fg,"onTransitionRun"),Qa(mg,"onTransitionStart"),Qa(vg,"onTransitionCancel"),Qa(id,"onTransitionEnd"),Dl("onMouseEnter",["mouseout","mouseover"]),Dl("onMouseLeave",["mouseout","mouseover"]),Dl("onPointerEnter",["pointerout","pointerover"]),Dl("onPointerLeave",["pointerout","pointerover"]),il("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),il("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),il("onBeforeInput",["compositionend","keypress","textInput","paste"]),il("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),il("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),il("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var to="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ob=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(to));function _f(e,a){a=(a&4)!==0;for(var n=0;n<e.length;n++){var l=e[n],t=l.event;l=l.listeners;e:{var o=void 0;if(a)for(var i=l.length-1;0<=i;i--){var s=l[i],p=s.instance,S=s.currentTarget;if(s=s.listener,p!==o&&t.isPropagationStopped())break e;o=s,t.currentTarget=S;try{o(t)}catch(R){wo(R)}t.currentTarget=null,o=p}else for(i=0;i<l.length;i++){if(s=l[i],p=s.instance,S=s.currentTarget,s=s.listener,p!==o&&t.isPropagationStopped())break e;o=s,t.currentTarget=S;try{o(t)}catch(R){wo(R)}t.currentTarget=null,o=p}}}}function re(e,a){var n=a[bu];n===void 0&&(n=a[bu]=new Set);var l=e+"__bubble";n.has(l)||(Df(a,e,2,!1),n.add(l))}function ms(e,a,n){var l=0;a&&(l|=4),Df(n,e,l,a)}var Hi="_reactListening"+Math.random().toString(36).slice(2);function vs(e){if(!e[Hi]){e[Hi]=!0,Su.forEach(function(n){n!=="selectionchange"&&(ob.has(n)||ms(n,!1,e),ms(n,!0,e))});var a=e.nodeType===9?e:e.ownerDocument;a===null||a[Hi]||(a[Hi]=!0,ms("selectionchange",!1,a))}}function Df(e,a,n,l){switch(Cm(a)){case 2:var t=$b;break;case 8:t=Fb;break;default:t=Us}n=t.bind(null,a,n,e),t=void 0,!Cr||a!=="touchstart"&&a!=="touchmove"&&a!=="wheel"||(t=!0),l?t!==void 0?e.addEventListener(a,n,{capture:!0,passive:t}):e.addEventListener(a,n,!0):t!==void 0?e.addEventListener(a,n,{passive:t}):e.addEventListener(a,n,!1)}function gs(e,a,n,l,t){var o=l;if((a&1)===0&&(a&2)===0&&l!==null)e:for(;;){if(l===null)return;var i=l.tag;if(i===3||i===4){var s=l.stateNode.containerInfo;if(s===t)break;if(i===4)for(i=l.return;i!==null;){var p=i.tag;if((p===3||p===4)&&i.stateNode.containerInfo===t)return;i=i.return}for(;s!==null;){if(i=ol(s),i===null)return;if(p=i.tag,p===5||p===6||p===26||p===27){l=o=i;continue e}s=s.parentNode}}l=l.return}_u(function(){var S=o,R=Er(n),x=[];e:{var h=rd.get(e);if(h!==void 0){var q=Lo,D=e;switch(e){case"keypress":if(Do(n)===0)break e;case"keydown":case"keyup":q=Pv;break;case"focusin":D="focus",q=Rr;break;case"focusout":D="blur",q=Rr;break;case"beforeblur":case"afterblur":q=Rr;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":q=Lu;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":q=xv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":q=Kv;break;case ld:case td:case od:q=Dv;break;case id:q=Iv;break;case"scroll":case"scrollend":q=Av;break;case"wheel":q=Fv;break;case"copy":case"cut":case"paste":q=Lv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":q=Bu;break;case"submit":q=Xv;break;case"toggle":case"beforetoggle":q=eg}var w=(a&4)!==0,ae=!w&&(e==="scroll"||e==="scrollend"),y=w?h!==null?h+"Capture":null:h;w=[];for(var m=S,j;m!==null;){var A=m;if(j=A.stateNode,A=A.tag,A!==5&&A!==26&&A!==27||j===null||y===null||(A=Tt(m,y),A!=null&&w.push(oo(m,A,j))),ae)break;m=m.return}0<w.length&&(h=new q(h,D,null,n,R),x.push({event:h,listeners:w}))}}if((a&7)===0){e:{if(q=e==="mouseover"||e==="pointerover",h=e==="mouseout"||e==="pointerout",q&&n!==Sr&&(D=n.relatedTarget||n.fromElement)&&(ol(D)||D[xl]))break e;(h||q)&&(D=R.window===R?R:(q=R.ownerDocument)?q.defaultView||q.parentWindow:window,h?(q=n.relatedTarget||n.toElement,h=S,q=q?ol(q):null,q!==null&&(ae=v(q),w=q.tag,q!==ae||w!==5&&w!==27&&w!==6)&&(q=null)):(h=null,q=S),h!==q&&(w=Lu,A="onMouseLeave",y="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(w=Bu,A="onPointerLeave",y="onPointerEnter",m="pointer"),ae=h==null?D:qt(h),j=q==null?D:qt(q),D=new w(A,m+"leave",h,n,R),D.target=ae,D.relatedTarget=j,A=null,ol(R)===S&&(w=new w(y,m+"enter",q,n,R),w.target=j,w.relatedTarget=ae,A=w),ae=A,w=h&&q?Re(h,q,ib):null,h!==null&&Uf(x,D,h,w,!1),q!==null&&ae!==null&&Uf(x,ae,q,w,!0)))}e:{if(h=S?qt(S):window,q=h.nodeName&&h.nodeName.toLowerCase(),q==="select"||q==="input"&&h.type==="file")var B=Xu;else if(Vu(h))if(ku)B=ug;else{B=cg;var se=rg}else q=h.nodeName,!q||q.toLowerCase()!=="input"||h.type!=="checkbox"&&h.type!=="radio"?S&&yr(S.elementType)&&(B=Xu):B=sg;if(B&&(B=B(e,S))){Zu(x,B,n,R);break e}se&&se(e,h,S)}switch(se=S?qt(S):window,e){case"focusin":(Vu(se)||se.contentEditable==="true")&&(Gl=se,Dr=S,Dt=null);break;case"focusout":Dt=Dr=Gl=null;break;case"mousedown":Ur=!0;break;case"contextmenu":case"mouseup":case"dragend":Ur=!1,ad(x,n,R);break;case"selectionchange":if(pg)break;case"keydown":case"keyup":ad(x,n,R)}var Y;if(Ar)e:{switch(e){case"compositionstart":var k="onCompositionStart";break e;case"compositionend":k="onCompositionEnd";break e;case"compositionupdate":k="onCompositionUpdate";break e}k=void 0}else wl?Yu(e,n)&&(k="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(k="onCompositionStart");k&&(wu&&n.locale!=="ko"&&(wl||k!=="onCompositionStart"?k==="onCompositionEnd"&&wl&&(Y=Du()):(Mn=R,zr="value"in Mn?Mn.value:Mn.textContent,wl=!0)),se=Bi(S,k),0<se.length&&(k=new Hu(k,e,null,n,R),x.push({event:k,listeners:se}),Y?k.data=Y:(Y=Pu(n),Y!==null&&(k.data=Y)))),(Y=ng?lg(e,n):tg(e,n))&&(k=Bi(S,"onBeforeInput"),0<k.length&&(se=new Hu("onBeforeInput","beforeinput",null,n,R),x.push({event:se,listeners:k}),se.data=Y)),nb(x,e,S,n,R)}_f(x,a)})}function oo(e,a,n){return{instance:e,listener:a,currentTarget:n}}function Bi(e,a){for(var n=a+"Capture",l=[];e!==null;){var t=e,o=t.stateNode;if(t=t.tag,t!==5&&t!==26&&t!==27||o===null||(t=Tt(e,n),t!=null&&l.unshift(oo(e,t,o)),t=Tt(e,a),t!=null&&l.push(oo(e,t,o))),e.tag===3)return l;e=e.return}return[]}function ib(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Uf(e,a,n,l,t){for(var o=a._reactName,i=[];n!==null&&n!==l;){var s=n,p=s.alternate,S=s.stateNode;if(s=s.tag,p!==null&&p===l)break;s!==5&&s!==26&&s!==27||S===null||(p=S,t?(S=Tt(n,o),S!=null&&i.unshift(oo(n,S,p))):t||(S=Tt(n,o),S!=null&&i.push(oo(n,S,p)))),n=n.return}i.length!==0&&e.push({event:a,listeners:i})}var rb=/\r\n?/g,cb=/\u0000|\uFFFD/g;function Lf(e){return(typeof e=="string"?e:""+e).replace(rb,`
`).replace(cb,"")}function Hf(e,a){return a=Lf(a),Lf(e)===a}function Se(e,a,n,l,t,o){switch(n){case"children":if(typeof l=="string")a==="body"||a==="textarea"&&l===""||Ll(e,l);else if(typeof l=="number"||typeof l=="bigint")a!=="body"&&Ll(e,""+l);else return;break;case"className":xo(e,"class",l);break;case"tabIndex":xo(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":xo(e,n,l);break;case"style":xu(e,l,o);return;case"data":if(a!=="object"){xo(e,"data",l);break}case"src":case"href":if(l===""&&(a!=="a"||n!=="href")){e.removeAttribute(n);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(n);break}l=Mo(l),e.setAttribute(n,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof o=="function"&&(n==="formAction"?(a!=="input"&&Se(e,a,"name",t.name,t,null),Se(e,a,"formEncType",t.formEncType,t,null),Se(e,a,"formMethod",t.formMethod,t,null),Se(e,a,"formTarget",t.formTarget,t,null)):(Se(e,a,"encType",t.encType,t,null),Se(e,a,"method",t.method,t,null),Se(e,a,"target",t.target,t,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(n);break}l=Mo(l),e.setAttribute(n,l);break;case"onClick":l!=null&&(e.onclick=$a);return;case"onScroll":l!=null&&re("scroll",e);return;case"onScrollEnd":l!=null&&re("scrollend",e);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(c(61));if(n=l.__html,n!=null){if(t.children!=null)throw Error(c(60));(o!=null?o.__html:void 0)!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}n=Mo(l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(n,l):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":l===!0?e.setAttribute(n,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(n,l):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(n,l):e.removeAttribute(n);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(n):e.setAttribute(n,l);break;case"popover":re("beforetoggle",e),re("toggle",e),No(e,"popover",l);break;case"xlinkActuate":pn(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":pn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":pn(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":pn(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":pn(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":pn(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":pn(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":pn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":pn(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":No(e,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=Rv.get(n)||n,No(e,n,l);else return}de=!0}function bs(e,a,n,l,t,o){switch(n){case"style":xu(e,l,o);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(c(61));if(n=l.__html,n!=null){if(t.children!=null)throw Error(c(60));(o!=null?o.__html:void 0)!==n&&(e.innerHTML=n)}}break;case"children":if(typeof l=="string")Ll(e,l);else if(typeof l=="number"||typeof l=="bigint")Ll(e,""+l);else return;break;case"onScroll":l!=null&&re("scroll",e);return;case"onScrollEnd":l!=null&&re("scrollend",e);return;case"onClick":l!=null&&(e.onclick=$a);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Eu.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(t=n.endsWith("Capture"),o=n.slice(2,t?n.length-7:void 0),a=e[ma]||null,a=a!=null?a[n]:null,typeof a=="function"&&e.removeEventListener(o,a,t),typeof l=="function")){typeof a!="function"&&a!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,l,t);break e}de=!0,n in e?e[n]=l:l===!0?e.setAttribute(n,""):No(e,n,l)}return}de=!0}function ea(e,a,n){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":re("error",e),re("load",e);var l=!1,t=!1,o;for(o in n)if(n.hasOwnProperty(o)){var i=n[o];if(i!=null)switch(o){case"src":l=!0;break;case"srcSet":t=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(c(137,a));default:Se(e,a,o,i,n,null)}}t&&Se(e,a,"srcSet",n.srcSet,n,null),l&&Se(e,a,"src",n.src,n,null);return;case"input":re("invalid",e);var s=o=i=t=null,p=null,S=null;for(l in n)if(n.hasOwnProperty(l)){var R=n[l];if(R!=null)switch(l){case"name":t=R;break;case"type":i=R;break;case"checked":p=R;break;case"defaultChecked":S=R;break;case"value":o=R;break;case"defaultValue":s=R;break;case"children":case"dangerouslySetInnerHTML":if(R!=null)throw Error(c(137,a));break;default:Se(e,a,l,R,n,null)}}Ru(e,o,s,p,S,i,t,!1);return;case"select":re("invalid",e),l=i=o=null;for(t in n)if(n.hasOwnProperty(t)&&(s=n[t],s!=null))switch(t){case"value":o=s;break;case"defaultValue":i=s;break;case"multiple":l=s;default:Se(e,a,t,s,n,null)}a=o,n=i,e.multiple=!!l,a!=null?Ul(e,!!l,a,!1):n!=null&&Ul(e,!!l,n,!0);return;case"textarea":re("invalid",e),o=t=l=null;for(i in n)if(n.hasOwnProperty(i)&&(s=n[i],s!=null))switch(i){case"value":l=s;break;case"defaultValue":t=s;break;case"children":o=s;break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(c(91));break;default:Se(e,a,i,s,n,null)}Au(e,l,t,o);return;case"option":for(p in n)if(n.hasOwnProperty(p)&&(l=n[p],l!=null))switch(p){case"selected":e.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:Se(e,a,p,l,n,null)}return;case"dialog":re("beforetoggle",e),re("toggle",e),re("cancel",e),re("close",e);break;case"iframe":case"object":re("load",e);break;case"video":case"audio":for(l=0;l<to.length;l++)re(to[l],e);break;case"image":re("error",e),re("load",e);break;case"details":re("toggle",e);break;case"embed":case"source":case"link":re("error",e),re("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(S in n)if(n.hasOwnProperty(S)&&(l=n[S],l!=null))switch(S){case"children":case"dangerouslySetInnerHTML":throw Error(c(137,a));default:Se(e,a,S,l,n,null)}return;default:if(yr(a)){for(R in n)n.hasOwnProperty(R)&&(l=n[R],l!==void 0&&bs(e,a,R,l,n,void 0));return}}for(s in n)n.hasOwnProperty(s)&&(l=n[s],l!=null&&Se(e,a,s,l,n,null))}var sb={};function ub(e,a,n,l){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var t=null,o=null,i=null,s=null,p=null,S=null,R=null;for(q in n){var x=n[q];if(n.hasOwnProperty(q)&&x!=null)switch(q){case"checked":break;case"value":break;case"defaultValue":p=x;default:l.hasOwnProperty(q)||Se(e,a,q,null,l,x)}}for(var h in l){var q=l[h];if(x=n[h],l.hasOwnProperty(h)&&(q!=null||x!=null))switch(h){case"type":q!==x&&(de=!0),o=q;break;case"name":q!==x&&(de=!0),t=q;break;case"checked":q!==x&&(de=!0),S=q;break;case"defaultChecked":q!==x&&(de=!0),R=q;break;case"value":q!==x&&(de=!0),i=q;break;case"defaultValue":q!==x&&(de=!0),s=q;break;case"children":case"dangerouslySetInnerHTML":if(q!=null)throw Error(c(137,a));break;default:q!==x&&Se(e,a,h,q,l,x)}}br(e,i,s,p,S,R,o,t);return;case"select":q=i=s=h=null;for(o in n)if(p=n[o],n.hasOwnProperty(o)&&p!=null)switch(o){case"value":break;case"multiple":q=p;default:l.hasOwnProperty(o)||Se(e,a,o,null,l,p)}for(t in l)if(o=l[t],p=n[t],l.hasOwnProperty(t)&&(o!=null||p!=null))switch(t){case"value":o!==p&&(de=!0),h=o;break;case"defaultValue":o!==p&&(de=!0),s=o;break;case"multiple":o!==p&&(de=!0),i=o;default:o!==p&&Se(e,a,t,o,l,p)}a=s,n=i,l=q,h!=null?Ul(e,!!n,h,!1):!!l!=!!n&&(a!=null?Ul(e,!!n,a,!0):Ul(e,!!n,n?[]:"",!1));return;case"textarea":q=h=null;for(s in n)if(t=n[s],n.hasOwnProperty(s)&&t!=null&&!l.hasOwnProperty(s))switch(s){case"value":break;case"children":break;default:Se(e,a,s,null,l,t)}for(i in l)if(t=l[i],o=n[i],l.hasOwnProperty(i)&&(t!=null||o!=null))switch(i){case"value":t!==o&&(de=!0),h=t;break;case"defaultValue":t!==o&&(de=!0),q=t;break;case"children":break;case"dangerouslySetInnerHTML":if(t!=null)throw Error(c(91));break;default:t!==o&&Se(e,a,i,t,l,o)}Ou(e,h,q);return;case"option":for(var D in n)if(h=n[D],n.hasOwnProperty(D)&&h!=null&&!l.hasOwnProperty(D))switch(D){case"selected":e.selected=!1;break;default:Se(e,a,D,null,l,h)}for(p in l)if(h=l[p],q=n[p],l.hasOwnProperty(p)&&h!==q&&(h!=null||q!=null))switch(p){case"selected":h!==q&&(de=!0),e.selected=h&&typeof h!="function"&&typeof h!="symbol";break;default:Se(e,a,p,h,l,q)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var w in n)h=n[w],n.hasOwnProperty(w)&&h!=null&&!l.hasOwnProperty(w)&&Se(e,a,w,null,l,h);for(S in l)if(h=l[S],q=n[S],l.hasOwnProperty(S)&&h!==q&&(h!=null||q!=null))switch(S){case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(c(137,a));break;default:Se(e,a,S,h,l,q)}return;default:if(yr(a)){for(var ae in n)h=n[ae],n.hasOwnProperty(ae)&&h!==void 0&&!l.hasOwnProperty(ae)&&bs(e,a,ae,void 0,l,h);for(R in l)h=l[R],q=n[R],!l.hasOwnProperty(R)||h===q||h===void 0&&q===void 0||bs(e,a,R,h,l,q);return}}for(var y in n)h=n[y],n.hasOwnProperty(y)&&h!=null&&!l.hasOwnProperty(y)&&Se(e,a,y,null,l,h);for(x in l)h=l[x],q=n[x],!l.hasOwnProperty(x)||h===q||h==null&&q==null||Se(e,a,x,h,l,q)}function Bf(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function db(){if(typeof performance.getEntriesByType=="function"){for(var e=0,a=0,n=performance.getEntriesByType("resource"),l=0;l<n.length;l++){var t=n[l],o=t.transferSize,i=t.initiatorType,s=t.duration;if(o&&s&&Bf(i)){for(i=0,s=t.responseEnd,l+=1;l<n.length;l++){var p=n[l],S=p.startTime;if(S>s)break;var R=p.transferSize,x=p.initiatorType;R&&Bf(x)&&(p=p.responseEnd,i+=R*(p<s?1:(s-S)/(p-S)))}if(--l,a+=8*(o+i)/(t.duration/1e3),e++,10<e)break}}if(0<e)return a/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var hs=null,ys=null;function io(e){return e.nodeType===9?e:e.ownerDocument}function wf(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Gf(e,a){if(e===0)switch(a){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&a==="foreignObject"?0:e}function Qf(e,a,n,l){return n=io(n).createElement(e),n[Je]=l,n[ma]=a,ea(n,e,a),Ye(n),n}function Ss(e,a){return e==="textarea"||e==="noscript"||typeof a.children=="string"||typeof a.children=="number"||typeof a.children=="bigint"||typeof a.dangerouslySetInnerHTML=="object"&&a.dangerouslySetInnerHTML!==null&&a.dangerouslySetInnerHTML.__html!=null}var Es=null;function pb(){var e=window.event;return e&&e.type==="popstate"?e===Es?!1:(Es=e,!0):(Es=null,!1)}var js=typeof setTimeout=="function"?setTimeout:void 0,fb=typeof clearTimeout=="function"?clearTimeout:void 0,Yf=typeof Promise=="function"?Promise:void 0,Pf=typeof requestAnimationFrame=="function"?requestAnimationFrame:js,mb=typeof queueMicrotask=="function"?queueMicrotask:typeof Yf<"u"?function(e){return Yf.resolve(null).then(e).catch(vb)}:js;function vb(e){setTimeout(function(){throw e})}function Fn(e){return e==="head"}function Vf(e,a){var n=a,l=0;do{var t=n.nextSibling;if(e.removeChild(n),t&&t.nodeType===8)if(n=t.data,n==="/$"||n==="/&"){if(l===0){e.removeChild(t),yt(a);return}l--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")l++;else if(n==="html")Ns(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Ns(n);for(var o=n.firstChild;o;){var i=o.nextSibling,s=o.nodeName;o[zt]||s==="SCRIPT"||s==="STYLE"||s==="LINK"&&o.rel.toLowerCase()==="stylesheet"||n.removeChild(o),o=i}}else n==="body"&&Ns(e.ownerDocument.body);n=t}while(n);yt(a)}function Zf(e,a){var n=e;e=0;do{var l=n.nextSibling;if(n.nodeType===1?a?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(a?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),l&&l.nodeType===8)if(n=l.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=l}while(n)}function Xf(e,a,n){if(a=CSS.escape(a)!==a?"r-"+btoa(a).replace(/=/g,""):a,e.style.viewTransitionName=a,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(a=e.getClientRects(),a.length===1)var l=1;else for(var t=l=0;t<a.length;t++){var o=a[t];0<o.width&&0<o.height&&l++}l===1&&(e=e.style,e.display=a.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function kf(e,a){e=e.style,a=a.style;var n=a!=null?a.hasOwnProperty("viewTransitionName")?a.viewTransitionName:a.hasOwnProperty("view-transition-name")?a["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=a!=null?a.hasOwnProperty("viewTransitionClass")?a.viewTransitionClass:a.hasOwnProperty("view-transition-class")?a["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(a==null?e.display=e.margin="":(n=a.display,e.display=n==null||typeof n=="boolean"?"":n,n=a.margin,n!=null?e.margin=n:(n=a.hasOwnProperty("marginTop")?a.marginTop:a["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,a=a.hasOwnProperty("marginBottom")?a.marginBottom:a["margin-bottom"],e.marginBottom=a==null||typeof a=="boolean"?"":a)))}function gb(e,a,n){return n=n.ownerDocument.defaultView,{rect:e,abs:a.position==="absolute"||a.position==="fixed",clip:a.clipPath!=="none"||a.overflow!=="visible"||a.filter!=="none"||a.mask!=="none"||a.mask!=="none"||a.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Cs(e){var a=e.getBoundingClientRect(),n=getComputedStyle(e);return gb(a,n,e)}function bb(e){return e.documentElement.clientHeight}function hb(e){this.addEventListener("load",e),this.addEventListener("error",e)}function yb(e,a,n,l,t,o,i,s,p){var S=a.nodeType===9?a:a.ownerDocument;try{var R=S.startViewTransition({update:function(){var h=S.defaultView,q=h.navigation&&h.navigation.transition,D=S.fonts.status;l();var w=[];if(D==="loaded"&&(bb(S),S.fonts.status==="loading"&&w.push(S.fonts.ready)),D=w.length,e!==null)for(var ae=e.suspenseyImages,y=0,m=0;m<ae.length;m++){var j=ae[m];if(!j.complete){var A=j.getBoundingClientRect();if(0<A.bottom&&0<A.right&&A.top<h.innerHeight&&A.left<h.innerWidth){if(y+=mm(j),y>Qi){w.length=D;break}j=new Promise(hb.bind(j)),w.push(j)}}}if(0<w.length)return h=Promise.race([Promise.all(w),new Promise(function(B){return setTimeout(B,500)})]).then(t,t),(q?Promise.allSettled([q.finished,h]):h).then(o,o);if(t(),q)return q.finished.then(o,o);o()},types:n});S.__reactViewTransition=R;var x=[];return R.ready.then(function(){for(var h=S.documentElement.getAnimations({subtree:!0}),q=0;q<h.length;q++){var D=h[q],w=D.effect,ae=w.pseudoElement;if(ae!=null&&ae.startsWith("::view-transition")){x.push(D),D=w.getKeyframes();for(var y=ae=void 0,m=!0,j=0;j<D.length;j++){var A=D[j],B=A.width;if(ae===void 0)ae=B;else if(ae!==B){m=!1;break}if(B=A.height,y===void 0)y=B;else if(y!==B){m=!1;break}delete A.width,delete A.height,A.transform==="none"&&delete A.transform}m&&ae!==void 0&&y!==void 0&&(w.setKeyframes(D),m=getComputedStyle(w.target,w.pseudoElement),m.width!==ae||m.height!==y)&&(m=D[0],m.width=ae,m.height=y,m=D[D.length-1],m.width=ae,m.height=y,w.setKeyframes(D))}}i()},function(h){S.__reactViewTransition===R&&(S.__reactViewTransition=null);try{if(typeof h=="object"&&h!==null)switch(h.name){case"InvalidStateError":(h.message==="View transition was skipped because document visibility state is hidden."||h.message==="Skipping view transition because document visibility state has become hidden."||h.message==="Skipping view transition because viewport size changed."||h.message==="Transition was aborted because of invalid state")&&(h=null)}h!==null&&p(h)}finally{l(),t(),i()}}),R.finished.finally(function(){for(var h=0;h<x.length;h++)x[h].cancel();S.__reactViewTransition===R&&(S.__reactViewTransition=null),s()}),R}catch{return l(),t(),i(),null}}function Tl(e,a){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+a+")"}Tl.prototype.animate=function(e,a){return a=typeof a=="number"?{duration:a}:K({},a),a.pseudoElement=this._selector,this._scope.animate(e,a)},Tl.prototype.getAnimations=function(){for(var e=this._scope,a=this._selector,n=e.getAnimations({subtree:!0}),l=[],t=0;t<n.length;t++){var o=n[t].effect;o!==null&&o.target===e&&o.pseudoElement===a&&l.push(n[t])}return l},Tl.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Kf(e){return{name:e,group:new Tl("group",e),imagePair:new Tl("image-pair",e),old:new Tl("old",e),new:new Tl("new",e)}}function xa(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}xa.prototype.addEventListener=function(e,a,n){var l=null,t=null;if(!(n!=null&&typeof n!="boolean"&&(l=n.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var o=this._eventListeners;if(If(o,e,a,n)===-1){var i=this,s=a;n!=null&&typeof n!="boolean"&&n.once===!0&&(s=function(p){i.removeEventListener(e,a,n),typeof a=="function"?a.call(this,p):a.handleEvent(p)}),l!==null&&(t=i.removeEventListener.bind(i,e,a,n),l.addEventListener("abort",t,{once:!0}),t=l.removeEventListener.bind(l,"abort",t)),l=ft(n),o.push({type:e,listener:a,optionsOrUseCapture:n,attachedListener:s,cleanup:t}),z(this._fragmentFiber.child,!1,Sb,e,s,l)}this._eventListeners=o}};function Sb(e,a,n,l){return fe(e).addEventListener(a,n,l),!1}xa.prototype.removeEventListener=function(e,a,n){var l=this._eventListeners;if(l!==null&&(a=If(l,e,a,n),a!==-1)){var t=l[a];n=t.attachedListener;var o=t.cleanup;t=ft(t.optionsOrUseCapture),z(this._fragmentFiber.child,!1,Eb,e,n,t),l.splice(a,1),o!==null&&o()}};function Eb(e,a,n,l){return fe(e).removeEventListener(a,n,l),!1}function ft(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Jf(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function If(e,a,n,l){if(e.length===0)return-1;l=Jf(l);for(var t=0;t<e.length;t++){var o=e[t];if(o.type===a&&o.listener===n&&Jf(o.optionsOrUseCapture)===l)return t}return-1}xa.prototype.dispatchEvent=function(e){var a=N(this._fragmentFiber);if(a===null)return!0;a=fe(a);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var l=a.nodeType===9?a.createComment(""):document.createTextNode("");if(n)for(var t=0;t<n.length;t++){var o=n[t];l.addEventListener(o.type,o.attachedListener,ft(o.optionsOrUseCapture))}if(a.appendChild(l),e=l.dispatchEvent(e),n)for(t=0;t<n.length;t++)o=n[t],l.removeEventListener(o.type,o.attachedListener,ft(o.optionsOrUseCapture));return a.removeChild(l),e}return a.dispatchEvent(e)},xa.prototype.focus=function(e){z(this._fragmentFiber.child,!0,$f,e,void 0,void 0)};function $f(e,a){return e.tag===6?!1:(e=fe(e),_b(e,a))}xa.prototype.focusLast=function(e){var a=[];z(this._fragmentFiber.child,!0,zs,a,void 0,void 0);for(var n=a.length-1;0<=n&&!$f(a[n],e);n--);};function zs(e,a){return a.push(e),!1}xa.prototype.blur=function(){var e=N(this._fragmentFiber);e!==null&&(e=fe(e),e=io(e).activeElement,e!==null&&z(this._fragmentFiber.child,!1,jb,e,void 0,void 0))};function jb(e,a){return e.tag===6?!1:(e=fe(e),e===a||e.contains(a)?(a.blur(),!0):!1)}xa.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),z(this._fragmentFiber.child,!1,Cb,e,void 0,void 0)};function Cb(e,a){return e.tag===6||(e=fe(e),a.observe(e)),!1}xa.prototype.unobserveUsing=function(e){var a=this._observers;if(a!==null&&a.has(e)){a.delete(e),z(this._fragmentFiber.child,!1,zb,e,void 0,void 0);for(var n=a=0;n<Xa.length;n++){var l=Xa[n];l.fragmentInstance===this&&l.observer===e?e.unobserve(l.instance):Xa[a++]=l}Xa.length=a}};function zb(e,a){return e.tag===6||(e=fe(e),a.unobserve(e)),!1}var Xa=[],qs=!1;function qb(e,a,n){Xa.push({fragmentInstance:e,observer:a,instance:n}),qs||(qs=!0,Db(function(){qs=!1;var l=Xa;Xa=[];for(var t=0;t<l.length;t++){var o=l[t];o.observer.unobserve(o.instance)}}))}xa.prototype.getClientRects=function(){var e=[];return z(this._fragmentFiber.child,!1,Tb,e,void 0,void 0),e};function Tb(e,a){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),a.push.apply(a,n.getClientRects())}else e=fe(e),a.push.apply(a,e.getClientRects());return!1}xa.prototype.getRootNode=function(e){var a=N(this._fragmentFiber);return a===null?this:fe(a).getRootNode(e)},xa.prototype.compareDocumentPosition=function(e){var a=N(this._fragmentFiber);if(a===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];z(this._fragmentFiber.child,!1,zs,n,void 0,void 0);var l=fe(a);if(n.length===0){if(n=l,P(this._fragmentFiber)){e:{for(a=this._fragmentFiber.return;a!==null;){if(a.tag===4){a=a.stateNode.containerInfo;break e}if(a.tag===3||a.tag===5||a.tag===27)break;a=a.return}a=null}a!=null&&(n=a)}a=this._fragmentFiber;var t=l=n.compareDocumentPosition(e);return n===e?t=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=Z(a)[1],n===null?t=Node.DOCUMENT_POSITION_PRECEDING:(e=fe(n).compareDocumentPosition(e),t=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),t|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}a=fe(n[0]),t=fe(n[n.length-1]);var o=P(this._fragmentFiber)?a.parentElement:l;if(o==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=o.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY,o=o.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY;var i=a.compareDocumentPosition(e),s=t.compareDocumentPosition(e),p=i&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=l&&o&&i&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,a=l&&a===e||o&&t===e||p||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&a===e||!o&&t===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:i,a&Node.DOCUMENT_POSITION_DISCONNECTED||a&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Rb(a,this._fragmentFiber,n[0],n[n.length-1],e)?a:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Rb(e,a,n,l,t){var o=ol(t);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!o)e:{for(;o!==null;){if(o.tag===7&&(o===a||o.alternate===a)){n=!0;break e}o=o.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(o===null)return o=t.ownerDocument,t===o||t===o.documentElement||t===o.body;e:{for(o=a,a=N(a);o!==null;){if(!(o.tag!==5&&o.tag!==3&&o.tag!==27||o!==a&&o.alternate!==a)){o=!0;break e}o=o.return}o=!1}return o}return e&Node.DOCUMENT_POSITION_PRECEDING?((a=!!o)&&!(a=o===n)&&(a=Re(n,o,fa),a===null?a=!1:(z(a,!0,Ne,o,n),o=De,De=null,a=o!==null)),a):e&Node.DOCUMENT_POSITION_FOLLOWING?((a=!!o)&&!(a=o===l)&&(a=Re(l,o,fa),a===null?a=!1:(z(a,!0,la,o,l),o=De,Qe=De=null,a=o!==null)),a):!1}function Ff(e,a){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,a?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}xa.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(c(566));var a=[];z(this._fragmentFiber.child,!1,zs,a,void 0,void 0);var n=e!==!1;if(a.length===0){var l=Z(this._fragmentFiber);if(l=n?l[1]||l[0]||N(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){e=fe(l),Ff(e,n);return}if(l=fe(l),l.nodeType!==9){if(l.nodeType===11){n="host"in l?l.host:null,n!==null&&n.scrollIntoView(e);return}l.scrollIntoView(e)}}for(l=n?a.length-1:0;l!==(n?-1:a.length);){var t=a[l];t.tag===6?(t=fe(t),Ff(t,n)):fe(t).scrollIntoView(e),l+=n?-1:1}};function Ob(e,a){return e=fe(e),Wf(e,a),!1}function Wf(e,a){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(a)}function em(e,a){var n=a._eventListeners;if(n!==null)for(var l=0;l<n.length;l++){var t=n[l];e.addEventListener(t.type,t.attachedListener,ft(t.optionsOrUseCapture))}e.nodeType!==3&&(n=a._observers,n!==null&&n.forEach(function(o){for(var i=0,s=0;s<Xa.length;s++){var p=Xa[s];(p.fragmentInstance!==a||p.observer!==o||p.instance!==e)&&(Xa[i++]=p)}Xa.length=i,o.observe(e)}),Wf(e,a))}function Ab(e,a){var n=a._eventListeners;if(n!==null)for(var l=0;l<n.length;l++){var t=n[l];e.removeEventListener(t.type,t.attachedListener,ft(t.optionsOrUseCapture))}e.nodeType!==3&&(n=a._observers,n!==null&&n.forEach(function(o){typeof o.rootMargin=="string"?qb(a,o,e):o.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(a))}function Ts(e){var a=e.firstChild;for(a&&a.nodeType===10&&(a=a.nextSibling);a;){var n=a;switch(a=a.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Ts(n),Ao(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function Nb(e,a,n,l){for(;e.nodeType===1;){var t=n;if(e.nodeName.toLowerCase()!==a.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[zt])switch(a){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(o=e.getAttribute("rel"),o==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(o!==t.rel||e.getAttribute("href")!==(t.href==null||t.href===""?null:t.href)||e.getAttribute("crossorigin")!==(t.crossOrigin==null?null:t.crossOrigin)||e.getAttribute("title")!==(t.title==null?null:t.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(o=e.getAttribute("src"),(o!==(t.src==null?null:t.src)||e.getAttribute("type")!==(t.type==null?null:t.type)||e.getAttribute("crossorigin")!==(t.crossOrigin==null?null:t.crossOrigin))&&o&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(a==="input"&&e.type==="hidden"){var o=t.name==null?null:""+t.name;if(t.type==="hidden"&&e.getAttribute("name")===o)return e}else return e;if(e=wa(e.nextSibling),e===null)break}return null}function xb(e,a,n){if(a==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=wa(e.nextSibling),e===null))return null;return e}function am(e,a){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=wa(e.nextSibling),e===null))return null;return e}function Rs(e){return e.data==="$?"||e.data==="$~"}function Os(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Mb(e,a){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=a;else if(e.data!=="$?"||n.readyState!=="loading")a();else{var l=function(){a(),n.removeEventListener("DOMContentLoaded",l)};n.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function wa(e){for(;e!=null;e=e.nextSibling){var a=e.nodeType;if(a===1||a===3)break;if(a===8){if(a=e.data,a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"||a==="F!"||a==="F")break;if(a==="/$"||a==="/&")return null}}return e}var As=null;function nm(e){e=e.nextSibling;for(var a=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(a===0)return wa(e.nextSibling);a--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||a++}e=e.nextSibling}return null}function lm(e){e=e.previousSibling;for(var a=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(a===0)return e;a--}else n!=="/$"&&n!=="/&"||a++}e=e.previousSibling}return null}function _b(e,a){function n(){l=!0}if(e.ownerDocument.activeElement===e)return!0;var l=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,a)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return l}function Db(e){Pf(function(){Pf(function(a){return e(a)})})}function tm(e,a,n){switch(a=io(n),e){case"html":if(e=a.documentElement,!e)throw Error(c(452));return e;case"head":if(e=a.head,!e)throw Error(c(453));return e;case"body":if(e=a.body,!e)throw Error(c(454));return e;default:throw Error(c(451))}}function om(e,a,n){for(var l in n){var t=n[l];n.hasOwnProperty(l)&&t!=null&&Se(e,a,l,null,sb,t)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===$a&&(e.onclick=null),Ao(e)}function Ns(e){for(var a=e.attributes;a.length;)e.removeAttributeNode(a[0]);Ao(e)}var Ga=new Map,im=new Set;function ro(e){if(typeof e.getRootNode=="function"){var a=e.getRootNode();if(a.nodeType===9||a.nodeType===11)return a}return e.nodeType===9?e:e.ownerDocument}var qn=J.d;J.d={f:Ub,r:Lb,D:Hb,C:Bb,L:wb,m:Gb,X:Yb,S:Qb,M:Pb};function Ub(){var e=qn.f(),a=Mi();return e||a}function Lb(e){var a=Ml(e);a!==null&&a.tag===5&&a.type==="form"?rp(a):qn.r(e)}var mt=typeof document>"u"?null:document;function rm(e,a,n){var l=mt;if(l&&typeof a=="string"&&a){var t=Ma(a);t='link[rel="'+e+'"][href="'+t+'"]',typeof n=="string"&&(t+='[crossorigin="'+n+'"]'),im.has(t)||(im.add(t),e={rel:e,crossOrigin:n,href:a},l.querySelector(t)===null&&(a=l.createElement("link"),ea(a,"link",e),Ye(a),l.head.appendChild(a)))}}function Hb(e){qn.D(e),rm("dns-prefetch",e,null)}function Bb(e,a){qn.C(e,a),rm("preconnect",e,a)}function wb(e,a,n){qn.L(e,a,n);var l=mt;if(l&&e&&a){var t='link[rel="preload"][as="'+Ma(a)+'"]';a==="image"&&n&&n.imageSrcSet?(t+='[imagesrcset="'+Ma(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(t+='[imagesizes="'+Ma(n.imageSizes)+'"]')):t+='[href="'+Ma(e)+'"]';var o=t;switch(a){case"style":o=vt(e);break;case"script":o=gt(e)}if(!(Ga.has(o)||(e=K({rel:"preload",href:a==="image"&&n&&n.imageSrcSet?void 0:e,as:a},n),Ga.set(o,e),l.querySelector(t)!==null||a==="style"&&l.querySelector(co(o))||a==="script"&&l.querySelector(so(o))))){var i=l.createElement("link");ea(i,"link",e),a==="style"&&(i[Oo]=!0,i.onload=i.onerror=function(){yu(i)}),Ye(i),l.head.appendChild(i)}}}function Gb(e,a){qn.m(e,a);var n=mt;if(n&&e){var l=a&&typeof a.as=="string"?a.as:"script",t='link[rel="modulepreload"][as="'+Ma(l)+'"][href="'+Ma(e)+'"]',o=t;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":o=gt(e)}if(!Ga.has(o)&&(e=K({rel:"modulepreload",href:e},a),Ga.set(o,e),n.querySelector(t)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(so(o)))return}l=n.createElement("link"),ea(l,"link",e),Ye(l),n.head.appendChild(l)}}}function Qb(e,a,n){qn.S(e,a,n);var l=mt;if(l&&e){var t=_l(l).hoistableStyles,o=vt(e);a=a||"default";var i=t.get(o);if(!i){var s={loading:0,preload:null};if(i=l.querySelector(co(o)))s.loading=5;else{e=K({rel:"stylesheet",href:e,"data-precedence":a},n),(n=Ga.get(o))&&xs(e,n);var p=i=l.createElement("link");Ye(p),ea(p,"link",e),p._p=new Promise(function(S,R){p.onload=S,p.onerror=R}),p.addEventListener("load",function(){s.loading|=1}),p.addEventListener("error",function(){s.loading|=2}),s.loading|=4,wi(i,a,l)}i={type:"stylesheet",instance:i,count:1,state:s},t.set(o,i)}}}function Yb(e,a){qn.X(e,a);var n=mt;if(n&&e){var l=_l(n).hoistableScripts,t=gt(e),o=l.get(t);o||(o=n.querySelector(so(t)),o||(e=K({src:e,async:!0},a),(a=Ga.get(t))&&Ms(e,a),o=n.createElement("script"),Ye(o),ea(o,"link",e),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},l.set(t,o))}}function Pb(e,a){qn.M(e,a);var n=mt;if(n&&e){var l=_l(n).hoistableScripts,t=gt(e),o=l.get(t);o||(o=n.querySelector(so(t)),o||(e=K({src:e,async:!0,type:"module"},a),(a=Ga.get(t))&&Ms(e,a),o=n.createElement("script"),Ye(o),ea(o,"link",e),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},l.set(t,o))}}function cm(e,a,n,l){var t=(t=An.current)?ro(t):null;if(!t)throw Error(c(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=vt(n.href),a=_l(t).hoistableStyles,l=a.get(n),l||(l={type:"style",instance:null,count:0,state:null},a.set(n,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=vt(n.href);var o=_l(t).hoistableStyles,i=o.get(e);if(i||(t=t.ownerDocument||t,i={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},o.set(e,i),(o=t.querySelector(co(e)))?o._p||(i.instance=o,i.state.loading=5):(o=Ga.get(e),o||(o={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Ga.set(e,o)),Vb(t,e,o,i.state))),a&&l===null)throw Error(c(528,""));return i}if(a&&l!==null)throw Error(c(529,""));return null;case"script":return a=n.async,n=n.src,typeof n=="string"&&a&&typeof a!="function"&&typeof a!="symbol"?(n=gt(n),a=_l(t).hoistableScripts,l=a.get(n),l||(l={type:"script",instance:null,count:0,state:null},a.set(n,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(c(444,e))}}function vt(e){return'href="'+Ma(e)+'"'}function co(e){return'link[rel="stylesheet"]['+e+"]"}function sm(e){return K({},e,{"data-precedence":e.precedence,precedence:null})}function Vb(e,a,n,l){if(a=e.querySelector('link[rel="preload"][as="style"]['+a+"]")){if(a[Oo]!==!0){l.loading=1;return}}else a=e.createElement("link"),a[Oo]=!0,a.onload=a.onerror=yu.bind(null,a),ea(a,"link",n),Ye(a),e.head.appendChild(a);l.preload=a,a.addEventListener("load",function(){return l.loading|=1}),a.addEventListener("error",function(){return l.loading|=2})}function gt(e){return'[src="'+Ma(e)+'"]'}function so(e){return"script[async]"+e}function um(e,a,n){if(a.count++,a.instance===null)switch(a.type){case"style":var l=e.querySelector('style[data-href~="'+Ma(n.href)+'"]');if(l)return a.instance=l,Ye(l),l;var t=K({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),Ye(l),ea(l,"style",t),wi(l,n.precedence,e),a.instance=l;case"stylesheet":t=vt(n.href);var o=e.querySelector(co(t));if(o)return a.state.loading|=4,a.instance=o,Ye(o),o;l=sm(n),(t=Ga.get(t))&&xs(l,t),o=(e.ownerDocument||e).createElement("link"),Ye(o);var i=o;return i._p=new Promise(function(s,p){i.onload=s,i.onerror=p}),ea(o,"link",l),a.state.loading|=4,wi(o,n.precedence,e),a.instance=o;case"script":return o=gt(n.src),(t=e.querySelector(so(o)))?(a.instance=t,Ye(t),t):(l=n,(t=Ga.get(o))&&(l=K({},n),Ms(l,t)),e=e.ownerDocument||e,t=e.createElement("script"),Ye(t),ea(t,"link",l),e.head.appendChild(t),a.instance=t);case"void":return null;default:throw Error(c(443,a.type))}else a.type==="stylesheet"&&(a.state.loading&4)===0&&(l=a.instance,a.state.loading|=4,wi(l,n.precedence,e));return a.instance}function wi(e,a,n){for(var l=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),t=l.length?l[l.length-1]:null,o=t,i=0;i<l.length;i++){var s=l[i];if(s.dataset.precedence===a)o=s;else if(o!==t)break}o?o.parentNode.insertBefore(e,o.nextSibling):(a=n.nodeType===9?n.head:n,a.insertBefore(e,a.firstChild))}function xs(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.title==null&&(e.title=a.title)}function Ms(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.integrity==null&&(e.integrity=a.integrity)}var Gi=null;function dm(e,a,n){if(Gi===null){var l=new Map,t=Gi=new Map;t.set(n,l)}else t=Gi,l=t.get(n),l||(l=new Map,t.set(n,l));if(l.has(e))return l;for(l.set(e,null),n=n.getElementsByTagName(e),t=0;t<n.length;t++){var o=n[t];if(!(o[zt]||o[Je]||e==="link"&&o.getAttribute("rel")==="stylesheet")&&o.namespaceURI!=="http://www.w3.org/2000/svg"){var i=o.getAttribute(a)||"";i=e+i;var s=l.get(i);s?s.push(o):l.set(i,[o])}}return l}function _s(e,a,n){e=e.ownerDocument||e,e.head.insertBefore(n,a==="title"?e.querySelector("head > title"):null)}function Zb(e,a,n){if(n===1||a.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof a.precedence!="string"||typeof a.href!="string"||a.href==="")break;return!0;case"link":if(typeof a.rel!="string"||typeof a.href!="string"||a.href===""||a.onLoad||a.onError)break;switch(a.rel){case"stylesheet":return e=a.disabled,typeof a.precedence=="string"&&e==null;default:return!0}case"script":if(a.async&&typeof a.async!="function"&&typeof a.async!="symbol"&&!a.onLoad&&!a.onError&&a.src&&typeof a.src=="string")return!0}return!1}function pm(e,a){return e==="img"&&a.src!=null&&a.src!==""&&a.onLoad==null&&a.loading!=="lazy"}function fm(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function mm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function vm(e,a){typeof a.decode=="function"&&(e.imgCount++,a.complete||(e.imgBytes+=mm(a),e.suspenseyImages.push(a)),e=Kb.bind(e),a.decode().then(e,e))}function Xb(e,a,n,l){if(n.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var t=vt(l.href),o=a.querySelector(co(t));if(o){a=o._p,a!==null&&typeof a=="object"&&typeof a.then=="function"&&(e.count++,e=uo.bind(e),a.then(e,e)),n.state.loading|=4,n.instance=o,Ye(o);return}o=a.ownerDocument||a,l=sm(l),(t=Ga.get(t))&&xs(l,t),o=o.createElement("link"),Ye(o);var i=o;i._p=new Promise(function(s,p){i.onload=s,i.onerror=p}),ea(o,"link",l),n.instance=o}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,a),(a=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=uo.bind(e),a.addEventListener("load",n),a.addEventListener("error",n))}}var Qi=0;function kb(e,a){return e.stylesheets&&e.count===0&&Pi(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var l=setTimeout(function(){if(e.stylesheets&&Pi(e,e.stylesheets),e.unsuspend){var o=e.unsuspend;e.unsuspend=null,o()}},6e4+a);0<e.imgBytes&&Qi===0&&(Qi=62500*db());var t=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Pi(e,e.stylesheets),e.unsuspend)){var o=e.unsuspend;e.unsuspend=null,o()}},(e.imgBytes>Qi?50:800)+a);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(l),clearTimeout(t)}}:null}function gm(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Pi(e,e.stylesheets);else if(e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}}}function uo(){this.count--,gm(this)}function Kb(){this.imgCount--,gm(this)}var Yi=null;function Pi(e,a){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Yi=new Map,a.forEach(Jb,e),Yi=null,uo.call(e))}function Jb(e,a){if(!(a.state.loading&4)){var n=Yi.get(e);if(n)var l=n.get(null);else{n=new Map,Yi.set(e,n);for(var t=e.querySelectorAll("link[data-precedence],style[data-precedence]"),o=0;o<t.length;o++){var i=t[o];(i.nodeName==="LINK"||i.getAttribute("media")!=="not all")&&(n.set(i.dataset.precedence,i),l=i)}l&&n.set(null,l)}t=a.instance,i=t.getAttribute("data-precedence"),o=n.get(i)||l,o===l&&n.set(null,t),n.set(i,t),this.count++,l=uo.bind(this),t.addEventListener("load",l),t.addEventListener("error",l),o?o.parentNode.insertBefore(t,o.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(t,e.firstChild)),a.state.loading|=4}}var bt={$$typeof:Ue,Provider:null,Consumer:null,_currentValue:un,_currentValue2:un,_threadCount:0};function Ib(e,a,n,l,t,o,i,s,p){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=fr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=fr(0),this.hiddenUpdates=fr(null),this.identifierPrefix=l,this.onUncaughtError=t,this.onCaughtError=o,this.onRecoverableError=i,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=p,this.transitionTypes=null,this.incompleteTransitions=new Map}function bm(e,a,n,l,t,o,i,s,p,S,R,x){return e=new Ib(e,a,n,i,p,S,R,x,s),a=1,o===!0&&(a|=24),o=va(3,null,null,a),e.current=o,o.stateNode=e,a=Kr(),a.refCount++,e.pooledCache=a,a.refCount++,o.memoizedState={element:l,isDehydrated:n,cache:a},Fr(o),e}function hm(e){return e?(e=Pl,e):Pl}function ym(e,a,n,l,t,o){t=hm(t),l.context===null?l.context=t:l.pendingContext=t,l=Gn(a),l.payload={element:n},o=o===void 0?null:o,o!==null&&(l.callback=o),n=Qn(e,l,a),n!==null&&(ya(n,e,a),Qt(n,e,a))}function Sm(e,a){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<a?n:a}}function Ds(e,a){Sm(e,a),(e=e.alternate)&&Sm(e,a)}function Em(e){if(e.tag===13||e.tag===31){var a=sl(e,67108864);a!==null&&ya(a,e,67108864),Ds(e,67108864)}}function jm(e){if(e.tag===13||e.tag===31){var a=Na();a=mr(a);var n=sl(e,a);n!==null&&ya(n,e,a),Ds(e,a)}}var ht=!0;function $b(e,a,n,l){var t=G.T;G.T=null;var o=J.p;try{J.p=2,Us(e,a,n,l)}finally{J.p=o,G.T=t}}function Fb(e,a,n,l){var t=G.T;G.T=null;var o=J.p;try{J.p=8,Us(e,a,n,l)}finally{J.p=o,G.T=t}}function Us(e,a,n,l){if(ht){var t=Ls(l);if(t===null)gs(e,a,l,Vi,n),zm(e,l);else if(eh(t,e,a,n,l))l.stopPropagation();else if(zm(e,l),a&4&&-1<Wb.indexOf(e)){for(;t!==null;){var o=Ml(t);if(o!==null)switch(o.tag){case 3:if(o=o.stateNode,o.current.memoizedState.isDehydrated){var i=tl(o.pendingLanes);if(i!==0){var s=o;for(s.pendingLanes|=2,s.entangledLanes|=2;i;){var p=1<<31-Ca(i);s.entanglements[1]|=p,i&=~p}cn(o),(me&6)===0&&(Ai=Ea()+500,lo(0))}}break;case 31:case 13:s=sl(o,2),s!==null&&ya(s,o,2),Mi(),Ds(o,2)}if(o=Ls(l),o===null&&gs(e,a,l,Vi,n),o===t)break;t=o}t!==null&&l.stopPropagation()}else gs(e,a,l,null,n)}}function Ls(e){return e=Er(e),Hs(e)}var Vi=null;function Hs(e){if(Vi=null,e=ol(e),e!==null){var a=v(e);if(a===null)e=null;else{var n=a.tag;if(n===13){if(e=O(a),e!==null)return e;e=null}else if(n===31){if(e=E(a),e!==null)return e;e=null}else if(n===3){if(a.stateNode.current.memoizedState.isDehydrated)return a.tag===3?a.stateNode.containerInfo:null;e=null}else a!==e&&(e=null)}}return Vi=e,null}function Cm(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(dv()){case ru:return 2;case cu:return 8;case Co:case pv:return 32;case su:return 268435456;default:return 32}default:return 32}}var Bs=!1,Wn=null,el=null,al=null,po=new Map,fo=new Map,nl=[],Wb="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function zm(e,a){switch(e){case"focusin":case"focusout":Wn=null;break;case"dragenter":case"dragleave":el=null;break;case"mouseover":case"mouseout":al=null;break;case"pointerover":case"pointerout":po.delete(a.pointerId);break;case"gotpointercapture":case"lostpointercapture":fo.delete(a.pointerId)}}function mo(e,a,n,l,t,o){return e===null||e.nativeEvent!==o?(e={blockedOn:a,domEventName:n,eventSystemFlags:l,nativeEvent:o,targetContainers:[t]},a!==null&&(a=Ml(a),a!==null&&Em(a)),e):(e.eventSystemFlags|=l,a=e.targetContainers,t!==null&&a.indexOf(t)===-1&&a.push(t),e)}function eh(e,a,n,l,t){switch(a){case"focusin":return Wn=mo(Wn,e,a,n,l,t),!0;case"dragenter":return el=mo(el,e,a,n,l,t),!0;case"mouseover":return al=mo(al,e,a,n,l,t),!0;case"pointerover":var o=t.pointerId;return po.set(o,mo(po.get(o)||null,e,a,n,l,t)),!0;case"gotpointercapture":return o=t.pointerId,fo.set(o,mo(fo.get(o)||null,e,a,n,l,t)),!0}return!1}function qm(e){var a=ol(e.target);if(a!==null){var n=v(a);if(n!==null){if(a=n.tag,a===13){if(a=O(n),a!==null){e.blockedOn=a,gu(e.priority,function(){jm(n)});return}}else if(a===31){if(a=E(n),a!==null){e.blockedOn=a,gu(e.priority,function(){jm(n)});return}}else if(a===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Zi(e){if(e.blockedOn!==null)return!1;for(var a=e.targetContainers;0<a.length;){var n=Ls(e.nativeEvent);if(n===null){n=e.nativeEvent;var l=new n.constructor(n.type,n);Sr=l,n.target.dispatchEvent(l),Sr=null}else return a=Ml(n),a!==null&&Em(a),e.blockedOn=n,!1;a.shift()}return!0}function Tm(e,a,n){Zi(e)&&n.delete(a)}function ah(){Bs=!1,Wn!==null&&Zi(Wn)&&(Wn=null),el!==null&&Zi(el)&&(el=null),al!==null&&Zi(al)&&(al=null),po.forEach(Tm),fo.forEach(Tm)}function Xi(e,a){e.blockedOn===a&&(e.blockedOn=null,Bs||(Bs=!0,u.unstable_scheduleCallback(u.unstable_NormalPriority,ah)))}var ki=null;function Rm(e){ki!==e&&(ki=e,u.unstable_scheduleCallback(u.unstable_NormalPriority,function(){ki===e&&(ki=null);for(var a=0;a<e.length;a+=3){var n=e[a],l=e[a+1],t=e[a+2];if(typeof l!="function"){if(Hs(l||n)===null)continue;break}var o=Ml(n);o!==null&&(e.splice(a,3),a-=3,yc(o,{pending:!0,data:t,method:n.method,action:l},l,t))}}))}function yt(e){function a(p){return Xi(p,e)}Wn!==null&&Xi(Wn,e),el!==null&&Xi(el,e),al!==null&&Xi(al,e),po.forEach(a),fo.forEach(a);for(var n=0;n<nl.length;n++){var l=nl[n];l.blockedOn===e&&(l.blockedOn=null)}for(;0<nl.length&&(n=nl[0],n.blockedOn===null);)qm(n),n.blockedOn===null&&nl.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(l=0;l<n.length;l+=3){var t=n[l],o=n[l+1],i=t[ma]||null;if(typeof o=="function")i||Rm(n);else if(i){var s=null;if(o&&o.hasAttribute("formAction")){if(t=o,i=o[ma]||null)s=i.formAction;else if(Hs(t)!==null)continue}else s=i.action;typeof s=="function"?n[l+1]=s:(n.splice(l,3),l-=3),Rm(n)}}}function Om(){function e(o){o.canIntercept&&o.info==="react-transition"&&o.intercept({handler:function(){return new Promise(function(i){return t=i})},focusReset:"manual",scroll:"manual"})}function a(){t!==null&&(t(),t=null),l||setTimeout(n,20)}function n(){if(!l&&!navigation.transition){var o=navigation.currentEntry;o&&o.url!=null&&navigation.navigate(o.url,{state:o.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,t=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",a),navigation.addEventListener("navigateerror",a),setTimeout(n,100),function(){l=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",a),navigation.removeEventListener("navigateerror",a),t!==null&&(t(),t=null)}}}function ws(e){this._internalRoot=e}Ki.prototype.render=ws.prototype.render=function(e){var a=this._internalRoot;if(a===null)throw Error(c(409));var n=a.current,l=Na();ym(n,l,e,a,null,null)},Ki.prototype.unmount=ws.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var a=e.containerInfo;ym(e.current,2,null,e,null,null),Mi(),a[xl]=null}};function Ki(e){this._internalRoot=e}Ki.prototype.unstable_scheduleHydration=function(e){if(e){var a=vu();e={blockedOn:null,target:e,priority:a};for(var n=0;n<nl.length&&a!==0&&a<nl[n].priority;n++);nl.splice(n,0,e),n===0&&qm(e)}};var Am=r.version;if(Am!=="19.3.1")throw Error(c(527,Am,"19.3.1"));J.findDOMNode=function(e){var a=e._reactInternals;if(a===void 0)throw typeof e.render=="function"?Error(c(188)):(e=Object.keys(e).join(","),Error(c(268,e)));return e=T(a),e=e!==null?C(e):null,e=e===null?null:e.stateNode,e};var nh={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:G,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ji=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ji.isDisabled&&Ji.supportsFiber)try{Et=Ji.inject(nh),ja=Ji}catch{}}return vo.createRoot=function(e,a){if(!f(e))throw Error(c(299));var n=!1,l="",t=bp,o=hp,i=yp;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(t=a.onUncaughtError),a.onCaughtError!==void 0&&(o=a.onCaughtError),a.onRecoverableError!==void 0&&(i=a.onRecoverableError)),a=bm(e,1,!1,null,null,n,l,null,t,o,i,Om),e[xl]=a.current,vs(e),new ws(a)},vo.hydrateRoot=function(e,a,n){if(!f(e))throw Error(c(299));var l=!1,t="",o=bp,i=hp,s=yp,p=null;return n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(t=n.identifierPrefix),n.onUncaughtError!==void 0&&(o=n.onUncaughtError),n.onCaughtError!==void 0&&(i=n.onCaughtError),n.onRecoverableError!==void 0&&(s=n.onRecoverableError),n.formState!==void 0&&(p=n.formState)),a=bm(e,1,!0,a,n??null,l,t,p,o,i,s,Om),a.context=hm(null),n=a.current,l=Na(),l=mr(l),t=Gn(l),t.callback=null,Qn(n,t,l),n=l,a.current.lanes=n,Ct(a,n),cn(a),e[xl]=a.current,vs(e),new Ki(a)},vo.version="19.3.1",vo}var Hm;function fh(){if(Hm)return Qs.exports;Hm=1;function u(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u)}catch(r){console.error(r)}}return u(),Qs.exports=ph(),Qs.exports}var mh=fh();function Is(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var Ol=Is();function km(u){Ol=u}var ho={exec:()=>null};function be(u,r=""){let d=typeof u=="string"?u:u.source;const c={replace:(f,v)=>{let O=typeof v=="string"?v:v.source;return O=O.replace(pa.caret,"$1"),d=d.replace(f,O),c},getRegex:()=>new RegExp(d,r)};return c}var pa={codeRemoveIndent:/^(?: {1,4}| {0,3}\t)/gm,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^(\s+)(?:```)/,beginningSpace:/^\s+/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,multipleSpaceGlobal:/\s+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+) *)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,listReplaceTabs:/^\t+/,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\] /,listReplaceTask:/^\[[ xX]\] +/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableDelimiter:/[:|]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,unescapeTest:/&(#(?:\d+)|(?:#x[0-9A-Fa-f]+)|(?:\w+));?/ig,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:u=>new RegExp(`^( {0,3}${u})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:u=>new RegExp(`^ {0,${Math.min(3,u-1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),hrRegex:u=>new RegExp(`^ {0,${Math.min(3,u-1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),fencesBeginRegex:u=>new RegExp(`^ {0,${Math.min(3,u-1)}}(?:\`\`\`|~~~)`),headingBeginRegex:u=>new RegExp(`^ {0,${Math.min(3,u-1)}}#`),htmlBeginRegex:u=>new RegExp(`^ {0,${Math.min(3,u-1)}}<(?:[a-z].*>|!--)`,"i")},vh=/^(?:[ \t]*(?:\n|$))+/,gh=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,bh=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/,yo=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,hh=/^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,$s=/(?:[*+-]|\d{1,9}[.)])/,Km=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/,Jm=be(Km).replace(/bull/g,$s).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/\|table/g,"").getRegex(),yh=be(Km).replace(/bull/g,$s).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(),Fs=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/,Sh=/^[^\n]+/,Ws=/(?!\s*\])(?:\\.|[^\[\]\\])+/,Eh=be(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label",Ws).replace("title",/(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(),jh=be(/^( {0,3}bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g,$s).getRegex(),lr="address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul",eu=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,Ch=be("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))","i").replace("comment",eu).replace("tag",lr).replace("attribute",/ +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(),Im=be(Fs).replace("hr",yo).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("|table","").replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",lr).getRegex(),zh=be(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph",Im).getRegex(),au={blockquote:zh,code:gh,def:Eh,fences:bh,heading:hh,hr:yo,html:Ch,lheading:Jm,list:jh,newline:vh,paragraph:Im,table:ho,text:Sh},Bm=be("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr",yo).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("blockquote"," {0,3}>").replace("code","(?: {4}| {0,3}	)[^\\n]").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",lr).getRegex(),qh={...au,lheading:yh,table:Bm,paragraph:be(Fs).replace("hr",yo).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("table",Bm).replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)]) ").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",lr).getRegex()},Th={...au,html:be(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment",eu).replace(/tag/g,"(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:ho,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:be(Fs).replace("hr",yo).replace("heading",` *#{1,6} *[^
]`).replace("lheading",Jm).replace("|table","").replace("blockquote"," {0,3}>").replace("|fences","").replace("|list","").replace("|html","").replace("|tag","").getRegex()},Rh=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,Oh=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,$m=/^( {2,}|\\)\n(?!\s*$)/,Ah=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,tr=/[\p{P}\p{S}]/u,nu=/[\s\p{P}\p{S}]/u,Fm=/[^\s\p{P}\p{S}]/u,Nh=be(/^((?![*_])punctSpace)/,"u").replace(/punctSpace/g,nu).getRegex(),Wm=/(?!~)[\p{P}\p{S}]/u,xh=/(?!~)[\s\p{P}\p{S}]/u,Mh=/(?:[^\s\p{P}\p{S}]|~)/u,_h=/\[[^[\]]*?\]\((?:\\.|[^\\\(\)]|\((?:\\.|[^\\\(\)])*\))*\)|`[^`]*?`|<[^<>]*?>/g,ev=/^(?:\*+(?:((?!\*)punct)|[^\s*]))|^_+(?:((?!_)punct)|([^\s_]))/,Dh=be(ev,"u").replace(/punct/g,tr).getRegex(),Uh=be(ev,"u").replace(/punct/g,Wm).getRegex(),av="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)",Lh=be(av,"gu").replace(/notPunctSpace/g,Fm).replace(/punctSpace/g,nu).replace(/punct/g,tr).getRegex(),Hh=be(av,"gu").replace(/notPunctSpace/g,Mh).replace(/punctSpace/g,xh).replace(/punct/g,Wm).getRegex(),Bh=be("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)","gu").replace(/notPunctSpace/g,Fm).replace(/punctSpace/g,nu).replace(/punct/g,tr).getRegex(),wh=be(/\\(punct)/,"gu").replace(/punct/g,tr).getRegex(),Gh=be(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme",/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email",/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),Qh=be(eu).replace("(?:-->|$)","-->").getRegex(),Yh=be("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment",Qh).replace("attribute",/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),Wi=/(?:\[(?:\\.|[^\[\]\\])*\]|\\.|`[^`]*`|[^\[\]\\`])*?/,Ph=be(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]*(?:\n[ \t]*)?)(title))?\s*\)/).replace("label",Wi).replace("href",/<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title",/"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(),nv=be(/^!?\[(label)\]\[(ref)\]/).replace("label",Wi).replace("ref",Ws).getRegex(),lv=be(/^!?\[(ref)\](?:\[\])?/).replace("ref",Ws).getRegex(),Vh=be("reflink|nolink(?!\\()","g").replace("reflink",nv).replace("nolink",lv).getRegex(),lu={_backpedal:ho,anyPunctuation:wh,autolink:Gh,blockSkip:_h,br:$m,code:Oh,del:ho,emStrongLDelim:Dh,emStrongRDelimAst:Lh,emStrongRDelimUnd:Bh,escape:Rh,link:Ph,nolink:lv,punctuation:Nh,reflink:nv,reflinkSearch:Vh,tag:Yh,text:Ah,url:ho},Zh={...lu,link:be(/^!?\[(label)\]\((.*?)\)/).replace("label",Wi).getRegex(),reflink:be(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label",Wi).getRegex()},Xs={...lu,emStrongRDelimAst:Hh,emStrongLDelim:Uh,url:be(/^((?:ftp|https?):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/,"i").replace("email",/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\.|[^\\])*?(?:\\.|[^\s~\\]))\1(?=[^~]|$)/,text:/^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|https?:\/\/|ftp:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/},Xh={...Xs,br:be($m).replace("{2,}","*").getRegex(),text:be(Xs.text).replace("\\b_","\\b_| {2,}\\n").replace(/\{2,\}/g,"*").getRegex()},Ii={normal:au,gfm:qh,pedantic:Th},go={normal:lu,gfm:Xs,breaks:Xh,pedantic:Zh},kh={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},wm=u=>kh[u];function sn(u,r){if(r){if(pa.escapeTest.test(u))return u.replace(pa.escapeReplace,wm)}else if(pa.escapeTestNoEncode.test(u))return u.replace(pa.escapeReplaceNoEncode,wm);return u}function Gm(u){try{u=encodeURI(u).replace(pa.percentDecode,"%")}catch{return null}return u}function Qm(u,r){var v;const d=u.replace(pa.findPipe,(O,E,M)=>{let T=!1,C=E;for(;--C>=0&&M[C]==="\\";)T=!T;return T?"|":" |"}),c=d.split(pa.splitPipe);let f=0;if(c[0].trim()||c.shift(),c.length>0&&!((v=c.at(-1))!=null&&v.trim())&&c.pop(),r)if(c.length>r)c.splice(r);else for(;c.length<r;)c.push("");for(;f<c.length;f++)c[f]=c[f].trim().replace(pa.slashPipe,"|");return c}function bo(u,r,d){const c=u.length;if(c===0)return"";let f=0;for(;f<c&&u.charAt(c-f-1)===r;)f++;return u.slice(0,c-f)}function Kh(u,r){if(u.indexOf(r[1])===-1)return-1;let d=0;for(let c=0;c<u.length;c++)if(u[c]==="\\")c++;else if(u[c]===r[0])d++;else if(u[c]===r[1]&&(d--,d<0))return c;return d>0?-2:-1}function Ym(u,r,d,c,f){const v=r.href,O=r.title||null,E=u[1].replace(f.other.outputLinkReplace,"$1");c.state.inLink=!0;const M={type:u[0].charAt(0)==="!"?"image":"link",raw:d,href:v,title:O,text:E,tokens:c.inlineTokens(E)};return c.state.inLink=!1,M}function Jh(u,r,d){const c=u.match(d.other.indentCodeCompensation);if(c===null)return r;const f=c[1];return r.split(`
`).map(v=>{const O=v.match(d.other.beginningSpace);if(O===null)return v;const[E]=O;return E.length>=f.length?v.slice(f.length):v}).join(`
`)}var er=class{constructor(u){Ce(this,"options");Ce(this,"rules");Ce(this,"lexer");this.options=u||Ol}space(u){const r=this.rules.block.newline.exec(u);if(r&&r[0].length>0)return{type:"space",raw:r[0]}}code(u){const r=this.rules.block.code.exec(u);if(r){const d=r[0].replace(this.rules.other.codeRemoveIndent,"");return{type:"code",raw:r[0],codeBlockStyle:"indented",text:this.options.pedantic?d:bo(d,`
`)}}}fences(u){const r=this.rules.block.fences.exec(u);if(r){const d=r[0],c=Jh(d,r[3]||"",this.rules);return{type:"code",raw:d,lang:r[2]?r[2].trim().replace(this.rules.inline.anyPunctuation,"$1"):r[2],text:c}}}heading(u){const r=this.rules.block.heading.exec(u);if(r){let d=r[2].trim();if(this.rules.other.endingHash.test(d)){const c=bo(d,"#");(this.options.pedantic||!c||this.rules.other.endingSpaceChar.test(c))&&(d=c.trim())}return{type:"heading",raw:r[0],depth:r[1].length,text:d,tokens:this.lexer.inline(d)}}}hr(u){const r=this.rules.block.hr.exec(u);if(r)return{type:"hr",raw:bo(r[0],`
`)}}blockquote(u){const r=this.rules.block.blockquote.exec(u);if(r){let d=bo(r[0],`
`).split(`
`),c="",f="";const v=[];for(;d.length>0;){let O=!1;const E=[];let M;for(M=0;M<d.length;M++)if(this.rules.other.blockquoteStart.test(d[M]))E.push(d[M]),O=!0;else if(!O)E.push(d[M]);else break;d=d.slice(M);const T=E.join(`
`),C=T.replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,"");c=c?`${c}
${T}`:T,f=f?`${f}
${C}`:C;const z=this.lexer.state.top;if(this.lexer.state.top=!0,this.lexer.blockTokens(C,v,!0),this.lexer.state.top=z,d.length===0)break;const N=v.at(-1);if((N==null?void 0:N.type)==="code")break;if((N==null?void 0:N.type)==="blockquote"){const P=N,Z=P.raw+`
`+d.join(`
`),pe=this.blockquote(Z);v[v.length-1]=pe,c=c.substring(0,c.length-P.raw.length)+pe.raw,f=f.substring(0,f.length-P.text.length)+pe.text;break}else if((N==null?void 0:N.type)==="list"){const P=N,Z=P.raw+`
`+d.join(`
`),pe=this.list(Z);v[v.length-1]=pe,c=c.substring(0,c.length-N.raw.length)+pe.raw,f=f.substring(0,f.length-P.raw.length)+pe.raw,d=Z.substring(v.at(-1).raw.length).split(`
`);continue}}return{type:"blockquote",raw:c,tokens:v,text:f}}}list(u){let r=this.rules.block.list.exec(u);if(r){let d=r[1].trim();const c=d.length>1,f={type:"list",raw:"",ordered:c,start:c?+d.slice(0,-1):"",loose:!1,items:[]};d=c?`\\d{1,9}\\${d.slice(-1)}`:`\\${d}`,this.options.pedantic&&(d=c?d:"[*+-]");const v=this.rules.other.listItemRegex(d);let O=!1;for(;u;){let M=!1,T="",C="";if(!(r=v.exec(u))||this.rules.block.hr.test(u))break;T=r[0],u=u.substring(T.length);let z=r[2].split(`
`,1)[0].replace(this.rules.other.listReplaceTabs,De=>" ".repeat(3*De.length)),N=u.split(`
`,1)[0],P=!z.trim(),Z=0;if(this.options.pedantic?(Z=2,C=z.trimStart()):P?Z=r[1].length+1:(Z=r[2].search(this.rules.other.nonSpaceChar),Z=Z>4?1:Z,C=z.slice(Z),Z+=r[1].length),P&&this.rules.other.blankLine.test(N)&&(T+=N+`
`,u=u.substring(N.length+1),M=!0),!M){const De=this.rules.other.nextBulletRegex(Z),Qe=this.rules.other.hrRegex(Z),Ne=this.rules.other.fencesBeginRegex(Z),la=this.rules.other.headingBeginRegex(Z),fa=this.rules.other.htmlBeginRegex(Z);for(;u;){const Re=u.split(`
`,1)[0];let K;if(N=Re,this.options.pedantic?(N=N.replace(this.rules.other.listReplaceNesting,"  "),K=N):K=N.replace(this.rules.other.tabCharGlobal,"    "),Ne.test(N)||la.test(N)||fa.test(N)||De.test(N)||Qe.test(N))break;if(K.search(this.rules.other.nonSpaceChar)>=Z||!N.trim())C+=`
`+K.slice(Z);else{if(P||z.replace(this.rules.other.tabCharGlobal,"    ").search(this.rules.other.nonSpaceChar)>=4||Ne.test(z)||la.test(z)||Qe.test(z))break;C+=`
`+N}!P&&!N.trim()&&(P=!0),T+=Re+`
`,u=u.substring(Re.length+1),z=K.slice(Z)}}f.loose||(O?f.loose=!0:this.rules.other.doubleBlankLine.test(T)&&(O=!0));let pe=null,fe;this.options.gfm&&(pe=this.rules.other.listIsTask.exec(C),pe&&(fe=pe[0]!=="[ ] ",C=C.replace(this.rules.other.listReplaceTask,""))),f.items.push({type:"list_item",raw:T,task:!!pe,checked:fe,loose:!1,text:C,tokens:[]}),f.raw+=T}const E=f.items.at(-1);if(E)E.raw=E.raw.trimEnd(),E.text=E.text.trimEnd();else return;f.raw=f.raw.trimEnd();for(let M=0;M<f.items.length;M++)if(this.lexer.state.top=!1,f.items[M].tokens=this.lexer.blockTokens(f.items[M].text,[]),!f.loose){const T=f.items[M].tokens.filter(z=>z.type==="space"),C=T.length>0&&T.some(z=>this.rules.other.anyLine.test(z.raw));f.loose=C}if(f.loose)for(let M=0;M<f.items.length;M++)f.items[M].loose=!0;return f}}html(u){const r=this.rules.block.html.exec(u);if(r)return{type:"html",block:!0,raw:r[0],pre:r[1]==="pre"||r[1]==="script"||r[1]==="style",text:r[0]}}def(u){const r=this.rules.block.def.exec(u);if(r){const d=r[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal," "),c=r[2]?r[2].replace(this.rules.other.hrefBrackets,"$1").replace(this.rules.inline.anyPunctuation,"$1"):"",f=r[3]?r[3].substring(1,r[3].length-1).replace(this.rules.inline.anyPunctuation,"$1"):r[3];return{type:"def",tag:d,raw:r[0],href:c,title:f}}}table(u){var O;const r=this.rules.block.table.exec(u);if(!r||!this.rules.other.tableDelimiter.test(r[2]))return;const d=Qm(r[1]),c=r[2].replace(this.rules.other.tableAlignChars,"").split("|"),f=(O=r[3])!=null&&O.trim()?r[3].replace(this.rules.other.tableRowBlankLine,"").split(`
`):[],v={type:"table",raw:r[0],header:[],align:[],rows:[]};if(d.length===c.length){for(const E of c)this.rules.other.tableAlignRight.test(E)?v.align.push("right"):this.rules.other.tableAlignCenter.test(E)?v.align.push("center"):this.rules.other.tableAlignLeft.test(E)?v.align.push("left"):v.align.push(null);for(let E=0;E<d.length;E++)v.header.push({text:d[E],tokens:this.lexer.inline(d[E]),header:!0,align:v.align[E]});for(const E of f)v.rows.push(Qm(E,v.header.length).map((M,T)=>({text:M,tokens:this.lexer.inline(M),header:!1,align:v.align[T]})));return v}}lheading(u){const r=this.rules.block.lheading.exec(u);if(r)return{type:"heading",raw:r[0],depth:r[2].charAt(0)==="="?1:2,text:r[1],tokens:this.lexer.inline(r[1])}}paragraph(u){const r=this.rules.block.paragraph.exec(u);if(r){const d=r[1].charAt(r[1].length-1)===`
`?r[1].slice(0,-1):r[1];return{type:"paragraph",raw:r[0],text:d,tokens:this.lexer.inline(d)}}}text(u){const r=this.rules.block.text.exec(u);if(r)return{type:"text",raw:r[0],text:r[0],tokens:this.lexer.inline(r[0])}}escape(u){const r=this.rules.inline.escape.exec(u);if(r)return{type:"escape",raw:r[0],text:r[1]}}tag(u){const r=this.rules.inline.tag.exec(u);if(r)return!this.lexer.state.inLink&&this.rules.other.startATag.test(r[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(r[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(r[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(r[0])&&(this.lexer.state.inRawBlock=!1),{type:"html",raw:r[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:r[0]}}link(u){const r=this.rules.inline.link.exec(u);if(r){const d=r[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(d)){if(!this.rules.other.endAngleBracket.test(d))return;const v=bo(d.slice(0,-1),"\\");if((d.length-v.length)%2===0)return}else{const v=Kh(r[2],"()");if(v===-2)return;if(v>-1){const E=(r[0].indexOf("!")===0?5:4)+r[1].length+v;r[2]=r[2].substring(0,v),r[0]=r[0].substring(0,E).trim(),r[3]=""}}let c=r[2],f="";if(this.options.pedantic){const v=this.rules.other.pedanticHrefTitle.exec(c);v&&(c=v[1],f=v[3])}else f=r[3]?r[3].slice(1,-1):"";return c=c.trim(),this.rules.other.startAngleBracket.test(c)&&(this.options.pedantic&&!this.rules.other.endAngleBracket.test(d)?c=c.slice(1):c=c.slice(1,-1)),Ym(r,{href:c&&c.replace(this.rules.inline.anyPunctuation,"$1"),title:f&&f.replace(this.rules.inline.anyPunctuation,"$1")},r[0],this.lexer,this.rules)}}reflink(u,r){let d;if((d=this.rules.inline.reflink.exec(u))||(d=this.rules.inline.nolink.exec(u))){const c=(d[2]||d[1]).replace(this.rules.other.multipleSpaceGlobal," "),f=r[c.toLowerCase()];if(!f){const v=d[0].charAt(0);return{type:"text",raw:v,text:v}}return Ym(d,f,d[0],this.lexer,this.rules)}}emStrong(u,r,d=""){let c=this.rules.inline.emStrongLDelim.exec(u);if(!c||c[3]&&d.match(this.rules.other.unicodeAlphaNumeric))return;if(!(c[1]||c[2]||"")||!d||this.rules.inline.punctuation.exec(d)){const v=[...c[0]].length-1;let O,E,M=v,T=0;const C=c[0][0]==="*"?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd;for(C.lastIndex=0,r=r.slice(-1*u.length+v);(c=C.exec(r))!=null;){if(O=c[1]||c[2]||c[3]||c[4]||c[5]||c[6],!O)continue;if(E=[...O].length,c[3]||c[4]){M+=E;continue}else if((c[5]||c[6])&&v%3&&!((v+E)%3)){T+=E;continue}if(M-=E,M>0)continue;E=Math.min(E,E+M+T);const z=[...c[0]][0].length,N=u.slice(0,v+c.index+z+E);if(Math.min(v,E)%2){const Z=N.slice(1,-1);return{type:"em",raw:N,text:Z,tokens:this.lexer.inlineTokens(Z)}}const P=N.slice(2,-2);return{type:"strong",raw:N,text:P,tokens:this.lexer.inlineTokens(P)}}}}codespan(u){const r=this.rules.inline.code.exec(u);if(r){let d=r[2].replace(this.rules.other.newLineCharGlobal," ");const c=this.rules.other.nonSpaceChar.test(d),f=this.rules.other.startingSpaceChar.test(d)&&this.rules.other.endingSpaceChar.test(d);return c&&f&&(d=d.substring(1,d.length-1)),{type:"codespan",raw:r[0],text:d}}}br(u){const r=this.rules.inline.br.exec(u);if(r)return{type:"br",raw:r[0]}}del(u){const r=this.rules.inline.del.exec(u);if(r)return{type:"del",raw:r[0],text:r[2],tokens:this.lexer.inlineTokens(r[2])}}autolink(u){const r=this.rules.inline.autolink.exec(u);if(r){let d,c;return r[2]==="@"?(d=r[1],c="mailto:"+d):(d=r[1],c=d),{type:"link",raw:r[0],text:d,href:c,tokens:[{type:"text",raw:d,text:d}]}}}url(u){var d;let r;if(r=this.rules.inline.url.exec(u)){let c,f;if(r[2]==="@")c=r[0],f="mailto:"+c;else{let v;do v=r[0],r[0]=((d=this.rules.inline._backpedal.exec(r[0]))==null?void 0:d[0])??"";while(v!==r[0]);c=r[0],r[1]==="www."?f="http://"+r[0]:f=r[0]}return{type:"link",raw:r[0],text:c,href:f,tokens:[{type:"text",raw:c,text:c}]}}}inlineText(u){const r=this.rules.inline.text.exec(u);if(r){const d=this.lexer.state.inRawBlock;return{type:"text",raw:r[0],text:r[0],escaped:d}}}},Rn=class ks{constructor(r){Ce(this,"tokens");Ce(this,"options");Ce(this,"state");Ce(this,"tokenizer");Ce(this,"inlineQueue");this.tokens=[],this.tokens.links=Object.create(null),this.options=r||Ol,this.options.tokenizer=this.options.tokenizer||new er,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,top:!0};const d={other:pa,block:Ii.normal,inline:go.normal};this.options.pedantic?(d.block=Ii.pedantic,d.inline=go.pedantic):this.options.gfm&&(d.block=Ii.gfm,this.options.breaks?d.inline=go.breaks:d.inline=go.gfm),this.tokenizer.rules=d}static get rules(){return{block:Ii,inline:go}}static lex(r,d){return new ks(d).lex(r)}static lexInline(r,d){return new ks(d).inlineTokens(r)}lex(r){r=r.replace(pa.carriageReturn,`
`),this.blockTokens(r,this.tokens);for(let d=0;d<this.inlineQueue.length;d++){const c=this.inlineQueue[d];this.inlineTokens(c.src,c.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(r,d=[],c=!1){var f,v,O;for(this.options.pedantic&&(r=r.replace(pa.tabCharGlobal,"    ").replace(pa.spaceLine,""));r;){let E;if((v=(f=this.options.extensions)==null?void 0:f.block)!=null&&v.some(T=>(E=T.call({lexer:this},r,d))?(r=r.substring(E.raw.length),d.push(E),!0):!1))continue;if(E=this.tokenizer.space(r)){r=r.substring(E.raw.length);const T=d.at(-1);E.raw.length===1&&T!==void 0?T.raw+=`
`:d.push(E);continue}if(E=this.tokenizer.code(r)){r=r.substring(E.raw.length);const T=d.at(-1);(T==null?void 0:T.type)==="paragraph"||(T==null?void 0:T.type)==="text"?(T.raw+=`
`+E.raw,T.text+=`
`+E.text,this.inlineQueue.at(-1).src=T.text):d.push(E);continue}if(E=this.tokenizer.fences(r)){r=r.substring(E.raw.length),d.push(E);continue}if(E=this.tokenizer.heading(r)){r=r.substring(E.raw.length),d.push(E);continue}if(E=this.tokenizer.hr(r)){r=r.substring(E.raw.length),d.push(E);continue}if(E=this.tokenizer.blockquote(r)){r=r.substring(E.raw.length),d.push(E);continue}if(E=this.tokenizer.list(r)){r=r.substring(E.raw.length),d.push(E);continue}if(E=this.tokenizer.html(r)){r=r.substring(E.raw.length),d.push(E);continue}if(E=this.tokenizer.def(r)){r=r.substring(E.raw.length);const T=d.at(-1);(T==null?void 0:T.type)==="paragraph"||(T==null?void 0:T.type)==="text"?(T.raw+=`
`+E.raw,T.text+=`
`+E.raw,this.inlineQueue.at(-1).src=T.text):this.tokens.links[E.tag]||(this.tokens.links[E.tag]={href:E.href,title:E.title});continue}if(E=this.tokenizer.table(r)){r=r.substring(E.raw.length),d.push(E);continue}if(E=this.tokenizer.lheading(r)){r=r.substring(E.raw.length),d.push(E);continue}let M=r;if((O=this.options.extensions)!=null&&O.startBlock){let T=1/0;const C=r.slice(1);let z;this.options.extensions.startBlock.forEach(N=>{z=N.call({lexer:this},C),typeof z=="number"&&z>=0&&(T=Math.min(T,z))}),T<1/0&&T>=0&&(M=r.substring(0,T+1))}if(this.state.top&&(E=this.tokenizer.paragraph(M))){const T=d.at(-1);c&&(T==null?void 0:T.type)==="paragraph"?(T.raw+=`
`+E.raw,T.text+=`
`+E.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=T.text):d.push(E),c=M.length!==r.length,r=r.substring(E.raw.length);continue}if(E=this.tokenizer.text(r)){r=r.substring(E.raw.length);const T=d.at(-1);(T==null?void 0:T.type)==="text"?(T.raw+=`
`+E.raw,T.text+=`
`+E.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=T.text):d.push(E);continue}if(r){const T="Infinite loop on byte: "+r.charCodeAt(0);if(this.options.silent){console.error(T);break}else throw new Error(T)}}return this.state.top=!0,d}inline(r,d=[]){return this.inlineQueue.push({src:r,tokens:d}),d}inlineTokens(r,d=[]){var E,M,T;let c=r,f=null;if(this.tokens.links){const C=Object.keys(this.tokens.links);if(C.length>0)for(;(f=this.tokenizer.rules.inline.reflinkSearch.exec(c))!=null;)C.includes(f[0].slice(f[0].lastIndexOf("[")+1,-1))&&(c=c.slice(0,f.index)+"["+"a".repeat(f[0].length-2)+"]"+c.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex))}for(;(f=this.tokenizer.rules.inline.anyPunctuation.exec(c))!=null;)c=c.slice(0,f.index)+"++"+c.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);for(;(f=this.tokenizer.rules.inline.blockSkip.exec(c))!=null;)c=c.slice(0,f.index)+"["+"a".repeat(f[0].length-2)+"]"+c.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);let v=!1,O="";for(;r;){v||(O=""),v=!1;let C;if((M=(E=this.options.extensions)==null?void 0:E.inline)!=null&&M.some(N=>(C=N.call({lexer:this},r,d))?(r=r.substring(C.raw.length),d.push(C),!0):!1))continue;if(C=this.tokenizer.escape(r)){r=r.substring(C.raw.length),d.push(C);continue}if(C=this.tokenizer.tag(r)){r=r.substring(C.raw.length),d.push(C);continue}if(C=this.tokenizer.link(r)){r=r.substring(C.raw.length),d.push(C);continue}if(C=this.tokenizer.reflink(r,this.tokens.links)){r=r.substring(C.raw.length);const N=d.at(-1);C.type==="text"&&(N==null?void 0:N.type)==="text"?(N.raw+=C.raw,N.text+=C.text):d.push(C);continue}if(C=this.tokenizer.emStrong(r,c,O)){r=r.substring(C.raw.length),d.push(C);continue}if(C=this.tokenizer.codespan(r)){r=r.substring(C.raw.length),d.push(C);continue}if(C=this.tokenizer.br(r)){r=r.substring(C.raw.length),d.push(C);continue}if(C=this.tokenizer.del(r)){r=r.substring(C.raw.length),d.push(C);continue}if(C=this.tokenizer.autolink(r)){r=r.substring(C.raw.length),d.push(C);continue}if(!this.state.inLink&&(C=this.tokenizer.url(r))){r=r.substring(C.raw.length),d.push(C);continue}let z=r;if((T=this.options.extensions)!=null&&T.startInline){let N=1/0;const P=r.slice(1);let Z;this.options.extensions.startInline.forEach(pe=>{Z=pe.call({lexer:this},P),typeof Z=="number"&&Z>=0&&(N=Math.min(N,Z))}),N<1/0&&N>=0&&(z=r.substring(0,N+1))}if(C=this.tokenizer.inlineText(z)){r=r.substring(C.raw.length),C.raw.slice(-1)!=="_"&&(O=C.raw.slice(-1)),v=!0;const N=d.at(-1);(N==null?void 0:N.type)==="text"?(N.raw+=C.raw,N.text+=C.text):d.push(C);continue}if(r){const N="Infinite loop on byte: "+r.charCodeAt(0);if(this.options.silent){console.error(N);break}else throw new Error(N)}}return d}},ar=class{constructor(u){Ce(this,"options");Ce(this,"parser");this.options=u||Ol}space(u){return""}code({text:u,lang:r,escaped:d}){var v;const c=(v=(r||"").match(pa.notSpaceStart))==null?void 0:v[0],f=u.replace(pa.endingNewline,"")+`
`;return c?'<pre><code class="language-'+sn(c)+'">'+(d?f:sn(f,!0))+`</code></pre>
`:"<pre><code>"+(d?f:sn(f,!0))+`</code></pre>
`}blockquote({tokens:u}){return`<blockquote>
${this.parser.parse(u)}</blockquote>
`}html({text:u}){return u}heading({tokens:u,depth:r}){return`<h${r}>${this.parser.parseInline(u)}</h${r}>
`}hr(u){return`<hr>
`}list(u){const r=u.ordered,d=u.start;let c="";for(let O=0;O<u.items.length;O++){const E=u.items[O];c+=this.listitem(E)}const f=r?"ol":"ul",v=r&&d!==1?' start="'+d+'"':"";return"<"+f+v+`>
`+c+"</"+f+`>
`}listitem(u){var d;let r="";if(u.task){const c=this.checkbox({checked:!!u.checked});u.loose?((d=u.tokens[0])==null?void 0:d.type)==="paragraph"?(u.tokens[0].text=c+" "+u.tokens[0].text,u.tokens[0].tokens&&u.tokens[0].tokens.length>0&&u.tokens[0].tokens[0].type==="text"&&(u.tokens[0].tokens[0].text=c+" "+sn(u.tokens[0].tokens[0].text),u.tokens[0].tokens[0].escaped=!0)):u.tokens.unshift({type:"text",raw:c+" ",text:c+" ",escaped:!0}):r+=c+" "}return r+=this.parser.parse(u.tokens,!!u.loose),`<li>${r}</li>
`}checkbox({checked:u}){return"<input "+(u?'checked="" ':"")+'disabled="" type="checkbox">'}paragraph({tokens:u}){return`<p>${this.parser.parseInline(u)}</p>
`}table(u){let r="",d="";for(let f=0;f<u.header.length;f++)d+=this.tablecell(u.header[f]);r+=this.tablerow({text:d});let c="";for(let f=0;f<u.rows.length;f++){const v=u.rows[f];d="";for(let O=0;O<v.length;O++)d+=this.tablecell(v[O]);c+=this.tablerow({text:d})}return c&&(c=`<tbody>${c}</tbody>`),`<table>
<thead>
`+r+`</thead>
`+c+`</table>
`}tablerow({text:u}){return`<tr>
${u}</tr>
`}tablecell(u){const r=this.parser.parseInline(u.tokens),d=u.header?"th":"td";return(u.align?`<${d} align="${u.align}">`:`<${d}>`)+r+`</${d}>
`}strong({tokens:u}){return`<strong>${this.parser.parseInline(u)}</strong>`}em({tokens:u}){return`<em>${this.parser.parseInline(u)}</em>`}codespan({text:u}){return`<code>${sn(u,!0)}</code>`}br(u){return"<br>"}del({tokens:u}){return`<del>${this.parser.parseInline(u)}</del>`}link({href:u,title:r,tokens:d}){const c=this.parser.parseInline(d),f=Gm(u);if(f===null)return c;u=f;let v='<a href="'+u+'"';return r&&(v+=' title="'+sn(r)+'"'),v+=">"+c+"</a>",v}image({href:u,title:r,text:d,tokens:c}){c&&(d=this.parser.parseInline(c,this.parser.textRenderer));const f=Gm(u);if(f===null)return sn(d);u=f;let v=`<img src="${u}" alt="${d}"`;return r&&(v+=` title="${sn(r)}"`),v+=">",v}text(u){return"tokens"in u&&u.tokens?this.parser.parseInline(u.tokens):"escaped"in u&&u.escaped?u.text:sn(u.text)}},tu=class{strong({text:u}){return u}em({text:u}){return u}codespan({text:u}){return u}del({text:u}){return u}html({text:u}){return u}text({text:u}){return u}link({text:u}){return""+u}image({text:u}){return""+u}br(){return""}},On=class Ks{constructor(r){Ce(this,"options");Ce(this,"renderer");Ce(this,"textRenderer");this.options=r||Ol,this.options.renderer=this.options.renderer||new ar,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new tu}static parse(r,d){return new Ks(d).parse(r)}static parseInline(r,d){return new Ks(d).parseInline(r)}parse(r,d=!0){var f,v;let c="";for(let O=0;O<r.length;O++){const E=r[O];if((v=(f=this.options.extensions)==null?void 0:f.renderers)!=null&&v[E.type]){const T=E,C=this.options.extensions.renderers[T.type].call({parser:this},T);if(C!==!1||!["space","hr","heading","code","table","blockquote","list","html","paragraph","text"].includes(T.type)){c+=C||"";continue}}const M=E;switch(M.type){case"space":{c+=this.renderer.space(M);continue}case"hr":{c+=this.renderer.hr(M);continue}case"heading":{c+=this.renderer.heading(M);continue}case"code":{c+=this.renderer.code(M);continue}case"table":{c+=this.renderer.table(M);continue}case"blockquote":{c+=this.renderer.blockquote(M);continue}case"list":{c+=this.renderer.list(M);continue}case"html":{c+=this.renderer.html(M);continue}case"paragraph":{c+=this.renderer.paragraph(M);continue}case"text":{let T=M,C=this.renderer.text(T);for(;O+1<r.length&&r[O+1].type==="text";)T=r[++O],C+=`
`+this.renderer.text(T);d?c+=this.renderer.paragraph({type:"paragraph",raw:C,text:C,tokens:[{type:"text",raw:C,text:C,escaped:!0}]}):c+=C;continue}default:{const T='Token with "'+M.type+'" type was not found.';if(this.options.silent)return console.error(T),"";throw new Error(T)}}}return c}parseInline(r,d=this.renderer){var f,v;let c="";for(let O=0;O<r.length;O++){const E=r[O];if((v=(f=this.options.extensions)==null?void 0:f.renderers)!=null&&v[E.type]){const T=this.options.extensions.renderers[E.type].call({parser:this},E);if(T!==!1||!["escape","html","link","image","strong","em","codespan","br","del","text"].includes(E.type)){c+=T||"";continue}}const M=E;switch(M.type){case"escape":{c+=d.text(M);break}case"html":{c+=d.html(M);break}case"link":{c+=d.link(M);break}case"image":{c+=d.image(M);break}case"strong":{c+=d.strong(M);break}case"em":{c+=d.em(M);break}case"codespan":{c+=d.codespan(M);break}case"br":{c+=d.br(M);break}case"del":{c+=d.del(M);break}case"text":{c+=d.text(M);break}default:{const T='Token with "'+M.type+'" type was not found.';if(this.options.silent)return console.error(T),"";throw new Error(T)}}}return c}},Zs,Fi=(Zs=class{constructor(u){Ce(this,"options");Ce(this,"block");this.options=u||Ol}preprocess(u){return u}postprocess(u){return u}processAllTokens(u){return u}provideLexer(){return this.block?Rn.lex:Rn.lexInline}provideParser(){return this.block?On.parse:On.parseInline}},Ce(Zs,"passThroughHooks",new Set(["preprocess","postprocess","processAllTokens"])),Zs),Ih=class{constructor(...u){Ce(this,"defaults",Is());Ce(this,"options",this.setOptions);Ce(this,"parse",this.parseMarkdown(!0));Ce(this,"parseInline",this.parseMarkdown(!1));Ce(this,"Parser",On);Ce(this,"Renderer",ar);Ce(this,"TextRenderer",tu);Ce(this,"Lexer",Rn);Ce(this,"Tokenizer",er);Ce(this,"Hooks",Fi);this.use(...u)}walkTokens(u,r){var c,f;let d=[];for(const v of u)switch(d=d.concat(r.call(this,v)),v.type){case"table":{const O=v;for(const E of O.header)d=d.concat(this.walkTokens(E.tokens,r));for(const E of O.rows)for(const M of E)d=d.concat(this.walkTokens(M.tokens,r));break}case"list":{const O=v;d=d.concat(this.walkTokens(O.items,r));break}default:{const O=v;(f=(c=this.defaults.extensions)==null?void 0:c.childTokens)!=null&&f[O.type]?this.defaults.extensions.childTokens[O.type].forEach(E=>{const M=O[E].flat(1/0);d=d.concat(this.walkTokens(M,r))}):O.tokens&&(d=d.concat(this.walkTokens(O.tokens,r)))}}return d}use(...u){const r=this.defaults.extensions||{renderers:{},childTokens:{}};return u.forEach(d=>{const c={...d};if(c.async=this.defaults.async||c.async||!1,d.extensions&&(d.extensions.forEach(f=>{if(!f.name)throw new Error("extension name required");if("renderer"in f){const v=r.renderers[f.name];v?r.renderers[f.name]=function(...O){let E=f.renderer.apply(this,O);return E===!1&&(E=v.apply(this,O)),E}:r.renderers[f.name]=f.renderer}if("tokenizer"in f){if(!f.level||f.level!=="block"&&f.level!=="inline")throw new Error("extension level must be 'block' or 'inline'");const v=r[f.level];v?v.unshift(f.tokenizer):r[f.level]=[f.tokenizer],f.start&&(f.level==="block"?r.startBlock?r.startBlock.push(f.start):r.startBlock=[f.start]:f.level==="inline"&&(r.startInline?r.startInline.push(f.start):r.startInline=[f.start]))}"childTokens"in f&&f.childTokens&&(r.childTokens[f.name]=f.childTokens)}),c.extensions=r),d.renderer){const f=this.defaults.renderer||new ar(this.defaults);for(const v in d.renderer){if(!(v in f))throw new Error(`renderer '${v}' does not exist`);if(["options","parser"].includes(v))continue;const O=v,E=d.renderer[O],M=f[O];f[O]=(...T)=>{let C=E.apply(f,T);return C===!1&&(C=M.apply(f,T)),C||""}}c.renderer=f}if(d.tokenizer){const f=this.defaults.tokenizer||new er(this.defaults);for(const v in d.tokenizer){if(!(v in f))throw new Error(`tokenizer '${v}' does not exist`);if(["options","rules","lexer"].includes(v))continue;const O=v,E=d.tokenizer[O],M=f[O];f[O]=(...T)=>{let C=E.apply(f,T);return C===!1&&(C=M.apply(f,T)),C}}c.tokenizer=f}if(d.hooks){const f=this.defaults.hooks||new Fi;for(const v in d.hooks){if(!(v in f))throw new Error(`hook '${v}' does not exist`);if(["options","block"].includes(v))continue;const O=v,E=d.hooks[O],M=f[O];Fi.passThroughHooks.has(v)?f[O]=T=>{if(this.defaults.async)return Promise.resolve(E.call(f,T)).then(z=>M.call(f,z));const C=E.call(f,T);return M.call(f,C)}:f[O]=(...T)=>{let C=E.apply(f,T);return C===!1&&(C=M.apply(f,T)),C}}c.hooks=f}if(d.walkTokens){const f=this.defaults.walkTokens,v=d.walkTokens;c.walkTokens=function(O){let E=[];return E.push(v.call(this,O)),f&&(E=E.concat(f.call(this,O))),E}}this.defaults={...this.defaults,...c}}),this}setOptions(u){return this.defaults={...this.defaults,...u},this}lexer(u,r){return Rn.lex(u,r??this.defaults)}parser(u,r){return On.parse(u,r??this.defaults)}parseMarkdown(u){return(d,c)=>{const f={...c},v={...this.defaults,...f},O=this.onError(!!v.silent,!!v.async);if(this.defaults.async===!0&&f.async===!1)return O(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));if(typeof d>"u"||d===null)return O(new Error("marked(): input parameter is undefined or null"));if(typeof d!="string")return O(new Error("marked(): input parameter is of type "+Object.prototype.toString.call(d)+", string expected"));v.hooks&&(v.hooks.options=v,v.hooks.block=u);const E=v.hooks?v.hooks.provideLexer():u?Rn.lex:Rn.lexInline,M=v.hooks?v.hooks.provideParser():u?On.parse:On.parseInline;if(v.async)return Promise.resolve(v.hooks?v.hooks.preprocess(d):d).then(T=>E(T,v)).then(T=>v.hooks?v.hooks.processAllTokens(T):T).then(T=>v.walkTokens?Promise.all(this.walkTokens(T,v.walkTokens)).then(()=>T):T).then(T=>M(T,v)).then(T=>v.hooks?v.hooks.postprocess(T):T).catch(O);try{v.hooks&&(d=v.hooks.preprocess(d));let T=E(d,v);v.hooks&&(T=v.hooks.processAllTokens(T)),v.walkTokens&&this.walkTokens(T,v.walkTokens);let C=M(T,v);return v.hooks&&(C=v.hooks.postprocess(C)),C}catch(T){return O(T)}}}onError(u,r){return d=>{if(d.message+=`
Please report this to https://github.com/markedjs/marked.`,u){const c="<p>An error occurred:</p><pre>"+sn(d.message+"",!0)+"</pre>";return r?Promise.resolve(c):c}if(r)return Promise.reject(d);throw d}}},Rl=new Ih;function ge(u,r){return Rl.parse(u,r)}ge.options=ge.setOptions=function(u){return Rl.setOptions(u),ge.defaults=Rl.defaults,km(ge.defaults),ge};ge.getDefaults=Is;ge.defaults=Ol;ge.use=function(...u){return Rl.use(...u),ge.defaults=Rl.defaults,km(ge.defaults),ge};ge.walkTokens=function(u,r){return Rl.walkTokens(u,r)};ge.parseInline=Rl.parseInline;ge.Parser=On;ge.parser=On.parse;ge.Renderer=ar;ge.TextRenderer=tu;ge.Lexer=Rn;ge.lexer=Rn.lex;ge.Tokenizer=er;ge.Hooks=Fi;ge.parse=ge;ge.options;ge.setOptions;ge.use;ge.walkTokens;ge.parseInline;On.parse;Rn.lex;const $h=`# Sesión 01. Hoy soy un creador de videojuegos

**Módulo:** Módulo 0 — Bienvenido al mundo de los creadores
**Duración:** 90 minutos (con pausas y acompañamiento)
**Nivel:** principiante

## 1. Identificación

| Dato | Información |
|---|---|
| Sesión | 01 de 20 |
| Título | Hoy soy un creador de videojuegos |
| Módulo | Módulo 0 — Bienvenido al mundo de los creadores |
| Duración | 90 minutos (bloque acompañado, con pausa activa) |
| Tipo de sesión | Creatividad en papel (sin uso obligatorio de Roblox Studio) |
| Requisito del proyecto | **P1** (nombre del videojuego) y **P2** (tema) |
| Insignia en juego | 🎨 **Creador de ideas** |

## 2. Nombre de la misión

**"Hoy soy un creador de videojuegos"** (misma que el título de la sesión).

## 3. Historia o contexto motivador

Llega **Chip**, un robot constructor de juegos. Chip tiene un problema: su videojuego se rompió y ahora no tiene nada que jugar. Nos pide ayuda: antes de construir en la computadora, **todo creador empieza imaginando**. Hoy el niño será el diseñador que inventará el nuevo juego de Chip. Al final, Chip entregará la primera insignia: 🎨 *Creador de ideas*.

## 4. Objetivo de aprendizaje

Imaginar y comunicar una idea de videojuego: elegir un tema, darle un nombre y dibujar su escenario.

## 5. Competencias o habilidades que se desarrollan

- Pensamiento creativo: inventar algo propio.
- Expresión oral: contar una idea con palabras sencillas.
- Representación visual: dibujar un plano sencillo.
- Toma de decisiones: elegir entre opciones.

## 6. Conocimientos previos necesarios

- Ninguno. Es la primera sesión.
- El niño debe traer ganas de inventar; el adulto prepara los materiales.

## 7. Materiales y herramientas

- Hoja de papel en blanco (o cuaderno) y lápices de colores.
- Crayones o marcadores.
- Opcional: tablet para dibujar.
- Computador con Roblox Studio instalado y abierto por un adulto (solo para la demostración del facilitador).
- Ficha impresa o dibujada con la **lista de elementos** de un Obby (ver §10).
- Roblox Studio no se usa por el participante en esta sesión.

## 8. Conceptos nuevos

| Concepto | Explicación para niños |
|---|---|
| Creador de videojuegos | "Alguien que inventa mundos y reglas para jugar" |
| Obby | "Un camino lleno de saltos y obstáculos" (circuito de obstáculos) |
| Tema | "La historia de tu juego: selva, espacio, dulces…" |
| Plano | "El dibujo que muestra cómo se verá tu juego" |

No se introduce ningún término técnico de programación.

## 9. Desarrollo paso a paso

| Tiempo | Bloque | Acción del facilitador |
|---:|---|---|
| 10 min | Bienvenida | Presentar a Chip y la misión; preguntar qué juegos les gustan. |
| 15 min | Demostración | Mostrar un Obby simple en Roblox Studio jugándolo brevemente (ver §10). |
| 20 min | Actividad práctica | Elegir tema y nombre; empezar el dibujo con guía (ver §11). |
| 5 min | Pausa activa | Estirarse como gato, tocarse los dedos y dar 5 saltos en el sitio. |
| 20 min | Reto individual | Completar el plano del juego (ver §12). |
| 10 min | Prueba | Recorrer el plano con el dedo y comprobar que se entiende (ver §14). |
| 10 min | Cierre | Presentar la idea a Chip (al adulto), otorgar la insignia 🎨 y reflexionar. |

**Reglas de ritmo:** ninguna actividad pasa de 15 minutos sin cambio. Si el niño se cansa, guardar el dibujo y continuar otro día; la sesión se puede partir en dos.

## 10. Demostración guiada

El facilitador juega **2 minutos** un Obby sencillo (preparado previamente por el adulto en Roblox Studio, o el de práctica del curso) mientras narra:

1. "Mira: aquí empieza el juego." (señalar el **punto de inicio**)
2. "Salto de plataforma en plataforma…" (ir avanzando)
3. "¡Cuidado! Si caigo, vuelvo a empezar." (caer a propósito una vez)
4. "Aquí está la **meta**. ¡Gané!"

Después muestra la **ficha de elementos** (dibujada en papel): inicio · plataformas · obstáculo · estrella · meta. Explica con una frase cada uno. El objetivo es que el niño vea **qué tipo de juego** va a crear, no cómo se programa.

> Si el facilitador no tiene un Obby preparado, basta dibujar en el pizarrón o en papel las mismas 5 partes.

## 11. Actividad práctica

Conversación guiada (el facilitador hace las preguntas y anota o el niño responde):

1. **Elegir tema:** "¿En qué mundo te gustaría jugar? ¿Espacio? ¿Selva? ¿Dulces?" (ofrecer 3–4 opciones si cuesta decidir).
2. **Elegir nombre:** "¿Cómo se llamará tu juego?" (el facilitador puede escribirlo; no se exige lectura ni escritura del niño).
3. **Empezar el dibujo:** dibujar primero el **suelo** y el **punto de inicio** con un color.

El facilitador escribe o dibuja junto al niño **una cosa por vez** y espera a que el niño haga la suya.

## 12. Reto individual

**Reto de la sesión:** completar el plano del videojuego de Chip con estos 5 elementos (el facilitador coloca la ficha de referencia al lado):

1. ⭐ Un **punto de inicio** (una estrella o una puerta).
2. 🧱 **Tres saltos** (tres plataformas o bloques dibujados).
3. 🌋 Un **obstáculo** (algo de lo que hay que cuidarse).
4. ✨ Una **estrella u objeto especial** para encontrar.
5. 🏁 Una **meta** al final.

**Permitido:** usar los colores que quiera, inventar elementos adicionales y equivocarse. **No exigido:** que el dibujo sea bonito ni que copie el ejemplo.

## 13. Ejercicio de exploración

"**Prueba de los 3 colores:** pinta con un color el inicio, con otro las plataformas y con otro la meta. ¿Se distinguen?" Si no se distingen, el niño elige otros colores. Esto entrena la primera idea de **diseño**: los colores ayudan a entender el juego.

## 14. Prueba del resultado

El niño toma un lápiz (o el dedo) y **recorre su plano contando en voz alta**:

1. "Empiezo aquí."
2. "Salto aquí, aquí y aquí."
3. "Evito esto."
4. "Tomo la estrella."
5. "Llego aquí. ¡Gané!"

**Criterio de éxito:** el recorrido se entiende de principio a fin. Si algo falta, el niño lo agrega (una sola adición, no rediseñar todo).

## 15. Errores frecuentes y soluciones

| Problema | Solución |
|---|---|
| "No sé qué dibujar" | Ofrecer 3 temas ya usados en la demostración; elegir uno y cambiar un detalle. |
| El niño dibuja algo muy distinto del Obby | Es válido: es **su** juego. Solo pedir que agregue inicio y meta para que sea un juego completo. |
| Dibuja todo del mismo color | Proponer el reto de los 3 colores (§13) como juego. |
| Se frustra porque "no queda como en la cabeza" | Normalizar: "Los creadores también dibujan borradores. Tu dibujo es el primer intento". |
| Quiere terminar rápido y abandona | Dividir el reto: hoy inicio + plataformas; obstáculo, estrella y meta al cierre o en la próxima sesión. |

## 16. Evidencia de aprendizaje

- Dibujo (plano) del videojuego con los 5 elementos.
- Explicación oral breve de la idea: tema, nombre y recorrido.
- (Se conserva el dibujo; sin datos personales. Ver \`RECURSOS/GUIA_PARA_FAMILIAS.md\`.)

## 17. Criterios de evaluación

Registro descriptivo por el facilitador (no se califica el dibujo artístico):

| Criterio | Logrado | En proceso | Requiere apoyo |
|---|---|---|---|
| Elige tema y nombre propios | | | |
| Dibuja al menos inicio, 3 plataformas y meta | | | |
| Explica el recorrido señalándolo con el dedo | | | |
| Toma al menos una decisión sin copiar el ejemplo | | | |

## 18. Preguntas de reflexión

1. "¿Cómo se llama tu juego y en qué mundo transcurre?"
2. "¿Cuál es la parte más difícil de tu juego? ¿Y la más divertida?"
3. "¿Qué te gustaría construir en la computadora en la próxima misión?"

## 19. Actividad opcional de ampliación

- **Diseñar al personaje:** dibujar quién jugará su Obby (puede ser un animal, un robot o él mismo).
- **Inventar el nombre en inglés o un apodo** para el juego.
- Si sobra tiempo: dibujar una segunda zona del juego (una cueva, un volcán) para usarla más adelante.

## 20. Orientaciones para padres o acompañantes

- Ayude a elegir si el niño duda demasiado (ofrezca 3 opciones), pero **no elija por él**.
- Escriba usted el nombre del juego si el niño aún no escribe; eso es suficiente.
- No corrija el dibujo ni pida que quede "más bonito": valore las ideas.
- Guarde el plano: será la base de la sesión 18 (plan del proyecto final).
- Recuerde: 90 minutos son un bloque acompañado; si el niño se cansa, continúe otro día.

- **Seguridad:** el proyecto **no se publica** y el curso **no usa Robux ni compras**; el adulto revisa las evidencias antes de compartirlas (ver \`RECURSOS/REQUISITOS_TECNICOS_Y_SEGURIDAD.md\`).

---

**Registro de cambios**
- 25/11/2026 (Fase 3, lote piloto): reescritura completa con las 20 secciones de la estructura obligatoria. Se conservaron de la versión anterior: título, módulo, duración, misión, propósito de aprendizaje, materiales, distribución de tiempos, evidencia y espíritu del cierre.
`,Fh=`# Sesión 02. Mi laboratorio de creación

**Módulo:** Módulo 1 — Exploradores de Roblox Studio
**Duración:** 90 minutos (con pausas y acompañamiento)
**Nivel:** principiante

## 1. Identificación

| Dato | Información |
|---|---|
| Sesión | 02 de 20 |
| Título | Mi laboratorio de creación |
| Módulo | Módulo 1 — Exploradores de Roblox Studio |
| Duración | 90 minutos (bloque acompañado, con pausa activa) |
| Tipo de sesión | Exploración guiada de Roblox Studio |
| Prerrequisito técnico | Sesión 03 del mapa: idea y plano dibujados (sesión 01) |
| Insignia en juego | 🔍 **Explorador** (Módulo 1) |

## 2. Nombre de la misión

**"Mi laboratorio de creación."**

## 3. Historia o contexto motivador

Chip presenta su **laboratorio**: Roblox Studio, "la caja de herramientas donde los creadores arman sus juegos". En el laboratorio hay piezas, colores y un botón mágico para probar. Hoy el niño explorará el laboratorio sin romper nada: en Roblox Studio **casi todo se puede deshacer con Ctrl+Z**. Misión: encontrar las 3 zonas importantes del laboratorio.

## 4. Objetivo de aprendizaje

Reconocer el espacio de trabajo de Roblox Studio: la vista 3D, el panel Explorer, el panel Properties y los botones Play/Stop.

## 5. Competencias o habilidades que se desarrollan

- Orientación espacial en un entorno 3D (mover la cámara).
- Reconocimiento de la interfaz (asociar nombre y ubicación de cada zona).
- Seguridad en la exploración (probar sin miedo a romper).
- Seguir instrucciones de un clic a la vez.

## 6. Conocimientos previos necesarios

- Sesión 01: sabe qué es un Obby y qué elementos tiene (inicio, plataformas, meta).
- Saber usar el mouse (mover, hacer clic, girar la rueda).
- Roblox Studio instalado y abierto por el adulto (ver \`RECURSOS/REQUISITOS_TECNICOS_Y_SEGURIDAD.md\`).

## 7. Materiales y herramientas

- Computador con **Roblox Studio** actualizado y conexión a internet.
- Mouse recomendado (imprescindible para esta sesión).
- Proyecto de práctica: **nueva plantilla Baseplate** (creada al inicio, ver §10).
- Hoja de "mapa del laboratorio" con 3 recuadros para marcar: 🗺 Vista 3D · 📦 Explorer · ⚙️ Properties (dibujada por el facilitador).
- Lápiz para marcar los recuadros.
- Adulto acompañante presente.

## 8. Conceptos nuevos

| Concepto | Nombre real en Studio | Explicación para niños |
|---|---|---|
| Roblox Studio | — | "El taller donde se hacen los juegos" |
| Vista 3D | 3D viewport | "La ventana donde ves el mundo" |
| Cámara | — | "Los ojos: se mueven con el botón derecho del mouse" |
| Explorer | Explorer panel | "La cajita que muestra TODO lo que hay en el juego" |
| Properties | Properties panel | "La ficha de cada objeto: color, tamaño, nombre" |
| Probar | Play / Stop (botones ▶ / ■) | "Encender y apagar el juego" |

## 9. Desarrollo paso a paso

| Tiempo | Bloque | Acción del facilitador |
|---:|---|---|
| 10 min | Bienvenida | Recordar la misión 01 (tema y nombre del juego) y presentar el laboratorio de Chip. |
| 15 min | Demostración | Recorrido narrado por el facilitador (§10), un clic cada vez. |
| 20 min | Práctica guiada | El participante repite el recorrido con acompañamiento (§11). |
| 5 min | Pausa activa | Guiar: estirar brazos, mover el cuello suavemente, 5 saltitos. Mirar algo lejos 10 segundos. |
| 20 min | Reto individual | "Encuentra las 3 zonas" con el mapa del laboratorio (§12). |
| 10 min | Prueba | Mini-recorrido de verificación (§14). |
| 10 min | Cierre | Explicar qué descubrió, otorgar insignia 🔍, preguntas de reflexión. |

**Nota de ritmo:** cada bloque de pantalla ≤ 15 minutos. Entre bloques, moverse y mirar lejos.

## 10. Demostración guiada

El facilitador comparte pantalla o se acerca al computador y narra **una acción por vez**, esperando a que el niño mire:

1. **Abrir Roblox Studio** (lo hace el adulto si es necesario). "Estamos en Roblox Studio."
2. **Crear el proyecto:** menú **File → New → Baseplate**. "Elegimos Baseplate: un mundo vacío con un piso."
   - Esperar a que cargue. "Este es tu laboratorio."
3. **La vista 3D:** señalar el centro. "Aquí ves el mundo: un piso gris y un punto azul (el SpawnLocation, por ahora solo lo señalamos)."
4. **Mover la cámara:** mantener presionado el **botón derecho** del mouse y moverlo. "Así miras a los lados." Luego la **rueda del mouse** para acercar/alejar.
5. **El panel Explorer:** señalarlo (derecha). "Esta cajita lista todo lo que existe." Hacer clic en **Workspace** para resaltarlo y ver sus hijos.
6. **El panel Properties:** señalarlo (debajo de Explorer). "Aquí vive la ficha de cada objeto." Con el Baseplate seleccionado, señalar la propiedad **Color** (sin cambiarla aún).
7. **Probar:** botón **▶ (Play)**. Aparece el personaje. Dejarlo mirar 10 segundos y presionar **■ (Stop)**. "Probamos y apagamos. Todo sigue igual: no rompimos nada."
8. **Deshacer:** mencionar **Ctrl+Z** como "el botón de deshacer".

> Si Explorer o Properties no están visibles: ir a la pestaña **View** y activar **Explorer** y **Properties**.

## 11. Actividad práctica

El participante repite, con el facilitador dictando un paso y esperando:

1. Mover la cámara con el botón derecho hasta "ver la esquina del piso".
2. Acercar y alejar con la rueda (2 veces cada uno).
3. Hacer clic en **Workspace** en Explorer y observar cómo aparecen sus objetos.
4. Seleccionar el Baseplate y mirar **Color** en Properties (sin tocarlo).
5. Presionar **▶ Play**, saludar al personaje y presionar **■ Stop**.

El facilitador solo ayuda si el niño se atura más de 10 segundos.

## 12. Reto individual

**Reto: "Encuentra las 3 zonas"** — con el mapa del laboratorio (3 recuadros 🗺 📦 ⚙️):

1. Marcar el recuadro **🗺 Vista 3D** mirando la pantalla y señalando dónde está.
2. Marcar **📦 Explorer** en el panel derecho y nombrar un objeto que aparezca (p. ej. "Workspace" o "Baseplate").
3. Marcar **⚙️ Properties** y decir en voz alta una cosa que muestra (p. ej. "Color").
4. Bonus: presionar ▶ Play y ■ Stop una vez, con el adulto cerca.

## 13. Ejercicio de exploración

**"El juego de las escondidas de la cámara":** el facilitador describe una posición ("ve hacia la esquina más lejana del piso", "acércate al punto azul") y el niño la alcanza moviendo la cámara. Después, invertir: el niño describe y el facilitador (o el adulto) lo hace. 3 rondas breves.

## 14. Prueba del resultado

Mini-recorrido de verificación (1 minuto), el niño responde señalando:

1. ¿Dónde está el mundo 3D? (señalar)
2. ¿Dónde está la cajita de objetos? (Explorer)
3. ¿Dónde está la ficha de los objetos? (Properties)
4. ¿Con qué botón se prueba el juego? (▶ Play) ¿Y para parar? (■ Stop)

**Criterio de éxito:** identifica al menos 3 de 4 correctamente, con o sin ayuda.

## 15. Errores frecuentes y soluciones

| Problema | Solución |
|---|---|
| La cámara no se mueve | Mantener presionado el **botón derecho** del mouse mientras se mueve el mouse. |
| No aparecen Explorer ni Properties | Pestaña **View** → activar **Explorer** y **Properties**. |
| Se abrió otro tipo de proyecto (no Baseplate) | **File → New → Baseplate**. |
| Al hacer clic "desapareció" algo de la vista | Ctrl+Z para deshacer; con la rueda del mouse alejar la cámara. |
| El niño tiene la vista perdida | Presionar ■ Stop si está en prueba; alejar con la rueda hasta ver todo el piso. |
| Se cambió una propiedad sin querer | Ctrl+Z; recordar que **todo se puede deshacer**. |
| El juego no arranca al pulsar ▶ | Verificar conexión y que el proyecto termine de cargar; reintentar una vez. |

## 16. Evidencia de aprendizaje

- Mapa del laboratorio con los 3 recuadros marcados (🗺 📦 ⚙️).
- Recorrido guiado: mover cámara, localizar Explorer y Properties, ejecutar ▶/■.
- El niño señala cada zona cuando se le nombra.

## 17. Criterios de evaluación

| Criterio | Logrado | En proceso | Requiere apoyo |
|---|---|---|---|
| Mueve la cámara de forma intencional (botón derecho + rueda) | | | |
| Localiza Explorer y Properties en el panel derecho | | | |
| Selecciona un objeto y observa sus propiedades | | | |
| Ejecuta Play y Stop al menos una vez | | | |

## 18. Preguntas de reflexión

1. "¿Qué parte del laboratorio te gustó más explorar?"
2. "¿Dónde están las cosas de tu juego: en la pantalla grande o en la cajita?"
3. "¿Qué te gustaría tocar o cambiar en la próxima misión?"

## 19. Actividad opcional de ampliación

- **Cambio inocuo de color:** con el Baseplate seleccionado, cambiar **Color** en Properties a otro tono y **Ctrl+Z** para volver. (Prepara la sesión 05.)
- **Nombres de objetos:** pedir que lea (o que el adulto lea) 3 nombres que aparecen en Explorer.
- Dibujar en papel el "mapa del laboratorio" con las 3 zonas, para pegarlo cerca del computador.

## 20. Orientaciones para padres o acompañantes

- Siéntese con el niño durante toda la sesión: esta sesión es de acompañamiento.
- Use el mouse (no el trackpad si es posible); si solo hay trackpad, practique antes el clic derecho.
- Recuerde al niño que **nada se rompe**: Ctrl+Z siempre está disponible.
- No avance a la sesión 03 sin haber localizado las 3 zonas; es la base de todo el curso.
- Repita la sesión si fue difícil; no hay prisa.

- **Seguridad:** el proyecto **no se publica** y el curso **no usa Robux ni compras**; el adulto revisa las evidencias antes de compartirlas (ver \`RECURSOS/REQUISITOS_TECNICOS_Y_SEGURIDAD.md\`).

---

**Registro de cambios**
- 25/11/2026 (Fase 3, lote piloto): reescritura completa con las 20 secciones de la estructura obligatoria. Se conservaron de la versión anterior: título, módulo, duración, misión, propósito, materiales, distribución de tiempos, evidencia y criterio de observación general.
`,Wh=`# Sesión 03. Construimos con bloques

**Módulo:** Módulo 1 — Exploradores de Roblox Studio
**Duración:** 90 minutos (con pausas y acompañamiento)
**Nivel:** principiante

## 1. Identificación

| Dato | Información |
|---|---|
| Sesión | 03 de 20 |
| Título | Construimos con bloques |
| Módulo | Módulo 1 — Exploradores de Roblox Studio |
| Duración | 90 minutos (bloque acompañado, con pausa activa) |
| Tipo de sesión | Construcción en Studio (más práctica, menos pantalla) |
| Prerrequisitos | Sesiones 01–02: idea dibujada; vista 3D, Explorer, Properties y Play/Stop conocidos |
| Insignia en juego | 🔍 **Explorador** (Módulo 1, segunda evidencia) |

## 2. Nombre de la misión

**"Construimos con bloques."**

## 3. Historia o contexto motivador

Chip necesita **material para construir**: "En mi laboratorio las piezas no aparecen solas; un creador las inserta, las mueve y las cambia de tamaño". El niño será el constructor de la primera pared, puente o base de su Obby. Chip avisa: "Si te equivocas, Ctrl+Z. Y si algo se cae al probar, tranquilo: eso lo arreglamos en la próxima misión".

## 4. Objetivo de aprendizaje

Crear y manipular piezas básicas (Part) en Roblox Studio: insertar, mover, escalar, duplicar y borrar.

## 5. Competencias o habilidades que se desarrollan

- Orientación espacial 3D (posición y tamaño de objetos).
- Secuencia de pasos (insertar → seleccionar → mover → escalar).
- Experimentación segura (probar, deshacer, volver a intentar).
- Independencia progresiva en el manejo del mouse.

## 6. Conocimientos previos necesarios

- Sesión 01: idea y plano del juego (puede tenerlo a la vista para inspirarse).
- Sesión 02: mover la cámara (botón derecho + rueda), localizar Explorer y Properties, Play/Stop, Ctrl+Z.
- Saber hacer clic y arrastrar con el mouse.

## 7. Materiales y herramientas

- Computador con Roblox Studio y conexión a internet; mouse recomendado.
- Proyecto de práctica de la sesión 02 (Baseplate) o uno nuevo (**File → New → Baseplate**).
- Hoja del plano de la sesión 01 (referencia creativa).
- Ficha impresa o dibujada con las 3 herramientas: **Move (mover) · Scale (escalar) · Rotate (girar)**.
- Adulto acompañante presente.

## 8. Conceptos nuevos

| Concepto | Nombre real en Studio | Explicación para niños |
|---|---|---|
| Pieza | **Part** | "Un bloque con forma: caja, cilindro, esfera…" |
| Insertar | botón **Part** (pestaña Home/Model) | "Sacar una pieza de la cajita" |
| Seleccionar | clic en la pieza | "Tocarla para poder modificarla" |
| Mover | herramienta **Move** (flechas de colores) | "Arrastrarla con las flechas" |
| Escalar | herramienta **Scale** (puntos) | "Hacerla más grande o más chica" |
| Girar | herramienta **Rotate** (anillos) | "Darle la vuelta" |
| Duplicar | **Ctrl+D** | "Copiar la pieza al mismo lugar" |
| Borrar | tecla **Supr (Delete)** + **Ctrl+Z** | "Quitarla / deshacer" |

## 9. Desarrollo paso a paso

| Tiempo | Bloque | Acción del facilitador |
|---:|---|---|
| 10 min | Bienvenida | Recordar el plano de la sesión 01 y la misión de Chip: primeros bloques. |
| 15 min | Demostración | Insertar 1 pieza y usar Move, Scale, Rotate y Ctrl+D narrando cada clic (§10). |
| 20 min | Práctica guiada | El participante repite las 4 acciones con acompañamiento (§11). |
| 5 min | Pausa activa | "Robots": estirar brazos rígidos, girar el tronco, 5 saltos. Descanso visual mirando lejos. |
| 20 min | Reto individual | Construir 3 bloques usando las 3 herramientas (§12). |
| 10 min | Prueba | Conteo y mini-tour con la cámara (§14). |
| 10 min | Cierre | Mostrar los bloques, explicar qué hizo, reforzar la insignia 🔍. |

**Nota de ritmo:** alternar manos en el mouse; si el niño se tensa, hacer la pausa completa.

## 10. Demostración guiada

Acción narrada, **un paso cada vez**, esperando la mirada del niño:

1. **Insertar:** en la pestaña **Home**, botón **Part**. "Aparece una caja en el centro del mundo."
   - Aparece seleccionada (con borde). Si no se ve, hacer clic en ella.
2. **Verla en Explorer:** aparece como "Part" dentro de Workspace. "Tu pieza ya vive en el juego."
3. **Mover:** elegir la herramienta **Move** (en Home/Model). Aparecen **3 flechas de colores** (roja, azul, verde).
   - "Cada flecha es un camino: arrastra la verde hacia arriba." → arrastrar.
   - "Ahora la azul, hacia un lado." → arrastrar.
4. **Escalar:** elegir **Scale**. Aparecen **puntos** (esferitas) en los lados.
   - "Jala el punto azul: la pieza se estira." Luego otro punto: "se hace más chiquita".
5. **Rotar:** elegir **Rotate**. Aparecen **anillos**.
   - "Tira del anillo verde un poco: la pieza gira." (Giro pequeño; no dar vueltas completas.)
6. **Duplicar:** con la pieza seleccionada, **Ctrl+D**. "¡Se hizo una copia!" Mover la copia con Move para que se vea separada.
7. **Borrar:** seleccionar la copia y tecla **Supr**. Luego **Ctrl+Z** para recuperarla y borrar de nuevo con Supr. "Borrar y deshacer son amigos."
8. Terminar en **Move** (la herramienta más usada) y decir: "Así construirás tu Obby, bloque por bloque."

## 11. Actividad práctica

El participante repite con acompañamiento (el facilitador dicta, el niño hace):

1. Insertar una pieza (**Part**).
2. Moverla hacia arriba con la flecha verde (**Move**).
3. Estirarla con un punto (**Scale**) hasta que sea "una alfombra".
4. Girarla un poco (**Rotate**) y volver a ponerla recta (girar en sentido contrario o Ctrl+Z).
5. Duplicarla (**Ctrl+D**) y separar la copia (**Move**).

Si algo sale mal: **Ctrl+Z** y repetir solo ese paso.

## 12. Reto individual

**Reto: "3 bloques para mi Obby"** — crear tres piezas usando las tres herramientas:

1. Un **bloque** (caja) insertado y **movido** a un lugar del piso.
2. Un segundo bloque **escalado** para que sea distinto (más alto o más largo).
3. Un tercer bloque creado con **Ctrl+D** desde uno de los anteriores y **girado** un poco.

Al terminar, nombrar en voz alta qué hizo en cada uno: "este lo moví, este lo estiré, este lo copié".

**Límite de dificultad:** no más de 3 piezas. La meta es dominar las herramientas, no llenar el escenario. (La cantidad de plataformas del proyecto se hace en la sesión 06.)

## 13. Ejercicio de exploración

**"El juego del acertijo":** el facilitador modifica una pieza a escondidas (la hace más pequeña, la gira o la sube) y el niño debe **descubrir qué cambió** mirando con la cámara. 3 acertijos. Después, el niño cambia una pieza y el facilitador adivina.

## 14. Prueba del resultado

1. **Conteo:** "¿Cuántas piezas tienes?" (deben ser 3; si hay más, borrar sobrantes con Supr).
2. **Mini-tour:** mover la cámara para ver las 3 piezas desde arriba y desde el lado.
3. **Declaración:** el niño señala cada pieza y dice qué herramienta usó.
4. **Prueba de funcionamiento:** ▶ Play por 10 segundos para ver que el mundo carga; ■ Stop. (Si una pieza se cae al jugar, es normal: se arregla en la sesión 04 — ver §15.)

**Criterio de éxito:** 3 piezas visibles, cada una con una herramienta distinta aplicada, y el niño puede señalarlas.

## 15. Errores frecuentes y soluciones

| Problema | Solución |
|---|---|
| La pieza insertada no se ve | Alejar la cámara con la rueda, o hacer clic en "Part" en Explorer para seleccionarla y buscarla. |
| Al arrastrar, la pieza "se va" lejos | Ctrl+Z; volver a agarrar **el color de flecha exacto** (no el centro). |
| No aparecen flechas ni puntos | Primero **seleccionar** la pieza (clic) y luego elegir la herramienta Move/Scale/Rotate. |
| La pieza se giró demasiado | Ctrl+Z y girar poco a poco; o girar en sentido contrario. |
| Ctrl+D no duplica | Hacer clic en la pieza para que tenga el borde seleccionado antes. |
| Se borró la pieza equivocada | Ctrl+Z. Siempre está disponible. |
| Al pulsar ▶ Play, las piezas se caen | **Normal, no es error:** las piezas nuevas no están ancladas. Continuar; en la sesión 04 se usa la propiedad **Anchored**. No intentar arreglarlo hoy. |
| El cursor "se agarra" y no deja mover | Soltar el botón del mouse y volver a tomar el control de la flecha. |

## 16. Evidencia de aprendizaje

- Tres piezas en el escenario, visibles desde la cámara.
- El niño declara qué herramienta usó en cada pieza (mover, escalar, duplicar/girar).
- Mapa del laboratorio de la sesión 02 completado (si no se marcó, marcarlo ahora).

## 17. Criterios de evaluación

| Criterio | Logrado | En proceso | Requiere apoyo |
|---|---|---|---|
| Inserta una pieza con el botón Part | | | |
| Mueve una pieza con la herramienta Move | | | |
| Cambia el tamaño con la herramienta Scale | | | |
| Duplica con Ctrl+D y borra con Supr | | | |
| Usa Ctrl+Z cuando algo sale mal (sin angustiarse) | | | |

## 18. Preguntas de reflexión

1. "¿Qué fue lo más fácil: mover, estirar o girar?"
2. "¿Qué hiciste cuando algo salió mal?" (Refuerzo: Ctrl+Z es de creadores).
3. "¿Qué bloque de tu plano podrías construir ya con estas herramientas?"

## 19. Actividad opcional de ampliación

- **Pieza especial:** insertar una **Ball (esfera)** o **Cylinder (cilindro)** desde la flecha del botón Part y comparar formas.
- **Color rápido:** con la pieza seleccionada, cambiar **Color** en Properties y deshacer. (Prepara la sesión 05.)
- Construir un "caminito" de 2 piezas para la ruta del Obby (semilla de la sesión 06).

## 20. Orientaciones para padres o acompañantes

- Acompañe el clic: esta sesión exige coordinación fina; si el niño se frustra, tome el mouse por 1 minuto y deje que él dirija ("más arriba… ahí").
- Valide el uso de Ctrl+Z: es parte del aprendizaje, no un error.
- **No corrija** que las piezas se caigan al probar: se anclan en la sesión 04.
- Guarde el proyecto: estas piezas pueden formar parte del Obby final.
- Si la sesión se queda corta, termine con el ejercicio de exploración (§13) en vez de añadir más piezas.

- **Seguridad:** el proyecto **no se publica** y el curso **no usa Robux ni compras**; el adulto revisa las evidencias antes de compartirlas (ver \`RECURSOS/REQUISITOS_TECNICOS_Y_SEGURIDAD.md\`).

---

**Registro de cambios**
- 25/11/2026 (Fase 3, lote piloto): reescritura completa con las 20 secciones de la estructura obligatoria. Se conservaron de la versión anterior: título, módulo, duración, misión, propósito, materiales, distribución de tiempos, evidencia (construcción de tres bloques) y criterio de observación general.
`,ey=`# Sesión 04. Mi isla fantástica

**Módulo:** Módulo 2 — Construyo mi mundo de aventuras
**Duración:** 90 minutos (con pausas y acompañamiento)
**Nivel:** principiante

## 1. Identificación

| Dato | Información |
|---|---|
| Sesión | 04 de 20 |
| Título | Mi isla fantástica |
| Módulo | Módulo 2 — Construyo mi mundo de aventuras |
| Duración | 90 minutos (bloque acompañado, con pausa activa) |
| Tipo de sesión | Construcción en Studio |
| Prerrequisitos | S01 plano · S02 interfaz · S03 Part, Move, Scale, Ctrl+D, Ctrl+Z |
| Concepto nuevo | **Anchored** (anclar piezas) + suelo grande |
| Insignia en juego | 🧱 **Constructor** (al completar Módulo 2: S04–S06) |

## 2. Nombre de la misión

**"Mi isla fantástica."**

## 3. Historia o contexto motivador

Chip mira el plano del niño y dice: "¡Primero se hace el **suelo**! Un juego sin suelo es como jugar en el aire". La misión es construir la isla donde vivirá el Obby. Chip avisa de un truco importante: "Las piezas nuevas se caen al probar… hasta que aprendes a **anclarlas**. Hoy es el día de ese truco".

## 4. Objetivo de aprendizaje

Diseñar un escenario inicial creando un suelo grande y anclado que no se caiga al probar el juego.

## 5. Competencias o habilidades que se desarrollan

- Orientación espacial: construir sobre y no dentro de otras piezas.
- Secuencia lógica: insertar → escalar → subir → anclar → probar.
- Resolución de problemas: relacionar "se cae" con "falta anclar".
- Uso de Properties para cambiar el comportamiento de un objeto.

## 6. Conocimientos previos necesarios

- S01: plano del juego (a la vista para inspirarse).
- S02: vista 3D, Explorer, Properties, Play/Stop, Ctrl+Z.
- S03: insertar **Part**, **Scale**, **Move**, duplicar y borrar.

## 7. Materiales y herramientas

- Computador con Roblox Studio, conexión e internet, mouse recomendado.
- Proyecto de práctica de las sesiones 02–03 (Baseplate con las piezas si existen).
- Plano de la sesión 01.
- Ficha del truco: **"Si se cae → anclar (Anchored ✓)"**.
- Adulto acompañante presente.

## 8. Conceptos nuevos

| Concepto | Nombre real en Studio | Explicación para niños |
|---|---|---|
| Suelo / escenario | gran **Part** escalado | "La alfombra gigante donde se juega" |
| Anclar | propiedad **Anchored** (en Properties) | "Clavar el bloque al suelo para que no caiga" |
| Comportamiento | sección **Behavior** de Properties | "Las reglas internas de cada pieza" |

No se introduce código: esta sesión es 100 % construcción.

## 9. Desarrollo paso a paso

| Tiempo | Bloque | Acción del facilitador |
|---:|---|---|
| 10 min | Bienvenida | Recordar el plano y la misión de Chip; mostrar la ficha "si se cae → anclar". |
| 15 min | Demostración | Crear el suelo, anclarlo y probar que no cae (§10). |
| 20 min | Práctica guiada | El participante repite la secuencia completa (§11). |
| 5 min | Pausa activa | "Árboles": mantenerse en un pie 5 segundos cada lado, estirar brazos, 5 saltos. Mirar lejos 10 s. |
| 20 min | Reto individual | Construir y anclar su propia isla (§12). |
| 10 min | Prueba | ▶ Play: la isla permanece en su lugar (§14). |
| 10 min | Cierre | Mostrar la isla, preguntas de reflexión, avanzar hacia la insignia 🧱. |

## 10. Demostración guiada

Una acción por vez, esperando la mirada del niño:

1. **Insertar:** botón **Part** (pestaña Home). Aparece una caja.
2. **Hacerla grande:** herramienta **Scale** → jalar los puntos hasta que sea "como una alfombra" (ancho y largo grandes; el alto puede quedar bajo).
3. **Subirla:** herramienta **Move** → flecha verde hacia arriba, hasta que quede **encima** del piso gris original (evitar que se funda con él).
4. **El truco:** con la pieza seleccionada, en **Properties** buscar la casilla **Anchored** (usar el buscador de Properties si hace falta escribir "anch"). **Activarla ✓**. Decir en voz alta: "Anclado = clavado".
5. **Probar:** **▶ Play**. El personaje aparece; la isla **no se cae**. ■ Stop.
6. **Contraejemplo rápido (opcional pero recomendado):** desactivar Anchored, Play → la isla cae. ■ Stop, reactivar Anchored. "¿Ves? Sin anclar, se cae."
7. **Deshacer experimentos:** dejar el proyecto con la isla anclada antes de continuar.

## 11. Actividad práctica

Con acompañamiento, el participante repite:

1. Insertar **Part**.
2. **Scale** hasta "alfombra grande".
3. **Move** (flecha verde) hasta subirla sobre el piso.
4. Properties → **Anchored ✓**.
5. **▶ Play** para comprobar → **■ Stop**.

Si algo falla, Ctrl+Z y repetir solo ese paso.

## 12. Reto individual

**Reto: "La isla de mi juego"** — construir el suelo de su propio plano:

1. Un **suelo grande** (Part escalado) posicionado donde el plano diga que empieza la aventura.
2. **Anclado** (Anchored ✓) — verificar con la ficha de la sesión.
3. **Una segunda zona** (opcional pero deseada): una pieza más pequeña junto a la isla, como "playa" o "montaña", también anclada.

**Límite:** máximo 2 piezas. La creatividad está en el tamaño y la posición, no en la cantidad.

**Variantes de dificultad:**
- *Más fácil:* solo el suelo, con ayuda para escalar.
- *Desafío:* añadir una pieza alta (torre) sin que se caiga.

## 13. Ejercicio de exploración

**"¿Anclado o no anclado?"** — el facilitador activa o desactiva Anchored a escondidas y prueba (▶ Play); el niño adivina mirando si la pieza cae o no. 3 rondas. Después el niño hace el experimento guiado. Objetivo: consolidar que **Anchored controla si cae**.

## 14. Prueba del resultado

1. ▶ **Play** → la isla (y piezas adicionales) **permanecen en su lugar**.
2. Mover el personaje un poco para verlo parado sobre la isla (o junto a ella).
3. ■ **Stop** → en Explorer, seleccionar la isla y confirmar **Anchored ✓** en Properties.
4. Contar piezas: 1–2 (respetar el límite).

**Criterio de éxito:** la isla no cae al jugar y está anclada. Si cae, revisar §15 antes de terminar.

## 15. Errores frecuentes y soluciones

| Problema | Solución |
|---|---|
| La isla se cae al probar | Falta **Anchored ✓** en Properties (verificar con la ficha). |
| No encuentro "Anchored" | Seleccionar la pieza primero; usar el **cuadro de búsqueda** de Properties y escribir \`anch\`. |
| La isla "desaparece" (queda dentro del piso gris) | **Move** → flecha verde hacia arriba hasta verla. |
| Se cambió Anchored de otra pieza | Hacer clic en la pieza correcta en Explorer; Ctrl+Z si hace falta. |
| La pieza es demasiado grande y tapa todo | Scale para reducirla, o Ctrl+Z y empezar de nuevo. |
| Play no responde | Esperar a que cargue; revisar conexión; reintentar una vez. |
| El personaje no cae sobre la isla | Acercar la isla al punto azul (SpawnLocation) con Move; se afina en la sesión 06. |

## 16. Evidencia de aprendizaje

- Escenario inicial: suelo grande en posición, con Anchored activo (captura o demostración en vivo).
- El niño explica con sus palabras: "si no está anclado, se cae".

## 17. Criterios de evaluación

| Criterio | Logrado | En proceso | Requiere apoyo |
|---|---|---|---|
| Crea un suelo grande con Part + Scale | | | |
| Lo posiciona sobre el piso con Move | | | |
| Activa Anchored en Properties | | | |
| Verifica con Play que no se cae | | | |
| Explica qué hace Anchored | | | |

## 18. Preguntas de reflexión

1. "¿Qué le pasa a una pieza si no la anclamos?"
2. "¿Dónde queda la isla de tu juego respecto a tu plano?"
3. "¿Qué te gustaría pintar o poner encima de la isla mañana?"

## 19. Actividad opcional de ampliación

- **Terrain (terreno):** explorar con el adulto la herramienta **Terrain Editor** (pestaña Model/Home) y probar un pincel de hierba o montaña al lado de la isla. Es exploración libre guiada; no es requisito de la sesión.
- **Isla con borde:** añadir 2 piezas pequeñas ancladas como borde o barandal.
- Dibujar en el plano cómo quedó la isla real.

## 20. Orientaciones para padres o acompañantes

- Acompañe la búsqueda de "Anchored": es el concepto nuevo y el más fácil de pasar por alto.
- Si el niño quiere construir "mucho más", recuerde el límite de 2 piezas: la sesión 06 abre la puerta a más.
- El contraejemplo de la §10 (ver caer la pieza) es muy efectivo: permítalo aunque ensucie un poco la escena; se recupera con Ctrl+Z.
- Guarde el proyecto: el suelo es la base del Obby final.

- **Seguridad:** el proyecto **no se publica** y el curso **no usa Robux ni compras**; el adulto revisa las evidencias antes de compartirlas (ver \`RECURSOS/REQUISITOS_TECNICOS_Y_SEGURIDAD.md\`).

---

**Registro de cambios**
- 25/11/2026 (Fase 3): reescritura completa con las 20 secciones. Se conservaron de la versión anterior: título, módulo, duración, misión, propósito ("diseñar un escenario sencillo"), materiales, distribución de tiempos, evidencia ("escenario inicial") y criterio de observación general.
`,ay=`# Sesión 05. Pintemos nuestro mundo

**Módulo:** Módulo 2 — Construyo mi mundo de aventuras
**Duración:** 90 minutos (con pausas y acompañamiento)
**Nivel:** principiante

## 1. Identificación

| Dato | Información |
|---|---|
| Sesión | 05 de 20 |
| Título | Pintemos nuestro mundo |
| Módulo | Módulo 2 — Construyo mi mundo de aventuras |
| Duración | 90 minutos (bloque acompañado, con pausa activa) |
| Tipo de sesión | Construcción en Studio (énfasis en Properties) |
| Prerrequisitos | S01 plano con colores · S02 Properties · S03 herramientas · S04 isla anclada |
| Concepto nuevos | Propiedades **Color** y **Material** |
| Requisito del proyecto | **P5** (decoración relacionada con el tema) |
| Insignia en juego | 🧱 **Constructor** (Módulo 2) |

## 2. Nombre de la misión

**"Pintemos nuestro mundo."**

## 3. Historia o contexto motivador

Chip abre su caja de pinturas: "Un escenario gris no le cuenta al jugador nada. Los colores y las texturas **hablan**: la hierba dice 'camina aquí', el rojo dice 'cuidado'". El niño pintará su isla según su tema (S01) y aprenderá a usar la ficha de propiedades para **Color** y **Material**.

## 4. Objetivo de aprendizaje

Personalizar el escenario usando las propiedades Color y Material de las piezas para diferenciar zonas y transmitir el tema.

## 5. Competencias o habilidades que se desarrollan

- Decisiones estéticas con intención (el color comunica).
- Uso de Properties: localizar una propiedad y modificarla.
- Comparación y categorización (materiales: madera, hierba, neón…).
- Reutilización de lo aprendido (seleccionar, deshacer).

## 6. Conocimientos previos necesarios

- S01: tema elegido y plano con colores (referencia visual).
- S02: seleccionar objetos y encontrar propiedades en el panel Properties.
- S03: mover, escalar, duplicar piezas.
- S04: isla anclada (Anchored) en el proyecto de práctica.

## 7. Materiales y herramientas

- Computador con Roblox Studio, conexión e internet, mouse recomendado.
- Proyecto de práctica con la isla de la sesión 04.
- Plano de la sesión 01 (con los colores ya elegidos).
- Ficha de referencia: **paleta de colores y materiales** que ofrece Studio (imprimible o dibujada).
- Adulto acompañante presente.

## 8. Conceptos nuevos

| Concepto | Nombre real en Studio | Explicación para niños |
|---|---|---|
| Color | propiedad **Color** (cuando la pieza está seleccionada) | "El pintor de cada pieza" |
| Paleta | cuadro de colores que se abre al tocar Color | "La caja de pinturas de Chip" |
| Material | propiedad **Material** (lista desplegable) | "De qué está hecha la pieza: madera, hierba, metal…" |
| Materiales útiles | Wood, Grass, Neon, Concrete, Metal | "Texturas que se ven y se tocan con los ojos" |

## 9. Desarrollo paso a paso

| Tiempo | Bloque | Acción del facilitador |
|---:|---|---|
| 10 min | Bienvenida | Recordar el tema (S01) y la isla (S04); mostrar la ficha de materiales. |
| 15 min | Demostración | Pintar la isla y aplicar un material, un paso cada vez (§10). |
| 20 min | Práctica guiada | El participante repite Color y Material en su isla (§11). |
| 5 min | Pausa activa | "Pintores gigantes": estirar como si se pintara un mural alto, abajo y a los lados; agitar las manos; mirar lejos. |
| 20 min | Reto individual | Aplicar la paleta de su tema a 2–3 piezas (§12). |
| 10 min | Prueba | Mini-recorrido con la cámara + ▶ Play (§14). |
| 10 min | Cierre | Presentar la paleta elegida; reforzar insignia 🧱. |

## 10. Demostración guiada

1. **Seleccionar** la isla (clic en ella o en Explorer). "Primero se elige a quién se pinta."
2. En **Properties**, buscar **Color** → hacer clic → aparece la **paleta**. Elegir un color de su tema (ej. verde si es selva). "La isla cambió al instante."
3. Buscar **Material** → clic en la lista → elegir **Grass** (hierba). "Ahora se ve de verdad césped."
4. **Zoom out** con la rueda para admirar el cambio. "Los colores se ven mejor de lejos."
5. Pintar una **segunda pieza** con otro color/material (ej. la montaña: Concrete o Stone).
6. **Ctrl+Z** para deshacer un mal clic y volver a elegir. "Si pegas el color equivocado, deshaces."
7. Decir la regla de oro: "**Primero selecciono, luego cambio la propiedad**."

## 11. Actividad práctica

El participante repite:

1. Seleccionar la isla.
2. **Color** → elegir el color de su tema.
3. **Material** → elegir **Grass** (o el que corresponda a su tema).
4. Seleccionar la pieza 2 → **Color** distinto → **Material** distinto.
5. Zoom out para comparar ambas.

## 12. Reto individual

**Reto: "La paleta de mi tema"** — aplicar colores y materiales que **hablen de su tema**:

1. **Pieza 1 (suelo):** color y material coherentes con el tema (ej. espacio: gris oscuro/Concrete; dulces: rosa/Neon).
2. **Pieza 2 (zona alta o montaña):** un color y material **diferentes** para distinguirla.
3. **Pieza 3 (si existe en su proyecto):** el color de "peligro" o de "zona especial" que quiera usar después (prepara la sesión 15, la lava).

**Regla:** los colores deben ayudar a reconocer las zonas; no se copia el ejemplo literalmente.

**Variantes:**
- *Más fácil:* solo suelo y una zona, con la lista de materiales elegida por el facilitador.
- *Desafío:* justificar por qué eligió cada color ("¿por qué este verde?").

## 13. Ejercicio de exploración

**"Adivina el material":** el facilitador aplica materiales a escondidas (Wood, Metal, Neon, Grass) y el niño adivina tocando/ mirando. 4 rondas. Después el niño aplica su material favorito y el facilitador adivina. Refuerza el vocabulario: madera, metal, neón, hierba, concreto.

## 14. Prueba del resultado

1. **Mini-tour** con la cámara: ver el escenario desde lejos y confirmar que **las zonas se distinguen** por color.
2. **▶ Play:** observar que los colores se ven en el juego y que nada se cayó (Anchored sigue activo) → ■ Stop.
3. El niño señala: "Este color es mi tema, esta zona es distinta".

**Criterio de éxito:** al menos 2 piezas con color y material distintivos, coherentes con su tema, vistas también en Play.

## 15. Errores frecuentes y soluciones

| Problema | Solución |
|---|---|
| No cambió nada al elegir color | Faltó **seleccionar** la pieza (que tenga el borde). Volver a clic y reintentar. |
| Pintó la pieza equivocada | Ctrl+Z; seleccionar la correcta en Explorer (el nombre aparece al pasar el mouse). |
| No encuentro "Color" o "Material" | Buscar en el cuadro de búsqueda de Properties: \`col\` o \`mat\`. |
| El material no se nota | Alejar la cámara (rueda); algunos materiales se ven mejor de lejos o con más luz. |
| Cambió el color del Baseplate (piso gris) por error | Ctrl+Z; hacer clic en la pieza propia, no en el piso del sistema. |
| La lista de materiales es enorme | Elegir solo entre 4–6 materiales de la ficha; el resto se ignora. |
| Se desordenó todo el escenario | Ctrl+Z varias veces hasta volver a la sesión 04. Todo se recupera. |

## 16. Evidencia de aprendizaje

- Escenario con una **paleta de colores** (2–3 piezas pintadas con color/material coherentes con el tema).
- Demostración en vivo: el niño selecciona y cambia una propiedad frente al facilitador.

## 17. Criterios de evaluación

| Criterio | Logrado | En proceso | Requiere apoyo |
|---|---|---|---|
| Selecciona la pieza antes de modificarla | | | |
| Cambia Color usando la paleta de Properties | | | |
| Aplica un Material de la lista | | | |
| Diferencia al menos 2 zonas por color | | | |
| Los colores guardan relación con su tema | | | |

## 18. Preguntas de reflexión

1. "¿Qué le dice tu escenario al jugador con tus colores?"
2. "¿Qué zona se ve 'peligrosa'? ¿Y cuál 'segura'?"
3. "¿Qué material te gustaría probar en el próximo escenario?"

## 19. Actividad opcional de ampliación

- **Material Neon + luz:** probar Neon en una pieza pequeña y ver cómo brilla (prepara estrellas y meta futuras).
- **Pintura comparativa:** pintar la misma pieza con 3 materiales y elegir el mejor.
- Actualizar el plano de papel con los colores reales que quedaron en Studio.

## 20. Orientaciones para padres o acompañantes

- Pregunte "¿qué quieres que diga este color?" en vez de sugerir colores: las decisiones son del niño.
- Ayude a leer los nombres de materiales si el niño aún no lee (Wood = madera, Grass = hierba, Neon = brillo, Metal = metal, Concrete = concreto).
- Recuerde: si se pinta algo mal, **Ctrl+Z**; no hay que rehacer la sesión.
- Esta sesión es la **P5** del proyecto final: guarde el proyecto sin publicarlo; el curso **no usa Robux ni compras** (ver \`RECURSOS/REQUISITOS_TECNICOS_Y_SEGURIDAD.md\`).

---

**Registro de cambios**
- 25/11/2026 (Fase 3): reescritura completa con las 20 secciones. Se conservaron de la versión anterior: título, módulo, duración, misión, propósito ("personalizar el escenario"), materiales, distribución de tiempos, evidencia ("escenario con una paleta de colores") y criterio de observación general.
`,ny=`# Sesión 06. El camino de la aventura

**Módulo:** Módulo 2 — Construyo mi mundo de aventuras
**Duración:** 90 minutos (con pausas y acompañamiento)
**Nivel:** principiante

## 1. Identificación

| Dato | Información |
|---|---|
| Sesión | 06 de 20 |
| Título | El camino de la aventura |
| Módulo | Módulo 2 — Construyo mi mundo de aventuras |
| Duración | 90 minutos (bloque acompañado, con pausa activa) |
| Tipo de sesión | Construcción en Studio (secuencia de piezas) |
| Prerrequisitos | S04 isla anclada · S05 colores y materiales · S03 duplicar (Ctrl+D) |
| Conceptos nuevos | **SpawnLocation** (punto de inicio) · ruta ascendente · meta |
| Requisitos del proyecto | **P3** (punto de inicio) · **P4** (cinco o más plataformas) · **P6** (meta) |
| Insignia en juego | 🧱 **Constructor** (Módulo 2, evidencia final) |

## 2. Nombre de la misión

**"El camino de la aventura."**

## 3. Historia o contexto motivador

Chip traza la ruta: "Todo Obby tiene un **inicio**, un **camino** y una **meta**. Sin las tres, los jugadores se pierden". Hoy el niño convertirá su isla en un circuito: colocará el punto de partida, saltará de plataforma en plataforma (mentalmente) y marcará la meta. Es el momento de armar la **columna vertebral** del juego final.

## 4. Objetivo de aprendizaje

Organizar una ruta de plataformas desde un punto de inicio (SpawnLocation) hasta una meta visible, utilizando duplicar y mover.

## 5. Competencias o habilidades que se desarrollan

- Secuenciación espacial: ordenar elementos de principio a fin.
- Planificación: trasladar el plano (S01) al escenario.
- Reutilización eficiente: duplicar en vez de crear desde cero.
- Criterio de jugabilidad: "¿se puede recorrer?" (prepara la sesión 07).

## 6. Conocimientos previos necesarios

- S01: plano con inicio, saltos y meta.
- S02–S03: cámara, Explorer, Properties, Part, Move, Scale, Ctrl+D.
- S04: Anchored (toda plataforma nueva deberá anclarse).
- S05: Color/Material para distinguir la meta.

## 7. Materiales y herramientas

- Computador con Roblox Studio, conexión e internet, mouse recomendado.
- Proyecto de práctica con la isla pintada (S04–S05).
- Plano de la sesión 01 (la ruta ya está dibujada: es copiar el orden, no inventar).
- Ficha de la secuencia: **INICIO → salto 1 → salto 2 → salto 3 → … → META**.
- Adulto acompañante presente.

## 8. Conceptos nuevos

| Concepto | Nombre real en Studio | Explicación para niños |
|---|---|---|
| Punto de inicio | **SpawnLocation** (objeto en Workspace) | "La alfombra donde aparece el jugador al empezar" |
| Duplicar ruta | **Ctrl+D** + **Move** (reutilizado) | "Copiar la plataforma y ponerla un paso más adelante" |
| Meta | pieza destacada (Color/Material) | "La bandera de llegada: se ve desde lejos" |
| Altura progresiva | Move (flecha verde) | "El camino sube poco a poco" |

> El proyecto Baseplate ya incluye un **SpawnLocation**. La sesión consiste en **reconocerlo, moverlo** al inicio de la ruta y, si se perdió, insertarlo de nuevo (pestaña Home → flechita del botón Part → SpawnLocation).

## 9. Desarrollo paso a paso

| Tiempo | Bloque | Acción del facilitador |
|---:|---|---|
| 10 min | Bienvenida | Repasar el plano: contar los saltos dibujados; presentar la ficha INICIO→META. |
| 15 min | Demostración | Ubicar SpawnLocation, crear 2 plataformas duplicadas y marcar la meta (§10). |
| 20 min | Práctica guiada | El participante construye 3 eslabones de la ruta (§11). |
| 5 min | Pausa activa | "Saltos de rana": 5 saltos laterales, estirar piernas, descanso visual. |
| 20 min | Reto individual | Ruta completa: inicio + 5 plataformas + meta (§12). |
| 10 min | Prueba | Recorrido visual con la cámara + ▶ Play breve (§14). |
| 10 min | Cierre | Narrar la ruta en voz alta; cierre del Módulo 2; reforzar insignia 🧱. |

## 10. Demostración guiada

1. **Encontrar el inicio:** en Explorer, localizar **SpawnLocation** dentro de Workspace (una pieza con el logo de Roblox). "Este es el punto donde empieza todo".
   - Si no existe: pestaña **Home** → flechita junto a **Part** → **SpawnLocation**.
2. **Moverlo al inicio de la ruta:** **Move** → llevarlo hasta el borde de la isla donde empieza el plano. "El jugador aparecerá aquí".
3. **Primera plataforma:** Part → Scale (pequeña, "como una tostada") → Move (delante del inicio, un poco en el aire) → **Anchored ✓** → Color a elección.
4. **Duplicar:** **Ctrl+D** → Move la copia más adelante y **un poco más arriba** (flecha verde). "Cada salto sube un poco".
5. **Tercera plataforma:** repetir Ctrl+D + Move. "Ya hay un camino: así se construye el resto".
6. **La meta:** Ctrl+D de la última plataforma → hacerla distinta (Color brillante o material Neon) → anclar. "Esta es la META: se reconoce de lejos".
7. **Vista de conjunto:** cámara atrás para ver INICIO → caminito → META. "Así se ve tu circuito".

## 11. Actividad práctica

Con acompañamiento:

1. Seleccionar y **mover el SpawnLocation** al punto de partida del plano.
2. Crear una plataforma (Part + Scale + Move + **Anchored ✓**).
3. **Ctrl+D** dos veces para obtener 3 plataformas y separarlas con Move.
4. Crear la pieza de **META** con un color llamativo (de su tema) y anclarla.
5. Mirar el conjunto con la cámara (zoom out).

## 12. Reto individual

**Reto: "Mi ruta completa"** — trasladar el plano a Studio:

1. **Inicio:** SpawnLocation en el lugar correcto.
2. **Cinco plataformas** o más (P4): duplicando con Ctrl+D, con separación visible y, opcionalmente, subiendo poco a poco.
3. **Meta** (P6): última pieza, con color/material que la distinga, anclada.
4. Todo **anclado** (Anchored ✓ en cada pieza nueva).

**Variantes:**
- *Más fácil:* 5 plataformas en línea recta a la misma altura.
- *Desafío:* ruta que sube y gira, usando el plano como guía.

**Nota pedagógica:** la dificultad de los saltos se ajusta en la sesión 08; hoy la meta es **la estructura**, no la dificultad.

## 13. Ejercicio de exploración

**"El ingeniero de puentes":** el facilitador deja 2 plataformas demasiado juntas y 2 demasiado lejos; el niño debe **señalar** qué tramos "no se podrían saltar" y proponer cómo separarlas (sin corregir aún — solo detectar). Esto prepara la sesión 08 (dificultad) y la 19 (pruebas).

## 14. Prueba del resultado

1. **Recorrido con la cámara:** seguir la ruta con la mirada desde el SpawnLocation hasta la META, contando las plataformas en voz alta (deben ser ≥ 5).
2. **▶ Play:** el personaje **aparece en el SpawnLocation**; caminar unos pasos → ■ Stop.
3. **Verificación de anclaje:** seleccionar cada plataforma nueva y confirmar **Anchored ✓** (o probar Play y ver que ninguna cae).

**Criterio de éxito:** inicio reconocible, ≥ 5 plataformas y meta visible; el personaje aparece en el inicio.

## 15. Errores frecuentes y soluciones

| Problema | Solución |
|---|---|
| No encuentro el SpawnLocation | Buscar en Explorer dentro de Workspace; si no está, insertarlo (Home → flechita de Part → SpawnLocation). |
| El personaje aparece en otro lugar | Mover el SpawnLocation a donde debe empezar; verificar que es el único. |
| Las plataformas se caen al probar | Cada pieza nueva necesita **Anchored ✓** (repasar ficha de la S04). |
| Las plataformas quedan muy juntas/lejos | Por ahora solo **detectarlo** (§13); el ajuste fino es la sesión 08. |
| Ctrl+D crea la copia "encima" y no se ve | Con la copia seleccionada, usar Move para separarla. |
| La meta no se distingue | Cambiar su Color/Material (S05); debe verse desde el inicio. |
| La ruta "flota" sin suelo debajo | Es válido en un Obby; si el niño quiere, añadir suelo anclado debajo. |

## 16. Evidencia de aprendizaje

- Camino de plataformas: SpawnLocation + ≥ 5 plataformas + meta, todo anclado.
- El niño narrará la ruta: "empiezo aquí, salto aquí… llego aquí" (captura o demostración en vivo).
- Evidencias acumuladas del Módulo 2: isla (S04), paleta (S05), ruta (S06) → insignia 🧱.

## 17. Criterios de evaluación

| Criterio | Logrado | En proceso | Requiere apoyo |
|---|---|---|---|
| Ubica o inserta el SpawnLocation como inicio | | | |
| Construye 5 o más plataformas (P4) | | | |
| Marca una meta visible (P6) | | | |
| Ancla todas las piezas nuevas | | | |
| Narra el recorrido de principio a fin | | | |

## 18. Preguntas de reflexión

1. "¿Dónde empieza y dónde termina tu juego? ¿Se entiende de un vistazo?"
2. "¿Qué hiciste para no construir todas las plataformas de cero?"
3. "¿Tu ruta es muy fácil, muy difícil o no lo sabes aún?" (Respuesta esperada: "no lo sabemos" → ¡la sesión 07 lo prueba!)

## 19. Actividad opcional de ampliación

- **Ruta con curva:** girar plataformas con **Rotate** para hacer giros.
- **Decoración de ruta:** añadir 1–2 piezas decorativas ancladas (árbol, roca) con materiales de la S05.
- **Nombre del circuito:** escribir en un papel un nombre para su ruta (se usará en la S18).

## 20. Orientaciones para padres o acompañantes

- Esta sesión entrega **3 requisitos del proyecto final (P3, P4, P6)**: conviene guardar el proyecto con cuidado y sin publicarlo; el curso **no usa Robux ni compras** (ver \`RECURSOS/REQUISITOS_TECNICOS_Y_SEGURIDAD.md\`).
- Ayude a contar las plataformas si el niño pierde la cuenta; use el plano de la S01 como checklist.
- No pida que los saltos sean perfectos: la dificultad se ajusta en las sesiones 07–08.
- Cierre del Módulo 2: puede ayudar a poner la insignia 🧱 en la ficha de seguimiento del curso.

---

**Registro de cambios**
- 25/11/2026 (Fase 3): reescritura completa con las 20 secciones. Se conservaron de la versión anterior: título, módulo, duración, misión, propósito ("construir una ruta de plataformas"), materiales, distribución de tiempos, evidencia ("camino de plataformas") y criterio de observación general.
`,ly=`# Sesión 07. Vamos a explorar

**Módulo:** Módulo 3 — Mi personaje y sus movimientos
**Duración:** 90 minutos (con pausas y acompañamiento)
**Nivel:** principiante

## 1. Identificación

| Dato | Información |
|---|---|
| Sesión | 07 de 20 |
| Título | Vamos a explorar |
| Módulo | Módulo 3 — Mi personaje y sus movimientos |
| Duración | 90 minutos (bloque acompañado, con pausa activa) |
| Tipo de sesión | Prueba de juego en Studio (más jugar, menos construir) |
| Prerrequisitos | S06 ruta con inicio + plataformas + meta |
| Conceptos nuevos | Controles del personaje · **CanCollide** (atravesar vs. apoyarse) |
| Requisito del proyecto | **P9** (prueba del recorrido) — primera pasada |
| Insignia en juego | 🏃 **Probador** (Módulo 3, al terminar S08) |

## 2. Nombre de la misión

**"Vamos a explorar."**

## 3. Historia o contexto motivador

Chip salta de alegría: "¡Ya hay ruta! Ahora hay que **recorrerla**. Todo creador debe jugar su propio juego antes de entregarlo". El niño será el **probador oficial** del circuito: caminará, saltará, caerá y anotará qué siente. Chip trae una regla: "Un buen probador no se enoja con el juego: **busca qué mejorar**".

## 4. Objetivo de aprendizaje

Probar el personaje dentro del propio escenario, usando los controles, y relacionar el recorrido con la propiedad CanCollide.

## 5. Competencias o habilidades que se desarrollan

- Coordinación mano-ojo con teclado y mouse (WASD + espacio).
- Observación crítica: detectar qué funciona y qué no.
- Relación causa-efecto: "caí porque esa pieza no era sólida".
- Registro de hallazgos (primera lista de mejoras).

## 6. Conocimientos previos necesarios

- S02: botones ▶ Play y ■ Stop.
- S06: ruta con SpawnLocation, ≥ 5 plataformas y meta; todo anclado.
- Manejo básico de teclado: teclas W, A, S, D y **barra espaciadora** (saltar).

## 7. Materiales y herramientas

- Computador con Roblox Studio, conexión e internet, mouse **y teclado** (imprescindible hoy).
- Proyecto de práctica con la ruta de la sesión 06.
- Hoja "Notas del probador" con 3 casillas: 😊 funcionó · 😐 dudoso · 😕 no funcionó (una fila por tramo).
- Lápiz para anotar con ayuda del facilitador.
- Adulto acompañante presente.

## 8. Conceptos nuevos

| Concepto | Nombre real en Studio | Explicación para niños |
|---|---|---|
| Modo de prueba | botón **▶ Play** / **■ Stop** | "Encender el juego y jugarlo de verdad" |
| Controles | W A S D + **barra espaciadora** | "W adelante, A/D lados, S atrás, espacio = saltar" |
| Cámara del jugador | mouse (clic en la ventana del juego) | "Mirar a los lados mientras corres" |
| Solidez | propiedad **CanCollide** | "Si está activada, el personaje se apoya; si no, la atraviesa" |

## 9. Desarrollo paso a paso

| Tiempo | Bloque | Acción del facilitador |
|---:|---|---|
| 10 min | Bienvenida | Presentar las "Notas del probador"; recordar la ruta de la S06. |
| 15 min | Demostración | Jugar la ruta con narración: controles, cámara, caída y una salida (§10). |
| 20 min | Práctica guiada | El participante prueba controles en zona segura (§11). |
| 5 min | Pausa activa | "Estiramiento de teclado": manos abiertas/cerradas 10 veces, hombros, mirar lejos 10 s. |
| 20 min | Reto individual | Recorrer la ruta anotando en las Notas del probador (§12). |
| 10 min | Prueba | Mini-recorrido final con 1 hallazgo anotado (§14). |
| 10 min | Cierre | Compartir 1 cosa que funcionó y 1 que no; sin resolver aún. |

## 10. Demostración guiada

El facilitador juega mientras narra (o guía las manos del niño en el teclado si es necesario):

1. **▶ Play.** "El juego arranca; mi personaje aparece en el SpawnLocation".
2. **Clic en la ventana del juego** para tomar el control. "Hay que decirle al juego que miro aquí".
3. **W** → avanza; **A/D** → lados; **barra** → salta. Probar cada tecla en zona segura.
4. **Mouse** → girar la cámara. "Así miro hacia dónde voy".
5. Caminar hasta la primera plataforma y **saltar**. Si cae: "¡Caí! Eso también es información: anoto 😐 o 😕".
6. **Reaparecer:** el personaje vuelve al SpawnLocation. "Los juegos te dan otra oportunidad".
7. **■ Stop.** "Probamos; ahora mi turno de decidir qué arreglo".
8. Mostrar **CanCollide** (ejemplo): seleccionar una plataforma → Properties → **CanCollide** → desactivar → Play → **atraviesa** → Stop → reactivar → Play → **se apoya**. "Este es el interruptor de la solidez". Dejarlo **activado ✓**.

## 11. Actividad práctica

En zona segura (sobre la isla, lejos del borde):

1. ▶ Play → clic en la ventana → caminar con W, A, S, D (cada tecla, con el facilitador nombrándola).
2. Saltar con **barra** 3 veces.
3. Girar la cámara con el mouse mientras camina.
4. Caminar hacia una plataforma y tocarla (sin saltar aún) para ver que **no se atraviesa**.
5. ■ Stop.

## 12. Reto individual

**Reto: "Primera exploración oficial"** — recorrer la ruta con las Notas del probador:

1. Empezar en el SpawnLocation y avanzar hasta donde pueda (saltando si se atreve).
2. Anotar (o decirle al facilitador para que anote) en cada tramo:
   - 😊 "lo logré" · 😐 "está raro" · 😕 "no pude".
3. Identificar **un lugar** donde falló (plataforma lejana, pieza atravesada, caída).
4. Terminar la exploración con al menos **1 😊** y **1 😕 o 😐** (si todo es 😊, el facilitador complica una pieza a escondidas para que haya algo que analizar).

**Límite:** no se modifican piezas hoy; solo se **observa y anota** (la corrección es la sesión 08).

## 13. Ejercicio de exploración

**"El interruptor invisible":** con CanCollide, el facilitador desactiva 1 plataforma a escondidas; el niño debe descubrir **cuál** recorriendo el circuito y señalarla. Después activa/desactiva con él viendo. Objetivo: que entienda que **CanCollide decide si el jugador se apoya o atraviesa**.

## 14. Prueba del resultado

1. **Mini-recorrido:** ▶ Play → llegar al menos a la mitad de la ruta → ■ Stop.
2. Revisar la hoja Notas del probador: ¿tiene 1 😊 y al menos 1 😐/😕?
3. Pregunta de verificación: "¿Qué hace CanCollide cuando está apagada?" (esperado: "se atraviesa").
4. Confirmar que **todas las piezas quedaron con CanCollide ✓ y Anchored ✓**.

**Criterio de éxito:** el niño jugó, anotó hallazgos y explicó en sus palabras qué hace CanCollide.

## 15. Errores frecuentes y soluciones

| Problema | Solución |
|---|---|
| El personaje no responde al teclado | Hacer **clic dentro de la ventana del juego** primero; verificar que esté en Play. |
| El personaje atraviesa una pieza | **CanCollide ✓** ausente en esa pieza (seleccionar → Properties → activar). |
| El personaje aparece dentro de una pieza y "parpadea" | Mover esa pieza o el SpawnLocation (flechas Move) para que no se solapen; Stop primero. |
| No sabe saltar | **Barra espaciadora**; practicar 3 saltos en zona plana antes de la ruta. |
| Se frustra al caer muchas veces | Normalizar: "caer es parte de probar"; usar el SpawnLocation como "otra oportunidad"; la dificultad se ajusta mañana. |
| La cámara gira sin control | Clic en la ventana del juego; no mover el mouse fuera de la ventana. |
| Play no arranca | Esperar carga, revisar internet, reintentar una vez. |

## 16. Evidencia de aprendizaje

- Prueba del recorrido en vivo (el facilitador observa el Play).
- Hoja **Notas del probador** con al menos 1 😊 y 1 😐/😕.
- Explicación oral de CanCollide.

## 17. Criterios de evaluación

| Criterio | Logrado | En proceso | Requiere apoyo |
|---|---|---|---|
| Inicia y detiene la prueba (▶/■) de forma autónoma | | | |
| Mueve el personaje con W A S D + barra | | | |
| Registra al menos 2 hallazgos en su hoja | | | |
| Relaciona una caída con CanCollide (con ayuda) | | | |

## 18. Preguntas de reflexión

1. "¿Qué parte de tu ruta se sintió fácil? ¿Y difícil?"
2. "¿Por qué crees que atravesaste esa pieza?"
3. "¿Qué le dirías a Chip que hay que arreglar mañana?"

## 19. Actividad opcional de ampliación

- **Modo cámara libre:** explorar el escenario en Play mirando desde ángulos distintos (sin saltar).
- **Dibujar el recorrido:** marcar en el plano con un lápiz el lugar exacto donde falló.
- Contar cuántos intentos tardó en llegar a la meta (número para la hoja de pruebas de la S19).

## 20. Orientaciones para padres o acompañantes

- Sostenga el teclado o ayude con las teclas al principio: a los 6 años la coordinación W A S D + espacio es el mayor desafío técnico de la sesión.
- No tome el mando para "llegar más lejos": el objetivo es que **el niño** experimente y anote.
- Valide cada caída como información, no como fracaso.
- No arregle CanCollide hoy aunque lo note: la sesión 08 es la de correcciones; hoy se observa.

- **Seguridad:** el proyecto **no se publica** y el curso **no usa Robux ni compras**; el adulto revisa las evidencias antes de compartirlas (ver \`RECURSOS/REQUISITOS_TECNICOS_Y_SEGURIDAD.md\`).

---

**Registro de cambios**
- 25/11/2026 (Fase 3): reescritura completa con las 20 secciones. Se conservaron de la versión anterior: título, módulo, duración, misión, propósito ("probar el personaje dentro del mundo"), materiales, distribución de tiempos, evidencia ("prueba del recorrido y un ajuste") y criterio de observación general. El "ajuste" se trasladó a la sesión 08 para separar observar de corregir.
`,ty=`# Sesión 08. El desafío de los saltos

**Módulo:** Módulo 3 — Mi personaje y sus movimientos
**Duración:** 90 minutos (con pausas y acompañamiento)
**Nivel:** principiante

## 1. Identificación

| Dato | Información |
|---|---|
| Sesión | 08 de 20 |
| Título | El desafío de los saltos |
| Módulo | Módulo 3 — Mi personaje y sus movimientos |
| Duración | 90 minutos (bloque acompañado, con pausa activa) |
| Tipo de sesión | Ciclo probar → ajustar → volver a probar |
| Prerrequisitos | S07 ruta probada + Notas del probador con hallazgos |
| Conceptos nuevos | Ciclo **probar–ajustar** · separación alcanzable de saltos |
| Requisito del proyecto | **P9** (prueba y al menos una mejora) |
| Insignia en juego | 🏃 **Probador** (Módulo 3, entrega al cerrar la sesión) |

## 2. Nombre de la misión

**"El desafío de los saltos."**

## 3. Historia o contexto motivador

Chip leyó las Notas del probador: "Tenemos fallas. Los creadores no las esconden: las **arreglan**. Pero hay una regla: el reto debe ser **difícil pero posible** — ni imposible ni aburrido". Hoy el niño convertirá sus 😕 en 😊 moviendo, escalando y re-anclando plataformas hasta que su ruta se sienta justa.

## 4. Objetivo de aprendizaje

Ajustar distancias y dificultad de los saltos mediante el ciclo probar → ajustar → volver a probar.

## 5. Competencias o habilidades que se desarrollan

- Pensamiento computacional: **iteración** (probar, cambiar, volver a probar).
- Toma de decisiones con criterio ("¿es posible este salto?").
- Reutilización de herramientas (Move, Scale, Anchored) con intención nueva.
- Metacognición: comparar antes/después con sus propias notas.

## 6. Conocimientos previos necesarios

- S07: controles, Play/Stop, CanCollide, hoja Notas del probador con hallazgos.
- S03–S06: Move, Scale, Ctrl+D, Anchored.
- Tener a la vista el plano (S01) y las notas (S07).

## 7. Materiales y herramientas

- Computador con Roblox Studio, conexión e internet, mouse y teclado.
- Proyecto de práctica con la ruta (S06) y los hallazgos (S07).
- Hoja **"Antes y después"**: dos columnas (antes 😕 / después 😊) para registrar el ajuste.
- Ficha de regla de oro: **"Si no lo logro en 3 intentos → muevo la plataforma"**.
- Adulto acompañante presente.

## 8. Conceptos nuevos

| Concepto | Nombre real en Studio | Explicación para niños |
|---|---|---|
| Ciclo de mejora | probar → ajustar → probar | "Como en los deportes: intentas, corriges, intentas" |
| Separación de salto | distancia entre piezas (Move) | "El hueco que hay que cruzar" |
| Ajuste | Move / Scale + re-verificar **Anchored ✓** | "Mover o estirar y comprobar que sigue firme" |
| Dificultad justa | — | "Ni tan fácil que aburre, ni tan difícil que frustra" |

## 9. Desarrollo paso a paso

| Tiempo | Bloque | Acción del facilitador |
|---:|---|---|
| 10 min | Bienvenida | Revisar las Notas del probador (S07) y elegir el primer 😕 a arreglar. |
| 15 min | Demostración | Ajustar 1 salto imposible: mover, probar y comprobar (§10). |
| 20 min | Práctica guiada | El participante ajusta un tramo con acompañamiento (§11). |
| 5 min | Pausa activa | "Ranitas": 5 saltos con los pies juntos, estirar piernas, descanso visual. |
| 20 min | Reto individual | Convertir al menos 1 😕 en 😊 (§12). |
| 10 min | Prueba | Recorrido completo tras los ajustes (§14). |
| 10 min | Cierre | Entregar la insignia 🏃 con la hoja Antes y después; preguntas de reflexión. |

## 10. Demostración guiada

1. **Elegir el salto malo:** revisar Notas del probador; el facilitador señala el tramo 😕 (p. ej. "este hueco es enorme").
2. **Antes:** ▶ Play → intentarlo → Falla → ■ Stop. "Este es nuestro 'antes'". Anotar en la columna *antes*.
3. **Ajustar:** seleccionar la plataforma problemática → **Move** acercarla un poco (flecha, movimientos pequeños). "Solo un poquito; los ajustes son chiquitos".
4. **Comprobar la firmeza:** mirar **Anchored ✓** (si se movió con Ctrl+D, verificar).
5. **Después:** ▶ Play → intentar de nuevo → ¡logrado! → ■ Stop. Anotar en *después*.
6. **Regla de oro:** si 3 intentos fallan → en vez de seguir intentando, **mover la plataforma**. "El juego se adapta al jugador".
7. Dejar el proyecto con **Stop** puesto y la ruta en su nueva configuración.

## 11. Actividad práctica

Con acompañamiento, el participante:

1. Elegir un hallazgo de su hoja (el facilitador sugiere el más evidente).
2. ▶ Play → intentar → ■ Stop (registrar "antes").
3. Mover **un poquito** la plataforma implicada (Move, movimientos cortos).
4. Verificar **Anchored ✓**.
5. ▶ Play → intentar de nuevo (registrar "después").

## 12. Reto individual

**Reto: "De 😕 a 😊"** — mejorar su ruta con el ciclo completo:

1. Tomar **al menos un hallazgo** 😕/😐 de la sesión 07.
2. Aplicar el ciclo: probar → ajustar → probar, hasta que el tramo se sienta posible.
3. Registrar en la hoja **Antes y después**: qué estaba mal, qué movió y cómo quedó.
4. Recorrer **toda** la ruta una vez al final y asegurarse de que no rompió otro tramo.

**Variantes:**
- *Más fácil:* ajustar solo 1 salto, con el facilitador eligiendo cuánto mover.
- *Desafío:* ajustar 2 tramos + revisar que ninguna pieza haya quedado sin Anchored.

**Límite:** no se añaden piezas nuevas hoy (eso es creativo y va en las sesiones siguientes); solo se **ajusta la ruta existente**.

## 13. Ejercicio de exploración

**"El juez de saltos":** el facilitador crea 3 huecos (muy cerca, razonable, imposible) con piezas de prueba; el niño los ve en Play y dictamina: "muy fácil / justo / imposible", explicando por qué. Objetivo: desarrollar el **criterio de dificultad** que usará en la S19 (lista de verificación) y en el diseño de juegos.

## 14. Prueba del resultado

1. **Recorrido completo:** ▶ Play → recorrer de principio a fin → ■ Stop.
2. Contar: ¿cuántos tramos pasaron de 😕 a 😊? (mínimo 1).
3. **Revisión de firmeza:** ninguna pieza cayó ni quedó flotando sin anclar durante el recorrido.
4. La ruta debe poder terminarse (con ayuda si hace falta).

**Criterio de éxito:** al menos 1 mejora registrada en Antes y después, y el recorrido completo sin roturas nuevas.

## 15. Errores frecuentes y soluciones

| Problema | Solución |
|---|---|
| Al mover la plataforma, se desancló o cayó | Ctrl+Z; mover **sin tocar** la casilla Anchored; verificar ✓ tras mover. |
| Ajustó un tramo y se rompió otro | Recorrer toda la ruta tras cada ajuste (prueba final de §14). |
| Mueve demasiado y el salto queda "demasiado fácil" | Regla: movimientos **pequeños**; volver a la posición anterior con Ctrl+Z y reintentar. |
| No recuerda cuál era el tramo malo | Volver a la hoja Notas del probador (S07) o al dibujo del fallo (S19 opcional). |
| Quiere arreglar TODO y se agota | Priorizar **un solo tramo** hoy; el resto puede quedar para la S19. |
| El personaje se atora entre piezas | Mover piezas que se solapan; verificar CanCollide ✓. |
| Se frustra si "no queda perfecto" | "Justo" no es "perfecto": si el salto se logra con 2–3 intentos, está bien. |

## 16. Evidencia de aprendizaje

- Hoja **Antes y después** con al menos un ajuste registrado (qué estaba mal → qué movió → cómo quedó).
- Circuito ajustado: recorrido completo sin roturas.
- Insignia 🏃 **Probador** otorgada al cerrar.

## 17. Criterios de evaluación

| Criterio | Logrado | En proceso | Requiere apoyo |
|---|---|---|---|
| Identifica un tramo problemático en sus notas | | | |
| Ajusta la posición/tamaño de una plataforma | | | |
| Repite la prueba tras el ajuste | | | |
| Registra antes y después (oral o escrito) | | | |
| Recorre toda la ruta sin romper otros tramos | | | |

## 18. Preguntas de reflexión

1. "¿Qué cambiaste y cómo se sintió después el salto?"
2. "¿Por qué conviene mover un poquito y no mucho?"
3. "Si alguien más jugara tu ruta, ¿diría que es fácil, justa o difícil?"

## 19. Actividad opcional de ampliación

- **Modo diseñador vs. jugador:** alternar 2 veces Stop/Play para "arreglar como diseñador, probar como jugador" (el ciclo hecho hábito).
- **Dificultad progresiva:** hacer el primer salto fácil y el último difícil (diseño intencional para la S18).
- Actualizar el plano de papel con los huecos corregidos.

## 20. Orientaciones para padres o acompañantes

- Esta sesión enseña la habilidad **más importante** del curso: probar y mejorar (P9). Dedique tiempo a la hoja Antes y después, aunque el niño solo la dicte.
- Resista la tentación de decir "muévelo más": deje que el niño elija el movimiento y pruebe.
- Si el niño no llega a la mejora completa, es aceptable: quede registrado "en proceso" y se retoma en la S19.
- Cierre del Módulo 3: entregar la insignia 🏃.

- **Seguridad:** el proyecto **no se publica** y el curso **no usa Robux ni compras**; el adulto revisa las evidencias antes de compartirlas (ver \`RECURSOS/REQUISITOS_TECNICOS_Y_SEGURIDAD.md\`).

---

**Registro de cambios**
- 25/11/2026 (Fase 3): reescritura completa con las 20 secciones. Se conservaron de la versión anterior: título, módulo, duración, misión, propósito ("ajustar distancias y dificultad de saltos"), materiales, distribución de tiempos, evidencia ("circuito ajustado") y criterio de observación general.
`,oy=`# Sesión 09. El computador necesita instrucciones

**Módulo:** Módulo 4 — Aprendo a dar instrucciones
**Duración:** 90 minutos (con pausas y acompañamiento)
**Nivel:** principiante

## 1. Identificación

| Dato | Información |
|---|---|
| Sesión | 09 de 20 |
| Título | El computador necesita instrucciones |
| Módulo | Módulo 4 — Aprendo a dar instrucciones |
| Duración | 90 minutos (bloque acompañado, con pausa activa) |
| Tipo de sesión | Creatividad en papel + juego de roles (sin código todavía) |
| Prerrequisitos | S06–S08: ruta probada y ajustada (conocida por el niño) |
| Conceptos nuevos | **Secuencia**: las instrucciones se ejecutan **en orden** |
| Puente al código | La lista de hoy = el primer script de la sesión 10 |
| Insignia en juego | 💻 **Programador novato** (Módulo 4, al terminar S10) |

## 2. Nombre de la misión

**"El computador necesita instrucciones."**

## 3. Historia o contexto motivador

Chip confiesa un secreto: "Yo hago todo lo que me dicen… **pero exactamente en el orden que me dicen**. Soy un robot: si me dices 'salta' antes de 'camina', salto en el sitio". Juegan a que el facilitador (o el adulto) es **Chip obediente** y el niño es el **programador** que le da las instrucciones para cruzar su propio Obby. Si Chip se equivoca, la culpa es de quien dio la instrucción.

## 4. Objetivo de aprendizaje

Comprender que las instrucciones se ejecutan en secuencia, dando y corrigiendo instrucciones paso a paso para recorrer su propio juego.

## 5. Competencias o habilidades que se desarrollan

- **Pensamiento computacional: descomposición** (partir el recorrido en pasos).
- **Secuenciación:** ordenar pasos lógicamente.
- Comunicación precisa: instrucciones claras y sin ambigüedades.
- Detección de errores: encontrar el paso mal ordenado.

## 6. Conocimientos previos necesarios

- S06–S08: conocer **su propia ruta** de memoria (inicio, saltos, meta).
- S07: controles W A S D + barra (los nombres de los pasos).
- Ninguna experiencia previa con scripts ni con lectura obligatoria.

## 7. Materiales y herramientas

- Hoja con **tarjetas numeradas** o casillas para escribir/dibujar pasos (plantilla: "Paso 1 → Paso 2 → …"; puede llenarse con dibujos o flechas si el niño no escribe).
- Lápiz y colores.
- Ficha de comandos de Chip (con imágenes): **adelante (W) · saltar (barra) · girar (mouse) · parar**.
- La ruta del Obby visible (plano S01 o el escenario en Studio, apagado).
- Adulto acompañante: hoy interpreta a **Chip** en el juego de roles.
- Roblox Studio **no se usa para código** en esta sesión.

## 8. Conceptos nuevos

| Concepto | Explicación para niños | Analogía |
|---|---|---|
| Instrucción | "Una orden chiquita que Chip puede hacer" | "Un paso de una receta" |
| **Secuencia** | "Las órdenes se ejecutan de arriba hacia abajo, en orden" | "Las recetas no se cocinan al revés" |
| Error de orden | "Si el orden está mal, Chip hace lo equivocado" | "Poner los zapatos antes de los calcetines" |
| Instrucción faltante | "Si falta un paso, Chip se queda esperando" | "Faltar el 'salta' y caer al hueco" |

> **Puente al código (para el facilitador, no se dice aún como técnico):** esta lista es exactamente lo que hará un \`script\` en la sesión 10. Se nombrará como "la lista de instrucciones que después le daremos al computador".

## 9. Desarrollo paso a paso

| Tiempo | Bloque | Acción del facilitador |
|---:|---|---|
| 10 min | Bienvenida | Presentar el juego de roles: "Chip obediente"; mostrar la ficha de comandos. |
| 15 min | Demostración | El facilitador programa un trayecto corto y "Chip" (un peluche o el propio facilitador) lo ejecuta literalmente (§10). |
| 20 min | Práctica guiada | El niño da instrucciones para un tramo de su ruta; el facilitador- Chip las obedece (§11). |
| 5 min | Pausa activa | "Robots": caminar rígido 10 pasos, girar, saltar y "apagarse" (agacharse); luego moverse libre. |
| 20 min | Reto individual | Escribir/dibujar la secuencia completa de su Obby (§12). |
| 10 min | Prueba | Ejecutar la secuencia con Chip obediente; si falla, corregir (§14). |
| 10 min | Cierre | Guardar la secuencia (es la materia prima de la S10); preguntas de reflexión. |

## 10. Demostración guiada

Juego de roles con reglas claras:

1. **Regla de Chip:** "Yo hago SOLO lo que me digan, en el orden exacto. Si me dicen 'salto' antes de 'camina', salto en el sitio".
2. **Reto del facilitador:** programar el trayecto "de la puerta a la mesa" con 4 pasos en tarjetas:
   - Paso 1: adelante 3 veces → Paso 2: girar → Paso 3: adelante 2 veces → Paso 4: parar.
3. **Ejecución literal:** el facilitador-Chip ejecuta mientras el grupo observa. Introducir **un error a propósito** (p. ej. poner "girar" antes de "adelante") y dejar que el niño lo detecte: "¡Chip se fue al otro lado!".
4. **Corrección:** reordenar las tarjetas y re-ejecutar. "¡Se arregló! El orden importa".
5. Nombrar la idea: **secuencia** = la lista en orden.

## 11. Actividad práctica

Con el facilitador interpretando a Chip:

1. El niño elige un **tramo corto** de su ruta (p. ej. del inicio a la 2ª plataforma).
2. Da las instrucciones **una por vez** usando la ficha de comandos (adelante, saltar, girar, parar).
3. El facilitador-Chip las ejecuta **literalmente**; si el niño se salta un paso, Chip se queda "atascado" o va al lugar equivocado.
4. Repetir hasta que el tramo funcione. Contar los pasos usados.

## 12. Reto individual

**Reto: "La receta de mi Obby"** — escribir (o dibujar, con flechas) la **secuencia completa** de su recorrido:

1. Plantilla con casillas: **Paso 1 → Paso 2 → Paso 3 → …** hasta la meta.
2. Usar los comandos de la ficha (adelante / saltar / girar / parar) + dibujos si hace falta.
3. Debe incluir **al menos 6 pasos** y terminar en la meta.
4. Revisar: "¿cada paso se entiende solo? ¿falta alguno?"

**Variantes:**
- *Más fácil:* el facilitador dicta el primer paso y el niño lo copia/dibuja; secuencia de 6 pasos.
- *Desafío:* secuencia con dos caminos posibles ("si caigo, vuelvo al paso 3" — solo como idea; se formaliza en la S16).

**No se exige:** lectura ni escritura fluida; los dibujos y flechas son válidos como evidencia.

## 13. Ejercicio de exploración

**"El paso fantasma":** el facilitador lee la secuencia del niño saltándose **un paso esencial**; el niño debe encontrar cuál falta. 2 rondas. Después, el niño lee (o señala) su propia secuencia omitiendo un paso y el facilitador adivina. Refuerza que **todas las instrucciones son necesarias**.

## 14. Prueba del resultado

1. **Ejecución completa:** el facilitador-Chip recorre el Obby siguiendo **solo** las tarjetas del niño, de principio a fin.
2. **Criterio de éxito:** llega a la meta sin intervenciones extra (si algo falla, corregir la secuencia y re-ejecutar; eso también cuenta como éxito del ciclo probar-corregir).
3. Pregunta de verificación: "¿En qué orden ejecuta Chip las instrucciones?" (esperado: "de arriba hacia abajo / en orden").

## 15. Errores frecuentes y soluciones

| Problema | Solución |
|---|---|
| La secuencia no llega a la meta | Ejecutar con Chip y marcar **dónde** falló; insertar o reordenar el paso faltante. |
| Instrucciones muy vagas ("ve al lugar") | Dividir en comandos chiquitos de la ficha: "adelante 3, girar, saltar…". |
| El niño da todo de golpe y Chip "se confunde" | Regla: **una instrucción por vez**; esperar a que se ejecute. |
| Se equivoca el orden y se frustra | Es el aprendizaje: "¡Chip nos mostró el error! Los robots no adivinan". |
| Pasos de más (redundantes) | Permitirlos; preguntar "¿se puede quitar alguno sin que falle?" (introducir simplicidad). |
| No sabe cómo contar los pasos | Numerar juntos las casillas antes de empezar. |

## 16. Evidencia de aprendizaje

- Secuencia de instrucciones ordenada (6+ pasos) para su propio recorrido.
- Ejecución exitosa con Chip obediente (demostración en vivo).
- El niño detecta y corrige al menos un error de orden o un paso faltante.

## 17. Criterios de evaluación

| Criterio | Logrado | En proceso | Requiere apoyo |
|---|---|---|---|
| Descompone su recorrido en pasos | | | |
| Ordena los pasos de forma lógica (inicio → meta) | | | |
| Detecta un error de orden o un paso faltante | | | |
| Explica que las instrucciones se ejecutan en orden | | | |

## 18. Preguntas de reflexión

1. "¿Qué pasa si el orden de los pasos está mal?"
2. "¿Fue más fácil dar las instrucciones o ejecutarlas? ¿Por qué?"
3. "¿Qué le dirías al computador para que recorra tu juego mañana?"

## 19. Actividad opcional de ampliación

- **Programar a la familia:** la secuencia se ejecuta en casa con el adulto como "robot" (sin pantalla).
- **Secuencia con obstáculo:** añadir un paso "esperar" o "mirar" antes de saltar.
- Dibujar la secuencia con iconos para pegarla junto al computador (la usará en la S10).

## 20. Orientaciones para padres o acompañantes

- Hoy usted puede ser **Chip** en el juego de roles: obedezca **literalmente** y disfrute del error; es el motor del aprendizaje.
- Si el niño no escribe, llene usted las casillas **dictadas por él**; los dibujos son evidencia válida.
- No anticipe el concepto de "script" o "código" con tecnicismos: la sesión 10 hará el puente.
- Guarde la secuencia: es directamente el contenido de la próxima sesión.

- **Seguridad:** el proyecto **no se publica** y el curso **no usa Robux ni compras**; el adulto revisa las evidencias antes de compartirlas (ver \`RECURSOS/REQUISITOS_TECNICOS_Y_SEGURIDAD.md\`).

---

**Registro de cambios**
- 25/11/2026 (Fase 3): reescritura completa con las 20 secciones. Se conservaron de la versión anterior: título, módulo, duración, misión, propósito ("comprender secuencias de instrucciones"), materiales, distribución de tiempos, evidencia ("secuencia de instrucciones ordenada") y criterio de observación general. El reto de tarjetas se ancló al Obby propio para cumplir el principio de enseñanza centrada en el videojuego.
`,iy=`# Sesión 10. Mi primer script

**Módulo:** Módulo 4 — Aprendo a dar instrucciones
**Duración:** 90 minutos (con pausas y acompañamiento)
**Nivel:** principiante

## 1. Identificación

| Dato | Información |
|---|---|
| Sesión | 10 de 20 |
| Título | Mi primer script |
| Módulo | Módulo 4 — Aprendo a dar instrucciones |
| Duración | 90 minutos (bloque acompañado, con pausa activa) |
| Tipo de sesión | **Código** (bloques cortos: demo → copiar/explicar → probar) |
| Prerrequisitos | S09 secuencia de instrucciones en papel · S02 Explorer/Play · S07 Play/Stop |
| Conceptos nuevos | **Script** · ventana **Output** · función **print()** · cadena de texto |
| Insignia en juego | 💻 **Programador novato** (Módulo 4, entrega al cerrar) |
| Referencia oficial | *Crear un script* (coding-1) — verificado 25/11/2026 |

## 2. Nombre de la misión

**"Mi primer script."**

## 3. Historia o contexto motivador

Chip abre su mano y muestra una **lista de instrucciones** como la de la sesión 09: "Recuerda cuando me programaste en papel? El computador guarda sus listas en objetos llamados **scripts**. Hoy crearás el tuyo y verás tu primer mensaje en la pantalla del programador. Es el día en que dejas de jugar solo… y empiezas a **decirle al juego qué hacer**".

## 4. Objetivo de aprendizaje

Reconocer un script, crearlo en el lugar correcto y ejecutarlo para ver un mensaje propio en la ventana Output.

## 5. Competencias o habilidades que se desarrollan

- Comprensión de que un script contiene instrucciones para el computador (RA 5).
- Seguir una secuencia técnica exacta (Explorer → + → Script).
- Lectura guiada de una línea de código con analogías.
- Verificación: ejecutar → observar → detener.

## 6. Conocimientos previos necesarios

- S09: las instrucciones van en orden; "la lista de instrucciones".
- S02: paneles Explorer y Properties; botones ▶/■.
- S07: clic en la ventana del juego; W A S D (no se usan hoy, pero se conoce Play).
- No se requiere saber leer código: se explica línea por línea.

## 7. Materiales y herramientas

- Computador con Roblox Studio, conexión e internet, mouse y teclado.
- Proyecto de práctica del curso.
- Ventana **Output (Salida)** habilitada: pestaña **View** → **Output** (activarla antes de empezar).
- Ficha impresa "Anatomía de una línea": \`print("Mi mensaje")\` con colores: \`print\` = imprimir · \`("…")\` = el mensaje.
- La secuencia de papel de la S09 (recordatorio: "el script es esta lista").
- Adulto acompañante presente.

## 8. Conceptos nuevos

| Concepto | Nombre real | Explicación para niños |
|---|---|---|
| Script | objeto **Script** | "La cajita que guarda la lista de instrucciones" |
| Editor de scripts | pestaña **Script** | "Donde se escribe y se lee la lista" |
| Output (Salida) | ventana **Output** | "La pantalla donde el juego te contesta" |
| Imprimir | función **print()** | "Decir algo en la pantalla de salida" |
| Cadena | texto entre **comillas** | "El mensaje, envuelto en comillas" |
| Ejecutar | botón **▶ Play** | "Leer la lista en orden" |

## 9. Desarrollo paso a paso

| Tiempo | Bloque | Acción del facilitador |
|---:|---|---|
| 10 min | Bienvenida | Recordar la secuencia en papel; presentar el script como "esa lista, pero dentro del juego". |
| 15 min | Demostración | Crear el script, ver el mensaje por defecto y escribir uno propio (§10). |
| 20 min | Práctica guiada | El participante crea y renombra su script con acompañamiento (§11). |
| 5 min | Pausa activa | "Teclear en el aire": dedos abiertos/cerrados 10 veces, hombros, mirar lejos 10 s. |
| 20 min | Reto individual | Escribir un print con el nombre de SU juego y verlo en Output (§12). |
| 10 min | Prueba | Verificación del mensaje + Stop (§14). |
| 10 min | Cierre | Explicar con sus palabras qué hace print; entregar la insignia 💻. |

**Regla de ritmo:** el código de esta sesión tiene **1 sola línea**. No se escribe nada más.

## 10. Demostración guiada

Acción por acción, esperando a que el niño la observe:

1. **Abrir Explorer** (pestaña View → Explorer si falta). Buscar **ServerScriptService** (una carpeta).
2. **Crear el script:** pasar el mouse sobre **ServerScriptService** → aparece el botón **+** → clic → elegir **Script**.
   - Se abre la pestaña del script con una línea que ya viene: \`print("¡Hola mundo!")\`.
   - "El script ya trae una instrucción de regalo".
3. **Renombrar:** clic derecho sobre **Script** (en Explorer) → **Renombrar** → escribir \`PrimerScript\` → Enter. "Los scripts se nombran para encontrarlos".
4. **Activar Output:** pestaña **View** → **Output** (si no estaba). Dejarla visible abajo.
5. **▶ Play.** Observar: aparece el mensaje en Output. **■ Stop.** "¡El computador escuchó la instrucción!".
6. **Cambiar el mensaje:** volver a la pestaña del script → seleccionar el texto entre comillas → borrar → escribir el nombre del juego del niño, p. ej. \`print("Aventura en la selva")\` → Play → ver el mensaje nuevo → Stop.
7. **Leer la línea en voz alta** usando la ficha: "print = imprimir; entre comillas = el mensaje".

> Ruta oficial confirmada: *Explorar → pasar el cursor sobre ServerScriptService → botón + → Script* (documentación Roblox, *Crear un script*).

## 11. Actividad práctica

Con acompañamiento:

1. Pestaña **View → Output** (verificar abierta).
2. **ServerScriptService → + → Script.**
3. **Clic derecho → Renombrar →** \`PrimerScript\`.
4. Leer juntos la línea que trae por defecto.
5. **▶ Play** → mirar Output → **■ Stop**.

## 12. Reto individual

**Reto: "El mensaje de mi juego"** — solo **1 línea** de código:

1. Seleccionar el texto entre comillas de la línea existente.
2. Escribir: \`print("AQUÍ EL NOMBRE DE TU JUEGO")\` — el nombre inventado en la S01.
   - ⚠️ **Seguridad:** el mensaje es el **nombre del juego**, nunca el nombre propio del niño, la escuela ni datos personales.
3. **▶ Play** → comprobar que el mensaje aparece en Output → **■ Stop**.
4. Probar con una variante: cambiar el mensaje por un emoji o palabra distinta y repetir (solo 1 cambio).

**Variantes:**
- *Más fácil:* el facilitador escribe el mensaje y el niño pulsa Play/Stop.
- *Desafío:* añadir una **segunda línea** \`print("...")\` y ver dos mensajes en orden (refuerza la secuencia de la S09).

## 13. Ejercicio de exploración

**"Adivina el mensaje":** el facilitador escribe un print sin enseñarlo; el niño ejecuta y adivina qué dice (leer Output). Invertir: el niño escribe, el facilitador adivina. Objetivo: afianzar que **el script dice exactamente lo que está escrito, en orden**.

## 14. Prueba del resultado

1. ▶ **Play** con el script propio → el mensaje del juego aparece en **Output**.
2. **■ Stop.**
3. Preguntas de verificación:
   - "¿Dónde se guarda la lista de instrucciones?" (en el **script**)
   - "¿Dónde ves el mensaje?" (en **Output**)
   - "¿Qué hace print?" (imprime/muestra el mensaje)
4. Confirmar: script renombrado (\`PrimerScript\`) en ServerScriptService.

**Criterio de éxito:** el mensaje propio aparece en Output y el niño explica print con sus palabras (o señalando la ficha).

## 15. Errores frecuentes y soluciones

| Problema | Solución |
|---|---|
| No aparece Output | Pestaña **View** → **Output**; también puede arrastrarse desde el menú Ventana. |
| El mensaje no aparece al jugar | Verificar que **▶ Play** se pulsó; mirar la parte baja de Output; reintentar una vez. |
| Aparece un texto **rojo** en Output | Hay un error de escritura: revisar **comillas** (\`"\`) y paréntesis. Ctrl+Z si se rompió algo. |
| Se borró la línea \`print(...)\` completa | Ctrl+Z; o escribir de nuevo \`print("mensaje")\` con la ficha de apoyo. |
| Falta una comilla | El editor marca el error: agregar la comilla faltante al final del mensaje. |
| El script está en Workspace en vez de ServerScriptService | Recortar (Ctrl+X) y pegar (Ctrl+V) en ServerScriptService, o crear uno nuevo en el lugar correcto y borrar el otro. |
| Varios scripts imprimiendo mensajes | Dejar solo el \`PrimerScript\`; borrar extras (Supr). |
| No renombra el script | Clic derecho sobre el nombre en Explorer → Renombrar (no sobre la pestaña). |

## 16. Evidencia de aprendizaje

- Script \`PrimerScript\` creado en ServerScriptService.
- Mensaje propio visible en la ventana Output durante la prueba.
- Explicación oral: "un script guarda instrucciones; print las muestra en Output".

## 17. Criterios de evaluación

| Criterio | Logrado | En proceso | Requiere apoyo |
|---|---|---|---|
| Crea un Script con el botón + de ServerScriptService | | | |
| Renombra el script | | | |
| Escribe un print con el nombre de su juego | | | |
| Ve el mensaje en Output al ejecutar | | | |
| Explica qué hace print (con ayuda o señalamiento) | | | |

## 18. Preguntas de reflexión

1. "¿Qué le diste a hacer al computador hoy?"
2. "¿Dónde vive la lista de instrucciones y dónde aparece la respuesta?"
3. "¿Qué te gustaría que dijera tu juego cuando alguien lo abra?"

## 19. Actividad opcional de ampliación

- **Dos prints en orden:** \`print("Uno")\` y \`print("Dos")\` para ver que se ejecutan de arriba hacia abajo (la secuencia de la S09, ahora en código).
- **Print de bienvenida:** cambiar el mensaje a "Bienvenidos a..." con el tema del juego.
- Explorar **qué pasa si se escribe mal print** (error rojo) y corregirlo con Ctrl+Z.

## 20. Orientaciones para padres o acompañantes

- Esta es la primera sesión de código: acompáñese de la ficha "Anatomía de una línea" y lea la línea junto al niño, palabra por palabra.
- Permita copiar/pegar solo después de explicar qué hace la línea (regla de \`AGENT.md\`).
- **Seguridad:** no escribir nombres propios, apellidos ni datos personales dentro del print.
- Si aparece un error rojo en Output: no lo esconda; es material de aprendizaje. Buscar juntos la comilla faltante.
- Cierre del Módulo 4 (con la S09): entregar la insignia 💻 *Programador novato*.

- **Seguridad:** el proyecto **no se publica** y el curso **no usa Robux ni compras**; el adulto revisa las evidencias antes de compartirlas (ver \`RECURSOS/REQUISITOS_TECNICOS_Y_SEGURIDAD.md\`).

---

**Registro de cambios**
- 25/11/2026 (Fase 3): reescritura completa con las 20 secciones. Se conservaron de la versión anterior: título, módulo, duración, misión, propósito ("reconocer un script y ejecutarlo con guía"), materiales, distribución de tiempos, evidencia ("primer script guardado y explicado") y criterio de observación general. Ruta de creación de script y uso de Output verificados contra la documentación oficial (25/11/2026).
`,ry=`# Sesión 11. Cambian los colores mágicamente

**Módulo:** Módulo 4 — Aprendo a dar instrucciones
**Duración:** 90 minutos (con pausas y acompañamiento)
**Nivel:** principiante

## 1. Identificación

| Dato | Información |
|---|---|
| Sesión | 11 de 20 |
| Título | Cambian los colores mágicamente |
| Módulo | Módulo 4 — Aprendo a dar instrucciones |
| Duración | 90 minutos (bloque acompañado, con pausa activa) |
| Tipo de sesión | **Código** (demo → copiar/explicar línea por línea → probar) |
| Prerrequisitos | S05 Color en Properties · S10 script + Output + Play/Stop |
| Conceptos nuevos | **Evento** \`Touched\` · conectar un evento con \`:Connect()\` · cambiar una propiedad con código |
| Requisito del proyecto | **P8** (primera interacción o regla sencilla) |
| Insignia en juego | 💻 **Programador novato** (segunda evidencia del Módulo 4) |
| Referencia oficial | *Funciones y eventos* (coding-2) · *Propiedades de objetos* (coding-1) — verificado 25/11/2026 |

## 2. Nombre de la misión

**"Cambian los colores mágicamente."**

## 3. Historia o contexto motivador

Chip toca una roca y esta cambia de color: "Los objetos de un juego **reaccionan** cuando algo les pasa: cuando los tocan, cuando caes encima, cuando llega el jugador. Hoy programarás esa magia: tu objeto cambiará **solo**, cuando alguien lo toque. Será el primer corazón de tu Obby".

## 4. Objetivo de aprendizaje

Relacionar un evento (algo que pasa) con una acción (lo que hace el juego): programar que una pieza cambie de color al ser tocada.

## 5. Competencias o habilidades que se desarrollan

- Pensamiento computacional: **evento → acción** (causa y efecto).
- Lectura de un fragmento corto con apoyo (4 líneas).
- Reutilización de saberes: Color (S05), script (S10), Explorer.
- Prueba y verificación del comportamiento esperado.

## 6. Conocimientos previos necesarios

- S05: seleccionar pieza y cambiar **Color** en Properties (hoy lo hará **el código**).
- S10: crear Script en ServerScriptService, renombrar, Output, ▶/■.
- S07: el personaje camina y toca piezas (que es lo que disparará el evento).
- Secuencia en papel (S09): "esto pasa → esto otro".

## 7. Materiales y herramientas

- Computador con Roblox Studio, conexión e internet, mouse y teclado.
- Proyecto de práctica; una **Part nueva** ("Botón mágico") que se insertará al inicio.
- Script nuevo dentro de esa Part (creado con el botón +, igual que en S10).
- **Plantilla de código** impresa o en pantalla (4 líneas, con colores y palabras clave):
  - \`local pieza = script.Parent\`
  - \`pieza.Touched:Connect(function()\`
  - \`    pieza.Color = Color3.fromRGB(255, 0, 0)\`
  - \`end)\`
- Ficha de analogías: **evento = "cuando pase esto"**, **acción = "entonces haz esto"**.
- Ventana Output activa.
- Adulto acompañante presente.

## 8. Conceptos nuevos

| Concepto | Nombre real | Explicación para niños |
|---|---|---|
| Evento | **Touched** | "El momento exacto en que algo toca la pieza" |
| Conectar | **:Connect(function() … end)** | "Amarrar el momento a la reacción" |
| script.Parent | — | "La pieza donde vive este script" (su casita) |
| Cambiar con código | \`pieza.Color = Color3.fromRGB(255, 0, 0)\` | "El código pintando: rojo puro" |
| Evento → acción | — | "**Cuando** la toquen, **entonces** se pone roja" |

**Nota para el facilitador:** \`function() … end\` se presenta como "el bloque que se ejecuta cuando el evento pasa", sin profundizar en funciones (la S14 y S16 lo reutilizarán; la teoría de funciones queda fuera del alcance de 6–8 años).

## 9. Desarrollo paso a paso

| Tiempo | Bloque | Acción del facilitador |
|---:|---|---|
| 10 min | Bienvenida | Recordar S10 (print) y S05 (Color); presentar la magia: "hoy el CÓDIGO pinta". |
| 15 min | Demostración | Crear pieza + script + código + probar el toque (§10). |
| 20 min | Práctica guiada | El participante arma la pieza y pega la plantilla (§11). |
| 5 min | Pausa activa | "Estatuas que reaccionan": congelarse y moverse solo cuando el facilitador diga "¡toque!" (analogía del evento). |
| 20 min | Reto individual | Su botón mágico funcionando en Play (§12). |
| 10 min | Prueba | Tocar con el personaje y verificar el cambio (§14). |
| 10 min | Cierre | Explicar evento→acción con la ficha; recordatorio P8 del proyecto. |

## 10. Demostración guiada

1. **Crear la pieza:** botón **Part** (Home) → moverla al suelo con Move → **Anchored ✓** → Color a gusto (S05). "Esta será nuestro botón mágico".
2. **Script dentro de la pieza:** en Explorer, pasar el mouse sobre **la Part** → **+** → **Script**. (¡Ojo! Esta vez el script va **dentro de la pieza**, no en ServerScriptService: así sabe cuál es "su casita").
3. **Renombrar** la Part a \`BotonMagico\` y el Script a \`ScriptBoton\` (clic derecho → Renombrar).
4. **Reemplazar el código:** borrar la línea por defecto y escribir/pegar la plantilla de 4 líneas (§7), **respeta los espacios y las comillas**.
5. **Leer línea por línea con la ficha:**
   - \`local pieza = script.Parent\` → "una etiqueta: 'pieza' guarda la casita de este script".
   - \`pieza.Touched:Connect(function()\` → "**Cuando** alguien toque la pieza…"
   - \`    pieza.Color = Color3.fromRGB(255, 0, 0)\` → "…**entonces** se pinta de rojo (255,0,0 = rojo puro)".
   - \`end)\` → "cierra el bloque de la reacción".
6. **▶ Play** → caminar el personaje hasta tocar la pieza → **¡se pone roja!** → ■ Stop.
7. Volver a ponerla de otro color en Properties y probar otra vez (el código la vuelve a poner roja al tocar).

> Verificado: eventos conectados con \`:Connect\` y patrón "cuando pase X, haz Y" en *Funciones y eventos*; cambiar propiedades con código en *Propiedades de objetos* (Roblox Creator Docs, 25/11/2026).

## 11. Actividad práctica

Con acompañamiento:

1. Insertar **Part** → moverla, anclarla (Anchored ✓) y pintarla (S05).
2. **+ sobre la Part → Script**; renombrar pieza y script.
3. Pegar/escribir la plantilla de 4 líneas con la ficha al lado.
4. **▶ Play** → tocar con el personaje → observar el cambio → **■ Stop**.

## 12. Reto individual

**Reto: "Mi botón mágico"** — que su pieza reaccione al toque:

1. Una pieza colocada en su escenario (puede ser un "botón", una "puerta" o una "roca").
2. El script con la plantilla funcionando.
3. **Personalización:** cambiar el color del \`fromRGB(255, 0, 0)\` a otro color que elija (p. ej. \`0, 200, 255\` = azul) y probarlo.
4. Ubicar la pieza en un lugar **visible** de su ruta (es requisito P8 del proyecto final).

**Variantes:**
- *Más fácil:* pegar la plantilla tal cual con el facilitador escribiendo los números del color.
- *Desafío:* dos botones con scripts distintos (uno rojo, otro azul).

**Límite:** 1 pieza + 1 script. La recogida y las reglas vienen en las sesiones 14 y 16.

## 13. Ejercicio de exploración

**"¿Evento o no evento?":** el facilitador describe situaciones ("el jugador lo toca", "está de noche", "el jugador saltó encima", "yo parpadeo") y el niño decide si sería un evento del juego. Solo se afina la idea de **"el momento que dispara algo"**; no se enseñan otros eventos todavía.

## 14. Prueba del resultado

1. ▶ **Play** → tocar la pieza con el personaje → **cambia de color**.
2. Cambiar el color en Properties, probar otra vez → el código **lo vuelve a poner** (demuestra que manda el código).
3. **■ Stop.**
4. Preguntas de verificación:
   - "¿QUÉ hace cambiar el color?" (que **lo toquen** → evento)
   - "¿Dónde vive el programa de la magia?" (el **script dentro de la pieza**)
5. Confirmar: pieza anclada, script renombrado, mensaje sin errores rojos en Output.

**Criterio de éxito:** la pieza cambia de color al tocarla en Play y el niño explica "cuando la toco, se pinta".

## 15. Errores frecuentes y soluciones

| Problema | Solución |
|---|---|
| Nada pasa al tocar | Verificar que el script está **dentro de la pieza** (Explorer: la pieza → flechita del script) y que el código está completo hasta \`end)\`. |
| Error **rojo** en Output | Revisar mayúsculas/minúsculas, comillas y paréntesis; comparar con la plantilla carácter por carácter (el facilitador puede hacerlo). |
| "Unknown global" o nombres raros | El nombre \`pieza\` debe ser igual en las 3 líneas donde aparece. |
| La pieza no se ve o se cae al jugar | **Anchored ✓** (S04) y Move para colocarla bien. |
| Se pegó el código con sangrías raras | No importa para que funcione hoy; si hay error, rehacer con la plantilla. |
| Cambió el color pero "no se nota" | Elegir un color más fuerte (rojo puro) o probar con luz; ver el cambio en Play. |
| Tocó varias veces y "no pasa nada más" | Es normal: ya está roja. Cambiar el color en Properties y tocar de nuevo. |
| Varios scripts en la pieza | Dejar solo uno (Supr en los extras). |

## 16. Evidencia de aprendizaje

- Objeto que cambia de color **al tocarlo** (demostración en vivo durante Play).
- Script dentro de la pieza, renombrado, sin errores en Output.
- Explicación oral del patrón evento → acción con la ficha.

## 17. Criterios de evaluación

| Criterio | Logrado | En proceso | Requiere apoyo |
|---|---|---|---|
| Crea la pieza y la ancla | | | |
| Inserta el script dentro de la pieza | | | |
| Completa la plantilla de 4 líneas | | | |
| Ve el cambio de color al tocar en Play | | | |
| Explica "cuando lo toco, se pinta" | | | |

## 18. Preguntas de reflexión

1. "¿Qué es lo que hace que tu pieza cambie?"
2. "¿Quién 'manda' más, tú al pintarla o el código?"
3. "¿En qué parte de tu Obby querías un objeto que reaccione así?"

## 19. Actividad opcional de ampliación

- **Cambiar a otro color por código:** probar \`0, 200, 0\` (verde) o \`255, 200, 0\` (amarillo).
- **Segundo evento simple:** duplicar pieza + script (Ctrl+D en Explorer) y colocar el clon en otro punto.
- Dibujar en el plano la flecha "TOCA → CAMBIA" para el mapa de interacciones del proyecto.

## 20. Orientaciones para padres o acompañantes

- Apoye la escritura del código si el niño aún no escribe con fluidez: **leer juntos cada línea** es suficiente; la comprensión es lo que se evalúa.
- Mantenga la plantilla visible durante toda la sesión.
- Si hay error rojo en Output, use la técnica "comparar con la plantilla línea por línea": es una habilidad de depuración real y apropiada para la edad con ayuda.
- Este es el **P8** (interacción) del proyecto final: guardar el proyecto sin publicarlo; el curso **no usa Robux ni compras** (ver \`RECURSOS/REQUISITOS_TECNICOS_Y_SEGURIDAD.md\`).

---

**Registro de cambios**
- 25/11/2026 (Fase 3): reescritura completa con las 20 secciones. Se conservaron de la versión anterior: título, módulo, duración, misión, propósito ("relacionar evento y acción"), materiales, distribución de tiempos, evidencia ("objeto que cambia en una demostración guiada") y criterio de observación general. El producto se precisó a "cambia al tocarlo (primer evento)" (cambio C-1 del mapa curricular). Fragmento de código y patrón de eventos contrastados con la documentación oficial (25/11/2026).
`,cy=`# Sesión 12. Mi objeto favorito

**Módulo:** Módulo 5 — Objetos mágicos e interacciones
**Duración:** 90 minutos (con pausas y acompañamiento)
**Nivel:** principiante

## 1. Identificación

| Dato | Información |
|---|---|
| Sesión | 12 de 20 |
| Título | Mi objeto favorito |
| Módulo | Módulo 5 — Objetos mágicos e interacciones |
| Duración | 90 minutos (bloque acompañado, con pausa activa) |
| Tipo de sesión | Construcción en Studio (énfasis en diseño con propósito) |
| Prerrequisitos | S05 Color/Material · S06 ubicar en la ruta · S11 pieza con script opcional |
| Conceptos nuevos | Formas de pieza (Block, Sphere, Cylinder, Wedge) · **diseño con propósito** |
| Requisito del proyecto | **P7** (objeto especial o coleccionable — inicio) |
| Insignia en juego | ⭐ **Cazador de estrellas** (Módulo 5, al terminar S13) |

## 2. Nombre de la misión

**"Mi objeto favorito."**

## 3. Historia o contexto motivador

Chip abre un catálogo: "En los juegos hay objetos **con propósito**: uno te da ideas, otro te avisa, otro esconde una sorpresa. Un objeto bonito que no sirve para nada es solo decoración; un objeto con **función** es magia". Hoy el niño diseñará el objeto especial de su Obby: el que los jugadores recordarán.

## 4. Objetivo de aprendizaje

Diseñar un objeto con propósito (decoración, señal o elemento especial) usando formas, tamaño, color y material, integrándolo a su escenario.

## 5. Competencias o habilidades que se desarrollan

- **Pensamiento de diseño:** función antes que forma ("¿para qué sirve?").
- Reutilización integrada de herramientas: formas, Scale, Rotate, Color, Material, Anchored.
- Toma de decisiones estéticas coherentes con el tema (S01).
- Vinculación con el proyecto integrador (P7).

## 6. Conocimientos previos necesarios

- S01 tema · S03 Part, Move, Scale, Rotate, Ctrl+D · S04 Anchored · S05 Color/Material · S06 ubicar cosas en la ruta.
- (Opcional) S11: saber que un objeto puede "reaccionar" — se usará en la S14.

## 7. Materiales y herramientas

- Computador con Roblox Studio, conexión e internet, mouse y teclado.
- Proyecto de práctica del curso.
- Plano de la S01 (recordatorio del tema).
- Ficha **"¿Para qué sirve?"** con 3 opciones: 🎨 decorar · 🚧 avisar · ✨ sorprender.
- Lista de formas del botón **Part** (flechita): **Block** (caja) · **Sphere** (esfera) · **Cylinder** (cilindro) · **Wedge** (cuña).
- Adulto acompañante presente.

## 8. Conceptos nuevos

| Concepto | Nombre real en Studio | Explicación para niños |
|---|---|---|
| Formas de pieza | **Block / Sphere / Cylinder / Wedge** (flechita del botón Part) | "La misma caja, con diferentes cuerpos" |
| Propósito del objeto | — | "**Para qué** sirve: avisar, decorar o sorprender" |
| Integración | Move/Scale + ubicar en la ruta | "El objeto encuentra su lugar en el juego" |

No hay código nuevo: esta sesión consolida construcción y añade intención de diseño.

## 9. Desarrollo paso a paso

| Tiempo | Bloque | Acción del facilitador |
|---:|---|---|
| 10 min | Bienvenida | Mostrar la ficha "¿Para qué sirve?"; recordar el tema del juego. |
| 15 min | Demostración | Crear un objeto con forma, función y ubicación (§10). |
| 20 min | Práctica guiada | El participante crea su objeto con acompañamiento (§11). |
| 5 min | Pausa activa | "Talladores": estirar como si se esculpiera; girar tronco; descanso visual 10 s. |
| 20 min | Reto individual | Diseñar su objeto favorito con propósito (§12). |
| 10 min | Prueba | Ver el objeto en contexto + Play breve (§14). |
| 10 min | Cierre | Presentar el objeto y su propósito; avanzar hacia la insignia ⭐. |

## 10. Demostración guiada

1. **Preguntar primero el propósito:** "¿Tu objeto va a decorar, avisar o sorprender?" (ficha). Ejemplo del facilitador: "un letrero que avisa 'peligro'".
2. **Elegir forma:** flechita del botón **Part** → **Wedge** (o la que corresponda). "La forma también comunica".
3. **Dar tamaño y giro:** **Scale** + **Rotate** hasta que se vea intencional.
4. **Pintar:** Color + Material (S05), coherente con el tema.
5. **Ubicar:** **Move** a un lugar de la ruta donde tenga sentido (antes del salto difícil, junto a la meta…).
6. **Anclar:** **Anchored ✓**. "Si no anclas, se cae al jugar" (S04).
7. **Darle función opcional (recordatorio):** "Si quisieras que reaccione, tendría un script como el de la sesión 11 — pero eso es la sesión 14".
8. **▶ Play** para verlo en contexto → **■ Stop**.

## 11. Actividad práctica

Con acompañamiento:

1. Elegir el **propósito** con la ficha (decorar / avisar / sorprender).
2. Insertar la pieza con la **forma elegida**.
3. Scale + Rotate para darle forma.
4. Color + Material del tema.
5. Move hasta la ubicación elegida + **Anchored ✓**.

## 12. Reto individual

**Reto: "El objeto con misión"** — crear **1 objeto** que sea:

1. **Con propósito:** el niño declara en voz alta para qué sirve (y el facilitador lo anota en la evidencia).
2. **Con forma:** al menos una forma distinta de la caja por defecto (Sphere, Cylinder o Wedge).
3. **Con ubicación:** en un lugar de su ruta donde tenga sentido para el jugador.
4. **Anclado** y pintado según su tema.

**Variantes:**
- *Más fácil:* letrero grande de advertencia con Wedge + color llamativo.
- *Desafío:* objeto compuesto (2 piezas unidas: p. ej. un poste + un cartel) y **reutilizar el script de la S11** para que reaccione al tocarlo (prepara P7/P8).

**Límite:** 1 objeto (hasta 2 piezas). La estrella coleccionable es la sesión siguiente.

## 13. Ejercicio de exploración

**"Objetos con y sin propósito":** el facilitador muestra (o dibuja) 3 objetos: un cubo gris al azar, un cartel rojo junto a un hueco, una estrella sobre la ruta. El niño ordena de "más útil" a "menos útil" y explica. Objetivo: consolidar que **el diseño comunica función**.

## 14. Prueba del resultado

1. **▶ Play:** caminar hasta el objeto y observarlo **en el juego** (no solo en la vista de edición).
2. **■ Stop.** Verificar: Anchored ✓, sin errores si tiene script.
3. Preguntas de verificación:
   - "¿Para qué sirve tu objeto?" (propósito declarado)
   - "¿Qué le dice al jugador?" (p. ej. "que hay peligro aquí")
4. El objeto debe verse **desde el inicio** o al acercarse (si no, reubicarlo).

**Criterio de éxito:** objeto presente, anclado, coherente con el tema y con propósito declarado.

## 15. Errores frecuentes y soluciones

| Problema | Solución |
|---|---|
| "No sé qué objeto hacer" | Volver al tema (S01) y a la ficha de propósitos: elegir 1 de las 3 opciones y el facilitador sugiere 2 formas. |
| El objeto es solo "bonito sin función" | Preguntar "¿qué debe hacer el jugador al verlo?"; si no hay respuesta, añadirle un aviso o moverlo a un lugar con sentido. |
| Se cayó al probar | **Anchored ✓**. |
| Queda dentro de otra pieza | Move para separarlo; Ctrl+Z si se desordenó. |
| La forma no se puede escalar como esperaba | Algunas formas se estiran distinto; probar con otro punto de Scale o girar primero (Rotate). |
| Quiere construir muchos objetos | Límite de la sesión: 1 objeto; los demás serán la estrella (S13) y la meta del juego. |
| El objeto tapa la vista de la cámara | Scale más pequeño o Move a un costado. |

## 16. Evidencia de aprendizaje

- Objeto integrado al escenario con forma, color/material y ubicación intencionales.
- Declaración del propósito (anotada por el facilitador): "sirve para…".
- (Si aplica: el objeto reacciona al tocarlo, reutilizando el script de la S11.)

## 17. Criterios de evaluación

| Criterio | Logrado | En proceso | Requiere apoyo |
|---|---|---|---|
| Declara el propósito de su objeto | | | |
| Usa al menos una forma distinta de la caja | | | |
| Lo ubica en un lugar con sentido en la ruta | | | |
| Lo ancla y lo pinta según su tema | | | |
| Lo verifica en Play | | | |

## 18. Preguntas de reflexión

1. "¿Para qué sirve tu objeto? ¿Cómo lo sabe un jugador?"
2. "¿Por qué elegiste esa forma y ese color?"
3. "¿Qué objeto querrías que el jugador recuerde de tu juego?"

## 19. Actividad opcional de ampliación

- **Objeto con script:** reutilizar la plantilla de la S11 para que su objeto cambie al tocarlo.
- **Objeto compuesto:** 2 piezas unidas (poste + cartel, base + esfera) — atención a anclar **ambas**.
- Dibujar el objeto en el plano y escribir (o que el facilitador escriba) su función.

## 20. Orientaciones para padres o acompañantes

- La pregunta clave de hoy es **"¿para qué sirve?"**: repítala en lugar de preguntar "¿ya terminaste?".
- Si el niño duda entre varios objetos, ayude a elegir el que mejor **avise o sorprenda**, no el más bonito.
- Es aceptable que reutilice el script de la S11: repetir es consolidar.
- Este objeto es el comienzo del **P7** del proyecto final; la estrella de la S13 completa el requisito.

- **Seguridad:** el proyecto **no se publica** y el curso **no usa Robux ni compras**; el adulto revisa las evidencias antes de compartirlas (ver \`RECURSOS/REQUISITOS_TECNICOS_Y_SEGURIDAD.md\`).

---

**Registro de cambios**
- 25/11/2026 (Fase 3): reescritura completa con las 20 secciones. Se conservaron de la versión anterior: título, módulo, duración, misión, propósito ("diseñar un objeto con propósito"), materiales, distribución de tiempos, evidencia ("objeto favorito integrado al escenario") y criterio de observación general. Se añadieron las formas de pieza y el vínculo con P7.
`,sy=`# Sesión 13. La estrella mágica

**Módulo:** Módulo 5 — Objetos mágicos e interacciones
**Duración:** 90 minutos (con pausas y acompañamiento)
**Nivel:** principiante

## 1. Identificación

| Dato | Información |
|---|---|
| Sesión | 13 de 20 |
| Título | La estrella mágica |
| Módulo | Módulo 5 — Objetos mágicos e interacciones |
| Duración | 90 minutos (bloque acompañado, con pausa activa) |
| Tipo de sesión | Construcción en Studio (colocación con intención de juego) |
| Prerrequisitos | S12 objeto con propósito · S06 ruta · S05 materiales (Neon explorado) |
| Conceptos nuevos | **Coleccionable**: objeto que el jugador busca y obtiene |
| Requisito del proyecto | **P7** (objeto especial o coleccionable — completado) |
| Insignia en juego | ⭐ **Cazador de estrellas** (Módulo 5, entrega al cerrar) |

## 2. Nombre de la misión

**"La estrella mágica."**

## 3. Historia o contexto motivador

Chip sonríe: "Falta la pieza que hace que los jugadores **vuelvan**: el **tesoro**. En tu Obby habrá una estrella escondida o puesta en un lugar retador; quien la encuentre sentirá que logró algo. Hoy la crearás y la esconderás (o la pondrás a la vista) en tu propio circuito".

## 4. Objetivo de aprendizaje

Comprender la idea de coleccionable y crear uno en su escenario, ubicándolo donde el jugador deba esforzarse o explorar.

## 5. Competencias o habilidades que se desarrollan

- Pensamiento de juego: recompensa, exploración y reto ("¿dónde pongo la recompensa?").
- Integración de herramientas: forma + material brillante + ubicación + altura.
- Criterio de colocación: visible desde cierto punto, alcanzable con salto.
- Vinculación con el proyecto integrador (P7).

## 6. Conocimientos previos necesarios

- S01 tema · S03–S06 construir, anclar, ubicar en la ruta · S05 Color/Material · S12 diseño con propósito.
- Saber probar saltos (S07–S08) para ubicar de forma alcanzable.

## 7. Materiales y herramientas

- Computador con Roblox Studio, conexión e internet, mouse y teclado.
- Proyecto de práctica con la ruta y el objeto de la S12.
- Plano de la S01 con una ✨ dibujada donde el niño quiera la estrella.
- Ficha **"¿Dónde va mi estrella?"**: 3 opciones — 🟢 fácil de ver · 🟡 escondida · 🔴 retadora (en un salto difícil).
- Adulto acompañante presente.

## 8. Conceptos nuevos

| Concepto | Nombre real en Studio | Explicación para niños |
|---|---|---|
| Coleccionable | — | "Un objeto que el jugador busca obtener" |
| Brillo | material **Neon** (S05) | "Brilla para que se le note al jugador" |
| Altura de colocación | Move (flecha verde) | "Ponerla en alto la vuelve un pequeño reto" |
| Alcanzable | distancia de salto (S08) | "Ni tan lejos que sea imposible, ni tan cerca que sea gratis" |

## 9. Desarrollo paso a paso

| Tiempo | Bloque | Acción del facilitador |
|---:|---|---|
| 10 min | Bienvenida | Recordar el objeto con propósito (S12); presentar el concepto de coleccionable con ejemplos de juegos que el niño conozca. |
| 15 min | Demostración | Crear la estrella con brillo y colocarla con criterio (§10). |
| 20 min | Práctica guiada | El participante crea su estrella con acompañamiento (§11). |
| 5 min | Pausa activa | "Cazar estrellas": estirar a tocar estrellas imaginarias arriba, abajo y a los lados; 5 saltos. |
| 20 min | Reto individual | Colocar la estrella con una de las 3 dificultades (§12). |
| 10 min | Prueba | Verla en Play desde el inicio de la ruta (§14). |
| 10 min | Cierre | Presentar la estrella y su reto; entregar la insignia ⭐. |

## 10. Demostración guiada

1. **Recordar el propósito:** "El coleccionable es el P7 del proyecto: el objeto especial".
2. **Crear la forma:** flechita de **Part** → **Sphere** (esfera) o **Wedge** (para forma de estrella sencilla: 2 piezas cruzadas). Ejemplo del facilitador: esfera.
3. **Tamaño:** Scale pequeño (como una pelota de mano).
4. **Brillo:** Properties → **Material** → **Neon** + Color amarillo (\`255, 230, 0\`). "Neon hace que brille: es la señal de 'tesoro'".
5. **Altura:** Move → subirla un poco sobre la ruta (flecha verde). "En alto se ve y se gana".
6. **Anclar:** **Anchored ✓**.
7. **Verificar alcanzabilidad:** ▶ Play → mirar la estrella desde el inicio → ■ Stop. "¿Se ve? ¿Se llega?" (Si no se ve, bajarla o acercarla.)
8. Diferenciar de la S12: "El objeto **avisa** (S12); la estrella **se busca y se obtiene** (hoy)". (La obtención con código es la sesión 14.)

## 11. Actividad práctica

Con acompañamiento:

1. Dibujar en el plano dónde va la estrella (si no lo hizo ya).
2. Insertar la forma (Sphere o la elegida) → Scale pequeño.
3. **Material Neon** + Color amarillo u otro de su tema.
4. Move hasta la ubicación + altura + **Anchored ✓**.
5. ▶ Play → mirar desde el inicio → ■ Stop.

## 12. Reto individual

**Reto: "Esconde mi estrella"** — colocar el coleccionable con una dificultad elegida (ficha):

1. 🟢 **Fácil de ver:** junto a la ruta, a la vista.
2. 🟡 **Escondida:** detrás de un objeto (S12) o fuera del camino recto.
3. 🔴 **Retadora:** sobre un salto que requiera precisión (usando el criterio de saltos de la S08).

**Regla común:** debe ser **alcanzable** (probar mentalmente el salto o en Play) y **anclada**.

**Variantes:**
- *Más fácil:* opción 🟢 con ayuda para la altura.
- *Desafío:* 2 estrellas (Ctrl+D) con la regla "solo una se lleva el jugador" (idea para la S19).

**Límite:** 1 estrella (máx. 2 con la variante).

## 13. Ejercicio de exploración

**"El ojo del jugador":** el facilitador juega (o simula con la cámara) desde el SpawnLocation y debe **encontrar** la estrella del niño en 5 segundos. Si no la ve, el niño decide: ¿bajarla, acercarla o ponerle más brillo? Después invertir. Objetivo: entrenar la **perspectiva del jugador**, habilidad central del diseño de juegos.

## 14. Prueba del resultado

1. ▶ **Play:** desde el inicio, la estrella debe **verse** (o tener sentido esconderla donde está).
2. Caminar/saltar hacia ella (sin obtenerla aún: hoy es colocación).
3. **■ Stop** → verificar **Anchored ✓**.
4. Preguntas de verificación:
   - "¿Qué es un coleccionable?" (un objeto que se busca obtener)
   - "¿Por qué la pusiste ahí?" (criterio: visible/escondida/retadora)

**Criterio de éxito:** estrella colocada con criterio declarado, alcanzable y visible según su opción elegida.

## 15. Errores frecuentes y soluciones

| Problema | Solución |
|---|---|
| No se ve desde el inicio | Bajarla, acercarla o aumentar el brillo (Neon + color claro). |
| Está en un lugar imposible de saltar | Aplicar el criterio S08: moverla poco a poco hacia una posición alcanzable. |
| Se cayó al probar | **Anchored ✓**. |
| Queda "dentro" de otra pieza | Move para separarla; verificar con Play. |
| El Neon se ve apagado | Alejar la cámara o probar un color más claro; también depende de la iluminación del entorno. |
| Quiere poner 10 estrellas | Límite de la sesión: 1 (máx. 2); la cantidad final se decide en la S18 (plano del proyecto). |
| Mezcla "objeto" con "coleccionable" | Repaso: S12 = objeto con propósito; S13 = coleccionable que se busca obtener. |

## 16. Evidencia de aprendizaje

- Coleccionable (estrella) colocado en el recorrido, anclado y alcanzable.
- Criterio de colocación declarado (fácil/escondida/retadora) y anotado por el facilitador.
- Insignia ⭐ **Cazador de estrellas** otorgada al cerrar.

## 17. Criterios de evaluación

| Criterio | Logrado | En proceso | Requiere apoyo |
|---|---|---|---|
| Crea una estrella con forma y brillo (Neon) | | | |
| La ubica con un criterio declarado | | | |
| Comprueba que es alcanzable | | | |
| La ancla | | | |
| Explica qué es un coleccionable | | | |

## 18. Preguntas de reflexión

1. "¿Por qué pusiste tu estrella ahí y no en otro lugar?"
2. "¿Qué sentirá el jugador al encontrarla?"
3. "¿Qué tendría que pasar cuando la toque? (Hoy no: eso viene mañana)"

## 19. Actividad opcional de ampliación

- **Doble estrella:** Ctrl+D y esconder la segunda en un lugar distinto (regla: solo cuenta una, se define en la S18).
- **Sendero de brillos:** 2–3 piezas pequeñas Neon que "guían" hacia la estrella.
- Actualizar el plano con la ✨ real y su tipo de dificultad.

## 20. Orientaciones para padres o acompañantes

- Pregunte "¿por qué aquí?" para reforzar el criterio de diseño; evite decidir la ubicación por el niño.
- Si elige la opción 🔴 (retadora), recuerde la regla S08: difícil pero posible.
- Recuerde al niño que **obtener** la estrella (que desaparezca al tocarla) es la sesión 14; hoy solo se coloca.
- Este es el **P7** completo del proyecto final (junto con el objeto de la S12): guardar el proyecto.

- **Seguridad:** el proyecto **no se publica** y el curso **no usa Robux ni compras**; el adulto revisa las evidencias antes de compartirlas (ver \`RECURSOS/REQUISITOS_TECNICOS_Y_SEGURIDAD.md\`).

---

**Registro de cambios**
- 25/11/2026 (Fase 3): reescritura completa con las 20 secciones. Se conservaron de la versión anterior: título, módulo, duración, misión, propósito ("comprender la idea de coleccionable"), materiales, distribución de tiempos, evidencia ("coleccionable colocado en el recorrido") y criterio de observación general.
`,uy=`# Sesión 14. La moneda desaparece

**Módulo:** Módulo 5 — Objetos mágicos e interacciones
**Duración:** 90 minutos (con pausas y acompañamiento)
**Nivel:** principiante

## 1. Identificación

| Dato | Información |
|---|---|
| Sesión | 14 de 20 |
| Título | La moneda desaparece |
| Módulo | Módulo 5 — Objetos mágicos e interacciones |
| Duración | 90 minutos (bloque acompañado, con pausa activa) |
| Tipo de sesión | **Código** (reutiliza el evento de la S11 con una nueva acción) |
| Prerrequisitos | S11 evento Touched + :Connect · S13 estrella/moneda colocada · S07 CanCollide |
| Conceptos nuevos | **Transparency** con código · reutilizar el evento para una **recogida** |
| Requisito del proyecto | **P8** (interacción de recogida funcionando) |
| Insignia en juego | ⭐ **Cazador de estrellas** (evidencia de código) |
| Referencia oficial | *Funciones y eventos* (coding-2) — verificado 25/11/2026 |

## 2. Nombre de la misión

**"La moneda desaparece."**

## 3. Historia o contexto motivador

Chip salta alrededor de la estrella: "¿Ya está lista para ser **recogida**? Los jugadores necesitan que al tocar su tesoro… **desaparezca** — como en los juegos de verdad: '¡toma! ya es mía'. Hoy le darás esa vida a tu estrella con el mismo truco mágico de la sesión 11: evento → acción".

## 4. Objetivo de aprendizaje

Probar una interacción de recogida: programar que el coleccionable desaparezca cuando el personaje lo toca.

## 5. Competencias o habilidades que se desarrollan

- Reutilización creativa de un patrón aprendido (evento → acción) en un contexto nuevo.
- Lectura y modificación de un fragmento conocido (cambiar la acción, no el evento).
- Relación con la mecánica de juego: obtener = recoger.
- Verificación del resultado esperado en Play.

## 6. Conocimientos previos necesarios

- **S11:** crear script dentro de la pieza y la plantilla de 4 líneas (\`Touched:Connect\`).
- **S13:** estrella/moneda colocada, anclada y alcanzable.
- **S07:** CanCollide (hoy se usará en \`false\` para no bloquear).
- Play/Stop y Output (S10).

## 7. Materiales y herramientas

- Computador con Roblox Studio, conexión e internet, mouse y teclado.
- Proyecto de práctica con la estrella/moneda de la S13 (renombrarla \`Moneda\` si no lo está).
- **Plantilla de código** (4 líneas, con colores):
  - \`local moneda = script.Parent\`
  - \`moneda.Touched:Connect(function()\`
  - \`    moneda.Transparency = 1\`
  - \`    moneda.CanCollide = false\`
  - \`end)\`
- Ficha **Transparency**: \`0\` = se ve · \`1\` = invisible.
- Ventana Output activa.
- Adulto acompañante presente.

## 8. Conceptos nuevos

| Concepto | Nombre real | Explicación para niños |
|---|---|---|
| Transparencia | propiedad **Transparency** (0–1) | "\`0\` se ve, \`1\` desaparece (invisible)" |
| Recoger | evento **Touched** + acción Transparency | "Al tocarla, se la lleva el jugador" |
| No bloquear | **CanCollide = false** | "Ya no estorba: se puede atravesar" |
| Reutilización | el mismo patrón de la S11 | "Mismo truco, nueva acción" |

## 9. Desarrollo paso a paso

| Tiempo | Bloque | Acción del facilitador |
|---:|---|---|
| 10 min | Bienvenida | Repasar la estrella (S13) y el evento de la S11; presentar la mecánica "recoger". |
| 15 min | Demostración | Copiar el patrón de la S11 a la moneda y cambiar la acción (§10). |
| 20 min | Práctica guiada | El participante adapta su script con acompañamiento (§11). |
| 5 min | Pausa activa | "Recolectores": agacharse, estirar, saltar y "guardar" en el bolsillo imaginario; descanso visual. |
| 20 min | Reto individual | Su moneda recogible funcionando (§12). |
| 10 min | Prueba | Recoger en Play y verificar (§14). |
| 10 min | Cierre | Explicar la mecánica con sus palabras; reforzar P8; insignia ⭐. |

## 10. Demostración guiada

1. **Preparar la pieza:** seleccionar la estrella/moneda de la S13 → renombrar a \`Moneda\` (clic derecho en Explorer → Renombrar). "Los nombres ayudan a que el código se entienda".
2. **Añadir el script:** pasar el mouse sobre \`Moneda\` en Explorer → **+** → **Script** → renombrar \`ScriptMoneda\`.
3. **Escribir la plantilla** (reemplazar el contenido), línea por línea con la ficha:
   - \`local moneda = script.Parent\` → "'moneda' guarda la casita: la moneda donde vive el script".
   - \`moneda.Touched:Connect(function()\` → "**Cuando** alguien la toque…"
   - \`    moneda.Transparency = 1\` → "…se vuelve **invisible**".
   - \`    moneda.CanCollide = false\` → "…y deja de estorbar: se atraviesa".
   - \`end)\` → "cierra la reacción".
4. **▶ Play** → caminar hasta la moneda → **¡desaparece!** → ■ Stop.
5. Comparar con la S11: "El **cuándo** (Touched) es igual; cambió el **qué hace** (la acción)".
6. Poner la moneda de nuevo visible para probar otra vez: en Properties, \`Transparency = 0\` y Play otra vez (el script la oculta al tocar).

> Verificado: patrón \`Touched:Connect\` para recogidas/objetos interactivos en *Funciones y eventos* (Roblox Creator Docs, 25/11/2026).

## 11. Actividad práctica

Con acompañamiento:

1. Renombrar la pieza \`Moneda\`.
2. **+ sobre la pieza → Script** → renombrar \`ScriptMoneda\`.
3. Escribir/pegar la plantilla de 5 líneas con la ficha visible.
4. ▶ Play → tocar la moneda → desaparece → ■ Stop.
5. Resetear (\`Transparency = 0\` en Properties) y probar otra vez.

## 12. Reto individual

**Reto: "Mi tesoro recogible"** — hacer que su coleccionable se pueda recoger:

1. El script funcionando en **su** estrella/moneda del proyecto.
2. **Personalización opcional:** cambiar \`1\` por \`0.5\` para probar una "moneda fantasma" (medio visible) y volver a \`1\`.
3. Verificar en Play que **desaparece al tocarla** y que el jugador **puede seguir** (no se atora: CanCollide = false).
4. Ubicación final: donde la puso en la S13 (¿se ve desde el inicio?).

**Variantes:**
- *Más fácil:* pegar la plantilla tal cual; el facilitador escribe las líneas.
- *Desafío:* **2 monedas** con su propio script cada una (Ctrl+D de pieza **y** script en Explorer).

**Límite:** 1 moneda (máx. 2). Las reglas con "si… entonces" son la sesión 16.

## 13. Ejercicio de exploración

**"¿Qué propiedad cambia?":** el facilitador describe 4 finales ("se pone roja", "desaparece", "ya no estorba", "aparece una palabra") y el niño decide cuál usa la acción de hoy (desaparece + deja de estorbar). Consolida distinguir **evento** (cuándo) de **acción** (qué).

## 14. Prueba del resultado

1. ▶ **Play:** recorrer hasta la moneda → **la toca → desaparece**.
2. Caminar por el sitio donde estaba → **no se atora** (CanCollide funciona).
3. **■ Stop** → en Properties: \`Transparency = 1\` quedó aplicado (resetear a \`0\` para la siguiente prueba si se desea).
4. Preguntas de verificación:
   - "¿Qué hace el jugador para recogerla?" (tocarla)
   - "¿Qué le dice el código que pase entonces?" (invisible + no estorba)
5. Confirmar: sin errores rojos en Output.

**Criterio de éxito:** la moneda desaparece al tocarla en Play, no bloquea al jugador y el niño explica la mecánica.

## 15. Errores frecuentes y soluciones

| Problema | Solución |
|---|---|
| No desaparece | Verificar que el script está **dentro** de \`Moneda\` y que las líneas 3–4 están dentro del bloque (antes de \`end)\`). |
| Error rojo en Output | Comparar con la plantilla: comillas, mayúsculas (\`Touched\`, \`Transparency\`, \`CanCollide\`) y punto exacto. |
| \`false\` mal escrito | En inglés y minúsculas: \`false\` (no \`False\` ni \`falso\`). |
| Desaparece pero el jugador se atora | Falta la línea \`moneda.CanCollide = false\`. |
| Ya no la ve para probar de nuevo | Properties → \`Transparency = 0\` (y Play otra vez). |
| La moneda no se toca (queda lejos) | Moverla con Move a una posición alcanzable (criterio S08/S13). |
| Cambió el script de la pieza equivocada | Revisar nombres en Explorer (\`ScriptMoneda\` debe vivir en \`Moneda\`). |
| Varios scripts reaccionando a la vez | Dejar solo el de la moneda (Supr en extras). |

## 16. Evidencia de aprendizaje

- Recogida probada: la moneda/estrella desaparece al tocarla en Play y no bloquea.
- Script \`ScriptMoneda\` dentro de \`Moneda\`, sin errores.
- Explicación: "cuando la toco, se pone invisible y deja de estorbar" (evento → acción).
- Insignia ⭐ reforzada con evidencia de código.

## 17. Criterios de evaluación

| Criterio | Logrado | En proceso | Requiere apoyo |
|---|---|---|---|
| Crea o reutiliza el script dentro de la moneda | | | |
| Escribe la plantilla de 5 líneas | | | |
| Observa la recogida en Play | | | |
| Verifica que el jugador no se atora | | | |
| Explica qué hace cada línea (con apoyo) | | | |

## 18. Preguntas de reflexión

1. "¿En qué se parece este código al de la sesión 11? ¿En qué se diferencia?"
2. "¿Por qué la moneda debe dejar de estorbar además de hacerse invisible?"
3. "¿Qué otras cosas de tu juego querrías que se pudieran recoger?"

## 19. Actividad opcional de ampliación

- **Efecto de "medio fantasma":** probar \`Transparency = 0.5\` y comentar qué se ve.
- **Reinicio para probar:** resetear \`Transparency = 0\` a mano y crear una mini "rutina de prueba" (probar → resetear → probar).
- Dibujar en el mapa de interacciones: ✨ **TOCA → DESAPARECE** (apila con el de la S11).

## 20. Orientaciones para padres o acompañantes

- Esta sesión **consolida** el patrón evento→acción: pida que compare con la S11 ("¿qué cambió?") en vez de re-explicar desde cero.
- El \`false\` en inglés suele ser el punto de error: compare carácter a carácter con la plantilla.
- Si el niño solo pega el código, asegúrese de que **lea en voz alta** las 5 líneas antes de Play (regla de \`AGENT.md\`).
- Este es el **P8** (interacción de recogida) del proyecto final: guardar el proyecto sin publicarlo; el curso **no usa Robux ni compras** (ver \`RECURSOS/REQUISITOS_TECNICOS_Y_SEGURIDAD.md\`).

---

**Registro de cambios**
- 25/11/2026 (Fase 3): reescritura completa con las 20 secciones. Se conservaron de la versión anterior: título, módulo, duración, misión, propósito ("probar una interacción de recogida"), materiales, distribución de tiempos, evidencia y criterio de observación general. El producto se precisó a "recogida que desaparece probada con código" (cambio C-2 del mapa curricular). Plantilla de código contrastada con *Funciones y eventos* (25/11/2026).
`,dy=`# Sesión 15. Cuidado con la lava

**Módulo:** Módulo 6 — Retos, reglas y obstáculos
**Duración:** 90 minutos (con pausas y acompañamiento)
**Nivel:** principiante

## 1. Identificación

| Dato | Información |
|---|---|
| Sesión | 15 de 20 |
| Título | Cuidado con la lava |
| Módulo | Módulo 6 — Retos, reglas y obstáculos |
| Duración | 90 minutos (bloque acompañado, con pausa activa) |
| Tipo de sesión | Construcción en Studio (diseño de obstáculo con señalización) |
| Prerrequisitos | S05 colores/materiales · S07–S08 saltos y CanCollide · S12 objetos que avisan |
| Conceptos nuevos | **Obstáculo** con regla implícita · señalización visual del peligro |
| Requisito del proyecto | base del **P4** (obstáculos) y preparación del **P8** con regla (S16) |
| Insignia en juego | 🛡 **Guardián de reglas** (Módulo 6, al terminar S17) |

## 2. Nombre de la misión

**"Cuidado con la lava."**

## 3. Historia o contexto motivador

Chip baja la voz: "Tu circuito necesita un momento de **peligro**… pero un peligro **justo**: el jugador debe entenderlo de un vistazo antes de sufrir. Si la lava no se ve clara, el juego es tramposo. Hoy crearás la zona de lava: roja, brillante y avisada — **una regla que se lee con los ojos**".

## 4. Objetivo de aprendizaje

Identificar un obstáculo y sus reglas, diseñando una zona de peligro visualmente clara y señalizada en el escenario.

## 5. Competencias o habilidades que se desarrollan

- **Pensamiento computacional:** inferir la regla ("si toca la lava, entonces…") desde el diseño — se formaliza en la S16.
- Comunicación visual: color + material + señal = advertencia comprensible.
- Coherencia de diseño: el obstáculo encaja con la ruta (S06–S08).
- Anticipación: prever qué hará el jugador.

## 6. Conocimientos previos necesarios

- S05 Color/Material (rojo/naranja + Neon) · S06 ubicar en la ruta · S08 saltos alcanzables · S12 objetos que avisan (Wedge/letrero).
- S07: saber que el personaje **toca** las piezas (base del evento de la S16).
- S13–S14: coleccionable funcionando (el circuito ya "responde").

## 7. Materiales y herramientas

- Computador con Roblox Studio, conexión e internet, mouse y teclado.
- Proyecto de práctica con la ruta completa.
- Ficha **"El ABC del peligro":** **A**pariencia (rojo/naranja + Neon) · **B**arrera definida (bordes nítidos) · **C**laridad de regla (se entiende sin palabras).
- Opcional: 1 objeto-letrero (Wedge) del patrón S12 para avisar antes de la lava.
- Adulto acompañante presente.

## 8. Conceptos nuevos

| Concepto | Nombre real en Studio | Explicación para niños |
|---|---|---|
| Obstáculo | pieza en la ruta | "Algo que obliga al jugador a esforzarse" |
| Zona de peligro | Part con Color rojo/naranja + **Neon** | "La lava: se ve caliente y clara" |
| Señalización | objeto-letrero (Wedge) anterior | "Aviso antes del peligro: el juego es justo" |
| Regla implícita | — | "El diseño ya dice: ¡no la toques!" (la programamos mañana) |

## 9. Desarrollo paso a paso

| Tiempo | Bloque | Acción del facilitador |
|---:|---|---|
| 10 min | Bienvenida | Mostrar el ABC del peligro; recordar que "si el jugador no entiende, el juego es tramposo". |
| 15 min | Demostración | Crear la lava: forma, color, material, ubicación y señal (§10). |
| 20 min | Práctica guiada | El participante crea su zona de lava con acompañamiento (§11). |
| 5 min | Pausa activa | "Volcanes": agacharse (calma), saltar (erupción), agacharse; estirar; descanso visual. |
| 20 min | Reto individual | Diseñar una zona de peligro clara y señalizada (§12). |
| 10 min | Prueba | Mirarla desde el inicio: ¿se entiende sin explicación? (§14) |
| 10 min | Cierre | Presentar la regla implícita de su obstáculo; preguntas de reflexión. |

## 10. Demostración guiada

1. **Elegir el lugar:** en la ruta, un tramo donde el jugador deba saltar (aprovechar los huecos ya ajustados en S08).
2. **Forma:** Part → **Block** (o Cylinder) → Scale: ancho como el pasillo, bajo ("no debe tapar la vista").
3. **Apariencia (A):** Color naranja/rojo fuerte + Material **Neon**. "La lava brilla: es inconfundible".
4. **Barrera definida (B):** Move para que los bordes queden nítidos entre plataformas; sin piezas grises mezcladas.
5. **Señal (C):** un **Wedge** pequeño con rojo intenso **antes** de la zona (patrón S12: objeto que avisa). "Primero el aviso, después la lava".
6. **CanCollide:** dejarla **✓ activada** (hoy el jugador puede pararse en ella; la regla que la vuelve peligrosa llega en la S16). Decirlo explícitamente: "Hoy solo se **ve** peligrosa; mañana sabrá **hacer** algo peligroso".
7. **▶ Play:** mirar la zona desde el inicio → ■ Stop. "¿Se entiende desde lejos?".

## 11. Actividad práctica

Con acompañamiento:

1. Elegir el tramo de la ruta para el obstáculo.
2. Insertar la pieza de lava → Scale → Move.
3. Color naranja/rojo + Material **Neon**.
4. Añadir el letrero (Wedge) anterior, si aplica.
5. ▶ Play → mirar desde el inicio → ■ Stop.

## 12. Reto individual

**Reto: "Mi zona de peligro justa"** — cumplir el ABC:

1. **A.** Rojo/naranja + Neon (se ve peligrosa).
2. **B.** Definida: ocupa el tramo exacto donde hay que esforzarse (sin tapar otras cosas).
3. **C.** Clara: un jugador nuevo la entiende **sin que nadie le explique** — incluir un aviso (letrero o color previo).
4. Todo **anclado** (Anchored ✓) y sin romper el tramo de saltos (revisar con Play).

**Variantes:**
- *Más fácil:* zona rectangular simple + color llamativo, con el facilitador eligiendo el lugar.
- *Desafío:* dos zonas de lava (Ctrl+D) o lava que rodee una plataforma "isla segura".

**Límite:** 1 zona (máx. 2). La **regla programada** es la sesión 16.

## 13. Ejercicio de exploración

**"El jugador novato":** el facilitador juega con la cámara desde el SpawnLocation (sin indicaciones) y, al ver la lava, debe **decir qué haría** (saltar, evitar, ¿tocar?). Si duda o diría "toco para ver qué pasa", el diseño no está claro: el niño mejora la señalización. 2 rondas. Objetivo: **empatía con el jugador** y justicia del diseño.

## 14. Prueba del resultado

1. ▶ **Play:** mirar la lava desde el inicio del circuito.
2. Preguntas de verificación (sin dar la respuesta antes):
   - "¿Qué es eso?" (esperado: lava/peligro)
   - "¿Qué haría el jugador?" (evitarla/saltarla)
   - "¿Es justo? ¿Se ve antes de llegar?" (esperado: sí, por el color y el aviso)
3. **■ Stop** → verificar **Anchored ✓** y que la ruta sigue siendo posible (S08).
4. Confirmar que **no hay script** en la lava todavía (esa es la S16).

**Criterio de éxito:** zona roja/neon, ubicada en un tramo de esfuerzo, con aviso previo y regla comprensible a simple vista.

## 15. Errores frecuentes y soluciones

| Problema | Solución |
|---|---|
| "No se ve peligrosa" | Subir la intensidad: **Neon** + rojo puro (\`255, 0, 0\`) o naranja fuerte. |
| Tapó la vista o la ruta | Scale más bajo/bajo y Move a los márgenes del tramo. |
| El jugador no la distingue de otra pieza | Aislar: sin piezas grises pegadas; añadir el letrero previo (C). |
| La ruta quedó imposible (S08) | Revisar que los saltos siguen alcanzables alrededor de la lava. |
| Se cayó al probar | **Anchored ✓**. |
| Ya le puso script y "no hace nada especial" | Correcto: la regla es la S16. No agregar código hoy. |
| Quiere que mate al jugador ya | Explicar que **eso** es la sesión 16 (la regla "si… entonces"); hoy es el diseño. |

## 16. Evidencia de aprendizaje

- Obstáculo de lava: zona de peligro visualmente clara y señalizada (ABC cumplido).
- Explicación de la **regla implícita**: "no la toques" (registrada por el facilitador).
- Demostración con el "jugador novato" (§13) superada.

## 17. Criterios de evaluación

| Criterio | Logrado | En proceso | Requiere apoyo |
|---|---|---|---|
| Diseña una zona roja/neon de aspecto peligroso | | | |
| La ubica en un tramo con sentido de la ruta | | | |
| Añade un aviso previo (señalización) | | | |
| La ancla y conserva el circuito jugable | | | |
| Explica la regla "no la toques" | | | |

## 18. Preguntas de reflexión

1. "¿Cómo hace un jugador para entender que eso es peligroso sin que nadie le avise?"
2. "¿Por qué el peligro debe ser justo y no una trampa escondida?"
3. "¿Qué debería pasar si alguien la toca de todas formas?" (gancho de la S16)

## 19. Actividad opcional de ampliación

- **Doble señal:** añadir una segunda advertencia (otro Wedge o un cambio de color en el piso previo).
- **Lava con textura:** combinar Neon con otra pieza de material \`Basalt\`/\`CrackedLava\` si está disponible en la versión (solo visual).
- Dibujar en el plano: 🔴 **zona de peligro + aviso previo**.

## 20. Orientaciones para padres o acompañantes

- El concepto clave es **justicia del diseño**: repita la idea "si el jugador no lo entiende, el juego no es bueno".
- No agregue todavía el script de lava: la sesión 16 es la de la regla programada; hoy se diseña.
- Use la ronda del "jugador novato" (§13): es la mejor forma de que el niño se coloque en el papel de quien juega.
- Recuerde: si el niño ya tiene lava de una sesión anterior, puede **mejorarla** en vez de crear otra.

- **Seguridad:** el proyecto **no se publica** y el curso **no usa Robux ni compras**; el adulto revisa las evidencias antes de compartirlas (ver \`RECURSOS/REQUISITOS_TECNICOS_Y_SEGURIDAD.md\`).

---

**Registro de cambios**
- 25/11/2026 (Fase 3): reescritura completa con las 20 secciones. Se conservaron de la versión anterior: título, módulo, duración, misión, propósito ("identificar un obstáculo y sus reglas"), materiales, distribución de tiempos, evidencia ("obstáculo seguro y claramente señalizado") y criterio de observación general. Se añadió la señalización previa y el puente explícito hacia la regla programada de la sesión 16.
`,py=`# Sesión 16. Si pasa esto

**Módulo:** Módulo 6 — Retos, reglas y obstáculos
**Duración:** 90 minutos (con pausas y acompañamiento)
**Nivel:** principiante

## 1. Identificación

| Dato | Información |
|---|---|
| Sesión | 16 de 20 |
| Título | Si pasa esto |
| Módulo | Módulo 6 — Retos, reglas y obstáculos |
| Duración | 90 minutos (bloque acompañado, con pausa activa) |
| Tipo de sesión | **Código** (reutiliza el evento de S11/S14 con una condición nueva) |
| Prerrequisitos | S11 evento Touched · S14 acción con propiedades · S15 lava diseñada |
| Conceptos nuevos | **Condición** \`if … then … end\` — "si pasa esto, entonces pasa aquello" |
| Requisito del proyecto | **P8** (regla sencilla: la lava devuelve al inicio) |
| Insignia en juego | 🛡 **Guardián de reglas** (Módulo 6, primera evidencia) |
| Referencia oficial | *Condicionales* (coding-3) — patrón "si esto sucede, entonces haz aquello" |

## 2. Nombre de la misión

**"Si pasa esto."**

## 3. Historia o contexto motivador

Chip está al borde de la lava: "Diseñaste una regla con los ojos: *no la toques*. Pero un juego de verdad necesita que la regla **se cumpla solo**. Le diré al computador el patrón más famoso de la programación: **si pasa esto, entonces pasa aquello**. Hoy la lava sabrá castigar… con justicia".

## 4. Objetivo de aprendizaje

Comprender y aplicar una condición simple: si el personaje toca la lava, entonces vuelve al punto de inicio.

## 5. Competencias o habilidades que se desarrollan

- **Pensamiento computacional: condición** (si… entonces…).
- Lectura de un bloque de código de 7 líneas con apoyo (reutilizando patrones ya vistos).
- Relación diseño → regla (la lava de la S15 gana su comportamiento).
- Prueba con verificación de resultado esperado.

## 6. Conocimientos previos necesarios

- **S11/S14:** script dentro de la pieza, \`Touched:Connect(function() … end)\`.
- **S15:** la lava existe, con su señalización.
- **S06:** existe el SpawnLocation (lugar al que se volverá).
- **S07:** el personaje tiene un "cuerpo" que toca las piezas.
- Print y Output (S10) para verificar si hace falta depurar.

## 7. Materiales y herramientas

- Computador con Roblox Studio, conexión e internet, mouse y teclado.
- Proyecto de práctica con la lava de la S15 (renombrar la pieza \`Lava\`).
- **Plantilla de código** (8 líneas, con colores):
  - \`local lava = script.Parent\`
  - \`lava.Touched:Connect(function(impacto)\`
  - \`    local personaje = impacto.Parent\`
  - \`    local humanoide = personaje:FindFirstChild("Humanoid")\`
  - \`    if humanoide then\`
  - \`        personaje:MoveTo(workspace.SpawnLocation.Position)\`
  - \`    end\`
  - \`end)\`
- Ficha de la condición: **SI** (azul) **ENTONCES** (verde) — el patrón "si esto sucede, entonces haz aquello".
- Ventana Output activa.
- Adulto acompañante presente.

## 8. Conceptos nuevos

| Concepto | Nombre real | Explicación para niños |
|---|---|---|
| Condición | bloque **if … then … end** | "**Si** pasa esto, **entonces** haz aquello" |
| Parámetro del evento | \`impacto\` (lo que tocó) | "La pata o la cabeza que chocó con la lava" |
| Buscar algo dentro de otro | **FindFirstChild("Humanoid")** | "Buscar si lo que chocó es un personaje de verdad" |
| Devolver al inicio | **MoveTo(…SpawnLocation.Position)** | "Transportar al jugador a la alfombra de inicio" |
| Filtro | el \`if humanoide\` | "Si chocó una roca suelta, no pasa nada; solo si chocó un personaje" |

> **Nota para el facilitador:** el parámetro \`impacto\` reutiliza el concepto "bloque que se ejecuta cuando pasa el evento" (S11). No se enseñan tipos de datos ni teoría de funciones: se lee como "el objeto que tocó la lava".

## 9. Desarrollo paso a paso

| Tiempo | Bloque | Acción del facilitador |
|---:|---|---|
| 10 min | Bienvenida | Recordar la regla de la S15 ("no la toques") y presentar el patrón SI/ENTONCES con la ficha. |
| 15 min | Demostración | Añadir el script a la lava, escribir la plantilla y probar el castigo (§10). |
| 20 min | Práctica guiada | El participante escribe/pega la condición con acompañamiento (§11). |
| 5 min | Pausa activa | "SI salto ENTONCES aplaudo": el facilitador dice SI/ENTONCES y el niño ejecuta la acción; luego al revés. |
| 20 min | Reto individual | Su lava cumple la regla en Play (§12). |
| 10 min | Prueba | Tocar la lava y comprobar el regreso al inicio (§14). |
| 10 min | Cierre | Explicar la condición con la ficha; avanzar hacia la insignia 🛡. |

## 10. Demostración guiada

1. **Preparar:** renombrar la pieza de lava a \`Lava\` (clic derecho en Explorer → Renombrar).
2. **Script dentro de la lava:** pasar el mouse sobre \`Lava\` → **+** → **Script** → renombrar \`ScriptLava\`.
3. **Escribir la plantilla** de 7 líneas, leyendo con la ficha SI/ENTONCES:
   - \`local lava = script.Parent\` → "'lava' guarda la casita del script".
   - \`lava.Touched:Connect(function(impacto)\` → "**Cuando** algo toque la lava, y ese algo me lo da en \`impacto\`…"
   - \`    local personaje = impacto.Parent\` → "…miro qué es: su casita es su padre (\`Parent\`)".
   - \`    local humanoide = personaje:FindFirstChild("Humanoid")\` → "…busco si tiene un **Humanoid** (la parte que hace que sea un personaje vivo)".
   - \`    if humanoide then\` → "**SI** es un personaje…"
   - \`        personaje:MoveTo(workspace.SpawnLocation.Position)\` → "**ENTONCES** lo mando a la posición de la alfombra de inicio".
   - \`    end\` → "cierra el SI".
   - \`end)\` → "cierra la reacción".
4. **▶ Play** → caminar hasta la lava → tocarla → **el personaje reaparece en el inicio** → ■ Stop.
5. **Probar el filtro:** lanzar (o dejar caer) una pieza suelta sobre la lava en Edit → Play → nada pasa (solo se castiga a personajes). Si es muy avanzado, solo comentarlo.
6. Reforzar con la ficha: "**SI** toca la lava **ENTONCES** vuelve al inicio".

> Verificado: patrón "si esto sucede, entonces haz aquello" como definición de condicionales en *Condicionales* (coding-3, Roblox Creator Docs, 25/11/2026).

## 11. Actividad práctica

Con acompañamiento:

1. Renombrar la pieza \`Lava\`; **+ → Script** dentro de ella → renombrar \`ScriptLava\`.
2. Escribir/pegar la plantilla de 7 líneas con las fichas SI/ENTONCES visibles.
3. **▶ Play** → tocar la lava → observar el regreso al inicio → **■ Stop**.
4. Repetir una vez para consolidar (la lava es un bucle de prueba: tocar → volver → intentar de nuevo).

## 12. Reto individual

**Reto: "La regla se cumple sola"** — la lava de su Obby castiga con justicia:

1. El script completo funcionando en **su** lava.
2. **Verificación doble:**
   - Tocar la lava **con el personaje** → vuelve al inicio.
   - Ver que el circuito **sigue siendo posible** (la regla no rompió los saltos de S08).
3. **Personalización opcional:** cambiar el lugar de regreso no es posible hoy (siempre es el SpawnLocation); sí puede cambiar la señalización de la S15 si algo quedó poco claro.

**Variantes:**
- *Más fácil:* pegar la plantilla y probar; el facilitador explica cada línea mientras se escribe.
- *Desafío:* explicar con sus palabras qué hace cada una de las 7 líneas (evidencia oral).

**Límite:** 1 regla. La **repetición** es la sesión 17.

## 13. Ejercicio de exploración

**"SI / ENTONCES de la vida real":** el facilitador da la primera parte y el niño completa la segunda:
- "SI me pongo el abrigo…" → "ENTONCES no paso frío".
- "SI toco la lava…" → "ENTONCES vuelvo al inicio".
- "SI la moneda está en el suelo…" → "ENTONCES el jugador la recoge".
- "SI la estrella está muy lejos…" → "ENTONCES el jugador no llega".

Después el niño inventa 2 pares SI/ENTONCES de su propio juego. Objetivo: dominar el **patrón** antes de la sintaxis.

## 14. Prueba del resultado

1. ▶ **Play:** caminar hasta la lava → tocarla → **regresa al SpawnLocation**.
2. Repetir una vez (confirmar que la regla es constante, no una vez).
3. **■ Stop** → revisar Output: sin errores rojos.
4. Preguntas de verificación:
   - "¿Cuál es el SI?" (que el personaje toque la lava)
   - "¿Cuál es el ENTONCES?" (volver al inicio)
   - "¿Qué pasa si algo que no es personaje la toca?" (nada — el filtro)
5. Confirmar: script dentro de \`Lava\`, nombres correctos, lava anclada.

**Criterio de éxito:** la regla funciona de forma consistente y el niño identifica el SI y el ENTONCES de su código.

## 15. Errores frecuentes y soluciones

| Problema | Solución |
|---|---|
| Nada pasa al tocar la lava | Verificar que el script está **dentro** de \`Lava\` y que el bloque está completo (el \`if\` termina en \`end\` y la reacción en \`end)\`). |
| Error rojo en Output | Comparar carácter a carácter con la plantilla: mayúsculas en \`Touched\`, \`FindFirstChild\`, \`Humanoid\`, \`MoveTo\`; comillas en \`"Humanoid"\`; \`then\` al final de la línea SI. |
| "attempt to index nil" | La línea de \`SpawnLocation\` falla: verificar que existe un **SpawnLocation** en Workspace (S06); si se borró, insertarlo (Home → flechita de Part → SpawnLocation). |
| El jugador se queda quieto al tocar | Falta la línea \`MoveTo\`; o el \`if\` está vacío (revisar que la línea de acción está entre \`if\` y \`end\`). |
| Vuelve al inicio aunque toque la lava con una rota | Correcto por ahora si la rota es parte del personaje; el filtro es para objetos sueltos. Simplificar: solo probar con el personaje. |
| Sangría (espacios) perdida | No impide funcionar hoy; si hay error, rehacer con la plantilla. |
| Muchos scripts en la lava | Dejar solo \`ScriptLava\`. |

## 16. Evidencia de aprendizaje

- Regla funcionando: tocar la lava → regreso al inicio (demostración en Play, repetida).
- Explicación del par SI/ENTONCES del propio código (oral, con la ficha).
- Script \`ScriptLava\` sin errores en Output.

## 17. Criterios de evaluación

| Criterio | Logrado | En proceso | Requiere apoyo |
|---|---|---|---|
| Crea el script dentro de la lava | | | |
| Completa la plantilla de 7 líneas | | | |
| Observa el regreso al inicio en Play | | | |
| Identifica el SI y el ENTONCES | | | |
| Verifica que el circuito sigue jugable | | | |

## 18. Preguntas de reflexión

1. "¿Cuál es el SI y cuál es el ENTONCES en tu código?"
2. "¿Por qué la lava solo castiga a personajes y no a las piezas sueltas?"
3. "¿Qué otras reglas SI/ENTONCES tendría tu juego si pudieras añadirlas?"

## 19. Actividad opcional de ampliación

- **Segunda regla:** duplicar el script en otra pieza de peligro (p. ej. un charco) con la misma plantilla.
- **Regla amable:** en un objeto de la ruta, SI se toca ENTONCES cambiar de color (un "aviso" en vez de castigo) — reutiliza la plantilla de la S11 dentro del patrón SI.
- Dibujar en el mapa de interacciones: 🔥 **TOCA LAVA → VUELVE AL INICIO**.

## 20. Orientaciones para padres o acompañantes

- Esta es la sesión técnicamente más densa: dedique tiempo a **leer cada línea en voz alta** con las fichas; la comprensión es del patrón SI/ENTONCES, no de la sintaxis.
- Si hay error rojo en Output, use la técnica de comparar con la plantilla; no intente "mejorar" el código.
- Recuerde al niño que la regla debe sentirse **justa** (la lava está señalizada desde la S15).
- Este es el **P8** (regla sencilla) del proyecto final: guardar el proyecto sin publicarlo; el curso **no usa Robux ni compras** (ver \`RECURSOS/REQUISITOS_TECNICOS_Y_SEGURIDAD.md\`).

---

**Registro de cambios**
- 25/11/2026 (Fase 3): reescritura completa con las 20 secciones. Se conservaron de la versión anterior: título, módulo, duración, misión, propósito ("comprender una condición simple"), materiales, distribución de tiempos, evidencia y criterio de observación general. El producto se precisó a regla **funcionando** en Studio (coherente con el hallazgo H-07). Plantilla contrastada con el patrón oficial de condicionales (25/11/2026).
`,fy=`# Sesión 17. Repetimos y mejoramos

**Módulo:** Módulo 6 — Retos, reglas y obstáculos
**Duración:** 90 minutos (con pausas y acompañamiento)
**Nivel:** principiante

## 1. Identificación

| Dato | Información |
|---|---|
| Sesión | 17 de 20 |
| Título | Repetimos y mejoramos |
| Módulo | Módulo 6 — Retos, reglas y obstáculos |
| Duración | 90 minutos (bloque acompañado, con pausa activa) |
| Tipo de sesión | **Código** (repetición) + revisión del patrón repetido en su juego |
| Prerrequisitos | S16 condición \`if\` · S13 estrella con Neon · S09 secuencia/orden |
| Conceptos nuevos | **Repetición** (\`while true do\` + \`task.wait\`) — ahorrar instrucciones |
| Requisito del proyecto | **P8** (efecto repetido) + consolidación del Módulo 6 |
| Insignia en juego | 🛡 **Guardián de reglas** (segunda evidencia, entrega al cerrar) |
| Referencia oficial | *Bucles* (coding-4) — \`while\` para repetir código |

## 2. Nombre de la misión

**"Repetimos y mejoramos."**

## 3. Historia o contexto motivador

Chip parpadea como una luz: "Mira esto: parpadeo, parpadeo, parpadeo… ¿y si te dijera que en el código puedo hacer que **una sola instrucción** se repita para siempre, sin escribirla mil veces? Los programadores usan trucos para **ahorrar trabajo**: el truco de hoy es la **repetición**. Tu estrella va a brillar sola, para siempre".

## 4. Objetivo de aprendizaje

Reconocer la repetición como forma de ahorrar instrucciones y aplicarla: hacer que un objeto cambie de forma continua con un bucle.

## 5. Competencias o habilidades que se desarrollan

- **Pensamiento computacional: repetición/patrón** (detectar lo que se repite y automatizarlo).
- Reutilización del patrón script-dentro-de-la-pieza (S11/S14/S16).
- Lectura de un bloque corto con dos líneas nuevas (\`while\` y \`task.wait\`).
- Criterio de eficiencia: "¿cuántas veces escribí lo mismo?".

## 6. Conocimientos previos necesarios

- S09: secuencias y patrones repetidos en papel (la base conceptual).
- S11/S14: script dentro de la pieza + cambiar \`Color\` con código.
- S13: la estrella existe con Material Neon.
- S16: plantilla de 7 líneas (hoy se usa una más corta; comparar tamaños motiva la repetición).

## 7. Materiales y herramientas

- Computador con Roblox Studio, conexión e internet, mouse y teclado.
- Proyecto de práctica con la estrella/moneda (renombrar \`Estrella\` si aplica) o una pieza-luz nueva (\`Faro\`).
- **Plantilla de código** (7 líneas, con colores):
  - \`local estrella = script.Parent\`
  - \`while true do\`
  - \`    estrella.Color = Color3.fromRGB(255, 255, 0)\`
  - \`    task.wait(1)\`
  - \`    estrella.Color = Color3.fromRGB(0, 170, 255)\`
  - \`    task.wait(1)\`
  - \`end\`
- Ficha de la repetición: **"REPITE para siempre"** + **"ESPERA 1 segundo"**.
- Ventana Output activa.
- Adulto acompañante presente.

## 8. Conceptos nuevos

| Concepto | Nombre real | Explicación para niños |
|---|---|---|
| Bucle / repetición | **while true do … end** | "Un carrusel: gira y gira sin parar" |
| Para siempre | \`true\` dentro del \`while\` | "La condición nunca se apaga" |
| Esperar | **task.wait(1)** | "El juego respira: espera 1 segundo" |
| Ahorrar instrucciones | — | "2 colores escritos 1 vez, en vez de escribir 'parpadea' 1000 veces" |

> **Nota para el facilitador:** se usa \`while true do\` con \`task.wait(1)\` (API vigente de Luau). Si se omite el \`task.wait\`, el juego puede bloquearse: es un excelente —y real— ejemplo de por qué la repetición necesita una espera.

## 9. Desarrollo paso a paso

| Tiempo | Bloque | Acción del facilitador |
|---:|---|---|
| 10 min | Bienvenida | Juego de patrones: "encuentra lo que se repite" con ejemplos del propio escenario (saltos, luces). |
| 15 min | Demostración | Escribir el bucle en la estrella y ver el parpadeo (§10). |
| 20 min | Práctica guiada | El participante arma el bucle con acompañamiento (§11). |
| 5 min | Pausa activa | "Carrusel": girar en el sitio 3 veces, parar (Stop) y volver a girar; estirar; descanso visual. |
| 20 min | Reto individual | Su efecto repetido funcionando (§12). |
| 10 min | Prueba | Observar ≥ 3 repeticiones en Play + cierre del Módulo 6 (§14). |
| 10 min | Cierre | Explicar la repetición; entregar la insignia 🛡. |

## 10. Demostración guiada

1. **Preparar:** renombrar la pieza (estrella o faro) a \`Estrella\`.
2. **Script dentro de la pieza:** \`+\` sobre \`Estrella\` → **Script** → renombrar \`ScriptEstrella\`.
3. **Escribir la plantilla** de 7 líneas, leyendo con las fichas:
   - \`local estrella = script.Parent\` → "'estrella' guarda la casita".
   - \`while true do\` → "**REPITE para siempre** lo que esté adentro…"
   - \`    estrella.Color = Color3.fromRGB(255, 255, 0)\` → "…ponla **amarilla**…"
   - \`    task.wait(1)\` → "…**espera 1 segundo**…"
   - \`    estrella.Color = Color3.fromRGB(0, 170, 255)\` → "…ponla **azul**…"
   - \`    task.wait(1)\` → "…**espera 1 segundo**…"
   - \`end\` → "…y vuelve a empezar. Carrusel".
4. **▶ Play** → observar el parpadeo amarillo-azul → **■ Stop**.
5. **Comparar esfuerzo:** "Si no existiera la repetición, tendríamos que escribir 'amarilla… azul…' miles de veces. Con \`while\`, lo escribimos **una vez**".
6. (Opcional, con cuidado) Quitar un \`task.wait\` temporalmente → el juego puede congelarse → Stop y **Ctrl+Z**. "Por eso la espera es parte de la repetición".

> Verificado: \`while\` como bucle para repetir código en *Bucles* (coding-4, Roblox Creator Docs, 25/11/2026).

## 11. Actividad práctica

Con acompañamiento:

1. Renombrar la pieza \`Estrella\`; **+ → Script** dentro → renombrar \`ScriptEstrella\`.
2. Escribir/pegar la plantilla con las fichas visibles.
3. **▶ Play** → ver el parpadeo (esperar al menos 3 ciclos) → **■ Stop**.
4. Cambiar un color en la plantilla (p. ej. rojo en vez de azul) y probar otra vez.

## 12. Reto individual

**Reto: "Mi efecto para siempre"** — un objeto de su juego con repetición:

1. Elegir el objeto: la estrella (brilla llamando al jugador) o un faro/luz de la ruta.
2. El bucle funcionando: al menos **2 colores alternándose**.
3. **Personalización:** elegir los 2 colores de su tema (S05) y la velocidad: \`task.wait(0.5)\` = más rápido, \`task.wait(2)\` = más lento (probar 1 opción).
4. Verificar en Play que el resto del juego **sigue funcionando** (los saltos, la lava…): la repetición no rompió nada.

**Variantes:**
- *Más fácil:* pegar la plantilla tal cual (amarillo/azul) y probar.
- *Desafío:* 2 piezas con su propio bucle (Ctrl+D de pieza **y** script) o combinar con el Neon de la S13.

**Límite:** 1 pieza con bucle (máx. 2). El cierre del módulo es la insignia 🛡.

## 13. Ejercicio de exploración

**"Cuenta las repeticiones":** en Play, el facilitador cronometra 10 segundos y el niño cuenta cuántos parpadeos ocurren (con \`task.wait(1)\`, ~10; con \`0.5\`, ~20). Después adivina: "si pongo 2 segundos, ¿cuántos cabrán en 10?". Objetivo: entender que la **velocidad de la repetición** la controla la espera — una intuición de tiempo y ritmo en el juego.

## 14. Prueba del resultado

1. ▶ **Play:** observar el efecto repetido **≥ 3 ciclos**.
2. Jugar un tramo de la ruta mientras el efecto sigue (verificar que nada se rompió).
3. **■ Stop** → Output sin errores rojos.
4. Preguntas de verificación:
   - "¿Qué se repite?" (el cambio de color)
   - "¿Cuántas veces lo escribiste?" (una)
   - "¿Qué hace \`task.wait(1)\`?" (espera 1 segundo)
5. Confirmar: script dentro de la pieza, nombres correctos.

**Criterio de éxito:** el efecto se repite en Play, el juego sigue jugable y el niño explica que "se repite solo, sin escribirlo muchas veces".

## 15. Errores frecuentes y soluciones

| Problema | Solución |
|---|---|
| No se repite (cambia una vez y para) | Falta el \`while true do\` o está mal cerrado con \`end\`; comparar con la plantilla. |
| El juego se congela | Falta un \`task.wait\` o está fuera del bucle: **Stop** → revisar que hay **2** líneas \`task.wait(1)\` dentro del bucle → Ctrl+Z si se rompió. |
| Error rojo en Output | Mayúsculas: \`while\`, \`true\`, \`do\`, \`task\`, \`wait\`; comillas/paréntesis en \`Color3.fromRGB(255, 255, 0)\`. |
| Cambia de color "demasiado rápido/lento" | Ajustar el número de \`task.wait(0.5)\` / \`task.wait(2)\` y probar. |
| La pieza no se ve parpadear | Estar en **Play** y mirar de lejos; verificar Material Neon y color claro (S13). |
| Varios bucles a la vez y "todo parpadea" | Dejar solo el de la pieza elegida; borrar extras (Supr) o quitar sus scripts. |
| Se puso un color que "no combina" | Cambiar los \`fromRGB\` por los colores del tema y probar de nuevo. |

## 16. Evidencia de aprendizaje

- Efecto repetido funcionando en Play (≥ 3 ciclos observados).
- Explicación: "se repite solo; con una instrucción ahorré miles".
- Comparación de tamaño: la repetición vs. escribir todo muchas veces.
- Insignia 🛡 **Guardián de reglas** entregada (S15 + S16 + S17).

## 17. Criterios de evaluación

| Criterio | Logrado | En proceso | Requiere apoyo |
|---|---|---|---|
| Crea el script dentro de la pieza | | | |
| Completa el bucle con sus 2 esperas | | | |
| Observa la repetición en Play | | | |
| Ajusta colores o velocidad y prueba | | | |
| Explica que la repetición ahorra instrucciones | | | |

## 18. Preguntas de reflexión

1. "¿Cuántas veces escribiste el cambio de color? ¿Y cuántas veces se ejecutó?"
2. "¿Qué pasaría si olvidáramos la espera?"
3. "¿Qué otra cosa de tu juego debería repetirse para siempre (luces, movimientos, sorpresas)?"

## 19. Actividad opcional de ampliación

- **Repetir con límite (vista previa):** comentar que a veces se repite "solo 3 veces" (se verá en cursos posteriores; no se programa hoy).
- **Dos efectos:** una pieza parpadea y otra cambia lento → discutir cuál llama más la atención.
- Actualizar el mapa de interacciones: ⭐ **PARPADEA PARA SIEMPRE**.

## 20. Orientaciones para padres o acompañantes

- El concepto de "para siempre" puede asustar: tranquilice al niño diciendo que **Stop** siempre corta la repetición.
- Si el juego se congela, no hay pánico: **Stop** (o esperar) y revisar los \`task.wait\`; es un error real y predecible, ideal para practicar depuración.
- Cierre del Módulo 6: entregar la insignia 🛡 *Guardián de reglas* con las evidencias de las sesiones 15–17.
- Los 9 requisitos del proyecto están casi todos listos: la sesión 18 los consolida en un plano.

- **Seguridad:** el proyecto **no se publica** y el curso **no usa Robux ni compras**; el adulto revisa las evidencias antes de compartirlas (ver \`RECURSOS/REQUISITOS_TECNICOS_Y_SEGURIDAD.md\`).

---

**Registro de cambios**
- 25/11/2026 (Fase 3): reescritura completa con las 20 secciones. Se conservaron de la versión anterior: título, módulo, duración, misión, propósito ("reconocer la repetición como forma de ahorrar instrucciones"), materiales, distribución de tiempos, evidencia y criterio de observación general. El producto se precisó a efecto **funcionando** en Studio (coherente con el hallazgo H-07). Uso de \`while true do\` + \`task.wait(1)\` alineado con *Bucles* (coding-4).
`,my=`# Sesión 18. Diseñamos nuestro videojuego

**Módulo:** Módulo 7 — Mi gran videojuego
**Duración:** 90 minutos (con pausas y acompañamiento)
**Nivel:** principiante

## 1. Identificación

| Dato | Información |
|---|---|
| Sesión | 18 de 20 |
| Título | Diseñamos nuestro videojuego |
| Módulo | Módulo 7 — Mi gran videojuego |
| Duración | 90 minutos (bloque acompañado, con pausa activa) |
| Tipo de sesión | Creatividad en papel (planificación integral; sin código) |
| Prerrequisitos | Todo lo anterior: S01–S17 (escenario, ruta, pruebas, código, reglas) |
| Conceptos nuevos | **Planificación integral** y lista de requisitos (checklist) |
| Requisitos del proyecto | Consolidación de **P1–P9** (checklist completa) |
| Insignia en juego | 🏆 **Maestro del Obby** (Módulo 7, al terminar S20) |

## 2. Nombre de la misión

**"Diseñamos nuestro videojuego."**

## 3. Historia o contexto motivador

Chip despliega un plano enorme: "Has construido piezas, rutas, colores, estrellas, lava y reglas… pero un gran juego no es una pila de cosas: es un **plan**. Hoy juntaremos TODO en un solo mapa: el plano final de tu Obby, con lo que ya tienes y lo que falta. Después, en la sesión 19, lo construiremos completo; en la 20, lo presentaremos".

## 4. Objetivo de aprendizaje

Planear el videojuego integrador: mapear los 9 requisitos, decidir qué está listo y qué falta, y definir los ajustes finales.

## 5. Competencias o habilidades que se desarrollan

- **Planificación y metacognición:** revisar lo propio y decidir prioridades.
- Uso de una lista de verificación (checklist) como herramienta de trabajo.
- Toma de decisiones: nombre definitivo, pendientes y una mejora concreta.
- Vinculación explícita entre sesiones previas y requisitos del proyecto.

## 6. Conocimientos previos necesarios

- Toda la trayectoria S01–S17 (el propio proyecto en Studio).
- Conocer —o repasar ahora— los **9 requisitos** de \`PROYECTO_INTEGRADOR/ESPECIFICACION.md\`:
  1 nombre · 2 tema · 3 inicio · 4 cinco o más plataformas · 5 decoración · 6 meta · 7 objeto especial · 8 regla o interacción · 9 pruebas y mejoras.
- Tener a la vista el plano de la S01 (el "antes") y el proyecto en Studio (el "ahora").

## 7. Materiales y herramientas

- Hoja grande (o 2 pegadas) para el **plano final**; lápices de colores.
- **Checklist de los 9 requisitos** (imprimible; una casilla por requisito con casillas Logrado / En proceso / Falta).
- El plano original de la S01 (para comparar).
- Computador con Roblox Studio (solo para **mirar** el proyecto, no para construir).
- Ficha **"Mi gran mejora"** (1 idea de mejora para la S19).
- Adulto acompañante presente.

## 8. Conceptos nuevos

| Concepto | Explicación para niños | Analogía |
|---|---|---|
| Plano final | El dibujo que muestra TODO el juego terminado | "El mapa del tesorero antes del gran día" |
| Checklist (lista de verificación) | Marcar uno por uno lo que el juego debe tener | "Los cinturones antes de volar" |
| Consolidar | Juntar lo hecho y decidir lo que falta | "Ordenar la mochila" |
| Mejora concreta | Un cambio específico y posible para la sesión 19 | "Un toque final" |

## 9. Desarrollo paso a paso

| Tiempo | Bloque | Acción del facilitador |
|---:|---|---|
| 10 min | Bienvenida | Presentar la misión: "el plano de todo el juego"; entregar checklist y plano viejo. |
| 15 min | Demostración | El facilitador modela con SU ejemplo: revisar requisitos y marcar la checklist (§10). |
| 20 min | Actividad práctica | El participante revisa su propio proyecto y marca la checklist (§11). |
| 5 min | Pausa activa | "Robots que planifican": estirar, girar, agacharse; descanso visual 10 s. |
| 20 min | Reto individual | Dibujar el plano final y decidir los pendientes + 1 mejora (§12). |
| 10 min | Prueba | Recuento de requisitos marcados (§14). |
| 10 min | Cierre | Contar lo logrado hasta hoy; anticipar S19 (construir) y S20 (presentar). |

## 10. Demostración guiada

El facilitador usa **su propio proyecto de ejemplo** (no el del niño):

1. **Leer requisito 1 (nombre):** "Mi juego se llama X" → marcar **Logrado**.
2. **Requisito 4 (cinco plataformas):** abrir el proyecto, contar en el plano o en Studio → marcar.
3. **Requisito 8 (regla):** mostrar la regla funcionando en Play (10 s) → marcar.
4. **Requisito 9 (pruebas y mejoras):** recordar una prueba y una mejora reales → marcar.
5. **Requisito pendiente:** mostrar uno "en proceso" → se marca **En proceso** y se anota **qué falta** (no se marcar como fallo: es información).
6. **Decidir 1 mejora concreta** para la S19 y escribirla en la ficha "Mi gran mejora".
7. Nombrar el procedimiento: "**checklist → pendientes → plano final**".

## 11. Actividad práctica

Con acompañamiento (el facilitador lee los requisitos si hace falta):

1. Abrir el proyecto en Studio y **recorrerlo en cámara** (solo mirar).
2. Marcar la checklist de los 9 requisitos: **Logrado / En proceso / Falta**.
3. Para cada "En proceso/Falta", anotar en una frase **qué falta** (p. ej. "falta el nombre en el título").
4. Comparar el plano de la S01 con el proyecto actual: señalar qué cambió.

## 12. Reto individual

**Reto: "El plano de mi gran juego"** — dibujar el plano final con:

1. **Nombre definitivo** del juego escrito (o dictado) en la hoja (P1).
2. **Tema** visible en los colores del dibujo (P2).
3. Los elementos, **señalados con su número de requisito**: inicio (3), ≥5 plataformas (4), decoración (5), meta (6), objeto especial (7), regla/interacción (8).
4. Una flecha marcando **la mejora** que hará en la S19 (9) — su "gran mejora".
5. Todo revisado contra la checklist: los requisitos faltantes deben aparecer **señalados en el plano** como "pendiente".

**Variantes:**
- *Más fácil:* colorear el plano de la S01 actualizado con los pendientes marcados en rojo.
- *Desafío:* añadir un segundo tramo o una zona nueva al plano (para construir en la S19).

**Límite:** no se construye en Studio hoy; es **planificar**. La construcción es la sesión 19.

## 13. Ejercicio de exploración

**"El revisor de juegos":** el facilitador muestra (o describe) un Obby con fallas típicas ("no tiene meta", "la estrella es imposible", "no se ve el inicio") y el niño usa la checklist para **detectar qué requisito falta**. 3 casos. Objetivo: internalizar la checklist como herramienta de un diseñador.

## 14. Prueba del resultado

1. **Checklist completa:** los 9 requisitos marcados con estado (Logrado / En proceso / Falta) — no se permite dejar requisitos sin marcar.
2. **Plano final:** con nombre, tema y elementos identificados por número.
3. **Gran mejora:** 1 idea concreta y posible escrita para la S19.
4. Preguntas de verificación:
   - "¿Cuántos requisitos ya tienes?" (esperado: la mayoría)
   - "¿Cuál es tu pendiente más importante?"
   - "¿Qué mejorarás mañana?"

**Criterio de éxito:** checklist íntegra + plano final + 1 mejora definida.

## 15. Errores frecuentes y soluciones

| Problema | Solución |
|---|---|
| "Creo que me falta todo" | Recorrer juntos lo construido (S01–S17): casi siempre hay más Logrado de lo que el niño cree; usar las evidencias de las sesiones. |
| Marca todo como Logrado sin revisar | Requerir **prueba en vivo** de 2 requisitos (ej. la regla en Play) antes de marcar. |
| El plano queda demasiado grande/desordenado | Dividir en 2 hojas o simplificar: 1 dibujo por zona. |
| No sabe qué mejora proponer | Ofrecer opciones: "¿más decoración? ¿una estrella más? ¿un letrero? ¿un salto más fácil?" y elegir él. |
| Quiere empezar a construir ya | "Primero el plan, después el martillo": la sesión 19 es para construir con lo planeado. |
| Duda entre varios nombres | Escribir 3 opciones y votar (el facilitador puede recomendar el más corto). |

## 16. Evidencia de aprendizaje

- Plano del videojuego final con los 9 requisitos identificados.
- Checklist de requisitos completa con estados.
- Ficha "Mi gran mejora" con 1 idea concreta.

## 17. Criterios de evaluación

| Criterio | Logrado | En proceso | Requiere apoyo |
|---|---|---|---|
| Revisa su proyecto y marca los 9 requisitos | | | |
| Identifica qué falta con una frase concreta | | | |
| Define nombre definitivo y tema en el plano | | | |
| Propone 1 mejora posible para la S19 | | | |
| Compara el plano de la S01 con lo actual | | | |

## 18. Preguntas de reflexión

1. "¿Qué te sorprendió ver ya terminado?"
2. "¿Cuál es el requisito más difícil de tu juego y por qué?"
3. "Si solo pudieras mejorar UNA cosa mañana, ¿cuál sería?"

## 19. Actividad opcional de ampliación

- **Nombre con estilo:** probar 3 nombres y elegir el mejor con el facilitador (para el título en la S20).
- **Mapa del jugador:** dibujar con flechas el recorrido ideal del jugador (inicio → estrella → lava → meta).
- Preparar las **capturas** que mostrará en la S20 (con ayuda del adulto; sin datos personales).

## 20. Orientaciones para padres o acompañantes

- Esta sesión es **el puente** entre lo hecho y lo que falta: dedique tiempo a la checklist aunque parezca "solo papel".
- Ayude a leer los requisitos, pero deje al niño marcar los estados y decidir la mejora.
- Si un requisito está en proceso, no lo convierta en fracaso: es la lista de la sesión 19.
- Recuerde: el nombre del juego **nunca** debe contener datos personales del niño.

- **Seguridad:** el proyecto **no se publica** y el curso **no usa Robux ni compras**; el adulto revisa las evidencias antes de compartirlas (ver \`RECURSOS/REQUISITOS_TECNICOS_Y_SEGURIDAD.md\`).

---

**Registro de cambios**
- 25/11/2026 (Fase 3): reescritura completa con las 20 secciones. Se conservaron de la versión anterior: título, módulo, duración, misión, propósito ("planear el videojuego integrador"), materiales, distribución de tiempos, evidencia ("plano del videojuego final") y criterio de observación general. Se añadió la checklist de los 9 requisitos para cumplir la construcción progresiva (hallazgo H-06).
`,vy=`# Sesión 19. Construimos nuestra aventura

**Módulo:** Módulo 7 — Mi gran videojuego
**Duración:** 90 minutos (con pausas y acompañamiento)
**Nivel:** principiante

## 1. Identificación

| Dato | Información |
|---|---|
| Sesión | 19 de 20 |
| Título | Construimos nuestra aventura |
| Módulo | Módulo 7 — Mi gran videojuego |
| Duración | 90 minutos (bloque acompañado, con pausa activa) |
| Tipo de sesión | Construcción + pruebas integradas (todo el repertorio) |
| Prerrequisitos | S18 plano final + checklist + "gran mejora" definida |
| Conceptos nuevos | **Prueba con lista de verificación** y mejora registrada (ciclo consolidado) |
| Requisitos del proyecto | Cierre de **P1–P9** (integración y mejora) |
| Insignia en juego | 🏆 **Maestro del Obby** (evidencia 1 de 2) |

## 2. Nombre de la misión

**"Construimos nuestra aventura."**

## 3. Historia o contexto motivador

Chip junta todas sus herramientas: "Llegó el día: con tu plano en mano, vas a **terminar** tu Obby. No construyas alocadamente: revisa tu lista, haz lo que falta, pruébalo como jugador y registra tu gran mejora. Los verdaderos creadores terminan lo que empiezan — y lo prueban antes de mostrarlo".

## 4. Objetivo de aprendizaje

Integrar escenario, obstáculos e interacción en una versión jugable, probarla con una lista de verificación y registrar al menos una mejora.

## 5. Competencias o habilidades que se desarrollan

- Integración: aplicar todas las herramientas de S02–S17 hacia una meta.
- **Prueba sistemática:** usar la checklist como guía (no improvisar).
- Ciclo probar–mejorar consolidado (S08) con registro.
- Autorregulación: priorizar pendientes del plano (S18).

## 6. Conocimientos previos necesarios

- **S18:** plano final, checklist de los 9 requisitos y "gran mejora" definida.
- Herramientas: Part/Move/Scale/Rotate, Anchored, CanCollide, Color/Material, SpawnLocation (S03–S06).
- Pruebas: Play/Stop, controles, criterio de saltos (S07–S08).
- Código: script con print (S10), Touched + cambio (S11), recogida (S14), condición (S16), repetición (S17).

## 7. Materiales y herramientas

- Computador con Roblox Studio, conexión e internet, mouse y teclado.
- Proyecto propio + plano final y checklist de la S18 (físicos, junto al computador).
- **Lista de verificación de pruebas** (imprimible, ver §12): 10 puntos de comprobación.
- Hoja **"Lo que mejoré"** (antes/después, como en la S08).
- Ficha de seguridad: sin publicación, sin datos personales, revisión adulta.
- Adulto acompañante presente (revisión final obligatoria).

## 8. Conceptos nuevos

| Concepto | Explicación para niños | Analogía |
|---|---|---|
| Versión jugable | El juego completo, de principio a fin | "El pastel listo, antes de decorar la mesa" |
| Lista de verificación | Comprobar punto por punto | "El control del piloto antes de despegar" |
| Mejora registrada | Anotar qué cambió y por qué | "El antes y después de la S08, pero del juego entero" |
| Revisión adulta | El acompañante revisa lo técnico y la seguridad | "El segundo piloto" |

## 9. Desarrollo paso a paso

| Tiempo | Bloque | Acción del facilitador |
|---:|---|---|
| 10 min | Bienvenida | Revisar juntos la checklist de la S18: elegir el primer pendiente. |
| 15 min | Demostración | Modelar: pendiente → construir → probar con la lista → registrar mejora (§10). |
| 20 min | Práctica guiada | El participante completa pendientes con acompañamiento (§11). |
| 5 min | Pausa activa | "Constructores y jugadores": 2 min construir (sentados), 2 min jugar/pararse, alternar; estirar. |
| 20 min | Reto individual | Versión jugable completa + lista de verificación (§12). |
| 10 min | Prueba | Recorrido completo oficial con el facilitador observando (§14). |
| 10 min | Cierre | Registrar la mejora; preparar la presentación de la S20. |

## 10. Demostración guiada

Con el **proyecto de ejemplo** del facilitador:

1. **Elegir un pendiente** de la checklist (p. ej. "falta la meta visible").
2. **Construir:** Part → Scale → Color/Material → Move → **Anchored ✓** (los pasos de siempre, en cadena).
3. **Probar con la lista:** ▶ Play → recorrer → marcar en la lista de verificación el punto correspondiente ("meta visible: ✅").
4. **Detectar falla:** "La meta se ve pero el salto es imposible" → **ajustar** (S08).
5. **Registrar la mejora** en "Lo que mejoré": *antes:* no se podía llegar · *después:* acerqué la plataforma.
6. **■ Stop** y repetir con otro pendiente hasta agotar el bloque.
7. Recordar la regla: "**un pendiente a la vez, probando cada uno**".

## 11. Actividad práctica

Con acompañamiento, siguiendo su checklist de la S18:

1. Tomar el **primer pendiente** (En proceso/Falta).
2. Completarlo en Studio con las herramientas conocidas.
3. Probar con la **lista de verificación de pruebas** (§12) el punto correspondiente.
4. Registrar estado: Logrado / sigue en proceso.
5. Repetir con el siguiente pendiente hasta el tiempo límite.

## 12. Reto individual

**Reto: "Versión jugable completa"** — la lista de verificación de pruebas (marcar Logrado / En proceso / Requiere apoyo):

- [ ] **1.** El juego **arranca** y el personaje aparece en el inicio (SpawnLocation).
- [ ] **2.** Se ven **cinco o más** plataformas/obstáculos.
- [ ] **3.** Hay una **meta visible** desde la ruta.
- [ ] **4.** La **decoración** coherente con el tema está presente.
- [ ] **5.** El **objeto especial/estrella** está colocado y es alcanzable.
- [ ] **6.** La **recogida** funciona: la moneda/estrella desaparece al tocarla (S14).
- [ ] **7.** La **regla** funciona: la lava devuelve al inicio (S16).
- [ ] **8.** El **efecto repetido** sigue funcionando sin romper nada (S17).
- [ ] **9.** El circuito se puede **recorrer de principio a fin** (con ayuda si hace falta).
- [ ] **10.** Se realizó **al menos una mejora** y se registró en "Lo que mejoré".

**Variantes:**
- *Más fácil:* completar 6 de 10 puntos como mínimo; el resto queda "En proceso" y se retoma antes de la S20.
- *Desafío:* completar los 10 + limpiar piezas sueltas o repetidas del escenario.

**Límite de tiempo:** si no alcanza, se priorizan los puntos 1, 3, 6, 7 y 9 (los que hacen el juego "juable").

## 13. Ejercicio de exploración

**"El jugador mudo":** el facilitador recorre el juego **sin hablar** (el niño observa en silencio): si el facilitador se confunde, tropieza o no entiende algo, el niño debe **detectar el punto de la lista** que falla y anotarlo. Después se revisa juntos. Objetivo: descubrir fallas que el creador ya no ve (ceguera del creador).

## 14. Prueba del resultado

1. **Recorrido oficial:** ▶ Play → de principio a fin, con el facilitador siguiendo la lista de verificación en vivo.
2. Marcar cada punto: Logrado / En proceso / Requiere apoyo (con observaciones concretas).
3. **Confirmar la mejora** registrada en "Lo que mejoré" (antes/después).
4. **■ Stop** → Output sin errores rojos; proyecto **guardado** (no publicado).
5. Preguntas de verificación:
   - "¿Cuál fue tu mejora y cómo la probaste?"
   - "¿Qué punto queda en proceso para mañana?" (si aplica)

**Criterio de éxito:** recorrido completo posible + lista íntegra + al menos 1 mejora registrada (**P9 cumplido**).

## 15. Errores frecuentes y soluciones

| Problema | Solución |
|---|---|
| "Ya no sé qué falta" | Volver a la checklist de la S18 y a la lista de pruebas de §12; marcar lo que sí se cumple. |
| Construye cosas nuevas en vez de terminar pendientes | Regla: **1 pendiente a la vez**; las ideas nuevas se anotan para después del curso. |
| Al integrar, rompió algo (p. ej. borró la lava) | Ctrl+Z; usar Explorer para buscar piezas por nombre (\`Lava\`, \`Moneda\`, \`Estrella\`). |
| El juego tiene errores rojos en Output | Revisar los scripts conocidos comparando con las plantillas (S11, S14, S16, S17). |
| La recogida o la regla dejaron de funcionar | Verificar que los scripts siguen **dentro** de sus piezas y que las piezas siguen en Workspace. |
| No alcanza el tiempo | Priorizar los puntos 1, 3, 6, 7, 9; el resto se retoma en la S20 antes de presentar. |
| Quiere publicar | Recordar la regla del curso: **no se publica**; la presentación es privada (S20). |

## 16. Evidencia de aprendizaje

- Versión jugable del proyecto (demonstración en vivo).
- **Lista de verificación de pruebas** completa con estados.
- Registro "Lo que mejoré" con al menos 1 mejora (antes/después).

## 17. Criterios de evaluación

| Criterio | Logrado | En proceso | Requiere apoyo |
|---|---|---|---|
| Completó pendientes de su checklist | | | |
| Recorre el juego de principio a fin | | | |
| La recogida y la regla funcionan en Play | | | |
| Registró al menos una mejora | | | |
| Su proyecto está guardado y sin publicar | | | |

## 18. Preguntas de reflexión

1. "¿Qué fue lo más difícil de terminar y cómo lo resolviste?"
2. "¿Qué mejora hiciste y cómo sabes que funcionó?"
3. "¿Qué le contarías a alguien que vaya a jugar tu juego mañana?"

## 19. Actividad opcional de ampliación

- **Limpieza de escenario:** borrar piezas de prueba sueltas (Supr) y ordenar nombres en Explorer.
- **Pulido:** añadir 2–3 toques de decoración (S05) sin tocar lo que ya funciona.
- **Ensayo de presentación:** contar en 1 minuto qué creó y qué mejoró (calienta para la S20).

## 20. Orientaciones para padres o acompañantes

- Acompañe la lista de verificación punto por punto: es la evidencia central de **P9**.
- Si algo queda "En proceso", regístrelo así (no forzar a terminar todo): la evaluación es formativa.
- Realice la **revisión adulta** final: contenido, ausencia de datos personales y configuración de privacidad.
- No publicar el juego ni compartirlo con desconocidos; el curso **no usa Robux ni compras** (ver \`RECURSOS/REQUISITOS_TECNICOS_Y_SEGURIDAD.md\`).
- Guarde el proyecto y las hojas: serán el material de la presentación de la S20.

---

**Registro de cambios**
- 25/11/2026 (Fase 3): reescritura completa con las 20 secciones. Se conservaron de la versión anterior: título, módulo, duración, misión, propósito ("integrar y probar el videojuego"), materiales, distribución de tiempos, evidencia ("versión de prueba del proyecto") y criterio de observación general. Se añadió la lista de verificación de pruebas y el registro de mejoras (P9).
`,gy=`# Sesión 20. Mi videojuego está listo

**Módulo:** Módulo 7 — Mi gran videojuego
**Duración:** 90 minutos (con pausas y acompañamiento)
**Nivel:** principiante

## 1. Identificación

| Dato | Información |
|---|---|
| Sesión | 20 de 20 |
| Título | Mi videojuego está listo |
| Módulo | Módulo 7 — Mi gran videojuego |
| Duración | 90 minutos (bloque acompañado, con pausa activa) |
| Tipo de sesión | Presentación privada + reflexión (cierre del curso) |
| Prerrequisitos | S19 versión jugable con lista de verificación y mejora registrada |
| Conceptos nuevos | **Comunicar decisiones de diseño** y reflexionar sobre el proceso |
| Requisitos del proyecto | Cierre de **P9** (presentación) y revisión final de P1–P9 |
| Insignia en juego | 🏆 **Maestro del Obby** (entrega final) |

## 2. Nombre de la misión

**"Mi videojuego está listo."**

## 3. Historia o contexto motivador

Chip ordena el escenario y pone una alfombra: "Es el momento de mostrárselo a alguien de confianza. Un creador no solo construye: también **cuenta qué hizo, por qué lo hizo y qué mejoraría**. Hoy presentarás tu Obby en privado, como un profesional — y recibirás tu última insignia: 🏆 *Maestro del Obby*".

## 4. Objetivo de aprendizaje

Presentar el videojuego en entorno privado, explicando una decisión de diseño y una mejora realizada, y reflexionar sobre el proceso de creación.

## 5. Competencias o habilidades que se desarrollan

- **Comunicación:** explicar un proceso creativo con palabras propias.
- Metacognición: qué aprendí, qué fue difícil, qué haría distinto.
- Evaluación de pares: mirar el juego de otro con preguntas de diseñador.
- Cierre del arco: de la idea (S01) a la presentación (S20).

## 6. Conocimientos previos necesarios

- **S19:** versión jugable, lista de verificación y mejora registrada.
- **S18:** plano final con los 9 requisitos.
- Las 4 preguntas del curso: ¿qué creé? · ¿qué decidí? · ¿qué mejoré? · ¿qué seguiría?

## 7. Materiales y herramientas

- Computador con Roblox Studio, proyecto terminado y **guardado**.
- Plano final (S18), checklist (S18–S19) y hoja "Lo que mejoré" (S19).
- **Guion de presentación de 4 frases** (imprimible, ver §12).
- Audiencia: facilitador + acompañante adulto (presencial o por videollamada con la familia).
- Ficha de seguridad final: revisión adulta, sin publicación, sin datos personales.
- Insignia 🏆 (material simbólico del curso).

## 8. Conceptos nuevos

| Concepto | Explicación para niños | Analogía |
|---|---|---|
| Presentar | Mostrar el juego y contarlo a otros | "Abrir las puertas del museo" |
| Decisión de diseño | Una elección propia (color, dificultad, ubicación) y su porqué | "Por qué puse la estrella ahí" |
| Mejora | Un cambio real que hizo el juego mejor | "Mi antes y después" |
| Reflexión | Pensar en lo aprendido | "El diario del creador" |

## 9. Desarrollo paso a paso

| Tiempo | Bloque | Acción del facilitador |
|---:|---|---|
| 10 min | Bienvenida | Repasar el recorrido del curso (de la S01 a hoy) con las insignias conseguidas. |
| 15 min | Preparación | Armar el guion de 4 frases con el facilitador (§10). |
| 20 min | **Presentación** | Cada participante presenta en privado su Obby (§11–§12). |
| 5 min | Pausa activa | Celebración: saltos de celebración, estiramientos, descanso visual. |
| 15 min | Reflexión | Preguntas de reflexión y autoevaluación infantil (§18). |
| 10 min | Cierre | Entrega de la insignia 🏆; orientaciones finales a familias (§20). |
| 10 min | Reserva | Tiempo extra para imprevistos o para quien necesite más apoyo. |

## 10. Demostración guiada

El facilitador modela primero con **su propio juego** (2 minutos):

1. **Abrir el juego** en ▶ Play y saludar: "Bienvenidos a [nombre del juego]".
2. **Contar el tema** (1 frase): "Mi juego transcurre en…".
3. **Mostrar la decisión:** "Puse la estrella en alto **porque** quería que fuera un reto" (§12, frase 3).
4. **Mostrar la mejora:** "Antes el salto era imposible; **mejoré** acercando la plataforma" (mostrar hoja "Lo que mejoré").
5. **Decir el cierre:** "Lo que haría distinto sería…".
6. Explicar el formato al grupo: **4 frases + jugar un tramo**, y que la audiencia hará 1 pregunta del guion de diseñador.

## 11. Actividad práctica (presentación)

Cada participante, con su audiencia adulta:

1. **Abrir su proyecto** (guardado, sin publicar).
2. **▶ Play** y decir el nombre del juego.
3. Decuir su **guion de 4 frases** (§12).
4. **Jugar un tramo** breve mostrando: inicio, un obstáculo, la estrella y la meta.
5. Responder **1 pregunta** de la audiencia (opciones en §12).
6. ■ **Stop** → guardar.

El facilitador registra la observación (instrumento: guía de observación de la Fase 5).

## 12. Reto individual

**Reto: "Mi gran presentación"** — guion de 4 frases (el facilitador ayuda a redactarla si hace falta):

1. "Mi juego se llama ______ y es sobre ______."
2. "Lo más difícil que construí fue ______."
3. "Una decisión que tomé fue ______, porque ______."
4. "Mi gran mejora fue ______; ahora ______."

**Preguntas de la audiencia (elegir 1):**
- "¿Por qué elegiste ese tema?"
- "¿Dónde está escondida la estrella?"
- "¿Qué pasa si tocas la lava?"
- "¿Qué le cambiarías a tu juego?"

**Variantes:**
- *Más fácil:* decir solo las frases 1 y 3 con apoyo; el facilitador completa las demás.
- *Desafío:* presentar el plano de papel junto al juego y explicar las diferencias.

**Límite:** presentación de 3–5 minutos; no se exige lectura fluida (puede leer o usar notas).

## 13. Ejercicio de exploración

**"Pregunta de diseñador":** en parejas (o con el facilitador), cada uno hace **una pregunta** de la lista §12 al otro y responde. Si no hay pareja, el facilitador hace de diseñador. Objetivo: terminar el curso **mirando los juegos de otros** — hábito de comunidad, sin contacto con desconocidos (solo dentro del espacio supervisado del curso).

## 14. Prueba del resultado

1. **Presentación completa** (4 frases + tramo jugado) ante la audiencia adulta.
2. **Checklist final de P1–P9** revisada con el facilitador (la de la S19, actualizada).
3. **Reflexión oral** respondiendo al menos 2 de las preguntas de §18.
4. Proyecto **guardado** y sin publicar; evidencias recolectadas (plano, checklists, "Lo que mejoré").

**Criterio de éxito:** presenta, explica 1 decisión y 1 mejora, y responde la reflexión. **Todos los requisitos del proyecto quedan cerrados o registrados honestamente** (Logrado / En proceso / Requiere apoyo).

## 15. Errores frecuentes y soluciones

| Problema | Solución |
|---|---|
| El niño no quiere hablar | Permitir presentar **señalando** o con el guion escrito; también vale mostrar mientras el facilitador narra. Es evaluación formativa, no oratoria. |
| Se olvida del guion | Dejar la hoja visible y leer solo las frases que cuesten. |
| El juego tiene un fallo al presentar | Normalizar: "los creadores arreglan en vivo"; aplicar Ctrl+Z/ajuste rápido o explicar el fallo como "próxima mejora". |
| Se compara con otros | Recordar el criterio del curso: **progreso individual**, no competencia. |
| No alcanza el tiempo | Priorizar las frases 1 y 3 + 1 tramo; la reflexión puede ser posterior con la familia. |
| Pide publicar el juego | Recordar la regla: en este curso **no se publica**; se puede mostrar en privado. |
| Faltan evidencias de sesiones anteriores | Reconstruir con el facilitador a partir de lo que quede (capturas, dibujos, memoria); registrar lo que haya. |

## 16. Evidencia de aprendizaje

- Proyecto final presentado en entorno privado (demostración + guion).
- Checklist final P1–P9 con estados.
- Reflexión oral (o señalada) respondiendo las preguntas de cierre.
- Insignia 🏆 **Maestro del Obby** entregada.

## 17. Criterios de evaluación

| Criterio | Logrado | En proceso | Requiere apoyo |
|---|---|---|---|
| Presenta su juego con el nombre y tema | | | |
| Explica 1 decisión de diseño y su razón | | | |
| Explica 1 mejora realizada (antes/después) | | | |
| Responde la reflexión de cierre | | | |
| Revisa con honestidad su checklist final | | | |

## 18. Preguntas de reflexión

1. "¿Qué fue lo más divertido de crear tu juego?"
2. "¿Qué fue lo más difícil y cómo lo resolviste?"
3. "Si pudieras jugar otra sesión, ¿qué le agregarías?"
4. "¿Qué aprendiste sobre cómo piensan los creadores de videojuegos?"

**Autoevaluación infantil (con caritas 😊 😐 😕):**
- Me gustó crear mi videojuego.
- Pude probar y arreglar cosas cuando fallaban.
- Explico qué hace mi juego.
- Quiero seguir creando.

## 19. Actividad opcional de ampliación

- **Guardar para el futuro:** organizar con el adulto una carpeta con el proyecto, el plano y las hojas del curso.
- **Siguiente reto:** inventar en papel un juego **diferente** del Obby (semilla para futuros cursos).
- **Mensaje a Chip:** dibujar o dictar una despedida del personaje guía para el portafolio.

## 20. Orientaciones para padres o acompañantes

- Sea la audiencia respetuosa: pregunte con la lista de §12 y valore el esfuerzo, no la perfección.
- Evite comparar con otros niños o exigir un juego "más grande".
- Revise la configuración de privacidad y **no publique** el juego en nombre del niño; el curso **no usa Robux ni compras** (ver \`RECURSOS/REQUISITOS_TECNICOS_Y_SEGURIDAD.md\`).
- Conserve las evidencias **sin datos personales** (nombres completos, rostros, escuela).
- Cierre del curso: entregar la insignia 🏆 y celebrar el proceso; el niño ha completado las 20 sesiones y los 9 requisitos del proyecto.

---

**Registro de cambios**
- 25/11/2026 (Fase 3): reescritura completa con las 20 secciones. Se conservaron de la versión anterior: título, módulo, duración, misión, propósito ("presentar y reflexionar sobre el videojuego"), materiales, distribución de tiempos, evidencia ("proyecto final y reflexión oral") y criterio de observación general. Se añadió el guion de 4 frases, la presentación privada y la autoevaluación infantil.
`,by={1:"Conozco mi herramienta",2:"Conozco mi herramienta",3:"Conozco mi herramienta",4:"Construyo mi mundo",5:"Construyo mi mundo",6:"Construyo mi mundo",7:"Pruebo y mejoro",8:"Pruebo y mejoro",9:"Aprendo a dar instrucciones",10:"Aprendo a dar instrucciones",11:"Aprendo a dar instrucciones",12:"Objetos mágicos",13:"Objetos mágicos",14:"Objetos mágicos",15:"Retos y reglas",16:"Retos y reglas",17:"Retos y reglas",18:"Mi gran videojuego",19:"Mi gran videojuego",20:"Mi gran videojuego"},hy=[["idea","🎨","Creador de ideas",1],["explorer","🔍","Explorador",2],["builder","🧱","Constructor",6],["tester","🏃","Probador",8],["coder","💻","Programador novato",10],["star","⭐","Cazador de estrellas",13],["rules","🛡","Guardián de reglas",17],["master","🏆","Maestro del Obby",20]].map(([u,r,d,c])=>({key:u,icon:r,name:d,session:c}));function yy(u,r){var O,E,M,T,C,z,N;const d=((O=r.match(/^# Sesión \d+\. (.+)$/m))==null?void 0:O[1])??`Sesión ${u}`,c=((M=(E=r.match(/## 2\. Nombre de la misión\n\n([^\n]+)/))==null?void 0:E[1])==null?void 0:M.replaceAll("**",""))??"",f=((C=(T=r.match(/## 4\. Objetivo de aprendizaje\n\n([\s\S]*?)(?=\n## )/))==null?void 0:T[1])==null?void 0:C.trim())??"",v=((N=(z=r.match(/## 8\. Conceptos nuevos\n\n([\s\S]*?)(?=\n## )/))==null?void 0:z[1])==null?void 0:N.trim())??"";return{id:u,title:d,module:by[u],mission:c,objective:f,concepts:v,markdown:r}}const Sy=Object.assign({"../MODULOS/SESION_01.md":$h,"../MODULOS/SESION_02.md":Fh,"../MODULOS/SESION_03.md":Wh,"../MODULOS/SESION_04.md":ey,"../MODULOS/SESION_05.md":ay,"../MODULOS/SESION_06.md":ny,"../MODULOS/SESION_07.md":ly,"../MODULOS/SESION_08.md":ty,"../MODULOS/SESION_09.md":oy,"../MODULOS/SESION_10.md":iy,"../MODULOS/SESION_11.md":ry,"../MODULOS/SESION_12.md":cy,"../MODULOS/SESION_13.md":sy,"../MODULOS/SESION_14.md":uy,"../MODULOS/SESION_15.md":dy,"../MODULOS/SESION_16.md":py,"../MODULOS/SESION_17.md":fy,"../MODULOS/SESION_18.md":my,"../MODULOS/SESION_19.md":vy,"../MODULOS/SESION_20.md":gy}),Ey=Array.from({length:20},(u,r)=>{const d=r+1,c=`SESION_${String(d).padStart(2,"0")}.md`,f=Sy[`../MODULOS/${c}`]??"";return f?yy(d,f):{id:d,title:`Sesión ${d}`,module:"",mission:"",objective:"",concepts:"",markdown:""}}),tv={sessions:Ey,badges:hy},ov="chip-learners-local",iv="chip-progress-local";function rv(u,r){try{return JSON.parse(localStorage.getItem(u))??r}catch{return r}}function Pm(u,r){localStorage.setItem(u,JSON.stringify(r))}function $i(){return rv(ov,[])}function Vm(){return rv(iv,{})}async function Zm(u,r={}){const d=r.method||"GET",c=r.body?JSON.parse(r.body):{};if(u==="/course")return tv;if(u==="/learners"&&d==="GET")return{learners:$i()};if(u==="/learners"&&d==="POST"){const O=String(c.nickname??"").trim().slice(0,24);if(!O||/[<>]/.test(O))throw new Error("Escribe un apodo sencillo.");const E=$i();if(E.some(T=>T.nickname===O))throw new Error("Ese apodo ya está en uso.");const M={id:Date.now(),nickname:O,createdAt:new Date().toISOString()};return Pm(ov,[...E,M]),{learner:M,progress:[]}}const f=u.match(/^\/learners\/(\d+)$/);if(f&&d==="GET"){const O=$i().find(E=>String(E.id)===f[1]);if(!O)throw new Error("No encontramos ese explorador.");return{learner:O,progress:Vm()[O.id]||[]}}const v=u.match(/^\/learners\/(\d+)\/progress\/(\d+)$/);if(v&&d==="PUT"){const O=Number(v[1]),E=Number(v[2]),M=["todo","doing","done"].includes(c.status)?c.status:"todo";if(!$i().some(P=>P.id===O)||E<1||E>20)throw new Error("No encontramos esa misión.");const T=Vm(),C=T[O]||[],z=C.findIndex(P=>P.sessionId===E),N={sessionId:E,status:M,note:String(c.note??"").slice(0,240),updatedAt:new Date().toISOString()};return z>=0?C[z]=N:C.push(N),T[O]=C,Pm(iv,T),{progress:C}}throw new Error("No pudimos guardar el cambio.")}const jy="http://localhost:3001/api",Cy=["localhost","127.0.0.1","[::1]"].includes(window.location.hostname);let nr=!Cy;const zy=tv.sessions;async function Tn(u,r){if(nr)return Zm(u,r);try{const d=await fetch(`${jy}${u}`,{headers:{"Content-Type":"application/json"},...r}),c=await d.json();if(!d.ok)throw new Error(c.error||"No pudimos guardar el cambio.");return c}catch(d){if(d instanceof TypeError)return nr=!0,Zm(u,r);throw d}}function Xm(u=[],r=[]){const d=new Map;return[...u,...r].forEach(c=>{const f=d.get(c.sessionId);if(!f){d.set(c.sessionId,{...c});return}const v=f.status==="done"||c.status==="done";d.set(c.sessionId,{...f,...c,status:v?"done":c.status||f.status,note:c.note||f.note||""})}),[...d.values()].sort((c,f)=>c.sessionId-f.sessionId)}function qy(){const[u,r]=Sa.useState({sessions:[],badges:[]}),[d,c]=Sa.useState([]),[f,v]=Sa.useState(()=>JSON.parse(localStorage.getItem("chip-learner")||"null")),[O,E]=Sa.useState([]),[M,T]=Sa.useState(1),[C,z]=Sa.useState("missions"),[N,P]=Sa.useState(""),[Z,pe]=Sa.useState(!1),[fe,De]=Sa.useState(!1),[Qe,Ne]=Sa.useState(""),[la,fa]=Sa.useState(!0);Sa.useEffect(()=>{Promise.all([Tn("/course"),Tn("/learners")]).then(([U,V])=>{r(U),c(V.learners),f&&Tn(`/learners/${f.id}`).then(F=>E(F.progress))}).catch(()=>Ne("No pudimos cargar el curso. Recarga la página para intentarlo de nuevo.")).finally(()=>fa(!1))},[]);const Re=u.sessions.length?u.sessions:zy,K=Re.find(U=>U.id===M)||Re[0],oe=O.filter(U=>U.status==="done").length,ta=Math.round(oe/20*100),oa=U=>{var V;return((V=O.find(F=>F.sessionId===U))==null?void 0:V.status)||"todo"},ia=u.badges.filter(U=>oe>=U.session),ra=Sa.useMemo(()=>Re.reduce((U,V)=>{var F;return(U[F=V.module]||(U[F]=[])).push(V),U},{}),[Re]);async function ka(U){if(U.preventDefault(),!N.trim())return Ne("Escribe un apodo para tu explorador.");try{const V=await Tn("/learners",{method:"POST",body:JSON.stringify({nickname:N})});v(V.learner),E([]),localStorage.setItem("chip-learner",JSON.stringify(V.learner)),Ne("¡Tu mapa está listo!")}catch(V){Ne(V.message)}}async function Ka(U){const V=await Tn(`/learners/${U.id}`);v(V.learner),E(V.progress),localStorage.setItem("chip-learner",JSON.stringify(V.learner))}async function Ue(U){if(!f)return Ne("Primero crea tu explorador.");try{const V=await Tn(`/learners/${f.id}/progress/${K.id}`,{method:"PUT",body:JSON.stringify({status:U})});E(V.progress),Ne(U==="done"?"¡Misión guardada! Chip está orgulloso.":"Guardamos tu misión para continuar después.")}catch(V){Ne(V.message)}}async function L(){const U={};for(let ne=0;ne<localStorage.length;ne++){const g=localStorage.key(ne);U[g]=localStorage.getItem(g)}const V={exportado:new Date().toISOString(),version:2,learner:f||JSON.parse(localStorage.getItem("chip-learner")||"null"),nickname:N||(f==null?void 0:f.nickname)||"",progress:O,done:oe,percent:ta,selected:M,view:C,almacen:U},F=new Blob([JSON.stringify(V,null,2)],{type:"application/json"}),Xe=URL.createObjectURL(F),ke=document.createElement("a");ke.href=Xe,ke.download=`chip-obby-progreso-${((f==null?void 0:f.nickname)||"explorador").replace(/[^a-z0-9]/gi,"_")}.json`,document.body.appendChild(ke),ke.click(),document.body.removeChild(ke),URL.revokeObjectURL(Xe),Ne("Progreso exportado a archivo JSON.")}async function X(U){var Xe;const V=(Xe=U.target.files)==null?void 0:Xe[0];if(!V)return;const F=new FileReader;F.onload=ke=>{try{const ne=JSON.parse(ke.target.result);if(!ne.learner||!Array.isArray(ne.progress))throw new Error("Archivo no válido.");const g=JSON.parse(localStorage.getItem("chip-progress-local")||"{}"),_=JSON.parse(localStorage.getItem("chip-learners-local")||"[]"),Q=ne.almacen||ne.localStorage||{};if(Object.entries(Q).forEach(([H,$])=>{H&&H.startsWith("chip-")&&localStorage.setItem(H,$)}),localStorage.setItem("chip-learner",JSON.stringify(ne.learner)),nr){const H=JSON.parse(localStorage.getItem("chip-progress-local")||"{}");new Set([...Object.keys(H),...Object.keys(g),ne.learner.id]).forEach(le=>{H[le]=Xm(g[le]||[],H[le]||[])}),H[ne.learner.id]=Xm(H[ne.learner.id]||[],ne.progress),localStorage.setItem("chip-progress-local",JSON.stringify(H));const W=JSON.parse(localStorage.getItem("chip-learners-local")||"[]");_.forEach(le=>{W.some(G=>G.id===le.id)||W.push(le)}),W.some(le=>le.id===ne.learner.id)||W.push(ne.learner),localStorage.setItem("chip-learners-local",JSON.stringify(W))}else{const H=$=>ne.progress.forEach(W=>{Tn(`/learners/${$}/progress/${W.sessionId}`,{method:"PUT",body:JSON.stringify({status:W.status,note:W.note||""})}).catch(()=>{})});d.some($=>$.id===ne.learner.id)?H(ne.learner.id):Tn("/learners",{method:"POST",body:JSON.stringify({nickname:ne.learner.nickname})}).then($=>{localStorage.setItem("chip-learner",JSON.stringify($.learner)),v($.learner),H($.learner.id)}).catch(()=>H(ne.learner.id))}v(ne.learner),P(ne.nickname||ne.learner.nickname||""),E(ne.progress),Number.isInteger(ne.selected)&&ne.selected>=1&&ne.selected<=20&&T(ne.selected),ne.view&&z(ne.view),Tn("/learners").then(H=>c(H.learners)).catch(()=>{}),De(!1),Ne("¡Listo! Restauramos tu apodo, tus misiones y todos tus ajustes: no se perdió nada.")}catch(ne){Ne("No se pudo importar: "+ne.message)}},F.readAsText(V),U.target.value=""}return la?b.createElement("div",{className:"splash"},b.createElement("div",{className:"chip"},"🤖"),b.createElement("h1",null,"Preparando tu aventura…")):b.createElement("div",{className:"app-shell"},b.createElement("header",{className:"topbar"},b.createElement("button",{className:"brand",onClick:()=>z("missions")},b.createElement("span",{className:"brand-mark"},"✦"),b.createElement("span",null,"Chip ",b.createElement("b",null,"Obby"))),b.createElement("div",{className:"top-actions"},b.createElement("span",{className:"save-dot"},"● Guardado en tu navegador"),b.createElement("button",{className:"config-link",onClick:()=>De(!0)},"⚙️ Configuración"),b.createElement("button",{className:"adult-link",onClick:()=>pe(!Z)},Z?"Volver a misiones":"Zona de adulto"))),Z?b.createElement(Ny,{learners:d,chooseLearner:Ka,active:f,progress:O,course:u}):b.createElement(b.Fragment,null,f?b.createElement(b.Fragment,null,b.createElement("main",{className:"layout"},b.createElement("aside",{className:"sidebar"},b.createElement("div",{className:"profile"},b.createElement("div",{className:"avatar"},"🤖"),b.createElement("div",null,b.createElement("strong",null,f.nickname),b.createElement("small",null,"Explorador/a"))),b.createElement("div",{className:"progress-box"},b.createElement("div",{className:"progress-label"},b.createElement("span",null,"Mi aventura"),b.createElement("b",null,ta,"%")),b.createElement("div",{className:"progress-track"},b.createElement("i",{style:{width:`${ta}%`}})),b.createElement("small",null,oe," de 20 misiones completadas")),b.createElement("nav",{className:"nav"},b.createElement("button",{className:C==="missions"?"active":"",onClick:()=>z("missions")},"🧭 Mis misiones"),b.createElement("button",{className:C==="badges"?"active":"",onClick:()=>z("badges")},"🏅 Mis insignias ",b.createElement("span",null,ia.length,"/8")),b.createElement("button",{className:C==="map"?"active":"",onClick:()=>z("map")},"🗺️ Mi mapa")),b.createElement("div",{className:"chip-tip"},b.createElement("span",null,"💡"),b.createElement("p",null,b.createElement("b",null,"Consejo de Chip"),b.createElement("br",null),"No tienes que terminar todo hoy. ¡Cada pequeño paso cuenta!"))),C==="missions"&&b.createElement(Ry,{sessions:Re,grouped:ra,current:K,selected:M,setSelected:T,statusOf:oa,mark:Ue,message:Qe,setMessage:Ne}),C==="badges"&&b.createElement(Oy,{badges:u.badges,earned:ia,done:oe}),C==="map"&&b.createElement(Ay,{sessions:Re,statusOf:oa,setSelected:T,setView:z}))):b.createElement(Ty,{nickname:N,setNickname:P,createLearner:ka,learners:d,chooseLearner:Ka})),fe&&b.createElement(xy,{onExport:L,onImport:X,onClose:()=>De(!1),learner:f,progress:O,nickname:N,done:oe,percent:ta}))}function Ty({nickname:u,setNickname:r,createLearner:d,learners:c,chooseLearner:f}){return b.createElement("main",{className:"welcome"},b.createElement("section",{className:"welcome-copy"},b.createElement("div",{className:"eyebrow"},"Una aventura para crear"),b.createElement("h1",null,"Tu idea puede",b.createElement("br",null),b.createElement("em",null,"convertirse")," en juego."),b.createElement("p",null,"Construye tu propio Obby con Chip: crea plataformas, supera retos y aprende a dar instrucciones a Roblox."),b.createElement("div",{className:"welcome-steps"},b.createElement("span",null,b.createElement("b",null,"01")," Imagina"),b.createElement("span",null,b.createElement("b",null,"02")," Construye"),b.createElement("span",null,b.createElement("b",null,"03")," Juega"))),b.createElement("section",{className:"login-card"},b.createElement("div",{className:"orbit"},"✦"),b.createElement("div",{className:"chip-large"},"🤖"),b.createElement("h2",null,"¡Hola, creador!"),b.createElement("p",null,"Elige un apodo para guardar tu aventura."),b.createElement("form",{onSubmit:d},b.createElement("label",{htmlFor:"nickname"},"Mi apodo"),b.createElement("input",{id:"nickname",value:u,onChange:v=>r(v.target.value),placeholder:"Ej. Súper Constructor",maxLength:"24",autoFocus:!0}),b.createElement("button",{className:"primary wide"},"Comenzar aventura ",b.createElement("span",null,"↗"))),b.createElement("small",null,"Usa un apodo. No escribas tu nombre completo."),c.length>0&&b.createElement("div",{className:"returning"},b.createElement("b",null,"¿Ya tienes una aventura?"),c.slice(0,4).map(v=>b.createElement("button",{key:v.id,onClick:()=>f(v)},"Continuar como ",v.nickname)))))}function Ry({sessions:u,grouped:r,current:d,selected:c,setSelected:f,statusOf:v,mark:O,message:E,setMessage:M}){var T;return b.createElement("section",{className:"content"},b.createElement("div",{className:"page-heading"},b.createElement("div",null,b.createElement("div",{className:"eyebrow"},"Tu camino de creador"),b.createElement("h1",null,"Mis misiones")),b.createElement("span",{className:"session-count"},c," ",b.createElement("small",null,"/ 20"))),b.createElement("div",{className:"mission-grid"},b.createElement("div",{className:"mission-list"},Object.entries(r).map(([C,z],N)=>b.createElement("div",{className:"module-group",key:C},b.createElement("h3",null,b.createElement("span",{className:"module-number"},"0",N+1),C),z.map(P=>{var Z;return b.createElement("button",{key:P.id,className:`mission-row ${c===P.id?"selected":""}`,onClick:()=>f(P.id)},b.createElement("span",{className:`mission-status ${v(P.id)}`},v(P.id)==="done"?"✓":P.id),b.createElement("span",null,b.createElement("b",null,P.title),b.createElement("small",null,(Z=P.mission)==null?void 0:Z.replaceAll("**",""))),b.createElement("i",null,v(P.id)==="done"?"Listo":"›"))})))),b.createElement("article",{className:"mission-detail"},b.createElement("div",{className:"detail-top"},b.createElement("span",{className:"mission-tag"},"MISIÓN ",String(d.id).padStart(2,"0")),b.createElement("span",{className:"module-tag"},d.module)),b.createElement("h2",null,d.title),b.createElement("p",{className:"mission-line"},(T=d.mission)==null?void 0:T.replaceAll("**","")),b.createElement("div",{className:"chip-speech"},b.createElement("div",{className:"mini-chip"},"🤖"),b.createElement("p",null,"“",d.objective||"Hoy vamos a construir algo nuevo para tu aventura.","”")),b.createElement("div",{className:"detail-section"},b.createElement("h4",null,"Lo que aprenderás"),b.createElement("p",null,d.objective)),b.createElement("div",{className:"detail-section"},b.createElement("h4",null,"Palabras mágicas"),b.createElement("div",{className:"concepts",dangerouslySetInnerHTML:{__html:ge.parse(d.concepts||"Explorar · Construir · Probar")}})),b.createElement("details",{className:"full-guide"},b.createElement("summary",null,"📖 Abrir la guía completa de esta misión"),b.createElement("div",{className:"guia-imagen-contenedor"},b.createElement("img",{src:`imagenes-misiones/mision-${String(d.id).padStart(2,"0")}.webp`,alt:`Ilustración de la misión ${d.id}`,className:"guia-imagen"})),b.createElement("div",{className:"guia-texto",dangerouslySetInnerHTML:{__html:ge.parse(d.markdown||"")}})),b.createElement("div",{className:"detail-actions"},b.createElement("button",{className:"secondary",onClick:()=>O("doing")},"Empezar misión"),b.createElement("button",{className:"primary",onClick:()=>O("done")},"Marcar como lista ",b.createElement("span",null,"✓"))),E&&b.createElement("button",{className:"toast",onClick:()=>M("")},E))))}function Oy({badges:u,earned:r,done:d}){return b.createElement("section",{className:"content"},b.createElement("div",{className:"page-heading"},b.createElement("div",null,b.createElement("div",{className:"eyebrow"},"Pequeñas victorias"),b.createElement("h1",null,"Mis insignias")),b.createElement("span",{className:"session-count"},r.length," ",b.createElement("small",null,"/ 8"))),b.createElement("div",{className:"badge-intro"},"Cada insignia aparece cuando completas una parte importante de tu aventura. ¡Sigue construyendo!"),b.createElement("div",{className:"badge-grid"},u.map(c=>b.createElement("div",{className:`badge-card ${d>=c.session?"earned":""}`,key:c.key},b.createElement("div",{className:"badge-icon"},c.icon),b.createElement("b",null,c.name),b.createElement("small",null,d>=c.session?"¡La ganaste!":`Misión ${c.session}`)))))}function Ay({sessions:u,statusOf:r,setSelected:d,setView:c}){return b.createElement("section",{className:"content"},b.createElement("div",{className:"page-heading"},b.createElement("div",null,b.createElement("div",{className:"eyebrow"},"De la idea al juego"),b.createElement("h1",null,"Mi mapa"))),b.createElement("div",{className:"map-card"},b.createElement("div",{className:"map-path"},u.map((f,v)=>b.createElement("button",{key:f.id,className:`map-node ${r(f.id)}`,onClick:()=>{d(f.id),c("missions")}},b.createElement("span",null,r(f.id)==="done"?"✓":f.id),b.createElement("small",null,v===0?"Empieza aquí":f.id===20?"Gran final":`Misión ${f.id}`))))))}function Ny({learners:u,chooseLearner:r,active:d,progress:c,course:f}){const v=c.filter(O=>O.status==="done").length;return b.createElement("main",{className:"adult-panel"},b.createElement("div",{className:"page-heading"},b.createElement("div",null,b.createElement("div",{className:"eyebrow"},"Acompañamiento adulto"),b.createElement("h1",null,"Seguimiento del grupo"))),b.createElement("div",{className:"adult-layout"},b.createElement("section",{className:"learner-list"},b.createElement("h3",null,"Exploradores"),u.map(O=>b.createElement("button",{className:(d==null?void 0:d.id)===O.id?"active":"",key:O.id,onClick:()=>r(O)},b.createElement("span",{className:"adult-avatar"},"🤖"),b.createElement("b",null,O.nickname),b.createElement("span",null,"›")))),b.createElement("section",{className:"report-card"},d?b.createElement(b.Fragment,null,b.createElement("div",{className:"report-head"},b.createElement("div",{className:"avatar"},"🤖"),b.createElement("div",null,b.createElement("h2",null,d.nickname),b.createElement("p",null,"Progreso guardado en ",nr?"este navegador":"SQLite")),b.createElement("strong",null,v,"/20")),b.createElement("div",{className:"progress-track large"},b.createElement("i",{style:{width:`${v*5}%`}})),b.createElement("div",{className:"report-grid"},f.sessions.map(O=>{const E=c.find(M=>M.sessionId===O.id);return b.createElement("div",{key:O.id,className:(E==null?void 0:E.status)||"todo"},b.createElement("span",null,(E==null?void 0:E.status)==="done"?"✓":O.id),b.createElement("small",null,O.title))}))):b.createElement("div",{className:"empty-report"},"Elige un explorador para ver su progreso."))))}function xy({onExport:u,onImport:r,onClose:d,learner:c,progress:f,nickname:v,done:O,percent:E}){return b.createElement("section",{className:"config-panel"},b.createElement("div",{className:"config-overlay",onClick:d}),b.createElement("div",{className:"config-box"},b.createElement("div",{className:"config-header"},b.createElement("h2",null,"⚙️ Configuración"),b.createElement("button",{className:"config-cerrar",onClick:d},"✕")),b.createElement("div",{className:"config-body"},b.createElement("div",{className:"config-info"},b.createElement("p",null,b.createElement("b",null,"Explorador:")," ",(c==null?void 0:c.nickname)||v||"—"),b.createElement("p",null,b.createElement("b",null,"Misiones completadas:")," ",O," de 20"),b.createElement("p",null,b.createElement("b",null,"Avance:")," ",E,"%"),b.createElement("p",null,"Tu información (apodo, misiones hechas, ajustes y lista de exploradores) se guarda en este navegador. Puedes exportarla a un archivo JSON para llevarla a otra computadora, celular o navegador.")),b.createElement("div",{className:"config-actions"},b.createElement("button",{className:"primary wide",onClick:u},"📤 Exportar todo mi progreso (JSON)"),b.createElement("label",{style:{display:"block",marginTop:"1rem"}},b.createElement("input",{type:"file",accept:".json",onChange:r,style:{marginTop:"0.5rem"}}),"📥 Restablecer en este dispositivo (importar JSON)"),b.createElement("p",{className:"config-nota"},"Al importar se recupera tu apodo, tus misiones, tus ajustes y tus exploradores. No se borra nada: se combina con lo que ya haya en este navegador.")))))}mh.createRoot(document.getElementById("root")).render(b.createElement(qy,null));
