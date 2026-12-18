(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var xv={exports:{}},Tc={},yv={exports:{}},xt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sl=Symbol.for("react.element"),Oy=Symbol.for("react.portal"),zy=Symbol.for("react.fragment"),ky=Symbol.for("react.strict_mode"),By=Symbol.for("react.profiler"),Hy=Symbol.for("react.provider"),Gy=Symbol.for("react.context"),Vy=Symbol.for("react.forward_ref"),Wy=Symbol.for("react.suspense"),Xy=Symbol.for("react.memo"),Yy=Symbol.for("react.lazy"),Vm=Symbol.iterator;function qy(t){return t===null||typeof t!="object"?null:(t=Vm&&t[Vm]||t["@@iterator"],typeof t=="function"?t:null)}var Mv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Sv=Object.assign,wv={};function Io(t,e,n){this.props=t,this.context=e,this.refs=wv,this.updater=n||Mv}Io.prototype.isReactComponent={};Io.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Io.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Ev(){}Ev.prototype=Io.prototype;function sp(t,e,n){this.props=t,this.context=e,this.refs=wv,this.updater=n||Mv}var op=sp.prototype=new Ev;op.constructor=sp;Sv(op,Io.prototype);op.isPureReactComponent=!0;var Wm=Array.isArray,Tv=Object.prototype.hasOwnProperty,ap={current:null},Av={key:!0,ref:!0,__self:!0,__source:!0};function bv(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)Tv.call(e,i)&&!Av.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:sl,type:t,key:s,ref:o,props:r,_owner:ap.current}}function $y(t,e){return{$$typeof:sl,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function lp(t){return typeof t=="object"&&t!==null&&t.$$typeof===sl}function Ky(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Xm=/\/+/g;function tf(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Ky(""+t.key):e.toString(36)}function pu(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case sl:case Oy:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+tf(o,0):i,Wm(r)?(n="",t!=null&&(n=t.replace(Xm,"$&/")+"/"),pu(r,e,n,"",function(u){return u})):r!=null&&(lp(r)&&(r=$y(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Xm,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Wm(t))for(var a=0;a<t.length;a++){s=t[a];var l=i+tf(s,a);o+=pu(s,e,n,l,r)}else if(l=qy(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=i+tf(s,a++),o+=pu(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function vl(t,e,n){if(t==null)return t;var i=[],r=0;return pu(t,i,"","",function(s){return e.call(n,s,r++)}),i}function Zy(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var qn={current:null},mu={transition:null},Jy={ReactCurrentDispatcher:qn,ReactCurrentBatchConfig:mu,ReactCurrentOwner:ap};function Rv(){throw Error("act(...) is not supported in production builds of React.")}xt.Children={map:vl,forEach:function(t,e,n){vl(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return vl(t,function(){e++}),e},toArray:function(t){return vl(t,function(e){return e})||[]},only:function(t){if(!lp(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};xt.Component=Io;xt.Fragment=zy;xt.Profiler=By;xt.PureComponent=sp;xt.StrictMode=ky;xt.Suspense=Wy;xt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Jy;xt.act=Rv;xt.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=Sv({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=ap.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)Tv.call(e,l)&&!Av.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:sl,type:t.type,key:r,ref:s,props:i,_owner:o}};xt.createContext=function(t){return t={$$typeof:Gy,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:Hy,_context:t},t.Consumer=t};xt.createElement=bv;xt.createFactory=function(t){var e=bv.bind(null,t);return e.type=t,e};xt.createRef=function(){return{current:null}};xt.forwardRef=function(t){return{$$typeof:Vy,render:t}};xt.isValidElement=lp;xt.lazy=function(t){return{$$typeof:Yy,_payload:{_status:-1,_result:t},_init:Zy}};xt.memo=function(t,e){return{$$typeof:Xy,type:t,compare:e===void 0?null:e}};xt.startTransition=function(t){var e=mu.transition;mu.transition={};try{t()}finally{mu.transition=e}};xt.unstable_act=Rv;xt.useCallback=function(t,e){return qn.current.useCallback(t,e)};xt.useContext=function(t){return qn.current.useContext(t)};xt.useDebugValue=function(){};xt.useDeferredValue=function(t){return qn.current.useDeferredValue(t)};xt.useEffect=function(t,e){return qn.current.useEffect(t,e)};xt.useId=function(){return qn.current.useId()};xt.useImperativeHandle=function(t,e,n){return qn.current.useImperativeHandle(t,e,n)};xt.useInsertionEffect=function(t,e){return qn.current.useInsertionEffect(t,e)};xt.useLayoutEffect=function(t,e){return qn.current.useLayoutEffect(t,e)};xt.useMemo=function(t,e){return qn.current.useMemo(t,e)};xt.useReducer=function(t,e,n){return qn.current.useReducer(t,e,n)};xt.useRef=function(t){return qn.current.useRef(t)};xt.useState=function(t){return qn.current.useState(t)};xt.useSyncExternalStore=function(t,e,n){return qn.current.useSyncExternalStore(t,e,n)};xt.useTransition=function(){return qn.current.useTransition()};xt.version="18.3.1";yv.exports=xt;var va=yv.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qy=va,jy=Symbol.for("react.element"),eM=Symbol.for("react.fragment"),tM=Object.prototype.hasOwnProperty,nM=Qy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,iM={key:!0,ref:!0,__self:!0,__source:!0};function Cv(t,e,n){var i,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)tM.call(e,i)&&!iM.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:jy,type:t,key:s,ref:o,props:r,_owner:nM.current}}Tc.Fragment=eM;Tc.jsx=Cv;Tc.jsxs=Cv;xv.exports=Tc;var Pv=xv.exports;const rM="arcade-sdk",sM="arcade-host",Lv=2,mh=/^[a-z][a-z0-9-]{1,23}$/,Nv=4096;let gu={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Ym=!1,gh=new Set,vh="",_h=null,_a=!1,xh=null,ua=!1,vu="",ca=null;function gs(t){window.parent!==window&&window.parent.postMessage({ns:rM,v:Lv,...t},"*")}window.addEventListener("message",t=>{if(window.parent===window||t.source!==window.parent)return;const e=t.data;!e||typeof e!="object"||e.ns!==sM||e.v!==Lv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(gh=new Set(e.owned.filter(n=>typeof n=="string"&&mh.test(n))),typeof e.saved=="string"&&e.saved.length<=Nv&&(vh=e.saved),ua=e.store===!0,vu=typeof e.coin=="string"&&mh.test(e.coin)?e.coin:"",ca==null||ca(),ca=null):e.type==="continue"&&_a&&_h?(_a=!1,_h()):e.type==="pause"&&xh&&xh())});function oM(t=600){return window.parent===window?Promise.resolve():new Promise(e=>{const n=window.setTimeout(e,t);ca=()=>{window.clearTimeout(n),e()},gs({type:"hello"})})}const Tn={ready(){Ym||(Ym=!0,gs({type:"ready"}))},gameplayStart(){_a=!1,gs({type:"gameplayStart"})},gameOver(t,e){_a=!e,gs({type:"gameOver",score:Number.isFinite(t)?Math.max(0,Math.floor(t)):0,won:!!e})},report(t){gu=t},owns(t){return gh.has(t)},setOwnedForPreview(t){gh=new Set(t.filter(e=>mh.test(e)))},onContinue(t){_h=t},onPause(t){xh=t},hasStore(){return ua},hasContinue(){return ua&&vu!==""},openStore(){ua&&gs({type:"store"})},offerContinue(){ua&&vu&&_a&&gs({type:"store",item:vu})},loadSaved(){return vh},save(t){t.length>Nv||(vh=t,gs({type:"save",data:t}))}};Object.defineProperty(window,"__gameState",{value:()=>({...gu,stats:{...gu.stats},camera:[...gu.camera]}),writable:!1,configurable:!1});var Dv={exports:{}},_i={},Iv={exports:{}},Uv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(G,O){var V=G.length;G.push(O);e:for(;0<V;){var $=V-1>>>1,ue=G[$];if(0<r(ue,O))G[$]=O,G[V]=ue,V=$;else break e}}function n(G){return G.length===0?null:G[0]}function i(G){if(G.length===0)return null;var O=G[0],V=G.pop();if(V!==O){G[0]=V;e:for(var $=0,ue=G.length,Le=ue>>>1;$<Le;){var F=2*($+1)-1,le=G[F],ce=F+1,ae=G[ce];if(0>r(le,V))ce<ue&&0>r(ae,le)?(G[$]=ae,G[ce]=V,$=ce):(G[$]=le,G[F]=V,$=F);else if(ce<ue&&0>r(ae,V))G[$]=ae,G[ce]=V,$=ce;else break e}}return O}function r(G,O){var V=G.sortIndex-O.sortIndex;return V!==0?V:G.id-O.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var l=[],u=[],c=1,p=null,f=3,m=!1,_=!1,M=!1,d=typeof setTimeout=="function"?setTimeout:null,h=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(G){for(var O=n(u);O!==null;){if(O.callback===null)i(u);else if(O.startTime<=G)i(u),O.sortIndex=O.expirationTime,e(l,O);else break;O=n(u)}}function y(G){if(M=!1,x(G),!_)if(n(l)!==null)_=!0,W(E);else{var O=n(u);O!==null&&z(y,O.startTime-G)}}function E(G,O){_=!1,M&&(M=!1,h(S),S=-1),m=!0;var V=f;try{for(x(O),p=n(l);p!==null&&(!(p.expirationTime>O)||G&&!P());){var $=p.callback;if(typeof $=="function"){p.callback=null,f=p.priorityLevel;var ue=$(p.expirationTime<=O);O=t.unstable_now(),typeof ue=="function"?p.callback=ue:p===n(l)&&i(l),x(O)}else i(l);p=n(l)}if(p!==null)var Le=!0;else{var F=n(u);F!==null&&z(y,F.startTime-O),Le=!1}return Le}finally{p=null,f=V,m=!1}}var T=!1,v=null,S=-1,C=5,R=-1;function P(){return!(t.unstable_now()-R<C)}function L(){if(v!==null){var G=t.unstable_now();R=G;var O=!0;try{O=v(!0,G)}finally{O?X():(T=!1,v=null)}}else T=!1}var X;if(typeof g=="function")X=function(){g(L)};else if(typeof MessageChannel<"u"){var D=new MessageChannel,B=D.port2;D.port1.onmessage=L,X=function(){B.postMessage(null)}}else X=function(){d(L,0)};function W(G){v=G,T||(T=!0,X())}function z(G,O){S=d(function(){G(t.unstable_now())},O)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(G){G.callback=null},t.unstable_continueExecution=function(){_||m||(_=!0,W(E))},t.unstable_forceFrameRate=function(G){0>G||125<G?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):C=0<G?Math.floor(1e3/G):5},t.unstable_getCurrentPriorityLevel=function(){return f},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(G){switch(f){case 1:case 2:case 3:var O=3;break;default:O=f}var V=f;f=O;try{return G()}finally{f=V}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(G,O){switch(G){case 1:case 2:case 3:case 4:case 5:break;default:G=3}var V=f;f=G;try{return O()}finally{f=V}},t.unstable_scheduleCallback=function(G,O,V){var $=t.unstable_now();switch(typeof V=="object"&&V!==null?(V=V.delay,V=typeof V=="number"&&0<V?$+V:$):V=$,G){case 1:var ue=-1;break;case 2:ue=250;break;case 5:ue=1073741823;break;case 4:ue=1e4;break;default:ue=5e3}return ue=V+ue,G={id:c++,callback:O,priorityLevel:G,startTime:V,expirationTime:ue,sortIndex:-1},V>$?(G.sortIndex=V,e(u,G),n(l)===null&&G===n(u)&&(M?(h(S),S=-1):M=!0,z(y,V-$))):(G.sortIndex=ue,e(l,G),_||m||(_=!0,W(E))),G},t.unstable_shouldYield=P,t.unstable_wrapCallback=function(G){var O=f;return function(){var V=f;f=O;try{return G.apply(this,arguments)}finally{f=V}}}})(Uv);Iv.exports=Uv;var aM=Iv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var lM=va,vi=aM;function be(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Fv=new Set,Ia={};function Ns(t,e){Mo(t,e),Mo(t+"Capture",e)}function Mo(t,e){for(Ia[t]=e,t=0;t<e.length;t++)Fv.add(e[t])}var Mr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),yh=Object.prototype.hasOwnProperty,uM=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,qm={},$m={};function cM(t){return yh.call($m,t)?!0:yh.call(qm,t)?!1:uM.test(t)?$m[t]=!0:(qm[t]=!0,!1)}function fM(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function hM(t,e,n,i){if(e===null||typeof e>"u"||fM(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function $n(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var Mn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){Mn[t]=new $n(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];Mn[e]=new $n(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){Mn[t]=new $n(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){Mn[t]=new $n(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){Mn[t]=new $n(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){Mn[t]=new $n(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){Mn[t]=new $n(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){Mn[t]=new $n(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){Mn[t]=new $n(t,5,!1,t.toLowerCase(),null,!1,!1)});var up=/[\-:]([a-z])/g;function cp(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(up,cp);Mn[e]=new $n(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(up,cp);Mn[e]=new $n(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(up,cp);Mn[e]=new $n(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){Mn[t]=new $n(t,1,!1,t.toLowerCase(),null,!1,!1)});Mn.xlinkHref=new $n("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){Mn[t]=new $n(t,1,!1,t.toLowerCase(),null,!0,!0)});function fp(t,e,n,i){var r=Mn.hasOwnProperty(e)?Mn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(hM(e,n,r,i)&&(n=null),i||r===null?cM(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var Tr=lM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,_l=Symbol.for("react.element"),eo=Symbol.for("react.portal"),to=Symbol.for("react.fragment"),hp=Symbol.for("react.strict_mode"),Mh=Symbol.for("react.profiler"),Ov=Symbol.for("react.provider"),zv=Symbol.for("react.context"),dp=Symbol.for("react.forward_ref"),Sh=Symbol.for("react.suspense"),wh=Symbol.for("react.suspense_list"),pp=Symbol.for("react.memo"),Ir=Symbol.for("react.lazy"),kv=Symbol.for("react.offscreen"),Km=Symbol.iterator;function Wo(t){return t===null||typeof t!="object"?null:(t=Km&&t[Km]||t["@@iterator"],typeof t=="function"?t:null)}var Vt=Object.assign,nf;function fa(t){if(nf===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);nf=e&&e[1]||""}return`
`+nf+t}var rf=!1;function sf(t,e){if(!t||rf)return"";rf=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(t,[],e)}else{try{e.call()}catch(u){i=u}t.call(e.prototype)}else{try{throw Error()}catch(u){i=u}t()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{rf=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?fa(t):""}function dM(t){switch(t.tag){case 5:return fa(t.type);case 16:return fa("Lazy");case 13:return fa("Suspense");case 19:return fa("SuspenseList");case 0:case 2:case 15:return t=sf(t.type,!1),t;case 11:return t=sf(t.type.render,!1),t;case 1:return t=sf(t.type,!0),t;default:return""}}function Eh(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case to:return"Fragment";case eo:return"Portal";case Mh:return"Profiler";case hp:return"StrictMode";case Sh:return"Suspense";case wh:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case zv:return(t.displayName||"Context")+".Consumer";case Ov:return(t._context.displayName||"Context")+".Provider";case dp:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case pp:return e=t.displayName||null,e!==null?e:Eh(t.type)||"Memo";case Ir:e=t._payload,t=t._init;try{return Eh(t(e))}catch{}}return null}function pM(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Eh(e);case 8:return e===hp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Qr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Bv(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function mM(t){var e=Bv(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function xl(t){t._valueTracker||(t._valueTracker=mM(t))}function Hv(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=Bv(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function ku(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Th(t,e){var n=e.checked;return Vt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Zm(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Qr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Gv(t,e){e=e.checked,e!=null&&fp(t,"checked",e,!1)}function Ah(t,e){Gv(t,e);var n=Qr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?bh(t,e.type,n):e.hasOwnProperty("defaultValue")&&bh(t,e.type,Qr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Jm(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function bh(t,e,n){(e!=="number"||ku(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var ha=Array.isArray;function po(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Qr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function Rh(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(be(91));return Vt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Qm(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(be(92));if(ha(n)){if(1<n.length)throw Error(be(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Qr(n)}}function Vv(t,e){var n=Qr(e.value),i=Qr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function jm(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function Wv(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ch(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?Wv(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var yl,Xv=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(yl=yl||document.createElement("div"),yl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=yl.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Ua(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var xa={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},gM=["Webkit","ms","Moz","O"];Object.keys(xa).forEach(function(t){gM.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),xa[e]=xa[t]})});function Yv(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||xa.hasOwnProperty(t)&&xa[t]?(""+e).trim():e+"px"}function qv(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=Yv(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var vM=Vt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Ph(t,e){if(e){if(vM[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(be(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(be(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(be(61))}if(e.style!=null&&typeof e.style!="object")throw Error(be(62))}}function Lh(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Nh=null;function mp(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Dh=null,mo=null,go=null;function e0(t){if(t=ll(t)){if(typeof Dh!="function")throw Error(be(280));var e=t.stateNode;e&&(e=Pc(e),Dh(t.stateNode,t.type,e))}}function $v(t){mo?go?go.push(t):go=[t]:mo=t}function Kv(){if(mo){var t=mo,e=go;if(go=mo=null,e0(t),e)for(t=0;t<e.length;t++)e0(e[t])}}function Zv(t,e){return t(e)}function Jv(){}var of=!1;function Qv(t,e,n){if(of)return t(e,n);of=!0;try{return Zv(t,e,n)}finally{of=!1,(mo!==null||go!==null)&&(Jv(),Kv())}}function Fa(t,e){var n=t.stateNode;if(n===null)return null;var i=Pc(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(be(231,e,typeof n));return n}var Ih=!1;if(Mr)try{var Xo={};Object.defineProperty(Xo,"passive",{get:function(){Ih=!0}}),window.addEventListener("test",Xo,Xo),window.removeEventListener("test",Xo,Xo)}catch{Ih=!1}function _M(t,e,n,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(n,u)}catch(c){this.onError(c)}}var ya=!1,Bu=null,Hu=!1,Uh=null,xM={onError:function(t){ya=!0,Bu=t}};function yM(t,e,n,i,r,s,o,a,l){ya=!1,Bu=null,_M.apply(xM,arguments)}function MM(t,e,n,i,r,s,o,a,l){if(yM.apply(this,arguments),ya){if(ya){var u=Bu;ya=!1,Bu=null}else throw Error(be(198));Hu||(Hu=!0,Uh=u)}}function Ds(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function jv(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function t0(t){if(Ds(t)!==t)throw Error(be(188))}function SM(t){var e=t.alternate;if(!e){if(e=Ds(t),e===null)throw Error(be(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return t0(r),t;if(s===i)return t0(r),e;s=s.sibling}throw Error(be(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(be(189))}}if(n.alternate!==i)throw Error(be(190))}if(n.tag!==3)throw Error(be(188));return n.stateNode.current===n?t:e}function e_(t){return t=SM(t),t!==null?t_(t):null}function t_(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=t_(t);if(e!==null)return e;t=t.sibling}return null}var n_=vi.unstable_scheduleCallback,n0=vi.unstable_cancelCallback,wM=vi.unstable_shouldYield,EM=vi.unstable_requestPaint,Kt=vi.unstable_now,TM=vi.unstable_getCurrentPriorityLevel,gp=vi.unstable_ImmediatePriority,i_=vi.unstable_UserBlockingPriority,Gu=vi.unstable_NormalPriority,AM=vi.unstable_LowPriority,r_=vi.unstable_IdlePriority,Ac=null,nr=null;function bM(t){if(nr&&typeof nr.onCommitFiberRoot=="function")try{nr.onCommitFiberRoot(Ac,t,void 0,(t.current.flags&128)===128)}catch{}}var Vi=Math.clz32?Math.clz32:PM,RM=Math.log,CM=Math.LN2;function PM(t){return t>>>=0,t===0?32:31-(RM(t)/CM|0)|0}var Ml=64,Sl=4194304;function da(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Vu(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=da(a):(s&=o,s!==0&&(i=da(s)))}else o=n&~r,o!==0?i=da(o):s!==0&&(i=da(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-Vi(e),r=1<<n,i|=t[n],e&=~r;return i}function LM(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function NM(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-Vi(s),a=1<<o,l=r[o];l===-1?(!(a&n)||a&i)&&(r[o]=LM(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function Fh(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function s_(){var t=Ml;return Ml<<=1,!(Ml&4194240)&&(Ml=64),t}function af(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function ol(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Vi(e),t[e]=n}function DM(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-Vi(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function vp(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-Vi(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var At=0;function o_(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var a_,_p,l_,u_,c_,Oh=!1,wl=[],Wr=null,Xr=null,Yr=null,Oa=new Map,za=new Map,Or=[],IM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function i0(t,e){switch(t){case"focusin":case"focusout":Wr=null;break;case"dragenter":case"dragleave":Xr=null;break;case"mouseover":case"mouseout":Yr=null;break;case"pointerover":case"pointerout":Oa.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":za.delete(e.pointerId)}}function Yo(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=ll(e),e!==null&&_p(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function UM(t,e,n,i,r){switch(e){case"focusin":return Wr=Yo(Wr,t,e,n,i,r),!0;case"dragenter":return Xr=Yo(Xr,t,e,n,i,r),!0;case"mouseover":return Yr=Yo(Yr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return Oa.set(s,Yo(Oa.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,za.set(s,Yo(za.get(s)||null,t,e,n,i,r)),!0}return!1}function f_(t){var e=xs(t.target);if(e!==null){var n=Ds(e);if(n!==null){if(e=n.tag,e===13){if(e=jv(n),e!==null){t.blockedOn=e,c_(t.priority,function(){l_(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function _u(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=zh(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Nh=i,n.target.dispatchEvent(i),Nh=null}else return e=ll(n),e!==null&&_p(e),t.blockedOn=n,!1;e.shift()}return!0}function r0(t,e,n){_u(t)&&n.delete(e)}function FM(){Oh=!1,Wr!==null&&_u(Wr)&&(Wr=null),Xr!==null&&_u(Xr)&&(Xr=null),Yr!==null&&_u(Yr)&&(Yr=null),Oa.forEach(r0),za.forEach(r0)}function qo(t,e){t.blockedOn===e&&(t.blockedOn=null,Oh||(Oh=!0,vi.unstable_scheduleCallback(vi.unstable_NormalPriority,FM)))}function ka(t){function e(r){return qo(r,t)}if(0<wl.length){qo(wl[0],t);for(var n=1;n<wl.length;n++){var i=wl[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Wr!==null&&qo(Wr,t),Xr!==null&&qo(Xr,t),Yr!==null&&qo(Yr,t),Oa.forEach(e),za.forEach(e),n=0;n<Or.length;n++)i=Or[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<Or.length&&(n=Or[0],n.blockedOn===null);)f_(n),n.blockedOn===null&&Or.shift()}var vo=Tr.ReactCurrentBatchConfig,Wu=!0;function OM(t,e,n,i){var r=At,s=vo.transition;vo.transition=null;try{At=1,xp(t,e,n,i)}finally{At=r,vo.transition=s}}function zM(t,e,n,i){var r=At,s=vo.transition;vo.transition=null;try{At=4,xp(t,e,n,i)}finally{At=r,vo.transition=s}}function xp(t,e,n,i){if(Wu){var r=zh(t,e,n,i);if(r===null)vf(t,e,i,Xu,n),i0(t,i);else if(UM(r,t,e,n,i))i.stopPropagation();else if(i0(t,i),e&4&&-1<IM.indexOf(t)){for(;r!==null;){var s=ll(r);if(s!==null&&a_(s),s=zh(t,e,n,i),s===null&&vf(t,e,i,Xu,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else vf(t,e,i,null,n)}}var Xu=null;function zh(t,e,n,i){if(Xu=null,t=mp(i),t=xs(t),t!==null)if(e=Ds(t),e===null)t=null;else if(n=e.tag,n===13){if(t=jv(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Xu=t,null}function h_(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(TM()){case gp:return 1;case i_:return 4;case Gu:case AM:return 16;case r_:return 536870912;default:return 16}default:return 16}}var Br=null,yp=null,xu=null;function d_(){if(xu)return xu;var t,e=yp,n=e.length,i,r="value"in Br?Br.value:Br.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return xu=r.slice(t,1<i?1-i:void 0)}function yu(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function El(){return!0}function s0(){return!1}function xi(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?El:s0,this.isPropagationStopped=s0,this}return Vt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=El)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=El)},persist:function(){},isPersistent:El}),e}var Uo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Mp=xi(Uo),al=Vt({},Uo,{view:0,detail:0}),kM=xi(al),lf,uf,$o,bc=Vt({},al,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Sp,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==$o&&($o&&t.type==="mousemove"?(lf=t.screenX-$o.screenX,uf=t.screenY-$o.screenY):uf=lf=0,$o=t),lf)},movementY:function(t){return"movementY"in t?t.movementY:uf}}),o0=xi(bc),BM=Vt({},bc,{dataTransfer:0}),HM=xi(BM),GM=Vt({},al,{relatedTarget:0}),cf=xi(GM),VM=Vt({},Uo,{animationName:0,elapsedTime:0,pseudoElement:0}),WM=xi(VM),XM=Vt({},Uo,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),YM=xi(XM),qM=Vt({},Uo,{data:0}),a0=xi(qM),$M={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},KM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ZM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function JM(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=ZM[t])?!!e[t]:!1}function Sp(){return JM}var QM=Vt({},al,{key:function(t){if(t.key){var e=$M[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=yu(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?KM[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Sp,charCode:function(t){return t.type==="keypress"?yu(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?yu(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),jM=xi(QM),eS=Vt({},bc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),l0=xi(eS),tS=Vt({},al,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Sp}),nS=xi(tS),iS=Vt({},Uo,{propertyName:0,elapsedTime:0,pseudoElement:0}),rS=xi(iS),sS=Vt({},bc,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),oS=xi(sS),aS=[9,13,27,32],wp=Mr&&"CompositionEvent"in window,Ma=null;Mr&&"documentMode"in document&&(Ma=document.documentMode);var lS=Mr&&"TextEvent"in window&&!Ma,p_=Mr&&(!wp||Ma&&8<Ma&&11>=Ma),u0=" ",c0=!1;function m_(t,e){switch(t){case"keyup":return aS.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function g_(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var no=!1;function uS(t,e){switch(t){case"compositionend":return g_(e);case"keypress":return e.which!==32?null:(c0=!0,u0);case"textInput":return t=e.data,t===u0&&c0?null:t;default:return null}}function cS(t,e){if(no)return t==="compositionend"||!wp&&m_(t,e)?(t=d_(),xu=yp=Br=null,no=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return p_&&e.locale!=="ko"?null:e.data;default:return null}}var fS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function f0(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!fS[t.type]:e==="textarea"}function v_(t,e,n,i){$v(i),e=Yu(e,"onChange"),0<e.length&&(n=new Mp("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var Sa=null,Ba=null;function hS(t){R_(t,0)}function Rc(t){var e=so(t);if(Hv(e))return t}function dS(t,e){if(t==="change")return e}var __=!1;if(Mr){var ff;if(Mr){var hf="oninput"in document;if(!hf){var h0=document.createElement("div");h0.setAttribute("oninput","return;"),hf=typeof h0.oninput=="function"}ff=hf}else ff=!1;__=ff&&(!document.documentMode||9<document.documentMode)}function d0(){Sa&&(Sa.detachEvent("onpropertychange",x_),Ba=Sa=null)}function x_(t){if(t.propertyName==="value"&&Rc(Ba)){var e=[];v_(e,Ba,t,mp(t)),Qv(hS,e)}}function pS(t,e,n){t==="focusin"?(d0(),Sa=e,Ba=n,Sa.attachEvent("onpropertychange",x_)):t==="focusout"&&d0()}function mS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Rc(Ba)}function gS(t,e){if(t==="click")return Rc(e)}function vS(t,e){if(t==="input"||t==="change")return Rc(e)}function _S(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Xi=typeof Object.is=="function"?Object.is:_S;function Ha(t,e){if(Xi(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!yh.call(e,r)||!Xi(t[r],e[r]))return!1}return!0}function p0(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function m0(t,e){var n=p0(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=p0(n)}}function y_(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?y_(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function M_(){for(var t=window,e=ku();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=ku(t.document)}return e}function Ep(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function xS(t){var e=M_(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&y_(n.ownerDocument.documentElement,n)){if(i!==null&&Ep(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=m0(n,s);var o=m0(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var yS=Mr&&"documentMode"in document&&11>=document.documentMode,io=null,kh=null,wa=null,Bh=!1;function g0(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Bh||io==null||io!==ku(i)||(i=io,"selectionStart"in i&&Ep(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),wa&&Ha(wa,i)||(wa=i,i=Yu(kh,"onSelect"),0<i.length&&(e=new Mp("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=io)))}function Tl(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var ro={animationend:Tl("Animation","AnimationEnd"),animationiteration:Tl("Animation","AnimationIteration"),animationstart:Tl("Animation","AnimationStart"),transitionend:Tl("Transition","TransitionEnd")},df={},S_={};Mr&&(S_=document.createElement("div").style,"AnimationEvent"in window||(delete ro.animationend.animation,delete ro.animationiteration.animation,delete ro.animationstart.animation),"TransitionEvent"in window||delete ro.transitionend.transition);function Cc(t){if(df[t])return df[t];if(!ro[t])return t;var e=ro[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in S_)return df[t]=e[n];return t}var w_=Cc("animationend"),E_=Cc("animationiteration"),T_=Cc("animationstart"),A_=Cc("transitionend"),b_=new Map,v0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function is(t,e){b_.set(t,e),Ns(e,[t])}for(var pf=0;pf<v0.length;pf++){var mf=v0[pf],MS=mf.toLowerCase(),SS=mf[0].toUpperCase()+mf.slice(1);is(MS,"on"+SS)}is(w_,"onAnimationEnd");is(E_,"onAnimationIteration");is(T_,"onAnimationStart");is("dblclick","onDoubleClick");is("focusin","onFocus");is("focusout","onBlur");is(A_,"onTransitionEnd");Mo("onMouseEnter",["mouseout","mouseover"]);Mo("onMouseLeave",["mouseout","mouseover"]);Mo("onPointerEnter",["pointerout","pointerover"]);Mo("onPointerLeave",["pointerout","pointerover"]);Ns("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ns("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ns("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ns("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ns("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ns("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var pa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),wS=new Set("cancel close invalid load scroll toggle".split(" ").concat(pa));function _0(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,MM(i,e,void 0,t),t.currentTarget=null}function R_(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;_0(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;_0(r,a,u),s=l}}}if(Hu)throw t=Uh,Hu=!1,Uh=null,t}function It(t,e){var n=e[Xh];n===void 0&&(n=e[Xh]=new Set);var i=t+"__bubble";n.has(i)||(C_(e,t,2,!1),n.add(i))}function gf(t,e,n){var i=0;e&&(i|=4),C_(n,t,i,e)}var Al="_reactListening"+Math.random().toString(36).slice(2);function Ga(t){if(!t[Al]){t[Al]=!0,Fv.forEach(function(n){n!=="selectionchange"&&(wS.has(n)||gf(n,!1,t),gf(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Al]||(e[Al]=!0,gf("selectionchange",!1,e))}}function C_(t,e,n,i){switch(h_(e)){case 1:var r=OM;break;case 4:r=zM;break;default:r=xp}n=r.bind(null,e,n,t),r=void 0,!Ih||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function vf(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=xs(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}Qv(function(){var u=s,c=mp(n),p=[];e:{var f=b_.get(t);if(f!==void 0){var m=Mp,_=t;switch(t){case"keypress":if(yu(n)===0)break e;case"keydown":case"keyup":m=jM;break;case"focusin":_="focus",m=cf;break;case"focusout":_="blur",m=cf;break;case"beforeblur":case"afterblur":m=cf;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=o0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=HM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=nS;break;case w_:case E_:case T_:m=WM;break;case A_:m=rS;break;case"scroll":m=kM;break;case"wheel":m=oS;break;case"copy":case"cut":case"paste":m=YM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=l0}var M=(e&4)!==0,d=!M&&t==="scroll",h=M?f!==null?f+"Capture":null:f;M=[];for(var g=u,x;g!==null;){x=g;var y=x.stateNode;if(x.tag===5&&y!==null&&(x=y,h!==null&&(y=Fa(g,h),y!=null&&M.push(Va(g,y,x)))),d)break;g=g.return}0<M.length&&(f=new m(f,_,null,n,c),p.push({event:f,listeners:M}))}}if(!(e&7)){e:{if(f=t==="mouseover"||t==="pointerover",m=t==="mouseout"||t==="pointerout",f&&n!==Nh&&(_=n.relatedTarget||n.fromElement)&&(xs(_)||_[Sr]))break e;if((m||f)&&(f=c.window===c?c:(f=c.ownerDocument)?f.defaultView||f.parentWindow:window,m?(_=n.relatedTarget||n.toElement,m=u,_=_?xs(_):null,_!==null&&(d=Ds(_),_!==d||_.tag!==5&&_.tag!==6)&&(_=null)):(m=null,_=u),m!==_)){if(M=o0,y="onMouseLeave",h="onMouseEnter",g="mouse",(t==="pointerout"||t==="pointerover")&&(M=l0,y="onPointerLeave",h="onPointerEnter",g="pointer"),d=m==null?f:so(m),x=_==null?f:so(_),f=new M(y,g+"leave",m,n,c),f.target=d,f.relatedTarget=x,y=null,xs(c)===u&&(M=new M(h,g+"enter",_,n,c),M.target=x,M.relatedTarget=d,y=M),d=y,m&&_)t:{for(M=m,h=_,g=0,x=M;x;x=Fs(x))g++;for(x=0,y=h;y;y=Fs(y))x++;for(;0<g-x;)M=Fs(M),g--;for(;0<x-g;)h=Fs(h),x--;for(;g--;){if(M===h||h!==null&&M===h.alternate)break t;M=Fs(M),h=Fs(h)}M=null}else M=null;m!==null&&x0(p,f,m,M,!1),_!==null&&d!==null&&x0(p,d,_,M,!0)}}e:{if(f=u?so(u):window,m=f.nodeName&&f.nodeName.toLowerCase(),m==="select"||m==="input"&&f.type==="file")var E=dS;else if(f0(f))if(__)E=vS;else{E=mS;var T=pS}else(m=f.nodeName)&&m.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(E=gS);if(E&&(E=E(t,u))){v_(p,E,n,c);break e}T&&T(t,f,u),t==="focusout"&&(T=f._wrapperState)&&T.controlled&&f.type==="number"&&bh(f,"number",f.value)}switch(T=u?so(u):window,t){case"focusin":(f0(T)||T.contentEditable==="true")&&(io=T,kh=u,wa=null);break;case"focusout":wa=kh=io=null;break;case"mousedown":Bh=!0;break;case"contextmenu":case"mouseup":case"dragend":Bh=!1,g0(p,n,c);break;case"selectionchange":if(yS)break;case"keydown":case"keyup":g0(p,n,c)}var v;if(wp)e:{switch(t){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else no?m_(t,n)&&(S="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(S="onCompositionStart");S&&(p_&&n.locale!=="ko"&&(no||S!=="onCompositionStart"?S==="onCompositionEnd"&&no&&(v=d_()):(Br=c,yp="value"in Br?Br.value:Br.textContent,no=!0)),T=Yu(u,S),0<T.length&&(S=new a0(S,t,null,n,c),p.push({event:S,listeners:T}),v?S.data=v:(v=g_(n),v!==null&&(S.data=v)))),(v=lS?uS(t,n):cS(t,n))&&(u=Yu(u,"onBeforeInput"),0<u.length&&(c=new a0("onBeforeInput","beforeinput",null,n,c),p.push({event:c,listeners:u}),c.data=v))}R_(p,e)})}function Va(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Yu(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Fa(t,n),s!=null&&i.unshift(Va(t,s,r)),s=Fa(t,e),s!=null&&i.push(Va(t,s,r))),t=t.return}return i}function Fs(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function x0(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=Fa(n,s),l!=null&&o.unshift(Va(n,l,a))):r||(l=Fa(n,s),l!=null&&o.push(Va(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var ES=/\r\n?/g,TS=/\u0000|\uFFFD/g;function y0(t){return(typeof t=="string"?t:""+t).replace(ES,`
`).replace(TS,"")}function bl(t,e,n){if(e=y0(e),y0(t)!==e&&n)throw Error(be(425))}function qu(){}var Hh=null,Gh=null;function Vh(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Wh=typeof setTimeout=="function"?setTimeout:void 0,AS=typeof clearTimeout=="function"?clearTimeout:void 0,M0=typeof Promise=="function"?Promise:void 0,bS=typeof queueMicrotask=="function"?queueMicrotask:typeof M0<"u"?function(t){return M0.resolve(null).then(t).catch(RS)}:Wh;function RS(t){setTimeout(function(){throw t})}function _f(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),ka(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);ka(e)}function qr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function S0(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Fo=Math.random().toString(36).slice(2),ji="__reactFiber$"+Fo,Wa="__reactProps$"+Fo,Sr="__reactContainer$"+Fo,Xh="__reactEvents$"+Fo,CS="__reactListeners$"+Fo,PS="__reactHandles$"+Fo;function xs(t){var e=t[ji];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Sr]||n[ji]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=S0(t);t!==null;){if(n=t[ji])return n;t=S0(t)}return e}t=n,n=t.parentNode}return null}function ll(t){return t=t[ji]||t[Sr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function so(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(be(33))}function Pc(t){return t[Wa]||null}var Yh=[],oo=-1;function rs(t){return{current:t}}function Ft(t){0>oo||(t.current=Yh[oo],Yh[oo]=null,oo--)}function Lt(t,e){oo++,Yh[oo]=t.current,t.current=e}var jr={},Dn=rs(jr),ni=rs(!1),As=jr;function So(t,e){var n=t.type.contextTypes;if(!n)return jr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function ii(t){return t=t.childContextTypes,t!=null}function $u(){Ft(ni),Ft(Dn)}function w0(t,e,n){if(Dn.current!==jr)throw Error(be(168));Lt(Dn,e),Lt(ni,n)}function P_(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(be(108,pM(t)||"Unknown",r));return Vt({},n,i)}function Ku(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||jr,As=Dn.current,Lt(Dn,t),Lt(ni,ni.current),!0}function E0(t,e,n){var i=t.stateNode;if(!i)throw Error(be(169));n?(t=P_(t,e,As),i.__reactInternalMemoizedMergedChildContext=t,Ft(ni),Ft(Dn),Lt(Dn,t)):Ft(ni),Lt(ni,n)}var dr=null,Lc=!1,xf=!1;function L_(t){dr===null?dr=[t]:dr.push(t)}function LS(t){Lc=!0,L_(t)}function ss(){if(!xf&&dr!==null){xf=!0;var t=0,e=At;try{var n=dr;for(At=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}dr=null,Lc=!1}catch(r){throw dr!==null&&(dr=dr.slice(t+1)),n_(gp,ss),r}finally{At=e,xf=!1}}return null}var ao=[],lo=0,Zu=null,Ju=0,wi=[],Ei=0,bs=null,pr=1,mr="";function vs(t,e){ao[lo++]=Ju,ao[lo++]=Zu,Zu=t,Ju=e}function N_(t,e,n){wi[Ei++]=pr,wi[Ei++]=mr,wi[Ei++]=bs,bs=t;var i=pr;t=mr;var r=32-Vi(i)-1;i&=~(1<<r),n+=1;var s=32-Vi(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,pr=1<<32-Vi(e)+r|n<<r|i,mr=s+t}else pr=1<<s|n<<r|i,mr=t}function Tp(t){t.return!==null&&(vs(t,1),N_(t,1,0))}function Ap(t){for(;t===Zu;)Zu=ao[--lo],ao[lo]=null,Ju=ao[--lo],ao[lo]=null;for(;t===bs;)bs=wi[--Ei],wi[Ei]=null,mr=wi[--Ei],wi[Ei]=null,pr=wi[--Ei],wi[Ei]=null}var mi=null,pi=null,kt=!1,ki=null;function D_(t,e){var n=bi(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function T0(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,mi=t,pi=qr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,mi=t,pi=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=bs!==null?{id:pr,overflow:mr}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=bi(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,mi=t,pi=null,!0):!1;default:return!1}}function qh(t){return(t.mode&1)!==0&&(t.flags&128)===0}function $h(t){if(kt){var e=pi;if(e){var n=e;if(!T0(t,e)){if(qh(t))throw Error(be(418));e=qr(n.nextSibling);var i=mi;e&&T0(t,e)?D_(i,n):(t.flags=t.flags&-4097|2,kt=!1,mi=t)}}else{if(qh(t))throw Error(be(418));t.flags=t.flags&-4097|2,kt=!1,mi=t}}}function A0(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;mi=t}function Rl(t){if(t!==mi)return!1;if(!kt)return A0(t),kt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Vh(t.type,t.memoizedProps)),e&&(e=pi)){if(qh(t))throw I_(),Error(be(418));for(;e;)D_(t,e),e=qr(e.nextSibling)}if(A0(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(be(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){pi=qr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}pi=null}}else pi=mi?qr(t.stateNode.nextSibling):null;return!0}function I_(){for(var t=pi;t;)t=qr(t.nextSibling)}function wo(){pi=mi=null,kt=!1}function bp(t){ki===null?ki=[t]:ki.push(t)}var NS=Tr.ReactCurrentBatchConfig;function Ko(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(be(309));var i=n.stateNode}if(!i)throw Error(be(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(be(284));if(!n._owner)throw Error(be(290,t))}return t}function Cl(t,e){throw t=Object.prototype.toString.call(e),Error(be(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function b0(t){var e=t._init;return e(t._payload)}function U_(t){function e(h,g){if(t){var x=h.deletions;x===null?(h.deletions=[g],h.flags|=16):x.push(g)}}function n(h,g){if(!t)return null;for(;g!==null;)e(h,g),g=g.sibling;return null}function i(h,g){for(h=new Map;g!==null;)g.key!==null?h.set(g.key,g):h.set(g.index,g),g=g.sibling;return h}function r(h,g){return h=Jr(h,g),h.index=0,h.sibling=null,h}function s(h,g,x){return h.index=x,t?(x=h.alternate,x!==null?(x=x.index,x<g?(h.flags|=2,g):x):(h.flags|=2,g)):(h.flags|=1048576,g)}function o(h){return t&&h.alternate===null&&(h.flags|=2),h}function a(h,g,x,y){return g===null||g.tag!==6?(g=Af(x,h.mode,y),g.return=h,g):(g=r(g,x),g.return=h,g)}function l(h,g,x,y){var E=x.type;return E===to?c(h,g,x.props.children,y,x.key):g!==null&&(g.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Ir&&b0(E)===g.type)?(y=r(g,x.props),y.ref=Ko(h,g,x),y.return=h,y):(y=bu(x.type,x.key,x.props,null,h.mode,y),y.ref=Ko(h,g,x),y.return=h,y)}function u(h,g,x,y){return g===null||g.tag!==4||g.stateNode.containerInfo!==x.containerInfo||g.stateNode.implementation!==x.implementation?(g=bf(x,h.mode,y),g.return=h,g):(g=r(g,x.children||[]),g.return=h,g)}function c(h,g,x,y,E){return g===null||g.tag!==7?(g=ws(x,h.mode,y,E),g.return=h,g):(g=r(g,x),g.return=h,g)}function p(h,g,x){if(typeof g=="string"&&g!==""||typeof g=="number")return g=Af(""+g,h.mode,x),g.return=h,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case _l:return x=bu(g.type,g.key,g.props,null,h.mode,x),x.ref=Ko(h,null,g),x.return=h,x;case eo:return g=bf(g,h.mode,x),g.return=h,g;case Ir:var y=g._init;return p(h,y(g._payload),x)}if(ha(g)||Wo(g))return g=ws(g,h.mode,x,null),g.return=h,g;Cl(h,g)}return null}function f(h,g,x,y){var E=g!==null?g.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return E!==null?null:a(h,g,""+x,y);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case _l:return x.key===E?l(h,g,x,y):null;case eo:return x.key===E?u(h,g,x,y):null;case Ir:return E=x._init,f(h,g,E(x._payload),y)}if(ha(x)||Wo(x))return E!==null?null:c(h,g,x,y,null);Cl(h,x)}return null}function m(h,g,x,y,E){if(typeof y=="string"&&y!==""||typeof y=="number")return h=h.get(x)||null,a(g,h,""+y,E);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case _l:return h=h.get(y.key===null?x:y.key)||null,l(g,h,y,E);case eo:return h=h.get(y.key===null?x:y.key)||null,u(g,h,y,E);case Ir:var T=y._init;return m(h,g,x,T(y._payload),E)}if(ha(y)||Wo(y))return h=h.get(x)||null,c(g,h,y,E,null);Cl(g,y)}return null}function _(h,g,x,y){for(var E=null,T=null,v=g,S=g=0,C=null;v!==null&&S<x.length;S++){v.index>S?(C=v,v=null):C=v.sibling;var R=f(h,v,x[S],y);if(R===null){v===null&&(v=C);break}t&&v&&R.alternate===null&&e(h,v),g=s(R,g,S),T===null?E=R:T.sibling=R,T=R,v=C}if(S===x.length)return n(h,v),kt&&vs(h,S),E;if(v===null){for(;S<x.length;S++)v=p(h,x[S],y),v!==null&&(g=s(v,g,S),T===null?E=v:T.sibling=v,T=v);return kt&&vs(h,S),E}for(v=i(h,v);S<x.length;S++)C=m(v,h,S,x[S],y),C!==null&&(t&&C.alternate!==null&&v.delete(C.key===null?S:C.key),g=s(C,g,S),T===null?E=C:T.sibling=C,T=C);return t&&v.forEach(function(P){return e(h,P)}),kt&&vs(h,S),E}function M(h,g,x,y){var E=Wo(x);if(typeof E!="function")throw Error(be(150));if(x=E.call(x),x==null)throw Error(be(151));for(var T=E=null,v=g,S=g=0,C=null,R=x.next();v!==null&&!R.done;S++,R=x.next()){v.index>S?(C=v,v=null):C=v.sibling;var P=f(h,v,R.value,y);if(P===null){v===null&&(v=C);break}t&&v&&P.alternate===null&&e(h,v),g=s(P,g,S),T===null?E=P:T.sibling=P,T=P,v=C}if(R.done)return n(h,v),kt&&vs(h,S),E;if(v===null){for(;!R.done;S++,R=x.next())R=p(h,R.value,y),R!==null&&(g=s(R,g,S),T===null?E=R:T.sibling=R,T=R);return kt&&vs(h,S),E}for(v=i(h,v);!R.done;S++,R=x.next())R=m(v,h,S,R.value,y),R!==null&&(t&&R.alternate!==null&&v.delete(R.key===null?S:R.key),g=s(R,g,S),T===null?E=R:T.sibling=R,T=R);return t&&v.forEach(function(L){return e(h,L)}),kt&&vs(h,S),E}function d(h,g,x,y){if(typeof x=="object"&&x!==null&&x.type===to&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case _l:e:{for(var E=x.key,T=g;T!==null;){if(T.key===E){if(E=x.type,E===to){if(T.tag===7){n(h,T.sibling),g=r(T,x.props.children),g.return=h,h=g;break e}}else if(T.elementType===E||typeof E=="object"&&E!==null&&E.$$typeof===Ir&&b0(E)===T.type){n(h,T.sibling),g=r(T,x.props),g.ref=Ko(h,T,x),g.return=h,h=g;break e}n(h,T);break}else e(h,T);T=T.sibling}x.type===to?(g=ws(x.props.children,h.mode,y,x.key),g.return=h,h=g):(y=bu(x.type,x.key,x.props,null,h.mode,y),y.ref=Ko(h,g,x),y.return=h,h=y)}return o(h);case eo:e:{for(T=x.key;g!==null;){if(g.key===T)if(g.tag===4&&g.stateNode.containerInfo===x.containerInfo&&g.stateNode.implementation===x.implementation){n(h,g.sibling),g=r(g,x.children||[]),g.return=h,h=g;break e}else{n(h,g);break}else e(h,g);g=g.sibling}g=bf(x,h.mode,y),g.return=h,h=g}return o(h);case Ir:return T=x._init,d(h,g,T(x._payload),y)}if(ha(x))return _(h,g,x,y);if(Wo(x))return M(h,g,x,y);Cl(h,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,g!==null&&g.tag===6?(n(h,g.sibling),g=r(g,x),g.return=h,h=g):(n(h,g),g=Af(x,h.mode,y),g.return=h,h=g),o(h)):n(h,g)}return d}var Eo=U_(!0),F_=U_(!1),Qu=rs(null),ju=null,uo=null,Rp=null;function Cp(){Rp=uo=ju=null}function Pp(t){var e=Qu.current;Ft(Qu),t._currentValue=e}function Kh(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function _o(t,e){ju=t,Rp=uo=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(ei=!0),t.firstContext=null)}function Ci(t){var e=t._currentValue;if(Rp!==t)if(t={context:t,memoizedValue:e,next:null},uo===null){if(ju===null)throw Error(be(308));uo=t,ju.dependencies={lanes:0,firstContext:t}}else uo=uo.next=t;return e}var ys=null;function Lp(t){ys===null?ys=[t]:ys.push(t)}function O_(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Lp(e)):(n.next=r.next,r.next=n),e.interleaved=n,wr(t,i)}function wr(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Ur=!1;function Np(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function z_(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function vr(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function $r(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,St&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,wr(t,n)}return r=i.interleaved,r===null?(e.next=e,Lp(i)):(e.next=r.next,r.next=e),i.interleaved=e,wr(t,n)}function Mu(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,vp(t,n)}}function R0(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function ec(t,e,n,i){var r=t.updateQueue;Ur=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var c=t.alternate;c!==null&&(c=c.updateQueue,a=c.lastBaseUpdate,a!==o&&(a===null?c.firstBaseUpdate=u:a.next=u,c.lastBaseUpdate=l))}if(s!==null){var p=r.baseState;o=0,c=u=l=null,a=s;do{var f=a.lane,m=a.eventTime;if((i&f)===f){c!==null&&(c=c.next={eventTime:m,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var _=t,M=a;switch(f=e,m=n,M.tag){case 1:if(_=M.payload,typeof _=="function"){p=_.call(m,p,f);break e}p=_;break e;case 3:_.flags=_.flags&-65537|128;case 0:if(_=M.payload,f=typeof _=="function"?_.call(m,p,f):_,f==null)break e;p=Vt({},p,f);break e;case 2:Ur=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,f=r.effects,f===null?r.effects=[a]:f.push(a))}else m={eventTime:m,lane:f,tag:a.tag,payload:a.payload,callback:a.callback,next:null},c===null?(u=c=m,l=p):c=c.next=m,o|=f;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;f=a,a=f.next,f.next=null,r.lastBaseUpdate=f,r.shared.pending=null}}while(!0);if(c===null&&(l=p),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Cs|=o,t.lanes=o,t.memoizedState=p}}function C0(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(be(191,r));r.call(i)}}}var ul={},ir=rs(ul),Xa=rs(ul),Ya=rs(ul);function Ms(t){if(t===ul)throw Error(be(174));return t}function Dp(t,e){switch(Lt(Ya,e),Lt(Xa,t),Lt(ir,ul),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Ch(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Ch(e,t)}Ft(ir),Lt(ir,e)}function To(){Ft(ir),Ft(Xa),Ft(Ya)}function k_(t){Ms(Ya.current);var e=Ms(ir.current),n=Ch(e,t.type);e!==n&&(Lt(Xa,t),Lt(ir,n))}function Ip(t){Xa.current===t&&(Ft(ir),Ft(Xa))}var Ht=rs(0);function tc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var yf=[];function Up(){for(var t=0;t<yf.length;t++)yf[t]._workInProgressVersionPrimary=null;yf.length=0}var Su=Tr.ReactCurrentDispatcher,Mf=Tr.ReactCurrentBatchConfig,Rs=0,Gt=null,rn=null,cn=null,nc=!1,Ea=!1,qa=0,DS=0;function An(){throw Error(be(321))}function Fp(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Xi(t[n],e[n]))return!1;return!0}function Op(t,e,n,i,r,s){if(Rs=s,Gt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Su.current=t===null||t.memoizedState===null?OS:zS,t=n(i,r),Ea){s=0;do{if(Ea=!1,qa=0,25<=s)throw Error(be(301));s+=1,cn=rn=null,e.updateQueue=null,Su.current=kS,t=n(i,r)}while(Ea)}if(Su.current=ic,e=rn!==null&&rn.next!==null,Rs=0,cn=rn=Gt=null,nc=!1,e)throw Error(be(300));return t}function zp(){var t=qa!==0;return qa=0,t}function Ji(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return cn===null?Gt.memoizedState=cn=t:cn=cn.next=t,cn}function Pi(){if(rn===null){var t=Gt.alternate;t=t!==null?t.memoizedState:null}else t=rn.next;var e=cn===null?Gt.memoizedState:cn.next;if(e!==null)cn=e,rn=t;else{if(t===null)throw Error(be(310));rn=t,t={memoizedState:rn.memoizedState,baseState:rn.baseState,baseQueue:rn.baseQueue,queue:rn.queue,next:null},cn===null?Gt.memoizedState=cn=t:cn=cn.next=t}return cn}function $a(t,e){return typeof e=="function"?e(t):e}function Sf(t){var e=Pi(),n=e.queue;if(n===null)throw Error(be(311));n.lastRenderedReducer=t;var i=rn,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var c=u.lane;if((Rs&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:t(i,u.action);else{var p={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=p,o=i):l=l.next=p,Gt.lanes|=c,Cs|=c}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,Xi(i,e.memoizedState)||(ei=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Gt.lanes|=s,Cs|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function wf(t){var e=Pi(),n=e.queue;if(n===null)throw Error(be(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);Xi(s,e.memoizedState)||(ei=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function B_(){}function H_(t,e){var n=Gt,i=Pi(),r=e(),s=!Xi(i.memoizedState,r);if(s&&(i.memoizedState=r,ei=!0),i=i.queue,kp(W_.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||cn!==null&&cn.memoizedState.tag&1){if(n.flags|=2048,Ka(9,V_.bind(null,n,i,r,e),void 0,null),hn===null)throw Error(be(349));Rs&30||G_(n,e,r)}return r}function G_(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Gt.updateQueue,e===null?(e={lastEffect:null,stores:null},Gt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function V_(t,e,n,i){e.value=n,e.getSnapshot=i,X_(e)&&Y_(t)}function W_(t,e,n){return n(function(){X_(e)&&Y_(t)})}function X_(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Xi(t,n)}catch{return!0}}function Y_(t){var e=wr(t,1);e!==null&&Wi(e,t,1,-1)}function P0(t){var e=Ji();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:$a,lastRenderedState:t},e.queue=t,t=t.dispatch=FS.bind(null,Gt,t),[e.memoizedState,t]}function Ka(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Gt.updateQueue,e===null?(e={lastEffect:null,stores:null},Gt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function q_(){return Pi().memoizedState}function wu(t,e,n,i){var r=Ji();Gt.flags|=t,r.memoizedState=Ka(1|e,n,void 0,i===void 0?null:i)}function Nc(t,e,n,i){var r=Pi();i=i===void 0?null:i;var s=void 0;if(rn!==null){var o=rn.memoizedState;if(s=o.destroy,i!==null&&Fp(i,o.deps)){r.memoizedState=Ka(e,n,s,i);return}}Gt.flags|=t,r.memoizedState=Ka(1|e,n,s,i)}function L0(t,e){return wu(8390656,8,t,e)}function kp(t,e){return Nc(2048,8,t,e)}function $_(t,e){return Nc(4,2,t,e)}function K_(t,e){return Nc(4,4,t,e)}function Z_(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function J_(t,e,n){return n=n!=null?n.concat([t]):null,Nc(4,4,Z_.bind(null,e,t),n)}function Bp(){}function Q_(t,e){var n=Pi();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Fp(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function j_(t,e){var n=Pi();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Fp(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function ex(t,e,n){return Rs&21?(Xi(n,e)||(n=s_(),Gt.lanes|=n,Cs|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,ei=!0),t.memoizedState=n)}function IS(t,e){var n=At;At=n!==0&&4>n?n:4,t(!0);var i=Mf.transition;Mf.transition={};try{t(!1),e()}finally{At=n,Mf.transition=i}}function tx(){return Pi().memoizedState}function US(t,e,n){var i=Zr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},nx(t))ix(e,n);else if(n=O_(t,e,n,i),n!==null){var r=Vn();Wi(n,t,i,r),rx(n,e,i)}}function FS(t,e,n){var i=Zr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(nx(t))ix(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,Xi(a,o)){var l=e.interleaved;l===null?(r.next=r,Lp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=O_(t,e,r,i),n!==null&&(r=Vn(),Wi(n,t,i,r),rx(n,e,i))}}function nx(t){var e=t.alternate;return t===Gt||e!==null&&e===Gt}function ix(t,e){Ea=nc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function rx(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,vp(t,n)}}var ic={readContext:Ci,useCallback:An,useContext:An,useEffect:An,useImperativeHandle:An,useInsertionEffect:An,useLayoutEffect:An,useMemo:An,useReducer:An,useRef:An,useState:An,useDebugValue:An,useDeferredValue:An,useTransition:An,useMutableSource:An,useSyncExternalStore:An,useId:An,unstable_isNewReconciler:!1},OS={readContext:Ci,useCallback:function(t,e){return Ji().memoizedState=[t,e===void 0?null:e],t},useContext:Ci,useEffect:L0,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,wu(4194308,4,Z_.bind(null,e,t),n)},useLayoutEffect:function(t,e){return wu(4194308,4,t,e)},useInsertionEffect:function(t,e){return wu(4,2,t,e)},useMemo:function(t,e){var n=Ji();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Ji();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=US.bind(null,Gt,t),[i.memoizedState,t]},useRef:function(t){var e=Ji();return t={current:t},e.memoizedState=t},useState:P0,useDebugValue:Bp,useDeferredValue:function(t){return Ji().memoizedState=t},useTransition:function(){var t=P0(!1),e=t[0];return t=IS.bind(null,t[1]),Ji().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Gt,r=Ji();if(kt){if(n===void 0)throw Error(be(407));n=n()}else{if(n=e(),hn===null)throw Error(be(349));Rs&30||G_(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,L0(W_.bind(null,i,s,t),[t]),i.flags|=2048,Ka(9,V_.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=Ji(),e=hn.identifierPrefix;if(kt){var n=mr,i=pr;n=(i&~(1<<32-Vi(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=qa++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=DS++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},zS={readContext:Ci,useCallback:Q_,useContext:Ci,useEffect:kp,useImperativeHandle:J_,useInsertionEffect:$_,useLayoutEffect:K_,useMemo:j_,useReducer:Sf,useRef:q_,useState:function(){return Sf($a)},useDebugValue:Bp,useDeferredValue:function(t){var e=Pi();return ex(e,rn.memoizedState,t)},useTransition:function(){var t=Sf($a)[0],e=Pi().memoizedState;return[t,e]},useMutableSource:B_,useSyncExternalStore:H_,useId:tx,unstable_isNewReconciler:!1},kS={readContext:Ci,useCallback:Q_,useContext:Ci,useEffect:kp,useImperativeHandle:J_,useInsertionEffect:$_,useLayoutEffect:K_,useMemo:j_,useReducer:wf,useRef:q_,useState:function(){return wf($a)},useDebugValue:Bp,useDeferredValue:function(t){var e=Pi();return rn===null?e.memoizedState=t:ex(e,rn.memoizedState,t)},useTransition:function(){var t=wf($a)[0],e=Pi().memoizedState;return[t,e]},useMutableSource:B_,useSyncExternalStore:H_,useId:tx,unstable_isNewReconciler:!1};function Oi(t,e){if(t&&t.defaultProps){e=Vt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Zh(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Vt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Dc={isMounted:function(t){return(t=t._reactInternals)?Ds(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Vn(),r=Zr(t),s=vr(i,r);s.payload=e,n!=null&&(s.callback=n),e=$r(t,s,r),e!==null&&(Wi(e,t,r,i),Mu(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Vn(),r=Zr(t),s=vr(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=$r(t,s,r),e!==null&&(Wi(e,t,r,i),Mu(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Vn(),i=Zr(t),r=vr(n,i);r.tag=2,e!=null&&(r.callback=e),e=$r(t,r,i),e!==null&&(Wi(e,t,i,n),Mu(e,t,i))}};function N0(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Ha(n,i)||!Ha(r,s):!0}function sx(t,e,n){var i=!1,r=jr,s=e.contextType;return typeof s=="object"&&s!==null?s=Ci(s):(r=ii(e)?As:Dn.current,i=e.contextTypes,s=(i=i!=null)?So(t,r):jr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Dc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function D0(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Dc.enqueueReplaceState(e,e.state,null)}function Jh(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Np(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=Ci(s):(s=ii(e)?As:Dn.current,r.context=So(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Zh(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Dc.enqueueReplaceState(r,r.state,null),ec(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function Ao(t,e){try{var n="",i=e;do n+=dM(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function Ef(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Qh(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var BS=typeof WeakMap=="function"?WeakMap:Map;function ox(t,e,n){n=vr(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){sc||(sc=!0,ld=i),Qh(t,e)},n}function ax(t,e,n){n=vr(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Qh(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Qh(t,e),typeof i!="function"&&(Kr===null?Kr=new Set([this]):Kr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function I0(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new BS;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=e1.bind(null,t,e,n),e.then(t,t))}function U0(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function F0(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=vr(-1,1),e.tag=2,$r(n,e,1))),n.lanes|=1),t)}var HS=Tr.ReactCurrentOwner,ei=!1;function Gn(t,e,n,i){e.child=t===null?F_(e,null,n,i):Eo(e,t.child,n,i)}function O0(t,e,n,i,r){n=n.render;var s=e.ref;return _o(e,r),i=Op(t,e,n,i,s,r),n=zp(),t!==null&&!ei?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Er(t,e,r)):(kt&&n&&Tp(e),e.flags|=1,Gn(t,e,i,r),e.child)}function z0(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!$p(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,lx(t,e,s,i,r)):(t=bu(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:Ha,n(o,i)&&t.ref===e.ref)return Er(t,e,r)}return e.flags|=1,t=Jr(s,i),t.ref=e.ref,t.return=e,e.child=t}function lx(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(Ha(s,i)&&t.ref===e.ref)if(ei=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(ei=!0);else return e.lanes=t.lanes,Er(t,e,r)}return jh(t,e,n,i,r)}function ux(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Lt(fo,fi),fi|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Lt(fo,fi),fi|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,Lt(fo,fi),fi|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,Lt(fo,fi),fi|=i;return Gn(t,e,r,n),e.child}function cx(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function jh(t,e,n,i,r){var s=ii(n)?As:Dn.current;return s=So(e,s),_o(e,r),n=Op(t,e,n,i,s,r),i=zp(),t!==null&&!ei?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,Er(t,e,r)):(kt&&i&&Tp(e),e.flags|=1,Gn(t,e,n,r),e.child)}function k0(t,e,n,i,r){if(ii(n)){var s=!0;Ku(e)}else s=!1;if(_o(e,r),e.stateNode===null)Eu(t,e),sx(e,n,i),Jh(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=n.contextType;typeof u=="object"&&u!==null?u=Ci(u):(u=ii(n)?As:Dn.current,u=So(e,u));var c=n.getDerivedStateFromProps,p=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function";p||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&D0(e,o,i,u),Ur=!1;var f=e.memoizedState;o.state=f,ec(e,i,o,r),l=e.memoizedState,a!==i||f!==l||ni.current||Ur?(typeof c=="function"&&(Zh(e,n,c,i),l=e.memoizedState),(a=Ur||N0(e,n,a,i,f,l,u))?(p||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,z_(t,e),a=e.memoizedProps,u=e.type===e.elementType?a:Oi(e.type,a),o.props=u,p=e.pendingProps,f=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=Ci(l):(l=ii(n)?As:Dn.current,l=So(e,l));var m=n.getDerivedStateFromProps;(c=typeof m=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==p||f!==l)&&D0(e,o,i,l),Ur=!1,f=e.memoizedState,o.state=f,ec(e,i,o,r);var _=e.memoizedState;a!==p||f!==_||ni.current||Ur?(typeof m=="function"&&(Zh(e,n,m,i),_=e.memoizedState),(u=Ur||N0(e,n,u,i,f,_,l)||!1)?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,_,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,_,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=_),o.props=i,o.state=_,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),i=!1)}return ed(t,e,n,i,s,r)}function ed(t,e,n,i,r,s){cx(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&E0(e,n,!1),Er(t,e,s);i=e.stateNode,HS.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=Eo(e,t.child,null,s),e.child=Eo(e,null,a,s)):Gn(t,e,a,s),e.memoizedState=i.state,r&&E0(e,n,!0),e.child}function fx(t){var e=t.stateNode;e.pendingContext?w0(t,e.pendingContext,e.pendingContext!==e.context):e.context&&w0(t,e.context,!1),Dp(t,e.containerInfo)}function B0(t,e,n,i,r){return wo(),bp(r),e.flags|=256,Gn(t,e,n,i),e.child}var td={dehydrated:null,treeContext:null,retryLane:0};function nd(t){return{baseLanes:t,cachePool:null,transitions:null}}function hx(t,e,n){var i=e.pendingProps,r=Ht.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),Lt(Ht,r&1),t===null)return $h(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Fc(o,i,0,null),t=ws(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=nd(n),e.memoizedState=td,t):Hp(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return GS(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Jr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Jr(a,s):(s=ws(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?nd(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=td,i}return s=t.child,t=s.sibling,i=Jr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Hp(t,e){return e=Fc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function Pl(t,e,n,i){return i!==null&&bp(i),Eo(e,t.child,null,n),t=Hp(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function GS(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=Ef(Error(be(422))),Pl(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Fc({mode:"visible",children:i.children},r,0,null),s=ws(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Eo(e,t.child,null,o),e.child.memoizedState=nd(o),e.memoizedState=td,s);if(!(e.mode&1))return Pl(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(be(419)),i=Ef(s,i,void 0),Pl(t,e,o,i)}if(a=(o&t.childLanes)!==0,ei||a){if(i=hn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,wr(t,r),Wi(i,t,r,-1))}return qp(),i=Ef(Error(be(421))),Pl(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=t1.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,pi=qr(r.nextSibling),mi=e,kt=!0,ki=null,t!==null&&(wi[Ei++]=pr,wi[Ei++]=mr,wi[Ei++]=bs,pr=t.id,mr=t.overflow,bs=e),e=Hp(e,i.children),e.flags|=4096,e)}function H0(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Kh(t.return,e,n)}function Tf(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function dx(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Gn(t,e,i.children,n),i=Ht.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&H0(t,n,e);else if(t.tag===19)H0(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(Lt(Ht,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&tc(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),Tf(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&tc(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}Tf(e,!0,n,null,s);break;case"together":Tf(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Eu(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Er(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Cs|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(be(153));if(e.child!==null){for(t=e.child,n=Jr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Jr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function VS(t,e,n){switch(e.tag){case 3:fx(e),wo();break;case 5:k_(e);break;case 1:ii(e.type)&&Ku(e);break;case 4:Dp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Lt(Qu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Lt(Ht,Ht.current&1),e.flags|=128,null):n&e.child.childLanes?hx(t,e,n):(Lt(Ht,Ht.current&1),t=Er(t,e,n),t!==null?t.sibling:null);Lt(Ht,Ht.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return dx(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Lt(Ht,Ht.current),i)break;return null;case 22:case 23:return e.lanes=0,ux(t,e,n)}return Er(t,e,n)}var px,id,mx,gx;px=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};id=function(){};mx=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,Ms(ir.current);var s=null;switch(n){case"input":r=Th(t,r),i=Th(t,i),s=[];break;case"select":r=Vt({},r,{value:void 0}),i=Vt({},i,{value:void 0}),s=[];break;case"textarea":r=Rh(t,r),i=Rh(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=qu)}Ph(n,i);var o;n=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(Ia.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(u,n)),n=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(Ia.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&It("scroll",t),s||a===l||(s=[])):(s=s||[]).push(u,l))}n&&(s=s||[]).push("style",n);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};gx=function(t,e,n,i){n!==i&&(e.flags|=4)};function Zo(t,e){if(!kt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function bn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function WS(t,e,n){var i=e.pendingProps;switch(Ap(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return bn(e),null;case 1:return ii(e.type)&&$u(),bn(e),null;case 3:return i=e.stateNode,To(),Ft(ni),Ft(Dn),Up(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(Rl(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,ki!==null&&(fd(ki),ki=null))),id(t,e),bn(e),null;case 5:Ip(e);var r=Ms(Ya.current);if(n=e.type,t!==null&&e.stateNode!=null)mx(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(be(166));return bn(e),null}if(t=Ms(ir.current),Rl(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[ji]=e,i[Wa]=s,t=(e.mode&1)!==0,n){case"dialog":It("cancel",i),It("close",i);break;case"iframe":case"object":case"embed":It("load",i);break;case"video":case"audio":for(r=0;r<pa.length;r++)It(pa[r],i);break;case"source":It("error",i);break;case"img":case"image":case"link":It("error",i),It("load",i);break;case"details":It("toggle",i);break;case"input":Zm(i,s),It("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},It("invalid",i);break;case"textarea":Qm(i,s),It("invalid",i)}Ph(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&bl(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&bl(i.textContent,a,t),r=["children",""+a]):Ia.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&It("scroll",i)}switch(n){case"input":xl(i),Jm(i,s,!0);break;case"textarea":xl(i),jm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=qu)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Wv(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[ji]=e,t[Wa]=i,px(t,e,!1,!1),e.stateNode=t;e:{switch(o=Lh(n,i),n){case"dialog":It("cancel",t),It("close",t),r=i;break;case"iframe":case"object":case"embed":It("load",t),r=i;break;case"video":case"audio":for(r=0;r<pa.length;r++)It(pa[r],t);r=i;break;case"source":It("error",t),r=i;break;case"img":case"image":case"link":It("error",t),It("load",t),r=i;break;case"details":It("toggle",t),r=i;break;case"input":Zm(t,i),r=Th(t,i),It("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Vt({},i,{value:void 0}),It("invalid",t);break;case"textarea":Qm(t,i),r=Rh(t,i),It("invalid",t);break;default:r=i}Ph(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?qv(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Xv(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Ua(t,l):typeof l=="number"&&Ua(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Ia.hasOwnProperty(s)?l!=null&&s==="onScroll"&&It("scroll",t):l!=null&&fp(t,s,l,o))}switch(n){case"input":xl(t),Jm(t,i,!1);break;case"textarea":xl(t),jm(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Qr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?po(t,!!i.multiple,s,!1):i.defaultValue!=null&&po(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=qu)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return bn(e),null;case 6:if(t&&e.stateNode!=null)gx(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(be(166));if(n=Ms(Ya.current),Ms(ir.current),Rl(e)){if(i=e.stateNode,n=e.memoizedProps,i[ji]=e,(s=i.nodeValue!==n)&&(t=mi,t!==null))switch(t.tag){case 3:bl(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&bl(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[ji]=e,e.stateNode=i}return bn(e),null;case 13:if(Ft(Ht),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(kt&&pi!==null&&e.mode&1&&!(e.flags&128))I_(),wo(),e.flags|=98560,s=!1;else if(s=Rl(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(be(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(be(317));s[ji]=e}else wo(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;bn(e),s=!1}else ki!==null&&(fd(ki),ki=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Ht.current&1?sn===0&&(sn=3):qp())),e.updateQueue!==null&&(e.flags|=4),bn(e),null);case 4:return To(),id(t,e),t===null&&Ga(e.stateNode.containerInfo),bn(e),null;case 10:return Pp(e.type._context),bn(e),null;case 17:return ii(e.type)&&$u(),bn(e),null;case 19:if(Ft(Ht),s=e.memoizedState,s===null)return bn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Zo(s,!1);else{if(sn!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=tc(t),o!==null){for(e.flags|=128,Zo(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Lt(Ht,Ht.current&1|2),e.child}t=t.sibling}s.tail!==null&&Kt()>bo&&(e.flags|=128,i=!0,Zo(s,!1),e.lanes=4194304)}else{if(!i)if(t=tc(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Zo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!kt)return bn(e),null}else 2*Kt()-s.renderingStartTime>bo&&n!==1073741824&&(e.flags|=128,i=!0,Zo(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Kt(),e.sibling=null,n=Ht.current,Lt(Ht,i?n&1|2:n&1),e):(bn(e),null);case 22:case 23:return Yp(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?fi&1073741824&&(bn(e),e.subtreeFlags&6&&(e.flags|=8192)):bn(e),null;case 24:return null;case 25:return null}throw Error(be(156,e.tag))}function XS(t,e){switch(Ap(e),e.tag){case 1:return ii(e.type)&&$u(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return To(),Ft(ni),Ft(Dn),Up(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Ip(e),null;case 13:if(Ft(Ht),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(be(340));wo()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Ft(Ht),null;case 4:return To(),null;case 10:return Pp(e.type._context),null;case 22:case 23:return Yp(),null;case 24:return null;default:return null}}var Ll=!1,Ln=!1,YS=typeof WeakSet=="function"?WeakSet:Set,Ye=null;function co(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Yt(t,e,i)}else n.current=null}function rd(t,e,n){try{n()}catch(i){Yt(t,e,i)}}var G0=!1;function qS(t,e){if(Hh=Wu,t=M_(),Ep(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,u=0,c=0,p=t,f=null;t:for(;;){for(var m;p!==n||r!==0&&p.nodeType!==3||(a=o+r),p!==s||i!==0&&p.nodeType!==3||(l=o+i),p.nodeType===3&&(o+=p.nodeValue.length),(m=p.firstChild)!==null;)f=p,p=m;for(;;){if(p===t)break t;if(f===n&&++u===r&&(a=o),f===s&&++c===i&&(l=o),(m=p.nextSibling)!==null)break;p=f,f=p.parentNode}p=m}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Gh={focusedElem:t,selectionRange:n},Wu=!1,Ye=e;Ye!==null;)if(e=Ye,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Ye=t;else for(;Ye!==null;){e=Ye;try{var _=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(_!==null){var M=_.memoizedProps,d=_.memoizedState,h=e.stateNode,g=h.getSnapshotBeforeUpdate(e.elementType===e.type?M:Oi(e.type,M),d);h.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(be(163))}}catch(y){Yt(e,e.return,y)}if(t=e.sibling,t!==null){t.return=e.return,Ye=t;break}Ye=e.return}return _=G0,G0=!1,_}function Ta(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&rd(e,n,s)}r=r.next}while(r!==i)}}function Ic(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function sd(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function vx(t){var e=t.alternate;e!==null&&(t.alternate=null,vx(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[ji],delete e[Wa],delete e[Xh],delete e[CS],delete e[PS])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function _x(t){return t.tag===5||t.tag===3||t.tag===4}function V0(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||_x(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function od(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=qu));else if(i!==4&&(t=t.child,t!==null))for(od(t,e,n),t=t.sibling;t!==null;)od(t,e,n),t=t.sibling}function ad(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(ad(t,e,n),t=t.sibling;t!==null;)ad(t,e,n),t=t.sibling}var pn=null,zi=!1;function br(t,e,n){for(n=n.child;n!==null;)xx(t,e,n),n=n.sibling}function xx(t,e,n){if(nr&&typeof nr.onCommitFiberUnmount=="function")try{nr.onCommitFiberUnmount(Ac,n)}catch{}switch(n.tag){case 5:Ln||co(n,e);case 6:var i=pn,r=zi;pn=null,br(t,e,n),pn=i,zi=r,pn!==null&&(zi?(t=pn,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):pn.removeChild(n.stateNode));break;case 18:pn!==null&&(zi?(t=pn,n=n.stateNode,t.nodeType===8?_f(t.parentNode,n):t.nodeType===1&&_f(t,n),ka(t)):_f(pn,n.stateNode));break;case 4:i=pn,r=zi,pn=n.stateNode.containerInfo,zi=!0,br(t,e,n),pn=i,zi=r;break;case 0:case 11:case 14:case 15:if(!Ln&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&rd(n,e,o),r=r.next}while(r!==i)}br(t,e,n);break;case 1:if(!Ln&&(co(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){Yt(n,e,a)}br(t,e,n);break;case 21:br(t,e,n);break;case 22:n.mode&1?(Ln=(i=Ln)||n.memoizedState!==null,br(t,e,n),Ln=i):br(t,e,n);break;default:br(t,e,n)}}function W0(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new YS),e.forEach(function(i){var r=n1.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function Ni(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:pn=a.stateNode,zi=!1;break e;case 3:pn=a.stateNode.containerInfo,zi=!0;break e;case 4:pn=a.stateNode.containerInfo,zi=!0;break e}a=a.return}if(pn===null)throw Error(be(160));xx(s,o,r),pn=null,zi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){Yt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)yx(e,t),e=e.sibling}function yx(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Ni(e,t),$i(t),i&4){try{Ta(3,t,t.return),Ic(3,t)}catch(M){Yt(t,t.return,M)}try{Ta(5,t,t.return)}catch(M){Yt(t,t.return,M)}}break;case 1:Ni(e,t),$i(t),i&512&&n!==null&&co(n,n.return);break;case 5:if(Ni(e,t),$i(t),i&512&&n!==null&&co(n,n.return),t.flags&32){var r=t.stateNode;try{Ua(r,"")}catch(M){Yt(t,t.return,M)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&Gv(r,s),Lh(a,o);var u=Lh(a,s);for(o=0;o<l.length;o+=2){var c=l[o],p=l[o+1];c==="style"?qv(r,p):c==="dangerouslySetInnerHTML"?Xv(r,p):c==="children"?Ua(r,p):fp(r,c,p,u)}switch(a){case"input":Ah(r,s);break;case"textarea":Vv(r,s);break;case"select":var f=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var m=s.value;m!=null?po(r,!!s.multiple,m,!1):f!==!!s.multiple&&(s.defaultValue!=null?po(r,!!s.multiple,s.defaultValue,!0):po(r,!!s.multiple,s.multiple?[]:"",!1))}r[Wa]=s}catch(M){Yt(t,t.return,M)}}break;case 6:if(Ni(e,t),$i(t),i&4){if(t.stateNode===null)throw Error(be(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(M){Yt(t,t.return,M)}}break;case 3:if(Ni(e,t),$i(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{ka(e.containerInfo)}catch(M){Yt(t,t.return,M)}break;case 4:Ni(e,t),$i(t);break;case 13:Ni(e,t),$i(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Wp=Kt())),i&4&&W0(t);break;case 22:if(c=n!==null&&n.memoizedState!==null,t.mode&1?(Ln=(u=Ln)||c,Ni(e,t),Ln=u):Ni(e,t),$i(t),i&8192){if(u=t.memoizedState!==null,(t.stateNode.isHidden=u)&&!c&&t.mode&1)for(Ye=t,c=t.child;c!==null;){for(p=Ye=c;Ye!==null;){switch(f=Ye,m=f.child,f.tag){case 0:case 11:case 14:case 15:Ta(4,f,f.return);break;case 1:co(f,f.return);var _=f.stateNode;if(typeof _.componentWillUnmount=="function"){i=f,n=f.return;try{e=i,_.props=e.memoizedProps,_.state=e.memoizedState,_.componentWillUnmount()}catch(M){Yt(i,n,M)}}break;case 5:co(f,f.return);break;case 22:if(f.memoizedState!==null){Y0(p);continue}}m!==null?(m.return=f,Ye=m):Y0(p)}c=c.sibling}e:for(c=null,p=t;;){if(p.tag===5){if(c===null){c=p;try{r=p.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=p.stateNode,l=p.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Yv("display",o))}catch(M){Yt(t,t.return,M)}}}else if(p.tag===6){if(c===null)try{p.stateNode.nodeValue=u?"":p.memoizedProps}catch(M){Yt(t,t.return,M)}}else if((p.tag!==22&&p.tag!==23||p.memoizedState===null||p===t)&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===t)break e;for(;p.sibling===null;){if(p.return===null||p.return===t)break e;c===p&&(c=null),p=p.return}c===p&&(c=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:Ni(e,t),$i(t),i&4&&W0(t);break;case 21:break;default:Ni(e,t),$i(t)}}function $i(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(_x(n)){var i=n;break e}n=n.return}throw Error(be(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Ua(r,""),i.flags&=-33);var s=V0(t);ad(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=V0(t);od(t,a,o);break;default:throw Error(be(161))}}catch(l){Yt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function $S(t,e,n){Ye=t,Mx(t)}function Mx(t,e,n){for(var i=(t.mode&1)!==0;Ye!==null;){var r=Ye,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||Ll;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||Ln;a=Ll;var u=Ln;if(Ll=o,(Ln=l)&&!u)for(Ye=r;Ye!==null;)o=Ye,l=o.child,o.tag===22&&o.memoizedState!==null?q0(r):l!==null?(l.return=o,Ye=l):q0(r);for(;s!==null;)Ye=s,Mx(s),s=s.sibling;Ye=r,Ll=a,Ln=u}X0(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Ye=s):X0(t)}}function X0(t){for(;Ye!==null;){var e=Ye;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Ln||Ic(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Ln)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:Oi(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&C0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}C0(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var p=c.dehydrated;p!==null&&ka(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(be(163))}Ln||e.flags&512&&sd(e)}catch(f){Yt(e,e.return,f)}}if(e===t){Ye=null;break}if(n=e.sibling,n!==null){n.return=e.return,Ye=n;break}Ye=e.return}}function Y0(t){for(;Ye!==null;){var e=Ye;if(e===t){Ye=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Ye=n;break}Ye=e.return}}function q0(t){for(;Ye!==null;){var e=Ye;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Ic(4,e)}catch(l){Yt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Yt(e,r,l)}}var s=e.return;try{sd(e)}catch(l){Yt(e,s,l)}break;case 5:var o=e.return;try{sd(e)}catch(l){Yt(e,o,l)}}}catch(l){Yt(e,e.return,l)}if(e===t){Ye=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Ye=a;break}Ye=e.return}}var KS=Math.ceil,rc=Tr.ReactCurrentDispatcher,Gp=Tr.ReactCurrentOwner,Ri=Tr.ReactCurrentBatchConfig,St=0,hn=null,en=null,yn=0,fi=0,fo=rs(0),sn=0,Za=null,Cs=0,Uc=0,Vp=0,Aa=null,Jn=null,Wp=0,bo=1/0,hr=null,sc=!1,ld=null,Kr=null,Nl=!1,Hr=null,oc=0,ba=0,ud=null,Tu=-1,Au=0;function Vn(){return St&6?Kt():Tu!==-1?Tu:Tu=Kt()}function Zr(t){return t.mode&1?St&2&&yn!==0?yn&-yn:NS.transition!==null?(Au===0&&(Au=s_()),Au):(t=At,t!==0||(t=window.event,t=t===void 0?16:h_(t.type)),t):1}function Wi(t,e,n,i){if(50<ba)throw ba=0,ud=null,Error(be(185));ol(t,n,i),(!(St&2)||t!==hn)&&(t===hn&&(!(St&2)&&(Uc|=n),sn===4&&zr(t,yn)),ri(t,i),n===1&&St===0&&!(e.mode&1)&&(bo=Kt()+500,Lc&&ss()))}function ri(t,e){var n=t.callbackNode;NM(t,e);var i=Vu(t,t===hn?yn:0);if(i===0)n!==null&&n0(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&n0(n),e===1)t.tag===0?LS($0.bind(null,t)):L_($0.bind(null,t)),bS(function(){!(St&6)&&ss()}),n=null;else{switch(o_(i)){case 1:n=gp;break;case 4:n=i_;break;case 16:n=Gu;break;case 536870912:n=r_;break;default:n=Gu}n=Cx(n,Sx.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function Sx(t,e){if(Tu=-1,Au=0,St&6)throw Error(be(327));var n=t.callbackNode;if(xo()&&t.callbackNode!==n)return null;var i=Vu(t,t===hn?yn:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=ac(t,i);else{e=i;var r=St;St|=2;var s=Ex();(hn!==t||yn!==e)&&(hr=null,bo=Kt()+500,Ss(t,e));do try{QS();break}catch(a){wx(t,a)}while(!0);Cp(),rc.current=s,St=r,en!==null?e=0:(hn=null,yn=0,e=sn)}if(e!==0){if(e===2&&(r=Fh(t),r!==0&&(i=r,e=cd(t,r))),e===1)throw n=Za,Ss(t,0),zr(t,i),ri(t,Kt()),n;if(e===6)zr(t,i);else{if(r=t.current.alternate,!(i&30)&&!ZS(r)&&(e=ac(t,i),e===2&&(s=Fh(t),s!==0&&(i=s,e=cd(t,s))),e===1))throw n=Za,Ss(t,0),zr(t,i),ri(t,Kt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(be(345));case 2:_s(t,Jn,hr);break;case 3:if(zr(t,i),(i&130023424)===i&&(e=Wp+500-Kt(),10<e)){if(Vu(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Vn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=Wh(_s.bind(null,t,Jn,hr),e);break}_s(t,Jn,hr);break;case 4:if(zr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-Vi(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Kt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*KS(i/1960))-i,10<i){t.timeoutHandle=Wh(_s.bind(null,t,Jn,hr),i);break}_s(t,Jn,hr);break;case 5:_s(t,Jn,hr);break;default:throw Error(be(329))}}}return ri(t,Kt()),t.callbackNode===n?Sx.bind(null,t):null}function cd(t,e){var n=Aa;return t.current.memoizedState.isDehydrated&&(Ss(t,e).flags|=256),t=ac(t,e),t!==2&&(e=Jn,Jn=n,e!==null&&fd(e)),t}function fd(t){Jn===null?Jn=t:Jn.push.apply(Jn,t)}function ZS(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!Xi(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function zr(t,e){for(e&=~Vp,e&=~Uc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Vi(e),i=1<<n;t[n]=-1,e&=~i}}function $0(t){if(St&6)throw Error(be(327));xo();var e=Vu(t,0);if(!(e&1))return ri(t,Kt()),null;var n=ac(t,e);if(t.tag!==0&&n===2){var i=Fh(t);i!==0&&(e=i,n=cd(t,i))}if(n===1)throw n=Za,Ss(t,0),zr(t,e),ri(t,Kt()),n;if(n===6)throw Error(be(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,_s(t,Jn,hr),ri(t,Kt()),null}function Xp(t,e){var n=St;St|=1;try{return t(e)}finally{St=n,St===0&&(bo=Kt()+500,Lc&&ss())}}function Ps(t){Hr!==null&&Hr.tag===0&&!(St&6)&&xo();var e=St;St|=1;var n=Ri.transition,i=At;try{if(Ri.transition=null,At=1,t)return t()}finally{At=i,Ri.transition=n,St=e,!(St&6)&&ss()}}function Yp(){fi=fo.current,Ft(fo)}function Ss(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,AS(n)),en!==null)for(n=en.return;n!==null;){var i=n;switch(Ap(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&$u();break;case 3:To(),Ft(ni),Ft(Dn),Up();break;case 5:Ip(i);break;case 4:To();break;case 13:Ft(Ht);break;case 19:Ft(Ht);break;case 10:Pp(i.type._context);break;case 22:case 23:Yp()}n=n.return}if(hn=t,en=t=Jr(t.current,null),yn=fi=e,sn=0,Za=null,Vp=Uc=Cs=0,Jn=Aa=null,ys!==null){for(e=0;e<ys.length;e++)if(n=ys[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}ys=null}return t}function wx(t,e){do{var n=en;try{if(Cp(),Su.current=ic,nc){for(var i=Gt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}nc=!1}if(Rs=0,cn=rn=Gt=null,Ea=!1,qa=0,Gp.current=null,n===null||n.return===null){sn=1,Za=e,en=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=yn,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=a,p=c.tag;if(!(c.mode&1)&&(p===0||p===11||p===15)){var f=c.alternate;f?(c.updateQueue=f.updateQueue,c.memoizedState=f.memoizedState,c.lanes=f.lanes):(c.updateQueue=null,c.memoizedState=null)}var m=U0(o);if(m!==null){m.flags&=-257,F0(m,o,a,s,e),m.mode&1&&I0(s,u,e),e=m,l=u;var _=e.updateQueue;if(_===null){var M=new Set;M.add(l),e.updateQueue=M}else _.add(l);break e}else{if(!(e&1)){I0(s,u,e),qp();break e}l=Error(be(426))}}else if(kt&&a.mode&1){var d=U0(o);if(d!==null){!(d.flags&65536)&&(d.flags|=256),F0(d,o,a,s,e),bp(Ao(l,a));break e}}s=l=Ao(l,a),sn!==4&&(sn=2),Aa===null?Aa=[s]:Aa.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var h=ox(s,l,e);R0(s,h);break e;case 1:a=l;var g=s.type,x=s.stateNode;if(!(s.flags&128)&&(typeof g.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(Kr===null||!Kr.has(x)))){s.flags|=65536,e&=-e,s.lanes|=e;var y=ax(s,a,e);R0(s,y);break e}}s=s.return}while(s!==null)}Ax(n)}catch(E){e=E,en===n&&n!==null&&(en=n=n.return);continue}break}while(!0)}function Ex(){var t=rc.current;return rc.current=ic,t===null?ic:t}function qp(){(sn===0||sn===3||sn===2)&&(sn=4),hn===null||!(Cs&268435455)&&!(Uc&268435455)||zr(hn,yn)}function ac(t,e){var n=St;St|=2;var i=Ex();(hn!==t||yn!==e)&&(hr=null,Ss(t,e));do try{JS();break}catch(r){wx(t,r)}while(!0);if(Cp(),St=n,rc.current=i,en!==null)throw Error(be(261));return hn=null,yn=0,sn}function JS(){for(;en!==null;)Tx(en)}function QS(){for(;en!==null&&!wM();)Tx(en)}function Tx(t){var e=Rx(t.alternate,t,fi);t.memoizedProps=t.pendingProps,e===null?Ax(t):en=e,Gp.current=null}function Ax(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=XS(n,e),n!==null){n.flags&=32767,en=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{sn=6,en=null;return}}else if(n=WS(n,e,fi),n!==null){en=n;return}if(e=e.sibling,e!==null){en=e;return}en=e=t}while(e!==null);sn===0&&(sn=5)}function _s(t,e,n){var i=At,r=Ri.transition;try{Ri.transition=null,At=1,jS(t,e,n,i)}finally{Ri.transition=r,At=i}return null}function jS(t,e,n,i){do xo();while(Hr!==null);if(St&6)throw Error(be(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(be(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(DM(t,s),t===hn&&(en=hn=null,yn=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Nl||(Nl=!0,Cx(Gu,function(){return xo(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=Ri.transition,Ri.transition=null;var o=At;At=1;var a=St;St|=4,Gp.current=null,qS(t,n),yx(n,t),xS(Gh),Wu=!!Hh,Gh=Hh=null,t.current=n,$S(n),EM(),St=a,At=o,Ri.transition=s}else t.current=n;if(Nl&&(Nl=!1,Hr=t,oc=r),s=t.pendingLanes,s===0&&(Kr=null),bM(n.stateNode),ri(t,Kt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(sc)throw sc=!1,t=ld,ld=null,t;return oc&1&&t.tag!==0&&xo(),s=t.pendingLanes,s&1?t===ud?ba++:(ba=0,ud=t):ba=0,ss(),null}function xo(){if(Hr!==null){var t=o_(oc),e=Ri.transition,n=At;try{if(Ri.transition=null,At=16>t?16:t,Hr===null)var i=!1;else{if(t=Hr,Hr=null,oc=0,St&6)throw Error(be(331));var r=St;for(St|=4,Ye=t.current;Ye!==null;){var s=Ye,o=s.child;if(Ye.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(Ye=u;Ye!==null;){var c=Ye;switch(c.tag){case 0:case 11:case 15:Ta(8,c,s)}var p=c.child;if(p!==null)p.return=c,Ye=p;else for(;Ye!==null;){c=Ye;var f=c.sibling,m=c.return;if(vx(c),c===u){Ye=null;break}if(f!==null){f.return=m,Ye=f;break}Ye=m}}}var _=s.alternate;if(_!==null){var M=_.child;if(M!==null){_.child=null;do{var d=M.sibling;M.sibling=null,M=d}while(M!==null)}}Ye=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Ye=o;else e:for(;Ye!==null;){if(s=Ye,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Ta(9,s,s.return)}var h=s.sibling;if(h!==null){h.return=s.return,Ye=h;break e}Ye=s.return}}var g=t.current;for(Ye=g;Ye!==null;){o=Ye;var x=o.child;if(o.subtreeFlags&2064&&x!==null)x.return=o,Ye=x;else e:for(o=g;Ye!==null;){if(a=Ye,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Ic(9,a)}}catch(E){Yt(a,a.return,E)}if(a===o){Ye=null;break e}var y=a.sibling;if(y!==null){y.return=a.return,Ye=y;break e}Ye=a.return}}if(St=r,ss(),nr&&typeof nr.onPostCommitFiberRoot=="function")try{nr.onPostCommitFiberRoot(Ac,t)}catch{}i=!0}return i}finally{At=n,Ri.transition=e}}return!1}function K0(t,e,n){e=Ao(n,e),e=ox(t,e,1),t=$r(t,e,1),e=Vn(),t!==null&&(ol(t,1,e),ri(t,e))}function Yt(t,e,n){if(t.tag===3)K0(t,t,n);else for(;e!==null;){if(e.tag===3){K0(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Kr===null||!Kr.has(i))){t=Ao(n,t),t=ax(e,t,1),e=$r(e,t,1),t=Vn(),e!==null&&(ol(e,1,t),ri(e,t));break}}e=e.return}}function e1(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Vn(),t.pingedLanes|=t.suspendedLanes&n,hn===t&&(yn&n)===n&&(sn===4||sn===3&&(yn&130023424)===yn&&500>Kt()-Wp?Ss(t,0):Vp|=n),ri(t,e)}function bx(t,e){e===0&&(t.mode&1?(e=Sl,Sl<<=1,!(Sl&130023424)&&(Sl=4194304)):e=1);var n=Vn();t=wr(t,e),t!==null&&(ol(t,e,n),ri(t,n))}function t1(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),bx(t,n)}function n1(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(be(314))}i!==null&&i.delete(e),bx(t,n)}var Rx;Rx=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||ni.current)ei=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return ei=!1,VS(t,e,n);ei=!!(t.flags&131072)}else ei=!1,kt&&e.flags&1048576&&N_(e,Ju,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Eu(t,e),t=e.pendingProps;var r=So(e,Dn.current);_o(e,n),r=Op(null,e,i,t,r,n);var s=zp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,ii(i)?(s=!0,Ku(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Np(e),r.updater=Dc,e.stateNode=r,r._reactInternals=e,Jh(e,i,t,n),e=ed(null,e,i,!0,s,n)):(e.tag=0,kt&&s&&Tp(e),Gn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Eu(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=r1(i),t=Oi(i,t),r){case 0:e=jh(null,e,i,t,n);break e;case 1:e=k0(null,e,i,t,n);break e;case 11:e=O0(null,e,i,t,n);break e;case 14:e=z0(null,e,i,Oi(i.type,t),n);break e}throw Error(be(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Oi(i,r),jh(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Oi(i,r),k0(t,e,i,r,n);case 3:e:{if(fx(e),t===null)throw Error(be(387));i=e.pendingProps,s=e.memoizedState,r=s.element,z_(t,e),ec(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Ao(Error(be(423)),e),e=B0(t,e,i,n,r);break e}else if(i!==r){r=Ao(Error(be(424)),e),e=B0(t,e,i,n,r);break e}else for(pi=qr(e.stateNode.containerInfo.firstChild),mi=e,kt=!0,ki=null,n=F_(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(wo(),i===r){e=Er(t,e,n);break e}Gn(t,e,i,n)}e=e.child}return e;case 5:return k_(e),t===null&&$h(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,Vh(i,r)?o=null:s!==null&&Vh(i,s)&&(e.flags|=32),cx(t,e),Gn(t,e,o,n),e.child;case 6:return t===null&&$h(e),null;case 13:return hx(t,e,n);case 4:return Dp(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=Eo(e,null,i,n):Gn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Oi(i,r),O0(t,e,i,r,n);case 7:return Gn(t,e,e.pendingProps,n),e.child;case 8:return Gn(t,e,e.pendingProps.children,n),e.child;case 12:return Gn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Lt(Qu,i._currentValue),i._currentValue=o,s!==null)if(Xi(s.value,o)){if(s.children===r.children&&!ni.current){e=Er(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=vr(-1,n&-n),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),Kh(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(be(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Kh(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Gn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,_o(e,n),r=Ci(r),i=i(r),e.flags|=1,Gn(t,e,i,n),e.child;case 14:return i=e.type,r=Oi(i,e.pendingProps),r=Oi(i.type,r),z0(t,e,i,r,n);case 15:return lx(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Oi(i,r),Eu(t,e),e.tag=1,ii(i)?(t=!0,Ku(e)):t=!1,_o(e,n),sx(e,i,r),Jh(e,i,r,n),ed(null,e,i,!0,t,n);case 19:return dx(t,e,n);case 22:return ux(t,e,n)}throw Error(be(156,e.tag))};function Cx(t,e){return n_(t,e)}function i1(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function bi(t,e,n,i){return new i1(t,e,n,i)}function $p(t){return t=t.prototype,!(!t||!t.isReactComponent)}function r1(t){if(typeof t=="function")return $p(t)?1:0;if(t!=null){if(t=t.$$typeof,t===dp)return 11;if(t===pp)return 14}return 2}function Jr(t,e){var n=t.alternate;return n===null?(n=bi(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function bu(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")$p(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case to:return ws(n.children,r,s,e);case hp:o=8,r|=8;break;case Mh:return t=bi(12,n,e,r|2),t.elementType=Mh,t.lanes=s,t;case Sh:return t=bi(13,n,e,r),t.elementType=Sh,t.lanes=s,t;case wh:return t=bi(19,n,e,r),t.elementType=wh,t.lanes=s,t;case kv:return Fc(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Ov:o=10;break e;case zv:o=9;break e;case dp:o=11;break e;case pp:o=14;break e;case Ir:o=16,i=null;break e}throw Error(be(130,t==null?t:typeof t,""))}return e=bi(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function ws(t,e,n,i){return t=bi(7,t,i,e),t.lanes=n,t}function Fc(t,e,n,i){return t=bi(22,t,i,e),t.elementType=kv,t.lanes=n,t.stateNode={isHidden:!1},t}function Af(t,e,n){return t=bi(6,t,null,e),t.lanes=n,t}function bf(t,e,n){return e=bi(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function s1(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=af(0),this.expirationTimes=af(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=af(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Kp(t,e,n,i,r,s,o,a,l){return t=new s1(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=bi(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Np(s),t}function o1(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:eo,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function Px(t){if(!t)return jr;t=t._reactInternals;e:{if(Ds(t)!==t||t.tag!==1)throw Error(be(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(ii(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(be(171))}if(t.tag===1){var n=t.type;if(ii(n))return P_(t,n,e)}return e}function Lx(t,e,n,i,r,s,o,a,l){return t=Kp(n,i,!0,t,r,s,o,a,l),t.context=Px(null),n=t.current,i=Vn(),r=Zr(n),s=vr(i,r),s.callback=e??null,$r(n,s,r),t.current.lanes=r,ol(t,r,i),ri(t,i),t}function Oc(t,e,n,i){var r=e.current,s=Vn(),o=Zr(r);return n=Px(n),e.context===null?e.context=n:e.pendingContext=n,e=vr(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=$r(r,e,o),t!==null&&(Wi(t,r,o,s),Mu(t,r,o)),o}function lc(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Z0(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Zp(t,e){Z0(t,e),(t=t.alternate)&&Z0(t,e)}function a1(){return null}var Nx=typeof reportError=="function"?reportError:function(t){console.error(t)};function Jp(t){this._internalRoot=t}zc.prototype.render=Jp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(be(409));Oc(t,e,null,null)};zc.prototype.unmount=Jp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Ps(function(){Oc(null,t,null,null)}),e[Sr]=null}};function zc(t){this._internalRoot=t}zc.prototype.unstable_scheduleHydration=function(t){if(t){var e=u_();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Or.length&&e!==0&&e<Or[n].priority;n++);Or.splice(n,0,t),n===0&&f_(t)}};function Qp(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function kc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function J0(){}function l1(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=lc(o);s.call(u)}}var o=Lx(e,i,t,0,null,!1,!1,"",J0);return t._reactRootContainer=o,t[Sr]=o.current,Ga(t.nodeType===8?t.parentNode:t),Ps(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=lc(l);a.call(u)}}var l=Kp(t,0,!1,null,null,!1,!1,"",J0);return t._reactRootContainer=l,t[Sr]=l.current,Ga(t.nodeType===8?t.parentNode:t),Ps(function(){Oc(e,l,n,i)}),l}function Bc(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=lc(o);a.call(l)}}Oc(e,o,t,r)}else o=l1(n,e,t,r,i);return lc(o)}a_=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=da(e.pendingLanes);n!==0&&(vp(e,n|1),ri(e,Kt()),!(St&6)&&(bo=Kt()+500,ss()))}break;case 13:Ps(function(){var i=wr(t,1);if(i!==null){var r=Vn();Wi(i,t,1,r)}}),Zp(t,1)}};_p=function(t){if(t.tag===13){var e=wr(t,134217728);if(e!==null){var n=Vn();Wi(e,t,134217728,n)}Zp(t,134217728)}};l_=function(t){if(t.tag===13){var e=Zr(t),n=wr(t,e);if(n!==null){var i=Vn();Wi(n,t,e,i)}Zp(t,e)}};u_=function(){return At};c_=function(t,e){var n=At;try{return At=t,e()}finally{At=n}};Dh=function(t,e,n){switch(e){case"input":if(Ah(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=Pc(i);if(!r)throw Error(be(90));Hv(i),Ah(i,r)}}}break;case"textarea":Vv(t,n);break;case"select":e=n.value,e!=null&&po(t,!!n.multiple,e,!1)}};Zv=Xp;Jv=Ps;var u1={usingClientEntryPoint:!1,Events:[ll,so,Pc,$v,Kv,Xp]},Jo={findFiberByHostInstance:xs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},c1={bundleType:Jo.bundleType,version:Jo.version,rendererPackageName:Jo.rendererPackageName,rendererConfig:Jo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Tr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=e_(t),t===null?null:t.stateNode},findFiberByHostInstance:Jo.findFiberByHostInstance||a1,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Dl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Dl.isDisabled&&Dl.supportsFiber)try{Ac=Dl.inject(c1),nr=Dl}catch{}}_i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=u1;_i.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Qp(e))throw Error(be(200));return o1(t,e,null,n)};_i.createRoot=function(t,e){if(!Qp(t))throw Error(be(299));var n=!1,i="",r=Nx;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Kp(t,1,!1,null,null,n,!1,i,r),t[Sr]=e.current,Ga(t.nodeType===8?t.parentNode:t),new Jp(e)};_i.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(be(188)):(t=Object.keys(t).join(","),Error(be(268,t)));return t=e_(e),t=t===null?null:t.stateNode,t};_i.flushSync=function(t){return Ps(t)};_i.hydrate=function(t,e,n){if(!kc(e))throw Error(be(200));return Bc(null,t,e,!0,n)};_i.hydrateRoot=function(t,e,n){if(!Qp(t))throw Error(be(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=Nx;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=Lx(e,null,t,1,n??null,r,!1,s,o),t[Sr]=e.current,Ga(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new zc(e)};_i.render=function(t,e,n){if(!kc(e))throw Error(be(200));return Bc(null,t,e,!1,n)};_i.unmountComponentAtNode=function(t){if(!kc(t))throw Error(be(40));return t._reactRootContainer?(Ps(function(){Bc(null,null,t,!1,function(){t._reactRootContainer=null,t[Sr]=null})}),!0):!1};_i.unstable_batchedUpdates=Xp;_i.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!kc(n))throw Error(be(200));if(t==null||t._reactInternals===void 0)throw Error(be(38));return Bc(t,e,n,!1,i)};_i.version="18.3.1-next-f1338f8080-20240426";function Dx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Dx)}catch(t){console.error(t)}}Dx(),Dv.exports=_i;var f1=Dv.exports,Ix,Q0=f1;Ix=Q0.createRoot,Q0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const jp="187",h1=0,j0=1,d1=2,Ru=1,Ux=2,ma=3,es=0,Wn=1,vn=2,Es=0,Ra=1,Hi=2,eg=3,tg=4,p1=5,js=100,m1=101,g1=102,v1=103,_1=104,x1=200,y1=201,M1=202,S1=203,Fx=204,Ox=205,w1=206,E1=207,T1=208,A1=209,b1=210,R1=211,C1=212,P1=213,L1=214,hd=0,dd=1,pd=2,Ja=3,md=4,gd=5,vd=6,_d=7,zx=0,N1=1,D1=2,_r=0,em=1,tm=2,nm=3,Hc=4,im=5,rm=6,sm=7,kx=300,Ro=301,Qa=302,Rf=303,Cf=304,ja=1e3,gr=1001,xd=1002,_n=1003,I1=1004,Il=1005,ti=1006,Pf=1007,Gr=1008,di=1009,Bx=1010,Hx=1011,el=1012,om=1013,rr=1014,er=1015,Xn=1016,am=1017,lm=1018,Co=1020,Gx=35902,Vx=35899,Wx=1021,Xx=1022,tr=1023,ts=1026,Vr=1027,Yx=1028,um=1029,Ls=1030,cm=1031,fm=1033,Cu=33776,Pu=33777,Lu=33778,Nu=33779,yd=35840,Md=35841,Sd=35842,wd=35843,Ed=36196,Td=37492,Ad=37496,bd=37488,Rd=37489,uc=37490,Cd=37491,Pd=37808,Ld=37809,Nd=37810,Dd=37811,Id=37812,Ud=37813,Fd=37814,Od=37815,zd=37816,kd=37817,Bd=37818,Hd=37819,Gd=37820,Vd=37821,Wd=36492,Xd=36494,Yd=36495,qd=36283,$d=36284,cc=36285,Kd=36286,U1=3200,Zd=0,F1=1,kr="",gn="srgb",fc="srgb-linear",hc="linear",Et="srgb",Lf=7680,O1=519,z1=512,k1=513,B1=514,qx=515,H1=516,G1=517,$x=518,Kx=519,Zx=35044,Ca=35048,ng="300 es",Gi=2e3,tl=2001;function V1(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function dc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function W1(){const t=dc("canvas");return t.style.display="block",t}const ig={};function pc(...t){const e="THREE."+t.shift();console.log(e,...t)}function Jx(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function tt(...t){t=Jx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function wt(...t){t=Jx(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Du(...t){const e=t.join(" ");e in ig||(ig[e]=!0,tt(...t))}function X1(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const Y1={[hd]:hd,[pd]:vd,[md]:md,[Ja]:gd,[dd]:dd,[vd]:pd,[_d]:_d,[gd]:Ja};class Is{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let rg=1234567;const Pa=Math.PI/180,nl=180/Math.PI;function os(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rn[t&255]+Rn[t>>8&255]+Rn[t>>16&255]+Rn[t>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[n&63|128]+Rn[n>>8&255]+"-"+Rn[n>>16&255]+Rn[n>>24&255]+Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]).toLowerCase()}function mt(t,e,n){return Math.max(e,Math.min(n,t))}function hm(t,e){return(t%e+e)%e}function q1(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)}function $1(t,e,n){return t!==e?(n-t)/(e-t):0}function La(t,e,n){return(1-n)*t+n*e}function K1(t,e,n,i){return La(t,e,1-Math.exp(-n*i))}function Z1(t,e=1){return e-Math.abs(hm(t,e*2)-e)}function J1(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function Q1(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function j1(t,e){return t+Math.floor(Math.random()*(e-t+1))}function ew(t,e){return t+Math.random()*(e-t)}function tw(t){return t*(.5-Math.random())}function nw(t){t!==void 0&&(rg=t);let e=rg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function iw(t){return t*Pa}function rw(t){return t*nl}function sw(t){return t>0&&Number.isInteger(t)&&2**Math.round(Math.log2(t))===t}function ow(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function Qx(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function aw(t,e,n,i,r){const s=Math.cos,o=Math.sin,a=s(n/2),l=o(n/2),u=s((e+i)/2),c=o((e+i)/2),p=s((e-i)/2),f=o((e-i)/2),m=s((i-e)/2),_=o((i-e)/2);switch(r){case"XYX":t.set(a*c,l*p,l*f,a*u);break;case"YZY":t.set(l*f,a*c,l*p,a*u);break;case"ZXZ":t.set(l*p,l*f,a*c,a*u);break;case"XZX":t.set(a*c,l*_,l*m,a*u);break;case"YXY":t.set(l*m,a*c,l*_,a*u);break;case"ZYZ":t.set(l*_,l*m,a*c,a*u);break;default:tt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Gc(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function dm(t,e){if(e.constructor===Float32Array)return t;const n=Gc(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function pm(t,e){if(e.constructor===Float32Array)return t;const n=Gc(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const lw={DEG2RAD:Pa,RAD2DEG:nl,generateUUID:os,clamp:mt,euclideanModulo:hm,mapLinear:q1,inverseLerp:$1,lerp:La,damp:K1,pingpong:Z1,smoothstep:J1,smootherstep:Q1,randInt:j1,randFloat:ew,randFloatSpread:tw,seededRandom:nw,degToRad:iw,radToDeg:rw,isPowerOfTwo:sw,ceilPowerOfTwo:ow,floorPowerOfTwo:Qx,setQuaternionFromProperEuler:aw,normalize:pm,denormalize:dm},Cm=class Cm{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=mt(this.x,e.x,n.x),this.y=mt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=mt(this.x,e,n),this.y=mt(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Cm.prototype.isVector2=!0;let De=Cm;class Oo{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],u=i[r+1],c=i[r+2],p=i[r+3],f=s[o+0],m=s[o+1],_=s[o+2],M=s[o+3];if(p!==M||l!==f||u!==m||c!==_){let d=l*f+u*m+c*_+p*M;d<0&&(f=-f,m=-m,_=-_,M=-M,d=-d);let h=1-a;if(d<.9995){const g=Math.acos(d),x=Math.sin(g);h=Math.sin(h*g)/x,a=Math.sin(a*g)/x,l=l*h+f*a,u=u*h+m*a,c=c*h+_*a,p=p*h+M*a}else{l=l*h+f*a,u=u*h+m*a,c=c*h+_*a,p=p*h+M*a;const g=1/Math.sqrt(l*l+u*u+c*c+p*p);l*=g,u*=g,c*=g,p*=g}}e[n]=l,e[n+1]=u,e[n+2]=c,e[n+3]=p}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],c=i[r+3],p=s[o],f=s[o+1],m=s[o+2],_=s[o+3];return e[n]=a*_+c*p+l*m-u*f,e[n+1]=l*_+c*f+u*p-a*m,e[n+2]=u*_+c*m+a*f-l*p,e[n+3]=c*_-a*p-l*f-u*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(r/2),p=a(s/2),f=l(i/2),m=l(r/2),_=l(s/2);switch(o){case"XYZ":this._x=f*c*p+u*m*_,this._y=u*m*p-f*c*_,this._z=u*c*_+f*m*p,this._w=u*c*p-f*m*_;break;case"YXZ":this._x=f*c*p+u*m*_,this._y=u*m*p-f*c*_,this._z=u*c*_-f*m*p,this._w=u*c*p+f*m*_;break;case"ZXY":this._x=f*c*p-u*m*_,this._y=u*m*p+f*c*_,this._z=u*c*_+f*m*p,this._w=u*c*p-f*m*_;break;case"ZYX":this._x=f*c*p-u*m*_,this._y=u*m*p+f*c*_,this._z=u*c*_-f*m*p,this._w=u*c*p+f*m*_;break;case"YZX":this._x=f*c*p+u*m*_,this._y=u*m*p+f*c*_,this._z=u*c*_-f*m*p,this._w=u*c*p-f*m*_;break;case"XZY":this._x=f*c*p-u*m*_,this._y=u*m*p-f*c*_,this._z=u*c*_+f*m*p,this._w=u*c*p+f*m*_;break;default:tt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],u=n[2],c=n[6],p=n[10],f=i+a+p;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(c-l)*m,this._y=(s-u)*m,this._z=(o-r)*m}else if(i>a&&i>p){const m=2*Math.sqrt(1+i-a-p);this._w=(c-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+u)/m}else if(a>p){const m=2*Math.sqrt(1+a-i-p);this._w=(s-u)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+c)/m}else{const m=2*Math.sqrt(1+p-i-a);this._w=(o-r)/m,this._x=(s+u)/m,this._y=(l+c)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,u=n._z,c=n._w;return this._x=i*c+o*a+r*u-s*l,this._y=r*c+o*l+s*a-i*u,this._z=s*c+o*u+i*l-r*a,this._w=o*c-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-n;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,n=Math.sin(n*u)/c,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Pm=class Pm{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(sg.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(sg.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),c=2*(a*n-s*r),p=2*(s*i-o*n);return this.x=n+l*u+o*p-a*c,this.y=i+l*c+a*u-s*p,this.z=r+l*p+s*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=mt(this.x,e.x,n.x),this.y=mt(this.y,e.y,n.y),this.z=mt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=mt(this.x,e,n),this.y=mt(this.y,e,n),this.z=mt(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Nf.copy(this).projectOnVector(e),this.sub(Nf)}reflect(e){return this.sub(Nf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Pm.prototype.isVector3=!0;let I=Pm;const Nf=new I,sg=new Oo,Lm=class Lm{constructor(e,n,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,u)}set(e,n,i,r,s,o,a,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=n,c[4]=s,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],p=i[7],f=i[2],m=i[5],_=i[8],M=r[0],d=r[3],h=r[6],g=r[1],x=r[4],y=r[7],E=r[2],T=r[5],v=r[8];return s[0]=o*M+a*g+l*E,s[3]=o*d+a*x+l*T,s[6]=o*h+a*y+l*v,s[1]=u*M+c*g+p*E,s[4]=u*d+c*x+p*T,s[7]=u*h+c*y+p*v,s[2]=f*M+m*g+_*E,s[5]=f*d+m*x+_*T,s[8]=f*h+m*y+_*v,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return n*o*c-n*a*u-i*s*c+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],p=c*o-a*u,f=a*l-c*s,m=u*s-o*l,_=n*p+i*f+r*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return e[0]=p*M,e[1]=(r*u-c*i)*M,e[2]=(a*i-r*o)*M,e[3]=f*M,e[4]=(c*n-r*l)*M,e[5]=(r*s-a*n)*M,e[6]=m*M,e[7]=(i*l-u*n)*M,e[8]=(o*n-i*s)*M,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+n,0,0,1),this}scale(e,n){return Du("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Df.makeScale(e,n)),this}rotate(e){return Du("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Df.makeRotation(-e)),this}translate(e,n){return Du("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Df.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Lm.prototype.isMatrix3=!0;let ot=Lm;const Df=new ot,og=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ag=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function uw(){const t={enabled:!0,workingColorSpace:fc,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Et&&(r.r=xr(r.r),r.g=xr(r.g),r.b=xr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(r.r=yo(r.r),r.g=yo(r.g),r.b=yo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===kr?hc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[fc]:{primaries:e,whitePoint:i,transfer:hc,toXYZ:og,fromXYZ:ag,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:e,whitePoint:i,transfer:Et,toXYZ:og,fromXYZ:ag,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),t}const yt=uw();function xr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function yo(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Os;class cw{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Os===void 0&&(Os=dc("canvas")),Os.width=e.width,Os.height=e.height;const r=Os.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Os}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=dc("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=xr(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(xr(n[i]/255)*255):n[i]=xr(n[i]);return{data:n,width:e.width,height:e.height}}else return tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let fw=0;class mm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fw++}),this.uuid=os(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(If(r[o].image)):s.push(If(r[o]))}else s=If(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function If(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?cw.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(tt("Texture: Unable to serialize Texture."),{})}let hw=0;const Uf=new I;class Nn extends Is{constructor(e=Nn.DEFAULT_IMAGE,n=Nn.DEFAULT_MAPPING,i=gr,r=gr,s=ti,o=Gr,a=tr,l=di,u=Nn.DEFAULT_ANISOTROPY,c=kr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hw++}),this.uuid=os(),this.name="",this.source=new mm(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uf).x}get height(){return this.source.getSize(Uf).y}get depth(){return this.source.getSize(Uf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){tt(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){tt(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ja:e.x=e.x-Math.floor(e.x);break;case gr:e.x=e.x<0?0:1;break;case xd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ja:e.y=e.y-Math.floor(e.y);break;case gr:e.y=e.y<0?0:1;break;case xd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=kx;Nn.DEFAULT_ANISOTROPY=1;const Nm=class Nm{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,u=l[0],c=l[4],p=l[8],f=l[1],m=l[5],_=l[9],M=l[2],d=l[6],h=l[10];if(Math.abs(c-f)<.01&&Math.abs(p-M)<.01&&Math.abs(_-d)<.01){if(Math.abs(c+f)<.1&&Math.abs(p+M)<.1&&Math.abs(_+d)<.1&&Math.abs(u+m+h-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const x=(u+1)/2,y=(m+1)/2,E=(h+1)/2,T=(c+f)/4,v=(p+M)/4,S=(_+d)/4;return x>y&&x>E?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=T/i,s=v/i):y>E?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=T/r,s=S/r):E<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(E),i=v/s,r=S/s),this.set(i,r,s,n),this}let g=Math.sqrt((d-_)*(d-_)+(p-M)*(p-M)+(f-c)*(f-c));return Math.abs(g)<.001&&(g=1),this.x=(d-_)/g,this.y=(p-M)/g,this.z=(f-c)/g,this.w=Math.acos((u+m+h-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=mt(this.x,e.x,n.x),this.y=mt(this.y,e.y,n.y),this.z=mt(this.z,e.z,n.z),this.w=mt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=mt(this.x,e,n),this.y=mt(this.y,e,n),this.z=mt(this.z,e,n),this.w=mt(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(mt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Nm.prototype.isVector4=!0;let Ut=Nm;class dw extends Is{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Ut(0,0,e,n),this.scissorTest=!1,this.viewport=new Ut(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Nn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:ti,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new mm(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yn extends dw{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class jx extends Nn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=_n,this.minFilter=_n,this.wrapR=gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class pw extends Nn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=_n,this.minFilter=_n,this.wrapR=gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Ec=class Ec{constructor(e,n,i,r,s,o,a,l,u,c,p,f,m,_,M,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,u,c,p,f,m,_,M,d)}set(e,n,i,r,s,o,a,l,u,c,p,f,m,_,M,d){const h=this.elements;return h[0]=e,h[4]=n,h[8]=i,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=u,h[6]=c,h[10]=p,h[14]=f,h[3]=m,h[7]=_,h[11]=M,h[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ec().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/zs.setFromMatrixColumn(e,0).length(),s=1/zs.setFromMatrixColumn(e,1).length(),o=1/zs.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){const f=o*c,m=o*p,_=a*c,M=a*p;n[0]=l*c,n[4]=-l*p,n[8]=u,n[1]=m+_*u,n[5]=f-M*u,n[9]=-a*l,n[2]=M-f*u,n[6]=_+m*u,n[10]=o*l}else if(e.order==="YXZ"){const f=l*c,m=l*p,_=u*c,M=u*p;n[0]=f+M*a,n[4]=_*a-m,n[8]=o*u,n[1]=o*p,n[5]=o*c,n[9]=-a,n[2]=m*a-_,n[6]=M+f*a,n[10]=o*l}else if(e.order==="ZXY"){const f=l*c,m=l*p,_=u*c,M=u*p;n[0]=f-M*a,n[4]=-o*p,n[8]=_+m*a,n[1]=m+_*a,n[5]=o*c,n[9]=M-f*a,n[2]=-o*u,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const f=o*c,m=o*p,_=a*c,M=a*p;n[0]=l*c,n[4]=_*u-m,n[8]=f*u+M,n[1]=l*p,n[5]=M*u+f,n[9]=m*u-_,n[2]=-u,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const f=o*l,m=o*u,_=a*l,M=a*u;n[0]=l*c,n[4]=M-f*p,n[8]=_*p+m,n[1]=p,n[5]=o*c,n[9]=-a*c,n[2]=-u*c,n[6]=m*p+_,n[10]=f-M*p}else if(e.order==="XZY"){const f=o*l,m=o*u,_=a*l,M=a*u;n[0]=l*c,n[4]=-p,n[8]=u*c,n[1]=f*p+M,n[5]=o*c,n[9]=m*p-_,n[2]=_*p-m,n[6]=a*c,n[10]=M*p+f}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mw,e,gw)}lookAt(e,n,i){const r=this.elements;return li.subVectors(e,n),li.lengthSq()===0&&(li.z=1),li.normalize(),Rr.crossVectors(i,li),Rr.lengthSq()===0&&(Math.abs(i.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),Rr.crossVectors(i,li)),Rr.normalize(),Ul.crossVectors(li,Rr),r[0]=Rr.x,r[4]=Ul.x,r[8]=li.x,r[1]=Rr.y,r[5]=Ul.y,r[9]=li.y,r[2]=Rr.z,r[6]=Ul.z,r[10]=li.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],p=i[5],f=i[9],m=i[13],_=i[2],M=i[6],d=i[10],h=i[14],g=i[3],x=i[7],y=i[11],E=i[15],T=r[0],v=r[4],S=r[8],C=r[12],R=r[1],P=r[5],L=r[9],X=r[13],D=r[2],B=r[6],W=r[10],z=r[14],G=r[3],O=r[7],V=r[11],$=r[15];return s[0]=o*T+a*R+l*D+u*G,s[4]=o*v+a*P+l*B+u*O,s[8]=o*S+a*L+l*W+u*V,s[12]=o*C+a*X+l*z+u*$,s[1]=c*T+p*R+f*D+m*G,s[5]=c*v+p*P+f*B+m*O,s[9]=c*S+p*L+f*W+m*V,s[13]=c*C+p*X+f*z+m*$,s[2]=_*T+M*R+d*D+h*G,s[6]=_*v+M*P+d*B+h*O,s[10]=_*S+M*L+d*W+h*V,s[14]=_*C+M*X+d*z+h*$,s[3]=g*T+x*R+y*D+E*G,s[7]=g*v+x*P+y*B+E*O,s[11]=g*S+x*L+y*W+E*V,s[15]=g*C+x*X+y*z+E*$,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],c=e[2],p=e[6],f=e[10],m=e[14],_=e[3],M=e[7],d=e[11],h=e[15],g=l*m-u*f,x=a*m-u*p,y=a*f-l*p,E=o*m-u*c,T=o*f-l*c,v=o*p-a*c;return n*(M*g-d*x+h*y)-i*(_*g-d*E+h*T)+r*(_*x-M*E+h*v)-s*(_*y-M*T+d*v)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return n*(o*c-a*u)-i*(s*c-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],p=e[9],f=e[10],m=e[11],_=e[12],M=e[13],d=e[14],h=e[15],g=n*a-i*o,x=n*l-r*o,y=n*u-s*o,E=i*l-r*a,T=i*u-s*a,v=r*u-s*l,S=c*M-p*_,C=c*d-f*_,R=c*h-m*_,P=p*d-f*M,L=p*h-m*M,X=f*h-m*d,D=g*X-x*L+y*P+E*R-T*C+v*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/D;return e[0]=(a*X-l*L+u*P)*B,e[1]=(r*L-i*X-s*P)*B,e[2]=(M*v-d*T+h*E)*B,e[3]=(f*T-p*v-m*E)*B,e[4]=(l*R-o*X-u*C)*B,e[5]=(n*X-r*R+s*C)*B,e[6]=(d*y-_*v-h*x)*B,e[7]=(c*v-f*y+m*x)*B,e[8]=(o*L-a*R+u*S)*B,e[9]=(i*R-n*L-s*S)*B,e[10]=(_*T-M*y+h*g)*B,e[11]=(p*y-c*T-m*g)*B,e[12]=(a*C-o*P-l*S)*B,e[13]=(n*P-i*C+r*S)*B,e[14]=(M*x-_*E-d*g)*B,e[15]=(c*E-p*x+f*g)*B,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,c=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,c*a+i,c*l-r*o,0,u*l-r*a,c*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,u=s+s,c=o+o,p=a+a,f=s*u,m=s*c,_=s*p,M=o*c,d=o*p,h=a*p,g=l*u,x=l*c,y=l*p,E=i.x,T=i.y,v=i.z;return r[0]=(1-(M+h))*E,r[1]=(m+y)*E,r[2]=(_-x)*E,r[3]=0,r[4]=(m-y)*T,r[5]=(1-(f+h))*T,r[6]=(d+g)*T,r[7]=0,r[8]=(_+x)*v,r[9]=(d-g)*v,r[10]=(1-(f+M))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let o=zs.set(r[0],r[1],r[2]).length();const a=zs.set(r[4],r[5],r[6]).length(),l=zs.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Di.copy(this);const u=1/o,c=1/a,p=1/l;return Di.elements[0]*=u,Di.elements[1]*=u,Di.elements[2]*=u,Di.elements[4]*=c,Di.elements[5]*=c,Di.elements[6]*=c,Di.elements[8]*=p,Di.elements[9]*=p,Di.elements[10]*=p,n.setFromRotationMatrix(Di),i.x=o,i.y=a,i.z=l,this}makePerspective(e,n,i,r,s,o,a=Gi,l=!1){const u=this.elements,c=2*s/(n-e),p=2*s/(i-r),f=(n+e)/(n-e),m=(i+r)/(i-r);let _,M;if(l)_=s/(o-s),M=o*s/(o-s);else if(a===Gi)_=-(o+s)/(o-s),M=-2*o*s/(o-s);else if(a===tl)_=-o/(o-s),M=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=p,u[9]=m,u[13]=0,u[2]=0,u[6]=0,u[10]=_,u[14]=M,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=Gi,l=!1){const u=this.elements,c=2/(n-e),p=2/(i-r),f=-(n+e)/(n-e),m=-(i+r)/(i-r);let _,M;if(l)_=1/(o-s),M=o/(o-s);else if(a===Gi)_=-2/(o-s),M=-(o+s)/(o-s);else if(a===tl)_=-1/(o-s),M=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=p,u[9]=0,u[13]=m,u[2]=0,u[6]=0,u[10]=_,u[14]=M,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};Ec.prototype.isMatrix4=!0;let Ct=Ec;const zs=new I,Di=new Ct,mw=new I(0,0,0),gw=new I(1,1,1),Rr=new I,Ul=new I,li=new I,lg=new Ct,ug=new Oo;class ns{constructor(e=0,n=0,i=0,r=ns.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],c=r[9],p=r[2],f=r[6],m=r[10];switch(n){case"XYZ":this._y=Math.asin(mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(mt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-mt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,m),this._y=0);break;default:tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return lg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lg,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return ug.setFromEuler(this),this.setFromQuaternion(ug,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ns.DEFAULT_ORDER="XYZ";class ey{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let vw=0;const cg=new I,ks=new Oo,ar=new Ct,Fl=new I,Qo=new I,_w=new I,xw=new Oo,fg=new I(1,0,0),hg=new I(0,1,0),dg=new I(0,0,1),pg={type:"added"},yw={type:"removed"},Bs={type:"childadded",child:null},Ff={type:"childremoved",child:null};class qt extends Is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vw++}),this.uuid=os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=qt.DEFAULT_UP.clone();const e=new I,n=new ns,i=new Oo,r=new I(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ct},normalMatrix:{value:new ot}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=qt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ey,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return ks.setFromAxisAngle(e,n),this.quaternion.multiply(ks),this}rotateOnWorldAxis(e,n){return ks.setFromAxisAngle(e,n),this.quaternion.premultiply(ks),this}rotateX(e){return this.rotateOnAxis(fg,e)}rotateY(e){return this.rotateOnAxis(hg,e)}rotateZ(e){return this.rotateOnAxis(dg,e)}translateOnAxis(e,n){return cg.copy(e).applyQuaternion(this.quaternion),this.position.add(cg.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(fg,e)}translateY(e){return this.translateOnAxis(hg,e)}translateZ(e){return this.translateOnAxis(dg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ar.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Fl.copy(e):Fl.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Qo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ar.lookAt(Qo,Fl,this.up):ar.lookAt(Fl,Qo,this.up),this.quaternion.setFromRotationMatrix(ar),r&&(ar.extractRotation(r.matrixWorld),ks.setFromRotationMatrix(ar),this.quaternion.premultiply(ks.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(wt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pg),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null):wt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(yw),Ff.child=e,this.dispatchEvent(Ff),Ff.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ar.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ar.multiply(e.parent.matrixWorld)),e.applyMatrix4(ar),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pg),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qo,e,_w),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qo,xw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const p=l[u];s(e.shapes,p)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),c=o(e.images),p=o(e.shapes),f=o(e.skeletons),m=o(e.animations),_=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),p.length>0&&(i.shapes=p),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=r,i;function o(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}qt.DEFAULT_UP=new I(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class jt extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Mw={type:"move"};class Of{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const M of e.hand.values()){const d=n.getJointPose(M,i),h=this._getHandJoint(u,M);d!==null&&(h.matrix.fromArray(d.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=d.radius),h.visible=d!==null}const c=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],f=c.position.distanceTo(p.position),m=.02,_=.005;u.inputState.pinching&&f>m+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=m-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Mw)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new jt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const ty={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cr={h:0,s:0,l:0},Ol={h:0,s:0,l:0};function zf(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class it{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=yt.workingColorSpace){return this.r=e,this.g=n,this.b=i,yt.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=yt.workingColorSpace){if(e=hm(e,1),n=mt(n,0,1),i=mt(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=zf(o,s,e+1/3),this.g=zf(o,s,e),this.b=zf(o,s,e-1/3)}return yt.colorSpaceToWorking(this,r),this}setStyle(e,n=gn){function i(s){s!==void 0&&parseFloat(s)<1&&tt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:tt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=gn){const i=ty[e.toLowerCase()];return i!==void 0?this.setHex(i,n):tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}copyLinearToSRGB(e){return this.r=yo(e.r),this.g=yo(e.g),this.b=yo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gn){return yt.workingToColorSpace(Cn.copy(this),e),Math.round(mt(Cn.r*255,0,255))*65536+Math.round(mt(Cn.g*255,0,255))*256+Math.round(mt(Cn.b*255,0,255))}getHexString(e=gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=yt.workingColorSpace){yt.workingToColorSpace(Cn.copy(this),n);const i=Cn.r,r=Cn.g,s=Cn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const c=(a+o)/2;if(a===o)l=0,u=0;else{const p=o-a;switch(u=c<=.5?p/(o+a):p/(2-o-a),o){case i:l=(r-s)/p+(r<s?6:0);break;case r:l=(s-i)/p+2;break;case s:l=(i-r)/p+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,n=yt.workingColorSpace){return yt.workingToColorSpace(Cn.copy(this),n),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=gn){yt.workingToColorSpace(Cn.copy(this),e);const n=Cn.r,i=Cn.g,r=Cn.b;return e!==gn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Cr),this.setHSL(Cr.h+e,Cr.s+n,Cr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Cr),e.getHSL(Ol);const i=La(Cr.h,Ol.h,n),r=La(Cr.s,Ol.s,n),s=La(Cr.l,Ol.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Cn=new it;it.NAMES=ty;class gm{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new it(e),this.density=n}clone(){return new gm(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class ny extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ns,this.environmentIntensity=1,this.environmentRotation=new ns,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const Ii=new I,lr=new I,kf=new I,ur=new I,Hs=new I,Gs=new I,mg=new I,Bf=new I,Hf=new I,Gf=new I,Vf=new Ut,Wf=new Ut,Xf=new Ut;class Ai{constructor(e=new I,n=new I,i=new I){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),Ii.subVectors(e,n),r.cross(Ii);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){Ii.subVectors(r,n),lr.subVectors(i,n),kf.subVectors(e,n);const o=Ii.dot(Ii),a=Ii.dot(lr),l=Ii.dot(kf),u=lr.dot(lr),c=lr.dot(kf),p=o*u-a*a;if(p===0)return s.set(0,0,0),null;const f=1/p,m=(u*l-a*c)*f,_=(o*c-a*l)*f;return s.set(1-m-_,_,m)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,ur)===null?!1:ur.x>=0&&ur.y>=0&&ur.x+ur.y<=1}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,ur)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ur.x),l.addScaledVector(o,ur.y),l.addScaledVector(a,ur.z),l)}static getInterpolatedAttribute(e,n,i,r,s,o){return Vf.setScalar(0),Wf.setScalar(0),Xf.setScalar(0),Vf.fromBufferAttribute(e,n),Wf.fromBufferAttribute(e,i),Xf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Vf,s.x),o.addScaledVector(Wf,s.y),o.addScaledVector(Xf,s.z),o}static isFrontFacing(e,n,i,r){return Ii.subVectors(i,n),lr.subVectors(e,n),Ii.cross(lr).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ii.subVectors(this.c,this.b),lr.subVectors(this.a,this.b),Ii.cross(lr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ai.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Ai.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return Ai.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return Ai.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ai.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;Hs.subVectors(r,i),Gs.subVectors(s,i),Bf.subVectors(e,i);const l=Hs.dot(Bf),u=Gs.dot(Bf);if(l<=0&&u<=0)return n.copy(i);Hf.subVectors(e,r);const c=Hs.dot(Hf),p=Gs.dot(Hf);if(c>=0&&p<=c)return n.copy(r);const f=l*p-c*u;if(f<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),n.copy(i).addScaledVector(Hs,o);Gf.subVectors(e,s);const m=Hs.dot(Gf),_=Gs.dot(Gf);if(_>=0&&m<=_)return n.copy(s);const M=m*u-l*_;if(M<=0&&u>=0&&_<=0)return a=u/(u-_),n.copy(i).addScaledVector(Gs,a);const d=c*_-m*p;if(d<=0&&p-c>=0&&m-_>=0)return mg.subVectors(s,r),a=(p-c)/(p-c+(m-_)),n.copy(r).addScaledVector(mg,a);const h=1/(d+M+f);return o=M*h,a=f*h,n.copy(i).addScaledVector(Hs,o).addScaledVector(Gs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class zo{constructor(e=new I(1/0,1/0,1/0),n=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Ui.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Ui.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Ui.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ui):Ui.fromBufferAttribute(s,o),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),zl.copy(i.boundingBox)),zl.applyMatrix4(e.matrixWorld),this.union(zl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(jo),kl.subVectors(this.max,jo),Vs.subVectors(e.a,jo),Ws.subVectors(e.b,jo),Xs.subVectors(e.c,jo),Pr.subVectors(Ws,Vs),Lr.subVectors(Xs,Ws),hs.subVectors(Vs,Xs);let n=[0,-Pr.z,Pr.y,0,-Lr.z,Lr.y,0,-hs.z,hs.y,Pr.z,0,-Pr.x,Lr.z,0,-Lr.x,hs.z,0,-hs.x,-Pr.y,Pr.x,0,-Lr.y,Lr.x,0,-hs.y,hs.x,0];return!Yf(n,Vs,Ws,Xs,kl)||(n=[1,0,0,0,1,0,0,0,1],!Yf(n,Vs,Ws,Xs,kl))?!1:(Bl.crossVectors(Pr,Lr),n=[Bl.x,Bl.y,Bl.z],Yf(n,Vs,Ws,Xs,kl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(cr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const cr=[new I,new I,new I,new I,new I,new I,new I,new I],Ui=new I,zl=new zo,Vs=new I,Ws=new I,Xs=new I,Pr=new I,Lr=new I,hs=new I,jo=new I,kl=new I,Bl=new I,ds=new I;function Yf(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){ds.fromArray(t,s);const a=r.x*Math.abs(ds.x)+r.y*Math.abs(ds.y)+r.z*Math.abs(ds.z),l=e.dot(ds),u=n.dot(ds),c=i.dot(ds);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const Jt=new I,Hl=new De;let Sw=0;class gi extends Is{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sw++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Zx,this.updateRanges=[],this.gpuType=er,this.version=0,this._normalizationScale=e!==void 0?Gc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Hl.fromBufferAttribute(this,n),Hl.applyMatrix3(e),this.setXY(n,Hl.x,Hl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Jt.fromBufferAttribute(this,n),Jt.applyMatrix3(e),this.setXYZ(n,Jt.x,Jt.y,Jt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Jt.fromBufferAttribute(this,n),Jt.applyMatrix4(e),this.setXYZ(n,Jt.x,Jt.y,Jt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Jt.fromBufferAttribute(this,n),Jt.applyNormalMatrix(e),this.setXYZ(n,Jt.x,Jt.y,Jt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Jt.fromBufferAttribute(this,n),Jt.transformDirection(e),this.setXYZ(n,Jt.x,Jt.y,Jt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):dm(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):pm(e,this.array)}}class iy extends gi{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class ry extends gi{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class dt extends gi{constructor(e,n,i){super(new Float32Array(e),n,i)}}const ww=new zo,ea=new I,qf=new I;class cl{constructor(e=new I,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):ww.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ea.subVectors(e,this.center);const n=ea.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(ea,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ea.copy(e.center).add(qf)),this.expandByPoint(ea.copy(e.center).sub(qf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Ew=0;const Si=new Ct,$f=new qt,Ys=new I,ui=new zo,ta=new zo,un=new I;class Nt extends Is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ew++}),this.uuid=os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(V1(e)?ry:iy)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new ot().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Si.makeRotationFromQuaternion(e),this.applyMatrix4(Si),this}rotateX(e){return Si.makeRotationX(e),this.applyMatrix4(Si),this}rotateY(e){return Si.makeRotationY(e),this.applyMatrix4(Si),this}rotateZ(e){return Si.makeRotationZ(e),this.applyMatrix4(Si),this}translate(e,n,i){return Si.makeTranslation(e,n,i),this.applyMatrix4(Si),this}scale(e,n,i){return Si.makeScale(e,n,i),this.applyMatrix4(Si),this}lookAt(e){return $f.lookAt(e),$f.updateMatrix(),this.applyMatrix4($f.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new dt(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zo);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];ui.setFromBufferAttribute(s),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cl);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){const i=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];ta.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(ui.min,ta.min),ui.expandByPoint(un),un.addVectors(ui.max,ta.max),ui.expandByPoint(un)):(ui.expandByPoint(ta.min),ui.expandByPoint(ta.max))}ui.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)un.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(un));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)un.fromBufferAttribute(a,u),l&&(Ys.fromBufferAttribute(e,u),un.add(Ys)),r=Math.max(r,i.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new gi(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new I,l[C]=new I;const c=new I,p=new I,f=new I,m=new De,_=new De,M=new De,d=new I,h=new I;function g(C,R,P){u[C]=u[R]=u[P]=1,c.fromBufferAttribute(i,C),p.fromBufferAttribute(i,R),f.fromBufferAttribute(i,P),m.fromBufferAttribute(s,C),_.fromBufferAttribute(s,R),M.fromBufferAttribute(s,P),p.sub(c),f.sub(c),_.sub(m),M.sub(m);const L=1/(_.x*M.y-M.x*_.y);isFinite(L)&&(d.copy(p).multiplyScalar(M.y).addScaledVector(f,-_.y).multiplyScalar(L),h.copy(f).multiplyScalar(_.x).addScaledVector(p,-M.x).multiplyScalar(L),a[C].add(d),a[R].add(d),a[P].add(d),l[C].add(h),l[R].add(h),l[P].add(h))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let C=0,R=x.length;C<R;++C){const P=x[C],L=P.start,X=P.count;for(let D=L,B=L+X;D<B;D+=3)g(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const y=new I,E=new I,T=new I,v=new I;function S(C){T.fromBufferAttribute(r,C),v.copy(T);const R=a[C];y.copy(R),y.sub(T.multiplyScalar(T.dot(R))).normalize(),E.crossVectors(v,R);const L=E.dot(l[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,L)}for(let C=0,R=i.count;C<R;++C)u[C]&&S(C);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new gi(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);const r=new I,s=new I,o=new I,a=new I,l=new I,u=new I,c=new I,p=new I;if(e)for(let f=0,m=e.count;f<m;f+=3){const _=e.getX(f+0),M=e.getX(f+1),d=e.getX(f+2);r.fromBufferAttribute(n,_),s.fromBufferAttribute(n,M),o.fromBufferAttribute(n,d),c.subVectors(o,s),p.subVectors(r,s),c.cross(p),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,M),u.fromBufferAttribute(i,d),a.add(c),l.add(c),u.add(c),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(d,u.x,u.y,u.z)}else for(let f=0,m=n.count;f<m;f+=3)r.fromBufferAttribute(n,f+0),s.fromBufferAttribute(n,f+1),o.fromBufferAttribute(n,f+2),c.subVectors(o,s),p.subVectors(r,s),c.cross(p),i.setXYZ(f+0,c.x,c.y,c.z),i.setXYZ(f+1,c.x,c.y,c.z),i.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)un.fromBufferAttribute(e,n),un.normalize(),e.setXYZ(n,un.x,un.y,un.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,p=a.normalized,f=new u.constructor(l.length*c);let m=0,_=0;for(let M=0,d=l.length;M<d;M++){a.isInterleavedBufferAttribute?m=l[M]*a.data.stride+a.offset:m=l[M]*c;for(let h=0;h<c;h++)f[_++]=u[m++]}return new gi(f,c,p)}if(this.index===null)return tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Nt,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);n.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let c=0,p=u.length;c<p;c++){const f=u[c],m=e(f,i);l.push(m)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let p=0,f=u.length;p<f;p++){const m=u[p];c.push(m.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(n))}const s=e.morphAttributes;for(const u in s){const c=[],p=s[u];for(let f=0,m=p.length;f<m;f++)c.push(p[f].clone(n));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const p=o[u];this.addGroup(p.start,p.count,p.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Tw{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=Zx,this.updateRanges=[],this.version=0,this.uuid=os()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=n.array[i+r];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const n=gg(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[n]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const n=gg(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:n,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function gg(t){return t.buffer._uuid===void 0&&(t.buffer._uuid=os()),t.byteOffset===0&&t.byteLength===t.buffer.byteLength?t.buffer._uuid:t.buffer._uuid+":"+t.byteOffset+":"+t.byteLength}const zn=new I;class mc{constructor(e,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Gc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)zn.fromBufferAttribute(this,n),zn.applyMatrix4(e),this.setXYZ(n,zn.x,zn.y,zn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)zn.fromBufferAttribute(this,n),zn.applyNormalMatrix(e),this.setXYZ(n,zn.x,zn.y,zn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)zn.fromBufferAttribute(this,n),zn.transformDirection(e),this.setXYZ(n,zn.x,zn.y,zn.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=this._denormalize(n)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=this._denormalize(n)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=this._denormalize(n)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=this._denormalize(n)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){pc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new gi(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new mc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){pc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):dm(e,this.data.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):pm(e,this.data.array)}}const Kf=new I,Aw=new I,bw=new ot;class Fr{constructor(e=new I(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Kf.subVectors(i,n).cross(Aw.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(Kf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:n.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||bw.getNormalMatrix(e),r=this.coplanarPoint(Kf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Rw=0;class as extends Is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rw++}),this.uuid=os(),this.name="",this.type="Material",this.blending=Ra,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fx,this.blendDst=Ox,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=Ja,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=O1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lf,this.stencilZFail=Lf,this.stencilZPass=Lf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){tt(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){tt(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new it().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Fr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new De().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new De().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Vc extends as{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let qs;const na=new I,$s=new I,Ks=new I,Zs=new De,ia=new De,sy=new Ct,Gl=new I,ra=new I,Vl=new I,vg=new De,Zf=new De,_g=new De;class vm extends qt{constructor(e=new Vc){if(super(),this.isSprite=!0,this.type="Sprite",qs===void 0){qs=new Nt;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Tw(n,5);qs.setIndex([0,1,2,0,2,3]),qs.setAttribute("position",new mc(i,3,0,!1)),qs.setAttribute("uv",new mc(i,2,3,!1))}this.geometry=qs,this.material=e,this.center=new De(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,n){e.camera===null&&wt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$s.setFromMatrixScale(this.matrixWorld),sy.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ks.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$s.multiplyScalar(-Ks.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;Wl(Gl.set(-.5,-.5,0),Ks,o,$s,r,s),Wl(ra.set(.5,-.5,0),Ks,o,$s,r,s),Wl(Vl.set(.5,.5,0),Ks,o,$s,r,s),vg.set(0,0),Zf.set(1,0),_g.set(1,1);let a=e.ray.intersectTriangle(Gl,ra,Vl,!1,na);if(a===null&&(Wl(ra.set(-.5,.5,0),Ks,o,$s,r,s),Zf.set(0,1),a=e.ray.intersectTriangle(Gl,Vl,ra,!1,na),a===null))return;const l=e.ray.origin.distanceTo(na);l<e.near||l>e.far||n.push({distance:l,point:na.clone(),uv:Ai.getInterpolation(na,Gl,ra,Vl,vg,Zf,_g,new De),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const n=super.toJSON(e);return n.object.center=this.center.toArray(),n}}function Wl(t,e,n,i,r,s){Zs.subVectors(t,n).addScalar(.5).multiply(i),r!==void 0?(ia.x=s*Zs.x-r*Zs.y,ia.y=r*Zs.x+s*Zs.y):ia.copy(Zs),t.copy(e),t.x+=ia.x,t.y+=ia.y,t.applyMatrix4(sy)}const fr=new I,Jf=new I,Xl=new I,Yl=new I;class _m{constructor(e=new I,n=new I(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fr)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=fr.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(fr.copy(this.origin).addScaledVector(this.direction,n),fr.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Jf.copy(e).add(n).multiplyScalar(.5),Xl.copy(n).sub(e).normalize(),Yl.copy(this.origin).sub(Jf);const s=e.distanceTo(n)*.5,o=-this.direction.dot(Xl),a=Yl.dot(this.direction),l=-Yl.dot(Xl),u=Yl.lengthSq(),c=Math.abs(1-o*o);let p,f,m,_;if(c>0)if(p=o*l-a,f=o*a-l,_=s*c,p>=0)if(f>=-_)if(f<=_){const M=1/c;p*=M,f*=M,m=p*(p+o*f+2*a)+f*(o*p+f+2*l)+u}else f=s,p=Math.max(0,-(o*f+a)),m=-p*p+f*(f+2*l)+u;else f=-s,p=Math.max(0,-(o*f+a)),m=-p*p+f*(f+2*l)+u;else f<=-_?(p=Math.max(0,-(-o*s+a)),f=p>0?-s:Math.min(Math.max(-s,-l),s),m=-p*p+f*(f+2*l)+u):f<=_?(p=0,f=Math.min(Math.max(-s,-l),s),m=f*(f+2*l)+u):(p=Math.max(0,-(o*s+a)),f=p>0?s:Math.min(Math.max(-s,-l),s),m=-p*p+f*(f+2*l)+u);else f=o>0?-s:s,p=Math.max(0,-(o*f+a)),m=-p*p+f*(f+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(Jf).addScaledVector(Xl,f),m}intersectSphere(e,n){if(e.radius<0)return null;fr.subVectors(e.center,this.origin);const i=fr.dot(this.direction),r=fr.dot(fr)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l;const u=1/this.direction.x,c=1/this.direction.y,p=1/this.direction.z,f=this.origin;return u>=0?(i=(e.min.x-f.x)*u,r=(e.max.x-f.x)*u):(i=(e.max.x-f.x)*u,r=(e.min.x-f.x)*u),c>=0?(s=(e.min.y-f.y)*c,o=(e.max.y-f.y)*c):(s=(e.max.y-f.y)*c,o=(e.min.y-f.y)*c),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),p>=0?(a=(e.min.z-f.z)*p,l=(e.max.z-f.z)*p):(a=(e.max.z-f.z)*p,l=(e.min.z-f.z)*p),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,fr)!==null}intersectTriangle(e,n,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,p=e.x-o.x,f=e.y-o.y,m=e.z-o.z,_=n.x-o.x,M=n.y-o.y,d=n.z-o.z,h=i.x-o.x,g=i.y-o.y,x=i.z-o.z,y=Math.abs(l),E=Math.abs(u),T=Math.abs(c);let v,S,C,R,P,L,X,D,B,W,z,G;if(y>=E&&y>=T?(C=l,L=p,B=_,G=h,l>=0?(v=u,S=c,R=f,P=m,X=M,D=d,W=g,z=x):(v=c,S=u,R=m,P=f,X=d,D=M,W=x,z=g)):E>=T?(C=u,L=f,B=M,G=g,u>=0?(v=c,S=l,R=m,P=p,X=d,D=_,W=x,z=h):(v=l,S=c,R=p,P=m,X=_,D=d,W=h,z=x)):(C=c,L=m,B=d,G=x,c>=0?(v=l,S=u,R=p,P=f,X=_,D=M,W=h,z=g):(v=u,S=l,R=f,P=p,X=M,D=_,W=g,z=h)),C===0)return null;const O=v/C,V=S/C,$=1/C,ue=R-O*L,Le=P-V*L,F=X-O*B,le=D-V*B,ce=W-O*G,ae=z-V*G,Q=ce*le-ae*F,de=ue*ae-Le*ce,ge=F*Le-le*ue;if(r){if(Q<0||de<0||ge<0)return null}else if((Q<0||de<0||ge<0)&&(Q>0||de>0||ge>0))return null;const ee=Q+de+ge;if(ee===0)return null;const Te=$*(Q*L+de*B+ge*G);return(ee>0?Te<0:Te>0)?null:this.at(Te/ee,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ti extends as{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ns,this.combine=zx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const xg=new Ct,ps=new _m,ql=new cl,yg=new I,$l=new I,Kl=new I,Zl=new I,Qf=new I,Jl=new I,Mg=new I,Ql=new I;class Ve extends qt{constructor(e=new Nt,n=new Ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Jl.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=a[l],p=s[l];c!==0&&(Qf.fromBufferAttribute(p,e),o?Jl.addScaledVector(Qf,c):Jl.addScaledVector(Qf.sub(n),c))}n.add(Jl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ql.copy(i.boundingSphere),ql.applyMatrix4(s),ps.copy(e.ray).recast(e.near),!(ql.containsPoint(ps.origin)===!1&&(ps.intersectSphere(ql,yg)===null||ps.origin.distanceToSquared(yg)>(e.far-e.near)**2))&&(xg.copy(s).invert(),ps.copy(e.ray).applyMatrix4(xg),!(i.boundingBox!==null&&ps.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,ps)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,p=s.attributes.normal,f=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,M=f.length;_<M;_++){const d=f[_],h=o[d.materialIndex],g=Math.max(d.start,m.start),x=Math.min(a.count,Math.min(d.start+d.count,m.start+m.count));for(let y=g,E=x;y<E;y+=3){const T=a.getX(y),v=a.getX(y+1),S=a.getX(y+2);r=jl(this,h,e,i,u,c,p,T,v,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=d.materialIndex,n.push(r))}}else{const _=Math.max(0,m.start),M=Math.min(a.count,m.start+m.count);for(let d=_,h=M;d<h;d+=3){const g=a.getX(d),x=a.getX(d+1),y=a.getX(d+2);r=jl(this,o,e,i,u,c,p,g,x,y),r&&(r.faceIndex=Math.floor(d/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,M=f.length;_<M;_++){const d=f[_],h=o[d.materialIndex],g=Math.max(d.start,m.start),x=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let y=g,E=x;y<E;y+=3){const T=y,v=y+1,S=y+2;r=jl(this,h,e,i,u,c,p,T,v,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=d.materialIndex,n.push(r))}}else{const _=Math.max(0,m.start),M=Math.min(l.count,m.start+m.count);for(let d=_,h=M;d<h;d+=3){const g=d,x=d+1,y=d+2;r=jl(this,o,e,i,u,c,p,g,x,y),r&&(r.faceIndex=Math.floor(d/3),n.push(r))}}}}function Cw(t,e,n,i,r,s,o,a){let l;if(e.side===Wn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===es,a),l===null)return null;Ql.copy(a),Ql.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(Ql);return u<n.near||u>n.far?null:{distance:u,point:Ql.clone(),object:t}}function jl(t,e,n,i,r,s,o,a,l,u){t.getVertexPosition(a,$l),t.getVertexPosition(l,Kl),t.getVertexPosition(u,Zl);const c=Cw(t,e,n,i,$l,Kl,Zl,Mg);if(c){const p=new I;Ai.getBarycoord(Mg,$l,Kl,Zl,p),r&&(c.uv=Ai.getInterpolatedAttribute(r,a,l,u,p,new De)),s&&(c.uv1=Ai.getInterpolatedAttribute(s,a,l,u,p,new De)),o&&(c.normal=Ai.getInterpolatedAttribute(o,a,l,u,p,new I),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const f={a,b:l,c:u,normal:new I,materialIndex:0};Ai.getNormal($l,Kl,Zl,f.normal),c.face=f,c.barycoord=p}return c}class Pw extends Nn{constructor(e=null,n=1,i=1,r,s,o,a,l,u=_n,c=_n,p,f){super(null,o,a,l,u,c,r,s,p,f),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ms=new cl,Lw=new De(.5,.5),eu=new I;class il{constructor(e=new Fr,n=new Fr,i=new Fr,r=new Fr,s=new Fr,o=new Fr){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Gi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],c=s[4],p=s[5],f=s[6],m=s[7],_=s[8],M=s[9],d=s[10],h=s[11],g=s[12],x=s[13],y=s[14],E=s[15];if(r[0].setComponents(u-o,m-c,h-_,E-g).normalize(),r[1].setComponents(u+o,m+c,h+_,E+g).normalize(),r[2].setComponents(u+a,m+p,h+M,E+x).normalize(),r[3].setComponents(u-a,m-p,h-M,E-x).normalize(),i)r[4].setComponents(l,f,d,y).normalize(),r[5].setComponents(u-l,m-f,h-d,E-y).normalize();else if(r[4].setComponents(u-l,m-f,h-d,E-y).normalize(),n===Gi)r[5].setComponents(u+l,m+f,h+d,E+y).normalize();else if(n===tl)r[5].setComponents(l,f,d,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ms.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),ms.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ms)}intersectsSprite(e){ms.center.set(0,0,0);const n=Lw.distanceTo(e.center);return ms.radius=.7071067811865476+n,ms.applyMatrix4(e.matrixWorld),this.intersectsSphere(ms)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(eu.x=r.normal.x>0?e.max.x:e.min.x,eu.y=r.normal.y>0?e.max.y:e.min.y,eu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(eu)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Sg=new Ct;class xm{constructor(){this.coordinateSystem=Gi,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];Sg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new il),i[r].setFromProjectionMatrix(Sg,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new il),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new xm().copy(this)}}class oy extends as{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new it(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const gc=new I,vc=new I,wg=new Ct,sa=new _m,tu=new cl,jf=new I,Eg=new I;class Nw extends qt{constructor(e=new Nt,n=new oy){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let r=1,s=n.count;r<s;r++)gc.fromBufferAttribute(n,r-1),vc.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=gc.distanceTo(vc);e.setAttribute("lineDistance",new dt(i,1))}else tt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),tu.copy(i.boundingSphere),tu.applyMatrix4(r),tu.radius+=s,e.ray.intersectsSphere(tu)===!1)return;wg.copy(r).invert(),sa.copy(e.ray).applyMatrix4(wg);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=this.isLineSegments?2:1,c=i.index,f=i.attributes.position;if(c!==null){const m=Math.max(0,o.start),_=Math.min(c.count,o.start+o.count);for(let M=m,d=_-1;M<d;M+=u){const h=c.getX(M),g=c.getX(M+1),x=nu(this,e,sa,l,h,g,M);x&&n.push(x)}if(this.isLineLoop){const M=c.getX(_-1),d=c.getX(m),h=nu(this,e,sa,l,M,d,_-1);h&&n.push(h)}}else{const m=Math.max(0,o.start),_=Math.min(f.count,o.start+o.count);for(let M=m,d=_-1;M<d;M+=u){const h=nu(this,e,sa,l,M,M+1,M);h&&n.push(h)}if(this.isLineLoop){const M=nu(this,e,sa,l,_-1,m,_-1);M&&n.push(M)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function nu(t,e,n,i,r,s,o){const a=t.geometry.attributes.position;if(gc.fromBufferAttribute(a,r),vc.fromBufferAttribute(a,s),n.distanceSqToSegment(gc,vc,jf,Eg)>i)return;jf.applyMatrix4(t.matrixWorld);const u=e.ray.origin.distanceTo(jf);if(!(u<e.near||u>e.far))return{distance:u,point:Eg.clone().applyMatrix4(t.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:t}}const Tg=new I,Ag=new I;class Dw extends Nw{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let r=0,s=n.count;r<s;r+=2)Tg.fromBufferAttribute(n,r),Ag.fromBufferAttribute(n,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Tg.distanceTo(Ag);e.setAttribute("lineDistance",new dt(i,1))}else tt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Iw extends as{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new it(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const bg=new Ct,Jd=new _m,iu=new cl,ru=new I;class Uw extends qt{constructor(e=new Nt,n=new Iw){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),iu.copy(i.boundingSphere),iu.applyMatrix4(r),iu.radius+=s,e.ray.intersectsSphere(iu)===!1)return;bg.copy(r).invert(),Jd.copy(e.ray).applyMatrix4(bg);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,p=i.attributes.position;if(u!==null){const f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let _=f,M=m;_<M;_++){const d=u.getX(_);ru.fromBufferAttribute(p,d),Rg(ru,d,l,r,e,n,this)}}else{const f=Math.max(0,o.start),m=Math.min(p.count,o.start+o.count);for(let _=f,M=m;_<M;_++)ru.fromBufferAttribute(p,_),Rg(ru,_,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Rg(t,e,n,i,r,s,o){const a=Jd.distanceSqToPoint(t);if(a<n){const l=new I;Jd.closestPointToPoint(t,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class ay extends Nn{constructor(e=[],n=Ro,i,r,s,o,a,l,u,c){super(e,n,i,r,s,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class fl extends Nn{constructor(e,n,i,r,s,o,a,l,u){super(e,n,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Po extends Nn{constructor(e,n,i=rr,r,s,o,a=_n,l=_n,u,c=ts,p=1){if(c!==ts&&c!==Vr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:n,depth:p};super(f,r,s,o,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new mm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class ly extends Po{constructor(e,n=rr,i=Ro,r,s,o=_n,a=_n,l,u=ts){const c={width:e,height:e,depth:1},p=[c,c,c,c,c,c];super(e,e,n,i,r,s,o,a,l,u),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class uy extends Nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class fn extends Nt{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],c=[],p=[];let f=0,m=0;_("z","y","x",-1,-1,i,n,e,o,s,0),_("z","y","x",1,-1,i,n,-e,o,s,1),_("x","z","y",1,1,e,i,n,r,o,2),_("x","z","y",1,-1,e,i,-n,r,o,3),_("x","y","z",1,-1,e,n,i,r,s,4),_("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new dt(u,3)),this.setAttribute("normal",new dt(c,3)),this.setAttribute("uv",new dt(p,2));function _(M,d,h,g,x,y,E,T,v,S,C){const R=y/v,P=E/S,L=y/2,X=E/2,D=T/2,B=v+1,W=S+1;let z=0,G=0;const O=new I;for(let V=0;V<W;V++){const $=V*P-X;for(let ue=0;ue<B;ue++){const Le=ue*R-L;O[M]=Le*g,O[d]=$*x,O[h]=D,u.push(O.x,O.y,O.z),O[M]=0,O[d]=0,O[h]=T>0?1:-1,c.push(O.x,O.y,O.z),p.push(ue/v),p.push(1-V/S),z+=1}}for(let V=0;V<S;V++)for(let $=0;$<v;$++){const ue=f+$+B*V,Le=f+$+B*(V+1),F=f+($+1)+B*(V+1),le=f+($+1)+B*V;l.push(ue,Le,le),l.push(Le,F,le),G+=6}a.addGroup(m,G,C),m+=G,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class _c extends Nt{constructor(e=1,n=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:n,capSegments:i,radialSegments:r,heightSegments:s},n=Math.max(0,n),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const o=[],a=[],l=[],u=[],c=n/2,p=Math.PI/2*e,f=n,m=2*p+f,_=i*2+s,M=r+1,d=new I,h=new I;for(let g=0;g<=_;g++){let x=0,y=0,E=0,T=0;if(g<=i){const C=g/i,R=C*Math.PI/2;y=-c-e*Math.cos(R),E=e*Math.sin(R),T=-e*Math.cos(R),x=C*p}else if(g<=i+s){const C=(g-i)/s;y=-c+C*n,E=e,T=0,x=p+C*f}else{const C=(g-i-s)/i,R=C*Math.PI/2;y=c+e*Math.sin(R),E=e*Math.cos(R),T=e*Math.sin(R),x=p+f+C*p}const v=Math.max(0,Math.min(1,x/m));let S=0;g===0?S=.5/r:g===_&&(S=-.5/r);for(let C=0;C<=r;C++){const R=C/r,P=R*Math.PI*2,L=Math.sin(P),X=Math.cos(P);h.x=-E*X,h.y=y,h.z=E*L,a.push(h.x,h.y,h.z),d.set(-E*X,T,E*L),d.normalize(),l.push(d.x,d.y,d.z),u.push(R+S,v)}if(g>0){const C=(g-1)*M;for(let R=0;R<r;R++){const P=C+R,L=C+R+1,X=g*M+R,D=g*M+R+1;o.push(P,L,X),o.push(L,D,X)}}}this.setIndex(o),this.setAttribute("position",new dt(a,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _c(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class hl extends Nt{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],o=[],a=[],l=[],u=new I,c=new De;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let p=0,f=3;p<=n;p++,f+=3){const m=i+p/n*r;u.x=e*Math.cos(m),u.y=e*Math.sin(m),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[f]/e+1)/2,c.y=(o[f+1]/e+1)/2,l.push(c.x,c.y)}for(let p=1;p<=n;p++)s.push(p,p+1,0);this.setIndex(s),this.setAttribute("position",new dt(o,3)),this.setAttribute("normal",new dt(a,3)),this.setAttribute("uv",new dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Qt extends Nt{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const c=[],p=[],f=[],m=[];let _=0;const M=[],d=i/2;let h=0;g(),o===!1&&(e>0&&x(!0),n>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new dt(p,3)),this.setAttribute("normal",new dt(f,3)),this.setAttribute("uv",new dt(m,2));function g(){const y=new I,E=new I;let T=0;const v=(n-e)/i;for(let S=0;S<=s;S++){const C=[],R=S/s,P=R*(n-e)+e;for(let L=0;L<=r;L++){const X=L/r,D=X*l+a,B=Math.sin(D),W=Math.cos(D);E.x=P*B,E.y=-R*i+d,E.z=P*W,p.push(E.x,E.y,E.z),y.set(B,v,W).normalize(),f.push(y.x,y.y,y.z),m.push(X,1-R),C.push(_++)}M.push(C)}for(let S=0;S<r;S++)for(let C=0;C<s;C++){const R=M[C][S],P=M[C+1][S],L=M[C+1][S+1],X=M[C][S+1];(e>0||C!==0)&&(c.push(R,P,X),T+=3),(n>0||C!==s-1)&&(c.push(P,L,X),T+=3)}u.addGroup(h,T,0),h+=T}function x(y){const E=_,T=new De,v=new I;let S=0;const C=y===!0?e:n,R=y===!0?1:-1;for(let L=1;L<=r;L++)p.push(0,d*R,0),f.push(0,R,0),m.push(.5,.5),_++;const P=_;for(let L=0;L<=r;L++){const D=L/r*l+a,B=Math.cos(D),W=Math.sin(D);v.x=C*W,v.y=d*R,v.z=C*B,p.push(v.x,v.y,v.z),f.push(0,R,0),T.x=B*.5+.5,T.y=W*.5*R+.5,m.push(T.x,T.y),_++}for(let L=0;L<r;L++){const X=E+L,D=P+L;y===!0?c.push(D,D+1,X):c.push(D+1,D,X),S+=3}u.addGroup(h,S,y===!0?1:2),h+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class yr extends Qt{constructor(e=1,n=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,n,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new yr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ym extends Nt{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],o=[];a(r),u(i),c(),this.setAttribute("position",new dt(s,3)),this.setAttribute("normal",new dt(s.slice(),3)),this.setAttribute("uv",new dt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(g){const x=new I,y=new I,E=new I;for(let T=0;T<n.length;T+=3)m(n[T+0],x),m(n[T+1],y),m(n[T+2],E),l(x,y,E,g)}function l(g,x,y,E){const T=E+1,v=[];for(let S=0;S<=T;S++){v[S]=[];const C=g.clone().lerp(y,S/T),R=x.clone().lerp(y,S/T),P=T-S;for(let L=0;L<=P;L++)L===0&&S===T?v[S][L]=C:v[S][L]=C.clone().lerp(R,L/P)}for(let S=0;S<T;S++)for(let C=0;C<2*(T-S)-1;C++){const R=Math.floor(C/2);C%2===0?(f(v[S][R+1]),f(v[S+1][R]),f(v[S][R])):(f(v[S][R+1]),f(v[S+1][R+1]),f(v[S+1][R]))}}function u(g){const x=new I;for(let y=0;y<s.length;y+=3)x.x=s[y+0],x.y=s[y+1],x.z=s[y+2],x.normalize().multiplyScalar(g),s[y+0]=x.x,s[y+1]=x.y,s[y+2]=x.z}function c(){const g=new I;for(let x=0;x<s.length;x+=3){g.x=s[x+0],g.y=s[x+1],g.z=s[x+2];const y=d(g)/2/Math.PI+.5,E=h(g)/Math.PI+.5;o.push(y,1-E)}_(),p()}function p(){for(let g=0;g<o.length;g+=6){const x=o[g+0],y=o[g+2],E=o[g+4],T=Math.max(x,y,E),v=Math.min(x,y,E);T>.9&&v<.1&&(x<.2&&(o[g+0]+=1),y<.2&&(o[g+2]+=1),E<.2&&(o[g+4]+=1))}}function f(g){s.push(g.x,g.y,g.z)}function m(g,x){const y=g*3;x.x=e[y+0],x.y=e[y+1],x.z=e[y+2]}function _(){const g=new I,x=new I,y=new I,E=new I,T=new De,v=new De,S=new De;for(let C=0,R=0;C<s.length;C+=9,R+=6){g.set(s[C+0],s[C+1],s[C+2]),x.set(s[C+3],s[C+4],s[C+5]),y.set(s[C+6],s[C+7],s[C+8]),T.set(o[R+0],o[R+1]),v.set(o[R+2],o[R+3]),S.set(o[R+4],o[R+5]),E.copy(g).add(x).add(y).divideScalar(3);const P=d(E);M(T,R+0,g,P),M(v,R+2,x,P),M(S,R+4,y,P)}}function M(g,x,y,E){E<0&&g.x===1&&(o[x]=g.x-1),y.x===0&&y.z===0&&(o[x]=E/2/Math.PI+.5)}function d(g){return Math.atan2(g.z,-g.x)}function h(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ym(e.vertices,e.indices,e.radius,e.detail)}}class Ar{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){tt("Curve: .getPoint() not implemented.")}getPointAt(e,n){const i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){const n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const n=[];let i,r=this.getPoint(0),s=0;n.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n=null){const i=this.getLengths();let r=0;const s=i.length;let o;n?o=n:o=e*i[s-1];let a=0,l=s-1,u;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),u=i[r]-o,u<0)a=r+1;else if(u>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);const c=i[r],f=i[r+1]-c,m=(o-c)/f;return(r+m)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const o=this.getPoint(r),a=this.getPoint(s),l=n||(o.isVector2?new De:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,n){const i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n=!1){const i=new I,r=[],s=[],o=[],a=new I,l=new Ct;for(let m=0;m<=e;m++){const _=m/e;r[m]=this.getTangentAt(_,new I)}s[0]=new I,o[0]=new I;let u=Number.MAX_VALUE;const c=Math.abs(r[0].x),p=Math.abs(r[0].y),f=Math.abs(r[0].z);c<=u&&(u=c,i.set(1,0,0)),p<=u&&(u=p,i.set(0,1,0)),f<=u&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(r[m-1],r[m]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(mt(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(l.makeRotationAxis(a,_))}o[m].crossVectors(r[m],s[m])}if(n===!0){let m=Math.acos(mt(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(m=-m);for(let _=1;_<=e;_++)s[_].applyMatrix4(l.makeRotationAxis(r[_],m*_)),o[_].crossVectors(r[_],s[_])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class cy extends Ar{constructor(e=0,n=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,n=new De){const i=n,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);const a=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(a),u=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),p=Math.sin(this.aRotation),f=l-this.aX,m=u-this.aY;l=f*c-m*p+this.aX,u=f*p+m*c+this.aY}return i.set(l,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Fw extends cy{constructor(e,n,i,r,s,o){super(e,n,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Mm(){let t=0,e=0,n=0,i=0;function r(s,o,a,l){t=s,e=a,n=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,u){r(o,a,u*(a-s),u*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,u,c,p){let f=(o-s)/u-(a-s)/(u+c)+(a-o)/c,m=(a-o)/c-(l-o)/(c+p)+(l-a)/p;f*=c,m*=c,r(o,a,f,m)},calc:function(s){const o=s*s,a=o*s;return t+e*s+n*o+i*a}}}const Cg=new I,Pg=new I,eh=new Mm,th=new Mm,nh=new Mm;class fy extends Ar{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new I){const i=n,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let u,c;this.closed||a>0?u=r[(a-1)%s]:(Pg.subVectors(r[0],r[1]).add(r[0]),u=Pg);const p=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?c=r[(a+2)%s]:(Cg.subVectors(r[s-1],r[s-2]).add(r[s-1]),c=Cg),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let _=Math.pow(u.distanceToSquared(p),m),M=Math.pow(p.distanceToSquared(f),m),d=Math.pow(f.distanceToSquared(c),m);M<1e-4&&(M=1),_<1e-4&&(_=M),d<1e-4&&(d=M),eh.initNonuniformCatmullRom(u.x,p.x,f.x,c.x,_,M,d),th.initNonuniformCatmullRom(u.y,p.y,f.y,c.y,_,M,d),nh.initNonuniformCatmullRom(u.z,p.z,f.z,c.z,_,M,d)}else this.curveType==="catmullrom"&&(eh.initCatmullRom(u.x,p.x,f.x,c.x,this.tension),th.initCatmullRom(u.y,p.y,f.y,c.y,this.tension),nh.initCatmullRom(u.z,p.z,f.z,c.z,this.tension));return i.set(eh.calc(l),th.calc(l),nh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new I().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Lg(t,e,n,i,r){const s=(i-e)*.5,o=(r-n)*.5,a=t*t,l=t*a;return(2*n-2*i+s+o)*l+(-3*n+3*i-2*s-o)*a+s*t+n}function Ow(t,e){const n=1-t;return n*n*e}function zw(t,e){return 2*(1-t)*t*e}function kw(t,e){return t*t*e}function Na(t,e,n,i){return Ow(t,e)+zw(t,n)+kw(t,i)}function Bw(t,e){const n=1-t;return n*n*n*e}function Hw(t,e){const n=1-t;return 3*n*n*t*e}function Gw(t,e){return 3*(1-t)*t*t*e}function Vw(t,e){return t*t*t*e}function Da(t,e,n,i,r){return Bw(t,e)+Hw(t,n)+Gw(t,i)+Vw(t,r)}class Ww extends Ar{constructor(e=new De,n=new De,i=new De,r=new De){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new De){const i=n,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Da(e,r.x,s.x,o.x,a.x),Da(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Xw extends Ar{constructor(e=new I,n=new I,i=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new I){const i=n,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Da(e,r.x,s.x,o.x,a.x),Da(e,r.y,s.y,o.y,a.y),Da(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Yw extends Ar{constructor(e=new De,n=new De){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new De){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new De){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qw extends Ar{constructor(e=new I,n=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new I){const i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new I){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $w extends Ar{constructor(e=new De,n=new De,i=new De){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new De){const i=n,r=this.v0,s=this.v1,o=this.v2;return i.set(Na(e,r.x,s.x,o.x),Na(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hy extends Ar{constructor(e=new I,n=new I,i=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new I){const i=n,r=this.v0,s=this.v1,o=this.v2;return i.set(Na(e,r.x,s.x,o.x),Na(e,r.y,s.y,o.y),Na(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Kw extends Ar{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new De){const i=n,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],u=r[o],c=r[o>r.length-2?r.length-1:o+1],p=r[o>r.length-3?r.length-1:o+2];return i.set(Lg(a,l.x,u.x,c.x,p.x),Lg(a,l.y,u.y,c.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){const r=this.points[n];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){const r=e.points[n];this.points.push(new De().fromArray(r))}return this}}var Zw=Object.freeze({__proto__:null,ArcCurve:Fw,CatmullRomCurve3:fy,CubicBezierCurve:Ww,CubicBezierCurve3:Xw,EllipseCurve:cy,LineCurve:Yw,LineCurve3:qw,QuadraticBezierCurve:$w,QuadraticBezierCurve3:hy,SplineCurve:Kw});class Sm extends ym{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new Sm(e.radius,e.detail)}}class ko extends Nt{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),u=a+1,c=l+1,p=e/a,f=n/l,m=[],_=[],M=[],d=[];for(let h=0;h<c;h++){const g=h*f-o;for(let x=0;x<u;x++){const y=x*p-s;_.push(y,-g,0),M.push(0,0,1),d.push(x/a),d.push(1-h/l)}}for(let h=0;h<l;h++)for(let g=0;g<a;g++){const x=g+u*h,y=g+u*(h+1),E=g+1+u*(h+1),T=g+1+u*h;m.push(x,y,T),m.push(y,E,T)}this.setIndex(m),this.setAttribute("position",new dt(_,3)),this.setAttribute("normal",new dt(M,3)),this.setAttribute("uv",new dt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ko(e.width,e.height,e.widthSegments,e.heightSegments)}}class ls extends Nt{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const c=[],p=new I,f=new I,m=[],_=[],M=[],d=[];for(let h=0;h<=i;h++){const g=[],x=h/i,y=o+x*a,E=e*Math.cos(y),T=Math.sqrt(e*e-E*E);let v=0;h===0&&o===0?v=.5/n:h===i&&l===Math.PI&&(v=-.5/n);for(let S=0;S<=n;S++){const C=S/n,R=r+C*s;p.x=-T*Math.cos(R),p.y=E,p.z=T*Math.sin(R),_.push(p.x,p.y,p.z),f.copy(p).normalize(),M.push(f.x,f.y,f.z),d.push(C+v,1-x),g.push(u++)}c.push(g)}for(let h=0;h<i;h++)for(let g=0;g<n;g++){const x=c[h][g+1],y=c[h][g],E=c[h+1][g],T=c[h+1][g+1];(h!==0||o>0)&&m.push(x,y,T),(h!==i-1||l<Math.PI)&&m.push(y,E,T)}this.setIndex(m),this.setAttribute("position",new dt(_,3)),this.setAttribute("normal",new dt(M,3)),this.setAttribute("uv",new dt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ls(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class xc extends Nt{constructor(e=1,n=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);const l=[],u=[],c=[],p=[],f=new I,m=new I,_=new I;for(let M=0;M<=i;M++){const d=o+M/i*a;for(let h=0;h<=r;h++){const g=h/r*s;m.x=(e+n*Math.cos(d))*Math.cos(g),m.y=(e+n*Math.cos(d))*Math.sin(g),m.z=n*Math.sin(d),u.push(m.x,m.y,m.z),f.x=e*Math.cos(g),f.y=e*Math.sin(g),_.subVectors(m,f).normalize(),c.push(_.x,_.y,_.z),p.push(h/r),p.push(M/i)}}for(let M=1;M<=i;M++)for(let d=1;d<=r;d++){const h=(r+1)*M+d-1,g=(r+1)*(M-1)+d-1,x=(r+1)*(M-1)+d,y=(r+1)*M+d;l.push(h,g,y),l.push(g,x,y)}this.setIndex(l),this.setAttribute("position",new dt(u,3)),this.setAttribute("normal",new dt(c,3)),this.setAttribute("uv",new dt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xc(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class wm extends Nt{constructor(e=new hy(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),n=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:n,radius:i,radialSegments:r,closed:s};const o=e.computeFrenetFrames(n,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new I,l=new I,u=new De;let c=new I;const p=[],f=[],m=[],_=[];M(),this.setIndex(_),this.setAttribute("position",new dt(p,3)),this.setAttribute("normal",new dt(f,3)),this.setAttribute("uv",new dt(m,2));function M(){for(let x=0;x<n;x++)d(x);d(s===!1?n:0),g(),h()}function d(x){c=e.getPointAt(x/n,c);const y=o.normals[x],E=o.binormals[x];for(let T=0;T<=r;T++){const v=T/r*Math.PI*2,S=Math.sin(v),C=-Math.cos(v);l.x=C*y.x+S*E.x,l.y=C*y.y+S*E.y,l.z=C*y.z+S*E.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=c.x+i*l.x,a.y=c.y+i*l.y,a.z=c.z+i*l.z,p.push(a.x,a.y,a.z)}}function h(){for(let x=1;x<=n;x++)for(let y=1;y<=r;y++){const E=(r+1)*(x-1)+(y-1),T=(r+1)*x+(y-1),v=(r+1)*x+y,S=(r+1)*(x-1)+y;_.push(E,T,S),_.push(T,v,S)}}function g(){for(let x=0;x<=n;x++)for(let y=0;y<=r;y++)u.x=x/n,u.y=y/r,m.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new wm(new Zw[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Lo(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(Ng(r))r.isRenderTargetTexture?(tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(Ng(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function Hn(t){const e={};for(let n=0;n<t.length;n++){const i=Lo(t[n]);for(const r in i)e[r]=i[r]}return e}function Ng(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function Jw(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function dy(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}const No={clone:Lo,merge:Hn};var Qw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xn extends as{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qw,this.fragmentShader=jw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Lo(e.uniforms),this.uniformsGroups=Jw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new it().setHex(r.value);break;case"v2":this.uniforms[i].value=new De().fromArray(r.value);break;case"v3":this.uniforms[i].value=new I().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ut().fromArray(r.value);break;case"m3":this.uniforms[i].value=new ot().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ct().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class py extends xn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class _t extends as{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zd,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ns,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class eE extends as{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=U1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class tE extends as{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Em extends qt{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class my extends Em{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const ih=new Ct,Dg=new I,Ig=new I;class gy{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=di,this.map=null,this.mapPass=null,this.matrix=new Ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new il,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new Ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;Dg.setFromMatrixPosition(e.matrixWorld),n.position.copy(Dg),Ig.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Ig),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){ih.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(ih,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===tl||e.reversedDepth?n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),n.multiply(ih)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const su=new I,ou=new Oo,Ki=new I;class vy extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=Gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(su,ou,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(su,ou,Ki.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(su,ou,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(su,ou,Ki.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Nr=new I,Ug=new De,Fg=new De;class hi extends vy{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=nl*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Pa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nl*2*Math.atan(Math.tan(Pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Nr.x,Nr.y).multiplyScalar(-e/Nr.z),Nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Nr.x,Nr.y).multiplyScalar(-e/Nr.z)}getViewSize(e,n){return this.getViewBounds(e,Ug,Fg),n.subVectors(Fg,Ug)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Pa*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class nE extends gy{constructor(){super(new hi(90,1,.5,500)),this.isPointLightShadow=!0}}class Iu extends Em{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new nE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class Tm extends vy{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class iE extends gy{constructor(){super(new Tm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class yc extends Em{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.shadow=new iE}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const Js=-90,Qs=1;class Qd extends qt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new hi(Js,Qs,e,n);r.layers=this.layers,this.add(r);const s=new hi(Js,Qs,e,n);s.layers=this.layers,this.add(s);const o=new hi(Js,Qs,e,n);o.layers=this.layers,this.add(o);const a=new hi(Js,Qs,e,n);a.layers=this.layers,this.add(a);const l=new hi(Js,Qs,e,n);l.layers=this.layers,this.add(l);const u=new hi(Js,Qs,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const u of n)this.remove(u);if(e===Gi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===tl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,c]=this.children,p=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let d=!1;e.isWebGLRenderer===!0?d=e.state.buffers.depth.getReversed():d=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,2,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,3,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,r),d&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),e.setRenderTarget(p,f,m),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class rE extends hi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class sE{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=oE.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function oE(){this._document.hidden===!1&&this.reset()}function Og(t,e,n,i){const r=aE(i);switch(n){case Wx:return t*e;case Yx:return t*e/r.components*r.byteLength;case um:return t*e/r.components*r.byteLength;case Ls:return t*e*2/r.components*r.byteLength;case cm:return t*e*2/r.components*r.byteLength;case Xx:return t*e*3/r.components*r.byteLength;case tr:return t*e*4/r.components*r.byteLength;case fm:return t*e*4/r.components*r.byteLength;case Cu:case Pu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Lu:case Nu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Md:case wd:return Math.max(t,16)*Math.max(e,8)/4;case yd:case Sd:return Math.max(t,8)*Math.max(e,8)/2;case Ed:case Td:case bd:case Rd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Ad:case uc:case Cd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Pd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Ld:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Nd:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Dd:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Id:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Ud:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Fd:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Od:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case zd:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case kd:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Bd:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Hd:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Gd:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Vd:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Wd:case Xd:case Yd:return Math.ceil(t/4)*Math.ceil(e/4)*16;case qd:case $d:return Math.ceil(t/4)*Math.ceil(e/4)*8;case cc:case Kd:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function aE(t){switch(t){case di:case Bx:return{byteLength:1,components:1};case el:case Hx:case Xn:return{byteLength:2,components:1};case am:case lm:return{byteLength:2,components:4};case rr:case om:case er:return{byteLength:4,components:1};case Gx:case Vx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jp}}));typeof window<"u"&&(window.__THREE__?tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function _y(){let t=null,e=!1,n=null,i=null;function r(s,o){i=t.requestAnimationFrame(r),n(s,o)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function lE(t){const e=new WeakMap;function n(a,l){const u=a.array,c=a.usage,p=u.byteLength,f=t.createBuffer();t.bindBuffer(l,f),t.bufferData(l,u,c),a.onUploadCallback();let m;if(u instanceof Float32Array)m=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=t.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?m=t.HALF_FLOAT:m=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=t.SHORT;else if(u instanceof Uint32Array)m=t.UNSIGNED_INT;else if(u instanceof Int32Array)m=t.INT;else if(u instanceof Int8Array)m=t.BYTE;else if(u instanceof Uint8Array)m=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:p}}function i(a,l,u){const c=l.array,p=l.updateRanges;if(t.bindBuffer(u,a),p.length===0)t.bufferSubData(u,0,c);else{p.sort((m,_)=>m.start-_.start);let f=0;for(let m=1;m<p.length;m++){const _=p[f],M=p[m];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++f,p[f]=M)}p.length=f+1;for(let m=0,_=p.length;m<_;m++){const M=p[m];t.bufferSubData(u,M.start*c.BYTES_PER_ELEMENT,c,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,n(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var uE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cE=`#ifdef USE_ALPHAHASH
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
#endif`,fE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mE=`#ifdef USE_AOMAP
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
#endif`,gE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vE=`#ifdef USE_BATCHING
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
#endif`,_E=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ME=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,SE=`#ifdef USE_IRIDESCENCE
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
#endif`,wE=`#ifdef USE_BUMPMAP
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
#endif`,EE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,TE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,AE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,RE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,CE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,PE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,LE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,NE=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,DE=`vec3 transformedNormal = objectNormal;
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
#endif`,IE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,UE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,FE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,OE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zE="gl_FragColor = linearToOutputTexel( gl_FragColor );",kE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,BE=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif`,HE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,GE=`#ifdef USE_ENVMAP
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
#endif`,VE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,WE=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,XE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,YE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$E=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,KE=`#ifdef USE_GRADIENTMAP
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
}`,ZE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,JE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,QE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jE=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#include <lightprobes_pars_fragment>`,eT=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,tT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sT=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,oT=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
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
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,aT=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lT=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,uT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cT=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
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
#endif`,fT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_T=`#if defined( USE_POINTS_UV )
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
#endif`,xT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,MT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ST=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ET=`#ifdef USE_MORPHTARGETS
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
#endif`,TT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,AT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,bT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,RT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,CT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,PT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,LT=`#ifdef USE_NORMALMAP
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
#endif`,NT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,DT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,IT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,UT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,FT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,OT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,BT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,HT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,GT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,VT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,WT=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
#endif`,XT=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,YT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,qT=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,$T=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,KT=`#ifdef USE_SKINNING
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
#endif`,ZT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,JT=`#ifdef USE_SKINNING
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
#endif`,QT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,n2=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,i2=`#ifdef USE_TRANSMISSION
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
#endif`,r2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,s2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,o2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,a2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const l2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,u2=`uniform sampler2D t2D;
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
}`,c2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f2=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p2=`#include <common>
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
}`,m2=`#if DEPTH_PACKING == 3200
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
}`,g2=`#define DISTANCE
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
}`,v2=`#define DISTANCE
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
void main() {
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
}`,_2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y2=`uniform float scale;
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
}`,M2=`uniform vec3 diffuse;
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
}`,S2=`#include <common>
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
}`,w2=`uniform vec3 diffuse;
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
}`,E2=`#define LAMBERT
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
}`,T2=`#define LAMBERT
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
}`,A2=`#define MATCAP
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
}`,b2=`#define MATCAP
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
}`,R2=`#define NORMAL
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
}`,C2=`#define NORMAL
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
}`,P2=`#define PHONG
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
}`,L2=`#define PHONG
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
}`,N2=`#define STANDARD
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
}`,D2=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,I2=`#define TOON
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
}`,U2=`#define TOON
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
}`,F2=`uniform float size;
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
}`,O2=`uniform vec3 diffuse;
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
}`,z2=`#include <common>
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
}`,k2=`uniform vec3 color;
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
}`,B2=`uniform float rotation;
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
}`,H2=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:uE,alphahash_pars_fragment:cE,alphamap_fragment:fE,alphamap_pars_fragment:hE,alphatest_fragment:dE,alphatest_pars_fragment:pE,aomap_fragment:mE,aomap_pars_fragment:gE,batching_pars_vertex:vE,batching_vertex:_E,begin_vertex:xE,beginnormal_vertex:yE,bsdfs:ME,iridescence_fragment:SE,bumpmap_pars_fragment:wE,clipping_planes_fragment:EE,clipping_planes_pars_fragment:TE,clipping_planes_pars_vertex:AE,clipping_planes_vertex:bE,color_fragment:RE,color_pars_fragment:CE,color_pars_vertex:PE,color_vertex:LE,common:NE,defaultnormal_vertex:DE,displacementmap_pars_vertex:IE,displacementmap_vertex:UE,emissivemap_fragment:FE,emissivemap_pars_fragment:OE,colorspace_fragment:zE,colorspace_pars_fragment:kE,envmap_fragment:BE,envmap_common_pars_fragment:HE,envmap_pars_fragment:GE,envmap_pars_vertex:VE,envmap_physical_pars_fragment:eT,envmap_vertex:WE,fog_vertex:XE,fog_pars_vertex:YE,fog_fragment:qE,fog_pars_fragment:$E,gradientmap_pars_fragment:KE,lightmap_pars_fragment:ZE,lights_lambert_fragment:JE,lights_lambert_pars_fragment:QE,lights_pars_begin:jE,lights_toon_fragment:tT,lights_toon_pars_fragment:nT,lights_phong_fragment:iT,lights_phong_pars_fragment:rT,lights_physical_fragment:sT,lights_physical_pars_fragment:oT,lights_fragment_begin:aT,lights_fragment_maps:lT,lights_fragment_end:uT,lightprobes_pars_fragment:cT,logdepthbuf_fragment:fT,logdepthbuf_pars_fragment:hT,logdepthbuf_pars_vertex:dT,logdepthbuf_vertex:pT,map_fragment:mT,map_pars_fragment:gT,map_particle_fragment:vT,map_particle_pars_fragment:_T,metalnessmap_fragment:xT,metalnessmap_pars_fragment:yT,morphinstance_vertex:MT,morphcolor_vertex:ST,morphnormal_vertex:wT,morphtarget_pars_vertex:ET,morphtarget_vertex:TT,normal_fragment_begin:AT,normal_fragment_maps:bT,normal_pars_fragment:RT,normal_pars_vertex:CT,normal_vertex:PT,normalmap_pars_fragment:LT,clearcoat_normal_fragment_begin:NT,clearcoat_normal_fragment_maps:DT,clearcoat_pars_fragment:IT,iridescence_pars_fragment:UT,opaque_fragment:FT,packing:OT,premultiplied_alpha_fragment:zT,project_vertex:kT,dithering_fragment:BT,dithering_pars_fragment:HT,roughnessmap_fragment:GT,roughnessmap_pars_fragment:VT,shadowmap_pars_fragment:WT,shadowmap_pars_vertex:XT,shadowmap_vertex:YT,shadowmask_pars_fragment:qT,skinbase_vertex:$T,skinning_pars_vertex:KT,skinning_vertex:ZT,skinnormal_vertex:JT,specularmap_fragment:QT,specularmap_pars_fragment:jT,tonemapping_fragment:e2,tonemapping_pars_fragment:t2,transmission_fragment:n2,transmission_pars_fragment:i2,uv_pars_fragment:r2,uv_pars_vertex:s2,uv_vertex:o2,worldpos_vertex:a2,background_vert:l2,background_frag:u2,backgroundCube_vert:c2,backgroundCube_frag:f2,cube_vert:h2,cube_frag:d2,depth_vert:p2,depth_frag:m2,distance_vert:g2,distance_frag:v2,equirect_vert:_2,equirect_frag:x2,linedashed_vert:y2,linedashed_frag:M2,meshbasic_vert:S2,meshbasic_frag:w2,meshlambert_vert:E2,meshlambert_frag:T2,meshmatcap_vert:A2,meshmatcap_frag:b2,meshnormal_vert:R2,meshnormal_frag:C2,meshphong_vert:P2,meshphong_frag:L2,meshphysical_vert:N2,meshphysical_frag:D2,meshtoon_vert:I2,meshtoon_frag:U2,points_vert:F2,points_frag:O2,shadow_vert:z2,shadow_frag:k2,sprite_vert:B2,sprite_frag:H2},Be={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},Qi={basic:{uniforms:Hn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:Hn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new it(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:Hn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:Hn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:Hn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new it(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:Hn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:Hn([Be.points,Be.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:Hn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:Hn([Be.common,Be.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:Hn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:Hn([Be.sprite,Be.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:Hn([Be.common,Be.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:Hn([Be.lights,Be.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};Qi.physical={uniforms:Hn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};const au={r:0,b:0,g:0},G2=new Ct,xy=new ot;xy.set(-1,0,0,0,1,0,0,0,1);function V2(t,e,n,i,r,s){const o=new it(0);let a=r===!0?0:1,l,u,c=null,p=0,f=null;function m(g){let x=g.isScene===!0?g.background:null;if(x&&x.isTexture){const y=g.backgroundBlurriness>0;x=e.get(x,y)}return x}function _(g){let x=!1;const y=m(g);y===null?d(o,a):y&&y.isColor&&(d(y,1),x=!0);const E=t.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,s):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function M(g,x){const y=m(x);y&&y.isCubeTexture?(u===void 0&&(u=new Ve(new fn(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:Lo(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,T,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(G2.makeRotationFromEuler(x.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(xy),u.material.toneMapped=yt.getTransfer(y.colorSpace)!==Et,(c!==y||p!==y.version||f!==t.toneMapping)&&(u.material.needsUpdate=!0,c=y,p=y.version,f=t.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ve(new ko(2,2),new xn({name:"BackgroundMaterial",uniforms:Lo(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=yt.getTransfer(y.colorSpace)!==Et,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(c!==y||p!==y.version||f!==t.toneMapping)&&(l.material.needsUpdate=!0,c=y,p=y.version,f=t.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function d(g,x){g.getRGB(au,dy(t)),n.buffers.color.setClear(au.r,au.g,au.b,x,s)}function h(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(g,x=1){o.set(g),a=x,d(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(g){a=g,d(o,a)},render:_,addToRenderList:M,dispose:h}}function W2(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function a(P,L,X,D,B){let W=!1;const z=p(P,D,X,L);s!==z&&(s=z,u(s.object)),W=m(P,D,X,B),W&&_(P,D,X,B),B!==null&&e.update(B,t.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,y(P,L,X,D),B!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return t.createVertexArray()}function u(P){return t.bindVertexArray(P)}function c(P){return t.deleteVertexArray(P)}function p(P,L,X,D){const B=D.wireframe===!0;let W=i[L.id];W===void 0&&(W={},i[L.id]=W);const z=P.isInstancedMesh===!0?P.id:0;let G=W[z];G===void 0&&(G={},W[z]=G);let O=G[X.id];O===void 0&&(O={},G[X.id]=O);let V=O[B];return V===void 0&&(V=f(l()),O[B]=V),V}function f(P){const L=[],X=[],D=[];for(let B=0;B<n;B++)L[B]=0,X[B]=0,D[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:X,attributeDivisors:D,object:P,attributes:{},index:null}}function m(P,L,X,D){const B=s.attributes,W=L.attributes;let z=0;const G=X.getAttributes();for(const O in G)if(G[O].location>=0){const $=B[O];let ue=W[O];if(ue===void 0&&(O==="instanceMatrix"&&P.instanceMatrix&&(ue=P.instanceMatrix),O==="instanceColor"&&P.instanceColor&&(ue=P.instanceColor)),$===void 0||$.attribute!==ue||ue&&$.data!==ue.data)return!0;z++}return s.attributesNum!==z||s.index!==D}function _(P,L,X,D){const B={},W=L.attributes;let z=0;const G=X.getAttributes();for(const O in G)if(G[O].location>=0){let $=W[O];$===void 0&&(O==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),O==="instanceColor"&&P.instanceColor&&($=P.instanceColor));const ue={};ue.attribute=$,$&&$.data&&(ue.data=$.data),B[O]=ue,z++}s.attributes=B,s.attributesNum=z,s.index=D}function M(){const P=s.newAttributes;for(let L=0,X=P.length;L<X;L++)P[L]=0}function d(P){h(P,0)}function h(P,L){const X=s.newAttributes,D=s.enabledAttributes,B=s.attributeDivisors;X[P]=1,D[P]===0&&(t.enableVertexAttribArray(P),D[P]=1),B[P]!==L&&(t.vertexAttribDivisor(P,L),B[P]=L)}function g(){const P=s.newAttributes,L=s.enabledAttributes;for(let X=0,D=L.length;X<D;X++)L[X]!==P[X]&&(t.disableVertexAttribArray(X),L[X]=0)}function x(P,L,X,D,B,W,z){z===!0?t.vertexAttribIPointer(P,L,X,B,W):t.vertexAttribPointer(P,L,X,D,B,W)}function y(P,L,X,D){M();const B=D.attributes,W=X.getAttributes(),z=L.defaultAttributeValues;for(const G in W){const O=W[G];if(O.location>=0){let V=B[G];if(V===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(V=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(V=P.instanceColor)),V!==void 0){const $=V.normalized,ue=V.itemSize,Le=e.get(V);if(Le===void 0)continue;const F=Le.buffer,le=Le.type,ce=Le.bytesPerElement,ae=le===t.INT||le===t.UNSIGNED_INT||V.gpuType===om;if(V.isInterleavedBufferAttribute){const Q=V.data,de=Q.isInterleavedBuffer===!0?Q.stride:Q.itemSize,ge=V.offset;if(Q.isInstancedInterleavedBuffer||Q.isInstancedBufferAttribute){for(let ee=0;ee<O.locationSize;ee++)h(O.location+ee,Q.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ee=0;ee<O.locationSize;ee++)d(O.location+ee);t.bindBuffer(t.ARRAY_BUFFER,F);for(let ee=0;ee<O.locationSize;ee++)x(O.location+ee,ue/O.locationSize,le,$,de*ce,(ge+ue/O.locationSize*ee)*ce,ae)}else{if(V.isInstancedBufferAttribute){for(let Q=0;Q<O.locationSize;Q++)h(O.location+Q,V.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Q=0;Q<O.locationSize;Q++)d(O.location+Q);t.bindBuffer(t.ARRAY_BUFFER,F);for(let Q=0;Q<O.locationSize;Q++)x(O.location+Q,ue/O.locationSize,le,$,ue*ce,ue/O.locationSize*Q*ce,ae)}}else if(z!==void 0){const $=z[G];if($!==void 0)switch($.length){case 2:t.vertexAttrib2fv(O.location,$);break;case 3:t.vertexAttrib3fv(O.location,$);break;case 4:t.vertexAttrib4fv(O.location,$);break;default:t.vertexAttrib1fv(O.location,$)}}}}g()}function E(){C();for(const P in i){const L=i[P];for(const X in L){const D=L[X];for(const B in D){const W=D[B];for(const z in W)c(W[z].object),delete W[z];delete D[B]}}delete i[P]}}function T(P){if(i[P.id]===void 0)return;const L=i[P.id];for(const X in L){const D=L[X];for(const B in D){const W=D[B];for(const z in W)c(W[z].object),delete W[z];delete D[B]}}delete i[P.id]}function v(P){for(const L in i){const X=i[L];for(const D in X){const B=X[D];if(B[P.id]===void 0)continue;const W=B[P.id];for(const z in W)c(W[z].object),delete W[z];delete B[P.id]}}}function S(P){for(const L in i){const X=i[L],D=P.isInstancedMesh===!0?P.id:0,B=X[D];if(B!==void 0){for(const W in B){const z=B[W];for(const G in z)c(z[G].object),delete z[G];delete B[W]}delete X[D],Object.keys(X).length===0&&delete i[L]}}}function C(){R(),o=!0,s!==r&&(s=r,u(s.object))}function R(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:M,enableAttribute:d,disableUnusedAttributes:g}}function X2(t,e,n){let i;function r(l){i=l}function s(l,u){t.drawArrays(i,l,u),n.update(u,i,1)}function o(l,u,c){c!==0&&(t.drawArraysInstanced(i,l,u,c),n.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let f=0;for(let m=0;m<c;m++)f+=u[m];n.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function Y2(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(v){return!(v!==tr&&i.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){const S=v===Xn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==di&&v!==er&&!S&&i.convert(v)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp";const c=l(u);c!==u&&(tt("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const p=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.logarithmicDepthBuffer===!0&&p===!1;n.reversedDepthBuffer===!0&&p===!1&&tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&p===!0&&tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const m=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=t.getParameter(t.MAX_TEXTURE_SIZE),d=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),h=t.getParameter(t.MAX_VERTEX_ATTRIBS),g=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),x=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),E=t.getParameter(t.MAX_SAMPLES),T=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:d,maxAttributes:h,maxVertexUniforms:g,maxVaryings:x,maxFragmentUniforms:y,maxSamples:E,samples:T}}function q2(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new Fr,a=new ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){const m=p.length!==0||f||i!==0||r;return r=f,i=p.length,m},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,f){n=c(p,f,0)},this.setState=function(p,f,m){const _=p.clippingPlanes,M=p.clipIntersection,d=p.clipShadows,h=t.get(p);if(!r||_===null||_.length===0||s&&!d)s?c(null):u();else{const g=s?0:i,x=g*4;let y=h.clippingState||null;l.value=y,y=c(_,f,x,m);for(let E=0;E!==x;++E)y[E]=n[E];h.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=g}};function u(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(p,f,m,_){const M=p!==null?p.length:0;let d=null;if(M!==0){if(d=l.value,_!==!0||d===null){const h=m+M*4,g=f.matrixWorldInverse;a.getNormalMatrix(g),(d===null||d.length<h)&&(d=new Float32Array(h));for(let x=0,y=m;x!==M;++x,y+=4)o.copy(p[x]).applyMatrix4(g,a),o.normal.toArray(d,y),d[y+3]=o.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,d}}class Am extends Yn{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ay(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new fn(5,5,5),s=new xn({name:"CubemapFromEquirect",uniforms:Lo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Wn,blending:Es});s.uniforms.tEquirect.value=n;const o=new Ve(r,s),a=n.minFilter;return n.minFilter===Gr&&(n.minFilter=ti),new Qd(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const zg=256,$2=3,K2=20,yy=256,My=16,Z2=3,J2=new I,Q2=new it;class Mc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Qd(1,10,null),this._boxMesh=new Ve(new fn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:o=256,position:a=J2}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),c=this._getSourceTarget(!0);n>0&&(c.texture.mipmapsAutoUpdate=!1);const p=l.autoClear,f=l.autoClearColor,m=l.autoClearDepth,_=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(Q2));const d=new Qd(i,r,c);return d.position.copy(a),d.update(l,e),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=m,l.autoClearStencil=_,e.background=M,n>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,n)),this._applyPMREM(u),u}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(zg,Qx(e))}_fromTexture(e,n){e.mapping===Ro||e.mapping===Qa?this._setSize(e.image.length===0?zg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=kg(e,!1,!1),i=Math.log2(e)-$2;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=kg(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const o=e.width>>n;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===Ro||e.mapping===Qa?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hg()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bg()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=j2(),this._integrationMaterial=eA());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/My);for(let o=0;o<=i;o++){const a=Mc.lodToRoughness(o,i);if(o>i-Z2)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(n)+.5*Math.log2(6/(yy*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=tA());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function kg(t,e,n){return new Am(t,{minFilter:Gr,generateMipmaps:e,type:Xn,colorSpace:fc,depthBuffer:n})}function dl(t,e,n){return new xn({name:t,uniforms:e,vertexShader:ht.cube_vert,fragmentShader:n,side:Wn,blending:Es,depthTest:!1,depthWrite:!1})}function j2(){return dl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yy}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function eA(){return dl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:My}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function tA(){return dl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${K2}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Bg(){return dl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Hg(){return dl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function nA(t){let e=new WeakMap,n=new WeakMap,i=null;function r(f,m=!1){return f==null?null:m?o(f):s(f)}function s(f){if(f&&f.isTexture){const m=f.mapping;if(m===Rf||m===Cf)if(e.has(f)){const _=e.get(f).texture;return a(_,f.mapping)}else{const _=f.image;if(_&&_.height>0){const M=new Am(_.height);return M.fromEquirectangularTexture(t,f),e.set(f,M),f.addEventListener("dispose",u),a(M.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){const m=f.mapping,_=m===Rf||m===Cf,M=m===Ro||m===Qa;if(_||M){let d=n.get(f);const h=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==h)return i===null&&(i=new Mc(t)),d=_?i.fromEquirectangular(f,d):i.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,n.set(f,d),d.texture;if(d!==void 0)return d.texture;{const g=f.image;return _&&g&&g.height>0||M&&g&&l(g)?(i===null&&(i=new Mc(t)),d=_?i.fromEquirectangular(f):i.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,n.set(f,d),f.addEventListener("dispose",c),d.texture):null}}}return f}function a(f,m){return m===Rf?f.mapping=Ro:m===Cf&&(f.mapping=Qa),f}function l(f){let m=0;const _=6;for(let M=0;M<_;M++)f[M]!==void 0&&m++;return m===_}function u(f){const m=f.target;m.removeEventListener("dispose",u);const _=e.get(m);_!==void 0&&(e.delete(m),_.dispose())}function c(f){const m=f.target;m.removeEventListener("dispose",c);const _=n.get(m);_!==void 0&&(n.delete(m),_.dispose())}function p(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:p}}function iA(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Du("WebGLRenderer: "+i+" extension not supported."),r}}}function rA(t,e,n,i){const r={},s=new WeakMap,o=new FinalizationRegistry(_=>delete r[_]);function a(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(const d in _.attributes)e.remove(_.attributes[d]);_.removeEventListener("dispose",a),delete r[_.id],o.unregister(_);const M=s.get(_);M&&(e.remove(M),s.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,n.memory.geometries--}function u(_,M){return r[M.id]!==void 0||(M.addEventListener("dispose",a),r[M.id]=new WeakRef(M),o.register(M,M.id,M),n.memory.geometries++),M}function c(_){const M=_.attributes;for(const d in M)e.update(M[d],t.ARRAY_BUFFER)}function p(_){const M=_.index,d=_.attributes.position;let h=0;if(d===void 0)return;const g=M!==null?M.array.length:d.array.length/3-1,x=d.count>=65535?ry:iy,y=new x(Math.ceil(g/3)*6,1),E=y.array;if(M!==null){const v=M.array;h=M.version;for(let S=0,C=0;S<g;S+=3){const R=v[S+0],P=v[S+1],L=v[S+2];E[C++]=R,E[C++]=P,E[C++]=P,E[C++]=L,E[C++]=L,E[C++]=R}}else{h=d.version;for(let v=0,S=0;v<g;v+=3){const C=v+0,R=v+1,P=v+2;E[S++]=C,E[S++]=R,E[S++]=R,E[S++]=P,E[S++]=P,E[S++]=C}}y.version=h;const T=s.get(_);T&&e.remove(T),s.set(_,y)}function f(_){const M=s.get(_);if(M){const d=_.index;d!==null&&M.version<d.version&&p(_)}else p(_);return s.get(_)}function m(){for(const _ in r){const M=r[_].deref();M!==void 0&&l(M)}}return{get:u,update:c,getWireframeAttribute:f,dispose:m}}function sA(t,e,n){let i;function r(p){i=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function l(p,f){t.drawElements(i,f,s,p*o),n.update(f,i,1)}function u(p,f,m){m!==0&&(t.drawElementsInstanced(i,f,s,p*o,m),n.update(f,i,m))}function c(p,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,p,0,m);let M=0;for(let d=0;d<m;d++)M+=f[d];n.update(M,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function oA(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:wt("WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function aA(t,e,n){const i=new WeakMap,r=new Ut;function s(o,a,l){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=c!==void 0?c.length:0;let f=i.get(a);if(f===void 0||f.count!==p){let R=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",R)};var m=R;f!==void 0&&f.texture.dispose();const _=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,d=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let y=0;_===!0&&(y=1),M===!0&&(y=2),d===!0&&(y=3);let E=a.attributes.position.count*y,T=1;E>e.maxTextureSize&&(T=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const v=new Float32Array(E*T*4*p),S=new jx(v,E,T,p);S.type=er,S.needsUpdate=!0;const C=y*4;for(let P=0;P<p;P++){const L=h[P],X=g[P],D=x[P],B=E*T*4*P;for(let W=0;W<L.count;W++){const z=W*C;_===!0&&(r.fromBufferAttribute(L,W),v[B+z+0]=r.x,v[B+z+1]=r.y,v[B+z+2]=r.z,v[B+z+3]=0),M===!0&&(r.fromBufferAttribute(X,W),v[B+z+4]=r.x,v[B+z+5]=r.y,v[B+z+6]=r.z,v[B+z+7]=0),d===!0&&(r.fromBufferAttribute(D,W),v[B+z+8]=r.x,v[B+z+9]=r.y,v[B+z+10]=r.z,v[B+z+11]=D.itemSize===4?r.w:1)}}f={count:p,texture:S,size:new De(E,T)},i.set(a,f),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let _=0;for(let d=0;d<u.length;d++)_+=u[d];const M=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(t,"morphTargetBaseInfluence",M),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",f.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",f.size)}return{update:s}}function lA(t,e,n,i,r){let s=new WeakMap;function o(u){const c=r.render.frame,p=u.geometry,f=e.get(u,p);if(s.get(f)!==c&&(e.update(f),s.set(f,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(n.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null&&n.update(u.instanceColor,t.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const m=u.skeleton;s.get(m)!==c&&(m.update(),s.set(m,c))}return f}function a(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:o,dispose:a}}const uA={[em]:"LINEAR_TONE_MAPPING",[tm]:"REINHARD_TONE_MAPPING",[nm]:"CINEON_TONE_MAPPING",[Hc]:"ACES_FILMIC_TONE_MAPPING",[rm]:"AGX_TONE_MAPPING",[sm]:"NEUTRAL_TONE_MAPPING",[im]:"CUSTOM_TONE_MAPPING"};function cA(t,e,n,i,r,s){const o=new Yn(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const c=new Nt;c.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new dt([0,2,0,0,2,0],2));const p=new py({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ve(c,p),m=new Tm(-1,1,1,-1,0,1);let _=null,M=null,d=!1,h,g=null,x=[],y=!1;this.setSize=function(E,T){o.setSize(E,T),a!==null&&a.setSize(E,T),l!==null&&l.setSize(E,T);for(let v=0;v<x.length;v++){const S=x[v];S.setSize&&S.setSize(E,T)}},this.setEffects=function(E){x=E,y=x.length>0&&x[0].isRenderPass===!0;const T=o.width,v=o.height;x.length>0&&a===null&&(a=new Yn(T,v,{type:Xn,depthBuffer:!1,stencilBuffer:!1}),l=new Yn(T,v,{type:Xn,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&x.some(C=>C.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&u===null&&(u=new Po(T,v),s===!0&&(u.format=Vr,u.type=Co)),o.dispose(),o.depthTexture=S?u:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let C=0;C<x.length;C++){const R=x[C];R.setSize&&R.setSize(T,v),S&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(u)}},this.begin=function(E,T){if(d||E.toneMapping===_r&&x.length===0)return!1;if(g=T,T!==null){const v=T.width,S=T.height;(o.width!==v||o.height!==S)&&this.setSize(v,S)}return y===!1&&E.setRenderTarget(o),h=E.toneMapping,E.toneMapping=_r,!0},this.hasRenderPass=function(){return y},this.end=function(E,T){E.toneMapping=h,d=!0;let v=o,S=a;for(let C=0;C<x.length;C++){const R=x[C];R.enabled!==!1&&(R.render(E,S,v,T),R.needsSwap!==!1&&(v=S,S=S===a?l:a))}if(_!==E.outputColorSpace||M!==E.toneMapping){_=E.outputColorSpace,M=E.toneMapping,p.defines={},yt.getTransfer(_)===Et&&(p.defines.SRGB_TRANSFER="");const C=uA[M];C&&(p.defines[C]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,E.setRenderTarget(g),E.render(f,m),g=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),p.dispose()}}const Sy=new Nn,wy=new Po(1,1),Ey=new ly(1),Ty=new jx,Ay=new pw,by=new ay,Gg=[],Vg=[],Wg=new Float32Array(16),Xg=new Float32Array(9),Yg=new Float32Array(4);function Bo(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=Gg[r];if(s===void 0&&(s=new Float32Array(r),Gg[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function on(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function an(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Wc(t,e){let n=Vg[e];n===void 0&&(n=new Int32Array(e),Vg[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function fA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function hA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(on(n,e))return;t.uniform2fv(this.addr,e),an(n,e)}}function dA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(on(n,e))return;t.uniform3fv(this.addr,e),an(n,e)}}function pA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(on(n,e))return;t.uniform4fv(this.addr,e),an(n,e)}}function mA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(on(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),an(n,e)}else{if(on(n,i))return;Yg.set(i),t.uniformMatrix2fv(this.addr,!1,Yg),an(n,i)}}function gA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(on(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),an(n,e)}else{if(on(n,i))return;Xg.set(i),t.uniformMatrix3fv(this.addr,!1,Xg),an(n,i)}}function vA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(on(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),an(n,e)}else{if(on(n,i))return;Wg.set(i),t.uniformMatrix4fv(this.addr,!1,Wg),an(n,i)}}function _A(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function xA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(on(n,e))return;t.uniform2iv(this.addr,e),an(n,e)}}function yA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(on(n,e))return;t.uniform3iv(this.addr,e),an(n,e)}}function MA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(on(n,e))return;t.uniform4iv(this.addr,e),an(n,e)}}function SA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function wA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(on(n,e))return;t.uniform2uiv(this.addr,e),an(n,e)}}function EA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(on(n,e))return;t.uniform3uiv(this.addr,e),an(n,e)}}function TA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(on(n,e))return;t.uniform4uiv(this.addr,e),an(n,e)}}function Xc(t){return t.version===0&&(t.compareFunction=Kx,t.needsUpdate=!0),t}function AA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=Xc(wy):s=Sy,n.setTexture2D(e||s,r)}function bA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||Ay,r)}function RA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=Xc(Ey):s=by,n.setTextureCube(e||s,r)}function CA(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||Ty,r)}function PA(t){switch(t){case 5126:return fA;case 35664:return hA;case 35665:return dA;case 35666:return pA;case 35674:return mA;case 35675:return gA;case 35676:return vA;case 5124:case 35670:return _A;case 35667:case 35671:return xA;case 35668:case 35672:return yA;case 35669:case 35673:return MA;case 5125:return SA;case 36294:return wA;case 36295:return EA;case 36296:return TA;case 35678:case 36198:case 36298:case 36306:case 35682:return AA;case 35679:case 36299:case 36307:return bA;case 35680:case 36300:case 36308:case 36293:return RA;case 36289:case 36303:case 36311:case 36292:return CA}}function LA(t,e){t.uniform1fv(this.addr,e)}function NA(t,e){const n=Bo(e,this.size,2);t.uniform2fv(this.addr,n)}function DA(t,e){const n=Bo(e,this.size,3);t.uniform3fv(this.addr,n)}function IA(t,e){const n=Bo(e,this.size,4);t.uniform4fv(this.addr,n)}function UA(t,e){const n=Bo(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function FA(t,e){const n=Bo(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function OA(t,e){const n=Bo(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function zA(t,e){t.uniform1iv(this.addr,e)}function kA(t,e){t.uniform2iv(this.addr,e)}function BA(t,e){t.uniform3iv(this.addr,e)}function HA(t,e){t.uniform4iv(this.addr,e)}function GA(t,e){t.uniform1uiv(this.addr,e)}function VA(t,e){t.uniform2uiv(this.addr,e)}function WA(t,e){t.uniform3uiv(this.addr,e)}function XA(t,e){t.uniform4uiv(this.addr,e)}function YA(t,e,n){const i=this.cache,r=e.length,s=Wc(n,r);on(i,s)||(t.uniform1iv(this.addr,s),an(i,s));let o;this.type===t.SAMPLER_2D_SHADOW?o=Xc(wy):o=Sy;for(let a=0;a!==r;++a)n.setTexture2D(e[a]||o,s[a])}function qA(t,e,n){const i=this.cache,r=e.length,s=Wc(n,r);on(i,s)||(t.uniform1iv(this.addr,s),an(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||Ay,s[o])}function $A(t,e,n){const i=this.cache,r=e.length,s=Wc(n,r);on(i,s)||(t.uniform1iv(this.addr,s),an(i,s));let o;this.type===t.SAMPLER_CUBE_SHADOW?o=Xc(Ey):o=by;for(let a=0;a!==r;++a)n.setTextureCube(e[a]||o,s[a])}function KA(t,e,n){const i=this.cache,r=e.length,s=Wc(n,r);on(i,s)||(t.uniform1iv(this.addr,s),an(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||Ty,s[o])}function ZA(t){switch(t){case 5126:return LA;case 35664:return NA;case 35665:return DA;case 35666:return IA;case 35674:return UA;case 35675:return FA;case 35676:return OA;case 5124:case 35670:return zA;case 35667:case 35671:return kA;case 35668:case 35672:return BA;case 35669:case 35673:return HA;case 5125:return GA;case 36294:return VA;case 36295:return WA;case 36296:return XA;case 35678:case 36198:case 36298:case 36306:case 35682:return YA;case 35679:case 36299:case 36307:return qA;case 35680:case 36300:case 36308:case 36293:return $A;case 36289:case 36303:case 36311:case 36292:return KA}}class JA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=PA(n.type)}}class QA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=ZA(n.type)}}class jA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const rh=/(\w+)(\])?(\[|\.)?/g;function qg(t,e){t.seq.push(e),t.map[e.id]=e}function eb(t,e,n){const i=t.name,r=i.length;for(rh.lastIndex=0;;){const s=rh.exec(i),o=rh.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){qg(n,u===void 0?new JA(a,t,e):new QA(a,t,e));break}else{let p=n.map[a];p===void 0&&(p=new jA(a),qg(n,p)),n=p}}}class Uu{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(n,o),l=e.getUniformLocation(n,a.name);eb(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function $g(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const tb=37297;let nb=0;function ib(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const Kg=new ot;function rb(t){yt._getMatrix(Kg,yt.workingColorSpace,t);const e=`mat3( ${Kg.elements.map(n=>n.toFixed(4))} )`;switch(yt.getTransfer(t)){case hc:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return tt("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Zg(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+ib(t.getShaderSource(e),a)}else return s}function sb(t,e){const n=rb(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const ob={[em]:"Linear",[tm]:"Reinhard",[nm]:"Cineon",[Hc]:"ACESFilmic",[rm]:"AgX",[sm]:"Neutral",[im]:"Custom"};function ab(t,e){const n=ob[e];return n===void 0?(tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const lu=new I;function lb(){yt.getLuminanceCoefficients(lu);const t=lu.x.toFixed(4),e=lu.y.toFixed(4),n=lu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ub(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function cb(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function fb(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function ga(t){return t!==""}function Jg(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Qg(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const hb=/^[ \t]*#include +<([\w\d./]+)>/gm;function jd(t){return t.replace(hb,db)}function db(t,e){const n=ht[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return jd(n)}const pb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jg(t){return t.replace(pb,mb)}function mb(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ev(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const gb={[Ru]:"SHADOWMAP_TYPE_PCF",[ma]:"SHADOWMAP_TYPE_VSM"};function vb(t){return gb[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const _b={[Qa]:"ENVMAP_MODE_REFRACTION"};function xb(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":_b[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const yb={[zx]:"ENVMAP_BLENDING_MULTIPLY",[N1]:"ENVMAP_BLENDING_MIX",[D1]:"ENVMAP_BLENDING_ADD"};function Mb(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":yb[t.combine]||"ENVMAP_BLENDING_NONE"}function Sb(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=vb(n),u=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=xb(n),p=Mb(n),f=ub(n),m=cb(s),_=r.createProgram();let M,d,h=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(M=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(ga).join(`
`),M.length>0&&(M+=`
`),d=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m].filter(ga).join(`
`),d.length>0&&(d+=`
`)):(M=[ev(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),d=[ev(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,m,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+c:"",n.envMap?"#define "+p:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==_r?"#define TONE_MAPPING":"",n.toneMapping!==_r?ht.tonemapping_pars_fragment:"",n.toneMapping!==_r?ab("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,sb("linearToOutputTexel",n.outputColorSpace),lb(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ga).join(`
`)),o=jd(o),o=Jg(o,n),o=Qg(o,n),a=jd(a),a=Jg(a,n),a=Qg(a,n),o=jg(o),a=jg(a),n.isRawShaderMaterial!==!0&&(h=`#version 300 es
`,M=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,d=["#define varying in",n.glslVersion===ng?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===ng?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const g=h+M+o,x=h+d+a,y=$g(r,r.VERTEX_SHADER,g),E=$g(r,r.FRAGMENT_SHADER,x);r.attachShader(_,y),r.attachShader(_,E),n.index0AttributeName!==void 0?r.bindAttribLocation(_,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function T(R){if(t.debug.checkShaderErrors){const P=r.getProgramInfoLog(_)||"",L=r.getShaderInfoLog(y)||"",X=r.getShaderInfoLog(E)||"",D=P.trim(),B=L.trim(),W=X.trim();let z=!0,G=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(z=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,_,y,E);else{const O=Zg(r,y,"vertex"),V=Zg(r,E,"fragment");wt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+D+`
`+O+`
`+V)}else D!==""?tt("WebGLProgram: Program Info Log:",D):(B===""||W==="")&&(G=!1);G&&(R.diagnostics={runnable:z,programLog:D,vertexShader:{log:B,prefix:M},fragmentShader:{log:W,prefix:d}})}r.deleteShader(y),r.deleteShader(E),v=new Uu(r,_),S=fb(r,_)}let v;this.getUniforms=function(){return v===void 0&&T(this),v};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let C=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=r.getProgramParameter(_,tb)),C},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=nb++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=y,this.fragmentShader=E,this}let wb=0;class Eb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new Tb(e),n.set(e,i)),i}}class Tb{constructor(e){this.id=wb++,this.code=e,this.usedTimes=0}}function Ab(t){return t===Ls||t===uc||t===cc}function bb(t,e,n,i,r,s){const o=new ey,a=new Eb,l=new Set,u=[],c=new Map,p=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return l.add(v),v===0?"uv":`uv${v}`}function _(v,S,C,R,P,L){const X=R.fog,D=P.geometry,B=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,z=e.get(v.envMap||B,W),G=f[v.type];let O=i.precision;v.precision!==null&&(O=i.getMaxPrecision(v.precision),O!==v.precision&&tt("WebGLProgram.getParameters:",v.precision,"not supported, using",O,"instead."));const V=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,$=V!==void 0?V.length:0;let ue=0;D.morphAttributes.position!==void 0&&(ue=1),D.morphAttributes.normal!==void 0&&(ue=2),D.morphAttributes.color!==void 0&&(ue=3);let Le,F,le,ce;if(G){const Ce=Qi[G];Le=Ce.vertexShader,F=Ce.fragmentShader}else{Le=v.vertexShader,F=v.fragmentShader;const Ce=a.getVertexShaderStage(v),nt=a.getFragmentShaderStage(v);a.update(v,Ce,nt),le=Ce.id,ce=nt.id}const ae=t.getRenderTarget(),Q=t.state.buffers.depth.getReversed(),de=P.isInstancedMesh===!0,ge=P.isBatchedMesh===!0,ee=!!v.map,Te=!!v.matcap,Ne=!!z,Se=Ne&&z.isPMREMTexture===!0,Ie=!!v.aoMap,je=!!v.lightMap,ne=!!v.bumpMap&&v.wireframe===!1,he=!!v.normalMap,Oe=!!v.displacementMap,Me=!!v.emissiveMap,$e=!!v.metalnessMap,Je=!!v.roughnessMap,lt=v.anisotropy>0,k=v.clearcoat>0,ut=v.diffuseRoughness>0,rt=v.dispersion>0,pt=v.retroreflectivity>0,Ae=v.iridescence>0,gt=v.sheen>0,He=v.transmission>0,Ze=lt&&!!v.anisotropyMap,b=k&&!!v.clearcoatMap,w=k&&!!v.clearcoatNormalMap,q=k&&!!v.clearcoatRoughnessMap,ve=ut&&!!v.diffuseRoughnessMap,ie=Ae&&!!v.iridescenceMap,_e=Ae&&!!v.iridescenceThicknessMap,Ee=gt&&!!v.sheenColorMap,se=gt&&!!v.sheenRoughnessMap,re=!!v.specularMap,we=!!v.specularColorMap,N=!!v.specularIntensityMap,fe=He&&!!v.transmissionMap,oe=He&&!!v.thicknessMap,U=!!v.gradientMap,Y=!!v.alphaMap,j=v.alphaTest>0,pe=!!v.alphaHash,Re=!!v.extensions;let me=_r;v.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(me=t.toneMapping);const Fe=Se?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,Ke={shaderID:G,shaderType:v.type,shaderName:v.name,vertexShader:Le,fragmentShader:F,defines:v.defines,customVertexShaderID:le,customFragmentShaderID:ce,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:O,batching:ge,batchingColor:ge&&P._colorsTexture!==null,instancing:de,instancingColor:de&&P.instanceColor!==null,instancingMorph:de&&P.morphTexture!==null,outputColorSpace:ae===null?t.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:ee,matcap:Te,envMap:Ne,envMapMode:Ne&&z.mapping,envMapPMREM:Se,envMapMaxLod:Se?Fe.length-1:null,envMapSize:Se?Fe[0].width:null,aoMap:Ie,lightMap:je,bumpMap:ne,normalMap:he,displacementMap:Oe,emissiveMap:Me,normalMapObjectSpace:he&&v.normalMapType===F1,normalMapTangentSpace:he&&v.normalMapType===Zd,packedNormalMap:he&&v.normalMapType===Zd&&Ab(v.normalMap.format),metalnessMap:$e,roughnessMap:Je,anisotropy:lt,anisotropyMap:Ze,clearcoat:k,clearcoatMap:b,clearcoatNormalMap:w,clearcoatRoughnessMap:q,diffuseRoughness:ut,diffuseRoughnessMap:ve,dispersion:rt,retroreflection:pt,iridescence:Ae,iridescenceMap:ie,iridescenceThicknessMap:_e,sheen:gt,sheenColorMap:Ee,sheenRoughnessMap:se,specularMap:re,specularColorMap:we,specularIntensityMap:N,transmission:He,transmissionMap:fe,thicknessMap:oe,gradientMap:U,opaque:v.transparent===!1&&v.blending===Ra&&v.alphaToCoverage===!1,alphaMap:Y,alphaTest:j,alphaHash:pe,combine:v.combine,mapUv:ee&&m(v.map.channel),aoMapUv:Ie&&m(v.aoMap.channel),lightMapUv:je&&m(v.lightMap.channel),bumpMapUv:ne&&m(v.bumpMap.channel),normalMapUv:he&&m(v.normalMap.channel),displacementMapUv:Oe&&m(v.displacementMap.channel),emissiveMapUv:Me&&m(v.emissiveMap.channel),metalnessMapUv:$e&&m(v.metalnessMap.channel),roughnessMapUv:Je&&m(v.roughnessMap.channel),anisotropyMapUv:Ze&&m(v.anisotropyMap.channel),clearcoatMapUv:b&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&m(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&m(v.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:se&&m(v.sheenRoughnessMap.channel),specularMapUv:re&&m(v.specularMap.channel),specularColorMapUv:we&&m(v.specularColorMap.channel),specularIntensityMapUv:N&&m(v.specularIntensityMap.channel),transmissionMapUv:fe&&m(v.transmissionMap.channel),thicknessMapUv:oe&&m(v.thicknessMap.channel),alphaMapUv:Y&&m(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(he||lt),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(ee||Y),fog:!!X,useFog:v.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&he===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Q,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ue,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:L.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:t.shadowMap.enabled&&C.length>0,shadowMapType:t.shadowMap.type,toneMapping:me,decodeVideoTexture:ee&&v.map.isVideoTexture===!0&&yt.getTransfer(v.map.colorSpace)===Et,decodeVideoTextureEmissive:Me&&v.emissiveMap.isVideoTexture===!0&&yt.getTransfer(v.emissiveMap.colorSpace)===Et,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===vn,flipSided:v.side===Wn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Re&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&v.extensions.multiDraw===!0||ge)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ke.vertexUv1s=l.has(1),Ke.vertexUv2s=l.has(2),Ke.vertexUv3s=l.has(3),l.clear(),Ke}function M(v){const S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(const C in v.defines)S.push(C),S.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(d(S,v),h(S,v),S.push(t.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function d(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function h(v,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function g(v){const S=f[v.type];let C;if(S){const R=Qi[S];C=No.clone(R.uniforms)}else C=v.uniforms;return C}function x(v,S){let C=c.get(S);return C!==void 0?++C.usedTimes:(C=new Sb(t,S,v,r),u.push(C),c.set(S,C)),C}function y(v){if(--v.usedTimes===0){const S=u.indexOf(v);u[S]=u[u.length-1],u.pop(),c.delete(v.cacheKey),v.destroy()}}function E(v){a.remove(v)}function T(){a.dispose()}return{getParameters:_,getProgramCacheKey:M,getUniforms:g,acquireProgram:x,releaseProgram:y,releaseShaderCache:E,programs:u,dispose:T}}function Rb(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,l){t.get(o)[a]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function Cb(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function tv(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function nv(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function a(f,m,_,M,d,h){let g=t[e];return g===void 0?(g={id:f.id,object:f,geometry:m,material:_,materialVariant:o(f),groupOrder:M,renderOrder:f.renderOrder,z:d,group:h},t[e]=g):(g.id=f.id,g.object=f,g.geometry=m,g.material=_,g.materialVariant=o(f),g.groupOrder=M,g.renderOrder=f.renderOrder,g.z=d,g.group=h),e++,g}function l(f,m,_,M,d,h,g){g.reversedDepth===!0&&(d=-d);const x=a(f,m,_,M,d,h);_.transmission>0?i.push(x):_.transparent===!0?r.push(x):n.push(x)}function u(f,m,_,M,d,h){const g=a(f,m,_,M,d,h);_.transmission>0?i.unshift(g):_.transparent===!0?r.unshift(g):n.unshift(g)}function c(f,m){n.length>1&&n.sort(f||Cb),i.length>1&&i.sort(m||tv),r.length>1&&r.sort(m||tv)}function p(){for(let f=e,m=t.length;f<m;f++){const _=t[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:p,sort:c}}function Pb(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new nv,t.set(i,[o])):r>=s.length?(o=new nv,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function Lb(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new I,color:new it};break;case"SpotLight":n={position:new I,direction:new I,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new I,color:new it,distance:0,decay:0};break;case"HemisphereLight":n={direction:new I,skyColor:new it,groundColor:new it};break;case"RectAreaLight":n={color:new it,position:new I,halfWidth:new I,halfHeight:new I};break}return t[e.id]=n,n}}}function Nb(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let Db=0;function Ib(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Ub(t){const e=new Lb,n=Nb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new I);const r=new I,s=new Ct,o=new Ct;function a(u){let c=0,p=0,f=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let m=0,_=0,M=0,d=0,h=0,g=0,x=0,y=0,E=0,T=0,v=0,S=0,C=0,R=0;u.sort(Ib);for(let L=0,X=u.length;L<X;L++){const D=u[L],B=D.color,W=D.intensity,z=D.distance;let G=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ls?G=D.shadow.map.texture:G=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)c+=B.r*W,p+=B.g*W,f+=B.b*W;else if(D.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(D.sh.coefficients[O],W);R++}else if(D.isSunLight){const O=e.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const V=D.shadow,$=n.get(D);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),i.sunShadow[_]=$,i.sunShadowMap[_]=G;const ue=V.getViewportCount();for(let Le=0;Le<ue;Le++)i.sunShadowMatrix[M+Le]=V.getMatrix(Le),i.sunShadowCascade[M+Le]=V._cascadeData[Le];M+=ue,_++}i.sun[m]=O,m++}else if(D.isDirectionalLight){const O=e.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const V=D.shadow,$=n.get(D);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,i.directionalShadow[d]=$,i.directionalShadowMap[d]=G,i.directionalShadowMatrix[d]=D.shadow.matrix,E++}i.directional[d]=O,d++}else if(D.isSpotLight){const O=e.get(D);O.position.setFromMatrixPosition(D.matrixWorld),O.color.copy(B).multiplyScalar(W),O.distance=z,O.coneCos=Math.cos(D.angle),O.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),O.decay=D.decay,i.spot[g]=O;const V=D.shadow;if(D.map&&(i.spotLightMap[S]=D.map,S++,V.updateMatrices(D),D.castShadow&&C++),i.spotLightMatrix[g]=V.matrix,D.castShadow){const $=n.get(D);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,i.spotShadow[g]=$,i.spotShadowMap[g]=G,v++}g++}else if(D.isRectAreaLight){const O=e.get(D);O.color.copy(B).multiplyScalar(W),O.halfWidth.set(D.width*.5,0,0),O.halfHeight.set(0,D.height*.5,0),i.rectArea[x]=O,x++}else if(D.isPointLight){const O=e.get(D);if(O.color.copy(D.color).multiplyScalar(D.intensity),O.distance=D.distance,O.decay=D.decay,D.castShadow){const V=D.shadow,$=n.get(D);$.shadowIntensity=V.intensity,$.shadowBias=V.bias,$.shadowNormalBias=V.normalBias,$.shadowRadius=V.radius,$.shadowMapSize=V.mapSize,$.shadowCameraNear=V.camera.near,$.shadowCameraFar=V.camera.far,i.pointShadow[h]=$,i.pointShadowMap[h]=G,i.pointShadowMatrix[h]=D.shadow.matrix,T++}i.point[h]=O,h++}else if(D.isHemisphereLight){const O=e.get(D);O.skyColor.copy(D.color).multiplyScalar(W),O.groundColor.copy(D.groundColor).multiplyScalar(W),i.hemi[y]=O,y++}}x>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Be.LTC_FLOAT_1,i.rectAreaLTC2=Be.LTC_FLOAT_2):(i.rectAreaLTC1=Be.LTC_HALF_1,i.rectAreaLTC2=Be.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=p,i.ambient[2]=f;const P=i.hash;(P.sunLength!==m||P.directionalLength!==d||P.pointLength!==h||P.spotLength!==g||P.rectAreaLength!==x||P.hemiLength!==y||P.numSunShadows!==_||P.numDirectionalShadows!==E||P.numPointShadows!==T||P.numSpotShadows!==v||P.numSpotMaps!==S||P.numLightProbes!==R)&&(i.sun.length=m,i.directional.length=d,i.spot.length=g,i.rectArea.length=x,i.point.length=h,i.hemi.length=y,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-C,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=R,P.sunLength=m,P.directionalLength=d,P.pointLength=h,P.spotLength=g,P.rectAreaLength=x,P.hemiLength=y,P.numSunShadows=_,P.numDirectionalShadows=E,P.numPointShadows=T,P.numSpotShadows=v,P.numSpotMaps=S,P.numLightProbes=R,i.version=Db++)}function l(u,c){let p=0,f=0,m=0,_=0,M=0,d=0;const h=c.matrixWorldInverse;for(let g=0,x=u.length;g<x;g++){const y=u[g];if(y.isSunLight){const E=i.sun[p];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(h),p++}else if(y.isDirectionalLight){const E=i.directional[f];E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(h),f++}else if(y.isSpotLight){const E=i.spot[_];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(h),E.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(h),_++}else if(y.isRectAreaLight){const E=i.rectArea[M];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(h),o.identity(),s.copy(y.matrixWorld),s.premultiply(h),o.extractRotation(s),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),M++}else if(y.isPointLight){const E=i.point[m];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(h),m++}else if(y.isHemisphereLight){const E=i.hemi[d];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(h),d++}}}return{setup:a,setupView:l,state:i}}function iv(t){const e=new Ub(t),n=[],i=[],r=[];function s(p){c.camera=p,n.length=0,i.length=0,r.length=0}function o(p){p.isLightProbeGrid?r.push(p):n.push(p)}function a(p){i.push(p)}function l(){e.setup(n),r.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function u(p){e.setupView(n,p)}const c={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function Fb(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new iv(t),e.set(r,[a])):s>=o.length?(a=new iv(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const Ob=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zb=`uniform sampler2D shadow_pass;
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
}`,kb=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],Bb=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],rv=new Ct,oa=new I,sh=new I;function Hb(t,e,n){let i=new il;const r=new De,s=new De,o=new Ut,a=new eE,l=new tE,u={},c=n.maxTextureSize,p={[es]:Wn,[Wn]:es,[vn]:vn},f=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:Ob,fragmentShader:zb}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const _=new Nt;_.setAttribute("position",new gi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Ve(_,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ru;let h=this.type;this.render=function(T,v,S){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||T.length===0)return;this.type===Ux&&(tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ru);const C=t.getRenderTarget(),R=t.getActiveCubeFace(),P=t.getActiveMipmapLevel(),L=t.state;L.setBlending(Es),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const X=h!==this.type;X&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(B=>B.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,B=T.length;D<B;D++){const W=T[D],z=W.shadow;if(z===void 0){tt("WebGLShadowMap:",W,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const G=z.getFrameExtents();r.multiply(G),s.copy(z.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/G.x),r.x=s.x*G.x,z.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/G.y),r.y=s.y*G.y,z.mapSize.y=s.y));const O=t.state.buffers.depth.getReversed();if(z.camera._reversedDepth=O,z.map===null||X===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===ma){if(W.isPointLight){tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Yn(r.x,r.y,{format:Ls,type:Xn,minFilter:ti,magFilter:ti,generateMipmaps:!1}),z.map.texture.name=W.name+".shadowMap",z.map.depthTexture=new Po(r.x,r.y,er),z.map.depthTexture.name=W.name+".shadowMapDepth",z.map.depthTexture.format=ts,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=_n,z.map.depthTexture.magFilter=_n}else W.isPointLight?(z.map=new Am(r.x),z.map.depthTexture=new ly(r.x,rr)):(z.map=new Yn(r.x,r.y),z.map.depthTexture=new Po(r.x,r.y,rr)),z.map.depthTexture.name=W.name+".shadowMap",z.map.depthTexture.format=ts,this.type===Ru?(z.map.depthTexture.compareFunction=O?$x:qx,z.map.depthTexture.minFilter=ti,z.map.depthTexture.magFilter=ti):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=_n,z.map.depthTexture.magFilter=_n);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==r.x||z.map.height!==r.y)&&z.map.setSize(r.x,r.y);const V=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();W.isPointLight!==!0&&z.updateMatrices(W,S);const $=z.camera.layers.mask&4294967294?z.camera.layers:S.layers;for(let ue=0;ue<V;ue++){const Le=z.getCamera(ue);if(W.isPointLight){const F=z.camera,le=z.matrix,ce=W.distance||F.far;ce!==F.far&&(F.far=ce,F.updateProjectionMatrix()),oa.setFromMatrixPosition(W.matrixWorld),F.position.copy(oa),sh.copy(F.position),sh.add(kb[ue]),F.up.copy(Bb[ue]),F.lookAt(sh),F.updateMatrixWorld(),le.makeTranslation(-oa.x,-oa.y,-oa.z),rv.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),z._frustum.setFromProjectionMatrix(rv,F.coordinateSystem,F.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)t.setRenderTarget(z.map,ue),t.clear();else{ue===0&&(t.setRenderTarget(z.map),t.clear());const F=z.getViewport(ue);o.set(s.x*F.x,s.y*F.y,s.x*F.z,s.y*F.w),L.viewport(o)}i=z.getFrustum(ue),y(v,S,Le,W,$,this.type)}z.isPointLightShadow!==!0&&this.type===ma&&g(z,S),z.needsUpdate=!1}h=this.type,d.needsUpdate=!1,t.setRenderTarget(C,R,P)};function g(T,v){const S=e.update(M);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null?T.mapPass=new Yn(r.x,r.y,{format:Ls,type:Xn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,t.setRenderTarget(T.mapPass),t.clear(),t.renderBufferDirect(v,null,S,f,M,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value.set(T.map.width,T.map.height),m.uniforms.radius.value=T.radius,t.setRenderTarget(T.map),t.clear(),t.renderBufferDirect(v,null,S,m,M,null)}function x(T,v,S,C){let R=null;const P=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)R=P;else if(R=S.isPointLight===!0?l:a,t.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const L=R.uuid,X=v.uuid;let D=u[L];D===void 0&&(D={},u[L]=D);let B=D[X];B===void 0&&(B=R.clone(),D[X]=B,v.addEventListener("dispose",E)),R=B}if(R.visible=v.visible,R.wireframe=v.wireframe,C===ma?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:p[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,S.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const L=t.properties.get(R);L.light=S}return R}function y(T,v,S,C,R,P){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&P===ma)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);const D=e.update(T),B=T.material;if(Array.isArray(B)){const W=D.groups;for(let z=0,G=W.length;z<G;z++){const O=W[z],V=B[O.materialIndex];if(V&&V.visible){const $=x(T,V,C,P);T.onBeforeShadow(t,T,v,S,D,$,O),t.renderBufferDirect(S,null,D,$,T,O),T.onAfterShadow(t,T,v,S,D,$,O)}}}else if(B.visible){const W=x(T,B,C,P);T.onBeforeShadow(t,T,v,S,D,W,null),t.renderBufferDirect(S,null,D,W,T,null),T.onAfterShadow(t,T,v,S,D,W,null)}}const X=T.children;for(let D=0,B=X.length;D<B;D++)y(X[D],v,S,C,R,P)}function E(T){T.target.removeEventListener("dispose",E);for(const S in u){const C=u[S],R=T.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function Gb(t,e){function n(){let N=!1;const fe=new Ut;let oe=null;const U=new Ut(0,0,0,0);return{setMask:function(Y){oe!==Y&&!N&&(t.colorMask(Y,Y,Y,Y),oe=Y)},setLocked:function(Y){N=Y},setClear:function(Y,j,pe,Re,me){me===!0&&(Y*=Re,j*=Re,pe*=Re),fe.set(Y,j,pe,Re),U.equals(fe)===!1&&(t.clearColor(Y,j,pe,Re),U.copy(fe))},reset:function(){N=!1,oe=null,U.set(-1,0,0,0)}}}function i(){let N=!1,fe=!1,oe=null,U=null,Y=null;return{setReversed:function(j){if(fe!==j){const pe=e.get("EXT_clip_control");j?pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.ZERO_TO_ONE_EXT):pe.clipControlEXT(pe.LOWER_LEFT_EXT,pe.NEGATIVE_ONE_TO_ONE_EXT),fe=j;const Re=Y;Y=null,this.setClear(Re)}},getReversed:function(){return fe},setTest:function(j){j?Q(t.DEPTH_TEST):de(t.DEPTH_TEST)},setMask:function(j){oe!==j&&!N&&(t.depthMask(j),oe=j)},setFunc:function(j){if(fe&&(j=Y1[j]),U!==j){switch(j){case hd:t.depthFunc(t.NEVER);break;case dd:t.depthFunc(t.ALWAYS);break;case pd:t.depthFunc(t.LESS);break;case Ja:t.depthFunc(t.LEQUAL);break;case md:t.depthFunc(t.EQUAL);break;case gd:t.depthFunc(t.GEQUAL);break;case vd:t.depthFunc(t.GREATER);break;case _d:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}U=j}},setLocked:function(j){N=j},setClear:function(j){Y!==j&&(Y=j,fe&&(j=1-j),t.clearDepth(j))},reset:function(){N=!1,oe=null,U=null,Y=null,fe=!1}}}function r(){let N=!1,fe=null,oe=null,U=null,Y=null,j=null,pe=null,Re=null,me=null;return{setTest:function(Fe){N||(Fe?Q(t.STENCIL_TEST):de(t.STENCIL_TEST))},setMask:function(Fe){fe!==Fe&&!N&&(t.stencilMask(Fe),fe=Fe)},setFunc:function(Fe,Ke,Ce){(oe!==Fe||U!==Ke||Y!==Ce)&&(t.stencilFunc(Fe,Ke,Ce),oe=Fe,U=Ke,Y=Ce)},setOp:function(Fe,Ke,Ce){(j!==Fe||pe!==Ke||Re!==Ce)&&(t.stencilOp(Fe,Ke,Ce),j=Fe,pe=Ke,Re=Ce)},setLocked:function(Fe){N=Fe},setClear:function(Fe){me!==Fe&&(t.clearStencil(Fe),me=Fe)},reset:function(){N=!1,fe=null,oe=null,U=null,Y=null,j=null,pe=null,Re=null,me=null}}}const s=new n,o=new i,a=new r;let l={};const u=new WeakMap;let c={},p={},f={},m=new WeakMap,_=[],M=null,d=!1,h=null,g=null,x=null,y=null,E=null,T=null,v=null,S=new it(0,0,0),C=0,R=!1,P=null,L=null,X=null,D=null,B=null;const W=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,G=0;const O=t.getParameter(t.VERSION);O.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(O)[1]),z=G>=1):O.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),z=G>=2);let V=null,$={};const ue=t.getParameter(t.SCISSOR_BOX),Le=t.getParameter(t.VIEWPORT),F=new Ut().fromArray(ue),le=new Ut().fromArray(Le);function ce(N,fe,oe,U){const Y=new Uint8Array(4),j=t.createTexture();t.bindTexture(N,j),t.texParameteri(N,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(N,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let pe=0;pe<oe;pe++)N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY?t.texImage3D(fe,0,t.RGBA,1,1,U,0,t.RGBA,t.UNSIGNED_BYTE,Y):t.texImage2D(fe+pe,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,Y);return j}const ae={};ae[t.TEXTURE_2D]=ce(t.TEXTURE_2D,t.TEXTURE_2D,1),ae[t.TEXTURE_CUBE_MAP]=ce(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[t.TEXTURE_2D_ARRAY]=ce(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),ae[t.TEXTURE_3D]=ce(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Q(t.DEPTH_TEST),o.setFunc(Ja),ne(!1),he(j0),Q(t.CULL_FACE),Ie(Es);function Q(N){c[N]!==!0&&(t.enable(N),c[N]=!0)}function de(N){c[N]!==!1&&(t.disable(N),c[N]=!1)}function ge(N,fe){return f[N]!==fe?(t.bindFramebuffer(N,fe),f[N]=fe,N===t.DRAW_FRAMEBUFFER&&(f[t.FRAMEBUFFER]=fe),N===t.FRAMEBUFFER&&(f[t.DRAW_FRAMEBUFFER]=fe),!0):!1}function ee(N,fe){let oe=_,U=!1;if(N){oe=m.get(fe),oe===void 0&&(oe=[],m.set(fe,oe));const Y=N.textures;if(oe.length!==Y.length||oe[0]!==t.COLOR_ATTACHMENT0){for(let j=0,pe=Y.length;j<pe;j++)oe[j]=t.COLOR_ATTACHMENT0+j;oe.length=Y.length,U=!0}}else oe[0]!==t.BACK&&(oe[0]=t.BACK,U=!0);U&&t.drawBuffers(oe)}function Te(N){return M!==N?(t.useProgram(N),M=N,!0):!1}const Ne={[js]:t.FUNC_ADD,[m1]:t.FUNC_SUBTRACT,[g1]:t.FUNC_REVERSE_SUBTRACT};Ne[v1]=t.MIN,Ne[_1]=t.MAX;const Se={[x1]:t.ZERO,[y1]:t.ONE,[M1]:t.SRC_COLOR,[Fx]:t.SRC_ALPHA,[b1]:t.SRC_ALPHA_SATURATE,[T1]:t.DST_COLOR,[w1]:t.DST_ALPHA,[S1]:t.ONE_MINUS_SRC_COLOR,[Ox]:t.ONE_MINUS_SRC_ALPHA,[A1]:t.ONE_MINUS_DST_COLOR,[E1]:t.ONE_MINUS_DST_ALPHA,[R1]:t.CONSTANT_COLOR,[C1]:t.ONE_MINUS_CONSTANT_COLOR,[P1]:t.CONSTANT_ALPHA,[L1]:t.ONE_MINUS_CONSTANT_ALPHA};function Ie(N,fe,oe,U,Y,j,pe,Re,me,Fe){if(N===Es){d===!0&&(de(t.BLEND),d=!1);return}if(d===!1&&(Q(t.BLEND),d=!0),N!==p1){if(N!==h||Fe!==R){if((g!==js||E!==js)&&(t.blendEquation(t.FUNC_ADD),g=js,E=js),Fe)switch(N){case Ra:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Hi:t.blendFunc(t.ONE,t.ONE);break;case eg:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case tg:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:wt("WebGLState: Invalid blending: ",N);break}else switch(N){case Ra:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Hi:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case eg:wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tg:wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:wt("WebGLState: Invalid blending: ",N);break}x=null,y=null,T=null,v=null,S.set(0,0,0),C=0,h=N,R=Fe}return}Y=Y||fe,j=j||oe,pe=pe||U,(fe!==g||Y!==E)&&(t.blendEquationSeparate(Ne[fe],Ne[Y]),g=fe,E=Y),(oe!==x||U!==y||j!==T||pe!==v)&&(t.blendFuncSeparate(Se[oe],Se[U],Se[j],Se[pe]),x=oe,y=U,T=j,v=pe),(Re.equals(S)===!1||me!==C)&&(t.blendColor(Re.r,Re.g,Re.b,me),S.copy(Re),C=me),h=N,R=!1}function je(N,fe){N.side===vn?de(t.CULL_FACE):Q(t.CULL_FACE);let oe=N.side===Wn;fe&&(oe=!oe),ne(oe),N.blending===Ra&&N.transparent===!1?Ie(Es):Ie(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),s.setMask(N.colorWrite);const U=N.stencilWrite;a.setTest(U),U&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Me(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Q(t.SAMPLE_ALPHA_TO_COVERAGE):de(t.SAMPLE_ALPHA_TO_COVERAGE)}function ne(N){P!==N&&(N?t.frontFace(t.CW):t.frontFace(t.CCW),P=N)}function he(N){N!==h1?(Q(t.CULL_FACE),N!==L&&(N===j0?t.cullFace(t.BACK):N===d1?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):de(t.CULL_FACE),L=N}function Oe(N){N!==X&&(z&&t.lineWidth(N),X=N)}function Me(N,fe,oe){N?(Q(t.POLYGON_OFFSET_FILL),(D!==fe||B!==oe)&&(D=fe,B=oe,o.getReversed()&&(fe=-fe,oe=-oe),t.polygonOffset(fe,oe))):de(t.POLYGON_OFFSET_FILL)}function $e(N){N?Q(t.SCISSOR_TEST):de(t.SCISSOR_TEST)}function Je(N){N===void 0&&(N=t.TEXTURE0+W-1),V!==N&&(t.activeTexture(N),V=N)}function lt(N,fe,oe){oe===void 0&&(V===null?oe=t.TEXTURE0+W-1:oe=V);let U=$[oe];U===void 0&&(U={type:void 0,texture:void 0},$[oe]=U),(U.type!==N||U.texture!==fe)&&(V!==oe&&(t.activeTexture(oe),V=oe),t.bindTexture(N,fe||ae[N]),U.type=N,U.texture=fe)}function k(){const N=$[V];N!==void 0&&N.type!==void 0&&(t.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function ut(){try{t.compressedTexImage2D(...arguments)}catch(N){wt("WebGLState:",N)}}function rt(){try{t.compressedTexImage3D(...arguments)}catch(N){wt("WebGLState:",N)}}function pt(){try{t.texSubImage2D(...arguments)}catch(N){wt("WebGLState:",N)}}function Ae(){try{t.texSubImage3D(...arguments)}catch(N){wt("WebGLState:",N)}}function gt(){try{t.compressedTexSubImage2D(...arguments)}catch(N){wt("WebGLState:",N)}}function He(){try{t.compressedTexSubImage3D(...arguments)}catch(N){wt("WebGLState:",N)}}function Ze(){try{t.texStorage2D(...arguments)}catch(N){wt("WebGLState:",N)}}function b(){try{t.texStorage3D(...arguments)}catch(N){wt("WebGLState:",N)}}function w(){try{t.texImage2D(...arguments)}catch(N){wt("WebGLState:",N)}}function q(){try{t.texImage3D(...arguments)}catch(N){wt("WebGLState:",N)}}function ve(N){return p[N]!==void 0?p[N]:t.getParameter(N)}function ie(N,fe){p[N]!==fe&&(t.pixelStorei(N,fe),p[N]=fe)}function _e(N){F.equals(N)===!1&&(t.scissor(N.x,N.y,N.z,N.w),F.copy(N))}function Ee(N){le.equals(N)===!1&&(t.viewport(N.x,N.y,N.z,N.w),le.copy(N))}function se(N,fe){let oe=u.get(fe);oe===void 0&&(oe=new WeakMap,u.set(fe,oe));let U=oe.get(N);U===void 0&&(U=t.getUniformBlockIndex(fe,N.name),t.uniformBlockBinding(fe,U,U),oe.set(N,U))}function re(N,fe,oe){const Y=u.get(fe).get(N);l[Y]!==oe&&(t.bindBufferBase(t.UNIFORM_BUFFER,Y,oe),l[Y]=oe)}function we(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),c={},p={},V=null,$={},f={},l={},m=new WeakMap,_=[],M=null,d=!1,h=null,g=null,x=null,y=null,E=null,T=null,v=null,S=new it(0,0,0),C=0,R=!1,P=null,L=null,X=null,D=null,B=null,F.set(0,0,t.canvas.width,t.canvas.height),le.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Q,disable:de,bindFramebuffer:ge,drawBuffers:ee,useProgram:Te,setBlending:Ie,setMaterial:je,setFlipSided:ne,setCullFace:he,setLineWidth:Oe,setPolygonOffset:Me,setScissorTest:$e,activeTexture:Je,bindTexture:lt,unbindTexture:k,compressedTexImage2D:ut,compressedTexImage3D:rt,texImage2D:w,texImage3D:q,pixelStorei:ie,getParameter:ve,updateUBOMapping:se,uniformBlockBinding:re,texStorage2D:Ze,texStorage3D:b,texSubImage2D:pt,texSubImage3D:Ae,compressedTexSubImage2D:gt,compressedTexSubImage3D:He,scissor:_e,viewport:Ee,reset:we}}function Vb(t,e,n,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new De,c=new WeakMap,p=new Set;let f;const m=new WeakMap,_=new Set,M=new FinalizationRegistry(b=>_.delete(b));let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function h(b,w){return d?new OffscreenCanvas(b,w):dc("canvas")}function g(b,w,q){let ve=1;const ie=Ze(b);if((ie.width>q||ie.height>q)&&(ve=q/Math.max(ie.width,ie.height)),ve<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){const _e=Math.floor(ve*ie.width),Ee=Math.floor(ve*ie.height);f===void 0&&(f=h(_e,Ee));const se=w?h(_e,Ee):f;return se.width=_e,se.height=Ee,se.getContext("2d").drawImage(b,0,0,_e,Ee),tt("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+_e+"x"+Ee+")."),se}else return"data"in b&&tt("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),b;return b}function x(b){return b.generateMipmaps}function y(b){t.generateMipmap(b)}function E(b){return b.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?t.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function T(b,w,q,ve,ie,_e=!1){if(b!==null){if(t[b]!==void 0)return t[b];tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let Ee;ve&&(Ee=e.get("EXT_texture_norm16"),Ee||tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=w;if(w===t.RED&&(q===t.FLOAT&&(se=t.R32F),q===t.HALF_FLOAT&&(se=t.R16F),q===t.UNSIGNED_BYTE&&(se=t.R8),q===t.UNSIGNED_SHORT&&Ee&&(se=Ee.R16_EXT),q===t.SHORT&&Ee&&(se=Ee.R16_SNORM_EXT)),w===t.RED_INTEGER&&(q===t.UNSIGNED_BYTE&&(se=t.R8UI),q===t.UNSIGNED_SHORT&&(se=t.R16UI),q===t.UNSIGNED_INT&&(se=t.R32UI),q===t.BYTE&&(se=t.R8I),q===t.SHORT&&(se=t.R16I),q===t.INT&&(se=t.R32I)),w===t.RG&&(q===t.FLOAT&&(se=t.RG32F),q===t.HALF_FLOAT&&(se=t.RG16F),q===t.UNSIGNED_BYTE&&(se=t.RG8),q===t.UNSIGNED_SHORT&&Ee&&(se=Ee.RG16_EXT),q===t.SHORT&&Ee&&(se=Ee.RG16_SNORM_EXT)),w===t.RG_INTEGER&&(q===t.UNSIGNED_BYTE&&(se=t.RG8UI),q===t.UNSIGNED_SHORT&&(se=t.RG16UI),q===t.UNSIGNED_INT&&(se=t.RG32UI),q===t.BYTE&&(se=t.RG8I),q===t.SHORT&&(se=t.RG16I),q===t.INT&&(se=t.RG32I)),w===t.RGB_INTEGER&&(q===t.UNSIGNED_BYTE&&(se=t.RGB8UI),q===t.UNSIGNED_SHORT&&(se=t.RGB16UI),q===t.UNSIGNED_INT&&(se=t.RGB32UI),q===t.BYTE&&(se=t.RGB8I),q===t.SHORT&&(se=t.RGB16I),q===t.INT&&(se=t.RGB32I)),w===t.RGBA_INTEGER&&(q===t.UNSIGNED_BYTE&&(se=t.RGBA8UI),q===t.UNSIGNED_SHORT&&(se=t.RGBA16UI),q===t.UNSIGNED_INT&&(se=t.RGBA32UI),q===t.BYTE&&(se=t.RGBA8I),q===t.SHORT&&(se=t.RGBA16I),q===t.INT&&(se=t.RGBA32I)),w===t.RGB&&(q===t.UNSIGNED_SHORT&&Ee&&(se=Ee.RGB16_EXT),q===t.SHORT&&Ee&&(se=Ee.RGB16_SNORM_EXT),q===t.UNSIGNED_INT_5_9_9_9_REV&&(se=t.RGB9_E5),q===t.UNSIGNED_INT_10F_11F_11F_REV&&(se=t.R11F_G11F_B10F)),w===t.RGBA){const re=_e?hc:yt.getTransfer(ie);q===t.FLOAT&&(se=t.RGBA32F),q===t.HALF_FLOAT&&(se=t.RGBA16F),q===t.UNSIGNED_BYTE&&(se=re===Et?t.SRGB8_ALPHA8:t.RGBA8),q===t.UNSIGNED_SHORT&&Ee&&(se=Ee.RGBA16_EXT),q===t.SHORT&&Ee&&(se=Ee.RGBA16_SNORM_EXT),q===t.UNSIGNED_SHORT_4_4_4_4&&(se=t.RGBA4),q===t.UNSIGNED_SHORT_5_5_5_1&&(se=t.RGB5_A1)}return(se===t.R16F||se===t.R32F||se===t.RG16F||se===t.RG32F||se===t.RGBA16F||se===t.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function v(b,w){let q;return b?w===null||w===rr||w===Co?q=t.DEPTH24_STENCIL8:w===er?q=t.DEPTH32F_STENCIL8:w===el&&(q=t.DEPTH24_STENCIL8,tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===rr||w===Co?q=t.DEPTH_COMPONENT24:w===er?q=t.DEPTH_COMPONENT32F:w===el&&(q=t.DEPTH_COMPONENT16),q}function S(b,w){return x(b)===!0||b.isFramebufferTexture&&b.minFilter!==_n&&b.minFilter!==ti?Math.log2(Math.max(w.width,w.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?w.mipmaps.length:1}function C(b){const w=new WeakRef(b);i.get(b).__ref=w,_.add(w),M.register(b,w,w)}function R(b){const w=i.get(b).__ref;w!==void 0&&(_.delete(w),M.unregister(w))}function P(b){X(b.target)}function L(b){D(b.target)}function X(b){b.removeEventListener("dispose",P),R(b),W(b),b.isVideoTexture&&c.delete(b),b.isHTMLTexture&&p.delete(b)}function D(b){b.removeEventListener("dispose",L),R(b),G(b)}function B(){for(const b of _){const w=b.deref();w!==void 0&&(w.isRenderTarget===!0?D(w):X(w))}_.clear(),p.clear()}function W(b){const w=i.get(b);if(w.__webglInit===void 0)return;const q=b.source,ve=m.get(q);if(ve){const ie=ve[w.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&z(b),Object.keys(ve).length===0&&m.delete(q)}i.remove(b)}function z(b){const w=i.get(b);t.deleteTexture(w.__webglTexture);const q=b.source,ve=m.get(q);delete ve[w.__cacheKey],o.memory.textures--}function G(b){const w=i.get(b);w.__depthDisposeCallback&&w.__depthDisposeCallback();const q=b.depthTexture;if(q&&q.renderTarget===b&&X(q),b.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(w.__webglFramebuffer[ie]))for(let _e=0;_e<w.__webglFramebuffer[ie].length;_e++)t.deleteFramebuffer(w.__webglFramebuffer[ie][_e]);else t.deleteFramebuffer(w.__webglFramebuffer[ie]);w.__webglDepthbuffer&&t.deleteRenderbuffer(w.__webglDepthbuffer[ie])}else{if(Array.isArray(w.__webglFramebuffer))for(let ie=0;ie<w.__webglFramebuffer.length;ie++)t.deleteFramebuffer(w.__webglFramebuffer[ie]);else t.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&t.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&t.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ie=0;ie<w.__webglColorRenderbuffer.length;ie++)w.__webglColorRenderbuffer[ie]&&t.deleteRenderbuffer(w.__webglColorRenderbuffer[ie]);w.__webglDepthRenderbuffer&&t.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const ve=b.textures;for(let ie=0,_e=ve.length;ie<_e;ie++){const Ee=i.get(ve[ie]);Ee.__webglTexture&&(t.deleteTexture(Ee.__webglTexture),o.memory.textures--),i.remove(ve[ie])}i.remove(b)}let O=0;function V(){O=0}function $(){return O}function ue(b){O=b}function Le(){const b=O;return b>=r.maxTextures&&tt("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+r.maxTextures),O+=1,b}function F(b){const w=[];return w.push(b.wrapS),w.push(b.wrapT),w.push(b.wrapR||0),w.push(b.magFilter),w.push(b.minFilter),w.push(b.anisotropy),w.push(b.internalFormat),w.push(b.format),w.push(b.type),w.push(b.generateMipmaps),w.push(b.mipmapsAutoUpdate),w.push(b.premultiplyAlpha),w.push(b.flipY),w.push(b.unpackAlignment),w.push(b.colorSpace),w.join()}function le(b,w){const q=i.get(b);if(b.isVideoTexture&&gt(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&q.__version!==b.version){const ve=b.image;if(ve===null)tt("WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)tt("WebGLRenderer: Texture marked for update but image is incomplete");else{je(q,b,w);return}}else b.isExternalTexture&&(q.__webglTexture=b.sourceTexture?b.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,q.__webglTexture,t.TEXTURE0+w)}function ce(b,w){const q=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&q.__version!==b.version){je(q,b,w);return}else b.isExternalTexture&&(q.__webglTexture=b.sourceTexture?b.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,q.__webglTexture,t.TEXTURE0+w)}function ae(b,w){const q=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&q.__version!==b.version){je(q,b,w);return}n.bindTexture(t.TEXTURE_3D,q.__webglTexture,t.TEXTURE0+w)}function Q(b,w){const q=i.get(b);if(b.version>0&&q.__version!==b.version){ne(q,b,w);return}n.bindTexture(t.TEXTURE_CUBE_MAP,q.__webglTexture,t.TEXTURE0+w)}const de={[ja]:t.REPEAT,[gr]:t.CLAMP_TO_EDGE,[xd]:t.MIRRORED_REPEAT},ge={[_n]:t.NEAREST,[I1]:t.NEAREST_MIPMAP_NEAREST,[Il]:t.NEAREST_MIPMAP_LINEAR,[ti]:t.LINEAR,[Pf]:t.LINEAR_MIPMAP_NEAREST,[Gr]:t.LINEAR_MIPMAP_LINEAR},ee={[z1]:t.NEVER,[Kx]:t.ALWAYS,[k1]:t.LESS,[qx]:t.LEQUAL,[B1]:t.EQUAL,[$x]:t.GEQUAL,[H1]:t.GREATER,[G1]:t.NOTEQUAL};function Te(b,w){if(w.type===er&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===ti||w.magFilter===Pf||w.magFilter===Il||w.magFilter===Gr||w.minFilter===ti||w.minFilter===Pf||w.minFilter===Il||w.minFilter===Gr)&&tt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(b,t.TEXTURE_WRAP_S,de[w.wrapS]),t.texParameteri(b,t.TEXTURE_WRAP_T,de[w.wrapT]),(b===t.TEXTURE_3D||b===t.TEXTURE_2D_ARRAY)&&t.texParameteri(b,t.TEXTURE_WRAP_R,de[w.wrapR]),t.texParameteri(b,t.TEXTURE_MAG_FILTER,ge[w.magFilter]),t.texParameteri(b,t.TEXTURE_MIN_FILTER,ge[w.minFilter]),w.compareFunction&&(t.texParameteri(b,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(b,t.TEXTURE_COMPARE_FUNC,ee[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===_n||w.minFilter!==Il&&w.minFilter!==Gr||w.type===er&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");t.texParameterf(b,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function Ne(b,w){let q=!1;b.__webglInit===void 0&&(b.__webglInit=!0,w.addEventListener("dispose",P),C(w));const ve=w.source;let ie=m.get(ve);ie===void 0&&(ie={},m.set(ve,ie));const _e=F(w);if(_e!==b.__cacheKey){ie[_e]===void 0&&(ie[_e]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ie[_e].usedTimes++;const Ee=ie[b.__cacheKey];Ee!==void 0&&(ie[b.__cacheKey].usedTimes--,Ee.usedTimes===0&&z(w)),b.__cacheKey=_e,b.__webglTexture=ie[_e].texture}return q}function Se(b,w,q){return Math.floor(Math.floor(b/q)/w)}function Ie(b,w,q,ve){const _e=b.updateRanges;if(_e.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,w.width,w.height,q,ve,w.data);else{_e.sort((N,fe)=>N.start-fe.start);let Ee=0;for(let N=1;N<_e.length;N++){const fe=_e[Ee],oe=_e[N],U=fe.start+fe.count,Y=Se(oe.start,w.width,4),j=Se(fe.start,w.width,4);oe.start<=U+1&&Y===j&&Se(oe.start+oe.count-1,w.width,4)===Y?fe.count=Math.max(fe.count,oe.start+oe.count-fe.start):(++Ee,_e[Ee]=oe)}_e.length=Ee+1;const se=n.getParameter(t.UNPACK_ROW_LENGTH),re=n.getParameter(t.UNPACK_SKIP_PIXELS),we=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,w.width);for(let N=0,fe=_e.length;N<fe;N++){const oe=_e[N],U=Math.floor(oe.start/4),Y=Math.ceil(oe.count/4),j=U%w.width,pe=Math.floor(U/w.width),Re=Y,me=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,j),n.pixelStorei(t.UNPACK_SKIP_ROWS,pe),n.texSubImage2D(t.TEXTURE_2D,0,j,pe,Re,me,q,ve,w.data)}b.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,se),n.pixelStorei(t.UNPACK_SKIP_PIXELS,re),n.pixelStorei(t.UNPACK_SKIP_ROWS,we)}}function je(b,w,q){let ve=t.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ve=t.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ve=t.TEXTURE_3D);const ie=Ne(b,w),_e=w.source;n.bindTexture(ve,b.__webglTexture,t.TEXTURE0+q);const Ee=i.get(_e);if(_e.version!==Ee.__version||ie===!0){if(n.activeTexture(t.TEXTURE0+q),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const me=yt.getPrimaries(yt.workingColorSpace),Fe=w.colorSpace===kr?null:yt.getPrimaries(w.colorSpace),Ke=w.colorSpace===kr||me===Fe?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke)}n.pixelStorei(t.UNPACK_ALIGNMENT,w.unpackAlignment);let re=g(w.image,!1,r.maxTextureSize);re=He(w,re);const we=s.convert(w.format,w.colorSpace),N=s.convert(w.type);let fe=T(w.internalFormat,we,N,w.normalized,w.colorSpace,w.isVideoTexture);Te(ve,w);let oe;const U=w.mipmaps,Y=w.isVideoTexture!==!0,j=Ee.__version===void 0||ie===!0,pe=_e.dataReady,Re=S(w,re);if(w.isDepthTexture)fe=v(w.format===Vr,w.type),j&&(Y?n.texStorage2D(t.TEXTURE_2D,1,fe,re.width,re.height):n.texImage2D(t.TEXTURE_2D,0,fe,re.width,re.height,0,we,N,null));else if(w.isDataTexture)if(U.length>0){Y&&j&&n.texStorage2D(t.TEXTURE_2D,Re,fe,U[0].width,U[0].height);for(let me=0,Fe=U.length;me<Fe;me++)oe=U[me],Y?pe&&n.texSubImage2D(t.TEXTURE_2D,me,0,0,oe.width,oe.height,we,N,oe.data):n.texImage2D(t.TEXTURE_2D,me,fe,oe.width,oe.height,0,we,N,oe.data);w.generateMipmaps=!1}else Y?(j&&n.texStorage2D(t.TEXTURE_2D,Re,fe,re.width,re.height),pe&&Ie(w,re,we,N)):n.texImage2D(t.TEXTURE_2D,0,fe,re.width,re.height,0,we,N,re.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Y&&j&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Re,fe,U[0].width,U[0].height,re.depth);for(let me=0,Fe=U.length;me<Fe;me++)if(oe=U[me],w.format!==tr)if(we!==null)if(Y){if(pe)if(w.layerUpdates.size>0){const Ke=Og(oe.width,oe.height,w.format,w.type);for(const Ce of w.layerUpdates){const nt=oe.data.subarray(Ce*Ke/oe.data.BYTES_PER_ELEMENT,(Ce+1)*Ke/oe.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,me,0,0,Ce,oe.width,oe.height,1,we,nt)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,me,0,0,0,oe.width,oe.height,re.depth,we,oe.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,me,fe,oe.width,oe.height,re.depth,0,oe.data,0,0);else tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?pe&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,me,0,0,0,oe.width,oe.height,re.depth,we,N,oe.data):n.texImage3D(t.TEXTURE_2D_ARRAY,me,fe,oe.width,oe.height,re.depth,0,we,N,oe.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Y&&j&&n.texStorage2D(t.TEXTURE_2D,Re,fe,U[0].width,U[0].height);for(let me=0,Fe=U.length;me<Fe;me++)oe=U[me],w.format!==tr?we!==null?Y?pe&&n.compressedTexSubImage2D(t.TEXTURE_2D,me,0,0,oe.width,oe.height,we,oe.data):n.compressedTexImage2D(t.TEXTURE_2D,me,fe,oe.width,oe.height,0,oe.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?pe&&n.texSubImage2D(t.TEXTURE_2D,me,0,0,oe.width,oe.height,we,N,oe.data):n.texImage2D(t.TEXTURE_2D,me,fe,oe.width,oe.height,0,we,N,oe.data)}else if(w.isDataArrayTexture)if(Y){if(j&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Re,fe,re.width,re.height,re.depth),pe)if(w.layerUpdates.size>0){const me=Og(re.width,re.height,w.format,w.type);for(const Fe of w.layerUpdates){const Ke=re.data.subarray(Fe*me/re.data.BYTES_PER_ELEMENT,(Fe+1)*me/re.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Fe,re.width,re.height,1,we,N,Ke)}w.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,we,N,re.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,fe,re.width,re.height,re.depth,0,we,N,re.data);else if(w.isData3DTexture)Y?(j&&n.texStorage3D(t.TEXTURE_3D,Re,fe,re.width,re.height,re.depth),pe&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,we,N,re.data)):n.texImage3D(t.TEXTURE_3D,0,fe,re.width,re.height,re.depth,0,we,N,re.data);else if(w.isFramebufferTexture){if(j)if(Y)n.texStorage2D(t.TEXTURE_2D,Re,fe,re.width,re.height);else{let me=re.width,Fe=re.height;for(let Ke=0;Ke<Re;Ke++)n.texImage2D(t.TEXTURE_2D,Ke,fe,me,Fe,0,we,N,null),me>>=1,Fe>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in t){const me=t.canvas;if(me.hasAttribute("layoutsubtree")||me.setAttribute("layoutsubtree","true"),re.parentNode!==me){me.appendChild(re),p.add(w),me.onpaint=Fe=>{const Ke=Fe.changedElements;for(const Ce of p)Ke.includes(Ce.image)&&(Ce.needsUpdate=!0)},me.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,re);else{const Ke=t.RGBA,Ce=t.RGBA,nt=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Ke,Ce,nt,re)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(U.length>0){if(Y&&j){const me=Ze(U[0]);n.texStorage2D(t.TEXTURE_2D,Re,fe,me.width,me.height)}for(let me=0,Fe=U.length;me<Fe;me++)oe=U[me],Y?pe&&n.texSubImage2D(t.TEXTURE_2D,me,0,0,we,N,oe):n.texImage2D(t.TEXTURE_2D,me,fe,we,N,oe);w.generateMipmaps=!1}else if(Y){if(j){const me=Ze(re);n.texStorage2D(t.TEXTURE_2D,Re,fe,me.width,me.height)}pe&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,we,N,re)}else n.texImage2D(t.TEXTURE_2D,0,fe,we,N,re);x(w)&&w.mipmapsAutoUpdate===!0&&y(ve),Ee.__version=_e.version,w.onUpdate&&w.onUpdate(w)}b.__version=w.version}function ne(b,w,q){if(w.image.length!==6)return;const ve=Ne(b,w),ie=w.source;n.bindTexture(t.TEXTURE_CUBE_MAP,b.__webglTexture,t.TEXTURE0+q);const _e=i.get(ie);if(ie.version!==_e.__version||ve===!0){n.activeTexture(t.TEXTURE0+q);const Ee=yt.getPrimaries(yt.workingColorSpace),se=w.colorSpace===kr?null:yt.getPrimaries(w.colorSpace),re=w.colorSpace===kr||Ee===se?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);const we=w.isCompressedTexture||w.image[0].isCompressedTexture,N=w.image[0]&&w.image[0].isDataTexture,fe=[];for(let Ce=0;Ce<6;Ce++)!we&&!N?fe[Ce]=g(w.image[Ce],!0,r.maxCubemapSize):fe[Ce]=N?w.image[Ce].image:w.image[Ce],fe[Ce]=He(w,fe[Ce]);const oe=fe[0],U=s.convert(w.format,w.colorSpace),Y=s.convert(w.type);let j=T(w.internalFormat,U,Y,w.normalized,w.colorSpace);const pe=w.isVideoTexture!==!0,Re=_e.__version===void 0||ve===!0,me=ie.dataReady;let Fe=S(w,oe);Te(t.TEXTURE_CUBE_MAP,w);let Ke;if(w.isDepthTexture){if(j=v(w.format===Vr,w.type),Re)if(pe)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,j,oe.width,oe.height);else for(let Ce=0;Ce<6;Ce++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,j,oe.width,oe.height,0,U,Y,null)}else if(we){pe&&Re&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Fe,j,oe.width,oe.height);for(let Ce=0;Ce<6;Ce++){Ke=fe[Ce].mipmaps;for(let nt=0;nt<Ke.length;nt++){const ct=Ke[nt];w.format!==tr?U!==null?pe?me&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,nt,0,0,ct.width,ct.height,U,ct.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,nt,j,ct.width,ct.height,0,ct.data):tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):pe?me&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,nt,0,0,ct.width,ct.height,U,Y,ct.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,nt,j,ct.width,ct.height,0,U,Y,ct.data)}}}else{if(Ke=w.mipmaps,pe&&Re){Ke.length>0&&Fe++;const Ce=Ze(fe[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Fe,j,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(N){pe?me&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,fe[Ce].width,fe[Ce].height,U,Y,fe[Ce].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,j,fe[Ce].width,fe[Ce].height,0,U,Y,fe[Ce].data);for(let nt=0;nt<Ke.length;nt++){const Ot=Ke[nt].image[Ce].image;pe?me&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,nt+1,0,0,Ot.width,Ot.height,U,Y,Ot.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,nt+1,j,Ot.width,Ot.height,0,U,Y,Ot.data)}}else{pe?me&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,U,Y,fe[Ce]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,j,U,Y,fe[Ce]);for(let nt=0;nt<Ke.length;nt++){const ct=Ke[nt];pe?me&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,nt+1,0,0,U,Y,ct.image[Ce]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,nt+1,j,U,Y,ct.image[Ce])}}}x(w)&&w.mipmapsAutoUpdate===!0&&y(t.TEXTURE_CUBE_MAP),_e.__version=ie.version,w.onUpdate&&w.onUpdate(w)}b.__version=w.version}function he(b,w,q,ve,ie,_e){const Ee=s.convert(q.format,q.colorSpace),se=s.convert(q.type),re=T(q.internalFormat,Ee,se,q.normalized,q.colorSpace),we=i.get(w),N=i.get(q);if(N.__renderTarget=w,!we.__hasExternalTextures){const fe=Math.max(1,w.width>>_e),oe=Math.max(1,w.height>>_e);ie===t.TEXTURE_3D||ie===t.TEXTURE_2D_ARRAY?n.texImage3D(ie,_e,re,fe,oe,w.depth,0,Ee,se,null):n.texImage2D(ie,_e,re,fe,oe,0,Ee,se,null)}n.bindFramebuffer(t.FRAMEBUFFER,b),Ae(w)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ve,ie,N.__webglTexture,0,pt(w)):(ie===t.TEXTURE_2D||ie>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ve,ie,N.__webglTexture,_e),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Oe(b,w,q){if(t.bindRenderbuffer(t.RENDERBUFFER,b),w.depthBuffer){const ve=w.depthTexture,ie=ve&&ve.isDepthTexture?ve.type:null,_e=v(w.stencilBuffer,ie),Ee=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;Ae(w)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,pt(w),_e,w.width,w.height):q?t.renderbufferStorageMultisample(t.RENDERBUFFER,pt(w),_e,w.width,w.height):t.renderbufferStorage(t.RENDERBUFFER,_e,w.width,w.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Ee,t.RENDERBUFFER,b)}else{const ve=w.textures;for(let ie=0;ie<ve.length;ie++){const _e=ve[ie],Ee=s.convert(_e.format,_e.colorSpace),se=s.convert(_e.type),re=T(_e.internalFormat,Ee,se,_e.normalized,_e.colorSpace);Ae(w)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,pt(w),re,w.width,w.height):q?t.renderbufferStorageMultisample(t.RENDERBUFFER,pt(w),re,w.width,w.height):t.renderbufferStorage(t.RENDERBUFFER,re,w.width,w.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Me(b,w,q){const ve=w.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,b),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ie=i.get(w.depthTexture);ie.__renderTarget=w;const _e=ve?w.depthTexture.image[0]:w.depthTexture.image;(!ie.__webglTexture||_e.width!==w.width||_e.height!==w.height)&&(_e.width=w.width,_e.height=w.height,w.depthTexture.needsUpdate=!0),ve?Q(w.depthTexture,0):le(w.depthTexture,0);const Ee=ie.__webglTexture,se=pt(w),re=ve?t.TEXTURE_CUBE_MAP_POSITIVE_X+q:t.TEXTURE_2D,we=w.depthTexture.format===Vr?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(w.depthTexture.format===ts)Ae(w)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,we,re,Ee,0,se):t.framebufferTexture2D(t.FRAMEBUFFER,we,re,Ee,0);else if(w.depthTexture.format===Vr)Ae(w)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,we,re,Ee,0,se):t.framebufferTexture2D(t.FRAMEBUFFER,we,re,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function $e(b){const w=i.get(b),q=b.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==b.depthTexture){const ve=b.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ve){const ie=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ve.removeEventListener("dispose",ie)};ve.addEventListener("dispose",ie),w.__depthDisposeCallback=ie}w.__boundDepthTexture=ve}if(b.depthTexture&&!w.__autoAllocateDepthBuffer)if(q)for(let ve=0;ve<6;ve++)Me(w.__webglFramebuffer[ve],b,ve);else b.texture.mipmaps.length>0?Me(w.__webglFramebuffer[0],b,0):Me(w.__webglFramebuffer,b,0);else if(q){w.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer[ve]),w.__webglDepthbuffer[ve]===void 0)w.__webglDepthbuffer[ve]=t.createRenderbuffer(),Oe(w.__webglDepthbuffer[ve],b,!1);else{const ie=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,_e=w.__webglDepthbuffer[ve];t.bindRenderbuffer(t.RENDERBUFFER,_e),t.framebufferRenderbuffer(t.FRAMEBUFFER,ie,t.RENDERBUFFER,_e)}}else if(b.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=t.createRenderbuffer(),Oe(w.__webglDepthbuffer,b,!1);else{const ie=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,_e=w.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,_e),t.framebufferRenderbuffer(t.FRAMEBUFFER,ie,t.RENDERBUFFER,_e)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Je(b,w,q){const ve=i.get(b);w!==void 0&&he(ve.__webglFramebuffer,b,b.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),q!==void 0&&$e(b)}function lt(b){const w=b.texture,q=i.get(b),ve=i.get(w);b.addEventListener("dispose",L),C(b);const ie=b.textures,_e=b.isWebGLCubeRenderTarget===!0,Ee=ie.length>1;if(Ee||(ve.__webglTexture===void 0&&(ve.__webglTexture=t.createTexture()),ve.__version=w.version,o.memory.textures++),_e){q.__webglFramebuffer=[];for(let se=0;se<6;se++)if(w.mipmaps.length>0){q.__webglFramebuffer[se]=[];for(let re=0;re<w.mipmaps.length;re++)q.__webglFramebuffer[se][re]=t.createFramebuffer()}else q.__webglFramebuffer[se]=t.createFramebuffer()}else{if(w.mipmaps.length>0){q.__webglFramebuffer=[];for(let se=0;se<w.mipmaps.length;se++)q.__webglFramebuffer[se]=t.createFramebuffer()}else q.__webglFramebuffer=t.createFramebuffer();if(Ee)for(let se=0,re=ie.length;se<re;se++){const we=i.get(ie[se]);we.__webglTexture===void 0&&(we.__webglTexture=t.createTexture(),o.memory.textures++)}if(b.samples>0&&Ae(b)===!1){q.__webglMultisampledFramebuffer=t.createFramebuffer(),q.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let se=0;se<ie.length;se++){const re=ie[se];q.__webglColorRenderbuffer[se]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,q.__webglColorRenderbuffer[se]);const we=s.convert(re.format,re.colorSpace),N=s.convert(re.type),fe=T(re.internalFormat,we,N,re.normalized,re.colorSpace,b.isXRRenderTarget===!0),oe=pt(b);t.renderbufferStorageMultisample(t.RENDERBUFFER,oe,fe,b.width,b.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+se,t.RENDERBUFFER,q.__webglColorRenderbuffer[se])}t.bindRenderbuffer(t.RENDERBUFFER,null),b.depthBuffer&&(q.__webglDepthRenderbuffer=t.createRenderbuffer(),Oe(q.__webglDepthRenderbuffer,b,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(_e){n.bindTexture(t.TEXTURE_CUBE_MAP,ve.__webglTexture),Te(t.TEXTURE_CUBE_MAP,w);for(let se=0;se<6;se++)if(w.mipmaps.length>0)for(let re=0;re<w.mipmaps.length;re++)he(q.__webglFramebuffer[se][re],b,w,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+se,re);else he(q.__webglFramebuffer[se],b,w,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);x(w)?y(t.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),n.unbindTexture()}else if(Ee){for(let se=0,re=ie.length;se<re;se++){const we=ie[se],N=i.get(we);let fe=t.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(fe=b.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(fe,N.__webglTexture),Te(fe,we),he(q.__webglFramebuffer,b,we,t.COLOR_ATTACHMENT0+se,fe,0),x(we)&&y(fe)}n.unbindTexture()}else{let se=t.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(se=b.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(se,ve.__webglTexture),Te(se,w),w.mipmaps.length>0)for(let re=0;re<w.mipmaps.length;re++)he(q.__webglFramebuffer[re],b,w,t.COLOR_ATTACHMENT0,se,re);else he(q.__webglFramebuffer,b,w,t.COLOR_ATTACHMENT0,se,0);x(w)?y(se):w.mipmaps.length>0&&t.texParameteri(se,t.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),n.unbindTexture()}b.depthBuffer&&$e(b)}function k(b){const w=b.textures;for(let q=0,ve=w.length;q<ve;q++){const ie=w[q];if(x(ie)&&ie.mipmapsAutoUpdate===!0){const _e=E(b),Ee=i.get(ie).__webglTexture;n.bindTexture(_e,Ee),y(_e),n.unbindTexture()}}}const ut=[];function rt(b){if(b.samples>0){if(Ae(b)===!1){const w=b.textures,q=b.width,ve=b.height;let ie=t.COLOR_BUFFER_BIT;const _e=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Ee=i.get(b),se=w.length>1;if(se)for(let we=0;we<w.length;we++)n.bindFramebuffer(t.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+we,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Ee.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+we,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let we=0;we<w.length;we++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(ie|=t.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(ie|=t.STENCIL_BUFFER_BIT)),se){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Ee.__webglColorRenderbuffer[we]);const N=i.get(w[we]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,N,0)}t.blitFramebuffer(0,0,q,ve,0,0,q,ve,ie,t.NEAREST),l===!0&&(ut.length=0,ut.push(t.COLOR_ATTACHMENT0+we),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&ut.push(_e),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,ut))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),se)for(let we=0;we<w.length;we++){n.bindFramebuffer(t.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+we,t.RENDERBUFFER,Ee.__webglColorRenderbuffer[we]);const N=i.get(w[we]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Ee.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+we,t.TEXTURE_2D,N,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){const w=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[w])}}}function pt(b){return Math.min(r.maxSamples,b.samples)}function Ae(b){const w=i.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function gt(b){const w=o.render.frame;c.get(b)!==w&&(c.set(b,w),b.update())}function He(b,w){const q=b.colorSpace,ve=b.format,ie=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||q!==fc&&q!==kr&&(yt.getTransfer(q)===Et?(ve!==tr||ie!==di)&&tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):wt("WebGLTextures: Unsupported texture color space:",q)),w}function Ze(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(u.width=b.naturalWidth||b.width,u.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(u.width=b.displayWidth,u.height=b.displayHeight):(u.width=b.width,u.height=b.height),u}this.allocateTextureUnit=Le,this.resetTextureUnits=V,this.getTextureUnits=$,this.setTextureUnits=ue,this.setTexture2D=le,this.setTexture2DArray=ce,this.setTexture3D=ae,this.setTextureCube=Q,this.rebindTextures=Je,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=he,this.useMultisampledRTT=Ae,this.dispose=B}function Wb(t,e){function n(i,r=kr){let s;const o=yt.getTransfer(r);if(i===di)return t.UNSIGNED_BYTE;if(i===am)return t.UNSIGNED_SHORT_4_4_4_4;if(i===lm)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Gx)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Vx)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Bx)return t.BYTE;if(i===Hx)return t.SHORT;if(i===el)return t.UNSIGNED_SHORT;if(i===om)return t.INT;if(i===rr)return t.UNSIGNED_INT;if(i===er)return t.FLOAT;if(i===Xn)return t.HALF_FLOAT;if(i===Wx)return t.ALPHA;if(i===Xx)return t.RGB;if(i===tr)return t.RGBA;if(i===ts)return t.DEPTH_COMPONENT;if(i===Vr)return t.DEPTH_STENCIL;if(i===Yx)return t.RED;if(i===um)return t.RED_INTEGER;if(i===Ls)return t.RG;if(i===cm)return t.RG_INTEGER;if(i===fm)return t.RGBA_INTEGER;if(i===Cu||i===Pu||i===Lu||i===Nu)if(o===Et)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Cu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Pu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Lu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Nu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Cu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Pu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Lu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Nu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===yd||i===Md||i===Sd||i===wd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===yd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Md)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Sd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ed||i===Td||i===Ad||i===bd||i===Rd||i===uc||i===Cd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ed||i===Td)return o===Et?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ad)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===bd)return s.COMPRESSED_R11_EAC;if(i===Rd)return s.COMPRESSED_SIGNED_R11_EAC;if(i===uc)return s.COMPRESSED_RG11_EAC;if(i===Cd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Pd||i===Ld||i===Nd||i===Dd||i===Id||i===Ud||i===Fd||i===Od||i===zd||i===kd||i===Bd||i===Hd||i===Gd||i===Vd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Pd)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ld)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Nd)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Dd)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Id)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ud)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fd)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Od)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===zd)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===kd)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bd)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Hd)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gd)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vd)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wd||i===Xd||i===Yd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Wd)return o===Et?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qd||i===$d||i===cc||i===Kd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===qd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===$d)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===cc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Kd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Co?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const Xb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yb=`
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

}`;class qb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new uy(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new xn({vertexShader:Xb,fragmentShader:Yb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ve(new ko(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $b extends Is{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,c=null,p=null,f=null,m=null,_=null;const M=typeof XRWebGLBinding<"u",d=new qb,h={},g=n.getContextAttributes();let x=null,y=null;const E=[],T=[],v=new De;let S=null,C=null;const R=new hi;R.viewport=new Ut;const P=new hi;P.viewport=new Ut;const L=[R,P],X=new rE;let D=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let le=E[F];return le===void 0&&(le=new Of,E[F]=le),le.getTargetRaySpace()},this.getControllerGrip=function(F){let le=E[F];return le===void 0&&(le=new Of,E[F]=le),le.getGripSpace()},this.getHand=function(F){let le=E[F];return le===void 0&&(le=new Of,E[F]=le),le.getHandSpace()};function W(F){const le=T.indexOf(F.inputSource);if(le===-1)return;const ce=E[le];ce!==void 0&&(ce.update(F.inputSource,F.frame,u||o),ce.dispatchEvent({type:F.type,data:F.inputSource}))}function z(){r.removeEventListener("select",W),r.removeEventListener("selectstart",W),r.removeEventListener("selectend",W),r.removeEventListener("squeeze",W),r.removeEventListener("squeezestart",W),r.removeEventListener("squeezeend",W),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",G);for(let F=0;F<E.length;F++){const le=T[F];le!==null&&(T[F]=null,E[F].disconnect(le))}D=null,B=null,d.reset();for(const F in h)delete h[F];if(e.setRenderTarget(x),m=null,f=null,p=null,r=null,y=null,Le.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(v.width,v.height,!1),C!==null){const F=C.camera;F.fov=C.fov,F.zoom=C.zoom,F.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){s=F,i.isPresenting===!0&&tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){a=F,i.isPresenting===!0&&tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(F){u=F},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return p===null&&M&&(p=new XRWebGLBinding(r,n)),p},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(F){if(r=F,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",W),r.addEventListener("selectstart",W),r.addEventListener("selectend",W),r.addEventListener("squeeze",W),r.addEventListener("squeezestart",W),r.addEventListener("squeezeend",W),r.addEventListener("end",z),r.addEventListener("inputsourceschange",G),g.xrCompatible!==!0&&await n.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(v),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,ae=null,Q=null;g.depth&&(Q=g.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ce=g.stencil?Vr:ts,ae=g.stencil?Co:rr);const de={colorFormat:n.RGBA8,depthFormat:Q,scaleFactor:s};p=this.getBinding(),f=p.createProjectionLayer(de),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Yn(f.textureWidth,f.textureHeight,{format:tr,type:di,depthTexture:new Po(f.textureWidth,f.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{const ce={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,n,ce),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new Yn(m.framebufferWidth,m.framebufferHeight,{format:tr,type:di,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),Le.setContext(r),Le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function G(F){for(let le=0;le<F.removed.length;le++){const ce=F.removed[le],ae=T.indexOf(ce);ae>=0&&(T[ae]=null,E[ae].disconnect(ce))}for(let le=0;le<F.added.length;le++){const ce=F.added[le];let ae=T.indexOf(ce);if(ae===-1){for(let de=0;de<E.length;de++)if(de>=T.length){T.push(ce),ae=de;break}else if(T[de]===null){T[de]=ce,ae=de;break}if(ae===-1)break}const Q=E[ae];Q&&Q.connect(ce)}}function O(F,le){le===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(le.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(r===null)return;let le=F.near,ce=F.far;d.texture!==null&&(d.depthNear>0&&(le=d.depthNear),d.depthFar>0&&(ce=d.depthFar)),X.near=P.near=R.near=le,X.far=P.far=R.far=ce,(D!==X.near||B!==X.far)&&(r.updateRenderState({depthNear:X.near,depthFar:X.far}),D=X.near,B=X.far),X.layers.mask=F.layers.mask|6,R.layers.mask=X.layers.mask&-5,P.layers.mask=X.layers.mask&-3;const ae=F.parent,Q=X.cameras;O(X,ae);for(let de=0;de<Q.length;de++)O(Q[de],ae);X.projectionMatrix.copy(R.projectionMatrix),X.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&F.isPerspectiveCamera&&(C={camera:F,fov:F.fov,zoom:F.zoom}),V(F,X,ae)};function V(F,le,ce){ce===null?F.matrix.copy(le.matrixWorld):(F.matrix.copy(ce.matrixWorld),F.matrix.invert(),F.matrix.multiply(le.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(le.projectionMatrix),F.projectionMatrixInverse.copy(le.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=nl*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(F){l=F,f!==null&&(f.fixedFoveation=F),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=F)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(X)},this.getCameraTexture=function(F){return h[F]};let $=null;function ue(F,le){if(c=le.getViewerPose(u||o),_=le,c!==null){const ce=c.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let ae=!1;ce.length!==X.cameras.length&&(X.cameras.length=0,ae=!0);for(let ee=0;ee<ce.length;ee++){const Te=ce[ee];let Ne=null;if(m!==null)Ne=m.getViewport(Te);else{const Ie=p.getViewSubImage(f,Te);Ne=Ie.viewport,ee===0&&(e.setRenderTargetTextures(y,Ie.colorTexture,Ie.depthStencilTexture),e.setRenderTarget(y))}let Se=L[ee];Se===void 0&&(Se=new hi,Se.layers.enable(ee),Se.viewport=new Ut,L[ee]=Se),Se.matrix.fromArray(Te.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(Te.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),ee===0&&(X.matrix.copy(Se.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),ae===!0&&X.cameras.push(Se)}const Q=r.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){p=i.getBinding();const ee=p.getDepthInformation(ce[0]);ee&&ee.isValid&&ee.texture&&d.init(ee,r.renderState)}if(Q&&Q.includes("camera-access")&&M){e.state.unbindTexture(),p=i.getBinding();for(let ee=0;ee<ce.length;ee++){const Te=ce[ee].camera;if(Te){let Ne=h[Te];Ne||(Ne=new uy,h[Te]=Ne);const Se=p.getCameraImage(Te);Ne.sourceTexture=Se}}}}for(let ce=0;ce<E.length;ce++){const ae=T[ce],Q=E[ce];ae!==null&&Q!==void 0&&Q.update(ae,le,u||o)}$&&$(F,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),_=null}const Le=new _y;Le.setAnimationLoop(ue),this.setAnimationLoop=function(F){$=F},this.dispose=function(){}}}const Kb=new Ct,Ry=new ot;Ry.set(-1,0,0,0,1,0,0,0,1);function Zb(t,e){function n(d,h){d.matrixAutoUpdate===!0&&d.updateMatrix(),h.value.copy(d.matrix)}function i(d,h){h.color.getRGB(d.fogColor.value,dy(t)),h.isFog?(d.fogNear.value=h.near,d.fogFar.value=h.far):h.isFogExp2&&(d.fogDensity.value=h.density)}function r(d,h,g,x,y){h.isNodeMaterial?h.uniformsNeedUpdate=!1:h.isMeshBasicMaterial?s(d,h):h.isMeshLambertMaterial?(s(d,h),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)):h.isMeshToonMaterial?(s(d,h),p(d,h)):h.isMeshPhongMaterial?(s(d,h),c(d,h),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)):h.isMeshStandardMaterial?(s(d,h),f(d,h),h.isMeshPhysicalMaterial&&m(d,h,y)):h.isMeshMatcapMaterial?(s(d,h),_(d,h)):h.isMeshDepthMaterial?s(d,h):h.isMeshDistanceMaterial?(s(d,h),M(d,h)):h.isMeshNormalMaterial?s(d,h):h.isLineBasicMaterial?(o(d,h),h.isLineDashedMaterial&&a(d,h)):h.isPointsMaterial?l(d,h,g,x):h.isSpriteMaterial?u(d,h):h.isShadowMaterial?(d.color.value.copy(h.color),d.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(d,h){d.opacity.value=h.opacity,h.color&&d.diffuse.value.copy(h.color),h.emissive&&d.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(d.map.value=h.map,n(h.map,d.mapTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,n(h.alphaMap,d.alphaMapTransform)),h.bumpMap&&(d.bumpMap.value=h.bumpMap,n(h.bumpMap,d.bumpMapTransform),d.bumpScale.value=h.bumpScale,h.side===Wn&&(d.bumpScale.value*=-1)),h.normalMap&&(d.normalMap.value=h.normalMap,n(h.normalMap,d.normalMapTransform),d.normalScale.value.copy(h.normalScale),h.side===Wn&&d.normalScale.value.negate()),h.displacementMap&&(d.displacementMap.value=h.displacementMap,n(h.displacementMap,d.displacementMapTransform),d.displacementScale.value=h.displacementScale,d.displacementBias.value=h.displacementBias),h.emissiveMap&&(d.emissiveMap.value=h.emissiveMap,n(h.emissiveMap,d.emissiveMapTransform)),h.specularMap&&(d.specularMap.value=h.specularMap,n(h.specularMap,d.specularMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest);const g=e.get(h),x=g.envMap,y=g.envMapRotation;x&&(d.envMap.value=x,d.envMapRotation.value.setFromMatrix4(Kb.makeRotationFromEuler(y)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Ry),d.reflectivity.value=h.reflectivity,d.ior.value=h.ior,d.refractionRatio.value=h.refractionRatio),h.lightMap&&(d.lightMap.value=h.lightMap,d.lightMapIntensity.value=h.lightMapIntensity,n(h.lightMap,d.lightMapTransform)),h.aoMap&&(d.aoMap.value=h.aoMap,d.aoMapIntensity.value=h.aoMapIntensity,n(h.aoMap,d.aoMapTransform))}function o(d,h){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,h.map&&(d.map.value=h.map,n(h.map,d.mapTransform))}function a(d,h){d.dashSize.value=h.dashSize,d.totalSize.value=h.dashSize+h.gapSize,d.scale.value=h.scale}function l(d,h,g,x){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,d.size.value=h.size*g,d.scale.value=x*.5,h.map&&(d.map.value=h.map,n(h.map,d.uvTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,n(h.alphaMap,d.alphaMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest)}function u(d,h){d.diffuse.value.copy(h.color),d.opacity.value=h.opacity,d.rotation.value=h.rotation,h.map&&(d.map.value=h.map,n(h.map,d.mapTransform)),h.alphaMap&&(d.alphaMap.value=h.alphaMap,n(h.alphaMap,d.alphaMapTransform)),h.alphaTest>0&&(d.alphaTest.value=h.alphaTest)}function c(d,h){d.specular.value.copy(h.specular),d.shininess.value=Math.max(h.shininess,1e-4)}function p(d,h){h.gradientMap&&(d.gradientMap.value=h.gradientMap)}function f(d,h){d.metalness.value=h.metalness,h.metalnessMap&&(d.metalnessMap.value=h.metalnessMap,n(h.metalnessMap,d.metalnessMapTransform)),d.roughness.value=h.roughness,h.roughnessMap&&(d.roughnessMap.value=h.roughnessMap,n(h.roughnessMap,d.roughnessMapTransform)),h.envMap&&(d.envMapIntensity.value=h.envMapIntensity)}function m(d,h,g){d.ior.value=h.ior,h.diffuseRoughness>0&&(d.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=h.diffuseRoughnessMap,n(h.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),h.sheen>0&&(d.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),d.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(d.sheenColorMap.value=h.sheenColorMap,n(h.sheenColorMap,d.sheenColorMapTransform)),h.sheenRoughnessMap&&(d.sheenRoughnessMap.value=h.sheenRoughnessMap,n(h.sheenRoughnessMap,d.sheenRoughnessMapTransform))),h.clearcoat>0&&(d.clearcoat.value=h.clearcoat,d.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(d.clearcoatMap.value=h.clearcoatMap,n(h.clearcoatMap,d.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,n(h.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(d.clearcoatNormalMap.value=h.clearcoatNormalMap,n(h.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Wn&&d.clearcoatNormalScale.value.negate())),h.dispersion>0&&(d.dispersion.value=h.dispersion),h.retroreflectivity>0&&(d.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(d.iridescence.value=h.iridescence,d.iridescenceIOR.value=h.iridescenceIOR,d.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(d.iridescenceMap.value=h.iridescenceMap,n(h.iridescenceMap,d.iridescenceMapTransform)),h.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=h.iridescenceThicknessMap,n(h.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),h.transmission>0&&(d.transmission.value=h.transmission,d.transmissionSamplerMap.value=g.texture,d.transmissionSamplerSize.value.set(g.width,g.height),h.transmissionMap&&(d.transmissionMap.value=h.transmissionMap,n(h.transmissionMap,d.transmissionMapTransform)),d.thickness.value=h.thickness,h.thicknessMap&&(d.thicknessMap.value=h.thicknessMap,n(h.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=h.attenuationDistance,d.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(d.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(d.anisotropyMap.value=h.anisotropyMap,n(h.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=h.specularIntensity,d.specularColor.value.copy(h.specularColor),h.specularColorMap&&(d.specularColorMap.value=h.specularColorMap,n(h.specularColorMap,d.specularColorMapTransform)),h.specularIntensityMap&&(d.specularIntensityMap.value=h.specularIntensityMap,n(h.specularIntensityMap,d.specularIntensityMapTransform))}function _(d,h){h.matcap&&(d.matcap.value=h.matcap)}function M(d,h){const g=e.get(h).light;d.referencePosition.value.setFromMatrixPosition(g.matrixWorld),d.nearDistance.value=g.shadow.camera.near,d.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Jb(t,e,n,i){let r={},s={};function o(g,x){const y=x.program;i.uniformBlockBinding(g,y,r[g.id])}function a(g,x){let y=r[g.id];y===void 0&&(_(g),y=l(g),r[g.id]=y,g.addEventListener("dispose",d));const E=x.program;i.updateUBOMapping(g,E);const T=e.render.frame;s[g.id]!==T&&(u(g),s[g.id]=T)}function l(g){const x=t.createBuffer(),y=g.__size,E=g.usage;return t.bindBuffer(t.UNIFORM_BUFFER,x),t.bufferData(t.UNIFORM_BUFFER,y,E),t.bindBuffer(t.UNIFORM_BUFFER,null),x}function u(g){const x=r[g.id],y=g.uniforms,E=g.__cache;t.bindBuffer(t.UNIFORM_BUFFER,x);for(let T=0,v=y.length;T<v;T++){const S=y[T];if(Array.isArray(S))for(let C=0,R=S.length;C<R;C++)c(S[C],T,C,E);else c(S,T,0,E)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function c(g,x,y,E){if(f(g,x,y,E)===!0){const T=g.__offset,v=g.value;if(Array.isArray(v)){let S=0;for(let C=0;C<v.length;C++){const R=v[C],P=M(R,!0);p(R,g.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,g.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,T,g.__data)}}function p(g,x,y){typeof g=="number"||typeof g=="boolean"?x[y]=g:g.isMatrix3?(x[y]=g.elements[0],x[y+1]=g.elements[1],x[y+2]=g.elements[2],x[y+3]=0,x[y+4]=g.elements[3],x[y+5]=g.elements[4],x[y+6]=g.elements[5],x[y+7]=0,x[y+8]=g.elements[6],x[y+9]=g.elements[7],x[y+10]=g.elements[8],x[y+11]=0):ArrayBuffer.isView(g)?x.set(g.subarray(0,x.length-y),y):g.toArray(x,y)}function f(g,x,y,E){const T=g.value,v=x+"_"+y;if(Array.isArray(T)){E[v]===void 0&&(E[v]=[]);const S=E[v];let C=!1;for(let R=0;R<T.length;R++)m(T[R],S,R)===!0&&(C=!0);return C}return m(T,E,v)}function m(g,x,y){if(x[y]===void 0)return typeof g=="number"||typeof g=="boolean"?x[y]=g:ArrayBuffer.isView(g)?x[y]=g.slice():x[y]=g.clone(),!0;{const E=x[y];if(typeof g=="number"||typeof g=="boolean"){if(E!==g)return x[y]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(E.equals(g)===!1)return E.copy(g),!0}}return!1}function _(g){const x=g.uniforms;let y=0;const E=16;for(let v=0,S=x.length;v<S;v++){const C=Array.isArray(x[v])?x[v]:[x[v]];for(let R=0,P=C.length;R<P;R++){const L=C[R],X=Array.isArray(L.value)?L.value:[L.value],D=Array.isArray(x[v])||Array.isArray(L.value);let B=y;for(let z=0,G=X.length;z<G;z++){const O=X[z],V=M(O,D),$=y%E,ue=$%V.boundary,Le=$+ue;y+=ue,Le!==0&&E-Le<V.storage&&(y+=E-Le),z===0&&(B=y),y+=V.storage}const W=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new W((y-B)/Float32Array.BYTES_PER_ELEMENT),L.__offset=B}}const T=y%E;return T>0&&(y+=E-T),g.__size=y,g.__cache={},this}function M(g,x){const y={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(y.boundary=4,y.storage=4):g.isVector2?(y.boundary=8,y.storage=8):g.isVector3||g.isColor?(y.boundary=16,y.storage=12):g.isVector4?(y.boundary=16,y.storage=16):g.isMatrix3?(y.boundary=16,y.storage=48):g.isMatrix4?(y.boundary=16,y.storage=64):g.isTexture?tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(y.boundary=16,y.storage=g.byteLength):tt("WebGLRenderer: Unsupported uniform value type.",g),x===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function d(g){const x=g.target;x.removeEventListener("dispose",d),t.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function h(){for(const g in r)t.deleteBuffer(r[g]);r={},s={}}return{bind:o,update:a,dispose:h}}const Qb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Zi=null;function jb(){return Zi===null&&(Zi=new Pw(Qb,16,16,Ls,Xn),Zi.name="DFG_LUT",Zi.minFilter=ti,Zi.magFilter=ti,Zi.wrapS=gr,Zi.wrapT=gr,Zi.generateMipmaps=!1,Zi.needsUpdate=!0),Zi}class eR{constructor(e={}){const{canvas:n=W1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:m=di}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=o;const M=m,d=new Set([fm,cm,um]),h=new Set([di,rr,el,Co,am,lm]),g=new Uint32Array(4),x=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let E=null,T=null;const v=[],S=[];let C=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_r,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let P=!1,L=null,X=null,D=null,B=null;this._outputColorSpace=gn;let W=0,z=0,G=null,O=-1,V=null;const $=new Ut,ue=new Ut;let Le=null;const F=new it(0);let le=0,ce=n.width,ae=n.height,Q=1,de=null,ge=null;const ee=new Ut(0,0,ce,ae),Te=new Ut(0,0,ce,ae);let Ne=!1;const Se=new il,Ie=new xm;let je=!1,ne=!1;const he=new Ct,Oe=new I,Me=new Ut,$e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Je=!1;function lt(){return G===null?Q:1}let k=i;function ut(A,H){return n.getContext(A,H)}let rt,pt,Ae,gt,He,Ze,b,w,q,ve,ie,_e,Ee,se,re,we,N,fe,oe,U,Y,j,pe;try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:p};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${jp}`),n.addEventListener("webglcontextlost",Fe,!1),n.addEventListener("webglcontextrestored",Ke,!1),n.addEventListener("webglcontextcreationerror",Ce,!1),k===null){const H="webgl2";if(k=ut(H,A),k===null)throw ut(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Re()}catch(A){throw n.removeEventListener("webglcontextlost",Fe,!1),n.removeEventListener("webglcontextrestored",Ke,!1),n.removeEventListener("webglcontextcreationerror",Ce,!1),wt("WebGLRenderer: "+A.message),A}function Re(){rt=new iA(k),rt.init(),Y=new Wb(k,rt),pt=new Y2(k,rt,e,Y),Ae=new Gb(k,rt),pt.reversedDepthBuffer&&f&&Ae.buffers.depth.setReversed(!0),X=k.createFramebuffer(),D=k.createFramebuffer(),B=k.createFramebuffer(),gt=new oA(k),He=new Rb,Ze=new Vb(k,rt,Ae,He,pt,Y,gt),b=new nA(R),w=new lE(k),j=new W2(k,w),q=new rA(k,w,gt,j),ve=new lA(k,q,w,j,gt),fe=new aA(k,pt,Ze),re=new q2(He),ie=new bb(R,b,rt,pt,j,re),_e=new Zb(R,He),Ee=new Pb,se=new Fb(rt),N=new V2(R,b,Ae,ve,_,l),we=new Hb(R,ve,pt),pe=new Jb(k,gt,pt,Ae),oe=new X2(k,rt,gt),U=new sA(k,rt,gt),gt.programs=ie.programs,R.capabilities=pt,R.extensions=rt,R.properties=He,R.renderLists=Ee,R.shadowMap=we,R.state=Ae,R.info=gt}M!==di&&(C=new cA(M,n.width,n.height,a,r,s));const me=new $b(R,k);this.xr=me,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const A=rt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=rt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(A){A!==void 0&&(Q=A,this.setSize(ce,ae,!1))},this.getSize=function(A){return A.set(ce,ae)},this.setSize=function(A,H,te=!0){if(me.isPresenting){tt("WebGLRenderer: Can't change size while VR device is presenting.");return}ce=A,ae=H,n.width=Math.floor(A*Q),n.height=Math.floor(H*Q),te===!0&&(n.style.width=A+"px",n.style.height=H+"px"),C!==null&&C.setSize(n.width,n.height),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(ce*Q,ae*Q).floor()},this.setDrawingBufferSize=function(A,H,te){ce=A,ae=H,Q=te,n.width=Math.floor(A*te),n.height=Math.floor(H*te),this.setViewport(0,0,A,H)},this.setEffects=function(A){if(M===di){wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let H=0;H<A.length;H++)if(A[H].isOutputPass===!0){tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy($)},this.getViewport=function(A){return A.copy(ee)},this.setViewport=function(A,H,te,K){A.isVector4?ee.set(A.x,A.y,A.z,A.w):ee.set(A,H,te,K),Ae.viewport($.copy(ee).multiplyScalar(lt()).round())},this.getScissor=function(A){return A.copy(Te)},this.setScissor=function(A,H,te,K){A.isVector4?Te.set(A.x,A.y,A.z,A.w):Te.set(A,H,te,K),Ae.scissor(ue.copy(Te).multiplyScalar(lt()).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(A){Ae.setScissorTest(Ne=A)},this.setOpaqueSort=function(A){de=A},this.setTransparentSort=function(A){ge=A},this.getClearColor=function(A){return A.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(A=!0,H=!0,te=!0){let K=0;if(A){let Z=!1;if(G!==null){const Ue=G.texture.format;Z=d.has(Ue)}if(Z){const Ue=G.texture.type,We=h.has(Ue),Pe=N.getClearColor(),ze=N.getClearAlpha(),qe=Pe.r,Qe=Pe.g,st=Pe.b;We?(g[0]=qe,g[1]=Qe,g[2]=st,g[3]=ze,k.clearBufferuiv(k.COLOR,0,g)):(x[0]=qe,x[1]=Qe,x[2]=st,x[3]=ze,k.clearBufferiv(k.COLOR,0,x))}else K|=k.COLOR_BUFFER_BIT}H&&(K|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),te&&(K|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&k.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){n.removeEventListener("webglcontextlost",Fe,!1),n.removeEventListener("webglcontextrestored",Ke,!1),n.removeEventListener("webglcontextcreationerror",Ce,!1),N.dispose(),Ee.dispose(),se.dispose(),Ze.dispose(),He.dispose(),b.dispose(),ve.dispose(),q.dispose(),j.dispose(),pe.dispose(),ie.dispose(),me.dispose(),me.removeEventListener("sessionstart",Tt),me.removeEventListener("sessionend",In),Bt.stop()};function Fe(A){A.preventDefault(),pc("WebGLRenderer: Context Lost."),P=!0}function Ke(){pc("WebGLRenderer: Context Restored."),P=!1;const A=gt.autoReset,H=we.enabled,te=we.autoUpdate,K=we.needsUpdate,Z=we.type;Re(),gt.autoReset=A,we.enabled=H,we.autoUpdate=te,we.needsUpdate=K,we.type=Z}function Ce(A){wt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function nt(A){const H=A.target;H.removeEventListener("dispose",nt),ct(H)}function ct(A){Ot(A),He.remove(A)}function Ot(A){const H=He.get(A).programs;H!==void 0&&(H.forEach(function(te){ie.releaseProgram(te)}),A.isShaderMaterial&&ie.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,te,K,Z,Ue){H===null&&(H=$e);const We=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Pe=pl(A,H,te,K,Z);Ae.setMaterial(K,We);let ze=te.index,qe=1;if(K.wireframe===!0){if(ze=q.getWireframeAttribute(te),ze===void 0)return;qe=2}const Qe=te.drawRange,st=te.attributes.position;let Xe=Qe.start*qe,vt=(Qe.start+Qe.count)*qe;Ue!==null&&(Xe=Math.max(Xe,Ue.start*qe),vt=Math.min(vt,(Ue.start+Ue.count)*qe)),ze!==null?(Xe=Math.max(Xe,0),vt=Math.min(vt,ze.count)):st!=null&&(Xe=Math.max(Xe,0),vt=Math.min(vt,st.count));const Xt=vt-Xe;if(Xt<0||Xt===1/0)return;j.setup(Z,K,Pe,te,ze);let J,ye=oe;if(ze!==null&&(J=w.get(ze),ye=U,ye.setIndex(J)),Z.isMesh)K.wireframe===!0?(Ae.setLineWidth(K.wireframeLinewidth*lt()),ye.setMode(k.LINES)):ye.setMode(k.TRIANGLES);else if(Z.isLine){let Ge=K.linewidth;Ge===void 0&&(Ge=1),Ae.setLineWidth(Ge*lt()),Z.isLineSegments?ye.setMode(k.LINES):Z.isLineLoop?ye.setMode(k.LINE_LOOP):ye.setMode(k.LINE_STRIP)}else Z.isPoints?ye.setMode(k.POINTS):Z.isSprite&&ye.setMode(k.TRIANGLES);if(Z.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))ye.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const Ge=Z._multiDrawStarts,xe=Z._multiDrawCounts,ft=Z._multiDrawCount,et=ze?w.get(ze).bytesPerElement:1,Dt=He.get(K).currentProgram.getUniforms();for(let Rt=0;Rt<ft;Rt++)Dt.setValue(k,"_gl_DrawID",Rt),ye.render(Ge[Rt]/et,xe[Rt])}else if(Z.isInstancedMesh)ye.renderInstances(Xe,Xt,Z.count);else if(te.isInstancedBufferGeometry){const Ge=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,xe=Math.min(te.instanceCount,Ge);ye.renderInstances(Xe,Xt,xe)}else ye.render(Xe,Xt)};function ln(A,H,te,K){L!==null&&A.isNodeMaterial&&L.setObject(K,A),je===!0&&re.setState(A,te,!1),A.transparent===!0&&A.side===vn&&A.forceSinglePass===!1?(A.side=Wn,A.needsUpdate=!0,Sn(A,H,K),A.side=es,A.needsUpdate=!0,Sn(A,H,K),A.side=vn):Sn(A,H,K)}this.compile=function(A,H,te=null){te===null&&(te=A),L!==null&&L.renderStart(A,H,te),T=se.get(te),T.init(H),S.push(T),te.traverseVisible(function(Z){Z.isLight&&Z.layers.test(H.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),A!==te&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test(H.layers)&&(T.pushLight(Z),Z.castShadow&&T.pushShadow(Z))}),T.setupLights(),L!==null&&L.updateLights(T.state.lightsArray),ne=this.localClippingEnabled,je=re.init(this.clippingPlanes,ne),je===!0&&re.setGlobalState(this.clippingPlanes,H),L!==null&&we.render(T.state.shadowsArray,te,H);const K=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const Ue=Z.material;if(Ue)if(Array.isArray(Ue))for(let We=0;We<Ue.length;We++){const Pe=Ue[We];ln(Pe,te,H,Z),K.add(Pe)}else ln(Ue,te,H,Z),K.add(Ue)}),T=S.pop(),L!==null&&L.renderEnd(),K},this.compileAsync=function(A,H,te=null){const K=this.compile(A,H,te);return new Promise(Z=>{function Ue(){if(K.forEach(function(We){const ze=He.get(We).currentProgram;(ze===void 0||ze.isReady())&&K.delete(We)}),K.size===0){Z(A);return}setTimeout(Ue,10)}rt.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let si=null;function $t(A){si&&si(A)}function Tt(){Bt.stop()}function In(){Bt.start()}const Bt=new _y;Bt.setAnimationLoop($t),typeof self<"u"&&Bt.setContext(self),this.setAnimationLoop=function(A){si=A,me.setAnimationLoop(A),A===null?Bt.stop():Bt.start()},me.addEventListener("sessionstart",Tt),me.addEventListener("sessionend",In),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;L!==null&&L.renderStart(A,H);const te=me.enabled===!0&&me.isPresenting===!0,K=C!==null&&(G===null||te)&&C.begin(R,G);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(H),H=me.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,H,G),T=se.get(A,S.length),T.init(H),T.state.textureUnits=Ze.getTextureUnits(),S.push(T),he.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Ie.setFromArrayCamera(H):Se.setFromProjectionMatrix(he,Gi,H.reversedDepth),ne=this.localClippingEnabled,je=re.init(this.clippingPlanes,ne),E=Ee.get(A,v.length),E.init(),v.push(E),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){const We=R.xr.getDepthSensingMesh();We!==null&&Wt(We,H,-1/0,R.sortObjects)}Wt(A,H,0,R.sortObjects),E.finish(),L!==null&&L.updateLights(T.state.lightsArray),R.sortObjects===!0&&E.sort(de,ge),Je=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,Je&&N.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),je===!0&&re.beginShadows();const Z=T.state.shadowsArray;if(we.render(Z,A,H),je===!0&&re.endShadows(),(K&&C.hasRenderPass())===!1){const We=E.opaque,Pe=E.transmissive;if(T.setupLights(),H.isArrayCamera){const ze=H.cameras;if(Pe.length>0)for(let qe=0,Qe=ze.length;qe<Qe;qe++){const st=ze[qe];cs(We,Pe,A,st)}Je&&N.render(A);for(let qe=0,Qe=ze.length;qe<Qe;qe++){const st=ze[qe];Un(E,A,st,st.viewport)}}else Pe.length>0&&cs(We,Pe,A,H),Je&&N.render(A),Un(E,A,H)}G!==null&&z===0&&(Ze.updateMultisampleRenderTarget(G),Ze.updateRenderTargetMipmap(G)),K&&C.end(R),A.isScene===!0&&A.onAfterRender(R,A,H),j.resetDefaultState(),O=-1,V=null,S.pop(),S.length>0?(T=S[S.length-1],Ze.setTextureUnits(T.state.textureUnits),je===!0&&re.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,L!==null&&L.renderEnd()};function Wt(A,H,te,K){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)te=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)T.pushLight(A),A.castShadow&&T.pushShadow(A);else if(A.isSprite){const We=H.isArrayCamera?Ie:Se;if(!A.frustumCulled||A.intersectsFrustum(We)){K&&Me.setFromMatrixPosition(A.matrixWorld).applyMatrix4(he);const Pe=ve.update(A),ze=A.material;ze.visible&&E.push(A,Pe,ze,te,Me.z,null,H)}}else if(A.isMesh||A.isLine||A.isPoints){const We=H.isArrayCamera?Ie:Se;if(!A.frustumCulled||A.intersectsFrustum(We)){const Pe=ve.update(A),ze=A.material;if(K&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Me.copy(A.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Me.copy(Pe.boundingSphere.center)),Me.applyMatrix4(A.matrixWorld).applyMatrix4(he)),Array.isArray(ze)){const qe=Pe.groups;for(let Qe=0,st=qe.length;Qe<st;Qe++){const Xe=qe[Qe],vt=ze[Xe.materialIndex];vt&&vt.visible&&E.push(A,Pe,vt,te,Me.z,Xe,H)}}else ze.visible&&E.push(A,Pe,ze,te,Me.z,null,H)}}}const Ue=A.children;for(let We=0,Pe=Ue.length;We<Pe;We++)Wt(Ue[We],H,te,K)}function Un(A,H,te,K){const{opaque:Z,transmissive:Ue,transparent:We}=A;T.setupLightsView(te),je===!0&&re.setGlobalState(R.clippingPlanes,te),K&&Ae.viewport($.copy(K)),Z.length>0&&yi(Z,H,te),Ue.length>0&&yi(Ue,H,te),We.length>0&&yi(We,H,te),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function cs(A,H,te,K){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[K.id]===void 0){const Xe=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[K.id]=new Yn(1,1,{generateMipmaps:!0,type:Xe?Xn:di,minFilter:Gr,samples:Math.max(4,pt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:yt.workingColorSpace})}const Ue=T.state.transmissionRenderTarget[K.id],We=K.viewport||$;Ue.setSize(We.z*R.transmissionResolutionScale,We.w*R.transmissionResolutionScale);const Pe=R.getRenderTarget(),ze=R.getActiveCubeFace(),qe=R.getActiveMipmapLevel();R.setRenderTarget(Ue),R.getClearColor(F),le=R.getClearAlpha(),le<1&&R.setClearColor(16777215,.5),R.clear(),Je&&N.render(te);const Qe=R.toneMapping;R.toneMapping=_r;const st=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),T.setupLightsView(K),je===!0&&re.setGlobalState(R.clippingPlanes,K),yi(A,te,K),Ze.updateMultisampleRenderTarget(Ue),Ze.updateRenderTargetMipmap(Ue),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let vt=0,Xt=H.length;vt<Xt;vt++){const J=H[vt],{object:ye,geometry:Ge,material:xe,group:ft}=J;if(xe.side===vn&&ye.layers.test(K.layers)){const et=xe.side;xe.side=Wn,xe.needsUpdate=!0,Kn(ye,te,K,Ge,xe,ft),xe.side=et,xe.needsUpdate=!0,Xe=!0}}Xe===!0&&(Ze.updateMultisampleRenderTarget(Ue),Ze.updateRenderTargetMipmap(Ue))}R.setRenderTarget(Pe,ze,qe),R.setClearColor(F,le),st!==void 0&&(K.viewport=st),R.toneMapping=Qe}function yi(A,H,te){const K=H.isScene===!0?H.overrideMaterial:null;for(let Z=0,Ue=A.length;Z<Ue;Z++){const We=A[Z],{object:Pe,geometry:ze,group:qe}=We;let Qe=We.material;Qe.allowOverride===!0&&K!==null&&(Qe=K),Pe.layers.test(te.layers)&&Kn(Pe,H,te,ze,Qe,qe)}}function Kn(A,H,te,K,Z,Ue){L!==null&&Z.isNodeMaterial&&L.setObject(A,Z),A.onBeforeRender(R,H,te,K,Z,Ue),A.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(R,H,te,K,A,Ue),Z.transparent===!0&&Z.side===vn&&Z.forceSinglePass===!1?(Z.side=Wn,Z.needsUpdate=!0,R.renderBufferDirect(te,H,K,Z,A,Ue),Z.side=es,Z.needsUpdate=!0,R.renderBufferDirect(te,H,K,Z,A,Ue),Z.side=vn):R.renderBufferDirect(te,H,K,Z,A,Ue),A.onAfterRender(R,H,te,K,Z,Ue)}function Zn(A){let H=0;for(const te of A)te.texture!==null&&H++;return H}function Sn(A,H,te){H.isScene!==!0&&(H=$e);const K=He.get(A),Z=T.state.lights,Ue=T.state.shadowsArray,We=Z.state.version,Pe=ie.getParameters(A,Z.state,Ue,H,te,T.state.lightProbeGridArray),ze=ie.getProgramCacheKey(Pe);let qe=K.programs;K.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?H.environment:null,K.fog=H.fog;const Qe=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;K.envMap=b.get(A.envMap||K.environment,Qe),K.envMapRotation=K.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,qe===void 0&&(A.addEventListener("dispose",nt),qe=new Map,K.programs=qe,K.programVariants=new Map);let st=qe.get(ze);if(st!==void 0){if(K.currentProgram===st&&K.lightsStateVersion===We)return Go(A,Pe),st}else Pe.uniforms=ie.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,te,Pe),A.onBeforeCompile(Pe,R),st=ie.acquireProgram(Pe,ze),qe.set(ze,st),K.uniforms=Pe.uniforms;const Xe=K.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Xe.clippingPlanes=re.uniform),Go(A,Pe),K.needsLights=qc(A),K.lightsStateVersion=We,K.needsLights&&(Xe.ambientLightColor.value=Z.state.ambient,Xe.lightProbe.value=Z.state.probe,Xe.sunLights.value=Z.state.sun,Xe.sunLightShadows.value=Z.state.sunShadow,Xe.directionalLights.value=Z.state.directional,Xe.directionalLightShadows.value=Z.state.directionalShadow,Xe.spotLights.value=Z.state.spot,Xe.spotLightShadows.value=Z.state.spotShadow,Xe.rectAreaLights.value=Z.state.rectArea,Xe.ltc_1.value=Z.state.rectAreaLTC1,Xe.ltc_2.value=Z.state.rectAreaLTC2,Xe.pointLights.value=Z.state.point,Xe.pointLightShadows.value=Z.state.pointShadow,Xe.hemisphereLights.value=Z.state.hemi,Xe.sunShadowMatrix.value=Z.state.sunShadowMatrix,Xe.sunShadowCascade.value=Z.state.sunShadowCascade,Xe.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Xe.spotLightMatrix.value=Z.state.spotLightMatrix,Xe.spotLightMap.value=Z.state.spotLightMap,Xe.pointShadowMatrix.value=Z.state.pointShadowMatrix),K.numLightProbeGrids=Zn(T.state.lightProbeGridArray),K.currentProgram=st,K.uniformsList=null,st}function zt(A,H,te,K,Z){const Ue=He.get(A),We=Ue.currentProgram.id+","+K+","+Z;let Pe=Ue.programVariants.get(We);return Pe===void 0?(Pe=Sn(A,H,te),Ue.programVariants.set(We,Pe)):(Ue.currentProgram=Pe,Ue.uniformsList=null,Ue.outputColorSpace=K,Ue.toneMapping=Z),Pe}function sr(A){if(A.uniformsList===null){const H=A.currentProgram.getUniforms();A.uniformsList=Uu.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function Go(A,H){const te=He.get(A);te.outputColorSpace=H.outputColorSpace,te.batching=H.batching,te.batchingColor=H.batchingColor,te.instancing=H.instancing,te.instancingColor=H.instancingColor,te.instancingMorph=H.instancingMorph,te.skinning=H.skinning,te.morphTargets=H.morphTargets,te.morphNormals=H.morphNormals,te.morphColors=H.morphColors,te.morphTargetsCount=H.morphTargetsCount,te.numClippingPlanes=H.numClippingPlanes,te.numIntersection=H.numClipIntersection,te.vertexAlphas=H.vertexAlphas,te.vertexTangents=H.vertexTangents,te.toneMapping=H.toneMapping}function pl(A,H,te,K,Z){H.isScene!==!0&&(H=$e),Ze.resetTextureUnits();const Ue=H.fog,We=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?H.environment:null,Pe=G===null?R.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:yt.workingColorSpace,ze=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,qe=b.get(K.envMap||We,ze),Qe=K.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,st=!!te.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Xe=!!te.morphAttributes.position,vt=!!te.morphAttributes.normal,Xt=!!te.morphAttributes.color;let J=_r;K.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(J=R.toneMapping);const ye=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Ge=ye!==void 0?ye.length:0,xe=He.get(K),ft=T.state.lights;if(je===!0&&(ne===!0||A!==V)){const bt=A===V&&K.id===O;re.setState(K,A,bt)}let et=!1,Dt=!1;K.version===xe.__version?xe.needsLights&&xe.lightsStateVersion!==ft.state.version||Z.isBatchedMesh&&xe.batching===!1||!Z.isBatchedMesh&&xe.batching===!0||Z.isBatchedMesh&&xe.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&xe.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&xe.instancing===!1||!Z.isInstancedMesh&&xe.instancing===!0||Z.isSkinnedMesh&&xe.skinning===!1||!Z.isSkinnedMesh&&xe.skinning===!0||Z.isInstancedMesh&&xe.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&xe.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&xe.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&xe.instancingMorph===!1&&Z.morphTexture!==null||xe.envMap!==qe||K.fog===!0&&xe.fog!==Ue||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==re.numPlanes||xe.numIntersection!==re.numIntersection)||xe.vertexAlphas!==Qe||xe.vertexTangents!==st||xe.morphTargets!==Xe||xe.morphNormals!==vt||xe.morphColors!==Xt||xe.morphTargetsCount!==Ge||xe.numLightProbeGrids!==Zn(T.state.lightProbeGridArray)?et=!0:(xe.outputColorSpace!==Pe||xe.toneMapping!==J)&&(Dt=!0):(et=!0,xe.__version=K.version);let Rt=xe.currentProgram;(et===!0||Dt===!0)&&(Rt=Dt===!0?zt(K,H,Z,Pe,J):Sn(K,H,Z),L&&K.isNodeMaterial&&L.onUpdateProgram(K,Rt,xe));let wn=!1,Li=!1,or=!1;const Mt=Rt.getUniforms(),tn=xe.uniforms;if(Ae.useProgram(Rt.program)&&(wn=!0,Li=!0,or=!0),K.id!==O&&(O=K.id,Li=!0),wn||V!==A){Ae.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Mt.setValue(k,"projectionMatrix",A.projectionMatrix),Mt.setValue(k,"viewMatrix",A.matrixWorldInverse);const Zt=Mt.map.cameraPosition;Zt!==void 0&&Zt.setValue(k,Oe.setFromMatrixPosition(A.matrixWorld)),pt.logarithmicDepthBuffer&&Mt.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Mt.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),V!==A&&(V=A,Li=!0,or=!0)}if(xe.needsLights&&(ft.state.sunShadowMap.length>0&&Mt.setValue(k,"sunShadowMap",ft.state.sunShadowMap,Ze),ft.state.directionalShadowMap.length>0&&Mt.setValue(k,"directionalShadowMap",ft.state.directionalShadowMap,Ze),ft.state.spotShadowMap.length>0&&Mt.setValue(k,"spotShadowMap",ft.state.spotShadowMap,Ze),ft.state.pointShadowMap.length>0&&Mt.setValue(k,"pointShadowMap",ft.state.pointShadowMap,Ze)),Z.isSkinnedMesh){Mt.setOptional(k,Z,"bindMatrix"),Mt.setOptional(k,Z,"bindMatrixInverse");const bt=Z.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),Mt.setValue(k,"boneTexture",bt.boneTexture,Ze))}Z.isBatchedMesh&&(Mt.setOptional(k,Z,"batchingTexture"),Mt.setValue(k,"batchingTexture",Z._matricesTexture,Ze),Mt.setOptional(k,Z,"batchingIdTexture"),Mt.setValue(k,"batchingIdTexture",Z._indirectTexture,Ze),Mt.setOptional(k,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Mt.setValue(k,"batchingColorTexture",Z._colorsTexture,Ze));const Fn=te.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&fe.update(Z,te,Rt),(Li||xe.receiveShadow!==Z.receiveShadow)&&(xe.receiveShadow=Z.receiveShadow,Mt.setValue(k,"receiveShadow",Z.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&H.environment!==null&&(tn.envMapIntensity.value=H.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=jb()),Li){if(Mt.setValue(k,"toneMappingExposure",R.toneMappingExposure),xe.needsLights&&Yc(tn,or),Ue&&K.fog===!0&&_e.refreshFogUniforms(tn,Ue),_e.refreshMaterialUniforms(tn,K,Q,ae,T.state.transmissionRenderTarget[A.id]),xe.needsLights&&xe.numLightProbeGrids>0){const bt=y;let Zt=0;for(const En of T.state.lightProbeGridArray)En.texture!==null&&(bt.textures[Zt]=En.texture,bt.min[Zt]=En.boundingBox.min,bt.max[Zt]=En.boundingBox.max,bt.resolution[Zt]=En.resolution,Zt++);for(const En in bt)bt[En].length=Zt;tn.probesSH.value=bt.textures,tn.probesMin.value=bt.min,tn.probesMax.value=bt.max,tn.probesResolution.value=bt.resolution}Uu.upload(k,sr(xe),tn,Ze)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Uu.upload(k,sr(xe),tn,Ze),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Mt.setValue(k,"center",Z.center),Mt.setValue(k,"modelViewMatrix",Z.modelViewMatrix),Mt.setValue(k,"normalMatrix",Z.normalMatrix),Mt.setValue(k,"modelMatrix",Z.matrixWorld),K.uniformsGroups!==void 0){const bt=K.uniformsGroups;for(let Zt=0,En=bt.length;Zt<En;Zt++){const Vo=bt[Zt];pe.update(Vo,Rt),pe.bind(Vo,Rt)}}return Rt}function Yc(A,H){A.ambientLightColor.needsUpdate=H,A.lightProbe.needsUpdate=H,A.sunLights.needsUpdate=H,A.sunLightShadows.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function qc(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(A,H,te){const K=He.get(A);K.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),He.get(A.texture).__webglTexture=H,He.get(A.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:te,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,H){const te=He.get(A);te.__webglFramebuffer=H,te.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(A,H=0,te=0){G=A,W=H,z=te;let K=null,Z=!1,Ue=!1;if(A){const Pe=He.get(A);if(Pe.__useDefaultFramebuffer!==void 0){Ae.bindFramebuffer(k.FRAMEBUFFER,Pe.__webglFramebuffer),$.copy(A.viewport),ue.copy(A.scissor),Le=A.scissorTest,Ae.viewport($),Ae.scissor(ue),Ae.setScissorTest(Le),O=-1;return}else if(Pe.__webglFramebuffer===void 0)Ze.setupRenderTarget(A);else if(Pe.__hasExternalTextures)Ze.rebindTextures(A,He.get(A.texture).__webglTexture,He.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Qe=A.depthTexture;if(Pe.__boundDepthTexture!==Qe){if(Qe!==null&&He.has(Qe)&&(A.width!==Qe.image.width||A.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(A)}}const ze=A.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Ue=!0);const qe=He.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(qe[H])?K=qe[H][te]:K=qe[H],Z=!0):A.samples>0&&Ze.useMultisampledRTT(A)===!1?K=He.get(A).__webglMultisampledFramebuffer:Array.isArray(qe)?K=qe[te]:K=qe,$.copy(A.viewport),ue.copy(A.scissor),Le=A.scissorTest}else $.copy(ee).multiplyScalar(Q).floor(),ue.copy(Te).multiplyScalar(Q).floor(),Le=Ne;if(te!==0&&(K=X),Ae.bindFramebuffer(k.FRAMEBUFFER,K)&&Ae.drawBuffers(A,K),Ae.viewport($),Ae.scissor(ue),Ae.setScissorTest(Le),Z){const Pe=He.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+H,Pe.__webglTexture,te)}else if(Ue){const Pe=H;for(let ze=0;ze<A.textures.length;ze++){const qe=He.get(A.textures[ze]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+ze,qe.__webglTexture,te,Pe)}}else if(A!==null&&te!==0){const Pe=He.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Pe.__webglTexture,te)}O=-1};function fs(A){const H=He.get(A);return(H.__readFormat!==A.format||H.__readType!==A.type)&&(H.__readFormat=A.format,H.__readType=A.type,H.__formatReadable=pt.textureFormatReadable(A.format),H.__typeReadable=pt.textureTypeReadable(A.type)),H}this.readRenderTargetPixels=function(A,H,te,K,Z,Ue,We,Pe=0){if(!(A&&A.isWebGLRenderTarget)){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=He.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&We!==void 0&&(ze=ze[We],Array.isArray(ze)&&(ze=ze[0])),ze){Ae.bindFramebuffer(k.FRAMEBUFFER,ze);try{const qe=A.textures[Pe],Qe=qe.format,st=qe.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Pe);const Xe=fs(qe);if(Xe.__formatReadable===!1){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-K&&te>=0&&te<=A.height-Z&&k.readPixels(H,te,K,Z,Y.convert(Qe),Y.convert(st),Ue)}finally{const qe=G!==null?He.get(G).__webglFramebuffer:null;Ae.bindFramebuffer(k.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(A,H,te,K,Z,Ue,We,Pe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=He.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&We!==void 0&&(ze=ze[We],Array.isArray(ze)&&(ze=ze[0])),ze)if(H>=0&&H<=A.width-K&&te>=0&&te<=A.height-Z){Ae.bindFramebuffer(k.FRAMEBUFFER,ze);const qe=A.textures[Pe],Qe=qe.format,st=qe.type;A.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Pe);const Xe=fs(qe);if(Xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const vt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,vt),k.bufferData(k.PIXEL_PACK_BUFFER,Ue.byteLength,k.STREAM_READ),k.readPixels(H,te,K,Z,Y.convert(Qe),Y.convert(st),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);const Xt=G!==null?He.get(G).__webglFramebuffer:null;Ae.bindFramebuffer(k.FRAMEBUFFER,Xt);const J=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await X1(k,J,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,vt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ue),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(vt),k.deleteSync(J),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,H=null,te=0){const K=Math.pow(2,-te),Z=Math.floor(A.image.width*K),Ue=Math.floor(A.image.height*K),We=H!==null?H.x:0,Pe=H!==null?H.y:0;Ze.setTexture2D(A,0),k.copyTexSubImage2D(k.TEXTURE_2D,te,0,0,We,Pe,Z,Ue),Ae.unbindTexture()},this.copyTextureToTexture=function(A,H,te=null,K=null,Z=0,Ue=0){let We,Pe,ze,qe,Qe,st,Xe,vt,Xt;const J=A.isCompressedTexture?A.mipmaps[Ue]:A.image;if(te!==null)We=te.max.x-te.min.x,Pe=te.max.y-te.min.y,ze=te.isBox3?te.max.z-te.min.z:1,qe=te.min.x,Qe=te.min.y,st=te.isBox3?te.min.z:0;else{const Mt=Math.pow(2,-Z);We=Math.floor(J.width*Mt),Pe=Math.floor(J.height*Mt),A.isDataArrayTexture?ze=J.depth:A.isData3DTexture?ze=Math.floor(J.depth*Mt):ze=1,qe=0,Qe=0,st=0}K!==null?(Xe=K.x,vt=K.y,Xt=K.z):(Xe=0,vt=0,Xt=0);const ye=Y.convert(H.format),Ge=Y.convert(H.type);let xe;H.isData3DTexture?(Ze.setTexture3D(H,0),xe=k.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Ze.setTexture2DArray(H,0),xe=k.TEXTURE_2D_ARRAY):(Ze.setTexture2D(H,0),xe=k.TEXTURE_2D),Ae.activeTexture(k.TEXTURE0),Ae.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,H.flipY),Ae.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),Ae.pixelStorei(k.UNPACK_ALIGNMENT,H.unpackAlignment);const ft=Ae.getParameter(k.UNPACK_ROW_LENGTH),et=Ae.getParameter(k.UNPACK_IMAGE_HEIGHT),Dt=Ae.getParameter(k.UNPACK_SKIP_PIXELS),Rt=Ae.getParameter(k.UNPACK_SKIP_ROWS),wn=Ae.getParameter(k.UNPACK_SKIP_IMAGES);Ae.pixelStorei(k.UNPACK_ROW_LENGTH,J.width),Ae.pixelStorei(k.UNPACK_IMAGE_HEIGHT,J.height),Ae.pixelStorei(k.UNPACK_SKIP_PIXELS,qe),Ae.pixelStorei(k.UNPACK_SKIP_ROWS,Qe),Ae.pixelStorei(k.UNPACK_SKIP_IMAGES,st);const Li=A.isDataArrayTexture||A.isData3DTexture,or=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){const Mt=He.get(A),tn=He.get(H),Fn=He.get(Mt.__renderTarget),bt=He.get(tn.__renderTarget);Ae.bindFramebuffer(k.READ_FRAMEBUFFER,Fn.__webglFramebuffer),Ae.bindFramebuffer(k.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Zt=0;Zt<ze;Zt++)Li&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,He.get(A).__webglTexture,Z,st+Zt),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,He.get(H).__webglTexture,Ue,Xt+Zt)),k.blitFramebuffer(qe,Qe,qe+We,Qe+Pe,Xe,vt,Xe+We,vt+Pe,k.DEPTH_BUFFER_BIT,k.NEAREST);Ae.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Z!==0||A.isRenderTargetTexture||He.has(A)){const Mt=He.get(A),tn=He.get(H);Ae.bindFramebuffer(k.READ_FRAMEBUFFER,D),Ae.bindFramebuffer(k.DRAW_FRAMEBUFFER,B);for(let Fn=0;Fn<ze;Fn++)Li?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Mt.__webglTexture,Z,st+Fn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Mt.__webglTexture,Z),or?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,tn.__webglTexture,Ue,Xt+Fn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,tn.__webglTexture,Ue),Z!==0?k.blitFramebuffer(qe,Qe,qe+We,Qe+Pe,Xe,vt,Xe+We,vt+Pe,k.COLOR_BUFFER_BIT,k.NEAREST):or?k.copyTexSubImage3D(xe,Ue,Xe,vt,Xt+Fn,qe,Qe,We,Pe):k.copyTexSubImage2D(xe,Ue,Xe,vt,qe,Qe,We,Pe);Ae.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else or?A.isDataTexture||A.isData3DTexture?k.texSubImage3D(xe,Ue,Xe,vt,Xt,We,Pe,ze,ye,Ge,J.data):H.isCompressedArrayTexture?k.compressedTexSubImage3D(xe,Ue,Xe,vt,Xt,We,Pe,ze,ye,J.data):k.texSubImage3D(xe,Ue,Xe,vt,Xt,We,Pe,ze,ye,Ge,J):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ue,Xe,vt,We,Pe,ye,Ge,J.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ue,Xe,vt,J.width,J.height,ye,J.data):k.texSubImage2D(k.TEXTURE_2D,Ue,Xe,vt,We,Pe,ye,Ge,J);Ae.pixelStorei(k.UNPACK_ROW_LENGTH,ft),Ae.pixelStorei(k.UNPACK_IMAGE_HEIGHT,et),Ae.pixelStorei(k.UNPACK_SKIP_PIXELS,Dt),Ae.pixelStorei(k.UNPACK_SKIP_ROWS,Rt),Ae.pixelStorei(k.UNPACK_SKIP_IMAGES,wn),Ue===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&k.generateMipmap(xe),Ae.unbindTexture()},this.initRenderTarget=function(A){He.get(A).__webglFramebuffer===void 0&&Ze.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ze.setTextureCube(A,0):A.isData3DTexture?Ze.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ze.setTexture2DArray(A,0):Ze.setTexture2D(A,0),Ae.unbindTexture()},this.resetState=function(){W=0,z=0,G=null,Ae.reset(),j.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),n.unpackColorSpace=yt._getUnpackColorSpace()}}const Fu={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ho{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const tR=new Tm(-1,1,1,-1,0,1);class nR extends Nt{constructor(){super(),this.setAttribute("position",new dt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new dt([0,2,0,0,2,0],2))}}const iR=new nR;class bm{constructor(e){this._mesh=new Ve(iR,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,tR)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class rR extends Ho{constructor(e,n="tDiffuse"){super(),this.textureID=n,this.uniforms=null,this.material=null,e instanceof xn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=No.clone(e.uniforms),this.material=new xn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new bm(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class sv extends Ho{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class sR extends Ho{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class oR{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){const i=e.getSize(new De);this._width=i.width,this._height=i.height,n=new Yn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Xn}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new rR(Fu),this.copyPass.material.blending=Es,this.timer=new sE}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}sv!==void 0&&(o instanceof sv?i=!0:o instanceof sR&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){const n=this.renderer.getSize(new De);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class aR extends Ho{constructor(e,n,i=null,r=null,s=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new it}render(e,n,i){const r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}}const lR={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new it(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Do extends Ho{constructor(e,n=1,i,r){super(),this.strength=n,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new De(e.x,e.y):new De(256,256),this.clearColor=new it(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Yn(s,o,{type:Xn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){const p=new Yn(s,o,{type:Xn,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+c,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);const f=new Yn(s,o,{type:Xn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+c,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}const a=lR;this.highPassUniforms=No.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new xn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new De(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=No.clone(Fu.uniforms),this.blendMaterial=new xn({uniforms:this.copyUniforms,vertexShader:Fu.vertexShader,fragmentShader:Fu.fragmentShader,premultipliedAlpha:!0,blending:Hi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new it,this._oldClearAlpha=1,this._basic=new Ti,this._fsQuad=new bm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),r=Math.round(n/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new De(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,n,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Do.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Do.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const n=[],i=e/3;for(let o=0;o<e;o++)n.push(.39894*Math.exp(-.5*o*o/(i*i))/i);const r=[],s=[];for(let o=1;o<e;o+=2){const a=n[o],l=o+1<e?n[o+1]:0,u=a+l;r.push((o*a+(o+1)*l)/u),s.push(u)}return new xn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new De(.5,.5)},direction:{value:new De(.5,.5)},centerWeight:{value:n[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new xn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Do.BlurDirectionX=new De(1,0);Do.BlurDirectionY=new De(0,1);const uu={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class uR extends Ho{constructor(){super(),this.isOutputPass=!0,this.uniforms=No.clone(uu.uniforms),this.material=new py({name:uu.name,uniforms:this.uniforms,vertexShader:uu.vertexShader,fragmentShader:uu.fragmentShader}),this._fsQuad=new bm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,n,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},yt.getTransfer(this._outputColorSpace)===Et&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===em?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===tm?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===nm?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Hc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===rm?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===sm?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===im&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const cR=73.42,Pn=t=>cR*Math.pow(2,t/12),oh=[[0,7,12,15],[-4,3,8,12],[-2,5,10,14],[-5,2,7,10]];function fR(t){const{ctx:e,out:n}=t.audio,i=e.createGain();i.gain.value=.9;const r=e.createDynamicsCompressor();r.threshold.value=-14,r.ratio.value=4,i.connect(r).connect(n);const s=e.createBuffer(2,Math.floor(e.sampleRate*2.2),e.sampleRate);for(let de=0;de<2;de+=1){const ge=s.getChannelData(de);for(let ee=0;ee<ge.length;ee+=1)ge[ee]=(Math.random()*2-1)*Math.pow(1-ee/ge.length,3)}const o=e.createConvolver();o.buffer=s;const a=e.createGain();a.gain.value=.3,o.connect(a).connect(i);const l=e.createBuffer(1,e.sampleRate*3,e.sampleRate),u=l.getChannelData(0);for(let de=0;de<u.length;de+=1){const ge=Math.random()*2-1;u[de]=ge}const c=()=>{const de=e.createBufferSource();return de.buffer=l,de.loop=!0,de.loopStart=Math.random(),de.start(0,Math.random()*2),de},p=(de,ge,ee)=>{const Te=e.createBiquadFilter();return Te.type=de,Te.frequency.value=ge,Te.Q.value=ee,Te},f=de=>{const ge=e.createGain();return ge.gain.value=de,ge},m=p("bandpass",500,.6),_=f(0);c().connect(m).connect(_).connect(i);const M=p("bandpass",720,14),d=p("bandpass",1130,18),h=f(0),g=c();g.connect(M).connect(h),g.connect(d).connect(h),h.connect(i),h.connect(o);const x=p("highpass",3200,.4),y=f(0);c().connect(x).connect(y).connect(i);const E=p("lowpass",700,.5),T=f(0);c().connect(E).connect(T).connect(i);const v=p("lowpass",160,.7),S=f(.25);c().connect(v).connect(S).connect(i);const C=p("bandpass",1400,.8),R=f(0),P=e.createOscillator();P.type="square",P.frequency.value=9;const L=f(0);P.connect(L).connect(R.gain),P.start(),c().connect(C).connect(R).connect(i);const X=p("lowpass",260,1.2),D=f(0);c().connect(X).connect(D).connect(i);const B=p("bandpass",380,2),W=f(0);c().connect(B).connect(W).connect(i);const z=p("lowpass",300,.9),G=f(.05);z.connect(G),G.connect(i),G.connect(o);const O=oh[0].map((de,ge)=>{const ee=e.createOscillator();return ee.type=ge%2===0?"sawtooth":"triangle",ee.frequency.value=Pn(de),ee.detune.value=(ge-1.5)*5,ee.connect(z),ee.start(),ee});let V=0,$=0,ue=0,Le=0;const F=(de,ge,ee,Te,Ne,Se)=>{const Ie=e.createGain();return Ie.gain.setValueAtTime(0,Se),Ie.gain.linearRampToValueAtTime(ge,Se+ee),Ie.gain.setValueAtTime(ge,Se+ee+Te),Ie.gain.exponentialRampToValueAtTime(1e-4,Se+ee+Te+Ne),de.connect(Ie),Ie},le=(de,ge,ee,Te,Ne,Se,Ie,je=0,ne=.5)=>{const he=e.currentTime+je,Oe=e.createBufferSource();Oe.buffer=l;const Me=p(de,ge,Te);Me.frequency.setValueAtTime(ge,he),Me.frequency.exponentialRampToValueAtTime(Math.max(20,ee),he+Se+Ie),Oe.connect(Me);const $e=F(Me,Ne,Se,0,Ie,he);if($e.connect(i),ne>0){const Je=f(ne);$e.connect(Je).connect(o)}Oe.start(he,Math.random()*1.5),Oe.stop(he+Se+Ie+.1)},ce=(de,ge,ee,Te,Ne,Se=0,Ie=1)=>{const je=e.currentTime+Se,ne=e.createOscillator();ne.type=de,ne.frequency.setValueAtTime(ge,je),Ie!==1&&ne.frequency.exponentialRampToValueAtTime(ge*Ie,je+Te+Ne);const he=F(ne,ee,Te,0,Ne,je);he.connect(i);const Oe=f(.6);he.connect(Oe).connect(o),ne.start(je),ne.stop(je+Te+Ne+.1)},ae=(de,ge=1)=>{switch(de){case"thunder":{const ee=.2+(1-ge)*2.2;le("lowpass",900,60,.7,.9*(.4+ge*.6),.03,2.8,ee,.8),le("lowpass",300,40,1,.7*ge,.2,3.5,ee+.15,.6);break}case"crash":le("lowpass",2400,200,.6,.7*ge,.05,1.6,0,.7),le("bandpass",900,300,.8,.5*ge,.02,.9);break;case"crunch":le("bandpass",400,120,2,.9*ge,.005,.5,0,.3),ce("sawtooth",70,.3*ge,.005,.4,0,.6),ce("square",140,.12*ge,.005,.15,.04,.5);break;case"bail":le("bandpass",700+Math.random()*300,1600,3,.28,.02,.3,0,.1);break;case"light":[0,7,12,19].forEach((ee,Te)=>ce("sine",Pn(ee+36),.18,.01,2.4,Te*.12)),ce("triangle",Pn(24),.15,.02,3);break;case"reef":ce("sawtooth",180,.08,.01,.25,0,.7),le("bandpass",2200,900,4,.2,.01,.2);break;case"warn":ce("sawtooth",Pn(12),.12,.25,1.2,0,.98),ce("sawtooth",Pn(13),.1,.25,1.2,0,.98);break;case"gust":le("bandpass",300,1500,1.2,.35,.6,1.2,0,.4);break;case"tack":le("bandpass",1800,700,1,.25,.01,.3),ce("triangle",220,.06,.005,.12);break;case"tide":ce("sine",Pn(19),.15,.01,1.2),ce("sine",Pn(15),.15,.01,1.4,.35);break;case"patch":[0,.28,.56].forEach((ee,Te)=>{le("bandpass",520+Te*40,260,4,.5,.003,.14,ee,.2),ce("triangle",160-Te*10,.16,.003,.12,ee,.7)}),ce("sine",Pn(31),.08,.02,.6,.9);break;case"surf":le("lowpass",500,3200,.7,.7*ge,.4,1.6,0,.5),le("bandpass",1200,2600,1.2,.35*ge,.3,1.2,.1,.3),ce("triangle",Pn(24),.1,.05,1.2,0,1.5);break;case"salvage":ce("sine",Pn(43),.16,.005,.5),ce("sine",Pn(50),.14,.005,.8,.09),le("bandpass",900,500,2,.3,.01,.25,0,.2);break;case"broach":le("lowpass",1800,150,.6,.8,.05,1.8,0,.6),ce("sawtooth",110,.14,.02,.8,0,.6);break;case"peak":[0,1,0,1].forEach((ee,Te)=>ce("sawtooth",Pn(ee+7),.09,.1,.9,Te*.5,.99)),le("lowpass",700,50,.7,.9,.05,3.5,.1,.8);break;case"deny":ce("square",150,.06,.005,.12),ce("square",120,.06,.005,.14,.1);break;case"win":[0,4,7,12,16,19,24].forEach((ee,Te)=>ce("triangle",Pn(ee+24),.14,.02,1.8,Te*.14));break;case"lose":[12,8,5,0].forEach((ee,Te)=>ce("sawtooth",Pn(ee+12),.1,.05,1.6,Te*.35,.97)),le("lowpass",1200,80,.6,.7,.2,3,0,.6);break;case"bell":{const ee=520+Math.random()*30;[1,2.76,5.4,8.93].forEach((Te,Ne)=>ce("sine",ee*Te,.09/(Ne+1)*ge,.002,2.6-Ne*.5));break}case"horn":ce("sawtooth",98,.08*ge,.4,2.2,0,.985),ce("sawtooth",98.6,.06*ge,.4,2.2,0,.985),ce("sawtooth",73.4,.08*ge,.4,2.6,2.4,.985);break;case"gull":{const ee=1300+Math.random()*300;for(const Te of[0,.32]){const Ne=e.currentTime+Te,Se=e.createOscillator();Se.type="sawtooth",Se.frequency.setValueAtTime(ee,Ne),Se.frequency.linearRampToValueAtTime(ee*1.15,Ne+.06),Se.frequency.exponentialRampToValueAtTime(ee*.62,Ne+.28);const Ie=p("bandpass",1800,4);Se.connect(Ie);const je=F(Ie,.12*ge,.02,.05,.22,Ne);je.connect(i);const ne=f(.4);je.connect(ne).connect(o),Se.start(Ne),Se.stop(Ne+.45)}break}case"creak":ce("sawtooth",90+Math.random()*40,.035*ge,.08,.35,0,1.25+Math.random()*.3),le("bandpass",260,420,9,.08*ge,.1,.3,0,.1);break;case"strike":le("highpass",3e3,600,.7,.6*ge,.002,.25,0,.6),le("lowpass",1600,90,.8,.9*ge,.01,1.2,.05,.8);break}};return{update:(de,ge)=>{const ee=e.currentTime,Te=.25;if(_.gain.setTargetAtTime(.05+ge.wind*.16,ee,Te),m.frequency.setTargetAtTime(320+ge.wind*520,ee,Te),h.gain.setTargetAtTime(Math.max(0,ge.wind-.6)*.5,ee,.4),M.frequency.setTargetAtTime(600+ge.wind*260+Math.sin(ee*.7)*60,ee,.3),d.frequency.setTargetAtTime(980+ge.wind*300+Math.sin(ee*.43)*90,ee,.3),y.gain.setTargetAtTime(.02+ge.rain*.07,ee,Te),T.gain.setTargetAtTime(.03+ge.speed*.16,ee,.15),E.frequency.setTargetAtTime(400+ge.speed*1400,ee,.2),S.gain.setTargetAtTime(.18+.12*Math.sin(ee*.9),ee,.3),ue+=(ge.luff-ue)*Math.min(1,de*6),R.gain.setTargetAtTime(ue*.08,ee,.05),L.gain.setTargetAtTime(ue*.08,ee,.05),P.frequency.setTargetAtTime(6+ge.wind*6,ee,.2),D.gain.setTargetAtTime(ge.spout*ge.spout*.6,ee,.2),X.frequency.setTargetAtTime(160+ge.spout*380,ee,.2),W.gain.setTargetAtTime(ge.water*.12*(.6+.4*Math.sin(ee*3.1)),ee,.1),ge.bailing&&Math.random()<de*2.4&&ae("bail"),V-=de,V<=0){V=9,$=($+1)%oh.length;const Ne=oh[$];O.forEach((Se,Ie)=>Se.frequency.setTargetAtTime(Pn(Ne[Ie]+(ge.lit>=Ie?12:0)),ee,1.5))}if(Le-=de,Le<=0){const Ne=Math.max(0,ge.pressure-.1);if(Le=1.7-Math.min(1,ge.pressure)*.85,Ne>0){const Se=e.currentTime,Ie=e.createOscillator();if(Ie.type="sine",Ie.frequency.setValueAtTime(82,Se),Ie.frequency.exponentialRampToValueAtTime(41,Se+.35),F(Ie,Math.min(.32,Ne*.4),.005,0,.5,Se).connect(i),Ie.start(Se),Ie.stop(Se+.6),ge.pressure>.55){const ne=e.createOscillator();ne.type="triangle",ne.frequency.setValueAtTime(Pn(7),Se+Le*.5),F(ne,.05*ge.pressure,.005,0,.25,Se+Le*.5).connect(i),ne.start(Se+Le*.5),ne.stop(Se+Le*.5+.35)}}}z.frequency.setTargetAtTime(260+ge.lit*260,ee,1.5),G.gain.setTargetAtTime(.035+ge.lit*.018,ee,1.5)},play:ae}}const Sc=[{dir:0,length:46,height:1.15,speed:8.5},{dir:.55,length:27,height:.62,speed:6.4},{dir:-.7,length:17,height:.38,speed:5.1},{dir:1.6,length:9,height:.18,speed:3.6}],ov=Sc.map(t=>Math.PI*2/t.length);function jn(t,e,n){let i=0;for(let s=0;s<Sc.length;s+=1){const o=Sc[s],a=n.heading+o.dir,l=t*Math.sin(a)+e*Math.cos(a);i+=Math.sin(l*ov[s]-n.time*o.speed*ov[s])*o.height*n.storm}const r=n.rogue;if(r.height>.01){const s=t*r.dirX+e*r.dirZ-r.front;i+=r.height*Math.exp(-(s*s)/140)*(s<0?1:.75)}return i}const hR=`
uniform float uTime;
uniform float uStorm;
uniform float uHeading;
uniform vec4 uRogue;
uniform vec4 uSwellA[4];
varying vec3 vWorld;
varying vec3 vNormalW;
varying float vCrest;
#include <fog_pars_vertex>
float heightAt(vec2 p) {
  float h = 0.0;
  for (int i = 0; i < 4; i++) {
    vec4 s = uSwellA[i];
    float a = uHeading + s.x;
    float k = 6.2831853 / s.y;
    float d = p.x * sin(a) + p.y * cos(a);
    h += sin(d * k - uTime * s.w * k) * s.z * uStorm;
  }
  if (uRogue.w > 0.01) {
    float d = p.x * uRogue.x + p.y * uRogue.y - uRogue.z;
    h += uRogue.w * exp(-(d * d) / 140.0) * (d < 0.0 ? 1.0 : 0.75);
  }
  return h;
}
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  float h = heightAt(world.xz);
  float e = 0.8;
  float hx = heightAt(world.xz + vec2(e, 0.0));
  float hz = heightAt(world.xz + vec2(0.0, e));
  world.y += h;
  vNormalW = normalize(vec3(h - hx, e, h - hz));
  vWorld = world.xyz;
  vCrest = h / max(0.5, uStorm * 2.2) + max(0.0, uRogue.w > 0.01 ? 0.0 : 0.0);
  vec4 mvPosition = viewMatrix * world;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,dR=`
uniform vec3 uDeep;
uniform vec3 uShallow;
uniform vec3 uSky;
uniform vec3 uSunDir;
uniform float uFlash;
uniform float uTime;
uniform vec4 uRogue;
varying vec3 vWorld;
varying vec3 vNormalW;
varying float vCrest;
#include <fog_pars_fragment>
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
void main() {
  vec3 n = normalize(vNormalW);
  vec2 drift = vec2(uTime * 0.6, uTime * 0.9);
  float ripple = noise(vWorld.xz * 0.35 + drift) * 0.6 + noise(vWorld.xz * 1.1 - drift * 1.7) * 0.4;
  n = normalize(n + vec3(ripple - 0.5, 0.0, noise(vWorld.zx * 0.5 + drift) - 0.5) * 0.28);
  vec3 toEye = normalize(cameraPosition - vWorld);
  float fres = pow(1.0 - max(0.0, dot(n, toEye)), 4.0);
  vec3 col = mix(uDeep, uShallow, clamp(vCrest * 0.6 + 0.35, 0.0, 1.0));
  col = mix(col, uSky * (1.0 + uFlash * 3.0), clamp(fres * 0.85 + 0.05, 0.0, 1.0));
  vec3 hv = normalize(uSunDir + toEye);
  col += vec3(0.55, 0.62, 0.7) * pow(max(0.0, dot(n, hv)), 90.0) * (0.35 + uFlash * 4.0);
  float foamNoise = noise(vWorld.xz * 0.45 + drift * 0.5) * noise(vWorld.xz * 1.7 - drift);
  float foam = smoothstep(0.75, 1.25, vCrest + foamNoise * 0.7) * 0.75;
  if (uRogue.w > 0.01) {
    float d = vWorld.x * uRogue.x + vWorld.z * uRogue.y - uRogue.z;
    foam += smoothstep(14.0, 0.0, abs(d + 3.0)) * smoothstep(0.2, 0.7, foamNoise + 0.3) * min(1.0, uRogue.w / 3.0);
  }
  col = mix(col, vec3(0.58, 0.64, 0.68) * (1.0 + uFlash * 2.0), clamp(foam, 0.0, 0.7));
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`,pR=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww;
}`,mR=`
uniform float uTime;
uniform float uFlash;
uniform vec3 uHorizon;
uniform vec3 uZenith;
uniform vec2 uWind;
uniform float uDawn;
varying vec3 vDir;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0; float a = 0.5;
  for (int i = 0; i < 5; i++) { v += noise(p) * a; p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
  return v;
}
void main() {
  vec3 d = normalize(vDir);
  float up = clamp(d.y, -0.2, 1.0);
  vec3 col = mix(uHorizon, uZenith, smoothstep(0.0, 0.6, up));
  vec2 uv = d.xz / max(0.08, d.y + 0.25);
  float c = fbm(uv * 1.3 + uWind * uTime * 0.03);
  float c2 = fbm(uv * 3.1 - uWind * uTime * 0.05);
  float cloud = smoothstep(0.35, 0.8, c * 0.7 + c2 * 0.4);
  col = mix(col, col * 0.45, cloud);
  col += vec3(0.35, 0.42, 0.55) * smoothstep(0.55, 0.95, c2) * 0.18;
  col += vec3(0.75, 0.8, 1.0) * uFlash * (0.5 + cloud * 1.2) * smoothstep(-0.1, 0.4, up);
  col += vec3(0.5, 0.25, 0.12) * uDawn * smoothstep(0.35, -0.05, up) * (1.0 - cloud * 0.7);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,ep=new it(1778736);function gR(t){const n=t==="low"?150:t==="medium"?210:260,i=new ko(900,900,n,n).rotateX(-Math.PI/2),r=Sc.map(f=>new Ut(f.dir,f.length,f.height,f.speed)),s=No.merge([Be.fog,{uTime:{value:0},uStorm:{value:1},uHeading:{value:0},uRogue:{value:new Ut(0,1,0,0)},uSwellA:{value:r},uDeep:{value:new it(463900)},uShallow:{value:new it(1917520)},uSky:{value:new it(4543070)},uSunDir:{value:new I(-.3,.6,-.7).normalize()},uFlash:{value:0}}]),o=new xn({vertexShader:hR,fragmentShader:dR,uniforms:s,fog:!0}),a=new Ve(i,o);a.frustumCulled=!1;const l=900/n,u={uTime:{value:0},uFlash:{value:0},uHorizon:{value:ep.clone()},uZenith:{value:new it(461328)},uWind:{value:new De(0,1)},uDawn:{value:0}},c=new Ve(new ls(900,32,16),new xn({vertexShader:pR,fragmentShader:mR,uniforms:u,side:Wn,depthWrite:!1,fog:!1}));c.renderOrder=-10,c.frustumCulled=!1;const p={time:0,storm:1,heading:0,rogue:{dirX:0,dirZ:1,front:0,height:0}};return{mesh:a,sky:c,state:p,update(f,m,_,M,d,h){a.position.set(Math.round(f/l)*l,0,Math.round(m/l)*l),c.position.set(f,0,m),s.uTime.value=p.time,s.uStorm.value=p.storm,s.uHeading.value=p.heading,s.uRogue.value.set(p.rogue.dirX,p.rogue.dirZ,p.rogue.front,p.rogue.height),s.uFlash.value=_,u.uTime.value=p.time,u.uFlash.value=_,u.uWind.value.set(M,d),u.uDawn.value=h}}}function Yi(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function us(t,e){const n=new fl(t);return n.colorSpace=gn,n.wrapS=ja,n.wrapT=ja,n.repeat.set(e,e),n.anisotropy=4,n}function vR(t){const n=t.canvas2d(256,256),i=n.getContext("2d");if(i){const r=Yi(7);i.fillStyle="#2b2f33",i.fillRect(0,0,256,256);for(let s=0;s<1400;s+=1){const o=30+Math.floor(r()*40);i.fillStyle=`rgba(${o}, ${o+4}, ${o+8}, ${.25+r()*.4})`;const a=1+r()*7;i.beginPath(),i.arc(r()*256,r()*256,a,0,Math.PI*2),i.fill()}for(let s=0;s<60;s+=1)i.fillStyle=`rgba(150, 160, 130, ${.08+r()*.12})`,i.beginPath(),i.arc(r()*256,r()*256,2+r()*9,0,Math.PI*2),i.fill();i.strokeStyle="rgba(10, 12, 14, 0.5)";for(let s=0;s<40;s+=1){i.lineWidth=.5+r()*1.5,i.beginPath();const o=r()*256;i.moveTo(o,r()*256),i.lineTo(o+(r()-.5)*30,r()*256),i.stroke()}}return us(n,2)}function _R(t){const n=t.canvas2d(256,256),i=n.getContext("2d");if(i){const r=Yi(19);i.fillStyle="#1c1f22",i.fillRect(0,0,256,256);const s=6,o=256/s;for(let a=0;a<s;a+=1){let l=a%2===0?0:-24;for(;l<256;){const u=30+r()*34,c=52+Math.floor(r()*30);i.fillStyle=`rgb(${c}, ${c+2}, ${c+4})`,i.fillRect(l+2,a*o+2,u-4,o-4),i.fillStyle="rgba(255, 255, 255, 0.05)",i.fillRect(l+2,a*o+2,u-4,3),l+=u}}i.fillStyle="rgba(40, 70, 50, 0.35)",i.fillRect(0,226,256,30)}return us(n,1)}function Ts(t,e){const i=t.canvas2d(128,128),r=i.getContext("2d");if(r){const s=Yi(31);r.fillStyle=e,r.fillRect(0,0,128,128);for(let o=0;o<128;o+=16){r.fillStyle="rgba(0, 0, 0, 0.35)",r.fillRect(0,o,128,1.5);for(let a=0;a<14;a+=1)r.fillStyle=`rgba(${s()<.5?"0, 0, 0":"255, 230, 200"}, ${.04+s()*.06})`,r.fillRect(0,o+2+s()*12,128,1)}}return us(i,1)}function av(t){const e=t.canvas2d(64,128),n=e.getContext("2d");if(n){for(let s=0;s<4;s+=1)n.fillStyle=s%2===0?"#b3261e":"#e6e1d6",n.fillRect(0,s*32,64,32);const r=Yi(5);for(let s=0;s<200;s+=1)n.fillStyle=`rgba(30, 20, 10, ${r()*.25})`,n.fillRect(r()*64,r()*128,2,1+r()*6)}const i=us(e,1);return i.repeat.set(1,1),i}function Cy(t){const n=t.canvas2d(128,128),i=n.getContext("2d");if(i){i.fillStyle="#c98a4b",i.fillRect(0,0,128,128);for(let o=0;o<128;o+=18)i.fillStyle="rgba(90, 40, 15, 0.45)",i.fillRect(0,o,128,2);const s=Yi(11);for(let o=0;o<300;o+=1)i.fillStyle=`rgba(80, 40, 10, ${s()*.12})`,i.fillRect(s()*128,s()*128,3,3)}return us(n,1)}function rl(t){const n=t.canvas2d(128,128),i=n.getContext("2d");if(i){const s=i.createRadialGradient(64,64,0,64,64,64);s.addColorStop(0,"rgba(255, 255, 255, 1)"),s.addColorStop(.25,"rgba(255, 255, 255, 0.45)"),s.addColorStop(1,"rgba(255, 255, 255, 0)"),i.fillStyle=s,i.fillRect(0,0,128,128)}const r=new fl(n);return r.colorSpace=gn,r}function xR(t,e){const n=t.canvas2d(64,64),i=n.getContext("2d");if(i){const s=Yi(e);i.fillStyle="#000000",i.fillRect(0,0,64,64);for(let o=0;o<2;o+=1)for(let a=0;a<3;a+=1)s()<.55&&(i.fillStyle=s()<.5?"#ffb45a":"#ffd38a",i.fillRect(6+a*20,10+o*28,10,14))}const r=new fl(n);return r.colorSpace=gn,r}function Qn(t,e,n,i=!0){const s=t.canvas2d(128,128),o=s.getContext("2d");if(o){const a=Yi(n);o.fillStyle=e,o.fillRect(0,0,128,128);for(let l=0;l<260;l+=1){const u=a()<.55;o.fillStyle=u?`rgba(0, 0, 0, ${.04+a()*.1})`:`rgba(255, 245, 225, ${.03+a()*.07})`;const c=2+a()*9;o.beginPath(),o.arc(a()*128,a()*128,c,0,Math.PI*2),o.fill()}if(i)for(let l=0;l<40;l+=1)o.fillStyle=`rgba(20, 14, 8, ${.05+a()*.12})`,o.fillRect(a()*128,a()*128,1+a()*1.5,10+a()*40)}return us(s,1)}function yR(t){const n=t.canvas2d(128,128),i=n.getContext("2d");if(i){const r=Yi(77);i.fillStyle="#17181b",i.fillRect(0,0,128,128);const s=12;for(let o=0;o*s<128;o+=1){let a=o%2===0?0:-8;for(;a<128;){const l=14+r()*6,u=44+Math.floor(r()*26);i.fillStyle=`rgb(${u+6}, ${u-4}, ${u-8})`,i.fillRect(a+1,o*s+1,l-2,s-1),i.fillStyle="rgba(160, 190, 210, 0.08)",i.fillRect(a+1,o*s+s-3,l-2,2),r()<.15&&(i.fillStyle="rgba(70, 90, 50, 0.4)",i.fillRect(a+2,o*s+2,4+r()*6,4)),a+=l}}}return us(n,2)}function MR(t){const n=t.canvas2d(256,256),i=n.getContext("2d");if(i){const r=Yi(53);i.fillStyle="#25301f",i.fillRect(0,0,256,256);for(let s=0;s<900;s+=1){const o=r();i.fillStyle=o<.5?`rgba(60, 78, 40, ${.2+r()*.3})`:o<.8?`rgba(20, 26, 16, ${.3+r()*.3})`:`rgba(90, 76, 52, ${.2+r()*.25})`,i.fillRect(r()*256,r()*256,2+r()*6,1+r()*3)}i.strokeStyle="rgba(80, 66, 48, 0.5)",i.lineWidth=5,i.beginPath(),i.moveTo(0,256*.3),i.bezierCurveTo(256*.3,256*.2,256*.6,256*.6,256,256*.5),i.stroke()}return us(n,6)}function SR(t){const e=t.canvas2d(64,32),n=e.getContext("2d");if(n){const r=n.createLinearGradient(0,0,64,0);r.addColorStop(0,"#c9ced3"),r.addColorStop(.7,"#a9b0b7"),r.addColorStop(.82,"#1c1d20"),r.addColorStop(1,"#0c0c0e"),n.fillStyle=r,n.fillRect(0,0,64,32),n.fillStyle="rgba(255, 255, 255, 0.6)",n.fillRect(0,26,50,6)}const i=new fl(e);return i.colorSpace=gn,i}function wR(t){const e=t.canvas2d(8,128),n=e.getContext("2d");if(n){const r=n.createLinearGradient(0,0,0,128);r.addColorStop(0,"rgba(255, 255, 255, 1)"),r.addColorStop(.25,"rgba(150, 150, 150, 1)"),r.addColorStop(1,"rgba(0, 0, 0, 1)"),n.fillStyle=r,n.fillRect(0,0,8,128)}const i=new fl(e);return i.colorSpace=gn,i}const Bi=330,mn=298,aa={x:0,z:225,heading:-2},Fi={x:0,z:281,halfWidth:56,from:262},ah=[{name:"Gull Ledge",x:-140,z:-20},{name:"Eastern Teeth",x:132,z:-150},{name:"Far Mark",x:-32,z:-262}];function cu(t){const e=new Sm(1,3),n=Yi(t),i=Array.from({length:6},()=>({x:n()*2-1,y:n()*2-1,z:n()*2-1,s:.15+n()*.25})),r=e.attributes.position,s=new I;for(let o=0;o<r.count;o+=1){s.fromBufferAttribute(r,o);let a=1;for(const l of i)a+=Math.max(0,s.x*l.x+s.y*l.y+s.z*l.z)*l.s;a+=Math.sin(s.x*7+t)*.05+Math.sin(s.z*9-t)*.05,s.multiplyScalar(a),s.y<-.2&&(s.y=-.2+(s.y+.2)*.4),r.setXYZ(o,s.x,s.y,s.z)}return e.computeVertexNormals(),e}function ER(t,e){const n=[],i=Yi(2024),r=t.quality!=="low";e.add(new my(6122620,659478,1.1));const s=new yc(11057360,1.25);s.position.set(-40,80,-60),s.castShadow=r;const o=t.quality==="high"?2048:1024;s.shadow.mapSize.set(o,o);const a=s.shadow.camera;a.left=-45,a.right=45,a.top=45,a.bottom=-45,a.near=10,a.far=220,s.shadow.bias=-8e-4,s.shadow.normalBias=.04,e.add(s,s.target);const l=new yc(14214399,0);l.position.set(60,120,-80),e.add(l,l.target);const u=new Iu(16758886,14,22,1.6);e.add(u);const c=vR(t),p=new _t({map:c,color:9080726,roughness:.82,metalness:.05,flatShading:!0}),f=[cu(1),cu(2),cu(3),cu(4)],m=new Ti({map:rl(t),color:13621468,transparent:!0,opacity:.35,depthWrite:!1,blending:Hi}),_=new hl(1,24).rotateX(-Math.PI/2),M=[],d=(ne,he,Oe)=>{if(Math.hypot(ne,he)>Bi-20-Oe||Math.abs(ne)<46&&he>150||he>mn-60&&Math.abs(ne)<100)return!1;for(const Me of ah)if(Math.hypot(Me.x-ne,Me.z-he)<24+Oe)return!1;for(const Me of n)if(Math.hypot(Me.x-ne,Me.z-he)<Me.r+Oe+6)return!1;return!0},h=(ne,he,Oe)=>{const Me=new Ve(f[Math.floor(i()*f.length)],p);Me.scale.set(Oe,Oe*(.7+i()*.9),Oe*(.8+i()*.4)),Me.rotation.y=i()*Math.PI*2,Me.position.set(ne,-.8,he),Me.castShadow=r,Me.receiveShadow=r,e.add(Me);const $e=new Ve(_,m);$e.scale.setScalar(Oe*2.1),$e.position.set(ne,.3,he),$e.renderOrder=2,e.add($e),M.push($e),n.push({x:ne,z:he,r:Oe*.92,wall:!1})};for(const ne of ah){const Oe=Math.floor(i()*5);for(let Me=0;Me<5;Me+=1){if(Me===Oe||Me===(Oe+2)%5)continue;const $e=Me/5*Math.PI*2+i()*.4,Je=30+i()*9;h(ne.x+Math.cos($e)*Je,ne.z+Math.sin($e)*Je,4+i()*3)}}let g=0;for(let ne=0;ne<900&&g<46;ne+=1){const he=i()*Math.PI*2,Oe=Math.sqrt(i())*(Bi-30),Me=Math.sin(he)*Oe,$e=Math.cos(he)*Oe,Je=3+i()*7;if(d(Me,$e,Je)&&(h(Me,$e,Je),g+=1,i()<.6)){const lt=Me+(i()-.5)*Je*3.2,k=$e+(i()-.5)*Je*3.2,ut=1.8+i()*2.5;d(lt,k,ut)&&h(lt,k,ut)}}const x=new _t({map:c,color:7304572,roughness:.9,flatShading:!0,side:vn}),y=.46,E=new Qt(Bi+18,Bi+34,70,140,10,!0,y,Math.PI*2-y*2);{const ne=E.attributes.position,he=new I;for(let Oe=0;Oe<ne.count;Oe+=1){he.fromBufferAttribute(ne,Oe);const Me=Math.atan2(he.x,he.z),Je=1+(Math.sin(Me*23)*4+Math.sin(Me*57+he.y*.2)*2.5+Math.sin(he.y*.3+Me*11)*3)/Bi;ne.setXYZ(Oe,he.x*Je,he.y+Math.sin(Me*7)*8,he.z*Je)}E.computeVertexNormals()}const T=new Ve(E,x);T.position.y=22,T.receiveShadow=r,e.add(T);const v=new Ve(new fn(340,10,140),new _t({map:MR(t),color:10134426,roughness:1}));v.position.set(0,-1.5,mn+70),v.receiveShadow=r,e.add(v);const S=_R(t),C=new _t({map:S,roughness:.85,color:10133670}),R=(ne,he,Oe,Me)=>{const $e=Math.hypot(Oe-ne,Me-he),Je=new fn(6,6,$e),lt=S.clone();lt.repeat.set($e/8,1),lt.needsUpdate=!0;const k=new Ve(Je,new _t({map:lt,roughness:.85,color:10133670}));k.position.set((ne+Oe)/2,.6,(he+Me)/2),k.rotation.y=Math.atan2(Oe-ne,Me-he),k.castShadow=r,k.receiveShadow=r,e.add(k);for(let ut=0;ut<=$e;ut+=4){const rt=ut/$e;n.push({x:ne+(Oe-ne)*rt,z:he+(Me-he)*rt,r:3.6,wall:!0})}};R(-80,mn,-80,255),R(-80,255,-14,255),R(80,mn,80,255),R(80,255,14,255);const P=new Ve(new fn(160,3,10),C);P.position.set(0,.6,mn+3),P.receiveShadow=r,e.add(P);const L=new Ve(new fn(6,.6,22),new _t({map:Ts(t,"#4a3826"),roughness:.9}));L.position.set(-30,1.4,mn-9),L.castShadow=r,e.add(L);for(let ne=0;ne<4;ne+=1){const he=new Ve(new Qt(.3,.3,5),L.material);he.position.set(-32.5+ne%2*5,-.5,mn-18+Math.floor(ne/2)*9),e.add(he)}const X=new jt,D=av(t);D.repeat.set(1,2);const B=new Ve(new Qt(2,2.8,16,20),new _t({map:D,roughness:.6}));B.position.y=11,B.castShadow=r;const W=new Ve(new Qt(3,3,.5,20),new _t({map:Qn(t,"#26292c",4),roughness:.5,metalness:.5}));W.position.y=19.2;const z=new Ve(new Qt(1.6,1.6,2.4,12),new _t({color:16769704,emissive:16762992,emissiveIntensity:3}));z.position.y=20.6;const G=new Ve(new yr(2,2,12),new _t({map:Qn(t,"#7a1e18",6),roughness:.5}));G.position.y=22.8,X.add(B,W,z,G);const O=new Ti({map:wR(t),color:16769184,transparent:!0,opacity:.05,blending:Hi,depthWrite:!1,side:es}),V=new jt;for(const ne of[1,-1]){const he=new Ve(new yr(4.5,110,20,1,!0).translate(0,-60,0).rotateZ(ne*Math.PI/2),O);V.add(he)}V.position.y=20.6,X.add(V);const $=new Iu(16765072,60,70,1.5);$.position.y=21,X.add($),X.position.set(14,0,255),e.add(X),n.push({x:14,z:255,r:4,wall:!0});const ue=new _t({map:yR(t),color:11577508,roughness:.55,metalness:.1}),Le=Qn(t,"#c8c2b6",12);for(let ne=0;ne<16;ne+=1){const he=7+i()*6,Oe=5+i()*6,Me=6+i()*4,$e=xR(t,100+ne),Je=new Ve(new fn(he,Oe,Me),new _t({map:Le,color:i()<.5?9275259:7042688,roughness:.9,emissive:16777215,emissiveMap:$e,emissiveIntensity:1.6})),lt=-140+ne*18+(i()-.5)*4,k=mn+16+i()*30+Math.abs(lt)*.12;Je.position.set(lt,3.5+Oe/2+Math.abs(lt)*.02,k),Je.rotation.y=(i()-.5)*.3,Je.castShadow=r,e.add(Je);const ut=new Ve(new yr(Math.max(he,Me)*.75,4,4).rotateY(Math.PI/4),ue);ut.position.set(lt,Je.position.y+Oe/2+2,k),ut.rotation.y=Je.rotation.y,ut.scale.set(he/Math.max(he,Me),1,Me/Math.max(he,Me)),ut.castShadow=r,e.add(ut)}const F=rl(t),le=av(t),ce=new _t({map:Qn(t,"#33363a",8),roughness:.5,metalness:.6}),ae=new _t({map:le,roughness:.55}),Q=ah.map(ne=>{const he=new jt,Oe=new Ve(new Qt(1.5,2.1,3.4,18),ae);Oe.position.y=.6,Oe.castShadow=r;const Me=new Ve(new xc(2.1,.25,8,20).rotateX(Math.PI/2),ce);Me.position.y=-.6,he.add(Oe,Me);for(let pt=0;pt<4;pt+=1){const Ae=pt/4*Math.PI*2,gt=new Ve(new Qt(.09,.09,3.6),ce);gt.position.set(Math.cos(Ae)*.9,4,Math.sin(Ae)*.9),gt.rotation.z=Math.cos(Ae)*-.18,gt.rotation.x=Math.sin(Ae)*.18,he.add(gt)}const $e=new Ve(new xc(.62,.08,6,16).rotateX(Math.PI/2),ce);$e.position.y=5.8,he.add($e);const Je=new _t({color:3352608,emissive:16729122,emissiveIntensity:.4,roughness:.3}),lt=new Ve(new ls(.55,16,10),Je);lt.position.y=5.3,he.add(lt);const k=new Iu(16761962,0,80,1.4);k.position.y=5.6,he.add(k);const ut=new vm(new Vc({map:F,color:16758880,transparent:!0,opacity:0,blending:Hi,depthWrite:!1}));ut.position.y=5.3,ut.scale.setScalar(9),he.add(ut);const rt=new Ve(new Qt(.7,2.4,90,12,1,!0),new Ti({color:16760944,transparent:!0,opacity:0,blending:Hi,depthWrite:!1,side:vn}));return rt.position.y=50,he.add(rt),he.position.set(ne.x,0,ne.z),e.add(he),n.push({x:ne.x,z:ne.z,r:2.2,wall:!1}),{name:ne.name,x:ne.x,z:ne.z,lit:!1,glow:0,group:he,lamp:Je,light:k,halo:ut,shaft:rt}}),de=t.quality==="low"?1200:t.quality==="medium"?2600:4e3,ge=new Float32Array(de*6),ee=new Float32Array(de*3);for(let ne=0;ne<de;ne+=1)ee[ne*3]=Math.random()*70-35,ee[ne*3+1]=Math.random()*40,ee[ne*3+2]=Math.random()*70-35;const Te=new Nt;Te.setAttribute("position",new gi(ge,3).setUsage(Ca));const Ne=new oy({color:10136251,transparent:!0,opacity:.32,depthWrite:!1}),Se=new Dw(Te,Ne);return Se.frustumCulled=!1,e.add(Se),{colliders:n,buoys:Q,moon:s,lightning:l,lantern:u,reset:()=>{for(const ne of Q)ne.lit=!1,ne.glow=0},update:(ne,he,Oe,Me,$e,Je,lt,k)=>{s.position.set(Me.x-40,80,Me.z-60),s.target.position.copy(Me),l.target.position.copy(Me),l.intensity=k*7,V.rotation.y=he*.9,O.opacity=.05+k*.02;for(const b of M){const w=jn(b.position.x,b.position.z,Oe);b.position.y=w+.25;const q=b.material;q instanceof Ti&&(q.opacity=.3+Math.sin(he*1.7)*.06)}m.opacity=.25+Math.max(0,Math.sin(he*1.3))*.2;for(const b of Q){const w=jn(b.x,b.z,Oe),q=jn(b.x+2,b.z,Oe)-w,ve=jn(b.x,b.z+2,Oe)-w;b.group.position.y=w-.4,b.group.rotation.z=-q*.35+Math.sin(he*1.3+b.x)*.05,b.group.rotation.x=ve*.35,b.lit&&(b.glow=Math.min(1,b.glow+ne*.8));const ie=.92+Math.sin(he*11+b.z)*.04+Math.sin(he*23)*.04;if(b.glow>0){b.lamp.emissive.setHex(16761962),b.lamp.emissiveIntensity=.4+b.glow*6*ie,b.light.intensity=b.glow*140*ie;const _e=b.halo.material;_e.opacity=b.glow*.9,b.halo.scale.setScalar(8+b.glow*6+Math.sin(he*3)*.5);const Ee=b.shaft.material;Ee instanceof Ti&&(Ee.opacity=b.glow*.07)}else{b.lamp.emissive.setHex(16724753),b.lamp.emissiveIntensity=.25+Math.max(0,Math.sin(he*2.2+b.x))*.9,b.light.intensity=0,b.halo.material.opacity=0;const _e=b.shaft.material;_e instanceof Ti&&(_e.opacity=0)}}const ut=26,rt=Je.x*9,pt=Je.y*9,Ae=$e.position.x,gt=$e.position.y,He=$e.position.z,Ze=Math.floor(de*Math.min(1,Math.max(.15,lt)));for(let b=0;b<de;b+=1){const w=b*6;if(b>=Ze){ge[w+1]=-500,ge[w+4]=-500;continue}const q=((ee[b*3+1]-he*ut)%40+40)%40,ve=((ee[b*3]+he*rt-Ae)%70+105)%70-35+Ae,ie=((ee[b*3+2]+he*pt-He)%70+105)%70-35+He,_e=gt-14+q;ge[w]=ve,ge[w+1]=_e,ge[w+2]=ie,ge[w+3]=ve-rt*.035,ge[w+4]=_e+ut*.035,ge[w+5]=ie-pt*.035}Te.attributes.position.needsUpdate=!0,Ne.opacity=.18+lt*.2+k*.3}}}const ci=-2.4,Ou=2.9;function zu(t){return 1.3*Math.pow(Math.max(0,Math.sin(Math.PI*(.27+.73*t))),.75)}function TR(t){return .7*Math.pow(Math.max(.05,Math.sin(Math.PI*(.2+.8*t))),.5)}function wc(t){return .55+.45*t*t*t}function AR(){const n=[],i=[],r=[];for(let l=0;l<=22;l+=1){const u=l/22,c=ci+(Ou-ci)*u,p=zu(u),f=TR(u),m=wc(u);for(let _=0;_<=14;_+=1){const M=-Math.PI/2+Math.PI*_/14;n.push(p*Math.sin(M),m-(m+f)*Math.pow(Math.cos(M),.8),c),i.push(u*3,_/14)}}const s=15;for(let l=0;l<22;l+=1)for(let u=0;u<14;u+=1){const c=l*s+u;r.push(c,c+s,c+1,c+1,c+s,c+s+1)}const o=n.length/3;n.push(0,wc(0)-.3,ci),i.push(0,.5);for(let l=0;l<14;l+=1)r.push(o,l+1,l);const a=new Nt;return a.setAttribute("position",new dt(n,3)),a.setAttribute("uv",new dt(i,2)),a.setIndex(r),a.computeVertexNormals(),a}function bR(t){const e=t.quality!=="low",n=new jt,i=new jt;n.add(i);const r=new Ve(AR(),new _t({map:Ts(t,"#24463d"),roughness:.6,side:vn}));r.castShadow=e,r.receiveShadow=e,i.add(r);const s=[];for(let ae=0;ae<=24;ae+=1){const Q=ae/24;s.push(new I(-zu(Q),wc(Q),ci+(Ou-ci)*Q))}for(let ae=24;ae>=0;ae-=1){const Q=ae/24;s.push(new I(zu(Q),wc(Q),ci+(Ou-ci)*Q))}const o=new _t({map:Qn(t,"#c9b48a",21),roughness:.5}),a=new Ve(new wm(new fy(s,!0),80,.06,5,!0),o);i.add(a);const l=new _t({map:Ts(t,"#8a6a44"),roughness:.8});for(const ae of[.9,-.5]){const Q=(ae-ci)/(Ou-ci),de=new Ve(new fn(zu(Q)*2-.1,.08,.4),l);de.position.set(0,.2,ae),de.castShadow=e,i.add(de)}const u=new _t({map:Qn(t,"#2f6070",22,!1),roughness:.15,metalness:.1,transparent:!0,opacity:.85}),c=new Ve(new hl(1,28).rotateX(-Math.PI/2),u);i.add(c);const p=new _t({map:Ts(t,"#b08a58"),roughness:.6}),f=new Ve(new Qt(.07,.1,6.6,8),p);f.position.set(0,3,1.1),f.castShadow=e,i.add(f);const m=new jt;m.position.set(0,1.05,1.1),i.add(m);const _=new Ve(new Qt(.055,.055,3.4,6).rotateX(Math.PI/2),p);_.position.z=-1.7,_.castShadow=e,m.add(_);const M=8,d=10,h=new Float32Array((M+1)*(d+1)*3),g=[],x=[];for(let ae=0;ae<=d;ae+=1)for(let Q=0;Q<=M;Q+=1)g.push(Q/M,ae/d);for(let ae=0;ae<d;ae+=1)for(let Q=0;Q<M;Q+=1){const de=ae*(M+1)+Q;x.push(de,de+1,de+M+1,de+1,de+M+2,de+M+1)}const y=new Nt;y.setAttribute("position",new gi(h,3).setUsage(Ca)),y.setAttribute("uv",new dt(g,2)),y.setIndex(x);const E=new Ve(y,new _t({map:Cy(t),roughness:.85,side:vn}));E.castShadow=e,E.frustumCulled=!1,m.add(E);const T=new jt;T.position.set(0,6.3,1.1);const v=new Ve(new Nt().setFromPoints([new I(0,.12,0),new I(0,-.12,0),new I(0,0,.9)]),new Ti({map:Qn(t,"#ff5533",23,!1),side:vn}));T.add(v),i.add(T);const S=new jt;S.position.set(0,.62,ci+.05);const C=new Ve(new fn(.07,.07,1.3),p);C.position.z=.6,S.add(C);const R=new Ve(new fn(.05,1.3,.5),p);R.position.set(0,-.6,-.2),S.add(R),i.add(S);const P=new _t({map:Qn(t,"#e0b020",24),roughness:.45}),L=new jt;L.position.set(.25,.25,-1.3);const X=new Ve(new _c(.3,.55,4,10),P);X.position.y=.55,X.castShadow=e;const D=new Ve(new ls(.2,12,8),new _t({map:Qn(t,"#d9a27c",25,!1),roughness:.7}));D.position.y=1.15;const B=new Ve(new yr(.34,.25,12),P);B.position.y=1.32,L.add(X,D,B);const W=new jt;W.position.set(-.3,.85,0);const z=new Ve(new _c(.08,.5,3,6),P);z.position.y=-.3,W.add(z);const G=new Ve(new Qt(.16,.12,.22,10),new _t({map:Qn(t,"#8b8f93",26),metalness:.6,roughness:.4}));G.position.y=-.62,W.add(G),L.add(W),i.add(L);const O=new qt;G.add(O);const V=new Ve(new Qt(.03,.03,.9),p);V.position.set(-.6,1,ci+.3),i.add(V);const $=new Ve(new fn(.2,.26,.2),new _t({color:16765578,emissive:16755268,emissiveIntensity:3}));$.position.set(-.6,1.55,ci+.3),i.add($);const ue=new qt;ue.position.set(-.6,1.9,ci+.6),i.add(ue);const Le=new I;let F=0,le=.4;const ce=(ae,Q)=>{const de=Math.sin(Q.windRelative)>=0?-1:1;le+=(Q.boom*de-le)*Math.min(1,ae*4),m.rotation.y=le+Math.sin(Q.time*18)*Q.luff*.05;const ge=Q.reefed?3.6:5.3,ee=(Q.fill*.75+.05)*(le>=0?-1:1);let Te=0;for(let Se=0;Se<=d;Se+=1){const Ie=Se/d;for(let je=0;je<=M;je+=1){const ne=je/M,he=1-Ie,Oe=-ne*3.3*he,Me=Ie*ge+.05,$e=Math.sin(Math.PI*Math.min(1,ne))*Math.sin(Math.PI*Math.min(.98,Ie*.9+.05))*he,Je=Math.sin(Q.time*26+ne*9+Ie*4)*Q.luff*.32*ne*he;Le.set(ee*$e+Je,Me,Oe),h[Te]=Le.x,h[Te+1]=Le.y,h[Te+2]=Le.z,Te+=3}}y.attributes.position.needsUpdate=!0,y.computeVertexNormals(),T.rotation.y=Q.windRelative+Math.sin(Q.time*14)*.15,S.rotation.y=-Q.rudder*.5;const Ne=-.35+Q.water*.82;c.position.set(Math.sin(Q.time*2.1)*.05,Ne,.2),c.scale.set(.55+Q.water*.6,1,1.3+Q.water*1.2),c.rotation.z=Math.sin(Q.time*2.6)*.05*(.3+Q.water),c.visible=Q.water>.02,Q.bailing?F+=ae*7:F*=Math.max(0,1-ae*6),W.rotation.x=Q.bailing?-.6+Math.sin(F)*1.3:-.25+Q.rudder*.2,W.rotation.z=Q.bailing?.5+Math.cos(F)*.4:.1,X.rotation.x=Q.bailing?.35+Math.sin(F)*.15:.05,L.rotation.y=Q.bailing?-1.1:0,P.emissive.setRGB(Q.hurt*.5,Q.hurt*.1,0)};return ce(0,{time:0,boom:.4,fill:.5,luff:0,reefed:!1,water:0,bailing:!1,rudder:0,windRelative:1,hurt:0}),{group:n,tilt:i,lantern:ue,bucket:O,update:ce}}function lv(t){const e=new Nt,n=t,i=[0,0,.18,n*1.1,.02,-.1,n*.05,0,-.18,n*1.1,.02,-.1,n*1.75,.04,-.42,n*.05,0,-.18],r=[0,0,.62,.2,0,1,.62,.2,1,.9,0,1];return e.setAttribute("position",new dt(i,3)),e.setAttribute("uv",new dt(r,2)),e.computeVertexNormals(),e}function RR(t,e,n){const i=t.quality!=="low",r=new _t({map:SR(t),roughness:.8,side:vn}),s=new _t({map:Qn(t,"#e4e6e8",41,!1),roughness:.7}),o=new _t({map:Qn(t,"#e0a020",42,!1),roughness:.5}),a=new ls(.22,10,6).scale(1,.85,2.4),l=new yr(.05,.22,6).rotateX(Math.PI/2),u=new yr(.14,.4,4).rotateX(-Math.PI/2).scale(1,.25,1),c=lv(1),p=lv(-1),f=[],m=t.quality==="low"?7:t.quality==="medium"?11:15;for(let B=0;B<m;B+=1){const W=new jt,z=new Ve(a,s),G=new Ve(l,o);G.position.set(0,.04,.62);const O=new Ve(u,s);O.position.set(0,0,-.62);const V=new Ve(c,r),$=new Ve(p,r);V.position.set(.1,.06,.05),$.position.set(-.1,.06,.05),z.castShadow=i,V.castShadow=i,$.castShadow=i,W.add(z,G,O,V,$),W.scale.setScalar(1.6),e.add(W);const ue=B<m-4;f.push({group:W,left:V,right:$,harbour:ue,cx:ue?(B%3-1)*45+(Math.random()-.5)*20:0,cz:ue?mn-30+(Math.random()-.5)*30:0,radius:ue?14+Math.random()*24:10+Math.random()*10,height:ue?12+Math.random()*18:9+Math.random()*7,speed:(.25+Math.random()*.25)*(Math.random()<.5?1:-1),phase:Math.random()*Math.PI*2,flap:Math.random()*10,glide:Math.random()*3})}const _=[],M=["#3b5f7a","#7a2f26","#2f5a3d","#6b5a2a"],d=new _t({map:Ts(t,"#6a5034"),roughness:.85}),h=new _t({map:Qn(t,"#d9d3c4",43),roughness:.7,emissive:0}),g=new _t({map:Cy(t),color:10123866,roughness:.9});[{x:-46,z:mn-8,heading:.1},{x:-32,z:mn-10,heading:-.15},{x:Fi.halfWidth-12,z:mn-9,heading:.2},{x:Fi.halfWidth-28,z:mn-7,heading:-.05}].forEach((B,W)=>{const z=new jt,G=new _t({map:Ts(t,M[W]),roughness:.65}),O=new Ve(new Qt(1.6,1.1,7.5,12,1,!1).rotateX(Math.PI/2).scale(1,.6,1),G);O.position.y=.2;const V=new Ve(new yr(1.6,2.2,12).rotateX(Math.PI/2).scale(1,.6,1),G);V.position.set(0,.2,4.85);const $=new Ve(new fn(2.6,.15,7),d);$.position.y=1.15;const ue=new Ve(new fn(1.8,1.4,2),h);ue.position.set(0,1.9,-1.4);const Le=new Ve(new Qt(.07,.09,6,6),d);Le.position.set(0,4,1.2);const F=new Ve(new Qt(.22,.22,3.2,8).rotateX(Math.PI/2),g);F.position.set(0,2.1,-.3);for(const le of[O,V,ue,Le])le.castShadow=i,le.receiveShadow=i;z.add(O,V,$,ue,Le,F),z.position.set(B.x,0,B.z),z.rotation.y=B.heading,e.add(z),_.push({group:z,x:B.x,z:B.z,heading:B.heading,seed:W*1.7})});const y=new Ti({color:15265535,transparent:!0,opacity:0,blending:Hi,depthWrite:!1,fog:!1,side:vn}),E=new Vc({map:rl(t),color:10467071,transparent:!0,opacity:0,blending:Hi,depthWrite:!1,fog:!1}),T=[],v=new vm(E);v.scale.set(260,160,1),e.add(v);const S=(B,W,z,G)=>{const O=[],V=(ue,Le,F,le,ce,ae,Q,de,ge)=>{let ee=ue,Te=Le,Ne=F;for(let Se=1;Se<=Q;Se+=1){const Ie=Se/Q,je=(1-Ie*.3)*z*.06,ne=ue+(le-ue)*Ie+(Se===Q?0:(Math.random()-.5)*je),he=Le+(ce-Le)*Ie,Oe=F+(ae-F)*Ie+(Se===Q?0:(Math.random()-.5)*je),Me=de*(1-Ie*.5);if(O.push(ee-Me,Te,Ne,ne-Me,he,Oe,ne+Me,he,Oe,ee-Me,Te,Ne,ne+Me,he,Oe,ee+Me,Te,Ne),O.push(ee,Te,Ne-Me,ne,he,Oe-Me,ne,he,Oe+Me,ee,Te,Ne-Me,ne,he,Oe+Me,ee,Te,Ne+Me),ge&&Se>2&&Se<Q-2&&Math.random()<.25){const $e=z*(.15+Math.random()*.2);V(ne,he,Oe,ne+(Math.random()-.5)*$e,he-$e,Oe+(Math.random()-.5)*$e,5,de*.45,!1)}ee=ne,Te=he,Ne=Oe}};V(B+(Math.random()-.5)*40,z,W+(Math.random()-.5)*40,B,0,W,16,G,!0);const $=new Nt;return $.setAttribute("position",new dt(O,3)),$};for(let B=0;B<3;B+=1){const W=new Ve(new Nt,y.clone());W.frustumCulled=!1,W.visible=!1,e.add(W),T.push({mesh:W,life:0,power:0})}let C=0;const R=new Ti({map:rl(t),color:0,transparent:!0,opacity:.55,depthWrite:!1}),P=new Ve(new ko(1,1).rotateX(-Math.PI/2),R);return P.scale.set(4.2,1,8.5),P.renderOrder=1,e.add(P),{strike:(B,W,z)=>{const G=T[C];C=(C+1)%T.length;const O=Math.random()*Math.PI*2,V=420-B*250,$=W+Math.sin(O)*V,ue=z+Math.cos(O)*V;G.mesh.geometry.dispose(),G.mesh.geometry=S($,ue,220+Math.random()*60,1.4+B*1.6),G.mesh.visible=!0,G.life=n?.5:.45+Math.random()*.2,G.power=n?.35:1,v.position.set($,70,ue),E.opacity=G.power*.5},update:(B,W,z,G,O,V,$,ue,Le)=>{for(const F of f){F.phase+=F.speed*B*(F.harbour?1:1.6);let le,ce,ae;if(F.harbour)le=F.cx+Math.cos(F.phase)*F.radius,ce=F.cz+Math.sin(F.phase)*F.radius*.7,ae=F.height+Math.sin(F.phase*2+F.flap)*2;else{const Se=14+F.radius;le=G-Math.sin(V)*Se+Math.cos(F.phase)*F.radius+$*6,ce=O-Math.cos(V)*Se+Math.sin(F.phase*.7)*F.radius+ue*6,ae=F.height+Math.sin(F.phase*1.3)*1.5}const Q=F.group.position,de=le-Q.x,ge=ce-Q.z,ee=F.harbour?1:Math.min(1,B*1.5);if(Q.set(Q.x+de*ee,ae,Q.z+ge*ee),Math.abs(de)+Math.abs(ge)>1e-4){let Ie=Math.atan2(de,ge)-F.group.rotation.y;for(;Ie>Math.PI;)Ie-=Math.PI*2;for(;Ie<-Math.PI;)Ie+=Math.PI*2;F.group.rotation.y+=Ie*Math.min(1,B*4),F.group.rotation.z=lw.clamp(-Ie*2,-.6,.6)+Math.sin(W*3+F.flap)*.08}F.glide-=B,F.glide<-1.4&&(F.glide=1+Math.random()*3);const Te=F.glide<0;F.flap+=B*(Te?11:0);const Ne=Te?Math.sin(F.flap)*.7:.12+Math.sin(W*2+F.phase)*.06;F.left.rotation.z=Ne,F.right.rotation.z=-Ne}for(const F of _){const le=jn(F.x,F.z,z)*.35;F.group.position.y=le-.3,F.group.rotation.set(Math.sin(W*.9+F.seed)*.05,F.heading+Math.sin(W*.3+F.seed)*.08,Math.sin(W*1.2+F.seed*2)*.07)}for(const F of T){if(!F.mesh.visible)continue;if(F.life-=B,F.life<=0){F.mesh.visible=!1;continue}const le=F.mesh.material,ce=n||Math.sin(F.life*60)>-.3?1:.35;le instanceof Ti&&(le.opacity=Math.min(1,F.life*3)*F.power*ce)}E.opacity=Math.max(0,E.opacity-B*1.2),P.position.set(G+.6,jn(G,O,z)+.08,O+.6),P.rotation.y=V,R.opacity=.5-Le*.2},gullDistance:(B,W)=>{let z=1/0;for(const G of f)z=Math.min(z,Math.hypot(G.group.position.x-B,G.group.position.z-W));return z}}}function lh(t,e,n){return t?{l:t.left,t:t.top,r:t.right,b:t.bottom}:{l:e,t:n,r:e,b:n}}let uv=null,fu=null;function CR(t){if(fu&&t===uv)return fu;const{width:e,height:n,inset:i,free:r}=t,s=e-i.right,o=lh(t.objective,i.left,i.top),a=lh(t.pause,s,i.top),l=lh(t.actions,s,n-i.bottom);let u=s;for(const p of[t.pause,t.counters])p&&p.top+p.bottom<n&&p.left>o.r&&(u=Math.min(u,p.left));const c=t.shape==="upright";return uv=t,fu={shape:c?"upright":t.shape==="short"?"side":"wide",touch:t.touch,objective:o,pause:a,buttons:l,clear:{l:r.left+(c?12:20),t:r.top+8,r:r.right-(r.right<s?8:12),b:r.bottom-8},slot:{l:o.r+8,t:i.top+8,r:u-8,b:Math.max(i.top+8,r.top)},tight:!c&&t.shape==="short"&&r.bottom-r.top<150},fu}const dn=new I,uh=new I,Py="600 12px system-ui, -apple-system, Segoe UI, sans-serif",Dr=[];function PR(t){const e=t.getContext("2d");e&&e.clearRect(0,0,t.width,t.height)}function LR(t,e,n){const i=t.getContext("2d");if(!i)return;const r=t.width,s=t.height;i.clearRect(0,0,r,s);const o=i.createRadialGradient(r/2,s/2,Math.min(r,s)*.35,r/2,s/2,Math.hypot(r,s)*.56);o.addColorStop(0,"rgba(0, 0, 0, 0)"),o.addColorStop(1,"rgba(0, 0, 0, 0.5)"),i.fillStyle=o,i.fillRect(0,0,r,s);const a=Math.max(0,.55-n.health)/.55,l=n.reducedMotion?.8:.7+.3*Math.sin(n.time*5),u=Math.min(.75,a*.4*l+(n.reducedMotion?0:n.hurt*.5));if(u>.01){const P=i.createRadialGradient(r/2,s/2,Math.min(r,s)*.3,r/2,s/2,Math.hypot(r,s)*.55);P.addColorStop(0,"rgba(190, 30, 20, 0)"),P.addColorStop(1,`rgba(190, 30, 20, ${u.toFixed(3)})`),i.fillStyle=P,i.fillRect(0,0,r,s)}const c=n.camera;c.getWorldDirection(uh);const p=Math.atan2(uh.x,-uh.z),f=CR(e),m=f.shape!=="wide";let _=Math.min(360,r*.5),M=r/2,d=18,h=0,g=r,x=0,y=s;if(m){const P=f.slot.r-f.slot.l;f.shape==="side"&&P>=150?(_=Math.min(360,P),M=(f.slot.l+f.slot.r)/2,d=f.slot.t+10,x=f.clear.t):(_=Math.min(360,f.clear.r-f.clear.l),M=(f.clear.l+f.clear.r)/2,d=f.clear.t+10,x=d+24),g=f.shape==="side"?f.clear.r:r,y=Math.max(x+60,f.clear.b)}i.font=Py,i.textAlign="center",i.textBaseline="middle",i.fillStyle="rgba(8, 12, 20, 0.45)",i.fillRect(M-_/2,d-10,_,20);const E=Math.PI*.6,T=P=>{let L=P-p;for(;L>Math.PI;)L-=Math.PI*2;for(;L<-Math.PI;)L+=Math.PI*2;return Math.abs(L)>E?null:M+L/E*(_/2-8)},v=[["N",0],["E",Math.PI/2],["S",Math.PI],["W",-Math.PI/2]];for(const[P,L]of v){const X=T(L);X!==null&&(i.fillStyle=P==="N"?"rgba(255, 230, 190, 0.95)":"rgba(210, 220, 240, 0.6)",i.fillText(P,X,d))}for(let P=0;P<8;P+=1){const L=T(P/8*Math.PI*2+Math.PI/8);L!==null&&(i.fillStyle="rgba(210, 220, 240, 0.3)",i.fillRect(L-.5,d-4,1,8))}i.fillStyle="rgba(255, 230, 190, 0.9)",i.beginPath(),i.moveTo(M,d+15),i.lineTo(M-5,d+21),i.lineTo(M+5,d+21),i.closePath(),i.fill(),m&&(g=Math.min(g,f.clear.r-Ly(f,m)*2-8));const S=m?34:46;Dr.length=0;const C=Math.tan(c.fov*Math.PI/360);if(m)for(const P of n.markers){if(Math.hypot(P.x-n.playerX,P.z-n.playerZ)<6||(dn.set(P.x,P.y,P.z).applyMatrix4(c.matrixWorldInverse),dn.z>=-.1))continue;const L=r/2+dn.x/(-dn.z*C*c.aspect)*(r/2),X=s/2-dn.y/(-dn.z*C)*(s/2);L>h+S&&L<g-S&&X>x+12&&X<y-26&&Dr.push(L,X+9,24,16)}const R=(P,L,X,D)=>{for(let B=0;B<Dr.length;B+=4)if(Math.abs(Dr[B]-P)<Dr[B+2]+X&&Math.abs(Dr[B+1]-L)<Dr[B+3]+D)return!0;return!1};for(const P of n.markers){const L=Math.hypot(P.x-n.playerX,P.z-n.playerZ),X=Math.atan2(P.x-c.position.x,-(P.z-c.position.z)),D=T(X);i.fillStyle=P.color,D!==null&&(i.beginPath(),i.arc(D,d+6,3,0,Math.PI*2),i.fill()),dn.set(P.x,P.y,P.z).applyMatrix4(c.matrixWorldInverse);const B=-dn.z;let W=0,z=0,G=!1;if(B>.1&&(W=r/2+dn.x/(B*C*c.aspect)*(r/2),z=s/2-dn.y/(B*C)*(s/2),G=m?W>h+S&&W<g-S&&z>x+12&&z<y-26:W>S&&W<r-S&&z>S+30&&z<s-S),L<6)continue;const O=P.urgent&&!n.reducedMotion?1+.15*Math.sin(n.time*6):1;if(G){const V=6*O;i.globalAlpha=Math.min(1,.35+L/40),i.beginPath(),i.moveTo(W,z-V),i.lineTo(W+V,z),i.lineTo(W,z+V),i.lineTo(W-V,z),i.closePath(),i.fill(),i.fillStyle="rgba(240, 236, 226, 0.9)",i.fillText(P.label&&!m?`${P.label}  ${Math.round(L)} m`:`${Math.round(L)} m`,W,z+V+11),i.globalAlpha=1}else{let V=dn.x,$=-dn.y;B<=.1&&($=Math.abs($)+Math.abs(dn.z)*.5+.001,Math.abs(V)<.001&&(V=.001));const ue=Math.atan2($,V),Le=m?(g-h)/2-S:r/2-S,F=m?Math.max(20,(y-x)/2-18):s/2-S-10,le=1/Math.max(Math.abs(Math.cos(ue))/Le,Math.abs(Math.sin(ue))/F);let ce=(m?(h+g)/2:r/2)+Math.cos(ue)*le,ae=m?(x+y)/2+Math.sin(ue)*le:Math.min(s-124,s/2+10+Math.sin(ue)*le);!m&&f.touch&&ce>f.buttons.l-30&&ae>f.buttons.t-24&&ae<f.buttons.b+24&&(ce=f.buttons.l-30);const Q=`${Math.round(L)} m`,de=ce-Math.cos(ue)*26,ge=-Math.sin(ue)*20;let ee=!0;if(m){const Te=i.measureText(Q).width/2+3;ee=!1;for(let Ne=0;Ne<28&&!ee;Ne+=1)for(const Se of Ne===0?[1]:[1,-1]){const Ie=ae+Se*Ne*8;if(!(Ie<x+10||Ie>y-10)&&!(R(ce,Ie,13,10)||R(de,Ie+ge,Te,9))){ae=Ie,ee=!0;break}}ee&&Dr.push(ce,ae,13,10,de,ae+ge,Te,9)}i.save(),i.translate(ce,ae),i.rotate(ue),i.beginPath(),i.moveTo(11*O,0),i.lineTo(-6,-7*O),i.lineTo(-2,0),i.lineTo(-6,7*O),i.closePath(),i.fill(),i.restore(),i.fillStyle="rgba(240, 236, 226, 0.85)",ee&&i.fillText(Q,de,ae+ge)}}if(NR(i,f,m,x,n),n.channel){dn.set(n.channel.x,n.channel.y,n.channel.z).applyMatrix4(c.matrixWorldInverse);const P=-dn.z;if(P>.1){const L=r/2+dn.x/(P*C*c.aspect)*(r/2),X=s/2-dn.y/(P*C)*(s/2);i.lineWidth=5,i.lineCap="round",i.strokeStyle="rgba(10, 14, 22, 0.6)",i.beginPath(),i.arc(L,X,20,0,Math.PI*2),i.stroke(),i.strokeStyle="rgba(255, 190, 110, 0.95)",i.beginPath(),i.arc(L,X,20,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,n.channel.progress)),i.stroke()}}}function Ly(t,e){return e?t.tight?30:40:58}function NR(t,e,n,i,r){const s=r.gauge,o=Ly(e,n),a=e.clear.r-o-6,l=n?Math.max(e.clear.t,i)+o+8:e.clear.b-o-30;if(l-o<e.clear.t||a-o<e.clear.l)return;t.save(),t.fillStyle="rgba(8, 12, 20, 0.55)",t.beginPath(),t.arc(a,l,o,0,Math.PI*2),t.fill(),t.strokeStyle="rgba(210, 220, 240, 0.25)",t.lineWidth=1,t.stroke();const u=(x,y)=>[a+Math.sin(x)*y,l-Math.cos(x)*y];t.fillStyle="rgba(255, 90, 60, 0.16)",t.beginPath(),t.moveTo(a,l),t.arc(a,l,o-3,s.windFrom-.7-Math.PI/2,s.windFrom+.7-Math.PI/2),t.closePath(),t.fill(),t.fillStyle="rgba(240, 236, 226, 0.85)",t.beginPath(),t.moveTo(a,l-o*.42),t.quadraticCurveTo(a+o*.2,l-o*.05,a+o*.13,l+o*.32),t.lineTo(a-o*.13,l+o*.32),t.quadraticCurveTo(a-o*.2,l-o*.05,a,l-o*.42),t.fill();const c=Math.sin(s.windFrom)>=0?-1:1,p=l-o*.18;if(!s.irons){t.strokeStyle="rgba(120, 230, 150, 0.55)",t.lineWidth=o*.22,t.beginPath();const x=Math.PI/2-c*s.best;t.arc(a,p,o*.55,x-.2,x+.2),t.stroke()}t.strokeStyle="rgba(230, 160, 90, 1)",t.lineWidth=3,t.lineCap="round",t.beginPath(),t.moveTo(a,p),t.lineTo(a+c*Math.sin(s.boom)*o*.62,p+Math.cos(s.boom)*o*.62),t.stroke();const[f,m]=u(s.windFrom,o-2),[_,M]=u(s.windFrom,o*.55);t.strokeStyle=s.gust?"rgba(255, 220, 120, 1)":"rgba(170, 210, 255, 0.95)",t.lineWidth=2+Math.min(1.5,s.wind)*2,t.beginPath(),t.moveTo(f,m),t.lineTo(_,M),t.stroke();const d=Math.atan2(M-m,_-f);t.fillStyle=t.strokeStyle,t.beginPath(),t.moveTo(_+Math.cos(d)*6,M+Math.sin(d)*6),t.lineTo(_+Math.cos(d+2.4)*8,M+Math.sin(d+2.4)*8),t.lineTo(_+Math.cos(d-2.4)*8,M+Math.sin(d-2.4)*8),t.fill(),s.seaFrom!==null&&(t.strokeStyle=s.surf?"rgba(120, 240, 160, 1)":"rgba(235, 245, 255, 0.95)",t.lineWidth=s.surf?7:5,t.beginPath(),t.arc(a,l,o+4,s.seaFrom-.35-Math.PI/2,s.seaFrom+.35-Math.PI/2),t.stroke());let h="Sail drawing";s.irons?h="Too close to the wind":s.boom>s.best+.22?h="Haul in":s.boom<s.best-.22&&(h="Ease out"),s.reefed&&(h+=", reefed"),s.surf&&(h="Sea astern: Surf now"),s.surfing&&(h="Surfing"),t.font=Py,t.textAlign="center",t.textBaseline="middle";const g=l+o+12;if(g+8<e.clear.b){const x=t.measureText(h).width+12;t.fillStyle="rgba(8, 12, 20, 0.6)",t.fillRect(Math.min(a-x/2,e.clear.r-x),g-9,x,18),t.fillStyle=s.irons?"rgba(255, 150, 120, 1)":h.startsWith("Sail")||s.surf||s.surfing?"rgba(150, 240, 170, 1)":"rgba(255, 225, 170, 1)",t.fillText(h,Math.min(a,e.clear.r-x/2),g)}t.restore()}const DR=`
attribute float aSize;
attribute vec4 aColor;
uniform float uScale;
varying vec4 vColor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float haze = exp(-0.00055 * mv.z * mv.z);
  vColor = vec4(aColor.rgb, aColor.a * haze);
  gl_PointSize = min(aSize * uScale / max(0.1, -mv.z), uScale * 0.032);
  gl_Position = projectionMatrix * mv;
}`,IR=`
varying vec4 vColor;
void main() {
  vec2 p = gl_PointCoord - 0.5;
  float d = length(p) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,ho=class ho{constructor(e){this.count=0,this.geometry=new Nt,this.capacity=e,this.data=new Float32Array(e*ho.STRIDE),this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*4),this.sizes=new Float32Array(e),this.geometry.setAttribute("position",new gi(this.positions,3).setUsage(Ca)),this.geometry.setAttribute("aColor",new gi(this.colors,4).setUsage(Ca)),this.geometry.setAttribute("aSize",new gi(this.sizes,1).setUsage(Ca)),this.material=new xn({vertexShader:DR,fragmentShader:IR,uniforms:{uScale:{value:600}},blending:Hi,depthWrite:!1,transparent:!0}),this.points=new Uw(this.geometry,this.material),this.points.frustumCulled=!1,this.points.renderOrder=5,this.geometry.setDrawRange(0,0)}emit(e){if(this.count>=this.capacity)return;const n=this.count*ho.STRIDE,i=this.data;i[n]=e.x,i[n+1]=e.y,i[n+2]=e.z,i[n+3]=e.vx,i[n+4]=e.vy,i[n+5]=e.vz,i[n+6]=e.life,i[n+7]=e.life,i[n+8]=e.size,i[n+9]=e.r,i[n+10]=e.g,i[n+11]=e.b,i[n+12]=e.lift??0,i[n+13]=e.drag??0,this.count+=1}burst(e,n,i,r,s,o,a,l,u,c,p=0){for(let f=0;f<r;f+=1){const m=Math.random()*Math.PI*2,_=Math.random()*2-1,M=Math.sqrt(1-_*_),d=s*(.35+Math.random()*.65);this.emit({x:e,y:n,z:i,vx:Math.cos(m)*M*d,vy:_*d*.6+s*.2,vz:Math.sin(m)*M*d,life:o*(.5+Math.random()*.5),size:a*(.6+Math.random()*.8),r:l,g:u,b:c,lift:p,drag:1.6})}}clear(){this.count=0,this.geometry.setDrawRange(0,0)}update(e,n,i){const r=this.data,s=ho.STRIDE;let o=0;for(;o<this.count;){const a=o*s;if(r[a+6]-=e,r[a+6]<=0){this.count-=1;const p=this.count*s;if(p!==a)for(let f=0;f<s;f+=1)r[a+f]=r[p+f];continue}const l=Math.max(0,1-r[a+13]*e);r[a+3]*=l,r[a+4]=r[a+4]*l+r[a+12]*e,r[a+5]*=l,r[a]+=r[a+3]*e,r[a+1]+=r[a+4]*e,r[a+2]+=r[a+5]*e;const u=r[a+6]/r[a+7],c=Math.min(1,u*2.5)*Math.min(1,(1-u)*8);this.positions[o*3]=r[a],this.positions[o*3+1]=r[a+1],this.positions[o*3+2]=r[a+2],this.colors[o*4]=r[a+9],this.colors[o*4+1]=r[a+10],this.colors[o*4+2]=r[a+11],this.colors[o*4+3]=c,this.sizes[o]=r[a+8]*(.6+.4*u),o+=1}this.geometry.setDrawRange(0,this.count),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.material.uniforms.uScale.value=n/(2*Math.tan(i*Math.PI/360))}};ho.STRIDE=14;let tp=ho;const UR=`
uniform float uTime;
uniform float uSeed;
varying vec2 vUv;
varying float vRim;
void main() {
  vUv = uv;
  vec3 p = position;
  float k = p.y / 60.0;
  p.x += sin(p.y * 0.06 + uTime * 0.9 + uSeed) * k * 7.0;
  p.z += cos(p.y * 0.05 + uTime * 0.7 + uSeed) * k * 5.0;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vec3 n = normalize(normalMatrix * normal);
  vRim = 1.0 - abs(dot(n, normalize(-mv.xyz)));
  gl_Position = projectionMatrix * mv;
}`,FR=`
uniform float uTime;
uniform float uFlash;
uniform float uFade;
varying vec2 vUv;
varying float vRim;
float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 15731.743); }
void main() {
  float spin = vUv.x * 18.0 + vUv.y * 9.0 - uTime * 3.5;
  float streak = 0.5 + 0.5 * sin(spin) * sin(spin * 0.37 + 1.3);
  float grain = hash(floor(vec2(vUv.x * 60.0 + uTime * 8.0, vUv.y * 40.0)));
  float body = (0.35 + streak * 0.5 + grain * 0.15) * (0.4 + vRim * 0.6);
  float ends = smoothstep(0.0, 0.08, vUv.y) * smoothstep(1.0, 0.75, vUv.y);
  vec3 col = mix(vec3(0.22, 0.26, 0.3), vec3(0.62, 0.68, 0.72), streak) * (1.0 + uFlash * 2.5);
  gl_FragColor = vec4(col, body * ends * 0.75 * uFade);
  #include <colorspace_fragment>
}`,np=48,ip=9;class OR{constructor(e){this.list=[],this.scene=e,this.geometry=new Qt(10,1.8,62,28,24,!0).translate(0,30,0),this.cloud=new ls(1,20,10),this.cloudMaterial=new _t({color:1711910,roughness:1,transparent:!0,opacity:.85,depthWrite:!1})}spawn(e,n){const i=Math.random()*100,r=new xn({vertexShader:UR,fragmentShader:FR,uniforms:{uTime:{value:0},uSeed:{value:i},uFlash:{value:0},uFade:{value:0}},transparent:!0,depthWrite:!1,side:vn}),s=new jt,o=new Ve(this.geometry,r);o.frustumCulled=!1;const a=new Ve(this.cloud,this.cloudMaterial);a.scale.set(22,5,22),a.position.y=60,s.add(o,a),s.position.set(e,0,n),s.scale.setScalar(.01),this.scene.add(s),this.list.push({x:e,z:n,vx:0,vz:0,grown:0,group:s,material:r,seed:i})}clear(){for(const e of this.list)this.scene.remove(e.group),e.material.dispose();this.list.length=0}update(e,n,i,r,s,o,a,l){for(const u of this.list){u.grown=Math.min(1,u.grown+e*.25);const c=n*.13+u.seed;let p=i*2.2+Math.sin(c)*3.2,f=r*2.2+Math.cos(c*1.3)*3.2;const m=s-u.x,_=o-u.z,M=Math.hypot(m,_)||1;M<140&&(p+=m/M*a*3,f+=_/M*a*3);const d=Math.hypot(u.x,u.z);d>Bi-50&&(p-=u.x/d*8,f-=u.z/d*8),u.z>170&&(f-=8),u.vx+=(p-u.vx)*Math.min(1,e*.6),u.vz+=(f-u.vz)*Math.min(1,e*.6),u.x+=u.vx*e,u.z+=u.vz*e,u.group.position.set(u.x,0,u.z),u.group.scale.setScalar(.2+u.grown*.8),u.group.rotation.y=n*.6+u.seed,u.material.uniforms.uTime.value=n+u.seed,u.material.uniforms.uFlash.value=l,u.material.uniforms.uFade.value=u.grown}}pull(e,n,i){i.set(0,0);let r=0;for(const s of this.list){const o=s.x-e,a=s.z-n,l=Math.hypot(o,a)||.001;if(l>np)continue;const u=(1-l/np)*s.grown;i.x+=o/l*u*7+-a/l*u*5,i.y+=a/l*u*7+o/l*u*5,l<ip&&(r=Math.max(r,(1-l/ip)*s.grown))}return r}nearest(e,n){let i=1/0;for(const r of this.list)i=Math.min(i,Math.hypot(r.x-e,r.z-n));return i}}const zR=4.6;class kR{constructor(e,n){this.list=[],this.lost=[],this.scene=n,this.lights=e.quality!=="low",this.box=new fn(1.8,1.2,1.3),this.band=new fn(1.86,.22,1.36),this.pole=new Qt(.05,.05,1.6,6).translate(0,.8,0),this.bulb=new ls(.16,10,8),this.boxMaterial=new _t({map:Ts(e,"#7a5a34"),roughness:.85}),this.bandMaterial=new _t({map:Qn(e,"#d8642a",31),roughness:.5,emissive:3805188}),this.strobeMaterial=new _t({color:12576511,emissive:10475775,emissiveIntensity:4}),this.haloMaterial=new Vc({map:rl(e),color:10475775,transparent:!0,depthWrite:!1,blending:Hi,opacity:.8})}build(){const e=new jt,n=new Ve(this.box,this.boxMaterial);n.castShadow=!0;const i=new Ve(this.band,this.bandMaterial);i.position.y=.25;const r=new Ve(this.band,this.bandMaterial);r.position.y=-.25;const s=new Ve(this.pole,this.bandMaterial);s.position.set(.6,.6,0);const o=new Ve(this.bulb,this.strobeMaterial);o.position.set(.6,2.25,0);const a=new vm(this.haloMaterial.clone());a.position.copy(o.position),a.scale.setScalar(4);const l=new Iu(10475775,0,18,2);return l.position.copy(o.position),e.add(n,i,r,s,o,a),this.lights&&e.add(l),this.scene.add(e),{x:0,z:0,vx:0,vz:0,alive:!1,back:-1,grown:0,seed:Math.random()*100,group:e,halo:a,lamp:l}}reset(e,n){for(;this.list.length<e;)this.list.push(this.build());const i=new De;for(let r=0;r<this.list.length;r+=1){const s=this.list[r];s.alive=!1,s.back=-1,s.group.visible=!1,r<e&&n(i)&&this.appear(s,i.x,i.y)}}appear(e,n,i){e.x=n,e.z=i,e.vx=0,e.vz=0,e.alive=!0,e.back=-1,e.grown=0,e.group.visible=!0}remove(e,n){e.alive=!1,e.back=n,e.group.visible=!1}update(e,n,i,r,s,o,a,l){this.lost.length=0;const u=new De;for(const c of this.list){if(!c.alive){c.back>0&&(c.back-=e,c.back<=0&&l(u)?this.appear(c,u.x,u.y):c.back<=0&&(c.back=5));continue}c.grown=Math.min(1,c.grown+e);let p=r*.9,f=s*.9,m=!1;for(const x of o){const y=x.x-c.x,E=x.z-c.z,T=Math.hypot(y,E)||.001,v=np*1.3;if(T>v)continue;const S=(1-T/v)*x.grown;p+=y/T*S*9+-E/T*S*6,f+=E/T*S*9+y/T*S*6,T<ip*.6&&x.grown>.5&&(m=!0)}if(m){this.lost.push({x:c.x,z:c.z}),this.remove(c,22);continue}c.vx+=(p-c.vx)*Math.min(1,e*.8),c.vz+=(f-c.vz)*Math.min(1,e*.8),c.x+=c.vx*e,c.z+=c.vz*e;for(const x of a){const y=c.x-x.x,E=c.z-x.z,T=x.r+1.4,v=Math.hypot(y,E);v<T&&v>.001&&(c.x=x.x+y/v*T,c.z=x.z+E/v*T,c.vx*=.3,c.vz*=.3)}const _=jn(c.x,c.z,i),M=jn(c.x+1,c.z,i),d=jn(c.x,c.z+1,i);c.group.position.set(c.x,_-.15,c.z),c.group.rotation.set(Math.atan2(d-_,1)*.8,n*.3+c.seed,-Math.atan2(M-_,1)*.8),c.group.scale.setScalar(.3+c.grown*.7);const h=(n+c.seed)%1.5,g=h<.08||h>.22&&h<.3?1:.15;c.halo.material.opacity=.25+g*.75,c.halo.scale.setScalar(3+g*3),c.lamp.intensity=g*14}}nearest(e,n,i){let r=null,s=i;for(const o of this.list){if(!o.alive||o.grown<.5)continue;const a=Math.hypot(o.x-e,o.z-n);a<s&&(s=a,r=o)}return r}}const la=13,BR=12,cv=1.5,fv=.12,ch=1.94,hv=1.6,HR=5,GR=4.5,dv=.012,kn=t=>{let e=t;for(;e>Math.PI;)e-=Math.PI*2;for(;e<-Math.PI;)e+=Math.PI*2;return e},nn=(t,e,n)=>Math.max(e,Math.min(n,t)),fh=(t,e,n)=>{const i=nn((n-t)/(e-t),0,1);return i*i*(3-2*i)},VR=["north","north-east","east","south-east","south","south-west","west","north-west"],WR=(t,e)=>{const n=Math.atan2(t,-e);return VR[(Math.round(n/(Math.PI/4))%8+8)%8]},hh=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`,pv={squall:{tide:390,storm:0,rogueGap:27,spouts:0,leak:1,scoreScale:1,patches:3,crates:7,surfWindow:1,slot:"best"},breeze:{tide:450,storm:-.08,rogueGap:26,spouts:-1,leak:.85,scoreScale:.7,patches:4,crates:8,surfWindow:1.35,slot:"bestBreeze"},tempest:{tide:330,storm:.18,rogueGap:21,spouts:1,leak:1.25,scoreScale:1.4,patches:2,crates:5,surfWindow:.8,slot:"bestTempest"}},XR={keyboard:{steer:"A and D",trim:"W and S",bail:"F",reef:"G",patch:"Space",surf:"Shift",light:"E"},touch:{steer:"the stick",trim:"the stick up and down",bail:"Bail",reef:"Reef",patch:"Patch",surf:"Surf",light:"Light"},gamepad:{steer:"the left stick",trim:"the stick up and down",bail:"the right trigger",reef:"the left trigger",patch:"A",surf:"B",light:"X"}};function YR(t){const e=new ny;e.background=ep.clone(),e.fog=new gm(ep.getHex(),.0056);const n=new hi(58,16/9,.3,2e3);t.renderer.toneMappingExposure=1.15;const i=gR(t.quality);e.add(i.sky,i.mesh);const r=ER(t,e),s=bR(t);e.add(s.group);const o=new OR(e),a=new kR(t,e),l=new tp(t.quality==="low"?900:2400);e.add(l.points);const u=fR(t),c=RR(t,e,t.reducedMotion),p=[1.5,2.6,3.4];let f=8,m=4,_=3,M=pv.squall;const d=new De(aa.x,aa.z),h=new De,g=new De,x=new De(0,1);let y=aa.heading,E=0,T=0,v=.55,S=!1,C=0,R=0,P=0,L=0,X=0,D=!1,B=!1,W=.2,z=.8,G=0,O=12,V=0,$=0,ue=0,Le=.6,F=!1,le=1,ce=24,ae=!1,Q=0,de=1,ge=0,ee=0,Te=!1,Ne=0,Se=5,Ie=0,je=0,ne=0,he=0,Oe=0,Me=0,$e=-1,Je=-1,lt=0,k=0,ut=1,rt=0,pt=0,Ae=0,gt=0,He=0,Ze=0,b=0,w=0,q=0,ve=0,ie=0,_e=0,Ee=!1,se=0,re=0,we=!1,N=!1,fe=0,oe=0,U=0,Y=0,j=0,pe=0,Re=!1,me=0,Fe=0,Ke=0,Ce=!1,nt=!1,ct=!1,Ot=!1,ln=!0,si="keyboard";const $t=new I(d.x,1.5,d.y),Tt=new I,In=new De;let Bt=y,Wt=0,Un=.3,cs=0;const yi=()=>r.buoys.filter(J=>J.lit).length,Kn=()=>Math.sin(y),Zn=()=>Math.cos(y),Sn=J=>XR[si][J],zt=(J,ye=3)=>{t.hud.say(J,ye),me=ye},sr=(J,ye=4.5)=>me>0?!1:(zt(J,ye),!0),Go=r.colliders.filter(J=>!J.wall),pl=J=>{for(let ye=0;ye<40;ye+=1){const Ge=Go[Math.floor(Math.random()*Go.length)],xe=Math.random()*Math.PI*2,ft=Ge.r+6+Math.random()*9,et=Ge.x+Math.sin(xe)*ft,Dt=Ge.z+Math.cos(xe)*ft;if(Math.hypot(et,Dt)>Bi-30||Dt>mn-75||Math.hypot(et-d.x,Dt-d.y)<50)continue;let Rt=!0;for(const wn of r.colliders)Math.hypot(et-wn.x,Dt-wn.z)<wn.r+3&&(Rt=!1);if(Rt)return J.set(et,Dt),!0}return!1},Yc=J=>{i.state.time+=J,W=.2+Math.sin(i.state.time*.019)*.75+Math.sin(i.state.time*.047+1.3)*.3,x.set(Math.sin(W),Math.cos(W)),i.state.heading=W,i.state.storm=.72+w*.75+M.storm;const ye=.72+w*.45+M.storm*.5;if(V>0?(V-=J,G=Math.min(1,G+J*1.4)):G=Math.max(0,G-J*.5),z=ye+G*.5,Se-=J,Se<=0){Se=5+Math.random()*10-w*3;const Ge=Math.random();je=(.5+Ge*.6)*(t.reducedMotion?.2:1),c.strike(Ge,$t.x,$t.z),u.play("thunder",Ge),Ge>.7&&u.play("strike",Ge)}if(Ie=Math.max(0,Ie-J*4),je>0&&(Ie=Math.max(Ie,je*(.6+Math.random()*.4)),je=Math.max(0,je-J*3.5)),ae){Ne+=J,ge+=(22+w*6)*J;const Ge=Math.min(1,Ne/2);i.state.rogue.height=ee*Ge,ge-(d.x*Q+d.y*de)>220&&(ae=!1,i.state.rogue.height=0)}else i.state.rogue.height=Math.max(0,i.state.rogue.height-J);i.state.rogue.dirX=Q,i.state.rogue.dirZ=de,i.state.rogue.front=ge,ve=B?fh(.6,1.1,P/M.tide):0},qc=J=>{const ye=Kn(),Ge=Zn(),xe=jn(d.x+ye*2.6,d.y+Ge*2.6,i.state),ft=jn(d.x-ye*2.2,d.y-Ge*2.2,i.state),et=jn(d.x+Ge*1.3,d.y-ye*1.3,i.state),Dt=jn(d.x-Ge*1.3,d.y+ye*1.3,i.state),Rt=Math.sin(kn(W-y))>=0?1:-1,wn=Math.min(1,J*8);He+=(Math.atan2(ft-xe,4.8)-He)*wn,Ze+=(Math.atan2(et-Dt,2.6)*.8-Rt*Math.min(1.3,$)*.32-Ze)*wn,b+=((xe+ft+et+Dt)/4-.15-C*.35-b)*Math.min(1,J*10),s.group.position.set(d.x,0,d.y),s.group.rotation.y=y,s.tilt.position.y=b,s.tilt.rotation.set(He,0,Ze)},fs=(J,ye)=>{Tt.set(d.x,b+1.6,d.y),ye?($t.copy(Tt),Bt=y):$t.lerp(Tt,1-Math.exp(-J*6)),Bt+=kn(y-Bt)*(ye?1:Math.min(1,J*1.6));const Ge=Bt+Math.PI+Wt,xe=15,ft=Math.cos(Un)*xe;n.position.set($t.x+Math.sin(Ge)*ft,$t.y+Math.sin(Un)*xe+1.5,$t.z+Math.cos(Ge)*ft);const et=jn(n.position.x,n.position.z,i.state)+1.4;n.position.y<et&&(n.position.y=et),he>.001&&(n.position.x+=(Math.random()-.5)*he,n.position.y+=(Math.random()-.5)*he,he*=Math.max(0,1-J*6)),n.lookAt($t.x+Math.sin(Bt)*5,$t.y+1.2,$t.z+Math.cos(Bt)*5)},A=J=>{const ye=Kn(),Ge=Zn();if(E>3&&Math.random()<J*E*3){const xe=Math.random()<.5?1:-1;l.emit({x:d.x+ye*2.4+Ge*xe*.7,y:b+.4,z:d.y+Ge*2.4-ye*xe*.7,vx:Ge*xe*2+ye*E*.3,vy:2+Math.random()*2+Math.max(0,-He)*6,vz:-ye*xe*2+Ge*E*.3,life:.8,size:.35,r:.5,g:.55,b:.6,lift:-9,drag:.6})}E>1.5&&Math.random()<J*14&&l.emit({x:d.x-ye*2.4+(Math.random()-.5),y:b+.05,z:d.y-Ge*2.4+(Math.random()-.5),vx:0,vy:.1,vz:0,life:2.4,size:.5,r:.28,g:.32,b:.36});for(const xe of o.list)if(!(Math.hypot(xe.x-n.position.x,xe.z-n.position.z)>220))for(let ft=0;ft<2;ft+=1){if(Math.random()>J*40*xe.grown)continue;const et=Math.random()*Math.PI*2,Dt=2+Math.random()*6;l.emit({x:xe.x+Math.cos(et)*Dt,y:.5,z:xe.z+Math.sin(et)*Dt,vx:-Math.sin(et)*9,vy:4+Math.random()*6,vz:Math.cos(et)*9,life:1.6,size:1.4,r:.4,g:.44,b:.48,lift:2,drag:.4})}},H=J=>{for(let ye=0;ye<r.buoys.length;ye+=1){if(p[ye]-=J,p[ye]>0)continue;p[ye]=2+Math.random()*2.8-w;const Ge=r.buoys[ye],xe=Math.hypot(Ge.x-d.x,Ge.z-d.y);xe<220&&u.play("bell",Math.pow(1-xe/220,2)*(Ge.lit?1:.6))}if(f-=J,f<=0){f=30;const ye=Math.hypot(14-d.x,255-d.y);u.play("horn",nn(1-ye/600,.3,1))}if(m-=J,m<=0){m=5+Math.random()*9;const ye=c.gullDistance(d.x,d.y);ye<70&&u.play("gull",.4+.6*(1-ye/70))}_-=J,_<=0&&(_=2.5+Math.random()*4-Math.min(1.5,$),B&&!D&&u.play("creak",.5+Math.min(1,$)*.8))},te=J=>{Yc(J),qc(J);const ye=kn(W-y);s.update(J,{time:i.state.time,boom:Math.min(v,Math.PI-Math.abs(ye)+.1),fill:F?.05:nn(1-ue,.1,1)*Math.min(1,z),luff:ue,reefed:S,water:C,bailing:!D&&B&&(K||Ee),rudder:T,windRelative:ye,hurt:ne}),s.group.updateMatrixWorld(!0),s.lantern.getWorldPosition(Tt),r.lantern.position.copy(Tt),o.update(J,i.state.time,x.x,x.y,d.x,d.y,w>.55?(w-.55)*1.6:0,Ie),a.update(J,i.state.time,i.state,x.x,x.y,o.list,r.colliders,pl);for(const Ge of a.lost)Math.hypot(Ge.x-d.x,Ge.z-d.y)<220&&l.burst(Ge.x,1,Ge.z,40,7,1.2,.8,1.2,.9,.6,3);c.update(J,i.state.time,i.state,d.x,d.y,y,x.x,x.y,Ie),H(J),i.update(n.position.x,n.position.z,Ie,x.x,x.y,ve),r.update(J,i.state.time,i.state,$t,n,x,.45+w*.55,Ie),A(J),t.renderer.getDrawingBufferSize(In),l.update(J,In.y,n.fov)};let K=!1;const Z=(J,ye,Ge)=>{D=!0,u.play(J?"win":"lose");const ft=[{label:"Buoys lit",value:`${yi()} of 3`},{label:"Time at sea",value:`${hh(P)} (${hh(Math.max(0,M.tide-P))} tide left)`},{label:"Seas met / surfed",value:`${pt} / ${fe}`},{label:"Rocks struck",value:`${rt} (${se} patched)`},{label:"Crates salvaged",value:String(U)},{label:"Water bailed",value:`${Math.round(Ae*100)} buckets`}];t.store.set(M.slot,Math.max(Math.floor(L),Number(t.store.get(M.slot))||0)),t.end({won:J,title:ye,reason:Ge,results:ft})},Ue=J=>{const ye=r.buoys[J];ye.lit=!0;const Ge=yi();L+=Math.round(500*M.scoreScale),u.play("light"),l.burst(ye.x,b+5.5,ye.z,90,9,1.6,.5,2.6,1.6,.6,1.5),t.reducedMotion||(je=Math.max(je,.25)),Ge===r.buoys.length?(ut=Math.max(40,Math.hypot(d.x-Fi.x,d.y-Fi.z)),Re=!0,ce=Math.min(ce,9),O=Math.min(O,6),Se=.6,u.play("peak"),zt("All three burn, and the storm peaks. Run for the harbour before the tide turns.",6)):zt(`${ye.name} is burning. ${r.buoys.length-Ge} to go, and the storm is building.`,5),We()},We=()=>{for(let J=0;J<30;J+=1){const ye=Math.random()*Math.PI*2,Ge=Math.sqrt(Math.random())*(Bi-70),xe=Math.sin(ye)*Ge,ft=Math.cos(ye)*Ge;if(!(ft>150)&&!(Math.hypot(xe-d.x,ft-d.y)<130)){o.spawn(xe,ft);return}}},Pe=(J,ye,Ge,xe)=>{if(Oe>0)return;Oe=.8;const ft=nn(J/8,.2,1.4);C=Math.min(1,C+.03+ft*.07),R+=(.0015+ft*.003)*M.leak,re>0&&(re=0),E*=.25,h.set(ye*(3+J*.4),Ge*(3+J*.4)),ne=1,rt+=1,t.reducedMotion||(he=Math.max(he,.5*ft+.2)),u.play("crunch",ft),l.burst(d.x-ye*2,b+.6,d.y-Ge*2,30,6,1,.5,.6,.55,.5),zt(xe,3)},ze=(J,ye)=>{oe+=1,re=0,we=!1,C=Math.min(1,C+.12*J),y=kn(y+(Math.random()<.5?1:-1)*.7),E*=.3,ne=Math.max(ne,.8),t.reducedMotion||(he=Math.max(he,.7)),u.play("broach"),l.burst(d.x,b+1,d.y,80,9,1.2,.7,.6,.66,.72,-4),zt(ye,3.5)},qe=J=>{re=GR,we=!1,fe+=1,L+=Math.round(150*M.scoreScale),E=Math.max(E,la*1.1),h.x+=Q*4,h.y+=de*4,u.play("surf",1);const ye=Kn(),Ge=Zn();for(const xe of[1,-1])l.burst(d.x+Ge*xe*1.5,b+.8,d.y-ye*xe*1.5,45,7,1.1,.6,.75,.82,.9,-6);zt(J?"Late, but you caught it: surfing! Steer clear of the rocks.":"Surfing! She flies down the face. Steer clear of the rocks.",3)};let Qe=null;const st=new De;let Xe="";const Xt={scene:e,camera:n,render:J=>{if(t.quality==="low"){J.render(e,n);return}if(J.getDrawingBufferSize(st),!Qe){const Ge=new Yn(st.x,st.y,{type:Xn,samples:t.quality==="high"?4:0});Qe=new oR(J,Ge),Qe.addPass(new aR(e,n)),Qe.addPass(new Do(new De(st.x/2,st.y/2),.55,.6,.92)),Qe.addPass(new uR)}const ye=`${st.x}x${st.y}`;ye!==Xe&&(Xe=ye,Qe.setSize(st.x,st.y)),Qe.render()},start(J){const ye=J.difficulty==="tempest"?"tempest":J.difficulty==="breeze"?"breeze":"squall";M=pv[ye],d.set(aa.x,aa.z),h.set(0,0),y=kn(W+(Math.cos(W+Math.PI/2)<0?Math.PI/2:-Math.PI/2)),E=4,T=0,v=.7,S=!1,C=0,R=0,P=0,L=0,X=0,D=!1,B=!0,G=0,O=14,V=0,$=0,ue=0,ce=ye==="tempest"?18:22,ae=!1,ee=0,Te=!0,i.state.rogue.height=0,Se=3,Ie=0,je=0,ne=0,he=0,Oe=0,Me=0,$e=-1,Je=-1,lt=0,k=0,q=0,rt=0,pt=0,Ae=0,gt=0,w=0,ut=1,Wt=0,Un=.3,cs=0,ie=M.patches,_e=0,Ee=!1,se=0,re=0,we=!1,N=!1,fe=0,oe=0,U=0,Y=0,j=0,pe=0,Re=!1,me=0,Fe=0,Ke=0,Ce=!1,nt=!1,ct=!1,Ot=!1,ln=!0,r.reset(),o.clear();for(let xe=0;xe<1+M.spouts;xe+=1)We();a.reset(M.crates,pl),l.clear(),fs(0,!0);const Ge=Number(t.store.get(M.slot))||0;zt(`Three buoys are dark. Sail out, relight them, and come home.${Ge>0?` Best so far: ${Ge}.`:""}`,5)},update(J,ye){P+=J,ne=Math.max(0,ne-J*2),Oe=Math.max(0,Oe-J),me=Math.max(0,me-J),j=Math.max(0,j-J),pe=Math.max(0,pe-J),si=ye.device;const Ge=yi();w=nn(P/M.tide*.75+Ge*.1,0,1),Re&&(w=Math.max(w,.92));const xe=M.tide-P,ft=ye.held("jump");ye.pressed("jump")&&j<=0&&(ie<=0?(j=2,u.play("deny"),zt("No patches left. Sail through a salvage crate for another.",3)):R<4e-4&&(j=2,u.play("deny"),zt("The hull is sound. Save your patches for a holing.",2.5))),Ee=ft&&ie>0&&R>=4e-4,Ee?(_e+=J,Math.random()<J*8&&(s.bucket.getWorldPosition(Tt),l.burst(Tt.x,Tt.y+.2,Tt.z,6,3,.4,.25,2.2,1.3,.5,-6)),_e>=hv&&(_e=0,ie-=1,se+=1,R=R*.2<4e-4?0:R*.2,L+=Math.round(40*M.scoreScale),ne=0,u.play("patch"),l.burst(d.x,b+.9,d.y,50,4,.9,.45,2.4,1.5,.6,1),zt(R>0?`Patched, mostly: still weeping a little. ${ie} patch${ie===1?"":"es"} left.`:`Plugged tight. ${ie} patch${ie===1?"":"es"} left.`,3))):_e=Math.max(0,_e-J*2),K=!Ee&&ye.held("primary")&&C>.005;const et=Ee?0:K?.45:1;T+=(nn(ye.move.x,-1,1)-T)*Math.min(1,J*8),v=nn(v-ye.move.y*.95*et*J,.08,1.5),ye.pressed("secondary")&&(S=!S,u.play("reef"),t.hud.say(S?"Reefed: less sail, slower, but she stays on her feet in a gust.":"Reef shaken out: full sail.",3));const Dt=kn(W-y),Rt=Math.PI-Math.abs(Dt);F=Rt<.68,Le=nn(Rt*.5,.14,1.45);const wn=v-Le,Li=Math.exp(-(wn/.33)*(wn/.33)),or=F?0:fh(.68,1.05,Rt)*(1-.22*fh(2.4,Math.PI,Rt));ue=F?1:nn((wn-.18)/.5,0,1);const Mt=S?.62:1,tn=z*Li*or*Mt;$=z*(1.15-Rt/Math.PI*.85)*(.55+Math.max(0,-wn)*1.8)*(S?.5:1)*(F?.2:.4+Li*.6);const Fn=Math.sin(Dt)>=0?1:-1;Fn!==le&&E>1&&u.play("tack"),le=Fn;let bt=tn*la*(1-C*.5);if(re>0){if(re-=J,bt=Math.max(bt,la*1.55*(.5+.5*Math.min(1,re))),$*=.6,Y=Math.min(1,Y+J*4),Math.random()<J*40){const Pt=Math.random()<.5?1:-1;l.emit({x:d.x+Kn()*2.2+Zn()*Pt,y:b+.5,z:d.y+Zn()*2.2-Kn()*Pt,vx:Zn()*Pt*5,vy:3+Math.random()*3,vz:-Kn()*Pt*5,life:.9,size:.5,r:.7,g:.78,b:.86,lift:-9,drag:.5})}const at=-(Kn()*Q+Zn()*de);re>.6&&(F||at>-.1)&&ze(.8,"Broached off the face of the sea! Keep the sea right astern while you surf.")}else Y=Math.max(0,Y-J*1.5);E+=(bt-E)*Math.min(1,J*(re>0?2:bt>E?.45:.7)),F&&(E=Math.max(-1,E-J*1.2));const Zt=T*(.4+.7*nn(E/7,0,1))*et;if(y=kn(y-Zt*J),Math.abs(E)<2.5&&(y=kn(y+Math.sin(2*(Dt-Math.PI/2*Fn))*-.18*J)),O-=J,O<=0&&(O=16+Math.random()*10-w*7,V=2.5+Math.random()*2,u.play("gust"),Ot?!S&&$>.65&&zt("Gust coming. Ease the sheet or reef.",2.5):(Ot=!0,zt(`A gust! Ease the sheet with ${Sn("trim")}, or reef with ${Sn("reef")}, so she stays on her feet.`,4.5))),lt=Math.max(0,lt-J),$>1){if(C=Math.min(1,C+($-1)*.16*J),Math.random()<J*20){const at=Math.sin(Dt)>=0?1:-1;l.emit({x:d.x+Math.cos(y)*at*1.3,y:b+.3,z:d.y-Math.sin(y)*at*1.3,vx:0,vy:2,vz:0,life:.6,size:.4,r:.5,g:.6,b:.65,lift:-6})}lt<=0&&(lt=6,zt("She is laid over and shipping water. Ease out or reef.",3))}const En=o.pull(d.x,d.y,g);h.x+=(g.x+x.x*z*.6)*J,h.y+=(g.y+x.y*z*.6)*J,h.multiplyScalar(Math.exp(-J*.9)),En>0&&(C=Math.min(1,C+En*.11*J),y=kn(y+En*2.4*J),R+=En*.0015*J*M.leak,ne=Math.max(ne,En*.8),t.reducedMotion||(he=Math.max(he,En*.4))),k=Math.max(0,k-J);const Vo=o.nearest(d.x,d.y);Vo<60&&k<=0&&(k=12,zt("Waterspout close by. It drags you in: sail across its pull.",3.5));const Dm=d.clone();d.x+=(Kn()*E+h.x)*J,d.y+=(Zn()*E+h.y)*J;for(const at of r.colliders){const Pt=d.x-at.x,On=d.y-at.z,qi=at.r+1.7,Bm=Pt*Pt+On*On;if(Bm>=qi*qi)continue;const Hm=Math.sqrt(Bm)||.001,jc=Pt/Hm,ef=On/Hm;d.x=at.x+jc*qi,d.y=at.z+ef*qi;const Gm=-((Kn()*E+h.x)*jc+(Zn()*E+h.y)*ef);Gm>1.2&&Pe(Gm,jc,ef,at.wall?"You struck the harbour wall.":"Rocks! The hull is holed and taking water.")}const $c=Math.hypot(d.x,d.y);if($c>Bi-6&&d.y<mn-60){const at=-d.x/$c,Pt=-d.y/$c;d.x=-at*(Bi-6),d.y=-Pt*(Bi-6),Pe(Math.max(2,E),at,Pt,"The cliffs! Keep off the shore.")}if(d.y>mn-3&&(d.y=mn-3,Pe(Math.max(2,E),0,-1,"Aground on the shore.")),gt+=Math.hypot(d.x-Dm.x,d.y-Dm.y),ce-=J,ce<=0&&!ae){ce=(M.rogueGap-w*9+Math.random()*5)*(Re?.75:1);const at=W+(Math.random()-.5)*1.6;Q=Math.sin(at),de=Math.cos(at),ge=d.x*Q+d.y*de-150,ee=2.4+w*1.8+M.storm*2,ae=!0,Ne=0,Te=!1,u.play("warn");const Pt=WR(-Q,-de);ln?zt(`A big sea from the ${Pt}! Turn your bow into it, or put it right astern and press ${Sn("surf")} as it lifts you.`,6):zt(`A big sea is coming from the ${Pt}. Bow into it, or surf it.`,4),ln=!1}const ml=ge-(d.x*Q+d.y*de),Im=-(Kn()*Q+Zn()*de),Kc=Im<-.55,Zc=!F&&ue<.45,Jc=ee/3,Um=-36*M.surfWindow,Fm=10*M.surfWindow;if(N=ae&&re<=0&&ml>Um&&ml<Fm&&Kc&&Zc,ye.pressed("dash")&&re<=0&&(ae&&ml>Um&&ml<Fm?Kc?Zc?Te?qe(!0):we=!0:ze(Jc*.6,"The sail was not drawing and the sea swept past. Trim first, then surf."):ze(Jc,"Broached! Surf only with the sea dead astern."):pe<=0&&(pe=2.5,u.play("deny"),zt(ae?"Too soon. Wait until the sea is right under your stern.":"Surf needs a big sea under the stern. Wait for one to come.",3))),ae&&!Te&&ge>=d.x*Q+d.y*de-2){Te=!0,pt+=1;const at=Im,Pt=Jc;let On=.3,qi="Caught beam-on! She is half full, and a plank has sprung.";(we||ye.held("dash"))&&Kc&&Zc?(On=0,qi=""):at>.72?(On=.05,qi="Took it on the bow. Well met.",L+=Math.round(60*M.scoreScale)):at<-.72&&(On=.13,qi=`It broke over the stern. Press ${Sn("surf")} as it lifts you to ride it instead.`),On>=.3&&(R+=.001*M.leak),C=Math.min(1,C+On*Pt),h.x+=Q*6*Pt,h.y+=de*6*Pt,E*=at>.72?.6:.8,t.reducedMotion||(he=Math.max(he,.25+On*1.6)),u.play("crash",.5+On*1.6),l.burst(d.x,b+1,d.y,70,8,1.2,.7,.6,.66,.72,-4),On===0?qe(!1):zt(qi,qi.length>40?4:3)}we=we&&ae&&!Te;const Ny=(.0036+w*.0024)*M.leak;if(C=nn(C+(Ny+R)*J,0,1),K){const at=Math.min(C,fv*J);Math.random()<J*2&&(ne=Math.max(0,ne-.1)),C-=at,Ae+=at,Math.random()<J*3&&(s.bucket.getWorldPosition(Tt),l.burst(Tt.x,Tt.y+.3,Tt.z,8,2.5,.7,.25,.5,.6,.7,-8))}let oi=-1,Om=BR;for(let at=0;at<r.buoys.length;at+=1){const Pt=r.buoys[at],On=Math.hypot(Pt.x-d.x,Pt.z-d.y);!Pt.lit&&On<Om&&(Om=On,oi=at)}if(oi!==$e&&($e=oi,Me=0),oi>=0&&oi!==Je&&zt(`Hold ${Sn("light")} to relight ${r.buoys[oi].name}.`,3),Je=oi,oi>=0&&ye.held("use")){if(Me+=J,Math.random()<J*30){const at=r.buoys[oi],Pt=Math.random();l.emit({x:d.x+(at.x-d.x)*Pt,y:b+2+3.5*Pt,z:d.y+(at.z-d.y)*Pt,vx:0,vy:.6,vz:0,life:.5,size:.35,r:2.2,g:1.4,b:.5})}Me>=cv&&(Me=0,Ue(oi))}else Me=Math.max(0,Me-J*2);const Us=a.nearest(d.x,d.y,zR+Math.max(0,E)*J);if(Us){U+=1,a.remove(Us,45);const at=ie<HR;at&&(ie+=1),L+=Math.round((at?100:250)*M.scoreScale),u.play("salvage"),l.burst(Us.x,b+1.2,Us.z,50,5,1,.5,.8,1.6,2.2,1),l.burst(Us.x,b+1.2,Us.z,25,3,.8,.4,2.2,1.5,.6,2),zt(at?`Salvage aboard: a spare patch. ${ie} in the locker.`:"Salvage aboard. The patch locker is full, so it is all score.",3)}!F&&Math.abs(v-Le)<.22&&E>4?Ke+=J:Ke=0,Fe===0&&P>5.2?sr(`Steer with ${Sn("steer")}. Trim the sail with ${Sn("trim")} until the gauge reads Sail drawing.`,6)&&(Fe=1):Fe===1&&Ke>1.5?sr("She is drawing. Follow the amber markers to the dark buoys.",4)&&(Fe=2):Fe===1&&P>28&&sr(`Keep the boom on the green wedge: ${Sn("trim")}. The red zone is too close to the wind.`,5)&&(Fe=2),!Ce&&C>.2&&sr(`Water aboard. Hold ${Sn("bail")} to bail. You steer at half rate while you do.`,4.5)&&(Ce=!0),!nt&&R>.0012&&ie>0&&sr(`The hull is holed and leaking. Hold ${Sn("patch")} to plug it. You can't steer while you work.`,5)&&(nt=!0),!ct&&a.nearest(d.x,d.y,70)&&sr("A salvage crate, blinking blue. Sail through it for a spare patch, before a spout swallows it.",5)&&(ct=!0);const Dy=1+M.spouts+yi()+(w>.6?1:0);o.list.length<Dy&&P>10&&We(),xe<90&&q<1&&(q=1,u.play("tide"),zt("A minute and a half until the tide turns.",4)),xe<30&&q<2&&(q=2,u.play("tide"),zt("Thirty seconds of tide left!",4)),L+=J*Math.max(0,E)*.4;const Mi=yi();let zm=Mi/3*.75;Mi===3&&(zm=.75+.24*nn(1-Math.hypot(d.x-Fi.x,d.y-Fi.z)/ut,0,1)),X=Math.max(X,zm),fs(J,!1);const km=58+(t.reducedMotion?0:Y*9);Math.abs(n.fov-km)>.01&&(n.fov=km,n.updateProjectionMatrix()),te(J),Wt=kn(Wt-ye.look.x),Un=nn(Un-ye.look.y,.06,1),Math.abs(ye.look.x)+Math.abs(ye.look.y)>1e-4?cs=0:cs+=J,cs>2.5&&Math.abs(E)>2&&(Wt*=Math.max(0,1-J*.8));const ai=t.hud;Mi<3?ai.objective(`Relight the buoys: ${Mi} of 3`):ai.objective("Run for the harbour"),ai.meter("water","Water aboard",C),ai.meter("hull","Hull",nn(1-R/dv,0,1)),ai.meter("tide","Tide",nn(xe/M.tide,0,1)),ai.counter("buoys","Buoys",`${Mi} / 3`),ai.counter("patches","Patches",String(ie)),ai.counter("storm","Storm",Re?"Peak":w<.3?"Rising":w<.55?"Gale":"Severe"),ai.counter("speed","Speed",ai.layout().shape==="wide"?`${Math.max(0,E*ch).toFixed(1)} kn`:null),ai.counter("score","Score",String(Math.floor(L)));const gl=[];for(const at of r.buoys)at.lit||gl.push({x:at.x,y:8,z:at.z,color:"rgba(255, 186, 96, 0.95)",label:at.name});const Qc=a.nearest(d.x,d.y,110);Qc&&gl.push({x:Qc.x,y:4,z:Qc.z,color:"rgba(150, 215, 255, 0.95)",label:"Salvage"}),Mi===3&&gl.push({x:Fi.x,y:6,z:Fi.z-10,color:"rgba(150, 230, 170, 0.95)",urgent:!0,label:"Harbour"});const Iy=kn(-(Dt+Math.PI)),Uy=ae&&!Te?kn(-(kn(Math.atan2(Q,de)-y)+Math.PI)):null,Fy=Ee?{x:d.x,y:b+3.2,z:d.y,progress:_e/hv}:oi>=0&&Me>0?{x:r.buoys[oi].x,y:7,z:r.buoys[oi].z,progress:Me/cv}:null;if(LR(ai.canvas,ai.layout(),{camera:n,markers:gl,playerX:d.x,playerZ:d.y,health:1-C,hurt:ne,channel:Fy,reducedMotion:t.reducedMotion,time:i.state.time,gauge:{windFrom:Iy,wind:z,boom:v,best:Le,irons:F,gust:G>.3,reefed:S,seaFrom:Uy,surf:N||we,surfing:re>0}}),u.update(J,{wind:z,rain:.45+w*.55,speed:nn(E/la,0,1),luff:ue*Math.min(1,z),spout:nn(1-Vo/90,0,1),lit:Mi,water:C,bailing:K,pressure:w}),Mi===3&&Math.abs(d.x-Fi.x)<Fi.halfWidth&&d.y>Fi.from){L+=Math.round((1e3+Math.max(0,xe)*4+(1-C)*400)*M.scoreScale),X=1,Z(!0,"Safe in harbour",`All three buoys burning and the boat home with ${hh(xe)} of tide to spare.`);return}if(C>=1){Z(!1,"Swamped",Mi===3?"She filled and went down within sight of the harbour lights.":`She filled and went down with ${3-Mi} buoy${3-Mi===1?"":"s"} still dark.`);return}xe<=0&&Z(!1,"The tide has turned",Mi===3?"The ebb ran out of the harbour mouth and would not let you in.":"The ebb set in before every buoy was burning.")},idle(J){B?D||(Wt+=J*.05):Wt+=J*.08,K=!1,Ee=!1,Y=Math.max(0,Y-J*1.5),n.fov!==58+Y*9&&(n.fov=58+(t.reducedMotion?0:Y*9),n.updateProjectionMatrix()),B?(E*=Math.max(0,1-J*.5),d.x+=Kn()*E*J*.3,d.y+=Zn()*E*J*.3):y=kn(y+kn(W+Math.PI-y)*J*.3),ne=Math.max(0,ne-J*2),fs(J,!1),te(J),u.update(J,{wind:z,rain:.5,speed:0,luff:.2,spout:0,lit:yi(),water:C,bailing:!1,pressure:0}),PR(t.hud.canvas)},snapshot(){return{score:Math.max(0,Math.floor(L)),progress:X,health:nn(1-C,0,1),stats:{speedKnots:Math.round(Math.max(0,E)*ch*10)/10,topSpeedKnots:Math.round(la*1.5*ch),waterAboard:Math.round(C*100)/100,leakPerMinute:Math.round((.0036*M.leak+R)*60*1e3)/1e3,bailPerSecond:fv,sheetAngle:Math.round(v*100)/100,wind:Math.round(z*100)/100,reefed:S?1:0,buoysLit:yi(),tideSeconds:Math.max(0,Math.round(M.tide-P)),distanceSailed:Math.round(gt),patches:ie,hull:Math.round(nn(1-R/dv,0,1)*100)/100,seasSurfed:fe,broaches:oe,cratesSalvaged:U,stormPeak:Re?1:0}}}};return Wt=.6,fs(0,!0),Xt}const qR={title:"STORM",tagline:"Relight the bay's buoys before the tide turns",briefing:"The storm has put out the three buoys that guard the bay. Trim the sail to the wind, bail when seas break aboard, patch the hull after the rocks and surf the big seas. Relight all three and make harbour before the tide turns.",theme:{accent:"#ffb44c",ink:"#e8eef2",surface:"#0b1219"},actions:{primary:"Bail",secondary:"Reef",jump:"Patch",dash:"Surf",use:"Light"},options:[{id:"difficulty",label:"Sea",choices:[{id:"squall",label:"Squall"},{id:"breeze",label:"Mild"},{id:"tempest",label:"Gale"}]}],setup:YR},$R=["primary","secondary","jump","dash","use"],mv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],gv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},hu={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},KR={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},dh=56,ZR=.16;class JR{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:n}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),n.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),n.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=n.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{n.setPointerCapture(r.pointerId)}catch{}}),n.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,dh);this.stickVector={x:s/a*(l/dh),y:-o/a*(l/dh)};const u=n.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===n||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i)}setTouchAction(e,n){this.device="touch",n?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var f,m;const n=this.keys;let i=(n.has("KeyD")||n.has("ArrowRight")?1:0)-(n.has("KeyA")||n.has("ArrowLeft")?1:0),r=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0),s=this.lookPending.x+((n.has("KeyL")?1:0)-(n.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((n.has("KeyI")?1:0)-(n.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const _ of n)hu[_]&&a.add(hu[_]);for(const _ of this.tapped)hu[_]&&a.add(hu[_]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const _ of l){if(!_||!_.connected)continue;const M=E=>Math.abs(_.axes[E]??0)>ZR?_.axes[E]:0,d=M(0),h=M(1),g=M(2),x=M(3);let y=d!==0||h!==0||g!==0||x!==0;i+=d,r-=h,s+=g*2.6*e,o-=x*1.8*e;for(const[E,T]of Object.entries(KR))(f=_.buttons[Number(E)])!=null&&f.pressed&&(a.add(T),y=!0);(m=_.buttons[9])!=null&&m.pressed&&(u=!0),y&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const c=Math.hypot(i,r);c>1&&(i/=c,r/=c);const p=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*p,y:o*p*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const QR=[],ph={items:QR},vv=ph==null?void 0:ph.items,Rm=(Array.isArray(vv)?vv:[]).filter(t=>!!t&&typeof t.id=="string"&&typeof t.kind=="string"),jR=new Set(Rm.map(t=>t.id)),_v=Rm.some(t=>t.kind==="coin"),du={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},eC={low:1,medium:1.5,high:2},tC={low:1e6,medium:16e5,high:16e5},rp=new Set,Bn=t=>(t&&rp.size<4e3&&rp.add(t.slice(0,300)),t);Object.defineProperty(window,"__shownText",{value:()=>[...rp],writable:!1,configurable:!1});function ke(t,e={},n=[]){const i=document.createElement(t);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of n)r&&i.append(r);return i}async function nC(t,e){var oe;await oM();let n={...du},i={},r=0;try{const U=JSON.parse(Tn.loadSaved()||"{}");if(U&&typeof U=="object"){const Y=U.settings||{};n={volume:typeof Y.volume=="number"?Math.min(1,Math.max(0,Y.volume)):du.volume,sensitivity:typeof Y.sensitivity=="number"?Math.min(3,Math.max(.2,Y.sensitivity)):du.sensitivity,invertY:Y.invertY===!0,quality:["low","medium","high"].includes(Y.quality)?Y.quality:du.quality,reducedMotion:typeof Y.reducedMotion=="boolean"?Y.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},U.store&&typeof U.store=="object"&&(i=U.store),typeof U.best=="number"&&Number.isFinite(U.best)&&(r=Math.max(0,Math.floor(U.best)))}}catch{}const s=()=>Tn.save(JSON.stringify({settings:n,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=ke("canvas",{id:"toki-view",tabindex:0}),c=ke("canvas",{id:"toki-hud-canvas"}),p=ke("div",{class:"toki-objective"}),f=ke("div",{class:"toki-meters"}),m=ke("div",{class:"toki-counters"}),_=ke("div",{class:"toki-say",role:"status"}),M=ke("div",{class:"toki-crosshair",hidden:!0}),d=ke("div",{class:"toki-say-room"},[_]),h=ke("div",{id:"toki-hud"},[p,f,m,d,M]),g=ke("div",{class:"toki-safe"}),x=ke("div",{class:"toki-stick",hidden:!0},[ke("div",{class:"toki-knob"})]),y=ke("div",{class:"toki-touch-buttons",hidden:!0}),E=ke("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Je()}),T=ke("div",{id:"toki-screen",hidden:!0}),v=ke("div",{id:"toki-shell"},[u,c,h,x,y,E,T,g]);v.style.setProperty("--accent",t.theme.accent),v.style.setProperty("--ink",t.theme.ink),v.style.setProperty("--surface",t.theme.surface),e.replaceChildren(v),document.title=t.title;const S=new eR({canvas:u,antialias:n.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=n.quality!=="low",S.shadowMap.type=Ux,S.toneMapping=Hc,S.info.autoReset=!1;let C=1,R=0,P=!1;const L=()=>{const U=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),Y=Math.sqrt(tC[n.quality]/U),j=Math.min(window.devicePixelRatio||1,eC[n.quality],Y)*C;Math.abs(j-S.getPixelRatio())>.01&&S.setPixelRatio(j)};L();const X=new AudioContext,D=X.createGain(),B=X.createAnalyser();B.fftSize=512,D.gain.value=n.volume,D.connect(B),B.connect(X.destination);const W=new Float32Array(B.fftSize);let z=0;const G=new Map,O=new Map;let V=0,$=null,ue=!1;const Le=[],F=()=>{const U=v.getBoundingClientRect(),Y=e.clientWidth||1,j=e.clientHeight||1,pe=Wt=>{const Un=Wt.getBoundingClientRect();return Un.width<1||Un.height<1?null:Object.freeze({left:Math.floor(Un.left-U.left),top:Math.floor(Un.top-U.top),right:Math.ceil(Un.right-U.left),bottom:Math.ceil(Un.bottom-U.top)})},Re=window.getComputedStyle(g),me=Wt=>Math.max(0,Math.round(parseFloat(Wt)||0)),Fe=Object.freeze({top:me(Re.paddingTop),right:me(Re.paddingRight),bottom:me(Re.paddingBottom),left:me(Re.paddingLeft)}),Ke=window.getComputedStyle(v).getPropertyValue("--toki-shape").trim(),Ce=pe(p),nt=pe(f),ct=pe(m),Ot=pe(d),ln=pe(y),si=pe(E);let $t=Fe.left,Tt=Fe.top,In=Y-Fe.right,Bt=j-Fe.bottom;for(const Wt of[Ce,si,ct,nt,Ot])Wt&&(Wt.top+Wt.bottom<j?Tt=Math.max(Tt,Wt.bottom):Bt=Math.min(Bt,Wt.top));return ln&&ln.top<Bt&&ln.bottom>Tt&&((ln.left-$t)*(Bt-Tt)>=(In-$t)*(ln.top-Tt)?In=Math.min(In,ln.left):Bt=ln.top),In=Math.max($t,In),Bt=Math.max(Tt,Bt),Object.freeze({width:Y,height:j,shape:Ke==="upright"||Ke==="short"?Ke:"wide",touch:!E.hidden,inset:Fe,objective:Ce,meters:nt,counters:ct,say:Ot,actions:ln,pause:si,free:Object.freeze({left:$t,top:Tt,right:In,bottom:Bt})})},le={layout(){return $??($=F())},onLayout(U){typeof U=="function"&&Le.length<8&&Le.push(U)},objective(U){p.textContent!==U&&($=null),p.textContent=Bn(U),p.hidden=!U},meter(U,Y,j){let pe=G.get(U);if(j===null){pe==null||pe.row.remove(),G.delete(U),$=null;return}if(!pe){$=null;const Re=ke("div",{class:"toki-meter-fill"}),me=ke("div",{class:"toki-meter"},[ke("span",{text:Bn(Y)}),ke("div",{class:"toki-meter-track"},[Re])]);f.append(me),pe={row:me,fill:Re},G.set(U,pe)}pe.fill.style.width=`${Math.round(Math.min(1,Math.max(0,j))*100)}%`},counter(U,Y,j){let pe=O.get(U);if(j===null){pe==null||pe.row.remove(),O.delete(U),$=null;return}if(!pe){$=null;const Re=ke("strong"),me=ke("div",{class:"toki-counter"},[ke("span",{text:Bn(Y)}),Re]);m.append(me),pe={row:me,value:Re},O.set(U,pe)}pe.value.textContent!==j&&((pe.value.textContent||"").length!==j.length&&($=null),pe.value.textContent=Bn(j))},say(U,Y=4){_.textContent=Bn(U),_.hidden=!U,$=null,window.clearTimeout(V),U&&(V=window.setTimeout(()=>{_.hidden=!0,$=null},Y*1e3))},crosshair(U){M.hidden=!U},canvas:c},ce=()=>{var U;le.objective("");for(const Y of[...G.keys()])le.meter(Y,"",null);for(const Y of[...O.keys()])le.counter(Y,"",null);le.say(""),le.crosshair(!1),(U=c.getContext("2d"))==null||U.clearRect(0,0,c.width,c.height)};let ae=a?"preview":"title",Q=!1,de={title:"",reason:"",results:[],newBest:!1};const ge=(U,Y)=>typeof U=="string"||typeof U=="number"?String(U).replace(/\s+/g," ").trim().slice(0,Y):"",ee={renderer:S,audio:{ctx:X,out:D},hud:le,owns:U=>jR.has(U)&&Tn.owns(U),get quality(){return n.quality},get reducedMotion(){return n.reducedMotion},canvas2d(U,Y){const j=document.createElement("canvas");return j.width=Math.max(1,Math.min(4096,Math.floor(U))),j.height=Math.max(1,Math.min(4096,Math.floor(Y))),j},end(U){if(ae!=="playing")return;ae="ended",Q=!!(U!=null&&U.won),Ne.releaseAll(),je();const Y=Math.max(0,Math.floor(ne.snapshot().score||0)),j=(Array.isArray(U==null?void 0:U.results)?U.results:[]).slice(0,6).map(Re=>({label:ge(Re==null?void 0:Re.label,24),value:ge(Re==null?void 0:Re.value,24)})).filter(Re=>Re.label&&Re.value),pe=Y>r;pe&&(r=Y,s()),de={title:ge(U==null?void 0:U.title,40),reason:ge(U==null?void 0:U.reason,160),results:j,newBest:pe},Tn.gameOver(Y,Q),ve("ended")},store:{get:U=>i[U],set(U,Y){U.length>32||Object.keys(i).length>=16&&!(U in i)||(i[U]=typeof Y=="string"?Y.slice(0,120):Y,s())}}};if(a){const U=(o.get("preview")||"").split(",").filter(Boolean);Tn.setOwnedForPreview(U),h.hidden=!0;const Y=new ny;Y.background=new it(1645345),Y.add(new my(14673663,2105898,1.1));const j=new yc(16777215,2.4);j.position.set(3,5,4),j.castShadow=!0,Y.add(j);const pe=new yc(10467327,1.2);pe.position.set(-4,2,-3),Y.add(pe);const Re=new Ve(new hl(1.6,48),new _t({color:2369070,roughness:.9}));Re.rotation.x=-Math.PI/2,Re.receiveShadow=!0,Y.add(Re);const me=t.preview?t.preview(ee,U):new jt,Fe=new zo().setFromObject(me),Ke=Fe.getSize(new I),Ce=Fe.getCenter(new I),nt=1.5/Math.max(Ke.x,Ke.y,Ke.z,.001),ct=new jt;me.position.sub(Ce),ct.add(me),ct.scale.setScalar(nt),ct.position.y=Ke.y*nt/2+.02,Y.add(ct);const Ot=new hi(38,1,.1,50);Ot.position.set(2.1,1.5,2.6),Ot.lookAt(0,.7,0);const ln=()=>{const Tt=e.clientWidth||1,In=e.clientHeight||1;S.setSize(Tt,In,!1),Ot.aspect=Tt/In,Ot.updateProjectionMatrix()};new ResizeObserver(ln).observe(e),ln();let si=0;const $t=Tt=>{l||(ct.rotation.y=Tt*6e-4),S.info.reset(),S.render(Y,Ot),si+=1,Tn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:si,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,audioPeak:0,camera:[Ot.position.x,Ot.position.y,Ot.position.z],yaw:0,pitch:0,device:"keyboard"}),si===3&&Tn.ready(),window.requestAnimationFrame($t)};window.requestAnimationFrame($t);return}const Te=$R.filter(U=>typeof t.actions[U]=="string"),Ne=new JR({surface:u,sensitivity:()=>n.sensitivity,invertY:()=>n.invertY,onPause:()=>{ae==="playing"?Je():ae==="paused"&&rt==="pause"&&lt()},onTouch:()=>{pt=!0,Ae()},onStick:U=>{x.hidden=!U,U&&(x.style.left=`${U.x}px`,x.style.top=`${U.y}px`,x.firstElementChild.style.transform=`translate(${U.dx}px, ${U.dy}px)`)}});for(const U of Te){const Y=ke("button",{type:"button",class:`toki-touch toki-touch-${U}`,text:Bn(t.actions[U])}),j=pe=>Re=>{Re.preventDefault(),Ne.setTouchAction(U,pe)};Y.addEventListener("pointerdown",j(!0));for(const pe of["pointerup","pointercancel","pointerleave"])Y.addEventListener(pe,j(!1));y.append(Y)}let Se=!1;const Ie=()=>{var U;if(Ne.device==="keyboard")try{const Y=u.requestPointerLock();(U=Y==null?void 0:Y.catch)==null||U.call(Y,()=>{})}catch{}},je=()=>{document.pointerLockElement&&document.exitPointerLock(),Se=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?Se=!0:Se&&ae==="playing"&&(Se=!1,Je())}),document.addEventListener("visibilitychange",()=>{document.hidden&&ae==="playing"&&Je()}),u.addEventListener("pointerdown",U=>{window.focus(),ae==="playing"&&U.pointerType==="mouse"&&Ie()});const ne=t.setup(ee),he={};for(const U of t.options||[])he[U.id]=((oe=U.choices[0])==null?void 0:oe.id)??"";let Oe=0,Me=0;const $e=()=>{ce(),Ne.releaseAll(),ne.start({...he}),Oe=0,Me=0,z=0,ae="playing",ve(null),X.resume(),Tn.gameplayStart(),Ie(),P=!1,R=0},Je=()=>{ae==="playing"&&(ae="paused",Ne.releaseAll(),je(),X.suspend(),ve("pause"))},lt=()=>{ae==="paused"&&(ae="playing",ve(null),X.resume(),Ie())},k=()=>{ce(),ae="title",X.resume(),ve("title")};Tn.onPause(()=>Je()),Tn.onContinue(()=>{ae!=="ended"||Q||!_v||!ne.resume||(Ne.releaseAll(),ne.resume(),ae="playing",ve(null),X.resume())}),window.addEventListener("keydown",U=>{U.code!=="Enter"||U.repeat||rt!=="title"&&rt!=="ended"&&rt!=="pause"||(U.preventDefault(),rt==="pause"?lt():$e())});const ut=U=>{var Y;U&&(window.parent===window||(Y=navigator.userActivation)!=null&&Y.hasBeenActive)&&U.focus({preventScroll:!0})};let rt=null,pt=!1;function Ae(){const U=pt&&rt===null;y.hidden===U&&($=null,ue=!0),y.hidden=!U,E.hidden=!U}let gt="title";const He=(U,Y,j,pe=!1)=>ke("button",{id:U,type:"button",class:pe?"toki-button toki-primary":"toki-button",text:Y,onclick:j}),Ze=(U,Y,j,pe)=>ke("div",{class:"toki-field"},[ke("span",{class:"toki-label",text:U}),ke("div",{class:"toki-segmented",role:"group","aria-label":U},Y.map(Re=>ke("button",{type:"button",class:"toki-segment","aria-pressed":String(j()===Re.id),text:Re.label,onclick:()=>{pe(Re.id),ve(rt)}})))]),b=(U,Y,j,pe,Re,me)=>{const Fe=ke("input",{type:"range",min:Y,max:j,step:pe,value:Re,"aria-label":U,oninput:()=>{me(Number(Fe.value)),s()}});return ke("label",{class:"toki-field"},[ke("span",{class:"toki-label",text:U}),Fe])},w=(U,Y,j)=>{const pe=ke("input",{type:"checkbox","aria-label":U,oninput:()=>{j(pe.checked),s()}});return pe.checked=Y,ke("label",{class:"toki-field toki-toggle"},[ke("span",{class:"toki-label",text:U}),pe])},q=()=>Rm.length>0&&Tn.hasStore()?He("toki-store","Store",()=>Tn.openStore()):null;function ve(U){if(rt=U,Ae(),T.hidden=U===null,T.dataset.screen=U??"",h.hidden=ae!=="playing"&&ae!=="paused",$=null,U===null){T.replaceChildren(),ut(u);return}let Y;if(U==="title")Y=ke("div",{class:"toki-panel toki-title"},[ke("h1",{text:Bn(t.title)}),ke("p",{class:"toki-tagline",text:Bn(t.tagline)}),ke("p",{class:"toki-briefing",text:Bn(t.briefing)}),...(t.options||[]).map(j=>Ze(Bn(j.label),j.choices.map(pe=>({id:pe.id,label:Bn(pe.label)})),()=>he[j.id],pe=>{he[j.id]=pe})),ke("div",{class:"toki-row"},[He("toki-play","Play",$e,!0),q(),He("toki-settings","Settings",()=>{gt="title",ve("settings")}),He("toki-controls","Controls",()=>{gt="title",ve("controls")})])]);else if(U==="pause")Y=ke("div",{class:"toki-panel"},[ke("h2",{text:"Paused"}),ke("div",{class:"toki-column"},[He("toki-resume","Resume",lt,!0),q(),He("toki-settings","Settings",()=>{gt="pause",ve("settings")}),He("toki-controls","Controls",()=>{gt="pause",ve("controls")}),He("toki-restart","Restart",$e),He("toki-title","Quit to title",k)])]);else if(U==="ended"){const j=Math.max(0,Math.floor(ne.snapshot().score||0)),pe=Re=>Re.toLocaleString("en-US");Y=ke("div",{class:`toki-panel toki-ended ${Q?"toki-won":"toki-lost"}`},[ke("p",{class:"toki-tagline",text:Q?"Run complete":"Run over"}),ke("h2",{text:Bn(de.title)||(Q?"You made it":"Not this time")}),de.reason?ke("p",{class:"toki-briefing",text:Bn(de.reason)}):null,ke("div",{class:"toki-scoreline"},[ke("div",{class:"toki-score"},[ke("span",{class:"toki-label",text:"Score"}),ke("strong",{text:pe(j)})]),ke("div",{class:"toki-score toki-best"},[ke("span",{class:"toki-label",text:de.newBest?"New best":"Best"}),ke("strong",{text:pe(Math.max(r,j))})])]),de.results.length?ke("dl",{class:"toki-results"},de.results.flatMap(Re=>[ke("dt",{text:Bn(Re.label)}),ke("dd",{text:Bn(Re.value)})])):null,ke("div",{class:"toki-row"},[He("toki-again","Play again",$e,!0),!Q&&_v&&ne.resume&&Tn.hasContinue()?He("toki-continue","Continue",()=>Tn.offerContinue()):null,q(),He("toki-title","Title",k)])])}else if(U==="settings")Y=ke("div",{class:"toki-panel"},[ke("h2",{text:"Settings"}),b("Volume",0,1,.05,n.volume,j=>{n.volume=j,D.gain.value=j}),b("Look sensitivity",.2,3,.1,n.sensitivity,j=>{n.sensitivity=j}),w("Invert look up and down",n.invertY,j=>{n.invertY=j}),Ze("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>n.quality,j=>{n.quality=j,S.shadowMap.enabled=j!=="low",C=1,P=!1,R=0,L(),s()}),w("Reduce motion",n.reducedMotion,j=>{n.reducedMotion=j}),ke("div",{class:"toki-row"},[He("toki-back","Back",()=>ve(gt),!0)])]);else{const j=[["Move",mv[0][1],"Left stick"],["Look",mv[1][1],"Right stick"],...Te.map(pe=>[t.actions[pe],gv[pe].keyboard,gv[pe].controller]),["Pause","Esc or P","Start"]];Y=ke("div",{class:"toki-panel"},[ke("h2",{text:"Controls"}),ke("table",{class:"toki-table"},[ke("thead",{},[ke("tr",{},[ke("th",{text:""}),ke("th",{text:"Keyboard and mouse"}),ke("th",{text:"Controller"})])]),ke("tbody",{},j.map(([pe,Re,me])=>ke("tr",{},[ke("th",{text:pe}),ke("td",{text:Re}),ke("td",{text:me})])))]),ke("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),ke("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),ke("div",{class:"toki-row"},[He("toki-back","Back",()=>ve(gt),!0)])])}T.replaceChildren(Y),T.scrollTop=0,ut(Y.querySelector(".toki-primary"))}const ie=()=>{var j;const U=e.clientWidth||1,Y=e.clientHeight||1;L(),S.setSize(U,Y,!1),ne.camera.aspect=U/Y,ne.camera.updateProjectionMatrix(),c.width=U,c.height=Y,$=null,ue=!0,(j=ne.resize)==null||j.call(ne,U,Y)};new ResizeObserver(ie).observe(e),ie();const _e=new I,Ee=new I,se=[];let re=performance.now(),we=0,N=0;const fe=U=>{var Ce;const Y=(U-re)/1e3;re=U;const j=Math.min(Math.max(Y,0),1/20);if(N+=1,ue){ue=!1;const nt=le.layout();for(const ct of Le)ct(nt)}ae==="playing"?(Ne.beginFrame(j),ne.update(j,Ne),Oe+=1,Me+=j):(ae==="title"||ae==="ended")&&((Ce=ne.idle)==null||Ce.call(ne,j)),S.info.reset(),ne.render?ne.render(S):S.render(ne.scene,ne.camera);const pe=Y>.25;ae!=="paused"&&!pe&&(se.push(Y),se.length>90&&se.shift());const Re=se.reduce((nt,ct)=>nt+ct,0)/Math.max(1,se.length),me=Re>0?1/Re:0;if(N%6===0&&X.state==="running"){B.getFloatTimeDomainData(W);let nt=0;for(let ct=0;ct<W.length;ct+=1)nt+=W[ct]*W[ct];z=Math.max(z,Math.sqrt(nt/W.length))}if(pe)we=0;else if(ae!=="paused"&&se.length>=45&&!P){if(R>0)me<R*1.1&&(P=!0,C=1,L(),se.length=0),R=0,we=0;else if(we=me<50?we+Y:0,we>1.5&&C>.5){const nt=C===1;nt&&(R=me),C=Math.max(.5,C*(nt?.7:.85)),L(),we=0,se.length=0}}const Fe=ne.snapshot();ne.camera.getWorldPosition(Ee),ne.camera.getWorldDirection(_e);const Ke={phase:ae,score:Math.max(0,Math.floor(Fe.score||0)),progress:Math.min(1,Math.max(0,Fe.progress||0)),health:Math.min(1,Math.max(0,Fe.health??1)),stats:Fe.stats||{},tick:Oe,runSeconds:Me,fps:me,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,audioPeak:z,camera:[Ee.x,Ee.y,Ee.z],yaw:Math.atan2(_e.x,_e.z),pitch:Math.asin(Math.max(-1,Math.min(1,_e.y))),device:Ne.device};Tn.report(Ke),N===2&&Tn.ready(),window.requestAnimationFrame(fe)};ve("title"),window.requestAnimationFrame(fe)}function iC(){const t=va.useRef(null),e=va.useRef(!1);return va.useEffect(()=>{e.current||!t.current||(e.current=!0,nC(qR,t.current))},[]),Pv.jsx("div",{id:"game-root",ref:t,style:{width:"100%",height:"100%"}})}Ix(document.getElementById("root")).render(Pv.jsx(iC,{}));
