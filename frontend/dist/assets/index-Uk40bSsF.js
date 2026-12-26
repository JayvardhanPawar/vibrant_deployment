var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function x(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var S=x.prototype=new b;S.constructor=x,_(S,y.prototype),S.isPureReactComponent=!0;var C=Array.isArray;function w(){}var T={H:null,A:null,T:null,S:null},E=Object.prototype.hasOwnProperty;function D(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function O(e,t){return D(e.type,t,e.props)}function k(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function A(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var j=/\/+/g;function M(e,t){return typeof e==`object`&&e&&e.key!=null?A(``+e.key):t.toString(36)}function N(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(w,w):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function P(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,P(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+M(e,0):a,C(o)?(i=``,c!=null&&(i=c.replace(j,`$&/`)+`/`),P(o,r,i,``,function(e){return e})):o!=null&&(k(o)&&(o=O(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(j,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(C(e))for(var u=0;u<e.length;u++)a=e[u],s=l+M(a,u),c+=P(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+M(a,u++),c+=P(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return P(N(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function F(e,t,n){if(e==null)return e;var r=[],i=0;return P(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function ee(e){if(e._status===-1){var t=e._result,n=t();n.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t,n.status===void 0&&(n.status=`fulfilled`,n.value=t))},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t,n.status===void 0&&(n.status=`rejected`,n.reason=t))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var te=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function I(e){var t=T.T,n={};n.types=t===null?null:t.types,T.T=n;try{var r=e(),i=T.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(w,te)}catch(e){te(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),T.T=t}}function ne(e){var t=T.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else I(ne.bind(null,e))}var L={map:F,forEach:function(e,t,n){F(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return F(e,function(){t++}),t},toArray:function(e){return F(e,function(e){return e})||[]},only:function(e){if(!k(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=L,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=x,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=T,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return T.H.useMemoCache(e)}},e.addTransitionType=ne,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!E.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return D(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)E.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return D(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=k,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:ee}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=I,e.unstable_useCacheRefresh=function(){return T.H.useCacheRefresh()},e.use=function(e){return T.H.use(e)},e.useActionState=function(e,t,n){return T.H.useActionState(e,t,n)},e.useCallback=function(e,t){return T.H.useCallback(e,t)},e.useContext=function(e){return T.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return T.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return T.H.useEffect(e,t)},e.useEffectEvent=function(e){return T.H.useEffectEvent(e)},e.useId=function(){return T.H.useId()},e.useImperativeHandle=function(e,t,n){return T.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return T.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return T.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return T.H.useMemo(e,t)},e.useOptimistic=function(e,t){return T.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return T.H.useReducer(e,t,n)},e.useRef=function(e){return T.H.useRef(e)},e.useState=function(e){return T.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return T.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return T.H.useTransition()},e.version=`19.3.1`})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,S||(S=!0,O());else{var t=n(l);t!==null&&j(x,t.startTime-e)}}}var S=!1,C=-1,w=5,T=-1;function E(){return g?!0:!(e.unstable_now()-T<w)}function D(){if(g=!1,S){var t=e.unstable_now();T=t;var i=!0;try{a:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{b:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&E());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break b}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&j(x,u.startTime-t),i=!1}}break a}finally{d=null,f=a,p=!1}i=void 0}}finally{i?O():S=!1}}}var O;if(typeof y==`function`)O=function(){y(D)};else if(typeof MessageChannel<`u`){var k=new MessageChannel,A=k.port2;k.port1.onmessage=D,O=function(){A.postMessage(null)}}else O=function(){_(D,0)};function j(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):w=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,j(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,O()))),r},e.unstable_shouldYield=E,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`);function c(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}var l=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return c(e,t,null,r)},e.flushSync=function(e){var t=l.T,n=i.p;try{if(l.T=null,i.p=2,e)return e()}finally{l.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=d(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=d(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return l.H.useFormState(e,t,n)},e.useFormStatus=function(){return l.H.useHostTransitionStatus()},e.version=`19.3.1`})),m=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=o((e=>{var t=f(),n=u(),r=m();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function d(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=p(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var x=null,S=null;function C(e,t,n){return e===n||e===t&&(x=e,!0)}function w(e,t,n){return e===n?(S=e,!1):e===t&&(S!==null&&(x=e),!0)}function T(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function E(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var D=Object.assign,O=Symbol.for(`react.element`),k=Symbol.for(`react.transitional.element`),A=Symbol.for(`react.portal`),j=Symbol.for(`react.fragment`),M=Symbol.for(`react.strict_mode`),N=Symbol.for(`react.profiler`),P=Symbol.for(`react.consumer`),F=Symbol.for(`react.context`),ee=Symbol.for(`react.forward_ref`),te=Symbol.for(`react.suspense`),I=Symbol.for(`react.suspense_list`),ne=Symbol.for(`react.memo`),L=Symbol.for(`react.lazy`),re=Symbol.for(`react.activity`),R=Symbol.for(`react.legacy_hidden`),z=Symbol.for(`react.memo_cache_sentinel`),ie=Symbol.for(`react.view_transition`),ae=Symbol.for(`react.recoverable`),oe=Symbol.iterator;function se(e){return typeof e!=`object`||!e?null:(e=oe&&e[oe]||e[`@@iterator`],typeof e==`function`?e:null)}var ce=Symbol.for(`react.client.reference`);function le(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===ce?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case j:return`Fragment`;case N:return`Profiler`;case M:return`StrictMode`;case te:return`Suspense`;case I:return`SuspenseList`;case re:return`Activity`;case ie:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case A:return`Portal`;case F:return e.displayName||`Context`;case P:return(e._context.displayName||`Context`)+`.Consumer`;case ee:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case ne:return t=e.displayName||null,t===null?le(e.type)||`Memo`:t;case L:t=e._payload,e=e._init;try{return le(e(t))}catch{}}return null}var B=Array.isArray,V=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,H=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ue={pending:!1,data:null,method:null,action:null},de=[],fe=-1;function pe(e){return{current:e}}function me(e){0>fe||(e.current=de[fe],de[fe]=null,fe--)}function U(e,t){fe++,de[fe]=e.current,e.current=t}var he=pe(null),ge=pe(null),_e=pe(null),ve=pe(null);function ye(e,t){switch(U(_e,t),U(ge,e),U(he,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=up(t),e=dp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}me(he),U(he,e)}function be(){me(he),me(ge),me(_e)}function xe(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,U(ve,e)),t=he.current;var n=dp(t,e.type);t!==n&&(U(ge,e),U(he,n))}function Se(e){ge.current===e&&(me(he),me(ge)),ve.current===e&&(me(ve),sh._currentValue=ue)}var Ce,we;function Te(e){if(Ce===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Ce=t&&t[1]||``,we=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Ce+e+we}var Ee=!1;function De(e,t){if(!e||Ee)return``;Ee=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Ee=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Te(n):``}function Oe(e,t){switch(e.tag){case 26:case 27:case 5:return Te(e.type);case 16:return Te(`Lazy`);case 13:return e.child!==t&&t!==null?Te(`Suspense Fallback`):Te(`Suspense`);case 19:return Te(`SuspenseList`);case 0:case 15:return De(e.type,!1);case 11:return De(e.type.render,!1);case 1:return De(e.type,!0);case 31:return Te(`Activity`);case 30:return Te(`ViewTransition`);default:return``}}function ke(e){try{var t=``,n=null;do t+=Oe(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Ae=Object.prototype.hasOwnProperty,je=t.unstable_scheduleCallback,Me=t.unstable_cancelCallback,Ne=t.unstable_shouldYield,Pe=t.unstable_requestPaint,Fe=t.unstable_now,Ie=t.unstable_getCurrentPriorityLevel,Le=t.unstable_ImmediatePriority,Re=t.unstable_UserBlockingPriority,ze=t.unstable_NormalPriority,Be=t.unstable_LowPriority,Ve=t.unstable_IdlePriority,He=t.log,Ue=t.unstable_setDisableYieldValue,We=null,Ge=null;function Ke(e){if(typeof He==`function`&&Ue(e),Ge&&typeof Ge.setStrictMode==`function`)try{Ge.setStrictMode(We,e)}catch{}}var qe=Math.clz32?Math.clz32:Xe,Je=Math.log,Ye=Math.LN2;function Xe(e){return e>>>=0,e===0?32:31-(Je(e)/Ye|0)|0}var Ze=256,Qe=262144,$e=4194304;function et(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function tt(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&134217727;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=et(n))):i=et(o):i=et(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=et(n))):i=et(o)):i=et(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function nt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function rt(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-qe(n),i=1<<r;t|=e[r],n&=~i}return t}function it(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function at(){var e=$e;return $e<<=1,!($e&62914560)&&($e=4194304),e}function ot(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function st(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function ct(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-qe(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&lt(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function lt(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-qe(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function ut(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-qe(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function dt(e,t){var n=t&-t;return n=n&42?1:ft(n),(n&(e.suspendedLanes|t))===0?n:0}function ft(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function pt(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function mt(){var e=H.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function ht(e,t){var n=H.p;try{return H.p=e,t()}finally{H.p=n}}var gt=Math.random().toString(36).slice(2),_t=`__reactFiber$`+gt,vt=`__reactProps$`+gt,yt=`__reactContainer$`+gt,bt=`__reactEvents$`+gt,xt=`__reactListeners$`+gt,St=`__reactHandles$`+gt,Ct=`__reactResources$`+gt,wt=`__reactMarker$`+gt,Tt=`__reactLoad$`+gt;function Et(e){delete e[_t],delete e[vt],delete e[xt],delete e[St]}function Dt(e){var t;if(t=e[_t])return t;for(var n=e.parentNode;n;){if(t=n[yt]||n[_t]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[_t])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function Ot(e){if(e=e[_t]||e[yt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function kt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function At(e){var t=e[Ct];return t||=e[Ct]={hoistableStyles:new Map,hoistableScripts:new Map},t}function jt(e){e[wt]=!0}function Mt(e){e[Tt]=void 0}var Nt=new Set,Pt={};function Ft(e,t){It(e,t),It(e+`Capture`,t)}function It(e,t){for(Pt[e]=t,e=0;e<t.length;e++)Nt.add(t[e])}var Lt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Rt={},zt={};function Bt(e){return Ae.call(zt,e)?!0:Ae.call(Rt,e)?!1:Lt.test(e)?zt[e]=!0:(Rt[e]=!0,!1)}var W=!1;function Vt(){var e=W;return W=!1,e}function Ht(e,t,n){if(Bt(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function Ut(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function Wt(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function Gt(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function Kt(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function qt(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Jt(e){if(!e._valueTracker){var t=Kt(e)?`checked`:`value`;e._valueTracker=qt(e,t,``+e[t])}}function Yt(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=Kt(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var Xt=/[\n"\\]/g;function Zt(e){return e.replace(Xt,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function Qt(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+Gt(t)):e.value!==``+Gt(t)&&(e.value=``+Gt(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):en(e,Gt(n)):o===`number`&&e.value==t?en(e,Gt(e.value)):en(e,Gt(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+Gt(s):e.removeAttribute(`name`)}function $t(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){Jt(e);return}n=n==null?``:``+Gt(n),t=t==null?n:``+Gt(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),Jt(e)}function en(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function tn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+Gt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function nn(e,t,n){t!=null&&(t=``+Gt(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+Gt(n)}function rn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(B(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=Gt(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),Jt(e)}function an(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var on=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function sn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||on.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function cn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,W=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(sn(e,a,r),W=!0)}else for(var o in t)t.hasOwnProperty(o)&&sn(e,o,t[o])}function ln(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var un=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),dn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function fn(e){return dn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function pn(){}var mn=null;function hn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var gn=null,_n=null;function G(e){var t=Ot(e);if(t&&(e=t.stateNode)){var n=e[vt]||null;a:switch(e=t.stateNode,t.type){case`input`:if(Qt(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+Zt(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[vt]||null;if(!a)throw Error(i(90));Qt(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&Yt(r)}break a;case`textarea`:nn(e,n.value,n.defaultValue);break a;case`select`:t=n.value,t!=null&&tn(e,!!n.multiple,t,!1)}}}var vn=!1;function yn(e,t,n){if(vn)return e(t,n);vn=!0;try{return e(t)}finally{if(vn=!1,(gn!==null||_n!==null)&&(Ld(),gn&&(t=gn,e=_n,_n=gn=null,G(t),e)))for(t=0;t<e.length;t++)G(e[t])}}function bn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[vt]||null;if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var xn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,Sn=!1;if(xn)try{var Cn={};Object.defineProperty(Cn,"passive",{get:function(){Sn=!0}}),window.addEventListener(`test`,Cn,Cn),window.removeEventListener(`test`,Cn,Cn)}catch{Sn=!1}var wn=null,Tn=null,En=null;function Dn(){if(En)return En;var e,t=Tn,n=t.length,r,i=`value`in wn?wn.value:wn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return En=i.slice(e,1<r?1-r:void 0)}function On(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function kn(){return!0}function An(){return!1}function jn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?kn:An,this.isPropagationStopped=An,this}return D(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=kn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=kn)},persist:function(){},isPersistent:kn}),t}var K={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Mn=jn(K),q=D({},K,{view:0,detail:0}),Nn=jn(q),Pn,Fn,In,Ln=D({},q,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Jn,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==In&&(In&&e.type===`mousemove`?(Pn=e.screenX-In.screenX,Fn=e.screenY-In.screenY):Fn=Pn=0,In=e),Pn)},movementY:function(e){return`movementY`in e?e.movementY:Fn}}),Rn=jn(Ln),zn=jn(D({},Ln,{dataTransfer:0})),Bn=jn(D({},q,{relatedTarget:0})),Vn=jn(D({},K,{animationName:0,elapsedTime:0,pseudoElement:0})),Hn=jn(D({},K,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),Un=jn(D({},K,{data:0})),Wn={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},Gn={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},Kn={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function qn(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Kn[e])?!!t[e]:!1}function Jn(){return qn}var Yn=jn(D({},q,{key:function(e){if(e.key){var t=Wn[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=On(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?Gn[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Jn,charCode:function(e){return e.type===`keypress`?On(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?On(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),Xn=jn(D({},Ln,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),J=jn(D({},K,{submitter:0})),Zn=jn(D({},q,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Jn})),Qn=jn(D({},K,{propertyName:0,elapsedTime:0,pseudoElement:0})),$n=jn(D({},Ln,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),er=jn(D({},K,{newState:0,oldState:0,source:0})),tr=[9,13,27,32],nr=xn&&`CompositionEvent`in window,rr=null;xn&&`documentMode`in document&&(rr=document.documentMode);var ir=xn&&`TextEvent`in window&&!rr,ar=xn&&(!nr||rr&&8<rr&&11>=rr),or=` `,sr=!1;function cr(e,t){switch(e){case`keyup`:return tr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function lr(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var ur=!1;function dr(e,t){switch(e){case`compositionend`:return lr(t);case`keypress`:return t.which===32?(sr=!0,or):null;case`textInput`:return e=t.data,e===or&&sr?null:e;default:return null}}function fr(e,t){if(ur)return e===`compositionend`||!nr&&cr(e,t)?(e=Dn(),En=Tn=wn=null,ur=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return ar&&t.locale!==`ko`?null:t.data;default:return null}}var pr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function mr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!pr[e.type]:t===`textarea`}function hr(e,t,n,r){gn?_n?_n.push(r):_n=[r]:gn=r,t=qf(t,`onChange`),0<t.length&&(n=new Mn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var gr=null,_r=null;function vr(e){Bf(e,0)}function yr(e){if(Yt(kt(e)))return e}function br(e,t){if(e===`change`)return t}var xr=!1;if(xn){var Sr;if(xn){var Cr=`oninput`in document;if(!Cr){var wr=document.createElement(`div`);wr.setAttribute(`oninput`,`return;`),Cr=typeof wr.oninput==`function`}Sr=Cr}else Sr=!1;xr=Sr&&(!document.documentMode||9<document.documentMode)}function Tr(){gr&&(gr.detachEvent(`onpropertychange`,Er),_r=gr=null)}function Er(e){if(e.propertyName===`value`&&yr(_r)){var t=[];hr(t,_r,e,hn(e)),yn(vr,t)}}function Dr(e,t,n){e===`focusin`?(Tr(),gr=t,_r=n,gr.attachEvent(`onpropertychange`,Er)):e===`focusout`&&Tr()}function Or(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return yr(_r)}function kr(e,t){if(e===`click`)return yr(t)}function Ar(e,t){if(e===`input`||e===`change`)return yr(t)}function jr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Mr=typeof Object.is==`function`?Object.is:jr;function Nr(e,t){if(Mr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Ae.call(t,i)||!Mr(e[i],t[i]))return!1}return!0}function Pr(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Fr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Ir(e,t){var n=Fr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=Fr(n)}}function Lr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Lr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Rr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Pr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Pr(e.document)}return t}function zr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Br=xn&&`documentMode`in document&&11>=document.documentMode,Vr=null,Hr=null,Ur=null,Wr=!1;function Gr(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Wr||Vr==null||Vr!==Pr(r)||(r=Vr,`selectionStart`in r&&zr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Ur&&Nr(Ur,r)||(Ur=r,r=qf(Hr,`onSelect`),0<r.length&&(t=new Mn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Vr)))}function Kr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var qr={animationend:Kr(`Animation`,`AnimationEnd`),animationiteration:Kr(`Animation`,`AnimationIteration`),animationstart:Kr(`Animation`,`AnimationStart`),transitionrun:Kr(`Transition`,`TransitionRun`),transitionstart:Kr(`Transition`,`TransitionStart`),transitioncancel:Kr(`Transition`,`TransitionCancel`),transitionend:Kr(`Transition`,`TransitionEnd`)},Jr={},Yr={};xn&&(Yr=document.createElement(`div`).style,`AnimationEvent`in window||(delete qr.animationend.animation,delete qr.animationiteration.animation,delete qr.animationstart.animation),`TransitionEvent`in window||delete qr.transitionend.transition);function Xr(e){if(Jr[e])return Jr[e];if(!qr[e])return e;var t=qr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Yr)return Jr[e]=t[n];return e}var Zr=Xr(`animationend`),Qr=Xr(`animationiteration`),$r=Xr(`animationstart`),ei=Xr(`transitionrun`),ti=Xr(`transitionstart`),ni=Xr(`transitioncancel`),ri=Xr(`transitionend`),ii=new Map,ai=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);ai.push(`scrollEnd`);function oi(e,t){ii.set(e,t),Ft(t,[e])}var si=0;function ci(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=vd.identifierPrefix;var n=si++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function li(e){if(e==null||typeof e==`string`)return e;var t=null,n=Ed;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function ui(e,t){return e=li(e),t=li(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var di=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},fi=[],pi=0,mi=0;function hi(){for(var e=pi,t=mi=pi=0;t<e;){var n=fi[t];fi[t++]=null;var r=fi[t];fi[t++]=null;var i=fi[t];fi[t++]=null;var a=fi[t];if(fi[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&yi(n,i,a)}}function gi(e,t,n,r){fi[pi++]=e,fi[pi++]=t,fi[pi++]=n,fi[pi++]=r,mi|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function _i(e,t,n,r){return gi(e,t,n,r),bi(e)}function vi(e,t){return gi(e,null,null,t),bi(e)}function yi(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-qe(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function bi(e){if(50<Dd)throw Dd=0,Od=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var xi={};function Si(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ci(e,t,n,r){return new Si(e,t,n,r)}function wi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ti(e,t){var n=e.alternate;return n===null?(n=Ci(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Ei(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Di(e,t,n,r,a,o){var s=0;if(r=e,typeof r==`function`)wi(r)&&(s=1);else if(typeof r==`string`)s=qm(e,n,he.current)?26:e===`html`||e===`head`||e===`body`?27:5;else a:switch(r){case re:return e=Ci(31,n,t,a),e.elementType=re,e.lanes=o,e;case j:return Oi(n.children,a,o,t);case M:s=8,a|=24;break;case N:return e=Ci(12,n,t,a|2),e.elementType=N,e.lanes=o,e;case te:return e=Ci(13,n,t,a),e.elementType=te,e.lanes=o,e;case I:return e=Ci(19,n,t,a),e.elementType=I,e.lanes=o,e;case R:case ie:return e=a|32,e=Ci(30,n,t,e),e.elementType=ie,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case F:s=10;break a;case P:s=9;break a;case ee:s=11;break a;case ne:s=14;break a;case L:s=16,r=null;break a}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=Ci(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function Oi(e,t,n,r){return e=Ci(7,e,r,t),e.lanes=n,e}function ki(e,t,n){return e=Ci(6,e,null,t),e.lanes=n,e}function Ai(e){var t=Ci(18,null,null,0);return t.stateNode=e,t}function ji(e,t,n){return t=Ci(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Mi=new WeakMap;function Ni(e,t){if(typeof e==`object`&&e){var n=Mi.get(e);return n===void 0?(t={value:e,source:t,stack:ke(t)},Mi.set(e,t),t):n}return{value:e,source:t,stack:ke(t)}}var Pi=[],Fi=0,Ii=null,Li=0,Ri=[],zi=0,Bi=null,Vi=1,Hi=``;function Ui(e,t){Pi[Fi++]=Li,Pi[Fi++]=Ii,Ii=e,Li=t}function Wi(e,t,n){Ri[zi++]=Vi,Ri[zi++]=Hi,Ri[zi++]=Bi,Bi=e;var r=Vi;e=Hi;var i=32-qe(r)-1;r&=~(1<<i),n+=1;var a=32-qe(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Vi=1<<32-qe(t)+i|n<<i|r,Hi=a+e}else Vi=1<<a|n<<i|r,Hi=e}function Gi(e){e.return!==null&&(Ui(e,1),Wi(e,1,0))}function Ki(e){for(;e===Ii;)Ii=Pi[--Fi],Pi[Fi]=null,Li=Pi[--Fi],Pi[Fi]=null;for(;e===Bi;)Bi=Ri[--zi],Ri[zi]=null,Hi=Ri[--zi],Ri[zi]=null,Vi=Ri[--zi],Ri[zi]=null}function qi(e,t){Ri[zi++]=Vi,Ri[zi++]=Hi,Ri[zi++]=Bi,Vi=t.id,Hi=t.overflow,Bi=e}var Ji=null,Yi=null,Y=!1,Xi=null,Zi=!1,Qi=Error(i(519));function $i(e){throw aa(Ni(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),Qi}function ea(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[_t]=e,t[vt]=r,n){case`dialog`:$(`cancel`,t),$(`close`,t);break;case`iframe`:case`object`:case`embed`:$(`load`,t);break;case`video`:case`audio`:for(n=0;n<Rf.length;n++)$(Rf[n],t);break;case`source`:$(`error`,t);break;case`img`:case`image`:case`link`:$(`error`,t),$(`load`,t);break;case`details`:$(`toggle`,t);break;case`input`:$(`invalid`,t),$t(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:$(`invalid`,t);break;case`textarea`:$(`invalid`,t),rn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||$f(t.textContent,n)?(r.popover!=null&&($(`beforetoggle`,t),$(`toggle`,t)),r.onScroll!=null&&$(`scroll`,t),r.onScrollEnd!=null&&$(`scrollend`,t),r.onClick!=null&&(t.onclick=pn),t=!0):t=!1,t||$i(e,!0)}function ta(e){for(Ji=e.return;Ji;)switch(Ji.tag){case 5:case 31:case 13:Zi=!1;return;case 27:case 3:Zi=!0;return;default:Ji=Ji.return}}function na(e){if(e!==Ji)return!1;if(!Y)return ta(e),Y=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&Yi&&$i(e),ta(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));Yi=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));Yi=dm(e)}else t===27?(t=Yi,Sp(e.type)?(e=um,um=null,Yi=e):Yi=t):Yi=Ji?lm(e.stateNode.nextSibling):null;return!0}function ra(){Yi=Ji=null,Y=!1}function ia(){var e=Xi;return e!==null&&(ud===null?ud=e:ud.push.apply(ud,e),Xi=null),e}function aa(e){Xi===null?Xi=[e]:Xi.push(e)}var oa=pe(null),sa=null,ca=null;function la(e,t,n){U(oa,t._currentValue),t._currentValue=n}function ua(e){e._currentValue=oa.current,me(oa)}function da(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function fa(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;a:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),da(o.return,n,e),r||(s=null);break a}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),da(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),da(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function pa(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;Mr(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===ve.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}a=a.return}return e!==null&&fa(t,e,n,r),t.flags|=262144,e!==null}function ma(e){for(e=e.firstContext;e!==null;){if(!Mr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ha(e){sa=e,ca=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function ga(e){return va(sa,e)}function _a(e,t){return sa===null&&ha(e),va(e,t)}function va(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},ca===null){if(e===null)throw Error(i(308));ca=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else ca=ca.next=t;return n}var ya=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},ba=t.unstable_scheduleCallback,xa=t.unstable_NormalPriority,Sa={$$typeof:F,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ca(){return{controller:new ya,data:new Map,refCount:0}}function wa(e){e.refCount--,e.refCount===0&&ba(xa,function(){e.controller.abort()})}function Ta(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Ea=null;function Da(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Oa=null,ka=0,Aa=0,ja=null;function Ma(e,t){if(Oa===null){var n=Oa=[];ka=0,Aa=Nf(),ja={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return ka++,t.then(Na,Na),t}function Na(){if(--ka===0&&(Ea=null,Oa!==null)){ja!==null&&(ja.status=`fulfilled`);var e=Oa;Oa=null,Aa=0,ja=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Pa(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Fa=V.S;V.S=function(e,t){if(pd=Fe(),typeof t==`object`&&t&&typeof t.then==`function`&&Ma(e,t),Ea!==null)for(var n=yf;n!==null;)Ta(n,Ea),n=n.next;if(n=e.types,n!==null){for(var r=yf;r!==null;)Ta(r,n),r=r.next;if(Aa!==0){r=Ea,r===null&&(r=Ea=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Fa!==null&&Fa(e,t)};var Ia=pe(null);function La(){var e=Ia.current;return e===null?Xu.pooledCache:e}function Ra(e,t){t===null?U(Ia,Ia.current):U(Ia,t.pool)}function za(){var e=La();return e===null?null:{parent:Sa._currentValue,pool:e}}var Ba=Error(i(460)),Va=Error(i(474)),Ha=Error(i(542)),Ua={then:function(){}};function Wa(e){return e=e.status,e===`fulfilled`||e===`rejected`}function Ga(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(pn,pn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Ya(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(pn,pn);else{if(e=Xu,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Ya(e),e}throw qa=t,Ba}}function Ka(e){try{var t=e._init;return t(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(qa=e,Ba):e}}var qa=null;function Ja(){if(qa===null)throw Error(i(459));var e=qa;return qa=null,e}function Ya(e){if(e===Ba||e===Ha)throw Error(i(483))}var Xa=null,Za=0;function Qa(e){var t=Za;return Za+=1,Xa===null&&(Xa=[]),Ga(Xa,e,t)}function $a(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function eo(e,t){throw t.$$typeof===O?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function to(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=Ti(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=134217730,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=134217730),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=ki(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===j?(e=d(e,t,n.props.children,r,n.key),$a(e,n),e):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===L&&Ka(i)===t.type)?(t=a(t,n.props),$a(t,n),t.return=e,t):(t=Di(n.type,n.key,n.props,null,e.mode,r),$a(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=ji(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=Oi(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=ki(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case k:return n=Di(t.type,t.key,t.props,null,e.mode,n),$a(n,t),n.return=e,n;case A:return t=ji(t,e.mode,n),t.return=e,t;case L:return t=Ka(t),f(e,t,n)}if(B(t)||se(t))return t=Oi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,Qa(t),n);if(t.$$typeof===F)return f(e,_a(e,t),n);eo(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case k:return n.key===i?l(e,t,n,r):null;case A:return n.key===i?u(e,t,n,r):null;case L:return n=Ka(n),p(e,t,n,r)}if(B(n)||se(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,Qa(n),r);if(n.$$typeof===F)return p(e,t,_a(e,n),r);eo(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case k:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case A:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case L:return r=Ka(r),m(e,t,n,r,i)}if(B(r)||se(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,Qa(r),i);if(r.$$typeof===F)return m(e,t,n,_a(t,r),i);eo(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),Y&&Ui(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return Y&&Ui(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),Y&&Ui(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),Y&&Ui(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return Y&&Ui(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),Y&&Ui(a,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===j&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case k:a:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===j){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),$a(c,o),c.return=e,e=c;break a}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===L&&Ka(l)===r.type){n(e,r.sibling),c=a(r,o.props),$a(c,o),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}o.type===j?(c=Oi(o.props.children,e.mode,c,o.key),$a(c,o),c.return=e,e=c):(c=Di(o.type,o.key,o.props,null,e.mode,c),$a(c,o),c.return=e,e=c)}return s(e);case A:a:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break a}n(e,r);break}t(e,r),r=r.sibling}c=ji(o,e.mode,c),c.return=e,e=c}return s(e);case L:return o=Ka(o),_(e,r,o,c)}if(B(o))return h(e,r,o,c);if(se(o)){if(l=se(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,Qa(o),c);if(o.$$typeof===F)return _(e,r,_a(e,o),c);eo(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=ki(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{Za=0;var i=_(e,t,n,r);return Xa=null,i}catch(t){if(t===Ba||t===Ha)throw t;var a=Ci(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var no=to(!0),ro=to(!1),io=!1;function ao(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function oo(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function so(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function co(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,Yu&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=bi(e),yi(e,null,n),t}return gi(e,r,t,n),bi(e)}function lo(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ut(e,n)}}function uo(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var fo=!1;function po(){if(fo){var e=ja;if(e!==null)throw e}}function mo(e,t,n,r){fo=!1;var i=e.updateQueue;io=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(Q&f)===f:(r&f)===f){f!==0&&f===Aa&&(fo=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});a:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break a}d=m;break a;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break a;d=D({},d,f);break a;case 2:io=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),id|=o,e.lanes=o,e.memoizedState=d}}function ho(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function go(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)ho(n[e],t)}var _o=pe(null),vo=pe(0);function yo(e,t){e=nd,U(vo,e),U(_o,t),nd=e|t.baseLanes}function bo(){U(vo,nd),U(_o,_o.current)}function xo(){nd=vo.current,me(_o),me(vo)}var So=pe(null),Co=null;function wo(e){var t=e.alternate;U(ko,ko.current&1),U(So,e),Co===null&&(t===null||_o.current!==null||t.memoizedState!==null)&&(Co=e)}function To(e){U(ko,ko.current),U(So,e),Co===null&&(Co=e)}function Eo(e){e.tag===22?(U(ko,ko.current),U(So,e),Co===null&&(Co=e)):Do()}function Do(){U(ko,ko.current),U(So,So.current)}function Oo(e){me(So),Co===e&&(Co=null),me(ko)}var ko=pe(0);function Ao(e,t){U(So,So.current),U(ko,t)}function jo(e){me(ko),me(So),Co===e&&(Co=null)}function Mo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var No=0,X=null,Po=null,Fo=null,Io=!1,Lo=!1,Ro=!1,zo=0,Bo=0,Vo=null,Ho=0;function Uo(){throw Error(i(321))}function Wo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Mr(e[n],t[n]))return!1;return!0}function Go(e,t,n,r,i,a){return No=a,X=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,V.H=e===null||e.memoizedState===null?cc:lc,Ro=!1,a=n(r,i),Ro=!1,Lo&&(a=qo(t,n,r,i)),Ko(e),a}function Ko(e){V.H=sc;var t=Po!==null&&Po.next!==null;if(No=0,Fo=Po=X=null,Io=!1,Bo=0,Vo=null,t)throw Error(i(300));e===null||Ec||(e=e.dependencies,e!==null&&ma(e)&&(Ec=!0))}function qo(e,t,n,r){X=e;var a=0;do{if(Lo&&(Vo=null),Bo=0,Lo=!1,25<=a)throw Error(i(301));if(a+=1,Fo=Po=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}V.H=uc,o=t(n,r)}while(Lo);return o}function Jo(){var e=V.H,t=e.useState()[0];return t=typeof t.then==`function`?ts(t):t,e=e.useState()[0],(Po===null?null:Po.memoizedState)!==e&&(X.flags|=1024),t}function Yo(){var e=zo!==0;return zo=0,e}function Xo(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Zo(e){if(Io){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Io=!1}No=0,Fo=Po=X=null,Lo=!1,Bo=zo=0,Vo=null}function Qo(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Fo===null?X.memoizedState=Fo=e:Fo=Fo.next=e,Fo}function $o(){if(Po===null){var e=X.alternate;e=e===null?null:e.memoizedState}else e=Po.next;var t=Fo===null?X.memoizedState:Fo.next;if(t!==null)Fo=t,Po=e;else{if(e===null)throw X.alternate===null?Error(i(467)):Error(i(310));Po=e,e={memoizedState:Po.memoizedState,baseState:Po.baseState,baseQueue:Po.baseQueue,queue:Po.queue,next:null},Fo===null?X.memoizedState=Fo=e:Fo=Fo.next=e}return Fo}function es(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ts(e){var t=Bo;return Bo+=1,Vo===null&&(Vo=[]),e=Ga(Vo,e,t),t=X,(Fo===null?t.memoizedState:Fo.next)===null&&(t=t.alternate,V.H=t===null||t.memoizedState===null?cc:lc),e}function ns(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return ts(e);if(e.$$typeof===ae)return;if(e.$$typeof===F)return ga(e)}throw Error(i(438,String(e)))}function rs(e){var t=null,n=X.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=X.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=es(),X.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=z;return t.index++,n}function is(e,t){return typeof t==`function`?t(e):t}function as(e){return os($o(),Po,e)}function os(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(No&f)===f:(Q&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===Aa&&(d=!0);else if((No&p)===p){u=u.next,p===Aa&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,X.lanes|=p,id|=p;f=u.action,Ro&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,X.lanes|=f,id|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!Mr(o,e.memoizedState)&&(Ec=!0,d&&(n=ja,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function ss(e){var t=$o(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);Mr(o,t.memoizedState)||(Ec=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function cs(e,t,n){var r=X,a=$o(),o=Y;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!Mr((Po||a).memoizedState,n);if(s&&(a.memoizedState=n,Ec=!0),a=a.queue,Ns(ds.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||Fo!==null&&!!(Fo.memoizedState.tag&1),Os(e?9:8,{destroy:void 0},us.bind(null,r,a,n,t),null),e){if(r.flags|=2048,Xu===null)throw Error(i(349));o||No&127||ls(r,t,n)}return n}function ls(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=X.updateQueue,t===null?(t=es(),X.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function us(e,t,n,r){t.value=n,t.getSnapshot=r,fs(t)&&ps(e)}function ds(e,t,n){return n(function(){fs(t)&&ps(e)})}function fs(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Mr(e,n)}catch{return!0}}function ps(e){var t=vi(e,2);t!==null&&Md(t,e,2)}function ms(e){var t=Qo();if(typeof e==`function`){var n=e;if(e=n(),Ro){Ke(!0);try{n()}finally{Ke(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:is,lastRenderedState:e},t}function hs(e,t,n,r){return e.baseState=n,os(e,Po,typeof r==`function`?r:is)}function gs(e,t,n,r,a){if(ic(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};V.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,_s(t,o)):(o.next=n.next,t.pending=n.next=o)}}function _s(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=V.T,o={};o.types=a===null?null:a.types,V.T=o;try{var s=n(i,r),c=V.S;c!==null&&c(o,s),vs(e,t,s)}catch(n){bs(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),V.T=a}}else try{a=n(i,r),vs(e,t,a)}catch(n){bs(e,t,n)}}function vs(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){ys(e,t,n)},function(n){return bs(e,t,n)}):ys(e,t,n)}function ys(e,t,n){t.status=`fulfilled`,t.value=n,xs(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,_s(e,n)))}function bs(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,xs(t),t=t.next;while(t!==r)}e.action=null}function xs(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Ss(e,t){return t}function Cs(e,t){if(Y){var n=Xu.formState;if(n!==null){a:{var r=X;if(Y){if(Yi){b:{for(var i=Yi,a=Zi;i.nodeType!==8;)if(!a||(i=lm(i.nextSibling),i===null)){i=null;break b}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){Yi=lm(i.nextSibling),r=i.data===`F!`;break a}}$i(r)}r=!1}r&&(t=n[0])}}return n=Qo(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ss,lastRenderedState:t},n.queue=r,n=tc.bind(null,X,r),r.dispatch=n,r=ms(!1),a=rc.bind(null,X,!1,r.queue),r=Qo(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=gs.bind(null,X,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function ws(e){return Ts($o(),Po,e)}function Ts(e,t,n){if(t=os(e,t,Ss)[0],e=as(is)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=ts(t)}catch(e){throw e===Ba?Ha:e}else r=t;t=$o();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(X.flags|=2048,Os(9,{destroy:void 0},Es.bind(null,i,n),null)),[r,a,e]}function Es(e,t){e.action=t}function Ds(e){var t=$o(),n=Po;if(n!==null)return Ts(t,n,e);$o(),t=t.memoizedState,n=$o();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Os(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=X.updateQueue,t===null&&(t=es(),X.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function ks(){return $o().memoizedState}function As(e,t,n,r){var i=Qo();X.flags|=e,i.memoizedState=Os(1|t,{destroy:void 0},n,r===void 0?null:r)}function js(e,t,n,r){var i=$o();r=r===void 0?null:r;var a=i.memoizedState.inst;Po!==null&&r!==null&&Wo(r,Po.memoizedState.deps)?i.memoizedState=Os(t,a,n,r):(X.flags|=e,i.memoizedState=Os(1|t,a,n,r))}function Ms(e,t){As(8390656,8,e,t)}function Ns(e,t){js(2048,8,e,t)}function Ps(e){X.flags|=4;var t=X.updateQueue;if(t===null)t=es(),X.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Fs(e){var t=$o().memoizedState;return Ps({ref:t,nextImpl:e}),function(){if(Yu&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function Is(e,t){return js(4,2,e,t)}function Ls(e,t){return js(4,4,e,t)}function Rs(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function zs(e,t,n){n=n==null?null:n.concat([e]),js(4,4,Rs.bind(null,t,e),n)}function Bs(){}function Vs(e,t){var n=$o();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&Wo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Hs(e,t){var n=$o();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&Wo(t,r[1]))return r[0];if(r=e(),Ro){Ke(!0);try{e()}finally{Ke(!1)}}return n.memoizedState=[r,t],r}function Us(e,t,n){return n===void 0||No&1073741824&&!(Q&261930)?e.memoizedState=t:(e.memoizedState=n,e=Ad(),X.lanes|=e,id|=e,n)}function Ws(e,t,n,r){return Mr(n,t)?n:_o.current===null?!(No&106)||No&1073741824&&!(Q&261930)?(Ec=!0,e.memoizedState=n):(e=Ad(),X.lanes|=e,id|=e,t):(e=Us(e,n,r),Mr(e,t)||(Ec=!0),e)}function Gs(e,t,n,r,i){var a=H.p;H.p=a!==0&&8>a?a:8;var o=V.T,s={};s.types=o===null?null:o.types,V.T=s,rc(e,!1,t,n);try{var c=i(),l=V.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?nc(e,t,Pa(c,r),kd(e)):nc(e,t,r,kd(e))}catch(n){nc(e,t,{then:function(){},status:`rejected`,reason:n},kd())}finally{H.p=a,o!==null&&s.types!==null&&(o.types=s.types),V.T=o}}function Ks(){}function qs(e,t,n,r){if(e.tag!==5)throw Error(i(476));var a=Js(e).queue;Gs(e,a,t,ue,n===null?Ks:function(){return Ys(e),n(r)})}function Js(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ue,baseState:ue,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:is,lastRenderedState:ue},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:is,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Ys(e){var t=Js(e);t.next===null&&(t=e.alternate.memoizedState),nc(e,t.next.queue,{},kd())}function Xs(){return ga(sh)}function Zs(){return $o().memoizedState}function Qs(){return $o().memoizedState}function $s(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=kd();e=so(n);var r=co(t,e,n);r!==null&&(Md(r,t,n),lo(r,t,n)),t={cache:Ca()},e.payload=t;return}t=t.return}}function ec(e,t,n){var r=kd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},ic(e)?ac(t,n):(n=_i(e,t,n,r),n!==null&&(Md(n,e,r),oc(n,t,r)))}function tc(e,t,n){nc(e,t,n,kd())}function nc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(ic(e))ac(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Mr(s,o))return gi(e,t,i,0),Xu===null&&hi(),!1}catch{}if(n=_i(e,t,i,r),n!==null)return Md(n,e,r),oc(n,t,r),!0}return!1}function rc(e,t,n,r){if(r={lane:2,revertLane:Nf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},ic(e)){if(t)throw Error(i(479))}else t=_i(e,n,r,2),t!==null&&Md(t,e,2)}function ic(e){var t=e.alternate;return e===X||t!==null&&t===X}function ac(e,t){Lo=Io=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function oc(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,ut(e,n)}}var sc={readContext:ga,use:ns,useCallback:Uo,useContext:Uo,useEffect:Uo,useImperativeHandle:Uo,useLayoutEffect:Uo,useInsertionEffect:Uo,useMemo:Uo,useReducer:Uo,useRef:Uo,useState:Uo,useDebugValue:Uo,useDeferredValue:Uo,useTransition:Uo,useSyncExternalStore:Uo,useId:Uo,useHostTransitionStatus:Uo,useFormState:Uo,useActionState:Uo,useOptimistic:Uo,useMemoCache:Uo,useCacheRefresh:Uo,useEffectEvent:Uo},cc={readContext:ga,use:ns,useCallback:function(e,t){return Qo().memoizedState=[e,t===void 0?null:t],e},useContext:ga,useEffect:Ms,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),As(4194308,4,Rs.bind(null,t,e),n)},useLayoutEffect:function(e,t){return As(4194308,4,e,t)},useInsertionEffect:function(e,t){As(4,2,e,t)},useMemo:function(e,t){var n=Qo();t=t===void 0?null:t;var r=e();if(Ro){Ke(!0);try{e()}finally{Ke(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=Qo();if(n!==void 0){var i=n(t);if(Ro){Ke(!0);try{n(t)}finally{Ke(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=ec.bind(null,X,e),[r.memoizedState,e]},useRef:function(e){var t=Qo();return e={current:e},t.memoizedState=e},useState:function(e){e=ms(e);var t=e.queue,n=tc.bind(null,X,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Bs,useDeferredValue:function(e,t){return Us(Qo(),e,t)},useTransition:function(){var e=ms(!1);return e=Gs.bind(null,X,e.queue,!0,!1),Qo().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=X,a=Qo();if(Y){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),Xu===null)throw Error(i(349));Q&127||ls(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,Ms(ds.bind(null,r,o,e),[e]),r.flags|=2048,Os(9,{destroy:void 0},us.bind(null,r,o,n,t),null),n},useId:function(){var e=Qo(),t=Xu.identifierPrefix;if(Y){var n=Hi,r=Vi;n=(r&~(1<<32-qe(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=zo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=Ho++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:Xs,useFormState:Cs,useActionState:Cs,useOptimistic:function(e){var t=Qo();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=rc.bind(null,X,!0,n),n.dispatch=t,[e,t]},useMemoCache:rs,useCacheRefresh:function(){return Qo().memoizedState=$s.bind(null,X)},useEffectEvent:function(e){var t=Qo(),n={impl:e};return t.memoizedState=n,function(){if(Yu&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},lc={readContext:ga,use:ns,useCallback:Vs,useContext:ga,useEffect:Ns,useImperativeHandle:zs,useInsertionEffect:Is,useLayoutEffect:Ls,useMemo:Hs,useReducer:as,useRef:ks,useState:function(){return as(is)},useDebugValue:Bs,useDeferredValue:function(e,t){return Ws($o(),Po.memoizedState,e,t)},useTransition:function(){var e=as(is)[0],t=$o().memoizedState;return[typeof e==`boolean`?e:ts(e),t]},useSyncExternalStore:cs,useId:Zs,useHostTransitionStatus:Xs,useFormState:ws,useActionState:ws,useOptimistic:function(e,t){return hs($o(),Po,e,t)},useMemoCache:rs,useCacheRefresh:Qs,useEffectEvent:Fs},uc={readContext:ga,use:ns,useCallback:Vs,useContext:ga,useEffect:Ns,useImperativeHandle:zs,useInsertionEffect:Is,useLayoutEffect:Ls,useMemo:Hs,useReducer:ss,useRef:ks,useState:function(){return ss(is)},useDebugValue:Bs,useDeferredValue:function(e,t){var n=$o();return Po===null?Us(n,e,t):Ws(n,Po.memoizedState,e,t)},useTransition:function(){var e=ss(is)[0],t=$o().memoizedState;return[typeof e==`boolean`?e:ts(e),t]},useSyncExternalStore:cs,useId:Zs,useHostTransitionStatus:Xs,useFormState:Ds,useActionState:Ds,useOptimistic:function(e,t){var n=$o();return Po===null?(n.baseState=e,[e,n.queue.dispatch]):hs(n,Po,e,t)},useMemoCache:rs,useCacheRefresh:Qs,useEffectEvent:Fs};function dc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:D({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var fc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=kd(),i=so(r);i.payload=t,n!=null&&(i.callback=n),t=co(e,i,r),t!==null&&(Md(t,e,r),lo(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=kd(),i=so(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=co(e,i,r),t!==null&&(Md(t,e,r),lo(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=kd(),r=so(n);r.tag=2,t!=null&&(r.callback=t),t=co(e,r,n),t!==null&&(Md(t,e,n),lo(t,e,n))}};function pc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Nr(n,r)||!Nr(i,a):!0}function mc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&fc.enqueueReplaceState(t,t.state,null)}function hc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=D({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function gc(e){di(e)}function _c(e){console.error(e)}function vc(e){di(e)}function yc(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function bc(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function xc(e,t,n){return n=so(n),n.tag=3,n.payload={element:null},n.callback=function(){yc(e,t)},n}function Sc(e){return e=so(e),e.tag=3,e}function Cc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){bc(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){bc(t,n,r),typeof i!=`function`&&(gd===null?gd=new Set([this]):gd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function wc(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&pa(t,n,a,!0),n=So.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Co===null?Wd():n.alternate===null&&rd===0&&(rd=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===Ua?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),pf(e,r,a)),!1;case 22:return n.flags|=65536,r===Ua?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),pf(e,r,a)),!1}throw Error(i(435,n.tag))}return pf(e,r,a),Wd(),!1}if(Y)return t=So.current,t===null?(r!==Qi&&(t=Error(i(423),{cause:r}),aa(Ni(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=Ni(r,n),a=xc(e.stateNode,r,a),uo(e,a),rd!==4&&(rd=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==Qi&&(e=Error(i(422),{cause:r}),aa(Ni(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=Ni(o,n),ld===null?ld=[o]:ld.push(o),rd!==4&&(rd=2),t===null)return!0;r=Ni(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=xc(n.stateNode,r,e),uo(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(gd===null||!gd.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=Sc(a),Cc(a,e,n,r),uo(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Tc=Error(i(461)),Ec=!1;function Dc(e,t,n,r){t.child=e===null?ro(t,null,n,r):no(t,e.child,n,r)}function Oc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return ha(t),r=Go(e,t,n,o,a,i),s=Yo(),e!==null&&!Ec?(Xo(e,t,i),nl(e,t,i)):(Y&&s&&Gi(t),t.flags|=1,Dc(e,t,r,i),t.child)}function kc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!wi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Ac(e,t,a,r,i)):(e=Di(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!rl(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Nr:n,n(o,r)&&e.ref===t.ref)return nl(e,t,i)}return t.flags|=1,e=Ti(a,r),e.ref=t.ref,e.return=t,t.child=e}function Ac(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Nr(a,r)&&e.ref===t.ref){if(Ec=!1,t.pendingProps=r=a,rl(e,i))e.flags&131072&&(Ec=!0);else return t.lanes=e.lanes,nl(e,t,i)}}return Rc(e,t,n,r,i)}function jc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Nc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ra(t,a===null?null:a.cachePool),a===null?bo():yo(t,a),Eo(t);else return r=t.lanes=536870912,Nc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Ra(t,null),bo(),Do()):(Ra(t,a.cachePool),yo(t,a),Do(),t.memoizedState=null);return Dc(e,t,i,n),t.child}function Mc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Nc(e,t,n,r,i){var a=La();return a=a===null?null:{parent:Sa._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Ra(t,null),bo(),Eo(t),e!==null&&pa(e,t,r,!0),t.childLanes=i,null}function Pc(e,t){return t=qc({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Fc(e,t,n){return no(t,e.child,null,n),e=Pc(t,t.pendingProps),e.flags|=2,Oo(t),t.memoizedState=null,e}function Ic(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(Y){if(r.mode===`hidden`)return e=Pc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Mc(null,e);if(To(t),(e=Yi)?(e=am(e,Zi),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Bi===null?null:{id:Vi,overflow:Hi},retryLane:536870912,hydrationErrors:null},n=Ai(e),n.return=t,t.child=n,Ji=t,Yi=null)):e=null,e===null)throw $i(t);return t.lanes=536870912,null}return Pc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(To(t),a){if(t.flags&256)t.flags&=-257,t=Fc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(Ec||pa(e,t,n,!1),a=(n&e.childLanes)!==0,Ec||a){if(_o.current===null){if(r=Xu,r!==null&&(s=dt(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,vi(e,s),Md(r,e,s),Tc;Wd()}t=Fc(e,t,n)}else e=o.treeContext,Yi=lm(s.nextSibling),Ji=t,Y=!0,Xi=null,Zi=!1,e!==null&&qi(t,e),t=Pc(t,r),t.flags|=134221824;return t}return e=Ti(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Lc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Rc(e,t,n,r,i){return ha(t),n=Go(e,t,n,r,void 0,i),r=Yo(),e!==null&&!Ec?(Xo(e,t,i),nl(e,t,i)):(Y&&r&&Gi(t),t.flags|=1,Dc(e,t,n,i),t.child)}function zc(e,t,n,r,i,a){return ha(t),t.updateQueue=null,n=qo(t,r,n,i),Ko(e),r=Yo(),e!==null&&!Ec?(Xo(e,t,a),nl(e,t,a)):(Y&&r&&Gi(t),t.flags|=1,Dc(e,t,n,a),t.child)}function Bc(e,t,n,r,i){if(ha(t),t.stateNode===null){var a=xi,o=n.contextType;typeof o==`object`&&o&&(a=ga(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=fc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},ao(t),o=n.contextType,a.context=typeof o==`object`&&o?ga(o):xi,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(dc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&fc.enqueueReplaceState(a,a.state,null),mo(t,r,a,i),po(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=hc(n,s);a.props=c;var l=a.context,u=n.contextType;o=xi,typeof u==`object`&&u&&(o=ga(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&mc(t,a,r,o),io=!1;var f=t.memoizedState;a.state=f,mo(t,r,a,i),po(),l=t.memoizedState,s||f!==l||io?(typeof d==`function`&&(dc(t,n,d,r),l=t.memoizedState),(c=io||pc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,oo(e,t),o=t.memoizedProps,u=hc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=xi,typeof l==`object`&&l&&(c=ga(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&mc(t,a,r,c),io=!1,f=t.memoizedState,a.state=f,mo(t,r,a,i),po();var p=t.memoizedState;o!==d||f!==p||io||e!==null&&e.dependencies!==null&&ma(e.dependencies)?(typeof s==`function`&&(dc(t,n,s,r),p=t.memoizedState),(u=io||pc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&ma(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,Lc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=no(t,e.child,null,i),t.child=no(t,null,n,i)):Dc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=nl(e,t,i),e}function Vc(e,t,n,r){return ra(),t.flags|=256,Dc(e,t,n,r),t.child}var Hc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Uc(e){return{baseLanes:e,cachePool:za()}}function Wc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=sd),e}function Gc(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(ko.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(Y){if(i?wo(t):Do(),(e=Yi)?(e=am(e,Zi),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Bi===null?null:{id:Vi,overflow:Hi},retryLane:536870912,hydrationErrors:null},n=Ai(e),n.return=t,t.child=n,Ji=t,Yi=null)):e=null,e===null)throw $i(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(Do(),i=t.mode,a=qc({mode:`hidden`,children:a},i),r=Oi(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=Uc(n),r.childLanes=Wc(e,o,n),t.memoizedState=Hc,Mc(null,r)):(wo(t),Kc(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return Yc(e,t,a,o,r,c,s,n)}return i?(Do(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Ti(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&1206910976,c===null?(i=Oi(i,a,n,null),i.flags|=2):i=Ti(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Mc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=Uc(n):(a=i.cachePool,a===null?a=za():(s=Sa._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=Wc(e,o,n),t.memoizedState=Hc,Mc(e.child,r)):(wo(t),n=e.child,e=n.sibling,n=Ti(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function Kc(e,t){return t=qc({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function qc(e,t){return e=Ci(22,e,null,t),e.lanes=0,e}function Jc(e,t,n){return no(t,e.child,null,n),e=Kc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Yc(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(wo(t),t.flags&=-257,Jc(e,t,c)):t.memoizedState===null?(Do(),o=a.fallback,s=t.mode,a=qc({mode:`visible`,children:a.children},s),o=Oi(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,no(t,e.child,null,c),a=t.child,a.memoizedState=Uc(c),a.childLanes=Wc(e,r,c),t.memoizedState=Hc,Mc(null,a)):(Do(),t.child=e.child,t.flags|=128,null);if(wo(t),sm(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var l=r.dgst;return r=l,r!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,aa({value:a,source:null,stack:null})),Jc(e,t,c)}if(Ec||pa(e,t,c,!1),r=(c&e.childLanes)!==0,Ec||r){if(_o.current!==null)return Jc(e,t,c);if(r=Xu,r!==null&&(a=dt(r,c),a!==0&&a!==s.retryLane))throw s.retryLane=a,vi(e,a),Md(r,e,a),Tc;return om(o)||Wd(),Jc(e,t,c)}return om(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,Yi=lm(o.nextSibling),Ji=t,Y=!0,Xi=null,Zi=!1,e!==null&&qi(t,e),t=Kc(t,a.children),t.flags|=134221824,t)}function Xc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),da(e.return,t,n)}function Zc(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Mo(n)===null&&(t=e),e=e.sibling}return t}function Qc(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function $c(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function el(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=ko.current;if(t.flags&128)return Ao(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Ao(t,o),i===`backwards`&&e!==null?($c(e),Dc(e,t,r,n),$c(e)):Dc(e,t,r,n),r=Y?Li:0,!s&&e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Xc(e,n,t);else if(e.tag===19)Xc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=Zc(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,$c(t)),Qc(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Mo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Qc(t,!0,n,null,a,r);break;case`together`:Qc(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=Zc(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Qc(t,!1,i,n,a,r)}return t.child}function tl(e,t,n){var r=t.pendingProps;return la(t,t.type,r.value),Dc(e,t,r.children,n),t.child}function nl(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),id|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(pa(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=Ti(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Ti(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function rl(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&ma(e)))}function il(e,t,n){switch(t.tag){case 3:ye(t,t.stateNode.containerInfo),la(t,Sa,e.memoizedState.cache),ra();break;case 27:case 5:xe(t);break;case 4:ye(t,t.stateNode.containerInfo);break;case 10:la(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,To(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return wo(t),t.flags|=128,null;r=pa(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?Gc(e,t,n):(wo(t),e=nl(e,t,n),e===null?null:e.sibling)}wo(t);break;case 19:if(t.flags&128)return el(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(pa(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return el(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Ao(t,ko.current),r)break;return null;case 22:return t.lanes=0,jc(e,t,n,t.pendingProps);case 24:la(t,Sa,e.memoizedState.cache)}return nl(e,t,n)}function al(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)Ec=!0;else{if(!rl(e,n)&&!(t.flags&128))return Ec=!1,il(e,t,n);Ec=!!(e.flags&131072)}}else Ec=!1,Y&&t.flags&1048576&&Wi(t,Li,t.index);switch(t.lanes=0,t.tag){case 16:a:{var r=t.pendingProps;if(e=Ka(t.elementType),t.type=e,typeof e==`function`)wi(e)?(r=hc(e,r),t.tag=1,t=Bc(null,t,e,r,n)):(t.tag=0,t=Rc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===ee){t.tag=11,t=Oc(null,t,e,r,n);break a}if(a===ne){t.tag=14,t=kc(null,t,e,r,n);break a}if(a===F){t.tag=10,t.type=e,t=tl(null,t,n);break a}}throw t=le(e)||e,Error(i(306,t,``))}}return t;case 0:return Rc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=hc(r,t.pendingProps),Bc(e,t,r,a,n);case 3:a:{if(ye(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,oo(e,t),mo(t,r,null,n);var s=t.memoizedState;if(r=s.cache,la(t,Sa,r),r!==o.cache&&fa(t,[Sa],n,!0),po(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=Vc(e,t,r,n);break a}if(r!==a){a=Ni(Error(i(424)),t),aa(a),t=Vc(e,t,r,n);break a}switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName===`HTML`?e.ownerDocument.body:e}for(Yi=lm(e.firstChild),Ji=t,Y=!0,Xi=null,Zi=!0,n=ro(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling}else{if(ra(),r===a){t=nl(e,t,n);break a}Dc(e,t,r,n)}t=t.child}return t;case 26:return Lc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:Y||(t.stateNode=fp(t.type,t.pendingProps,_e.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return xe(t),e===null&&Y&&(r=t.stateNode=hm(t.type,t.pendingProps,_e.current),Ji=t,Zi=!0,a=Yi,Sp(t.type)?(um=a,Yi=lm(r.firstChild)):Yi=a),Dc(e,t,t.pendingProps.children,n),Lc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Y&&((a=r=Yi)&&(r=rm(r,t.type,t.pendingProps,Zi),r===null?a=!1:(t.stateNode=r,Ji=t,Yi=lm(r.firstChild),Zi=!1,a=!0)),a||$i(t)),xe(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,pp(a,o)?r=null:s!==null&&pp(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=Go(e,t,Jo,null,null,n),sh._currentValue=a),Lc(e,t),Dc(e,t,r,n),t.child;case 6:return e===null&&Y&&((e=n=Yi)&&(n=im(n,t.pendingProps,Zi),n===null?e=!1:(t.stateNode=n,Ji=t,Yi=null,e=!0)),e||$i(t)),null;case 13:return Gc(e,t,n);case 4:return ye(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=no(t,null,r,n):Dc(e,t,r,n),t.child;case 11:return Oc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,Lc(e,t),Dc(e,t,r,n),t.child;case 8:return Dc(e,t,t.pendingProps.children,n),t.child;case 12:return Dc(e,t,t.pendingProps.children,n),t.child;case 10:return tl(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,ha(t),a=ga(a),r=r(a),t.flags|=1,Dc(e,t,r,n),t.child;case 14:return kc(e,t,t.type,t.pendingProps,n);case 15:return Ac(e,t,t.type,t.pendingProps,n);case 19:return el(e,t,n);case 31:return Ic(e,t,n);case 22:return jc(e,t,n,t.pendingProps);case 24:return ha(t),r=ga(Sa),e===null?(a=La(),a===null&&(a=Xu,o=Ca(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},ao(t),la(t,Sa,a)):((e.lanes&n)!==0&&(oo(e,t),mo(t,null,null,n),po()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,la(t,Sa,r),r!==a.cache&&fa(t,[Sa],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),la(t,Sa,r))),Dc(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:Y&&Gi(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:Lc(e,t),Dc(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function ol(e){e.flags|=4}function sl(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Vd())e.flags|=8192;else throw qa=Ua,Va}}else e.flags&=-16777217}function cl(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Vd())e.flags|=8192;else throw qa=Ua,Va}}function ll(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:at(),e.lanes|=t,cd|=t)}function ul(e,t){if(!Y)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function dl(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&1206910976,r|=i.flags&1206910976,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function fl(e,t,n){var r=t.pendingProps;switch(Ki(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return dl(t),null;case 1:return dl(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),ua(Sa),be(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(na(t)?ol(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,ia())),dl(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(ol(t),o===null?(dl(t),sl(t,a,null,r,n)):(dl(t),cl(t,o))):o?o===e.memoizedState?(dl(t),t.flags&=-16777217):(ol(t),dl(t),cl(t,o)):(e=e.memoizedProps,e!==r&&ol(t),dl(t),sl(t,a,e,r,n)),null;case 27:if(Se(t),n=_e.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&ol(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return dl(t),t.subtreeFlags&=-33554433,null}e=he.current,na(t)?ea(t,e):(e=hm(a,r,n),t.stateNode=e,ol(t))}return dl(t),t.subtreeFlags&=-33554433,null;case 5:if(Se(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&ol(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return dl(t),t.subtreeFlags&=-33554433,null}if(o=he.current,na(t))ea(t,o);else{var s=lp(_e.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[_t]=t,o[vt]=r;a:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break a;for(;s.sibling===null;){if(s.return===null||s.return===t)break a;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=o;a:switch(np(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}r&&ol(t)}}return dl(t),t.subtreeFlags&=-33554433,sl(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&ol(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=_e.current,na(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=Ji,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[_t]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||$f(e.nodeValue,n)),e||$i(t,!0)}else e=lp(e).createTextNode(r),e[_t]=t,t.stateNode=e}return dl(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=na(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[_t]=t}else ra(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;dl(t),e=!1}else n=ia(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Oo(t),t):(Oo(t),null);if(t.flags&128)throw Error(i(558))}return dl(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=na(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[_t]=t}else ra(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;dl(t),a=!1}else a=ia(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Oo(t),t):(Oo(t),null)}return Oo(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),ll(t,t.updateQueue),dl(t),null);case 4:return be(),e===null&&Uf(t.stateNode.containerInfo),t.flags|=67108864,dl(t),null;case 10:return ua(t.type),dl(t),null;case 19:if(jo(t),r=t.memoizedState,r===null)return dl(t),null;if(a=!!(t.flags&128),o=r.rendering,o===null){if(a)ul(r,!1);else{if(rd!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=Mo(e),o!==null){for(t.flags|=128,ul(r,!1),e=o.updateQueue,t.updateQueue=e,ll(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Ei(n,e),n=n.sibling;return Ao(t,ko.current&1|2),Y&&Ui(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Fe()>md&&(t.flags|=128,a=!0,ul(r,!1),t.lanes=4194304)}}else{if(!a){if(e=Mo(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,ll(t,e),ul(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!Y)return dl(t),null}else 2*Fe()-r.renderingStartTime>md&&n!==536870912&&(t.flags|=128,a=!0,ul(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;a:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break a}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Fe(),e.sibling=null,o=ko.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||Y?Ao(t,o):(n=o,U(So,t),U(ko,n),Co===null&&(Co=t)),Y&&Ui(t,r.treeForkCount),e}return dl(t),null;case 22:case 23:return Oo(t),xo(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(dl(t),t.subtreeFlags&6&&(t.flags|=8192)):dl(t),n=t.updateQueue,n!==null&&ll(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&me(Ia),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),ua(Sa),dl(t),null;case 25:return null;case 30:return t.flags|=33554432,dl(t),null}throw Error(i(156,t.tag))}function pl(e,t){switch(Ki(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ua(Sa),be(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Se(t),null;case 31:if(t.memoizedState!==null){if(Oo(t),t.alternate===null)throw Error(i(340));ra()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Oo(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));ra()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return jo(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return be(),null;case 10:return ua(t.type),null;case 22:case 23:return Oo(t),xo(),e!==null&&me(Ia),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ua(Sa),null;case 25:return null;default:return null}}function ml(e,t){switch(Ki(t),t.tag){case 3:ua(Sa),be();break;case 26:case 27:case 5:Se(t);break;case 4:be();break;case 31:t.memoizedState!==null&&Oo(t);break;case 13:Oo(t);break;case 19:jo(t);break;case 10:ua(t.type);break;case 22:case 23:Oo(t),xo(),e!==null&&me(Ia);break;case 24:ua(Sa)}}function hl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){ff(t,t.return,e)}}function gl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){ff(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){ff(t,t.return,e)}}function _l(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{go(t,n)}catch(t){ff(e,e.return,t)}}}function vl(e,t,n){n.props=hc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){ff(e,t,n)}}function yl(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=ci(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);h(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){ff(e,t,n)}}function bl(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){ff(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){ff(e,t,n)}else n.current=null}}function xl(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function Sl(e){for(var t=e.return;t!==null&&(Tl(t)&&em(e.stateNode,t.stateNode),!wl(t));)t=t.return}function Cl(e){for(var t=e.return;t!==null&&(Tl(t)&&tm(e.stateNode,t.stateNode),!wl(t));)t=t.return}function wl(e){return e.tag===5||e.tag===3||e.tag===27}function Tl(e){return e&&e.tag===7&&e.stateNode!==null}function El(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{a:switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break a;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){ff(e,e.return,t)}}function Dl(e,t,n){try{var r=e.stateNode;ip(r,e.type,n,t),r[vt]=t}catch(t){ff(e,e.return,t)}}function Ol(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function kl(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Ol(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Al(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=pn)),xl(e,r),W=!0;else if(i!==4&&(i===27&&(xl(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Al(e,t,n,r),e=e.sibling;e!==null;)Al(e,t,n,r),e=e.sibling}function jl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),xl(e,r),W=!0;else if(i!==4&&(i===27&&(xl(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(jl(e,t,n,r),e=e.sibling;e!==null;)jl(e,t,n,r),e=e.sibling}function Ml(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);np(t,r,n),t[_t]=e,t[vt]=n}catch(t){ff(e,e.return,t)}}var Nl=!1,Pl=null;function Fl(e){(e.tag===30||e.subtreeFlags&33554432)&&(Nl=!0)}var Il=null;function Ll(){var e=Il;return Il=null,e}var Rl=0;function zl(e,t,n,r,i){return Rl=0,Bl(e.child,t,n,r,i)}function Bl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);Nl=!0,Tp(o,Rl===0?t:t+`_`+Rl,n),Rl++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||Bl(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function Vl(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||Vl(e.child,t),e=e.sibling}function Hl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Hl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;t=ui(t.default,t.share),t!==`none`&&(zl(e,n,t,null,!1)||Vl(e.child,!1))}e=e.sibling}}function Ul(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=ci(r,n),a=ui(r.default,n.paired?r.share:r.enter);a===`none`?Hl(e):zl(e,i,a,null,!1)?(Hl(e),n.paired||t||jd(e,r.onEnter)):Vl(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Ul(e,t),e=e.sibling;else Hl(e)}function Wl(e){if(Pl!==null&&Pl.size!==0){var t=Pl;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=ui(n.default,n.share);if(a!==`none`&&(zl(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,jd(e,n.onShare)):Vl(e.child,!1)),t.delete(r),t.size===0)break}}}Wl(e)}e=e.sibling}}}function Gl(e){if(e.tag===30){var t=e.memoizedProps,n=ci(t,e.stateNode),r=Pl===null?void 0:Pl.get(n),i=ui(t.default,r===void 0?t.exit:t.share);i!==`none`&&(zl(e,n,i,null,!1)?r===void 0?jd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Pl.delete(n),jd(e,t.onShare)):Vl(e.child,!1)),Pl!==null&&Wl(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Gl(e),e=e.sibling;else Pl!==null&&Wl(e)}function Kl(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=ci(t,e.stateNode);t=ui(t.default,t.update),e.flags&=-5,t!==`none`&&zl(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&Kl(e);e=e.sibling}}function ql(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Vl(e.child,!1))}ql(e)}e=e.sibling}}function Jl(e){if(e.tag===30)e.stateNode.paired=null,Vl(e.child,!1),ql(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Jl(e),e=e.sibling;else ql(e)}function Yl(e){for(e=e.child;e!==null;)e.tag===30?Vl(e.child,!1):e.subtreeFlags&33554432&&Yl(e),e=e.sibling}function Xl(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&Rl<a.length){var l=a[Rl],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,Rl===0?n:n+`_`+Rl,i),s&&e.flags&4||(Il===null&&(Il=[]),Il.push(c,Rl===0?r:r+`_`+Rl,t.memoizedProps)),Rl++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:Xl(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function Zl(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=ci(n,r),a=ui(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;Rl=0,i=Xl(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||jd(e,n.onUpdate))}else e.subtreeFlags&33554432&&Zl(e,t);e=e.sibling}}var Ql=!1,$l=!1,eu=!1,tu=!1,nu=typeof WeakSet==`function`?WeakSet:Set,ru=null,iu=!1,au=!1,ou=!1,su=!1;function cu(e,t,n){if(e=e.containerInfo,sp=gh,e=Rr(e),zr(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else a:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(cp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,ru=t,t=n?9270:1024;ru!==null;){if(e=ru,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&Gl(r[a]);if(e.alternate===null&&e.flags&2)n&&Fl(e),lu(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&Gl(r),lu(n);continue}if(r!==null&&r.memoizedState!==null){n&&Fl(e),lu(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,ru=r):(n&&Kl(e),lu(n))}}Pl=null}function lu(e){for(;ru!==null;){var t=ru,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=hc(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){ff(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=ci(r.memoizedProps,r.stateNode),a=t.memoizedProps,a=ui(a.default,a.update),a!==`none`&&zl(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if(r=t.sibling,r!==null){r.return=t.return,ru=r;break}ru=t.return}}function uu(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Au(e,n),r&4&&hl(5,n);break;case 1:if(Au(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){ff(n,n.return,e)}else{var i=hc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){ff(n,n.return,e)}}}r&64&&_l(n),r&512&&yl(n,n.return);break;case 3:if(Au(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{go(e,t)}catch(e){ff(n,n.return,e)}}break;case 27:t===null&&r&4&&Ml(n);case 26:case 5:Au(e,n),t===null&&r&4&&El(n),r&512&&yl(n,n.return);break;case 12:Au(e,n);break;case 31:Au(e,n),r&4&&yu(e,n);break;case 13:Au(e,n),r&4&&bu(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=gf.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||Ql,!r){var a=t!==null&&t.memoizedState!==null||$l;t=Ql,i=$l,Ql=r,($l=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),Mu(e,n,r)):Au(e,n),Ql=t,$l=i}break;case 30:Au(e,n),r&512&&yl(n,n.return);break;case 7:r&512&&yl(n,n.return);default:Au(e,n)}}function du(e,t){for(e=e.child;e!==null;)fu(e,t),e=e.sibling}function fu(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){ff(e,e.return,t)}pu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,W=!0}catch(t){ff(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){ff(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&du(e,t);break;default:du(e,t)}}function pu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){a:{var n=e,r=t;switch(n.tag){case 4:fu(n,r);break a;case 22:n.memoizedState===null&&pu(n,r);break a;default:pu(n,r)}}e=e.sibling}}function mu(e){var t=e.alternate;t!==null&&(e.alternate=null,mu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Et(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var hu=null,gu=!1;function _u(e,t,n){for(n=n.child;n!==null;)vu(e,t,n),n=n.sibling}function vu(e,t,n){if(Ge&&typeof Ge.onCommitFiberUnmount==`function`)try{Ge.onCommitFiberUnmount(We,n)}catch{}switch(n.tag){case 26:$l||bl(n,t),_u(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!$l&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:$l||bl(n,t),Cl(n);var r=hu,i=gu;Sp(n.type)&&(hu=n.stateNode,gu=!1),_u(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),hu=r,gu=i;break;case 5:$l||bl(n,t),Cl(n);case 6:if(n.tag===6&&Cl(n),r=hu,i=gu,hu=null,_u(e,t,n),hu=r,gu=i,hu!==null){if(gu)try{(hu.nodeType===9?hu.body:hu.nodeName===`HTML`?hu.ownerDocument.body:hu).removeChild(n.stateNode),W=!0}catch(e){ff(n,t,e)}else try{hu.removeChild(n.stateNode),W=!0}catch(e){ff(n,t,e)}}break;case 18:hu!==null&&(gu?(e=hu,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(hu,n.stateNode));break;case 4:r=hu,i=gu,hu=n.stateNode.containerInfo,gu=!0,_u(e,t,n),hu=r,gu=i;break;case 0:case 11:case 14:case 15:gl(2,n,t),$l||gl(4,n,t),_u(e,t,n);break;case 1:$l||(bl(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&vl(n,t,r)),_u(e,t,n);break;case 21:_u(e,t,n);break;case 22:$l=(r=$l)||n.memoizedState!==null,_u(e,t,n),$l=r;break;case 30:bl(n,t),_u(e,t,n);break;case 7:$l||bl(n,t),_u(e,t,n);break;default:_u(e,t,n)}}function yu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){ff(t,t.return,e)}}}function bu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){ff(t,t.return,e)}}function xu(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new nu),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new nu),t;default:throw Error(i(435,e.tag))}}function Su(e,t){var n=xu(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=_f.bind(null,e,t);t.then(r,r)}})}function Cu(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;a:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){hu=l.stateNode,gu=!1;break a}break;case 5:hu=l.stateNode,gu=!1;break a;case 3:case 4:hu=l.stateNode.containerInfo,gu=!0;break a}l=l.return}if(hu===null)throw Error(i(160));vu(s,c,o),hu=null,gu=!1,s=o.alternate,s!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Tu(t,e,n),t=t.sibling}var wu=null;function Tu(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}Cu(t,e,n),Eu(e),a&4&&(gl(3,e,e.return),hl(3,e),gl(5,e,e.return));break;case 1:Cu(t,e,n),Eu(e),a&512&&($l||r===null||bl(r,r.return)),a&64&&Ql&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=wu,Cu(t,e,n),Eu(e),a&512&&($l||r===null||bl(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(Ql)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{a:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;b:switch(t){case`title`:r=a.getElementsByTagName(`title`)[0],(!r||r[wt]||r[_t]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),np(r,t,n),r[_t]=e,jt(r),t=r;break a;case`link`:if(o=Gm(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break b}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=Gm(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break b}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[_t]=e,jt(r),t=r}e.stateNode=t}}else Ql||Km(o,e.type,e.stateNode)}else e.stateNode=Bm(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&Dl(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode,t===null||$l||t.parentNode.removeChild(t)):a.count--,n===null?Ql||Km(o,e.type,e.stateNode):Bm(o,n,e.memoizedProps))}break;case 27:Cu(t,e,n),Eu(e),a&512&&($l||r===null||bl(r,r.return)),r!==null&&a&4&&Dl(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=eu,eu=!1,Cu(t,e,n),eu=o,Eu(e),a&512&&($l||r===null||bl(r,r.return)),e.flags&32){t=e.stateNode;try{an(t,``),W=!0}catch(t){ff(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,Dl(e,t,r===null?t:r.memoizedProps)),a&1024&&(tu=!0);break;case 6:if(Cu(t,e,n),Eu(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,W=!0}catch(t){ff(e,e.return,t)}}break;case 3:if(W=!1,Wm=null,o=wu,wu=bm(t.containerInfo),Cu(t,e,n),wu=o,Eu(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){ff(e,e.return,t)}tu&&(tu=!1,Du(e)),W=!1;break;case 4:a=eu,eu=Ql,r=Vt(),o=wu,wu=bm(e.stateNode.containerInfo),Cu(t,e,n),Eu(e),wu=o,W&&au&&(ou=!0),W=r,eu=a;break;case 12:Cu(t,e,n),Eu(e);break;case 31:Cu(t,e,n),Eu(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Su(e,t)));break;case 13:Cu(t,e,n),Eu(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(fd=Fe()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Su(e,t)));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=Ql,l=$l,u=eu;Ql=c||o,eu=u||o,$l=l||s,Cu(t,e,n),$l=l,eu=u,Ql=c,Eu(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||Ql||$l||(t=s||$l,n=Ql,r=$l,Ql=o||Ql,$l=t,ju(e,2),Ql=n,$l=r),!o&&eu||du(e,o)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Su(e,n))));break;case 19:Cu(t,e,n),Eu(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Su(e,t)));break;case 30:a&512&&($l||r===null||bl(r,r.return)),a=Vt(),o=au,s=(n&335544064)===n,c=e.memoizedProps,au=s&&ui(c.default,c.update)!==`none`,Cu(t,e,n),Eu(e),s&&r!==null&&W&&(e.flags|=4),au=o,W=a;break;case 21:break;case 7:a&512&&($l||r===null||bl(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Cu(t,e,n),Eu(e)}}function Eu(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Ol(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(Tl(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(wl(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;jl(e,kl(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(an(l,``),n.flags&=-33),jl(e,kl(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;Al(e,kl(e),u,s);break;default:throw Error(i(161))}}catch(t){ff(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Du(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Du(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function Ou(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)ku(t,e),t=t.sibling;else Zl(t,!1)}function ku(e,t){var n=e.alternate;if(n===null)Ul(e,!1);else switch(e.tag){case 3:if(su=iu=!1,Ll(),Ou(t,e),!iu&&!ou){if(e=Il,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),su=!0}Il=null;break;case 5:Ou(t,e);break;case 4:r=iu,iu=!1,Ou(t,e),iu&&(ou=!0),iu=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Ou(t,e):Ul(e,!1));break;case 30:r=iu,i=Ll(),iu=!1,Ou(t,e),iu&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=ci(a,o),o=ci(n.memoizedProps,o);var s=ui(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Rl=0,t=Xl(e,n,t,o,s,a,!0),Rl!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(jd(e,e.memoizedProps.onUpdate),Il=i):i!==null&&(i.push.apply(i,Il),Il=i),iu=e.flags&32?!0:r;break;default:Ou(t,e)}}function Au(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)uu(e,t.alternate,t),t=t.sibling}function ju(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:gl(4,n,n.return),ju(n,r);break;case 1:bl(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&vl(n,n.return,i),ju(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:bl(n,n.return),n.tag!==5&&n.tag!==27||Cl(n),ju(n,r);break;case 6:Cl(n);break;case 26:bl(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||$l||i.parentNode.removeChild(i),ju(n,r);break;case 22:n.memoizedState===null&&ju(n,r);break;case 30:bl(n,n.return),ju(n,r);break;case 7:bl(n,n.return);default:ju(n,r)}e=e.sibling}}function Mu(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:Mu(i,a,n),hl(4,a);break;case 1:if(Mu(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){ff(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)ho(l[i],c)}catch(e){ff(r,r.return,e)}}s&&o&64&&_l(a),yl(a,a.return);break;case 27:n&2&&Ml(a);case 5:a.tag!==5&&a.tag!==27||Sl(a),Mu(i,a,n),s&&r===null&&o&4&&El(a),yl(a,a.return);break;case 6:Sl(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||Ql||Km(bm(c.ownerDocument),a.type,c),Mu(i,a,n),s&&r===null&&o&4&&El(a),yl(a,a.return);break;case 12:Mu(i,a,n);break;case 31:Mu(i,a,n),s&&o&4&&yu(i,a);break;case 13:Mu(i,a,n),s&&o&4&&bu(i,a);break;case 22:a.memoizedState===null&&Mu(i,a,n),yl(a,a.return);break;case 30:Mu(i,a,n),yl(a,a.return);break;case 7:yl(a,a.return);default:Mu(i,a,n)}t=t.sibling}}function Nu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&wa(n))}function Pu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&wa(e))}function Fu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Iu(e,t,n,r),t=t.sibling;else i&&Yl(t)}function Iu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Jl(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Fu(e,t,n,r),a&2048&&hl(9,t);break;case 1:Fu(e,t,n,r);break;case 3:Fu(e,t,n,r),i&&su&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&wa(a)));break;case 12:if(a&2048){Fu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){ff(t,t.return,e)}}else Fu(e,t,n,r);break;case 31:Fu(e,t,n,r);break;case 13:Fu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&Jl(t),o._visibility&2?Fu(e,t,n,r):(o._visibility|=2,Lu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&Jl(s),o._visibility&2?Fu(e,t,n,r):Ru(e,t)),a&2048&&Nu(s,t);break;case 24:Fu(e,t,n,r),a&2048&&Pu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(Vl(a.child,!0),Vl(t.child,!0))),Fu(e,t,n,r);break;default:Fu(e,t,n,r)}}function Lu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Lu(a,o,s,c,i),hl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Lu(a,o,s,c,i)):u._visibility&2?Lu(a,o,s,c,i):Ru(a,o),i&&l&2048&&Nu(o.alternate,o);break;case 24:Lu(a,o,s,c,i),i&&l&2048&&Pu(o.alternate,o);break;default:Lu(a,o,s,c,i)}t=t.sibling}}function Ru(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Ru(n,r),i&2048&&Nu(r.alternate,r);break;case 24:Ru(n,r),i&2048&&Pu(r.alternate,r);break;default:Ru(n,r)}t=t.sibling}}var zu=8192;function Bu(e,t,n){if(e.subtreeFlags&zu)for(e=e.child;e!==null;)Vu(e,t,n),e=e.sibling}function Vu(e,t,n){switch(e.tag){case 26:Bu(e,t,n),e.flags&zu&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,wu,e.memoizedState,e.memoizedProps));break;case 5:Bu(e,t,n),e.flags&zu&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=wu;wu=bm(e.stateNode.containerInfo),Bu(e,t,n),wu=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=zu,zu=16777216,Bu(e,t,n),zu=r):Bu(e,t,n));break;case 30:if((e.flags&zu)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Pl===null&&(Pl=new Map),Pl.set(r,i)}Bu(e,t,n);break;default:Bu(e,t,n)}}function Hu(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Uu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];ru=r,Ku(r,e)}Hu(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Wu(e),e=e.sibling}function Wu(e){switch(e.tag){case 0:case 11:case 15:Uu(e),e.flags&2048&&gl(9,e,e.return);break;case 3:Uu(e);break;case 12:Uu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Gu(e)):Uu(e);break;default:Uu(e)}}function Gu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];ru=r,Ku(r,e)}Hu(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:gl(8,t,t.return),Gu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Gu(t));break;default:Gu(t)}e=e.sibling}}function Ku(e,t){for(;ru!==null;){var n=ru;switch(n.tag){case 0:case 11:case 15:gl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:wa(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,ru=r;else a:for(n=e;ru!==null;){r=ru;var i=r.sibling,a=r.return;if(mu(r),r===n){ru=null;break a}if(i!==null){i.return=a,ru=i;break a}ru=a}}}var qu={getCacheForType:function(e){var t=ga(Sa),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return ga(Sa).controller.signal}},Ju=typeof WeakMap==`function`?WeakMap:Map,Yu=0,Xu=null,Z=null,Q=0,Zu=0,Qu=null,$u=!1,ed=!1,td=!1,nd=0,rd=0,id=0,ad=0,od=0,sd=0,cd=0,ld=null,ud=null,dd=!1,fd=0,pd=0,md=1/0,hd=null,gd=null,_d=0,vd=null,yd=null,bd=0,xd=0,Sd=null,Cd=null,wd=null,Td=null,Ed=null,Dd=0,Od=null;function kd(){return Yu&2&&Q!==0?Q&-Q:V.T===null?mt():Nf()}function Ad(){if(sd===0){if(!(Q&536870912)||Y){var e=Qe;Qe<<=1,!(Qe&3932160)&&(Qe=262144),sd=e}else sd=536870912}return e=So.current,e!==null&&(e.flags|=32),sd}function jd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(ci(e.memoizedProps,n))),Td===null&&(Td=[]),Td.push(t.bind(null,r))}}function Md(e,t,n){(e===Xu&&(Zu===2||Zu===9)||e.cancelPendingCommit!==null)&&(zd(e,0),Id(e,Q,sd,!1)),st(e,n),Yu&2&&e===Xu||(e===Xu&&(!(Yu&2)&&(ad|=n),rd===4&&Id(e,Q,sd,!1)),Tf(e))}function Nd(e,t,n){if(Yu&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||nt(e,t),a=r?qd(e,t):Gd(e,t,!0),o=r;do{if(a===0){ed&&!r&&Id(e,t,0,!1);break}if(n=e.current.alternate,o&&!Fd(n))a=Gd(e,t,!1),o=!1;else{if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;a:{var c=e;a=ld;var l=c.current.memoizedState.isDehydrated;if(l&&(zd(c,s).flags|=256),s=Gd(c,s,!1),s!==2&&s!==6){if(td&&!l){c.errorRecoveryDisabledLanes|=o,ad|=o,a=4;break a}o=ud,ud=a,o!==null&&(ud===null?ud=o:ud.push.apply(ud,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){zd(e,0),Id(e,t,0,!0);break}a:{switch(r=e,o=a,o){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Id(r,t,sd,!$u);break a;case 2:ud=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=fd+300-Fe(),10<a)){if(Id(r,t,sd,!$u),tt(r,0,!0)!==0)break a;bd=t,r.timeoutHandle=gp(Pd.bind(null,r,n,ud,hd,dd,t,sd,ad,cd,$u,o,`Throttled`,-0,0),a);break a}Pd(r,n,ud,hd,dd,t,sd,ad,cd,$u,o,null,-0,0)}break}}while(1);Tf(e)}function Pd(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:pn},Pl=null,Vu(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?fd-Fe():(a&4194048)===a?pd-Fe():0,m=eh(d,m),m!==null)?(bd=a,e.cancelPendingCommit=m(ef.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Id(e,a,o,!l)):ef(e,t,a,n,r,i,o,s,c,l,u,d)}function Fd(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Mr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Id(e,t,n,r){t=rt(e,t),t&=~od,t&=~ad,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-qe(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&lt(e,n,t)}function Ld(){return Yu&6?!0:(Ef(0,!1),!1)}function Rd(){if(Z!==null){if(Zu===0)var e=Z.return;else e=Z,ca=sa=null,Zo(e),Xa=null,Za=0,e=Z;for(;e!==null;)ml(e.alternate,e),e=e.return;Z=null}}function zd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),bd=0,Rd(),Xu=e,Z=n=Ti(e.current,null),Q=t,Zu=0,Qu=null,$u=!1,ed=nt(e,t),td=!1,cd=sd=od=ad=id=rd=0,ud=ld=null,dd=!1,nd=rt(e,t),hi(),n}function Bd(e,t){X=null,V.H=sc,t===Ba||t===Ha?(t=Ja(),Zu=3):t===Va?(t=Ja(),Zu=4):Zu=t===Tc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,Qu=t,Z===null&&(rd=1,yc(e,Ni(t,e.current)))}function Vd(){var e=So.current;return e===null?!0:(Q&4194048)===Q?Co===null:(Q&62914560)===Q||Q&536870912?e===Co:!1}function Hd(){var e=V.H;return V.H=sc,e===null?sc:e}function Ud(){var e=V.A;return V.A=qu,e}function Wd(){rd=4,$u||(Q&4194048)!==Q&&So.current!==null||(ed=!0),!(id&134217727)&&!(ad&134217727)||Xu===null||Id(Xu,Q,sd,!1)}function Gd(e,t,n){var r=Yu;Yu|=2;var i=Hd(),a=Ud();(Xu!==e||Q!==t)&&(hd=null,zd(e,t)),t=!1;var o=rd;a:do try{if(Zu!==0&&Z!==null){var s=Z,c=Qu;switch(Zu){case 8:Rd(),o=6;break a;case 3:case 2:case 9:case 6:So.current===null&&(t=!0);var l=Zu;if(Zu=0,Qu=null,Zd(e,s,c,l),n&&ed){o=0;break a}break;default:l=Zu,Zu=0,Qu=null,Zd(e,s,c,l)}}Kd(),o=rd;break}catch(t){Bd(e,t)}while(1);return t&&e.shellSuspendCounter++,ca=sa=null,Yu=r,V.H=i,V.A=a,Z===null&&(Xu=null,Q=0,hi()),o}function Kd(){for(;Z!==null;)Yd(Z)}function qd(e,t){var n=Yu;Yu|=2;var r=Hd(),a=Ud();Xu!==e||Q!==t?(hd=null,md=Fe()+500,zd(e,t)):ed=nt(e,t);a:do try{if(Zu!==0&&Z!==null){t=Z;var o=Qu;b:switch(Zu){case 1:Zu=0,Qu=null,Zd(e,t,o,1);break;case 2:case 9:if(Wa(o)){Zu=0,Qu=null,Xd(t);break}t=function(){Zu!==2&&Zu!==9||Xu!==e||(Zu=7),Tf(e)},o.then(t,t);break a;case 3:Zu=7;break a;case 4:Zu=5;break a;case 7:Wa(o)?(Zu=0,Qu=null,Xd(t)):(Zu=0,Qu=null,Zd(e,t,o,7));break;case 5:var s=null;switch(Z.tag){case 26:s=Z.memoizedState;case 5:case 27:var c=Z;if(s?Ym(s):c.stateNode.complete){Zu=0,Qu=null;var l=c.sibling;if(l!==null)Z=l;else{var u=c.return;u===null?Z=null:(Z=u,Qd(u))}break b}}Zu=0,Qu=null,Zd(e,t,o,5);break;case 6:Zu=0,Qu=null,Zd(e,t,o,6);break;case 8:Rd(),rd=6;break a;default:throw Error(i(462))}}Jd();break}catch(t){Bd(e,t)}while(1);return ca=sa=null,V.H=r,V.A=a,Yu=n,Z===null?(Xu=null,Q=0,hi(),rd):0}function Jd(){for(;Z!==null&&!Ne();)Yd(Z)}function Yd(e){var t=al(e.alternate,e,nd);e.memoizedProps=e.pendingProps,t===null?Qd(e):Z=t}function Xd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=zc(n,t,t.pendingProps,t.type,void 0,Q);break;case 11:t=zc(n,t,t.pendingProps,t.type.render,t.ref,Q);break;case 5:Zo(t);var r=t;r===Ji&&(Y?(ta(r),r.tag===5&&r.stateNode!=null&&(Yi=r.stateNode)):(ta(r),Y=!0));default:ml(n,t),t=Z=Ei(t,nd),t=al(n,t,nd)}e.memoizedProps=e.pendingProps,t===null?Qd(e):Z=t}function Zd(e,t,n,r){ca=sa=null,Zo(t),Xa=null,Za=0;var i=t.return;try{if(wc(e,i,t,n,Q)){rd=1,yc(e,Ni(n,e.current)),Z=null;return}}catch(t){if(i!==null)throw Z=i,t;rd=1,yc(e,Ni(n,e.current)),Z=null;return}t.flags&32768?(Y||r===1?e=!0:ed||Q&536870912?e=!1:($u=e=!0,(r===2||r===9||r===3||r===6)&&(r=So.current,r!==null&&r.tag===13&&(r.flags|=16384))),$d(t,e)):Qd(t)}function Qd(e){var t=e;do{if(t.flags&32768){$d(t,$u);return}e=t.return;var n=fl(t.alternate,t,nd);if(n!==null){Z=n;return}if(t=t.sibling,t!==null){Z=t;return}Z=t=e}while(t!==null);rd===0&&(rd=5)}function $d(e,t){do{var n=pl(e.alternate,e);if(n!==null){n.flags&=32767,Z=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){Z=e;return}Z=e=n}while(e!==null);rd=6,Z=null}function ef(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do lf();while(_d!==0);if(Yu&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===Xu&&(Z=Xu=null,Q=0),yd=t,vd=e,bd=n,Sd=a,Cd=r,tf(e,t,n,s,c,l,f)}}function tf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(xd=s,s|=mi,ct(e,n,s,r,i,a),Td=null,(n&335544064)===n?(Ed=Da(e),r=10262):(Ed=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,vf(ze,function(){return uf(),null})):(e.callbackNode=null,e.callbackPriority=0),Nl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=V.T,V.T=null,i=H.p,H.p=2,a=Yu,Yu|=4;try{cu(e,t,n)}finally{Yu=a,H.p=i,V.T=r}}_d=1,Nl?wd=Mp(o,e.containerInfo,Ed,af,of,rf,sf,uf,nf,null,null):(af(),of(),sf())}function nf(e){if(_d!==0){var t=vd.onRecoverableError;t(e,{componentStack:null})}}function rf(){_d===3&&(_d=0,ku(yd,vd),_d=4)}function af(){if(_d===1){_d=0;var e=vd,t=yd,n=bd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=V.T,V.T=null;var i=H.p;H.p=2;var a=Yu;Yu|=4;try{au=ou=!1,Tu(t,e,n),n=cp;var o=Rr(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&Lr(s.ownerDocument.documentElement,s)){if(c!==null&&zr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Ir(s,h),v=Ir(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!sp,cp=sp=null}finally{Yu=a,H.p=i,V.T=r}}e.current=t,_d=2}}function of(){if(_d===2){_d=0;var e=vd,t=yd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=V.T,V.T=null;var r=H.p;H.p=2;var i=Yu;Yu|=4;try{uu(e,t.alternate,t)}finally{Yu=i,H.p=r,V.T=n}}_d=3}}function sf(){if(_d===4||_d===3){_d=0;var e=wd;wd=null,Pe();var t=vd,n=yd,r=bd,i=Cd,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?_d=5:(_d=0,yd=vd=null,cf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(gd=null),pt(r),n=n.stateNode,Ge&&typeof Ge.onCommitFiberRoot==`function`)try{Ge.onCommitFiberRoot(We,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=V.T,a=H.p,H.p=2,V.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{V.T=n,H.p=a}}if(i=Td,o=Ed,Ed=null,i!==null&&(Td=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);bd&3&&lf(),Tf(t),a=t.pendingLanes,r&261930&&a&42?t===Od?Dd++:(Dd=0,Od=t):(Dd=0,Od=null),Ef(0,!1)}}function cf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,wa(t)))}function lf(){return wd!==null&&(wd.skipTransition(),wd=null),af(),of(),sf(),uf()}function uf(){if(_d!==5)return!1;var e=vd,t=xd;xd=0;var n=pt(bd),r=V.T,a=H.p;try{H.p=32>n?32:n,V.T=null,n=Sd,Sd=null;var o=vd,s=bd;if(_d=0,yd=vd=null,bd=0,Yu&6)throw Error(i(331));var c=Yu;if(Yu|=4,Wu(o.current),Iu(o,o.current,s,n),Yu=c,Ef(0,!1),Ge&&typeof Ge.onPostCommitFiberRoot==`function`)try{Ge.onPostCommitFiberRoot(We,o)}catch{}return!0}finally{H.p=a,V.T=r,cf(e,t)}}function df(e,t,n){t=Ni(n,t),t=xc(e.stateNode,t,2),e=co(e,t,2),e!==null&&(st(e,2),Tf(e))}function ff(e,t,n){if(e.tag===3)df(e,e,n);else for(;t!==null;){if(t.tag===3){df(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(gd===null||!gd.has(r))){e=Ni(n,e),n=Sc(2),r=co(t,n,2),r!==null&&(Cc(n,r,t,e),st(r,2),Tf(r));break}}t=t.return}}function pf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Ju;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(td=!0,i.add(n),e=mf.bind(null,e,t,n),t.then(e,e))}function mf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,Xu===e&&(Q&n)===n&&(rd===4||rd===3&&(Q&62914560)===Q&&300>Fe()-fd?Yu&2?od|=n:zd(e,0):od|=n,cd===Q&&(cd=0)),Tf(e)}function hf(e,t){t===0&&(t=at()),e=vi(e,t),e!==null&&(st(e,t),Tf(e))}function gf(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),hf(e,n)}function _f(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),hf(e,n)}function vf(e,t){return je(e,t)}var yf=null,bf=null,xf=!1,Sf=!1,Cf=!1,wf=0;function Tf(e){e!==bf&&e.next===null&&(bf===null?yf=bf=e:bf=bf.next=e),Sf=!0,xf||(xf=!0,Mf())}function Ef(e,t){if(!Cf&&Sf){Cf=!0;do for(var n=!1,r=yf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-qe(42|e)+1)-1,a&=i&~(o&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,jf(r,a))}else a=Q,a=tt(r,r===Xu?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||nt(r,a)||(n=!0,jf(r,a))}r=r.next}while(n);Cf=!1}}function Df(){Of()}function Of(){Sf=xf=!1;var e=0;wf!==0&&hp()&&(e=wf);for(var t=Fe(),n=null,r=yf;r!==null;){var i=r.next,a=kf(r,t);a===0?(r.next=null,n===null?yf=i:n.next=i,i===null&&(bf=n)):(n=r,(e!==0||a&3)&&(Sf=!0)),r=i}_d!==0&&_d!==5||Ef(e,!1),wf!==0&&(wf=0)}function kf(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-qe(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=it(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=Xu,n=Q,n=tt(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Zu===2||Zu===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Me(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||nt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Me(r),pt(n)){case 2:case 8:n=Re;break;case 32:n=ze;break;case 268435456:n=Ve;break;default:n=ze}return r=Af.bind(null,e),n=je(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Me(r),e.callbackPriority=2,e.callbackNode=null,2}function Af(e,t){if(_d!==0&&_d!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(lf()&&e.callbackNode!==n)return null;var r=Q;return r=tt(e,e===Xu?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Nd(e,r,t),kf(e,Fe()),e.callbackNode!=null&&e.callbackNode===n?Af.bind(null,e):null)}function jf(e,t){if(lf())return null;Nd(e,t,!0)}function Mf(){bp(function(){Yu&6?je(Le,Df):Of()})}function Nf(){if(wf===0){var e=Aa;e===0&&(e=Ze,Ze<<=1,!(Ze&261888)&&(Ze=256)),wf=e}return wf}function Pf(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:fn(e)}function Ff(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Pf((i[vt]||null).action),o=r.submitter;o&&(t=(t=o[vt]||null)?Pf(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Mn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(wf!==0){var e=new FormData(i,o);qs(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),qs(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var If=0;If<ai.length;If++){var Lf=ai[If];oi(Lf.toLowerCase(),`on`+(Lf[0].toUpperCase()+Lf.slice(1)))}oi(Zr,`onAnimationEnd`),oi(Qr,`onAnimationIteration`),oi($r,`onAnimationStart`),oi(`dblclick`,`onDoubleClick`),oi(`focusin`,`onFocus`),oi(`focusout`,`onBlur`),oi(ei,`onTransitionRun`),oi(ti,`onTransitionStart`),oi(ni,`onTransitionCancel`),oi(ri,`onTransitionEnd`),It(`onMouseEnter`,[`mouseout`,`mouseover`]),It(`onMouseLeave`,[`mouseout`,`mouseover`]),It(`onPointerEnter`,[`pointerout`,`pointerover`]),It(`onPointerLeave`,[`pointerout`,`pointerover`]),Ft(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Ft(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Ft(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Ft(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Ft(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Ft(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var Rf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),zf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(Rf));function Bf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){di(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){di(e)}i.currentTarget=null,a=c}}}}function $(e,t){var n=t[bt];n===void 0&&(n=t[bt]=new Set);var r=e+`__bubble`;n.has(r)||(Wf(t,e,2,!1),n.add(r))}function Vf(e,t,n){var r=0;t&&(r|=4),Wf(n,e,r,t)}var Hf=`_reactListening`+Math.random().toString(36).slice(2);function Uf(e){if(!e[Hf]){e[Hf]=!0,Nt.forEach(function(t){t!==`selectionchange`&&(zf.has(t)||Vf(t,!1,e),Vf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Hf]||(t[Hf]=!0,Vf(`selectionchange`,!1,t))}}function Wf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!Sn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Gf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=Dt(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue a}c=c.parentNode}}r=r.return}yn(function(){var r=a,i=hn(n),s=[];a:{var c=ii.get(e);if(c!==void 0){var l=Mn,u=e;switch(e){case`keypress`:if(On(n)===0)break a;case`keydown`:case`keyup`:l=Yn;break;case`focusin`:u=`focus`,l=Bn;break;case`focusout`:u=`blur`,l=Bn;break;case`beforeblur`:case`afterblur`:l=Bn;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=Rn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=zn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=Zn;break;case Zr:case Qr:case $r:l=Vn;break;case ri:l=Qn;break;case`scroll`:case`scrollend`:l=Nn;break;case`wheel`:l=$n;break;case`copy`:case`cut`:case`paste`:l=Hn;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=Xn;break;case`submit`:l=J;break;case`toggle`:case`beforetoggle`:l=er}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=bn(m,p),g!=null&&d.push(Kf(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){a:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==mn&&(u=n.relatedTarget||n.fromElement)&&(Dt(u)||u[yt]))break a;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,l=l?Dt(l):null,l!==null&&(f=o(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=Rn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=Xn,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:kt(c),h=l==null?u:kt(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,Dt(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?E(c,l,Jf):null,c!==null&&Yf(s,u,c,d,!1),l!==null&&f!==null&&Yf(s,f,l,d,!0)))}a:{if(c=r?kt(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var _=br;else if(mr(c)){if(xr)_=Ar;else{_=Or;var v=Dr}}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&ln(r.elementType)&&(_=br):_=kr;if(_&&=_(e,r)){hr(s,_,n,i);break a}v&&v(e,c,r)}switch(v=r?kt(r):window,e){case`focusin`:(mr(v)||v.contentEditable===`true`)&&(Vr=v,Hr=r,Ur=null);break;case`focusout`:Ur=Hr=Vr=null;break;case`mousedown`:Wr=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:Wr=!1,Gr(s,n,i);break;case`selectionchange`:if(Br)break;case`keydown`:case`keyup`:Gr(s,n,i)}var y;if(nr)b:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break b;case`compositionend`:b=`onCompositionEnd`;break b;case`compositionupdate`:b=`onCompositionUpdate`;break b}b=void 0}else ur?cr(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(ar&&n.locale!==`ko`&&(ur||b!==`onCompositionStart`?b===`onCompositionEnd`&&ur&&(y=Dn()):(wn=i,Tn=`value`in wn?wn.value:wn.textContent,ur=!0)),v=qf(r,b),0<v.length&&(b=new Un(b,e,null,n,i),s.push({event:b,listeners:v}),y?b.data=y:(y=lr(n),y!==null&&(b.data=y)))),(y=ir?dr(e,n):fr(e,n))&&(b=qf(r,`onBeforeInput`),0<b.length&&(v=new Un(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),Ff(s,e,r,n,i)}Bf(s,t)})}function Kf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function qf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=bn(e,n),i!=null&&r.unshift(Kf(e,i,a)),i=bn(e,t),i!=null&&r.push(Kf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Jf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Yf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=bn(n,a),l!=null&&o.unshift(Kf(n,l,c))):i||(l=bn(n,a),l!=null&&o.push(Kf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Xf=/\r\n?/g,Zf=/\u0000|\uFFFD/g;function Qf(e){return(typeof e==`string`?e:``+e).replace(Xf,`
`).replace(Zf,``)}function $f(e,t){return t=Qf(t),Qf(e)===t}function ep(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||an(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&an(e,``+r);else return;break;case`className`:Ut(e,`class`,r);break;case`tabIndex`:Ut(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Ut(e,n,r);break;case`style`:cn(e,r,o);return;case`data`:if(t!==`object`){Ut(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=fn(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&ep(e,t,`name`,a.name,a,null),ep(e,t,`formEncType`,a.formEncType,a,null),ep(e,t,`formMethod`,a.formMethod,a,null),ep(e,t,`formTarget`,a.formTarget,a,null)):(ep(e,t,`encType`,a.encType,a,null),ep(e,t,`method`,a.method,a,null),ep(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=fn(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=pn);return;case`onScroll`:r!=null&&$(`scroll`,e);return;case`onScrollEnd`:r!=null&&$(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:break;case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=fn(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:$(`beforetoggle`,e),$(`toggle`,e),Ht(e,`popover`,r);break;case`xlinkActuate`:Wt(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:Wt(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:Wt(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:Wt(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:Wt(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:Wt(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:Wt(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:Wt(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:Wt(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Ht(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=un.get(n)||n,Ht(e,n,r);else return}W=!0}function tp(e,t,n,r,a,o){switch(n){case`style`:cn(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)an(e,r);else if(typeof r==`number`||typeof r==`bigint`)an(e,``+r);else return;break;case`onScroll`:r!=null&&$(`scroll`,e);return;case`onScrollEnd`:r!=null&&$(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=pn);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:return;case`innerText`:case`textContent`:return;default:if(!Pt.hasOwnProperty(n))a:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[vt]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break a}W=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):Ht(e,n,r)}return}W=!0}function np(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:$(`error`,e),$(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:ep(e,t,o,s,n,null)}}a&&ep(e,t,`srcSet`,n.srcSet,n,null),r&&ep(e,t,`src`,n.src,n,null);return;case`input`:$(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:ep(e,t,r,d,n,null)}}$t(e,o,c,l,u,s,a,!1);return;case`select`:for(a in $(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:ep(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&tn(e,!!r,n,!0):tn(e,!!r,t,!1);return;case`textarea`:for(s in $(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:ep(e,t,s,c,n,null)}rn(e,r,a,o);return;case`option`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case`selected`:e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`;break;default:ep(e,t,l,r,n,null)}return;case`dialog`:$(`beforetoggle`,e),$(`toggle`,e),$(`cancel`,e),$(`close`,e);break;case`iframe`:case`object`:$(`load`,e);break;case`video`:case`audio`:for(r=0;r<Rf.length;r++)$(Rf[r],e);break;case`image`:$(`error`,e),$(`load`,e);break;case`details`:$(`toggle`,e);break;case`embed`:case`source`:case`link`:$(`error`,e),$(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:ep(e,t,u,r,n,null)}return;default:if(ln(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&tp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&ep(e,t,c,r,n,null))}var rp={};function ip(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:break;case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||ep(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(W=!0),o=m;break;case`name`:m!==f&&(W=!0),a=m;break;case`checked`:m!==f&&(W=!0),u=m;break;case`defaultChecked`:m!==f&&(W=!0),d=m;break;case`value`:m!==f&&(W=!0),s=m;break;case`defaultValue`:m!==f&&(W=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&ep(e,t,p,m,r,f)}}Qt(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||ep(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(W=!0),p=o;break;case`defaultValue`:o!==l&&(W=!0),c=o;break;case`multiple`:o!==l&&(W=!0),s=o;default:o!==l&&ep(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?tn(e,!!n,n?[]:``,!1):tn(e,!!n,t,!0)):tn(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:break;case`children`:break;default:ep(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(W=!0),p=a;break;case`defaultValue`:a!==o&&(W=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&ep(e,t,s,a,r,o)}nn(e,p,m);return;case`option`:for(var h in n)if(p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h))switch(h){case`selected`:e.selected=!1;break;default:ep(e,t,h,null,r,p)}for(l in r)if(p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null))switch(l){case`selected`:p!==m&&(W=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`;break;default:ep(e,t,l,p,r,m)}return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&ep(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:ep(e,t,u,p,r,m)}return;default:if(ln(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&tp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||tp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&ep(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||ep(e,t,f,p,r,m)}function ap(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&ap(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&ap(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var sp=null,cp=null;function lp(e){return e.nodeType===9?e:e.ownerDocument}function up(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=lp(n).createElement(e),n[_t]=r,n[vt]=t,np(n,e,t),jt(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[wt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:D({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),h(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=b(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=lp(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){a:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break a}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=Dt(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)a:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break a}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;a:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break a}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=E(n,a,T),t===null?t=!1:(h(t,!0,C,a,n),a=x,x=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=E(r,a,T),t===null?t=!1:(h(t,!0,w,a,r),a=x,S=x=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];h(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Zp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=b(a),Zp(a,n)):b(a).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=b(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),Et(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[wt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=lp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&ep(e,t,r,null,rp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===pn&&(e.onclick=null),Et(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Et(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=H.d;H.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=Ld();return e||t}function Cm(e){var t=Ot(e);t!==null&&t.tag===5&&t.type===`form`?Ys(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=Zt(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),np(t,`link`,e),jt(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+Zt(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+Zt(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+Zt(n.imageSizes)+`"]`)):i+=`[href="`+Zt(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=D({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);np(o,`link`,e),t===`style`&&(o[Tt]=!0,o.onload=o.onerror=function(){Mt(o)}),jt(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+Zt(r)+`"][href="`+Zt(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=D({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),np(r,`link`,e),jt(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=At(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=D({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);jt(c),np(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=At(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=D({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),jt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=At(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=D({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),jt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var a=(a=_e.current)?bm(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=At(a).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var o=At(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(Fm(e)))?o._p||(s.instance=o,s.state.loading=5):(o=vm.get(e),o||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,o)),Lm(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=At(a).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Pm(e){return`href="`+Zt(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return D({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[Tt]){r.loading=1;return}}else t=e.createElement(`link`),t[Tt]=!0,t.onload=t.onerror=Mt.bind(null,t),np(t,`link`,n),jt(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+Zt(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+Zt(n.href)+`"]`);if(r)return t.instance=r,jt(r),r;var a=D({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),jt(r),np(r,`style`,a),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Pm(n.href);var o=e.querySelector(Fm(a));if(o)return t.state.loading|=4,t.instance=o,jt(o),o;r=Im(n),(a=vm.get(a))&&Hm(r,a),o=(e.ownerDocument||e).createElement(`link`),jt(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),np(o,`link`,r),t.state.loading|=4,Vm(o,n.precedence,e),t.instance=o;case`script`:return o=Rm(n.src),(a=e.querySelector(zm(o)))?(t.instance=a,jt(a),a):(r=n,(a=vm.get(o))&&(r=D({},n),Um(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),jt(a),np(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[wt]||a[_t]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;switch(t.rel){case`stylesheet`:return e=t.disabled,typeof t.precedence==`string`&&e==null;default:return!0}case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,jt(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),jt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*op());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:F,Provider:null,Consumer:null,_currentValue:ue,_currentValue2:ue,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ot(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ot(0),this.hiddenUpdates=ot(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Ci(3,null,null,t),e.current=a,a.stateNode=e,t=Ca(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},ao(a),e}function uh(e){return e?(e=xi,e):xi}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=so(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=co(e,r,t),n!==null&&(Md(n,e,t),lo(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=vi(e,67108864);t!==null&&Md(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=kd();t=ft(t);var n=vi(e,t);n!==null&&Md(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=V.T;V.T=null;var a=H.p;try{H.p=2,yh(e,t,n,r)}finally{H.p=a,V.T=i}}function vh(e,t,n,r){var i=V.T;V.T=null;var a=H.p;try{H.p=8,yh(e,t,n,r)}finally{H.p=a,V.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Gf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=Ot(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=et(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-qe(o);s.entanglements[1]|=c,o&=~c}Tf(a),!(Yu&6)&&(md=Fe()+500,Ef(0,!1))}}break;case 31:case 13:s=vi(a,2),s!==null&&Md(s,a,2),Ld(),ph(a,2)}if(a=bh(r),a===null&&Gf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Gf(e,t,r,null,n)}}function bh(e){return e=hn(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=Dt(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Ie()){case Le:return 2;case Re:return 8;case ze:case Be:return 32;case Ve:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Ot(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=Dt(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,ht(e.priority,function(){hh(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,ht(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);mn=r,n.target.dispatchEvent(r),mn=null}else return t=Ot(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=Ot(n);a!==null&&(e.splice(t,3),t-=3,qs(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[vt]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[vt]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));var n=t.current;dh(n,kd(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),Ld(),t[yt]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=mt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=n.version;if(Kh!==`19.3.1`)throw Error(i(527,Kh,`19.3.1`));H.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=d(t),e=e===null?null:p(e),e=e===null?null:e.stateNode,e};var qh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:V,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{We=Jh.inject(qh),Ge=Jh}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=gc,s=_c,c=vc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,o,s,c,Uh),e[yt]=t.current,Uf(e),new Wh(t)}})),g=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=h()})),_=c(u(),1),v=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,y=/^[\\/]{2}/;function b(e,t){return t+e.replace(/\\/g,`/`)}var x=`popstate`;function S(e){return typeof e==`object`&&!!e&&`pathname`in e&&`search`in e&&`hash`in e&&`state`in e&&`key`in e}function C(e={}){function t(e,t){let n=t.state?.masked,{pathname:r,search:i,hash:a}=n||e.location;return O(``,{pathname:r,search:i,hash:a},t.state&&t.state.usr||null,t.state&&t.state.key||`default`,n?{pathname:e.location.pathname,search:e.location.search,hash:e.location.hash}:void 0)}function n(e,t){return typeof t==`string`?t:k(t)}return j(t,n,null,e)}function w(e,t){if(e===!1||e==null)throw Error(t)}function T(e,t){if(!e){typeof console<`u`&&console.warn(t);try{throw Error(t)}catch{}}}function E(){return Math.random().toString(36).substring(2,10)}function D(e,t){return{usr:e.state,key:e.key,idx:t,masked:e.mask?{pathname:e.pathname,search:e.search,hash:e.hash}:void 0}}function O(e,t,n=null,r,i){return{pathname:typeof e==`string`?e:e.pathname,search:``,hash:``,...typeof t==`string`?A(t):t,state:n,key:t&&t.key||r||E(),mask:i}}function k({pathname:e=`/`,search:t=``,hash:n=``}){return t&&t!==`?`&&(e+=t.charAt(0)===`?`?t:`?`+t),n&&n!==`#`&&(e+=n.charAt(0)===`#`?n:`#`+n),e}function A(e){let t={};if(e){let n=e.indexOf(`#`);n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let r=e.indexOf(`?`);r>=0&&(t.search=e.substring(r),e=e.substring(0,r)),e&&(t.pathname=e)}return t}function j(e,t,n,r={}){let{window:i=document.defaultView,v5Compat:a=!1}=r,o=i.history,s=`POP`,c=null,l=u();l??(l=0,o.replaceState({...o.state,idx:l},``));function u(){return(o.state||{idx:null}).idx}function d(){s=`POP`;let e=u(),t=e==null?null:e-l;l=e,c&&c({action:s,location:h.location,delta:t})}function f(e,t){s=`PUSH`;let r=S(e)?e:O(h.location,e,t);n&&n(r,e),l=u()+1;let d=D(r,l),f=h.createHref(r.mask||r);try{o.pushState(d,``,f)}catch(e){if(e instanceof DOMException&&e.name===`DataCloneError`)throw e;i.location.assign(f)}a&&c&&c({action:s,location:h.location,delta:1})}function p(e,t){s=`REPLACE`;let r=S(e)?e:O(h.location,e,t);n&&n(r,e),l=u();let i=D(r,l),d=h.createHref(r.mask||r);o.replaceState(i,``,d),a&&c&&c({action:s,location:h.location,delta:0})}function m(e){return M(i,e)}let h={get action(){return s},get location(){return e(i,o)},listen(e){if(c)throw Error(`A history only accepts one active listener`);return i.addEventListener(x,d),c=e,()=>{i.removeEventListener(x,d),c=null}},createHref(e){return t(i,e)},createURL:m,encodeLocation(e){let t=m(e);return{pathname:t.pathname,search:t.search,hash:t.hash}},push:f,replace:p,go(e){return o.go(e)}};return h}function M(e,t,n=!1){let r=`http://localhost`;e&&(r=e.location.origin===`null`?e.location.href:e.location.origin),w(r,`No window.location.(origin|href) available to create URL`);let i=typeof t==`string`?t:k(t);return i=i.replace(/ $/,`%20`),!n&&y.test(i)&&(i=r+i),new URL(i,r)}var N=new URL(`http://localhost`);function P(e){if(e.createURL)return e.createURL(`/`);try{return new URL(e.createHref(`/`),N)}catch{return N}}function F(e,t){return e.origin===t.origin&&(e.origin!==`null`||e.protocol===t.protocol&&e.host===t.host)}function ee(e,t){if(e.startsWith(`//`))return!0;let n=t.protocol.toLowerCase();return e.toLowerCase().startsWith(n)?t.host===``||e.slice(n.length).startsWith(`//`):!1}function te(e){let t=e.replace(/[\t\n\r]/g,``),n=0;for(;t.charCodeAt(n)<=32;)n++;if(t=t.slice(n),!v.test(t))return;let r;try{r=new URL(e,N)}catch{return}if(!ee(e,r))throw Error(`External navigation is not allowed`)}function I(e,t,n,r){let i=null;try{i=e==null?null:new URL(e,n)}catch{}let a=new URL(t,n),o=i!=null&&!F(i,n),s=!F(a,n);if(r===`reject`){if(o||s)throw Error(`External navigation is not allowed`)}else if(s&&(i==null||!ee(e,i)||!F(i,a)))throw Error(`External navigation is not allowed`)}function ne(e,t,n=`/`){return L(e,t,n,!1)}function L(e,t,n,r,i){let a=he((typeof t==`string`?A(t):t).pathname||`/`,n);if(a==null)return null;let o=i??re(e),s=null,c=U(a);for(let e=0;s==null&&e<o.length;++e)s=de(o[e],c,r);return s}function re(e){let t=R(e);return ie(t),t}function R(e,t=[],n=[],r=``,i=!1){let a=(e,a,o=i,s)=>{let c={relativePath:s===void 0?e.path||``:s,caseSensitive:e.caseSensitive===!0,childrenIndex:a,route:e};if(c.relativePath.startsWith(`/`)){if(!c.relativePath.startsWith(r)&&o)return;w(c.relativePath.startsWith(r),`Absolute route path "${c.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),c.relativePath=c.relativePath.slice(r.length)}let l=Ce([r,c.relativePath]),u=n.concat(c);e.children&&e.children.length>0&&(w(e.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${l}".`),R(e.children,t,u,l,o)),(e.path!=null||e.index)&&t.push({path:l,score:H(l,e.index),routesMeta:u.map((e,t)=>{let[n,r]=me(e.relativePath,e.caseSensitive,t===u.length-1);return{...e,matcher:n,compiledParams:r}})})};return e.forEach((e,t)=>{if(e.path===``||!e.path?.includes(`?`))a(e,t);else for(let n of z(e.path))a(e,t,!0,n)}),t}function z(e){let t=e.split(`/`);if(t.length===0)return[];let[n,...r]=t,i=n.endsWith(`?`),a=n.replace(/\?$/,``);if(r.length===0)return i?[a,``]:[a];let o=z(r.join(`/`)),s=[];return s.push(...o.map(e=>e===``?a:[a,e].join(`/`))),i&&s.push(...o),s.map(t=>e.startsWith(`/`)&&t===``?`/`:t)}function ie(e){e.sort((e,t)=>e.score===t.score?ue(e.routesMeta.map(e=>e.childrenIndex),t.routesMeta.map(e=>e.childrenIndex)):t.score-e.score)}var ae=/^:[\w-]+$/,oe=3,se=2,ce=1,le=10,B=-2,V=e=>e===`*`;function H(e,t){let n=e.split(`/`),r=n.length;return n.some(V)&&(r+=B),t&&(r+=se),n.filter(e=>!V(e)).reduce((e,t)=>e+(ae.test(t)?oe:t===``?ce:le),r)}function ue(e,t){return e.length===t.length&&e.slice(0,-1).every((e,n)=>e===t[n])?e[e.length-1]-t[t.length-1]:0}function de(e,t,n=!1){let{routesMeta:r}=e,i={},a=`/`,o=[];for(let e=0;e<r.length;++e){let s=r[e],c=e===r.length-1,l=a===`/`?t:t.slice(a.length)||`/`,u={path:s.relativePath,caseSensitive:s.caseSensitive,end:c},d=s.matcher&&s.compiledParams?pe(u,l,s.matcher,s.compiledParams):fe(u,l),f=s.route;if(!d&&c&&n&&!r[r.length-1].route.index&&(d=fe({path:s.relativePath,caseSensitive:s.caseSensitive,end:!1},l)),!d)return null;Object.assign(i,d.params),o.push({params:i,pathname:Ce([a,d.pathname]),pathnameBase:Te(Ce([a,d.pathnameBase])),route:f}),d.pathnameBase!==`/`&&(a=Ce([a,d.pathnameBase]))}return o}function fe(e,t){typeof e==`string`&&(e={path:e,caseSensitive:!1,end:!0});let[n,r]=me(e.path,e.caseSensitive,e.end);return pe(e,t,n,r)}function pe(e,t,n,r){let i=t.match(n);if(!i)return null;let a=i[0],o=we(a,1),s=i.slice(1);return{params:r.reduce((e,{paramName:t,isOptional:n},r)=>{if(t===`*`){let e=s[r]||``;o=we(a.slice(0,a.length-e.length),1)}let i=s[r];return e[t]=n&&!i?void 0:(i||``).replace(/%2F/g,`/`),e},{}),pathname:a,pathnameBase:o,pattern:e}}function me(e,t=!1,n=!0){T(e===`*`||!e.endsWith(`*`)||e.endsWith(`/*`),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,`/*`)}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,`/*`)}".`);let r=[],i=`^`+e.replace(/\/*\*?$/,``).replace(/^\/*/,`/`).replace(/[\\.*+^${}|()[\]]/g,`\\$&`).replace(/\/:([\w-]+)(\?)?/g,(e,t,n,i,a)=>{if(r.push({paramName:t,isOptional:n!=null}),n){let t=a.charAt(i+e.length);return t&&t!==`/`?`/([^\\/]*)`:`(?:/([^\\/]*))?`}return`/([^\\/]+)`}).replace(/\/([\w-]+)\?(\/|$)/g,`(/$1)?$2`);return e.endsWith(`*`)?(r.push({paramName:`*`}),i+=e===`*`||e===`/*`?`(.*)$`:`(?:\\/(.+)|\\/*)$`):n?i+=`\\/*$`:e!==``&&e!==`/`&&(i+=`(?:(?=\\/|$))`),[new RegExp(i,t?void 0:`i`),r]}function U(e){try{return e.split(`/`).map(e=>decodeURIComponent(e).replace(/\//g,`%2F`)).join(`/`)}catch(t){return T(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function he(e,t){if(t===`/`)return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith(`/`)?t.length-1:t.length,r=e.charAt(n);return r&&r!==`/`?null:e.slice(n)||`/`}function ge(e,t=`/`){let{pathname:n,search:r=``,hash:i=``}=typeof e==`string`?A(e):e,a;return n?(n=Se(n),a=n.startsWith(`/`)||n.startsWith(`\\`)?_e(n.substring(1),`/`):_e(n,t)):a=t,{pathname:a,search:Ee(r),hash:De(i)}}function _e(e,t){let n=we(t).split(`/`);return e.split(`/`).forEach(e=>{e===`..`?n.length>1&&n.pop():e!==`.`&&n.push(e)}),n.length>1?n.join(`/`):`/`}function ve(e,t,n,r){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function ye(e){return e.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function be(e){let t=ye(e);return t.map((e,n)=>n===t.length-1?e.pathname:e.pathnameBase)}function xe(e,t,n,r=!1){let i;typeof e==`string`?i=A(e):(i={...e},w(!i.pathname||!i.pathname.includes(`?`),ve(`?`,`pathname`,`search`,i)),w(!i.pathname||!i.pathname.includes(`#`),ve(`#`,`pathname`,`hash`,i)),w(!i.search||!i.search.includes(`#`),ve(`#`,`search`,`hash`,i)));let a=e===``||i.pathname===``,o=a?`/`:i.pathname,s;if(o==null)s=n;else{let e=t.length-1;if(!r&&o.startsWith(`..`)){let t=o.split(`/`);for(;t[0]===`..`;)t.shift(),--e;i.pathname=t.join(`/`)}s=e>=0?t[e]:`/`}let c=ge(i,s),l=o&&o!==`/`&&o.endsWith(`/`),u=(a||o===`.`)&&n.endsWith(`/`);return!c.pathname.endsWith(`/`)&&(l||u)&&(c.pathname+=`/`),c}var Se=e=>e.replace(/[\\/]{2,}/g,`/`),Ce=e=>Se(e.join(`/`));function we(e,t=0){let n=e.length;for(;n>t&&e.charCodeAt(n-1)===47;)n--;return n===e.length?e:e.slice(0,n)}var Te=e=>we(e).replace(/^\/*/,`/`),Ee=e=>!e||e===`?`?``:e.startsWith(`?`)?e:`?`+e,De=e=>!e||e===`#`?``:e.startsWith(`#`)?e:`#`+e,Oe=class{constructor(e,t,n,r=!1){this.status=e,this.statusText=t||``,this.internal=r,n instanceof Error?(this.data=n.toString(),this.error=n):this.data=n}};function ke(e){return e!=null&&typeof e.status==`number`&&typeof e.statusText==`string`&&typeof e.internal==`boolean`&&`data`in e}function Ae(e){return Ce(e.map(e=>e.route.path).filter(Boolean))||`/`}var je=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;function Me(e,t){let n=e;if(typeof n!=`string`||!v.test(n))return{absoluteURL:void 0,isExternal:!1,to:n};let r=n,i=!1;if(je)try{let e=new URL(window.location.href),r=y.test(n)?new URL(b(n,e.protocol)):new URL(n),a=he(r.pathname,t);r.origin===e.origin&&a!=null?n=a+r.search+r.hash:i=!0}catch{T(!1,`<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:r,isExternal:i,to:n}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);var Ne=[`POST`,`PUT`,`PATCH`,`DELETE`];new Set(Ne);var Pe=[`GET`,...Ne];new Set(Pe);var Fe=[`about:`,`blob:`,`chrome:`,`chrome-untrusted:`,`content:`,`data:`,`devtools:`,`file:`,`filesystem:`,`javascript:`];function Ie(e){try{return Fe.includes(new URL(e).protocol)}catch{return!1}}var Le=_.createContext(null);Le.displayName=`DataRouter`;var Re=_.createContext(null);Re.displayName=`DataRouterState`;var ze=_.createContext(!1);function Be(){return _.useContext(ze)}var Ve=_.createContext({isTransitioning:!1});Ve.displayName=`ViewTransition`;var He=_.createContext(new Map);He.displayName=`Fetchers`;var Ue=_.createContext(null);Ue.displayName=`Await`;var We=_.createContext(null);We.displayName=`Navigation`;var Ge=_.createContext(null);Ge.displayName=`Location`;var Ke=_.createContext({outlet:null,matches:[],isDataRoute:!1});Ke.displayName=`Route`;var qe=_.createContext(null);qe.displayName=`RouteError`;var Je=`REACT_ROUTER_ERROR`,Ye=`REDIRECT`,Xe=`ROUTE_ERROR_RESPONSE`;function Ze(e){if(e.startsWith(`${Je}:${Ye}:{`))try{let t=JSON.parse(e.slice(28));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`&&typeof t.location==`string`&&typeof t.reloadDocument==`boolean`&&typeof t.replace==`boolean`)return t}catch{}}function Qe(e){if(e.startsWith(`${Je}:${Xe}:{`))try{let t=JSON.parse(e.slice(40));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`)return new Oe(t.status,t.statusText,t.data)}catch{}}function $e(e,{relative:t}={}){w(et(),`useHref() may be used only in the context of a <Router> component.`);let{basename:n,navigator:r}=_.useContext(We),{hash:i,pathname:a,search:o}=st(e,{relative:t}),s=a;return n!==`/`&&(s=a===`/`?n:Ce([n,a])),r.createHref({pathname:s,search:o,hash:i})}function et(){return _.useContext(Ge)!=null}function tt(){return w(et(),`useLocation() may be used only in the context of a <Router> component.`),_.useContext(Ge).location}var nt=`You should call navigate() in a React.useEffect(), not when your component is first rendered.`;function rt(e){_.useContext(We).static||_.useLayoutEffect(e)}function it(){let{isDataRoute:e}=_.useContext(Ke);return e?wt():at()}function at(){w(et(),`useNavigate() may be used only in the context of a <Router> component.`);let e=_.useContext(Le),{basename:t,navigator:n}=_.useContext(We),{matches:r}=_.useContext(Ke),{pathname:i}=tt(),a=JSON.stringify(be(r)),o=_.useRef(!1);return rt(()=>{o.current=!0}),_.useCallback((r,s={})=>{if(T(o.current,nt),!o.current)return;if(typeof r==`number`){n.go(r);return}let c=xe(r,JSON.parse(a),i,s.relative===`path`);e==null&&t!==`/`&&(c.pathname=c.pathname===`/`?t:Ce([t,c.pathname])),I(typeof r==`string`?r:k(r),n.createHref(c),P(n),`reject`),(s.replace?n.replace:n.push)(c,s.state,s)},[t,n,a,i,e])}_.createContext(null);function ot(){let{matches:e}=_.useContext(Ke);return e[e.length-1]?.params??{}}function st(e,{relative:t}={}){let{matches:n}=_.useContext(Ke),{pathname:r}=tt(),i=JSON.stringify(be(n));return _.useMemo(()=>xe(e,JSON.parse(i),r,t===`path`),[e,i,r,t])}function ct(e,t){return lt(e,t)}function lt(e,t,n){w(et(),`useRoutes() may be used only in the context of a <Router> component.`);let{navigator:r}=_.useContext(We),{matches:i}=_.useContext(Ke),a=i[i.length-1],o=a?a.params:{},s=a?a.pathname:`/`,c=a?a.pathnameBase:`/`,l=a&&a.route;{let e=l&&l.path||``;Et(s,!l||e.endsWith(`*`)||e.endsWith(`*?`),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${s}" (under <Route path="${e}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${e}"> to <Route path="${e===`/`?`*`:`${e}/*`}">.`)}let u=tt(),d;if(t){let e=typeof t==`string`?A(t):t;w(c===`/`||e.pathname?.startsWith(c),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${c}" but pathname "${e.pathname}" was given in the \`location\` prop.`),d=e}else d=u;let f=d.pathname||`/`,p=f;if(c!==`/`){let e=c.replace(/^\//,``).split(`/`);p=`/`+f.replace(/^\//,``).split(`/`).slice(e.length).join(`/`)}let m=n&&n.state.matches.length?n.state.matches.map(e=>Object.assign(e,{route:n.manifest[e.route.id]||e.route})):ne(e,{pathname:p});T(l||m!=null,`No routes matched location "${d.pathname}${d.search}${d.hash}" `),T(m==null||m[m.length-1].route.element!==void 0||m[m.length-1].route.Component!==void 0||m[m.length-1].route.lazy!==void 0,`Matched leaf route at location "${d.pathname}${d.search}${d.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let h=gt(m&&m.map(e=>Object.assign({},e,{params:Object.assign({},o,e.params),pathname:Ce([c,r.encodeLocation?r.encodeLocation(e.pathname.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathname]),pathnameBase:e.pathnameBase===`/`?c:Ce([c,r.encodeLocation?r.encodeLocation(e.pathnameBase.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathnameBase])})),i,n);return t&&h?_.createElement(Ge.Provider,{value:{location:{pathname:`/`,search:``,hash:``,state:null,key:`default`,mask:void 0,...d},navigationType:`POP`}},h):h}function ut(){let e=Ct(),t=ke(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,r=`rgba(200,200,200, 0.5)`,i={padding:`0.5rem`,backgroundColor:r},a={padding:`2px 4px`,backgroundColor:r},o=null;return console.error(`Error handled by React Router default ErrorBoundary:`,e),o=_.createElement(_.Fragment,null,_.createElement(`p`,null,`💿 Hey developer 👋`),_.createElement(`p`,null,`You can provide a way better UX than this when your app throws errors by providing your own `,_.createElement(`code`,{style:a},`ErrorBoundary`),` or`,` `,_.createElement(`code`,{style:a},`errorElement`),` prop on your route.`)),_.createElement(_.Fragment,null,_.createElement(`h2`,null,`Unexpected Application Error!`),_.createElement(`h3`,{style:{fontStyle:`italic`}},t),n?_.createElement(`pre`,{style:i},n):null,o)}var dt=_.createElement(ut,null),ft=class extends _.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!==`idle`&&e.revalidation===`idle`?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error===void 0?t.error:e.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.onError?this.props.onError(e,t):console.error(`React Router caught the following error during render`,e)}render(){let e=this.state.error;if(this.context&&typeof e==`object`&&e&&`digest`in e&&typeof e.digest==`string`){let t=Qe(e.digest);t&&(e=t)}let t=e===void 0?this.props.children:_.createElement(Ke.Provider,{value:this.props.routeContext},_.createElement(qe.Provider,{value:e,children:this.props.component}));return this.context?_.createElement(mt,{error:e},t):t}};ft.contextType=ze;var pt=new WeakMap;function mt({children:e,error:t}){let{basename:n,navigator:r}=_.useContext(We);if(typeof t==`object`&&t&&`digest`in t&&typeof t.digest==`string`){let e=Ze(t.digest);if(e){let i=pt.get(t);if(i)throw i;let a=Me(e.location,n),o=a.absoluteURL||a.to;if(I(e.location,o,P(r),`allow-explicit`),Ie(o))throw Error(`Invalid redirect location`);if(je&&!pt.get(t)){if(a.isExternal||e.reloadDocument)window.location.href=o;else{let n=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(a.to,{replace:e.replace}));throw pt.set(t,n),n}}return _.createElement(`meta`,{httpEquiv:`refresh`,content:`0;url=${o}`})}}return e}function ht({routeContext:e,match:t,children:n}){let r=_.useContext(Le);return r&&r.static&&r.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=t.route.id),_.createElement(Ke.Provider,{value:e},n)}function gt(e,t=[],n){let r=n?.state;if(e==null){if(!r)return null;if(r.errors)e=r.matches;else if(t.length===0&&!r.initialized&&r.matches.length>0)e=r.matches;else return null}let i=e,a=r?.errors;if(a!=null){let e=i.findIndex(e=>e.route.id&&a?.[e.route.id]!==void 0);w(e>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(a).join(`,`)}`),i=i.slice(0,Math.min(i.length,e+1))}let o=!1,s=-1;if(n&&r){o=r.renderFallback;for(let e=0;e<i.length;e++){let t=i[e];if((t.route.HydrateFallback||t.route.hydrateFallbackElement)&&(s=e),t.route.id){let{loaderData:e,errors:a}=r,c=t.route.loader&&!e.hasOwnProperty(t.route.id)&&(!a||a[t.route.id]===void 0);if(t.route.lazy||c){n.isStatic&&(o=!0),i=s>=0?i.slice(0,s+1):[i[0]];break}}}}let c=n?.onError,l=r&&c?(e,t)=>{c(e,{location:r.location,params:r.matches?.[0]?.params??{},pattern:Ae(r.matches),errorInfo:t})}:void 0;return i.reduceRight((e,n,c)=>{let u,d=!1,f=null,p=null;r&&(u=a&&n.route.id?a[n.route.id]:void 0,f=n.route.errorElement||dt,o&&(s<0&&c===0?(Et(`route-fallback`,!1,"No `HydrateFallback` element provided to render during initial hydration"),d=!0,p=null):s===c&&(d=!0,p=n.route.hydrateFallbackElement||null)));let m=t.concat(i.slice(0,c+1)),h=()=>{let t;return t=u?f:d?p:n.route.Component?_.createElement(n.route.Component,null):n.route.element?n.route.element:e,_.createElement(ht,{match:n,routeContext:{outlet:e,matches:m,isDataRoute:r!=null},children:t})};return r&&(n.route.ErrorBoundary||n.route.errorElement||c===0)?_.createElement(ft,{location:r.location,revalidation:r.revalidation,component:f,error:u,children:h(),routeContext:{outlet:null,matches:m,isDataRoute:!0},onError:l}):h()},null)}function _t(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function vt(e){let t=_.useContext(Le);return w(t,_t(e)),t}function yt(e){let t=_.useContext(Re);return w(t,_t(e)),t}function bt(e){let t=_.useContext(Ke);return w(t,_t(e)),t}function xt(e){let t=bt(e),n=t.matches[t.matches.length-1];return w(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function St(){return xt(`useRouteId`)}function Ct(){let e=_.useContext(qe),t=yt(`useRouteError`),n=xt(`useRouteError`);return e===void 0?t.errors?.[n]:e}function wt(){let{router:e}=vt(`useNavigate`),t=xt(`useNavigate`),n=_.useRef(!1);return rt(()=>{n.current=!0}),_.useCallback(async(r,i={})=>{T(n.current,nt),n.current&&(typeof r==`number`?await e.navigate(r):await e.navigate(r,{fromRouteId:t,...i}))},[e,t])}var Tt={};function Et(e,t,n){!t&&!Tt[e]&&(Tt[e]=!0,T(!1,n))}_.memo(Dt);function Dt({routes:e,manifest:t,future:n,state:r,isStatic:i,onError:a}){return lt(e,void 0,{manifest:t,state:r,isStatic:i,onError:a,future:n})}function Ot({to:e,replace:t,state:n,relative:r}){w(et(),`<Navigate> may be used only in the context of a <Router> component.`);let{static:i,navigator:a}=_.useContext(We);T(!i,`<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.`);let{matches:o}=_.useContext(Ke),{pathname:s}=tt(),c=it(),l=xe(e,be(o),s,r===`path`);I(typeof e==`string`?e:k(e),a.createHref(l),P(a),`reject`);let u=JSON.stringify(l);return _.useEffect(()=>{c(JSON.parse(u),{replace:t,state:n,relative:r})},[c,u,r,t,n]),null}function kt(e){w(!1,`A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.`)}function At({basename:e=`/`,children:t=null,location:n,navigationType:r=`POP`,navigator:i,static:a=!1,useTransitions:o}){w(!et(),`You cannot render a <Router> inside another <Router>. You should never have more than one in your app.`);let s=e.replace(/^\/*/,`/`),c=_.useMemo(()=>({basename:s,navigator:i,static:a,useTransitions:o,future:{}}),[s,i,a,o]);typeof n==`string`&&(n=A(n));let{pathname:l=`/`,search:u=``,hash:d=``,state:f=null,key:p=`default`,mask:m}=n,h=_.useMemo(()=>{let e=he(l,s);return e==null?null:{location:{pathname:e,search:u,hash:d,state:f,key:p,mask:m},navigationType:r}},[s,l,u,d,f,p,r,m]);return T(h!=null,`<Router basename="${s}"> is not able to match the URL "${l}${u}${d}" because it does not start with the basename, so the <Router> won't render anything.`),h==null?null:_.createElement(We.Provider,{value:c},_.createElement(Ge.Provider,{children:t,value:h}))}function jt({children:e,location:t}){return ct(Mt(e),t)}_.Component;function Mt(e,t=[]){let n=[];return _.Children.forEach(e,(e,r)=>{if(!_.isValidElement(e))return;let i=[...t,r];if(e.type===_.Fragment){n.push.apply(n,Mt(e.props.children,i));return}w(e.type===kt,`[${typeof e.type==`string`?e.type:e.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),w(!e.props.index||!e.props.children,`An index route cannot have child routes.`);let a={id:e.props.id||i.join(`-`),caseSensitive:e.props.caseSensitive,element:e.props.element,Component:e.props.Component,index:e.props.index,path:e.props.path,middleware:e.props.middleware,loader:e.props.loader,action:e.props.action,hydrateFallbackElement:e.props.hydrateFallbackElement,HydrateFallback:e.props.HydrateFallback,errorElement:e.props.errorElement,ErrorBoundary:e.props.ErrorBoundary,hasErrorBoundary:e.props.hasErrorBoundary===!0||e.props.ErrorBoundary!=null||e.props.errorElement!=null,shouldRevalidate:e.props.shouldRevalidate,handle:e.props.handle,lazy:e.props.lazy};e.props.children&&(a.children=Mt(e.props.children,i)),n.push(a)}),n}var Nt=`get`,Pt=`application/x-www-form-urlencoded`;function Ft(e){return typeof HTMLElement<`u`&&e instanceof HTMLElement}function It(e){return Ft(e)&&e.tagName.toLowerCase()===`button`}function Lt(e){return Ft(e)&&e.tagName.toLowerCase()===`form`}function Rt(e){return Ft(e)&&e.tagName.toLowerCase()===`input`}function zt(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function Bt(e,t){return e.button===0&&(!t||t===`_self`)&&!zt(e)}function W(e=``){return new URLSearchParams(typeof e==`string`||Array.isArray(e)||e instanceof URLSearchParams?e:Object.keys(e).reduce((t,n)=>{let r=e[n];return t.concat(Array.isArray(r)?r.map(e=>[n,e]):[[n,r]])},[]))}function Vt(e,t){let n=W(e);return t&&t.forEach((e,r)=>{n.has(r)||t.getAll(r).forEach(e=>{n.append(r,e)})}),n}var Ht=null;function Ut(){if(Ht===null)try{new FormData(document.createElement(`form`),0),Ht=!1}catch{Ht=!0}return Ht}var Wt=new Set([`application/x-www-form-urlencoded`,`multipart/form-data`,`text/plain`]);function Gt(e){return e!=null&&!Wt.has(e)?(T(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Pt}"`),null):e}function Kt(e,t){let n,r,i,a,o;if(Lt(e)){let o=e.getAttribute(`action`);r=o?he(o,t):null,n=e.getAttribute(`method`)||Nt,i=Gt(e.getAttribute(`enctype`))||Pt,a=new FormData(e)}else if(It(e)||Rt(e)&&(e.type===`submit`||e.type===`image`)){let o=e.form;if(o==null)throw Error(`Cannot submit a <button> or <input type="submit"> without a <form>`);let s=e.getAttribute(`formaction`)||o.getAttribute(`action`);if(r=s?he(s,t):null,n=e.getAttribute(`formmethod`)||o.getAttribute(`method`)||Nt,i=Gt(e.getAttribute(`formenctype`))||Gt(o.getAttribute(`enctype`))||Pt,a=new FormData(o,e),!Ut()){let{name:t,type:n,value:r}=e;if(n===`image`){let e=t?`${t}.`:``;a.append(`${e}x`,`0`),a.append(`${e}y`,`0`)}else t&&a.append(t,r)}}else if(Ft(e))throw Error(`Cannot submit element that is not <form>, <button>, or <input type="submit|image">`);else n=Nt,r=null,i=Pt,o=e;return a&&i===`text/plain`&&(o=a,a=void 0),{action:r,method:n.toLowerCase(),encType:i,formData:a,body:o}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);function qt(e,t){if(e===!1||e==null)throw Error(t)}function Jt(e,t,n,r){let i=typeof e==`string`?new URL(e,typeof window>`u`?`server://singlefetch/`:window.location.origin):e;return i.pathname=n?i.pathname.endsWith(`/`)?`${i.pathname}_.${r}`:`${i.pathname}.${r}`:i.pathname===`/`?`_root.${r}`:t&&he(i.pathname,t)===`/`?`${we(t)}/_root.${r}`:`${we(i.pathname)}.${r}`,i}async function Yt(e,t){if(e.id in t)return t[e.id];try{let n=await import(e.module);return t[e.id]=n,n}catch(t){return console.error(`Error loading route module \`${e.module}\`, reloading page...`),console.error(t),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function Xt(e){return e!=null&&typeof e.page==`string`}function Zt(e){return e==null?!1:e.href==null?e.rel===`preload`&&typeof e.imageSrcSet==`string`&&typeof e.imageSizes==`string`:typeof e.rel==`string`&&typeof e.href==`string`}async function Qt(e,t,n){return rn((await Promise.all(e.map(async e=>{let r=t.routes[e.route.id];if(r){let e=await Yt(r,n);return e.links?e.links():[]}return[]}))).flat(1).filter(Zt).filter(e=>e.rel===`stylesheet`||e.rel===`preload`).map(e=>e.rel===`stylesheet`?{...e,rel:`prefetch`,as:`style`}:{...e,rel:`prefetch`}))}function $t(e,t,n,r,i,a){let o=(e,t)=>!n[t]||e.route.id!==n[t].route.id,s=(e,t)=>n[t].pathname!==e.pathname||n[t].route.path?.endsWith(`*`)&&n[t].params[`*`]!==e.params[`*`];return a===`assets`?t.filter((e,t)=>o(e,t)||s(e,t)):a===`data`?t.filter((t,a)=>{let c=r.routes[t.route.id];if(!c||!c.hasLoader)return!1;if(o(t,a)||s(t,a))return!0;if(t.route.shouldRevalidate){let r=t.route.shouldRevalidate({currentUrl:new URL(i.pathname+i.search+i.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:t.params,defaultShouldRevalidate:!0});if(typeof r==`boolean`)return r}return!0}):[]}function en(e,t,{includeHydrateFallback:n}={}){return tn(e.map(e=>{let r=t.routes[e.route.id];if(!r)return[];let i=[r.module];return r.clientActionModule&&(i=i.concat(r.clientActionModule)),r.clientLoaderModule&&(i=i.concat(r.clientLoaderModule)),n&&r.hydrateFallbackModule&&(i=i.concat(r.hydrateFallbackModule)),r.imports&&(i=i.concat(r.imports)),i}).flat(1))}function tn(e){return[...new Set(e)]}function nn(e){let t={},n=Object.keys(e).sort();for(let r of n)t[r]=e[r];return t}function rn(e,t){let n=new Set,r=new Set(t);return e.reduce((e,i)=>{if(t&&!Xt(i)&&i.as===`script`&&i.href&&r.has(i.href))return e;let a=JSON.stringify(nn(i));return n.has(a)||(n.add(a),e.push({key:a,link:i})),e},[])}function an(){let e=_.useContext(Le);return qt(e,`You must render this element inside a <DataRouterContext.Provider> element`),e}function on(){let e=_.useContext(Re);return qt(e,`You must render this element inside a <DataRouterStateContext.Provider> element`),e}var sn=_.createContext(void 0);sn.displayName=`FrameworkContext`;function cn(){let e=_.useContext(sn);return qt(e,`You must render this element inside a <HydratedRouter> element`),e}function ln(e,t){let n=_.useContext(sn),[r,i]=_.useState(!1),[a,o]=_.useState(!1),{onFocus:s,onBlur:c,onMouseEnter:l,onMouseLeave:u,onTouchStart:d}=t,f=_.useRef(null);_.useEffect(()=>{if(e===`render`&&o(!0),e===`viewport`){let e=new IntersectionObserver(e=>{e.forEach(e=>{o(e.isIntersecting)})},{threshold:.5});return f.current&&e.observe(f.current),()=>{e.disconnect()}}},[e]),_.useEffect(()=>{if(r){let e=setTimeout(()=>{o(!0)},100);return()=>{clearTimeout(e)}}},[r]);let p=()=>{i(!0)},m=()=>{i(!1),o(!1)};return n?e===`intent`?[a,f,{onFocus:un(s,p),onBlur:un(c,m),onMouseEnter:un(l,p),onMouseLeave:un(u,m),onTouchStart:un(d,p)}]:[a,f,{}]:[!1,f,{}]}function un(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function dn({page:e,...t}){let n=Be(),{nonce:r}=cn(),{router:i}=an(),a=_.useMemo(()=>ne(i.routes,e,i.basename),[i.routes,e,i.basename]);return a?(t.nonce==null&&r&&(t={...t,nonce:r}),n?_.createElement(pn,{page:e,matches:a,...t}):_.createElement(mn,{page:e,matches:a,...t})):null}function fn(e){let{manifest:t,routeModules:n}=cn(),[r,i]=_.useState([]);return _.useEffect(()=>{let r=!1;return Qt(e,t,n).then(e=>{r||i(e)}),()=>{r=!0}},[e,t,n]),r}function pn({page:e,matches:t,...n}){let r=tt(),{future:i}=cn(),{basename:a}=an(),o=_.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=Jt(e,a,i.v8_trailingSlashAwareDataRequests,`rsc`),o=!1,s=[];for(let e of t)typeof e.route.shouldRevalidate==`function`?o=!0:s.push(e.route.id);return o&&s.length>0&&n.searchParams.set(`_routes`,s.join(`,`)),[n.pathname+n.search]},[a,i.v8_trailingSlashAwareDataRequests,e,r,t]);return _.createElement(_.Fragment,null,o.map(e=>_.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})))}function mn({page:e,matches:t,...n}){let r=tt(),{future:i,manifest:a,routeModules:o}=cn(),{basename:s}=an(),{loaderData:c,matches:l}=on(),u=_.useMemo(()=>$t(e,t,l,a,r,`data`),[e,t,l,a,r]),d=_.useMemo(()=>$t(e,t,l,a,r,`assets`),[e,t,l,a,r]),f=_.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=new Set,l=!1;if(t.forEach(e=>{let t=a.routes[e.route.id];t&&t.hasLoader&&(!u.some(t=>t.route.id===e.route.id)&&e.route.id in c&&o[e.route.id]?.shouldRevalidate||t.hasClientLoader?l=!0:n.add(e.route.id))}),n.size===0)return[];let d=Jt(e,s,i.v8_trailingSlashAwareDataRequests,`data`);return l&&n.size>0&&d.searchParams.set(`_routes`,t.filter(e=>n.has(e.route.id)).map(e=>e.route.id).join(`,`)),[d.pathname+d.search]},[s,i.v8_trailingSlashAwareDataRequests,c,r,a,u,t,e,o]),p=_.useMemo(()=>en(d,a),[d,a]),m=fn(d);return _.createElement(_.Fragment,null,f.map(e=>_.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})),p.map(e=>_.createElement(`link`,{key:e,rel:`modulepreload`,href:e,...n})),m.map(({key:e,link:t})=>_.createElement(`link`,{key:e,nonce:n.nonce,...t,crossOrigin:t.crossOrigin??n.crossOrigin})))}function hn(...e){return t=>{e.forEach(e=>{typeof e==`function`?e(t):e!=null&&(e.current=t)})}}_.Component;var gn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;try{gn&&(window.__reactRouterVersion=`7.18.6`)}catch{}function _n({basename:e,children:t,useTransitions:n,window:r}){let i=_.useRef();i.current??=C({window:r,v5Compat:!0});let a=i.current,[o,s]=_.useState({action:a.action,location:a.location}),c=_.useCallback(e=>{n===!1?s(e):_.startTransition(()=>s(e))},[n]);return _.useLayoutEffect(()=>a.listen(c),[a,c]),_.createElement(At,{basename:e,children:t,location:o.location,navigationType:o.action,navigator:a,useTransitions:n})}var G=_.forwardRef(function({onClick:e,discover:t=`render`,prefetch:n=`none`,relative:r,reloadDocument:i,replace:a,mask:o,state:s,target:c,to:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m){let{basename:h,navigator:g,useTransitions:y}=_.useContext(We),b=typeof l==`string`&&v.test(l),x=Me(l,h);l=x.to;let S=$e(l,{relative:r}),C=tt(),w=null;if(o){let e=xe(o,[],C.mask?C.mask.pathname:`/`,!0);h!==`/`&&(e.pathname=e.pathname===`/`?h:Ce([h,e.pathname])),w=g.createHref(e)}let[T,E,D]=ln(n,p),O=Sn(l,{replace:a,mask:o,state:s,target:c,preventScrollReset:u,relative:r,viewTransition:d,defaultShouldRevalidate:f,useTransitions:y});function k(t){e&&e(t),t.defaultPrevented||O(t)}let A=!(x.isExternal||i),j=(A?w:void 0)||x.absoluteURL||S;te(j);let M=_.createElement(`a`,{...p,...D,href:j,onClick:A?k:e,ref:hn(m,E),target:c,"data-discover":!b&&t===`render`?`true`:void 0});return T&&!b?_.createElement(_.Fragment,null,M,_.createElement(dn,{page:S})):M});G.displayName=`Link`;var vn=_.forwardRef(function({"aria-current":e=`page`,caseSensitive:t=!1,className:n=``,end:r=!1,style:i,to:a,viewTransition:o,children:s,...c},l){let u=st(a,{relative:c.relative}),d=tt(),f=_.useContext(Re),{navigator:p,basename:m}=_.useContext(We),h=f!=null&&On(u)&&o===!0,g=p.encodeLocation?p.encodeLocation(u).pathname:u.pathname,v=d.pathname,y=f&&f.navigation&&f.navigation.location?f.navigation.location.pathname:null;t||(v=v.toLowerCase(),y=y?y.toLowerCase():null,g=g.toLowerCase()),y&&m&&(y=he(y,m)||y);let b=g!==`/`&&g.endsWith(`/`)?g.length-1:g.length,x=v===g||!r&&v.startsWith(g)&&v.charAt(b)===`/`,S=y!=null&&(y===g||!r&&y.startsWith(g)&&y.charAt(g.length)===`/`),C={isActive:x,isPending:S,isTransitioning:h},w=x?e:void 0,T;T=typeof n==`function`?n(C):[n,x?`active`:null,S?`pending`:null,h?`transitioning`:null].filter(Boolean).join(` `);let E=typeof i==`function`?i(C):i;return _.createElement(G,{...c,"aria-current":w,className:T,ref:l,style:E,to:a,viewTransition:o},typeof s==`function`?s(C):s)});vn.displayName=`NavLink`;var yn=_.forwardRef(({discover:e=`render`,fetcherKey:t,navigate:n,reloadDocument:r,replace:i,state:a,method:o=Nt,action:s,onSubmit:c,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m)=>{let{useTransitions:h}=_.useContext(We),g=En(),y=Dn(s,{relative:l}),b=o.toLowerCase()===`get`?`get`:`post`,x=typeof s==`string`&&v.test(s);return _.createElement(`form`,{ref:m,method:b,action:y,onSubmit:r?c:e=>{if(c&&c(e),e.defaultPrevented)return;e.preventDefault();let r=e.nativeEvent.submitter,s=r?.getAttribute(`formmethod`)||o,p=()=>g(r||e.currentTarget,{fetcherKey:t,method:s,navigate:n,replace:i,state:a,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f});h&&n!==!1?_.startTransition(()=>p()):p()},...p,"data-discover":!x&&e===`render`?`true`:void 0})});yn.displayName=`Form`;function bn(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function xn(e){let t=_.useContext(Le);return w(t,bn(e)),t}function Sn(e,{target:t,replace:n,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c,useTransitions:l}={}){let u=it(),d=tt(),f=st(e,{relative:o});return _.useCallback(p=>{if(Bt(p,t)){p.preventDefault();let t=n===void 0?k(d)===k(f):n,m=()=>u(e,{replace:t,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c});l?_.startTransition(()=>m()):m()}},[d,u,f,n,r,i,t,e,a,o,s,c,l])}function Cn(e){T(typeof URLSearchParams<`u`,"You cannot use the `useSearchParams` hook in a browser that does not support the URLSearchParams API. If you need to support Internet Explorer 11, we recommend you load a polyfill such as https://github.com/ungap/url-search-params.");let t=_.useRef(W(e)),n=_.useRef(!1),r=tt(),i=_.useMemo(()=>Vt(r.search,n.current?null:t.current),[r.search]),a=it();return[i,_.useCallback((e,t)=>{let r=W(typeof e==`function`?e(new URLSearchParams(i)):e);n.current=!0,a(`?`+r,t)},[a,i])]}var wn=0,Tn=()=>`__${String(++wn)}__`;function En(){let{router:e}=xn(`useSubmit`),{basename:t}=_.useContext(We),n=St(),r=e.fetch,i=e.navigate;return _.useCallback(async(e,a={})=>{let{action:o,method:s,encType:c,formData:l,body:u}=Kt(e,t);if(a.navigate===!1){let e=a.fetcherKey||Tn();await r(e,n,a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,flushSync:a.flushSync})}else await i(a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,replace:a.replace,state:a.state,fromRouteId:n,flushSync:a.flushSync,viewTransition:a.viewTransition})},[r,i,t,n])}function Dn(e,{relative:t}={}){let{basename:n}=_.useContext(We),r=_.useContext(Ke);w(r,`useFormAction must be used inside a RouteContext`);let[i]=r.matches.slice(-1),a={...st(e||`.`,{relative:t})},o=tt();if(e==null){a.search=o.search;let e=new URLSearchParams(a.search),t=e.getAll(`index`);if(t.some(e=>e===``)){e.delete(`index`),t.filter(e=>e).forEach(t=>e.append(`index`,t));let n=e.toString();a.search=n?`?${n}`:``}}(!e||e===`.`)&&i.route.index&&(a.search=a.search?a.search.replace(/^\?/,`?index&`):`?index`),n!==`/`&&(a.pathname=a.pathname===`/`?n:Ce([n,a.pathname]));let s=k(a);return te(s),s}function On(e,{relative:t}={}){let n=_.useContext(Ve);w(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=xn(`useViewTransitionState`),i=st(e,{relative:t});if(!n.isTransitioning)return!1;let a=he(n.currentLocation.pathname,r)||n.currentLocation.pathname,o=he(n.nextLocation.pathname,r)||n.nextLocation.pathname;return fe(i.pathname,o)!=null||fe(i.pathname,a)!=null}var kn=c(g(),1),An=`/api`;function jn(){return localStorage.getItem(`customer_token`)||localStorage.getItem(`token`)||null}async function K(e,t={}){let n={...t.headers||{}},r=jn();r&&(n.Authorization=`Bearer ${r}`),t.body&&!(t.body instanceof FormData)&&!n[`Content-Type`]&&(n[`Content-Type`]=`application/json`);let i=e.startsWith(`/`)?e:`/${e}`,a=await fetch(`${An}${i}`,{...t,credentials:`include`,headers:n}),o=await a.text(),s={};try{s=o?JSON.parse(o):{}}catch{s={message:o||`Invalid server response`}}if(!a.ok){let e=Error(s.message||`Request failed with status ${a.status}`);throw e.status=a.status,e.data=s,console.error(`API Error:`,{status:a.status,endpoint:i,response:s}),e}return s}var Mn=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),q=o(((e,t)=>{t.exports=Mn()}))(),Nn=(0,_.createContext)(null),Pn=`printstore_cart`;function Fn(){try{let e=localStorage.getItem(Pn);return e?JSON.parse(e):[]}catch{return[]}}function In({children:e}){let[t,n]=(0,_.useState)(Fn);(0,_.useEffect)(()=>{localStorage.setItem(Pn,JSON.stringify(t))},[t]);function r(e){let t=String(e.id);n(n=>{let r=n.find(e=>String(e.id)===t);return r?r.quantity>=Number(e.stock_quantity||0)?n:n.map(n=>String(n.id)===t?{...n,quantity:n.quantity+1,delivery_charge:Number(e.delivery_charge||n.delivery_charge||0)}:n):Number(e.stock_quantity||0)<1?n:[...n,{id:e.id,name:e.name,price:Number(e.price||0),delivery_charge:Number(e.delivery_charge||0),image_type:e.image_type||null,stock_quantity:Number(e.stock_quantity||0),quantity:1}]})}function i(e,t){let r=Number(t);Number.isFinite(r)&&n(t=>t.map(t=>String(t.id)===String(e)?{...t,quantity:Math.max(1,Math.min(Math.floor(r),t.stock_quantity))}:t))}function a(e){n(t=>t.filter(t=>String(t.id)!==String(e)))}function o(){n([]),localStorage.removeItem(`printstore_cart`)}let s=t.reduce((e,t)=>e+t.quantity,0),c=t.reduce((e,t)=>e+t.price*t.quantity,0),l=t.reduce((e,t)=>e+Number(t.delivery_charge||0)*Number(t.quantity||0),0);return(0,q.jsx)(Nn.Provider,{value:{cart:t,cartCount:s,cartTotal:c,cartDeliveryTotal:l,addToCart:r,updateQuantity:i,removeFromCart:a,clearCart:o},children:e})}function Ln(){let e=(0,_.useContext)(Nn);if(!e)throw Error(`useCart must be used inside CartProvider`);return e}var Rn=e=>(e.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join(`-`).toLowerCase();function zn(e,t,n=[]){if(t==null)throw Error(`[lucide]: iconNode is required when icon name is used`);return{name:Rn(e),size:24,node:t,...n.length>0?{aliases:n}:{}}}var Bn=e=>{let t=``,n=!1;for(let r of e)r===`-`||r===`_`||r<=` `?n=t.length>0:(t.length===0?t+=r.toLowerCase():t+=n?r.toUpperCase():r,n=!1);return t},Vn=e=>{let t=Bn(e);return t.charAt(0).toUpperCase()+t.slice(1)},Hn=(...e)=>{let t=new Set;for(let n of e)if(typeof n==`string`)for(let e of n.split(/\s+/))e&&t.add(e);return[...t].join(` `)},Un={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`};function Wn(e){return e!=null}function Gn(e,t={}){let n=t.attributeNames??{},r=e=>n[e]??e,i=e.size??e.width??Un.width,a=e.size??e.height??Un.height,o=e.aliases?.filter(e=>typeof e==`string`&&e.trim()!==``).map(e=>`lucide-${e}`)??[],s=[...e.name?[`lucide-${e.name}`]:[],...o],c=t.className?.split(` `).filter(Boolean)??[],l=t.includeDefaultClasses===!1?Hn(...c):Hn(`lucide`,...s,...c),u=t.strokeWidth??Un[`stroke-width`];if(t.absoluteStrokeWidth){let n=Number(u)*Number(e.size??e.width??Un.width)/Number(t.size??t.width??Un.width);Number.isFinite(n)&&(u=n)}return[`svg`,{...Object.entries(Un).reduce((e,[t,n])=>(e[r(t)]=n,e),{}),...`color`in t&&t.color&&{[r(`stroke`)]:t.color},...`size`in t&&Wn(t.size)&&{[r(`width`)]:t.size,[r(`height`)]:t.size},...`width`in t&&Wn(t.width)&&{[r(`width`)]:t.width},...`height`in t&&Wn(t.height)&&{[r(`height`)]:t.height},[r(`stroke-width`)]:u,...l&&{[r(`class`)]:l},[r(`viewBox`)]:`0 0 ${i} ${a}`,...t.hasA11yProp===!1?{[r(`aria-hidden`)]:`true`}:{},...`attributes`in t&&t.attributes},e.node.map(e=>{let[n,i,a]=e,o=t.nonScalingStroke?{[r(`vector-effect`)]:`non-scaling-stroke`,...i}:i;return a?[n,o,a]:[n,o]})]}function Kn(e,t={}){return Gn(e,{...t,attributeNames:{...t.attributeNames,class:`className`,"stroke-width":`strokeWidth`,"stroke-linecap":`strokeLinecap`,"stroke-linejoin":`strokeLinejoin`,"vector-effect":`vectorEffect`}})}var qn=e=>{if(typeof e!=`object`||!e)return!1;for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t)&&(t.startsWith(`aria-`)||t===`role`||t===`title`)&&e[t]!=null)return!0;return!1},Jn=(0,_.createContext)({}),Yn=()=>(0,_.useContext)(Jn),Xn=(0,_.forwardRef)(({color:e,size:t,width:n,height:r,strokeWidth:i,absoluteStrokeWidth:a,nonScalingStroke:o,className:s=``,children:c,iconNode:l=[],icon:u={node:l,aliases:[],size:24},...d},f)=>{let{size:p=24,strokeWidth:m=2,absoluteStrokeWidth:h=!1,nonScalingStroke:g=!1,color:v=`currentColor`,className:y=``}=Yn()??{},b=!!c||qn(d),[x,S,C=[]]=Kn(u,{color:e??v,width:n??t??p,height:r??t??p,strokeWidth:i??m,absoluteStrokeWidth:a??h,nonScalingStroke:o??g,className:Hn(y,s),hasA11yProp:b,attributes:d});return(0,_.createElement)(x,{ref:f,...S},[...C.map(([e,t])=>(0,_.createElement)(e,t)),...Array.isArray(c)?c:[c]])});function J(e,t=[],n=[]){let r=typeof e==`string`?zn(e,t,n):e,i=(0,_.forwardRef)(({className:e,...t},n)=>(0,_.createElement)(Xn,{ref:n,icon:r,className:e,...t}));return r.name&&(i.displayName=Vn(r.name)),i}var Zn={name:`activity`,size:24,node:[[`path`,{d:`M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2`,key:`169zse`}]]};Zn.node;var Qn=J(Zn),$n={name:`arrow-left`,size:24,node:[[`path`,{d:`m12 19-7-7 7-7`,key:`1l729n`}],[`path`,{d:`M19 12H5`,key:`x3x0zl`}]]};$n.node;var er=J($n),tr={name:`arrow-right`,size:24,node:[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`m12 5 7 7-7 7`,key:`xquz4c`}]]};tr.node;var nr=J(tr),rr={name:`arrow-up`,size:24,node:[[`path`,{d:`m5 12 7-7 7 7`,key:`hav0vg`}],[`path`,{d:`M12 19V5`,key:`x0mq9r`}]]};rr.node;var ir=J(rr),ar={name:`at-sign`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`4`,key:`4exip2`}],[`path`,{d:`M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8`,key:`7n84p3`}]]};ar.node;var or=J(ar),sr={name:`badge-check`,size:24,node:[[`path`,{d:`M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z`,key:`3c2336`}],[`path`,{d:`m16 9-5.5 5.5L8 12`,key:`xofnsj`}]],aliases:[`verified`]};sr.node;var cr=J(sr),lr={name:`badge-percent`,size:24,node:[[`path`,{d:`M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z`,key:`3c2336`}],[`path`,{d:`m15 9-6 6`,key:`1uzhvr`}],[`path`,{d:`M9 9h.01`,key:`1q5me6`}],[`path`,{d:`M15 15h.01`,key:`lqbp3k`}]]};lr.node;var ur=J(lr),dr={name:`banknote`,size:24,node:[[`rect`,{width:`20`,height:`12`,x:`2`,y:`6`,rx:`2`,key:`9lu3g6`}],[`circle`,{cx:`12`,cy:`12`,r:`2`,key:`1c9p78`}],[`path`,{d:`M6 12h.01M18 12h.01`,key:`113zkx`}]]};dr.node;var fr=J(dr),pr={name:`bell`,size:24,node:[[`path`,{d:`M10.268 21a2 2 0 0 0 3.464 0`,key:`vwvbt9`}],[`path`,{d:`M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326`,key:`11g9vi`}]]};pr.node;var mr=J(pr),hr={name:`boxes`,size:24,node:[[`path`,{d:`M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z`,key:`lc1i9w`}],[`path`,{d:`m7 16.5-4.74-2.85`,key:`1o9zyk`}],[`path`,{d:`m7 16.5 5-3`,key:`va8pkn`}],[`path`,{d:`M7 16.5v5.17`,key:`jnp8gn`}],[`path`,{d:`M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z`,key:`8zsnat`}],[`path`,{d:`m17 16.5-5-3`,key:`8arw3v`}],[`path`,{d:`m17 16.5 4.74-2.85`,key:`8rfmw`}],[`path`,{d:`M17 16.5v5.17`,key:`k6z78m`}],[`path`,{d:`M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z`,key:`1xygjf`}],[`path`,{d:`M12 8 7.26 5.15`,key:`1vbdud`}],[`path`,{d:`m12 8 4.74-2.85`,key:`3rx089`}],[`path`,{d:`M12 13.5V8`,key:`1io7kd`}]]};hr.node;var gr=J(hr),_r={name:`briefcase`,size:24,node:[[`path`,{d:`M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16`,key:`jecpp`}],[`rect`,{width:`20`,height:`14`,x:`2`,y:`6`,rx:`2`,key:`i6l2r4`}]]};_r.node;var vr=J(_r),yr={name:`building-complex`,size:24,node:[[`path`,{d:`M10 12h4`,key:`a56b0p`}],[`path`,{d:`M10 8h4`,key:`1sr2af`}],[`path`,{d:`M14 21v-3a2 2 0 0 0-4 0v3`,key:`1rgiei`}],[`path`,{d:`M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2`,key:`secmi2`}],[`path`,{d:`M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16`,key:`16ra0t`}]],aliases:[`building-2`]};yr.node;var br=J(yr),xr={name:`calendar-days`,size:24,node:[[`path`,{d:`M8 2v3`,key:`1ioesn`}],[`path`,{d:`M16 2v3`,key:`otl347`}],[`rect`,{x:`3`,y:`3`,width:`18`,height:`18`,rx:`2`,key:`h1oib`}],[`path`,{d:`M3 9h18`,key:`1pudct`}],[`path`,{d:`M8 13h.01`,key:`1sbv64`}],[`path`,{d:`M12 13h.01`,key:`y0uutt`}],[`path`,{d:`M16 13h.01`,key:`wip0gl`}],[`path`,{d:`M8 17h.01`,key:`p3bg7i`}],[`path`,{d:`M12 17h.01`,key:`p32p05`}],[`path`,{d:`M16 17h.01`,key:`ql8jdd`}]]};xr.node;var Sr=J(xr),Cr={name:`chart-column`,size:24,node:[[`path`,{d:`M3 3v16a2 2 0 0 0 2 2h16`,key:`c24i48`}],[`path`,{d:`M18 17V9`,key:`2bz60n`}],[`path`,{d:`M13 17V5`,key:`1frdt8`}],[`path`,{d:`M8 17v-3`,key:`17ska0`}]],aliases:[`bar-chart-3`]};Cr.node;var wr=J(Cr),Tr={name:`check-check`,size:24,node:[[`path`,{d:`M18 6 7 17l-5-5`,key:`116fxf`}],[`path`,{d:`m22 10-7.5 7.5L13 16`,key:`ke71qq`}]]};Tr.node;var Er=J(Tr),Dr={name:`check`,size:24,node:[[`path`,{d:`M20 6 9 17l-5-5`,key:`1gmf2c`}]]};Dr.node;var Or=J(Dr),kr={name:`chevron-down`,size:24,node:[[`path`,{d:`m6 9 6 6 6-6`,key:`qrunsl`}]]};kr.node;var Ar=J(kr),jr={name:`chevron-left`,size:24,node:[[`path`,{d:`m15 18-6-6 6-6`,key:`1wnfg3`}]]};jr.node;var Mr=J(jr),Nr={name:`chevron-right`,size:24,node:[[`path`,{d:`m9 18 6-6-6-6`,key:`mthhwq`}]]};Nr.node;var Pr=J(Nr),Fr={name:`chevron-up`,size:24,node:[[`path`,{d:`m18 15-6-6-6 6`,key:`153udz`}]]};Fr.node;var Ir=J(Fr),Lr={name:`circle-check`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`m16 9-5.5 5.5L8 12`,key:`xofnsj`}]],aliases:[`check-circle-2`]};Lr.node;var Rr=J(Lr),zr={name:`circle-exclamation-point`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`line`,{x1:`12`,x2:`12`,y1:`8`,y2:`12`,key:`1pkeuh`}],[`line`,{x1:`12`,x2:`12.01`,y1:`16`,y2:`16`,key:`4dfq90`}]],aliases:[`alert-circle`,`circle-alert`]};zr.node;var Br=J(zr),Vr={name:`circle-plus`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M8 12h8`,key:`1wcyev`}],[`path`,{d:`M12 8v8`,key:`napkw2`}]],aliases:[`plus-circle`]};Vr.node;var Hr=J(Vr),Ur={name:`circle-x`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`m15 9-6 6`,key:`1uzhvr`}],[`path`,{d:`m9 9 6 6`,key:`z0biqf`}]],aliases:[`x-circle`]};Ur.node;var Wr=J(Ur),Gr={name:`clipboard-list`,size:24,node:[[`rect`,{width:`8`,height:`4`,x:`8`,y:`2`,rx:`1`,ry:`1`,key:`tgr4d6`}],[`path`,{d:`M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2`,key:`116196`}],[`path`,{d:`M12 11h4`,key:`1jrz19`}],[`path`,{d:`M12 16h4`,key:`n85exb`}],[`path`,{d:`M8 11h.01`,key:`1dfujw`}],[`path`,{d:`M8 16h.01`,key:`18s6g9`}]]};Gr.node;var Kr=J(Gr),qr={name:`clock-3`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M12 6v6h4`,key:`135r8i`}]]};qr.node;var Jr=J(qr),Yr={name:`clock`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M12 6v6l4 2`,key:`mmk7yg`}]]};Yr.node;var Xr=J(Yr),Zr={name:`credit-card`,size:24,node:[[`rect`,{width:`20`,height:`14`,x:`2`,y:`5`,rx:`2`,key:`ynyp8z`}],[`line`,{x1:`2`,x2:`22`,y1:`10`,y2:`10`,key:`1b3vmo`}],[`path`,{d:`M6 14h2`,key:`mk7k0u`}]]};Zr.node;var Qr=J(Zr),$r={name:`disc-3`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M6 12c0-1.7.7-3.2 1.8-4.2`,key:`oqkarx`}],[`circle`,{cx:`12`,cy:`12`,r:`2`,key:`1c9p78`}],[`path`,{d:`M18 12c0 1.7-.7 3.2-1.8 4.2`,key:`1eah9h`}]]};$r.node;var ei=J($r),ti={name:`download`,size:24,node:[[`path`,{d:`M12 15V3`,key:`m9g1x1`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`,key:`ih7n3h`}],[`path`,{d:`m7 10 5 5 5-5`,key:`brsn70`}]]};ti.node;var ni=J(ti),ri={name:`eye-off`,size:24,node:[[`path`,{d:`M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49`,key:`ct8e1f`}],[`path`,{d:`M14.084 14.158a3 3 0 0 1-4.242-4.242`,key:`151rxh`}],[`path`,{d:`M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143`,key:`13bj9a`}],[`path`,{d:`m2 2 20 20`,key:`1ooewy`}]]};ri.node;var ii=J(ri),ai={name:`eye`,size:24,node:[[`path`,{d:`M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0`,key:`1nclc0`}],[`circle`,{cx:`12`,cy:`12`,r:`3`,key:`1v7zrd`}]]};ai.node;var oi=J(ai),si={name:`file-braces`,size:24,node:[[`path`,{d:`M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z`,key:`1oefj6`}],[`path`,{d:`M14 2v5a1 1 0 0 0 1 1h5`,key:`wfsgrz`}],[`path`,{d:`M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1`,key:`1oajmo`}],[`path`,{d:`M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1`,key:`mpwhp6`}]],aliases:[`file-json`]};si.node;var ci=J(si),li={name:`funnel`,size:24,node:[[`path`,{d:`M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z`,key:`sc7q7i`}]],aliases:[`filter`]};li.node;var ui=J(li),di={name:`headphones`,size:24,node:[[`path`,{d:`M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3`,key:`1xhozi`}]]};di.node;var fi=J(di),pi={name:`house`,size:24,node:[[`path`,{d:`M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8`,key:`5wwlr5`}],[`path`,{d:`M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z`,key:`r6nss1`}]],aliases:[`home`]};pi.node;var mi=J(pi),hi={name:`image-off`,size:24,node:[[`line`,{x1:`2`,x2:`22`,y1:`2`,y2:`22`,key:`a6p6uj`}],[`path`,{d:`M10.41 10.41a2 2 0 1 1-2.83-2.83`,key:`1bzlo9`}],[`line`,{x1:`13.5`,x2:`6`,y1:`13.5`,y2:`21`,key:`1q0aeu`}],[`line`,{x1:`18`,x2:`21`,y1:`12`,y2:`15`,key:`5mozeu`}],[`path`,{d:`M3.59 3.59A1.99 1.99 0 0 0 3 5v14a2 2 0 0 0 2 2h14c.55 0 1.052-.22 1.41-.59`,key:`mmje98`}],[`path`,{d:`M21 15V5a2 2 0 0 0-2-2H9`,key:`43el77`}]]};hi.node;var gi=J(hi),_i={name:`image-plus`,size:24,node:[[`path`,{d:`M16 5h6`,key:`1vod17`}],[`path`,{d:`M19 2v6`,key:`4bpg5p`}],[`path`,{d:`M21 11.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7.5`,key:`1ue2ih`}],[`path`,{d:`m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21`,key:`1xmnt7`}],[`circle`,{cx:`9`,cy:`9`,r:`2`,key:`af1f0g`}]]};_i.node;var vi=J(_i),yi={name:`indian-rupee`,size:24,node:[[`path`,{d:`m14 20-8-8h4c5.333 0 5.333-8 0-8`,key:`cvo5tb`}],[`path`,{d:`M6 4h12`,key:`1x2ag7`}],[`path`,{d:`M6 8h12`,key:`6g4wlu`}]]};yi.node;var bi=J(yi),xi={name:`lock-keyhole`,size:24,node:[[`circle`,{cx:`12`,cy:`16`,r:`1`,key:`1au0dj`}],[`rect`,{x:`3`,y:`10`,width:`18`,height:`12`,rx:`2`,key:`6s8ecr`}],[`path`,{d:`M7 10V7a5 5 0 0 1 10 0v3`,key:`1pqi11`}]]};xi.node;var Si=J(xi),Ci={name:`lock`,size:24,node:[[`rect`,{width:`18`,height:`11`,x:`3`,y:`11`,rx:`2`,ry:`2`,key:`1w4ew1`}],[`path`,{d:`M7 11V7a5 5 0 0 1 10 0v4`,key:`fwvmzm`}]]};Ci.node;var wi=J(Ci),Ti={name:`log-in`,size:24,node:[[`path`,{d:`m10 17 5-5-5-5`,key:`1bsop3`}],[`path`,{d:`M15 12H3`,key:`6jk70r`}],[`path`,{d:`M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4`,key:`u53s6r`}]]};Ti.node;var Ei=J(Ti),Di={name:`log-out`,size:24,node:[[`path`,{d:`m16 17 5-5-5-5`,key:`1bji2h`}],[`path`,{d:`M21 12H9`,key:`dn1m92`}],[`path`,{d:`M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4`,key:`1uf3rs`}]]};Di.node;var Oi=J(Di),ki={name:`mail`,size:24,node:[[`path`,{d:`m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7`,key:`132q7q`}],[`rect`,{x:`2`,y:`4`,width:`20`,height:`16`,rx:`2`,key:`izxlao`}]]};ki.node;var Ai=J(ki),ji={name:`map-pin`,size:24,node:[[`path`,{d:`M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0`,key:`1r0f0z`}],[`circle`,{cx:`12`,cy:`10`,r:`3`,key:`ilqhr7`}]]};ji.node;var Mi=J(ji),Ni={name:`menu`,size:24,node:[[`path`,{d:`M4 5h16`,key:`1tepv9`}],[`path`,{d:`M4 12h16`,key:`1lakjw`}],[`path`,{d:`M4 19h16`,key:`1djgab`}]]};Ni.node;var Pi=J(Ni),Fi={name:`message-circle`,size:24,node:[[`path`,{d:`M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719`,key:`1sd12s`}]]};Fi.node;var Ii=J(Fi),Li={name:`minus`,size:24,node:[[`path`,{d:`M5 12h14`,key:`1ays0h`}]]};Li.node;var Ri=J(Li),zi={name:`package-check`,size:24,node:[[`path`,{d:`M12 22V12`,key:`d0xqtd`}],[`path`,{d:`m16 17 2 2 4-4`,key:`uh5qu3`}],[`path`,{d:`M21 11.127V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.729l7 4a2 2 0 0 0 2 .001l1.32-.753`,key:`kpkbpo`}],[`path`,{d:`M3.29 7 12 12l8.71-5`,key:`19ckod`}],[`path`,{d:`m7.5 4.27 8.997 5.148`,key:`9yrvtv`}]]};zi.node;var Bi=J(zi),Vi={name:`package`,size:24,node:[[`path`,{d:`M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z`,key:`1a0edw`}],[`path`,{d:`M12 22V12`,key:`d0xqtd`}],[`polyline`,{points:`3.29 7 12 12 20.71 7`,key:`ousv84`}],[`path`,{d:`m7.5 4.27 9 5.15`,key:`1c824w`}]]};Vi.node;var Hi=J(Vi),Ui={name:`pen-line`,size:24,node:[[`path`,{d:`M13 21h8`,key:`1jsn5i`}],[`path`,{d:`M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z`,key:`1a8usu`}]],aliases:[`edit-3`]};Ui.node;var Wi=J(Ui),Gi={name:`pencil`,size:24,node:[[`path`,{d:`M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z`,key:`1a8usu`}],[`path`,{d:`m15 5 4 4`,key:`1mk7zo`}]]};Gi.node;var Ki=J(Gi),qi={name:`phone`,size:24,node:[[`path`,{d:`M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384`,key:`9njp5v`}]]};qi.node;var Ji=J(qi),Yi={name:`plus`,size:24,node:[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`M12 5v14`,key:`s699le`}]]};Yi.node;var Y=J(Yi),Xi={name:`printer`,size:24,node:[[`path`,{d:`M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2`,key:`143wyd`}],[`path`,{d:`M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6`,key:`1itne7`}],[`rect`,{x:`6`,y:`14`,width:`12`,height:`8`,rx:`1`,key:`1ue0tg`}]]};Xi.node;var Zi=J(Xi),Qi={name:`receipt`,size:24,node:[[`path`,{d:`M12 17V7`,key:`pyj7ub`}],[`path`,{d:`M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8`,key:`1elt7d`}],[`path`,{d:`M4 3a1 1 0 0 1 1-1 1.3 1.3 0 0 1 .7.2l.933.6a1.3 1.3 0 0 0 1.4 0l.934-.6a1.3 1.3 0 0 1 1.4 0l.933.6a1.3 1.3 0 0 0 1.4 0l.933-.6a1.3 1.3 0 0 1 1.4 0l.934.6a1.3 1.3 0 0 0 1.4 0l.933-.6A1.3 1.3 0 0 1 19 2a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1 1.3 1.3 0 0 1-.7-.2l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.934.6a1.3 1.3 0 0 1-1.4 0l-.933-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-1.4 0l-.934-.6a1.3 1.3 0 0 0-1.4 0l-.933.6a1.3 1.3 0 0 1-.7.2 1 1 0 0 1-1-1z`,key:`ycz6yz`}]]};Qi.node;var $i=J(Qi),ea={name:`refresh-cw`,size:24,node:[[`path`,{d:`M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8`,key:`v9h5vc`}],[`path`,{d:`M21 3v5h-5`,key:`1q7to0`}],[`path`,{d:`M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16`,key:`3uifl3`}],[`path`,{d:`M8 16H3v5`,key:`1cv678`}]]};ea.node;var ta=J(ea),na={name:`rotate-ccw-clock`,size:24,node:[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`,key:`1357e3`}],[`path`,{d:`M3 3v5h5`,key:`1xhq8a`}],[`path`,{d:`M12 7v5l4 2`,key:`1fdv2h`}]],aliases:[`history`]};na.node;var ra=J(na),ia={name:`rotate-ccw`,size:24,node:[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`,key:`1357e3`}],[`path`,{d:`M3 3v5h5`,key:`1xhq8a`}]]};ia.node;var aa=J(ia),oa={name:`save`,size:24,node:[[`path`,{d:`M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z`,key:`1c8476`}],[`path`,{d:`M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7`,key:`1ydtos`}],[`path`,{d:`M7 3v4a1 1 0 0 0 1 1h7`,key:`t51u73`}]]};oa.node;var sa=J(oa),ca={name:`search`,size:24,node:[[`path`,{d:`m21 21-4.34-4.34`,key:`14j7rj`}],[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}]]};ca.node;var la=J(ca),ua={name:`shield-check`,size:24,node:[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}],[`path`,{d:`m9 12 2 2 4-4`,key:`dzmm74`}]]};ua.node;var da=J(ua),fa={name:`shield-exclamation-point`,size:24,node:[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}],[`path`,{d:`M12 8v4`,key:`1got3b`}],[`path`,{d:`M12 16h.01`,key:`1drbdi`}]],aliases:[`shield-alert`]};fa.node;var pa=J(fa),ma={name:`shopping-bag`,size:24,node:[[`path`,{d:`M16 10a4 4 0 0 1-8 0`,key:`1ltviw`}],[`path`,{d:`M3.103 6.034h17.794`,key:`awc11p`}],[`path`,{d:`M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z`,key:`o988cm`}]]};ma.node;var ha=J(ma),ga={name:`shopping-cart`,size:24,node:[[`path`,{d:`m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18`,key:`uebgi3`}],[`path`,{d:`M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25`,key:`1j7c9p`}],[`circle`,{cx:`18`,cy:`20`,r:`2`,key:`t9985n`}],[`circle`,{cx:`8`,cy:`20`,r:`2`,key:`ckkr5m`}]]};ga.node;var _a=J(ga),va={name:`sliders-horizontal`,size:24,node:[[`path`,{d:`M10 5H3`,key:`1qgfaw`}],[`path`,{d:`M12 19H3`,key:`yhmn1j`}],[`path`,{d:`M14 3v4`,key:`1sua03`}],[`path`,{d:`M16 17v4`,key:`1q0r14`}],[`path`,{d:`M21 12h-9`,key:`1o4lsq`}],[`path`,{d:`M21 19h-5`,key:`1rlt1p`}],[`path`,{d:`M21 5h-7`,key:`1oszz2`}],[`path`,{d:`M8 10v4`,key:`tgpxqk`}],[`path`,{d:`M8 12H3`,key:`a7s4jb`}]]};va.node;var ya=J(va),ba={name:`sparkles`,size:24,node:[[`path`,{d:`M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z`,key:`1s2grr`}],[`path`,{d:`M20 2v4`,key:`1rf3ol`}],[`path`,{d:`M22 4h-4`,key:`gwowj6`}],[`circle`,{cx:`4`,cy:`20`,r:`2`,key:`6kqj1y`}]],aliases:[`stars`]};ba.node;var xa=J(ba),Sa={name:`star`,size:24,node:[[`path`,{d:`M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z`,key:`r04s7s`}]]};Sa.node;var Ca=J(Sa),wa={name:`trash`,size:24,node:[[`path`,{d:`M10 11v6`,key:`nco0om`}],[`path`,{d:`M14 11v6`,key:`outv1u`}],[`path`,{d:`M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6`,key:`miytrc`}],[`path`,{d:`M3 6h18`,key:`d0wm0j`}],[`path`,{d:`M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2`,key:`e791ji`}]],aliases:[`trash-2`]};wa.node;var Ta=J(wa),Ea={name:`trending-up`,size:24,node:[[`path`,{d:`M16 7h6v6`,key:`box55l`}],[`path`,{d:`m22 7-8.5 8.5-5-5L2 17`,key:`1t1m79`}]]};Ea.node;var Da=J(Ea),Oa={name:`triangle-exclamation-point`,size:24,node:[[`path`,{d:`m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3`,key:`wmoenq`}],[`path`,{d:`M12 9v4`,key:`juzpu7`}],[`path`,{d:`M12 17h.01`,key:`p32p05`}]],aliases:[`alert-triangle`,`triangle-alert`]};Oa.node;var ka=J(Oa),Aa={name:`truck`,size:24,node:[[`path`,{d:`M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2`,key:`wrbu53`}],[`path`,{d:`M15 18H9`,key:`1lyqi6`}],[`path`,{d:`M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14`,key:`lysw3i`}],[`circle`,{cx:`17`,cy:`18`,r:`2`,key:`332jqn`}],[`circle`,{cx:`7`,cy:`18`,r:`2`,key:`19iecd`}]]};Aa.node;var ja=J(Aa),Ma={name:`upload`,size:24,node:[[`path`,{d:`M12 3v12`,key:`1x0j5s`}],[`path`,{d:`m17 8-5-5-5 5`,key:`7q97r8`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`,key:`ih7n3h`}]]};Ma.node;var Na=J(Ma),Pa={name:`user-check`,size:24,node:[[`path`,{d:`m16 11 2 2 4-4`,key:`9rsbq5`}],[`path`,{d:`M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2`,key:`1yyitq`}],[`circle`,{cx:`9`,cy:`7`,r:`4`,key:`nufk8`}]]};Pa.node;var Fa=J(Pa),Ia={name:`user-plus`,size:24,node:[[`path`,{d:`M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2`,key:`1yyitq`}],[`circle`,{cx:`9`,cy:`7`,r:`4`,key:`nufk8`}],[`line`,{x1:`19`,x2:`19`,y1:`8`,y2:`14`,key:`1bvyxn`}],[`line`,{x1:`22`,x2:`16`,y1:`11`,y2:`11`,key:`1shjgl`}]]};Ia.node;var La=J(Ia),Ra={name:`user-round`,size:24,node:[[`circle`,{cx:`12`,cy:`8`,r:`5`,key:`1hypcn`}],[`path`,{d:`M20 21a8 8 0 0 0-16 0`,key:`rfgkzh`}]],aliases:[`user-2`]};Ra.node;var za=J(Ra),Ba={name:`user-x`,size:24,node:[[`path`,{d:`M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2`,key:`1yyitq`}],[`circle`,{cx:`9`,cy:`7`,r:`4`,key:`nufk8`}],[`line`,{x1:`17`,x2:`22`,y1:`8`,y2:`13`,key:`3nzzx3`}],[`line`,{x1:`22`,x2:`17`,y1:`8`,y2:`13`,key:`1swrse`}]]};Ba.node;var Va=J(Ba),Ha={name:`user`,size:24,node:[[`path`,{d:`M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2`,key:`975kel`}],[`circle`,{cx:`12`,cy:`7`,r:`4`,key:`17ys0d`}]]};Ha.node;var Ua=J(Ha),Wa={name:`users`,size:24,node:[[`path`,{d:`M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2`,key:`1yyitq`}],[`path`,{d:`M16 3.128a4 4 0 0 1 0 7.744`,key:`16gr8j`}],[`path`,{d:`M22 21v-2a4 4 0 0 0-3-3.87`,key:`kshegd`}],[`circle`,{cx:`9`,cy:`7`,r:`4`,key:`nufk8`}]]};Wa.node;var Ga=J(Wa),Ka={name:`wallet`,size:24,node:[[`path`,{d:`M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1`,key:`18etb6`}],[`path`,{d:`M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4`,key:`xoc0q4`}]]};Ka.node;var qa=J(Ka),Ja={name:`wand-sparkles`,size:24,node:[[`path`,{d:`m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72`,key:`ul74o6`}],[`path`,{d:`m14 7 3 3`,key:`1r5n42`}],[`path`,{d:`M5 6v4`,key:`ilb8ba`}],[`path`,{d:`M19 14v4`,key:`blhpug`}],[`path`,{d:`M10 2v2`,key:`7u0qdc`}],[`path`,{d:`M7 8H3`,key:`zfb6yr`}],[`path`,{d:`M21 16h-4`,key:`1cnmox`}],[`path`,{d:`M11 3H9`,key:`1obp7u`}]],aliases:[`wand-2`]};Ja.node;var Ya=J(Ja),Xa={name:`x`,size:24,node:[[`path`,{d:`M18 6 6 18`,key:`1bl5f8`}],[`path`,{d:`m6 6 12 12`,key:`d8bk6v`}]]};Xa.node;var Za=J(Xa),Qa=`customer_token`,$a=`customer_data`;function eo(){return localStorage.getItem(Qa)}function to(e,t){if(!e)throw Error(`Customer authentication token is missing`);localStorage.setItem(Qa,e),localStorage.setItem($a,JSON.stringify(t))}async function no(){try{await fetch(`${An}/customer/logout`,{method:`POST`,credentials:`include`,headers:{Authorization:`Bearer ${eo()||``}`}})}finally{localStorage.removeItem(Qa),localStorage.removeItem($a)}}async function ro(e,t={}){let n={...t.headers||{}},r=eo();r&&(n.Authorization=`Bearer ${r}`),t.body&&typeof t.body==`string`&&!n[`Content-Type`]&&(n[`Content-Type`]=`application/json`);let i=await fetch(`${An}${e}`,{...t,credentials:`include`,headers:n}),a=await i.json().catch(()=>({}));if(!i.ok)throw Error(a.message||`Request failed (${i.status})`);return a}var io=`
/* .navbar.navbar (2 classes) beats the old .navbar { height: 72px; padding: 0 7% }
   rule in index.css, which was squashing this header and making the second
   row overflow on top of the page content. */
.navbar.navbar {
  height: auto;
  min-height: 0;
  padding: 0;
  --red-1: #e11d2e;
  --red-2: #b3121f;
  --red-3: #7a0b14;
  --red-soft: #ffffff;
  --red-line: #f3d3d6;
  --ink: #3b1f23;
  --muted: #7c5b5f;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  width: 100%;
  box-sizing: border-box;
  /* force a vertical stack: top row, then nav row, then mobile menu */
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: flex-start;
  margin: 0;
  position: sticky;
  top: 0;
  z-index: 50;
  background: rgba(255, 255, 255, 0.94);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--red-line);
  box-shadow: 0 6px 24px -14px rgba(179, 18, 31, 0.35);
  animation: nav-drop 0.7s var(--ease) both;
}

/* thin red accent line on very top */
.navbar::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--red-3), var(--red-1), #ff6b76, var(--red-1), var(--red-3));
  background-size: 200% 100%;
  animation: nav-line 6s linear infinite;
}

.navbar > .navbar-main,
.navbar > .navbar-navigation,
.navbar > .mobile-menu {
  width: 100%;
  box-sizing: border-box;
}

.navbar-main {
  max-width: 1440px;
  min-height: 76px;
  margin: 0 auto;
  padding: 0 5%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 32px;
}

/* ---------- BRAND ---------- */
.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  flex-shrink: 0;
}

.brand-logo {
  width: 45px;
  height: 45px;
  object-fit: contain;
}

.brand-name {
  font-size: 21px;
  font-weight: 800;
  color: #222;
  white-space: nowrap;
}

.brand-name span {
  color: #eb2525;
}

/* ---------- SEARCH ---------- */
.navbar-search {
  height: 46px;
  max-width: 490px;
  flex: 1;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 0 5px 0 15px;
  background: #fff6f6;
  border: 1.5px solid var(--red-line);
  border-radius: 12px;
  color: var(--red-1);
  transition: border-color 0.3s ease, background 0.3s ease, box-shadow 0.4s var(--ease);
}

.navbar-search:hover {
  border-color: #eba5ab;
}

.navbar-search:focus-within {
  border-color: var(--red-1);
  background: #ffffff;
  box-shadow: 0 0 0 4px rgba(225, 29, 46, 0.13), 0 14px 26px -16px rgba(225, 29, 46, 0.6);
}

.navbar-search svg {
  flex: none;
  transition: transform 0.4s var(--ease);
}

.navbar-search:focus-within svg {
  transform: scale(1.15) rotate(-8deg);
}

.navbar-search input,
.mobile-search input {
  min-width: 0;
  flex: 1;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--red-3);
  font-family: inherit;
  font-size: 13.5px;
}

.navbar-search input::placeholder,
.mobile-search input::placeholder {
  color: #b48a8f;
}

.navbar-search input[type="search"]::-webkit-search-cancel-button {
  -webkit-appearance: none;
  appearance: none;
}

.navbar-search button,
.mobile-search button {
  height: 36px;
  padding: 0 18px;
  border: 0;
  border-radius: 9px;
  background: linear-gradient(135deg, var(--red-1), var(--red-2));
  color: #ffffff;
  font-family: inherit;
  font-size: 12.5px;
  font-weight: 700;
  cursor: pointer;
  transition: transform 0.3s var(--ease), box-shadow 0.3s ease;
}

.navbar-search button:hover,
.mobile-search button:hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 18px -8px rgba(179, 18, 31, 0.9);
}

.navbar-search button:active,
.mobile-search button:active {
  transform: scale(0.96);
}

/* ---------- ACCOUNT ACTIONS ---------- */
.navbar-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 20px;
  flex-shrink: 0;
}

.nav-link {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  color: var(--ink);
  font-size: 13px;
  font-weight: 650;
  text-decoration: none;
  white-space: nowrap;
  transition: color 0.25s ease;
}

.nav-link:hover,
.nav-link.active {
  color: var(--red-1);
}

.nav-link svg {
  transition: transform 0.4s var(--ease);
}

.nav-link:hover svg {
  transform: translateY(-2px) scale(1.1);
}

.nav-button {
  padding: 0;
  border: 0;
  background: transparent;
  font-family: inherit;
  cursor: pointer;
}

.navbar-register {
  position: relative;
  overflow: hidden;
  padding: 11px 17px;
  border-radius: 10px;
  background: linear-gradient(135deg, var(--red-1), var(--red-2));
  color: #ffffff;
  text-decoration: none;
  font-size: 12.5px;
  font-weight: 700;
  white-space: nowrap;
  box-shadow: 0 12px 22px -12px rgba(179, 18, 31, 0.9);
  transition: transform 0.3s var(--ease), box-shadow 0.3s ease;
}

.navbar-register::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(110deg, transparent 30%, rgba(255, 255, 255, 0.45) 50%, transparent 70%);
  transform: translateX(-120%);
  animation: nav-sheen 5s ease-in-out infinite 2s;
}

.navbar-register:hover {
  transform: translateY(-2px);
  box-shadow: 0 16px 26px -12px rgba(179, 18, 31, 1);
}

.nav-admin-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 7px 12px;
  color: var(--red-2);
  background: var(--red-soft);
  border: 1px solid #f7c9ce;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
  transition: background 0.3s ease, color 0.3s ease, border-color 0.3s ease;
}

.nav-admin-link:hover {
  color: #ffffff;
  background: var(--red-1);
  border-color: var(--red-1);
}

/* ---------- CART ---------- */
.cart-nav-link {
  gap: 8px;
}

.cart-icon-wrap {
  position: relative;
  display: inline-flex;
}

.cart-count {
  position: absolute;
  top: -9px;
  right: -11px;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #ffffff;
  border-radius: 20px;
  background: var(--red-1);
  color: #ffffff;
  font-size: 10px;
  font-weight: 800;
  animation: cart-pop 0.5s var(--ease);
}

/* ---------- SECOND NAV ROW ---------- */
.navbar-navigation {
  background: #fff6f6;
  border-top: 1px solid #f7e1e3;
}

.navbar-nav-links {
  max-width: 1440px;
  min-height: 46px;
  margin: 0 auto;
  padding: 0 5%;
  display: flex;
  align-items: center;
  gap: 34px;
}

.navbar-nav-links > a,
.nav-dropdown-trigger {
  position: relative;
  height: 46px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--muted);
  font-size: 12.5px;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
  transition: color 0.25s ease;
}

/* animated underline */
.navbar-nav-links > a::after,
.nav-dropdown-trigger::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 3px;
  border-radius: 3px 3px 0 0;
  background: var(--red-1);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.4s var(--ease);
}

.navbar-nav-links > a:hover,
.navbar-nav-links > a.active,
.nav-dropdown-trigger:hover,
.nav-dropdown:hover .nav-dropdown-trigger {
  color: var(--red-1);
}

.navbar-nav-links > a:hover::after,
.navbar-nav-links > a.active::after,
.nav-dropdown:hover .nav-dropdown-trigger::after {
  transform: scaleX(1);
}

/* ---------- DROPDOWN ---------- */
.nav-dropdown {
  position: relative;
  height: 46px;
  display: flex;
  align-items: center;
}

.nav-dropdown-trigger svg {
  transition: transform 0.4s var(--ease);
}

.nav-dropdown:hover .nav-dropdown-trigger svg,
.nav-dropdown:focus-within .nav-dropdown-trigger svg {
  transform: rotate(180deg);
}

.nav-dropdown-menu {
  position: absolute;
  top: 100%;
  left: -12px;
  min-width: 232px;
  max-height: min(70vh, 560px);
  overflow-y: auto;
  padding: 9px;
  display: flex;
  flex-direction: column;
  background: #ffffff;
  border: 1px solid var(--red-line);
  border-top: 3px solid var(--red-1);
  border-radius: 4px 4px 14px 14px;
  box-shadow: 0 24px 40px -18px rgba(122, 11, 20, 0.45);
  opacity: 0;
  visibility: hidden;
  transform: translateY(10px);
  transition: opacity 0.3s ease, transform 0.4s var(--ease), visibility 0s linear 0.3s;
}

.nav-dropdown:hover .nav-dropdown-menu,
.nav-dropdown:focus-within .nav-dropdown-menu {
  opacity: 1;
  visibility: visible;
  transform: none;
  transition-delay: 0s;
}

.nav-dropdown-menu a {
  position: relative;
  padding: 11px 14px;
  border-radius: 9px;
  color: var(--ink);
  font-size: 12.5px;
  font-weight: 600;
  text-decoration: none;
  transition: color 0.25s ease, background 0.25s ease, padding-left 0.35s var(--ease);
}

.nav-dropdown-menu a:hover {
  color: var(--red-1);
  background: var(--red-soft);
  padding-left: 20px;
}

/* ---------- MOBILE ---------- */
.mobile-menu-toggle {
  display: none;
  width: 42px;
  height: 42px;
  align-items: center;
  justify-content: center;
  border: 1px solid #f7c9ce;
  border-radius: 12px;
  background: var(--red-soft);
  color: var(--red-2);
  cursor: pointer;
  transition: background 0.3s ease, color 0.3s ease, transform 0.3s var(--ease);
}

.mobile-menu-toggle:hover {
  background: var(--red-1);
  color: #ffffff;
}

.mobile-menu-toggle:active {
  transform: scale(0.92);
}

.mobile-menu-toggle svg {
  animation: icon-swap 0.35s var(--ease);
}

.mobile-menu {
  display: none;
}

.mobile-search {
  height: 46px;
  margin-bottom: 10px;
  padding: 0 6px 0 14px;
  display: flex;
  align-items: center;
  gap: 9px;
  background: #fff6f6;
  border: 1.5px solid var(--red-line);
  border-radius: 12px;
  color: var(--red-1);
}

.mobile-search:focus-within {
  border-color: var(--red-1);
  background: #ffffff;
}

.mobile-menu > a {
  min-height: 44px;
  padding: 11px 6px;
  display: flex;
  align-items: center;
  gap: 8px;
  border-bottom: 1px solid #f7e1e3;
  color: var(--ink);
  font-size: 13.5px;
  font-weight: 650;
  text-decoration: none;
  transition: color 0.25s ease, padding-left 0.35s var(--ease);
}

.mobile-menu > a:hover {
  color: var(--red-1);
  padding-left: 12px;
}

.mobile-menu > button {
  width: 100%;
  min-height: 44px;
  padding: 11px 6px;
  display: flex;
  align-items: center;
  gap: 8px;
  border: 0;
  border-bottom: 1px solid #f7e1e3;
  background: transparent;
  color: var(--red-2);
  font-family: inherit;
  font-size: 13.5px;
  font-weight: 700;
  text-align: left;
  cursor: pointer;
}


/* ADMIN NOTIFICATIONS */
.nav-admin-notifications { position: relative; display: inline-flex; align-items: center; }
.nav-admin-notification-button { display:inline-flex; align-items:center; gap:7px; padding:8px 11px; border:1px solid #f3d3d6; border-radius:10px; background:#fff6f6; color:#b3121f; font:inherit; font-size:12px; font-weight:750; cursor:pointer; }
.nav-admin-notification-count { display:inline-flex; align-items:center; justify-content:center; min-width:19px; height:19px; padding:0 5px; border-radius:999px; background:#e11d2e; color:#fff; font-size:10px; font-weight:900; }
.nav-admin-notification-panel { position:absolute; top:calc(100% + 13px); right:0; z-index:1001; width:min(390px,calc(100vw - 24px)); max-height:440px; overflow:auto; padding:12px; border:1px solid #f3d3d6; border-radius:16px; background:#fff; color:#3b1f23; box-shadow:0 24px 60px -24px rgba(60,10,18,.4); }
.nav-admin-notification-head { display:flex; align-items:center; justify-content:space-between; gap:12px; padding:4px 4px 10px; border-bottom:1px solid #f3d3d6; }
.nav-admin-notification-head strong { color:#7a0b14; font-size:14px; }
.nav-admin-notification-head button { border:0; background:transparent; color:#b3121f; font:inherit; font-size:11px; font-weight:800; cursor:pointer; }
.nav-admin-notification-head button:disabled { opacity:.45; cursor:default; }
.nav-admin-notification-empty { padding:24px 10px; color:#7c5b5f; text-align:center; font-size:12px; }
.nav-admin-notification-item { display:flex; width:100%; gap:10px; padding:11px 8px; border:0; border-bottom:1px solid #f6e7e9; border-radius:9px; background:#fff; color:#3b1f23; text-align:left; cursor:pointer; }
.nav-admin-notification-item:last-child { border-bottom:0; }
.nav-admin-notification-item:hover,.nav-admin-notification-item.unread { background:#fff5f6; }
.nav-admin-notification-dot { width:8px; height:8px; flex:none; margin-top:5px; border-radius:50%; background:#e11d2e; }
.nav-admin-notification-item.read .nav-admin-notification-dot { background:#d7c5c8; }
.nav-admin-notification-copy { display:grid; gap:3px; min-width:0; }
.nav-admin-notification-copy strong { color:#7a0b14; font-size:12px; }
.nav-admin-notification-copy span { color:#7c5b5f; font-size:11px; line-height:1.4; }
.nav-admin-notification-copy small { color:#9a7d81; font-size:10px; }
/* admin header */
.navbar-admin .navbar-main {
  min-height: 70px;
}

/* ---------- KEYFRAMES ---------- */
@keyframes nav-drop {
  from { transform: translateY(-100%); opacity: 0; }
  to   { transform: none; opacity: 1; }
}

@keyframes nav-line {
  to { background-position: -200% 0; }
}

@keyframes nav-sheen {
  0%, 60% { transform: translateX(-120%); }
  100%    { transform: translateX(120%); }
}

@keyframes cart-pop {
  0%   { transform: scale(0.4); }
  60%  { transform: scale(1.35); }
  100% { transform: scale(1); }
}

@keyframes icon-swap {
  from { transform: rotate(-90deg) scale(0.6); opacity: 0; }
  to   { transform: none; opacity: 1; }
}

@keyframes menu-down {
  from { opacity: 0; transform: translateY(-12px); }
  to   { opacity: 1; transform: none; }
}

@keyframes menu-item-in {
  from { opacity: 0; transform: translateX(-12px); }
  to   { opacity: 1; transform: none; }
}

/* ---------- ADMIN LAYOUT ---------- */
.navbar-main > .nav-admin-notifications { margin-left: auto; }
.navbar-admin .navbar-main { gap: 16px; }
.navbar-admin .navbar-nav-links { justify-content: space-between; gap: 16px; }
.navbar-admin .navbar-nav-links > a { flex-direction: row; gap: 7px; }
.mobile-menu > a.active { color: var(--red-1); }

/* Keep the expanded desktop navigation usable on medium-width laptops. */
@media (min-width: 1151px) and (max-width: 1320px) {
  .navbar-main { gap: 14px; padding-left: 2.5%; padding-right: 2.5%; }
  .navbar-search { max-width: 340px; }
  .navbar-actions { gap: 12px; }
  .navbar-nav-links { gap: 18px; overflow-x: auto; scrollbar-width: none; }
  .navbar-nav-links::-webkit-scrollbar { display: none; }
}

/* ---------- TABLET: actions move into the menu ---------- */
@media (max-width: 1150px) {
  .navbar-main { gap: 16px; padding: 0 3%; }
  .navbar-nav-links { gap: 22px; padding: 0 3%; overflow-x: visible; }
  .navbar-actions,
  .navbar-admin .navbar-navigation { display: none; }
  .navbar-search { max-width: none; }
  .mobile-menu-toggle { display: inline-flex; flex-shrink: 0; }
  .navbar:not(.navbar-admin) .mobile-menu-toggle { margin-left: auto; }
  .mobile-menu {
    display: flex;
    flex-direction: column;
    padding: 13px 3% 18px;
    background: #ffffff;
    border-top: 1px solid var(--red-line);
    max-height: calc(100vh - 80px);
    max-height: calc(100dvh - 80px);
    overflow-y: auto;
    overscroll-behavior: contain;
    animation: menu-down 0.3s var(--ease) both;
  }
  .mobile-menu > a, .mobile-menu > button { flex-shrink: 0; }
}

@media (min-width: 761px) {
  .mobile-search { display: none; }
}

@media (min-width: 761px) and (max-width: 1150px) {
  .navbar-admin .mobile-menu {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    column-gap: 24px;
  }
}

/* ---------- PHONE ---------- */
@media (max-width: 760px) {
  .navbar-main,
  .navbar-admin .navbar-main { min-height: 65px; padding: 0 14px; gap: 10px; }
  .navbar-search,
  .navbar-navigation { display: none; }
  .brand-logo { width: 38px; height: 38px; }
  .brand-name { font-size: 18px; }
  .mobile-menu { padding: 13px 18px 18px; }
  .mobile-search { flex-shrink: 0; }
  .mobile-search input { font-size: 16px; }

  /* bell only; the panel spans the screen under the header */
  .nav-admin-notifications { position: static; }
  .nav-admin-notification-button { position: relative; width: 42px; height: 42px; justify-content: center; padding: 0; }
  .nav-admin-notification-label { display: none; }
  .nav-admin-notification-count { position: absolute; top: -6px; right: -6px; }
  .nav-admin-notification-panel { top: calc(100% + 8px); left: 12px; right: 12px; width: auto; max-height: 70vh; }
}

@media (max-width: 380px) {
  .navbar-main,
  .navbar-admin .navbar-main { padding: 0 10px; gap: 8px; }
  .brand { gap: 6px; }
  .brand-logo { width: 32px; height: 32px; }
  .brand-name { font-size: 16px; }
}

/* ---------- ACCESSIBILITY ---------- */
.navbar a:focus-visible,
.navbar button:focus-visible,
.navbar input:focus-visible {
  outline: 2px solid var(--red-1);
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  .navbar,
  .navbar *,
  .navbar::before,
  .navbar *::after {
    animation: none !important;
    transition: none !important;
  }
}
`,ao=[{to:`/admin/dashboard`,label:`Overview`,icon:wr,exact:!0,module:`dashboard`},{to:`/admin/products/add`,label:`Add Product`,icon:Hr,exact:!0,module:`products`,action:`create`},{to:`/admin/products`,label:`View All Products`,icon:Hi,exact:!0,module:`products`},{to:`/admin/orders`,label:`Orders`,icon:ha,module:`orders`},{to:`/admin/cod-collections`,label:`COD Collections`,icon:Hi,module:`payments_cod`},{to:`/admin/returns`,label:`Returns`,icon:Hi,module:`returns_replacements`},{to:`/admin/reports`,label:`Reports`,icon:wr,module:`reports`},{to:`/admin/delivery-staff`,label:`Delivery Staff`,icon:za,exact:!0,module:`delivery_staff`},{to:`/admin/delivery-staff-report`,label:`Delivery Staff Report`,icon:wr,exact:!0,module:`reports`},{to:`/admin/audit-logs`,label:`Audit Logs`,icon:ra,exact:!0,module:`audit_logs`},{to:`/admin/admins`,label:`Admin Management`,icon:da,exact:!0,module:`admin_management`,masterOnly:!0}];function oo({admin:e=!1}){let t=tt(),n=it(),{cartCount:r,clearCart:i}=Ln(),[a,o]=(0,_.useState)(!!eo()),[s,c]=(0,_.useState)(!1),[l,u]=(0,_.useState)(``),[d,f]=(0,_.useState)([]),[p,m]=(0,_.useState)(0),[h,g]=(0,_.useState)(null),[v,y]=(0,_.useState)(!1),b=(0,_.useCallback)((e,t=`view`)=>h?.role===`master`||h?.permissions?.[e]?.[t]===!0,[h]);(0,_.useEffect)(()=>{let e=!0;return c(!1),eo()?(ro(`/customer/me`).then(t=>{e&&(localStorage.setItem(`customer_data`,JSON.stringify(t.customer)),o(!0))}).catch(()=>{e&&(localStorage.removeItem(`customer_data`),o(!1))}),()=>{e=!1}):(o(!1),()=>{e=!1})},[t.pathname]);let x=(0,_.useRef)(null);(0,_.useEffect)(()=>{y(!1)},[t.pathname]),(0,_.useEffect)(()=>{if(!e)return;let t=!0;return K(`/admin/me`).then(e=>{t&&(g(e.admin||null),localStorage.setItem(`admin_access`,JSON.stringify(e.admin||{})))}).catch(()=>{t&&g(null)}),()=>{t=!1}},[e,t.pathname]),(0,_.useEffect)(()=>{if(!v)return;let e=e=>{(e.type===`keydown`?e.key===`Escape`:!x.current?.contains(e.target))&&y(!1)};return document.addEventListener(`pointerdown`,e),document.addEventListener(`keydown`,e),()=>{document.removeEventListener(`pointerdown`,e),document.removeEventListener(`keydown`,e)}},[v]),(0,_.useEffect)(()=>{if(!e||!b(`notifications`))return;let t=!0,n=async()=>{try{let e=await K(`/admin/notifications`);if(!t)return;f(e.notifications||[]),m(Number(e.unread_count||0))}catch(e){e.status!==401&&console.error(`Admin notifications could not be loaded:`,e.message)}};n();let r=window.setInterval(n,1e4);return()=>{t=!1,window.clearInterval(r)}},[e,h,b]);async function S(e){try{Number(e.is_read)||(await K(`/admin/notifications/${e.id}/read`,{method:`PATCH`}),f(t=>t.map(t=>t.id===e.id?{...t,is_read:1}:t)),m(e=>Math.max(0,e-1)))}catch(e){console.error(`Unable to mark notification as read:`,e.message)}y(!1),e.reference_type===`return`?n(`/admin/returns`):e.reference_type===`order`&&n(`/admin/orders/${e.reference_id}`)}async function C(){try{await K(`/admin/notifications/read-all`,{method:`PATCH`}),f(e=>e.map(e=>({...e,is_read:1}))),m(0)}catch(e){console.error(`Unable to mark notifications as read:`,e.message)}}function w(e){if(!e)return``;let t=new Date(e);return Number.isNaN(t.getTime())?``:t.toLocaleString(`en-IN`,{day:`2-digit`,month:`short`,hour:`2-digit`,minute:`2-digit`})}function T(){no(),i(),o(!1),c(!1),n(`/`)}function E(e){e.preventDefault();let t=l.trim();t?(n(`/products?search=${encodeURIComponent(t)}`),c(!1)):n(`/products`)}function D(){c(!1)}let O=e=>t.pathname===e;async function k(){try{await K(`/admin/logout`,{method:`POST`})}catch(e){console.error(`Admin logout error:`,e.message)}localStorage.removeItem(`admin_session_active`),localStorage.removeItem(`admin_access`),localStorage.removeItem(`admin_token`),g(null),n(`/admin/login`,{replace:!0})}let A=ao.filter(({module:e,action:t=`view`,masterOnly:n})=>b(e,t)&&(!n||h?.role===`master`)).map(({to:e,label:n,icon:r,exact:i})=>{let a=i?O(e):t.pathname.startsWith(e);return(0,q.jsxs)(G,{to:e,className:a?`active`:``,onClick:D,children:[(0,q.jsx)(r,{size:16}),` `,n]},e)});return(0,q.jsxs)(`header`,{className:`navbar ${e?`navbar-admin`:``}`,children:[(0,q.jsx)(`style`,{children:io}),(0,q.jsxs)(`div`,{className:`navbar-main`,children:[(0,q.jsxs)(G,{to:`/`,className:`brand`,onClick:D,children:[(0,q.jsx)(`img`,{src:`/Vlogo.png`,alt:`Vibrant Infotech`,className:`brand-logo`}),(0,q.jsxs)(`span`,{className:`brand-name`,children:[`Vibrant`,(0,q.jsx)(`span`,{children:`Infotech`})]})]}),!e&&(0,q.jsxs)(`form`,{className:`navbar-search`,onSubmit:E,children:[(0,q.jsx)(la,{size:19}),(0,q.jsx)(`input`,{type:`search`,placeholder:`Search printers, brands, models...`,value:l,onChange:e=>u(e.target.value)}),(0,q.jsx)(`button`,{type:`submit`,children:`Search`})]}),e&&b(`notifications`)&&(0,q.jsxs)(`div`,{className:`nav-admin-notifications`,ref:x,children:[(0,q.jsxs)(`button`,{type:`button`,className:`nav-admin-notification-button`,onClick:()=>{y(e=>!e),D()},"aria-label":`Notifications, ${p} unread`,"aria-expanded":v,children:[(0,q.jsx)(mr,{size:17}),` `,(0,q.jsx)(`span`,{className:`nav-admin-notification-label`,children:`Notifications`}),p>0&&(0,q.jsx)(`span`,{className:`nav-admin-notification-count`,children:p>99?`99+`:p})]}),v&&(0,q.jsxs)(`div`,{className:`nav-admin-notification-panel`,children:[(0,q.jsxs)(`div`,{className:`nav-admin-notification-head`,children:[(0,q.jsx)(`strong`,{children:`Notifications`}),(0,q.jsxs)(`button`,{type:`button`,onClick:C,disabled:p===0,children:[(0,q.jsx)(Er,{size:13}),` Mark all read`]})]}),d.length===0?(0,q.jsx)(`div`,{className:`nav-admin-notification-empty`,children:`No notifications yet.`}):d.map(e=>(0,q.jsxs)(`button`,{type:`button`,className:`nav-admin-notification-item ${Number(e.is_read)?`read`:`unread`}`,onClick:()=>S(e),children:[(0,q.jsx)(`span`,{className:`nav-admin-notification-dot`}),(0,q.jsxs)(`span`,{className:`nav-admin-notification-copy`,children:[(0,q.jsx)(`strong`,{children:e.title}),(0,q.jsx)(`span`,{children:e.message}),(0,q.jsx)(`small`,{children:w(e.created_at)})]})]},e.id))]})]}),(0,q.jsx)(`div`,{className:`navbar-actions`,children:e?(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(`span`,{className:`nav-link`,title:`Signed-in administrator`,children:[h?.username||`Admin`,` · `,h?.role===`master`?`Master Admin`:`Normal Admin`]}),(0,q.jsxs)(G,{to:`/`,className:`nav-link`,children:[(0,q.jsx)(ha,{size:17}),` View Website`]}),(0,q.jsxs)(`button`,{type:`button`,className:`nav-link nav-button`,onClick:k,children:[(0,q.jsx)(Oi,{size:17}),` Logout`]})]}):(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(G,{to:`/cart`,className:`nav-link cart-nav-link ${O(`/cart`)?`active`:``}`,children:[(0,q.jsxs)(`span`,{className:`cart-icon-wrap`,children:[(0,q.jsx)(_a,{size:21}),(0,q.jsx)(`span`,{className:`cart-count`,children:r},r)]}),(0,q.jsx)(`span`,{children:`Cart`})]}),a?(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(G,{to:`/account`,className:`nav-link ${O(`/account`)?`active`:``}`,children:[(0,q.jsx)(za,{size:18}),`My Account`]}),(0,q.jsxs)(`button`,{type:`button`,className:`nav-link nav-button`,onClick:T,children:[(0,q.jsx)(Oi,{size:17}),`Logout`]})]}):(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(G,{to:`/login`,className:`nav-link`,children:`Login`}),(0,q.jsx)(G,{to:`/register`,className:`navbar-register`,children:`Create Account`})]})]})}),(0,q.jsx)(`button`,{type:`button`,className:`mobile-menu-toggle`,onClick:()=>{c(e=>!e),y(!1)},"aria-label":s?`Close menu`:`Open menu`,"aria-expanded":s,children:s?(0,q.jsx)(Za,{size:25},`x`):(0,q.jsx)(Pi,{size:25},`menu`)})]}),!e&&(0,q.jsx)(`div`,{className:`navbar-navigation`,children:(0,q.jsxs)(`nav`,{className:`navbar-nav-links`,children:[(0,q.jsx)(G,{to:`/`,className:O(`/`)?`active`:``,onClick:D,children:`Home`}),(0,q.jsx)(G,{to:`/products`,className:O(`/products`)?`active`:``,onClick:D,children:`All Products`}),(0,q.jsxs)(`div`,{className:`nav-dropdown`,children:[(0,q.jsxs)(G,{to:`/products`,className:`nav-dropdown-trigger`,children:[`Printers `,(0,q.jsx)(Ar,{size:15})]}),(0,q.jsxs)(`div`,{className:`nav-dropdown-menu`,children:[(0,q.jsx)(G,{to:`/products?category=Printers`,onClick:D,children:`All Printers`}),(0,q.jsx)(G,{to:`/products?category=Printers&technology=laser`,onClick:D,children:`Laser Printers`}),(0,q.jsx)(G,{to:`/products?category=Printers&technology=barcode`,onClick:D,children:`Barcode Printers`}),(0,q.jsx)(G,{to:`/products?category=Printers&functionType=multi`,onClick:D,children:`Multifunction Printers`}),(0,q.jsx)(G,{to:`/products?category=Printers&printerType=mono`,onClick:D,children:`Monochrome Printers`}),(0,q.jsx)(G,{to:`/products?category=Printers&printerType=colour`,onClick:D,children:`Colour Printers`}),(0,q.jsx)(G,{to:`/products?category=Printers&format=a3`,onClick:D,children:`A3 Printers`}),(0,q.jsx)(G,{to:`/products?category=Printers&format=a4`,onClick:D,children:`A4 Printers`})]})]}),(0,q.jsx)(G,{to:`/products?category=Toner%20Cartridges`,onClick:D,children:`Toner Cartridges`}),(0,q.jsx)(G,{to:`/products?category=Printer%20Accessories`,onClick:D,children:`Accessories`}),(0,q.jsxs)(`div`,{className:`nav-dropdown`,children:[(0,q.jsxs)(G,{to:`/products`,className:`nav-dropdown-trigger`,children:[`More Supplies `,(0,q.jsx)(Ar,{size:15})]}),(0,q.jsxs)(`div`,{className:`nav-dropdown-menu`,children:[(0,q.jsx)(G,{to:`/products?category=Drum%20Units`,onClick:D,children:`Drum Units`}),(0,q.jsx)(G,{to:`/products?category=Printer%20Parts`,onClick:D,children:`Printer Parts`})]})]}),(0,q.jsx)(G,{to:`/products?view=brands`,onClick:D,children:`Brands`}),(0,q.jsx)(G,{to:`/contact`,onClick:D,children:`Support`})]})}),e&&(0,q.jsx)(`div`,{className:`navbar-navigation`,children:(0,q.jsx)(`nav`,{className:`navbar-nav-links`,"aria-label":`Admin`,children:A})}),e&&s&&(0,q.jsxs)(`div`,{className:`mobile-menu`,children:[A,(0,q.jsxs)(G,{to:`/`,onClick:D,children:[(0,q.jsx)(ha,{size:16}),` View Website`]}),(0,q.jsxs)(`button`,{type:`button`,onClick:k,children:[(0,q.jsx)(Oi,{size:16}),` Logout`]})]}),!e&&s&&(0,q.jsxs)(`div`,{className:`mobile-menu`,children:[(0,q.jsxs)(`form`,{className:`mobile-search`,onSubmit:E,children:[(0,q.jsx)(la,{size:18}),(0,q.jsx)(`input`,{type:`search`,placeholder:`Search products...`,value:l,onChange:e=>u(e.target.value)}),(0,q.jsx)(`button`,{type:`submit`,children:`Search`})]}),(0,q.jsx)(G,{to:`/`,onClick:D,children:`Home`}),(0,q.jsx)(G,{to:`/products`,onClick:D,children:`All Products`}),(0,q.jsx)(G,{to:`/products?category=Printers`,onClick:D,children:`All Printers`}),(0,q.jsx)(G,{to:`/products?category=Printers&technology=laser`,onClick:D,children:`Laser Printers`}),(0,q.jsx)(G,{to:`/products?category=Printers&technology=barcode`,onClick:D,children:`Barcode Printers`}),(0,q.jsx)(G,{to:`/products?category=Printers&functionType=multi`,onClick:D,children:`Multifunction Printers`}),(0,q.jsx)(G,{to:`/products?category=Toner%20Cartridges`,onClick:D,children:`Toner Cartridges`}),(0,q.jsx)(G,{to:`/products?category=Drum%20Units`,onClick:D,children:`Drum Units`}),(0,q.jsx)(G,{to:`/products?category=Printer%20Parts`,onClick:D,children:`Printer Parts`}),(0,q.jsx)(G,{to:`/products?category=Printer%20Accessories`,onClick:D,children:`Printer Accessories`}),(0,q.jsx)(G,{to:`/products?view=brands`,onClick:D,children:`Brands`}),(0,q.jsx)(G,{to:`/contact`,onClick:D,children:`Support`}),(0,q.jsxs)(G,{to:`/cart`,onClick:D,children:[`Shopping Cart (`,r,`)`]}),a?(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(G,{to:`/account`,onClick:D,children:`My Account`}),(0,q.jsxs)(`button`,{type:`button`,onClick:T,children:[(0,q.jsx)(Oi,{size:17}),` Logout`]})]}):(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(G,{to:`/login`,onClick:D,children:`Login`}),(0,q.jsx)(G,{to:`/register`,onClick:D,children:`Create Account`})]})]})]})}function so({onChooseCategory:e}){let t=(0,_.useRef)(null);return(0,q.jsx)(`section`,{className:`store-hero-wrap`,children:(0,q.jsxs)(`div`,{className:`store-hero`,children:[(0,q.jsx)(`div`,{className:`hero-bg-grid`,"aria-hidden":`true`}),(0,q.jsx)(`div`,{className:`hero-bg-orb hero-bg-orb-a`,"aria-hidden":`true`}),(0,q.jsx)(`div`,{className:`hero-bg-orb hero-bg-orb-b`,"aria-hidden":`true`}),(0,q.jsxs)(`div`,{className:`store-hero-copy`,children:[(0,q.jsxs)(`span`,{className:`store-eyebrow hero-reveal`,style:{"--d":`0ms`},children:[(0,q.jsx)(xa,{size:13}),` YOUR COMPLETE PRINTING DESTINATION`]}),(0,q.jsxs)(`h1`,{className:`hero-reveal`,style:{"--d":`120ms`},children:[`Everything for`,(0,q.jsx)(`br`,{}),(0,q.jsx)(`span`,{children:`better printing.`})]}),(0,q.jsx)(`p`,{className:`hero-reveal`,style:{"--d":`240ms`},children:`Discover reliable printers, genuine consumables and essential accessories for home, office and business.`}),(0,q.jsxs)(`div`,{className:`store-hero-actions hero-reveal`,style:{"--d":`360ms`},children:[(0,q.jsxs)(`button`,{className:`store-primary-btn`,onClick:()=>e(`Printers`),children:[(0,q.jsx)(`span`,{children:`Explore printers`}),(0,q.jsx)(Pr,{size:17})]}),(0,q.jsx)(`button`,{className:`store-secondary-btn`,onClick:()=>e(`Ink & Toner`),children:`Shop supplies`})]}),(0,q.jsxs)(`div`,{className:`store-hero-points hero-reveal`,style:{"--d":`480ms`},children:[(0,q.jsxs)(`span`,{children:[(0,q.jsx)(da,{size:16}),` Quality products`]}),(0,q.jsxs)(`span`,{children:[(0,q.jsx)(Bi,{size:16}),` Wide selection`]})]})]}),(0,q.jsxs)(`div`,{className:`store-hero-art`,ref:t,onMouseMove:e=>{let n=t.current;if(!n)return;let r=n.getBoundingClientRect(),i=(e.clientX-r.left)/r.width-.5,a=(e.clientY-r.top)/r.height-.5;n.style.setProperty(`--mx`,i.toFixed(3)),n.style.setProperty(`--my`,a.toFixed(3))},onMouseLeave:()=>{let e=t.current;e&&(e.style.setProperty(`--mx`,0),e.style.setProperty(`--my`,0))},"aria-hidden":`true`,children:[(0,q.jsx)(`div`,{className:`hero-art-glow`}),(0,q.jsx)(`div`,{className:`hero-art-ring hero-art-ring-1`}),(0,q.jsx)(`div`,{className:`hero-art-ring hero-art-ring-2`}),(0,q.jsx)(`div`,{className:`hero-printer-stage`,children:(0,q.jsxs)(`div`,{className:`hero-printer`,children:[(0,q.jsx)(`div`,{className:`hero-printer-top`}),(0,q.jsxs)(`div`,{className:`hero-printer-panel`,children:[(0,q.jsx)(`span`,{}),(0,q.jsx)(`span`,{}),(0,q.jsx)(`span`,{})]}),(0,q.jsx)(`div`,{className:`hero-printer-slot`}),(0,q.jsxs)(`div`,{className:`hero-printer-paper`,children:[(0,q.jsx)(`i`,{}),(0,q.jsx)(`i`,{}),(0,q.jsx)(`i`,{}),(0,q.jsx)(`i`,{}),(0,q.jsx)(`i`,{})]}),(0,q.jsx)(`div`,{className:`hero-printer-base`})]})}),(0,q.jsxs)(`div`,{className:`hero-ink`,children:[(0,q.jsx)(`span`,{className:`ink-c`}),(0,q.jsx)(`span`,{className:`ink-m`}),(0,q.jsx)(`span`,{className:`ink-y`}),(0,q.jsx)(`span`,{className:`ink-k`})]}),(0,q.jsx)(`div`,{className:`hero-art-tag hero-tag-top`,children:`PRINT SMART`}),(0,q.jsx)(`div`,{className:`hero-art-tag hero-tag-bottom`,children:`HOME · OFFICE · BUSINESS`})]})]})})}var co=[{icon:ja,title:`Delivery support`,text:`Convenient ordering`},{icon:da,title:`Trusted products`,text:`Quality-focused selection`},{icon:fi,title:`Customer assistance`,text:`Help when you need it`}],lo=`
.store-benefits {
  --red-1: #e11d2e;
  --red-2: #b3121f;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  position: relative;
  overflow: hidden;
  max-width: 1240px;
  margin: 16px auto 8px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  background: #ffffff;
  border-radius: 22px;
  border: 1px solid #f3d3d6;
  box-shadow: 0 24px 50px -28px rgba(179, 18, 31, 0.45);
  animation: benefits-in 0.8s var(--ease) both;
}

/* Animated red accent line along the top */
.store-benefits::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--red-2), var(--red-1), #ff6b76, var(--red-1), var(--red-2));
  background-size: 200% 100%;
  animation: benefits-line 5s linear infinite;
}

.store-benefits > div {
  position: relative;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 26px 30px;
  cursor: default;
  opacity: 0;
  transform: translateY(16px);
  animation: benefit-item-in 0.7s var(--ease) forwards;
  transition: background 0.35s ease;
}
.store-benefits > div:nth-child(1) { animation-delay: 0.15s; }
.store-benefits > div:nth-child(2) { animation-delay: 0.3s; }
.store-benefits > div:nth-child(3) { animation-delay: 0.45s; }

/* Divider between items */
.store-benefits > div + div::after {
  content: "";
  position: absolute;
  left: 0;
  top: 22%;
  bottom: 22%;
  width: 1px;
  background: linear-gradient(transparent, #f0c4c8, transparent);
}

/* Icon badge */
.store-benefits > div > svg {
  flex: none;
  box-sizing: content-box;
  padding: 13px;
  border-radius: 16px;
  color: var(--red-1);
  background: #fdecee;
  border: 1px solid #f7c9ce;
  transition: transform 0.45s var(--ease), background 0.35s ease,
    color 0.35s ease, box-shadow 0.35s ease;
}

.store-benefits strong {
  display: block;
  font-size: 15.5px;
  font-weight: 700;
  color: var(--red-2);
  letter-spacing: -0.01em;
}
.store-benefits small {
  display: block;
  margin-top: 3px;
  font-size: 13px;
  color: #7c5b5f;
}

/* Hover: red wash + icon turns solid red */
.store-benefits > div:hover {
  background: linear-gradient(180deg, #fff6f6, #ffffff);
}
.store-benefits > div:hover > svg {
  color: #ffffff;
  background: linear-gradient(135deg, var(--red-1), var(--red-2));
  border-color: transparent;
  transform: translateY(-4px) rotate(-6deg);
  box-shadow: 0 14px 24px -10px rgba(225, 29, 46, 0.8);
}

@keyframes benefits-in {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: none; }
}
@keyframes benefit-item-in {
  to { opacity: 1; transform: none; }
}
@keyframes benefits-line {
  to { background-position: -200% 0; }
}

@media (max-width: 820px) {
  .store-benefits { grid-template-columns: 1fr; }
  .store-benefits > div { padding: 18px 22px; }
  .store-benefits > div + div::after {
    left: 8%;
    right: 8%;
    top: 0;
    bottom: auto;
    width: auto;
    height: 1px;
    background: linear-gradient(90deg, transparent, #f0c4c8, transparent);
  }
}

@media (prefers-reduced-motion: reduce) {
  .store-benefits,
  .store-benefits::before,
  .store-benefits > div {
    animation: none !important;
    opacity: 1;
    transform: none;
  }
}
`;function uo(){return(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(`style`,{children:lo}),(0,q.jsx)(`section`,{className:`store-benefits`,"aria-label":`Store benefits`,children:co.map(({icon:e,title:t,text:n})=>(0,q.jsxs)(`div`,{children:[(0,q.jsx)(e,{size:21}),(0,q.jsxs)(`span`,{children:[(0,q.jsx)(`strong`,{children:t}),(0,q.jsx)(`small`,{children:n})]})]},t))})]})}var fo=[{name:`Printers`,description:`Laser, inkjet & multifunction`,icon:Zi,keywords:[`printer`,`laser`,`inkjet`,`multifunction`,`mfp`]},{name:`Cartridges & Drums`,description:`Cartridges, drums & imaging units`,icon:ei,keywords:[`cartridge`,`drum`,`imaging`]},{name:`New Arrivals`,description:`Latest products in store`,icon:xa,keywords:[]},{name:`Best Offers`,description:`Top deals and savings`,icon:ur,keywords:[]}],po=e=>`₹${Number(e||0).toLocaleString(`en-IN`,{maximumFractionDigits:2})}`;function mo(){document.getElementById(`product-catalog`)?.scrollIntoView({behavior:`smooth`,block:`start`})}var ho=`
.store-category-section {
  --red-1: #e11d2e;
  --red-2: #b3121f;
  --red-3: #7a0b14;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  max-width: 1240px;
  margin: 0 auto;
  padding: 56px 16px 24px;
}

/* ---------- Heading ---------- */
.store-category-section .store-section-heading {
  margin-bottom: 30px;
}
.store-category-section .store-eyebrow {
  display: inline-block;
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--red-2);
  background: #fdecee;
  border: 1px solid #f7c9ce;
}
.store-category-section h2 {
  position: relative;
  display: inline-block;
  margin: 14px 0 10px;
  font-size: clamp(1.8rem, 3.4vw, 2.6rem);
  line-height: 1.1;
  letter-spacing: -0.03em;
  font-weight: 800;
  color: var(--red-2);
}
.store-category-section h2::after {
  content: "";
  display: block;
  height: 4px;
  width: 0;
  margin-top: 10px;
  border-radius: 4px;
  background: linear-gradient(90deg, var(--red-1), #ff6b76);
  transition: width 0.9s var(--ease) 0.3s;
}
.store-category-section.is-visible h2::after {
  width: 64px;
}
.store-category-section .store-section-heading p {
  margin: 0;
  max-width: 480px;
  font-size: 1rem;
  line-height: 1.6;
  color: #7c5b5f;
}
.store-category-section .store-section-heading > div {
  opacity: 0;
  transform: translateY(18px);
  transition: opacity 0.8s var(--ease), transform 0.8s var(--ease);
}
.store-category-section.is-visible .store-section-heading > div {
  opacity: 1;
  transform: none;
}

/* ---------- Grid ---------- */
.store-category-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 16px;
}

/* ---------- Card ---------- */
.store-category-card {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  display: flex;
  align-items: center;
  gap: 16px;
  width: 100%;
  padding: 20px 20px;
  text-align: left;
  font-family: inherit;
  cursor: pointer;
  background: #ffffff;
  border: 1px solid #f3d3d6;
  border-radius: 20px;
  box-shadow: 0 14px 30px -24px rgba(179, 18, 31, 0.5);
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.7s var(--ease), transform 0.5s var(--ease),
    box-shadow 0.4s var(--ease), border-color 0.3s ease;
  transition-delay: calc(var(--i, 0) * 70ms), 0s, 0s, 0s;
}
.store-category-section.is-visible .store-category-card {
  opacity: 1;
  transform: none;
}

/* Red fill that sweeps in on hover */
.store-category-card::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(135deg, var(--red-1), var(--red-2) 60%, var(--red-3));
  transform: translateY(101%);
  transition: transform 0.5s var(--ease);
}
.store-category-card:hover,
.store-category-card:focus-visible {
  border-color: transparent;
  box-shadow: 0 24px 40px -22px rgba(179, 18, 31, 0.8);
}
.store-category-section.is-visible .store-category-card:hover,
.store-category-section.is-visible .store-category-card:focus-visible {
  transform: translateY(-6px);
  transition-delay: 0s;
}
.store-category-card:hover::before,
.store-category-card:focus-visible::before,
.store-category-card.is-active::before {
  transform: translateY(0);
}
.store-category-card:focus-visible {
  outline: 2px solid var(--red-1);
  outline-offset: 3px;
}
.store-category-card:active {
  transform: translateY(-2px) scale(0.99) !important;
}

/* Icon badge */
.store-category-icon {
  flex: none;
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border-radius: 16px;
  color: var(--red-1);
  background: #fdecee;
  border: 1px solid #f7c9ce;
  transition: transform 0.5s var(--ease), background 0.3s ease, color 0.3s ease,
    border-color 0.3s ease;
}
.store-category-card:hover .store-category-icon,
.store-category-card:focus-visible .store-category-icon {
  transform: rotate(-8deg) scale(1.08);
}

/* Text */
.store-category-text {
  flex: 1;
  min-width: 0;
}
.store-category-text strong {
  display: block;
  font-size: 16px;
  font-weight: 700;
  color: var(--red-2);
  transition: color 0.3s ease;
}
.store-category-text small {
  display: block;
  margin-top: 4px;
  font-size: 13px;
  line-height: 1.45;
  color: #7c5b5f;
  transition: color 0.3s ease;
}

/* Arrow */
.store-category-arrow {
  flex: none;
  color: var(--red-1);
  opacity: 0.55;
  transform: translateX(-4px);
  transition: transform 0.4s var(--ease), opacity 0.3s ease, color 0.3s ease;
}

/* Hover + active text/icon colours (white on red) */
.store-category-card:hover .store-category-text strong,
.store-category-card:focus-visible .store-category-text strong,
.store-category-card.is-active .store-category-text strong {
  color: #ffffff;
}
.store-category-card:hover .store-category-text small,
.store-category-card:focus-visible .store-category-text small,
.store-category-card.is-active .store-category-text small {
  color: rgba(255, 255, 255, 0.82);
}
.store-category-card:hover .store-category-icon,
.store-category-card:focus-visible .store-category-icon,
.store-category-card.is-active .store-category-icon {
  color: var(--red-2);
  background: #ffffff;
  border-color: #ffffff;
}
.store-category-card:hover .store-category-arrow,
.store-category-card:focus-visible .store-category-arrow,
.store-category-card.is-active .store-category-arrow {
  color: #ffffff;
  opacity: 1;
  transform: translateX(2px);
}

/* Active (selected) card */
.store-category-card.is-active {
  border-color: transparent;
  box-shadow: 0 24px 40px -22px rgba(179, 18, 31, 0.8);
}

@media (max-width: 520px) {
  .store-category-section { padding-top: 40px; }
  .store-category-grid { grid-template-columns: 1fr; }
}

@media (prefers-reduced-motion: reduce) {
  .store-category-section *,
  .store-category-section *::before {
    transition: none !important;
  }
  .store-category-card,
  .store-category-section .store-section-heading > div {
    opacity: 1;
    transform: none;
  }
}
`;function go({activeCategory:e,onChooseCategory:t}){let n=(0,_.useRef)(null),[r,i]=(0,_.useState)(!1);return(0,_.useEffect)(()=>{let e=n.current;if(!e)return;if(typeof IntersectionObserver>`u`){i(!0);return}let t=new IntersectionObserver(([e])=>{e.isIntersecting&&(i(!0),t.disconnect())},{threshold:.15});return t.observe(e),()=>t.disconnect()},[]),(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(`style`,{children:ho}),(0,q.jsxs)(`section`,{ref:n,className:`store-section store-category-section ${r?`is-visible`:``}`,children:[(0,q.jsx)(`div`,{className:`store-section-heading`,children:(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`span`,{className:`store-eyebrow`,children:`BROWSE THE STORE`}),(0,q.jsx)(`h2`,{children:`Shop by category`}),(0,q.jsx)(`p`,{children:`Find the right equipment and supplies for your printing needs.`})]})}),(0,q.jsx)(`div`,{className:`store-category-grid`,children:fo.map((n,r)=>{let i=n.icon;return(0,q.jsxs)(`button`,{type:`button`,className:`store-category-card ${e===n.name?`is-active`:``}`,style:{"--i":r},onClick:()=>t(n.name),children:[(0,q.jsx)(`span`,{className:`store-category-icon`,children:(0,q.jsx)(i,{size:25})}),(0,q.jsxs)(`span`,{className:`store-category-text`,children:[(0,q.jsx)(`strong`,{children:n.name}),(0,q.jsx)(`small`,{children:n.description})]}),(0,q.jsx)(Pr,{className:`store-category-arrow`,size:18})]},n.name)})})]})]})}var _o=``,vo=`
.store-product-item {
  --red-1: #e11d2e;
  --red-2: #b3121f;
  --ink: #2a1215;
  --muted: #7c5b5f;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  height: 100%;
  background: #ffffff;
  border: 1px solid #f3d3d6;
  border-radius: 20px;
  box-shadow: 0 14px 30px -24px rgba(179, 18, 31, 0.5);
  /* "translate" (not "transform") so the hover lift works alongside
     the entrance animation used by the catalog grid */
  translate: 0 0;
  transition: translate 0.45s var(--ease), box-shadow 0.45s var(--ease),
    border-color 0.3s ease;
}
.store-product-item::before {
  content: "";
  position: absolute;
  top: 0; left: 0; right: 0;
  z-index: 3;
  height: 3px;
  background: linear-gradient(90deg, var(--red-2), var(--red-1), #ff6b76);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.55s var(--ease);
}
.store-product-item:hover,
.store-product-item:focus-within {
  translate: 0 -6px;
  border-color: #f0b8bd;
  box-shadow: 0 28px 44px -24px rgba(179, 18, 31, 0.65);
}
.store-product-item:hover::before,
.store-product-item:focus-within::before {
  transform: scaleX(1);
}

.store-product-link {
  display: flex;
  flex-direction: column;
  flex: 1;
  color: inherit;
  text-decoration: none;
  outline: none;
}
.store-product-link:focus-visible {
  outline: 2px solid var(--red-1);
  outline-offset: -3px;
  border-radius: 20px;
}

/* ---------- Image ---------- */
.store-product-media {
  position: relative;
  aspect-ratio: 4 / 3;
  display: grid;
  place-items: center;
  overflow: hidden;
  background: radial-gradient(circle at 50% 40%, #ffffff 0%, #fff1f2 100%);
}
.store-product-media img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  padding: 18px;
  box-sizing: border-box;
  transition: transform 0.7s var(--ease);
}
.store-product-item:hover .store-product-media img {
  transform: scale(1.06);
}
.store-product-placeholder {
  font-size: 44px;
  font-weight: 800;
  color: #f0b8bd;
}

.store-badges {
  position: absolute;
  top: 12px; left: 12px; right: 12px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
  z-index: 2;
}
.store-badge {
  padding: 5px 10px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.04em;
  line-height: 1;
}
.store-badge-cat {
  color: var(--red-2);
  background: rgba(255, 255, 255, 0.92);
  border: 1px solid #f7c9ce;
  backdrop-filter: blur(4px);
}
.store-badge-off {
  color: #fff;
  background: linear-gradient(135deg, var(--red-1), var(--red-2));
  box-shadow: 0 6px 14px -6px rgba(179, 18, 31, 0.8);
}

/* ---------- Body ---------- */
.store-product-body {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
  padding: 16px 18px 14px;
}
.store-product-brand {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--red-1);
}
.store-product-name {
  margin: 0;
  font-size: 1.02rem;
  line-height: 1.35;
  font-weight: 700;
  color: var(--ink);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 2.7em;
}
.store-product-desc {
  margin: 0;
  font-size: 13px;
  line-height: 1.55;
  color: var(--muted);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.store-product-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 2px;
}
.store-chip {
  padding: 4px 9px;
  font-size: 11.5px;
  font-weight: 600;
  color: var(--red-2);
  background: #fff6f6;
  border: 1px solid #f7d9dc;
  border-radius: 8px;
}
.store-product-rating {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12.5px;
  color: var(--muted);
}
.store-stars { color: #f5a524; letter-spacing: 1px; }

/* ---------- Footer ---------- */
.store-product-foot {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 18px 16px;
  margin-top: auto;
  background: #fff6f6;
  border-top: 1px dashed #f0c4c8;
}
.store-price-now {
  display: block;
  font-size: 1.3rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--red-2);
  line-height: 1.1;
}
.store-price-old {
  font-size: 12.5px;
  color: #b49a9d;
  text-decoration: line-through;
  margin-right: 6px;
}
.store-price-save {
  font-size: 12px;
  font-weight: 700;
  color: #15803d;
}
.store-stock {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: 6px;
  font-size: 12px;
  font-weight: 600;
  color: #15803d;
}
.store-stock::before {
  content: "";
  width: 7px; height: 7px;
  border-radius: 50%;
  background: currentColor;
}
.store-stock.is-out { color: #b3121f; }

.store-product-cta {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 9px 14px;
  font-size: 13px;
  font-weight: 700;
  color: #fff;
  background: linear-gradient(135deg, var(--red-1), var(--red-2));
  border-radius: 999px;
  transition: transform 0.3s var(--ease), box-shadow 0.3s ease;
}
.store-product-cta span { transition: transform 0.3s var(--ease); }
.store-product-item:hover .store-product-cta {
  box-shadow: 0 12px 20px -10px rgba(179, 18, 31, 0.85);
}
.store-product-item:hover .store-product-cta span {
  transform: translateX(3px);
}

@media (prefers-reduced-motion: reduce) {
  .store-product-item,
  .store-product-item *,
  .store-product-item::before {
    transition: none !important;
  }
  .store-product-item:hover { translate: 0 0; }
}
`;function yo(e,t){for(let n of t){let t=e?.[n];if(t!=null&&t!==``)return t}}function bo(e){if(e){if(typeof e==`string`)return e;if(Array.isArray(e))return bo(e[0]);if(typeof e==`object`)return bo(e.url||e.src||e.secure_url||e.path||e.image||e.imageUrl)}}var xo=/\.(png|jpe?g|webp|gif|svg|avif)(\?.*)?$/i,So=/(image|img|photo|pic|thumb|cover|media|gallery|file)/i;function Co(e,t=0){if(!(!e||t>3)){if(typeof e==`string`)return xo.test(e)?e:void 0;if(Array.isArray(e))for(let n of e){let e=Co(n,t+1);if(e)return e}else if(typeof e==`object`){let n=Object.entries(e).sort(([e],[t])=>Number(So.test(t))-Number(So.test(e)));for(let[e,r]of n){if(So.test(e)){let e=bo(r);if(e)return e}let n=Co(r,t+1);if(n)return n}}}}function wo(e){let t=bo(yo(e,[`image`,`imageUrl`,`image_url`,`img`,`photo`,`picture`,`thumbnail`,`images`,`gallery`,`photos`]))||Co(e);return t?/^(https?:|data:|blob:|\/\/)/i.test(t)?t:`${_o}${t.startsWith(`/`)?t:`/${t}`}`:void 0}function To({src:e,name:t}){let[n,r]=(0,_.useState)(!1);return!e||n?(0,q.jsx)(`div`,{className:`store-product-placeholder`,children:String(t).charAt(0).toUpperCase()}):(0,q.jsx)(`img`,{src:e,alt:t,loading:`lazy`,onError:()=>r(!0)})}function Eo({product:e}){let t=yo(e,[`name`,`title`])||`Untitled product`,n=e.image_type?`${An}/products/${e.id}/image`:wo(e),r=yo(e,[`category`]),i=yo(e,[`brand`,`manufacturer`]),a=yo(e,[`shortDescription`,`description`]),o=Number(e.price),s=Number(yo(e,[`mrp`,`originalPrice`,`oldPrice`])),c=s>o&&o>0,l=c?Math.round((s-o)/s*100):0,u=Number(e.rating),d=yo(e,[`reviews`,`reviewCount`]),f=yo(e,[`stock_quantity`,`stock`,`quantity`]),p=e.inStock===void 0?f===void 0||Number(f)>0:!!e.inStock,m=(Array.isArray(e.specs)?e.specs:Array.isArray(e.tags)?e.tags:[]).slice(0,3);return(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(`div`,{className:`store-product-media`,children:[(0,q.jsx)(To,{src:n,name:t}),(0,q.jsxs)(`div`,{className:`store-badges`,children:[r?(0,q.jsx)(`span`,{className:`store-badge store-badge-cat`,children:r}):(0,q.jsx)(`span`,{}),c&&(0,q.jsxs)(`span`,{className:`store-badge store-badge-off`,children:[l,`% OFF`]})]})]}),(0,q.jsxs)(`div`,{className:`store-product-body`,children:[i&&(0,q.jsx)(`span`,{className:`store-product-brand`,children:i}),(0,q.jsx)(`h3`,{className:`store-product-name`,children:t}),a&&(0,q.jsx)(`p`,{className:`store-product-desc`,children:a}),m.length>0&&(0,q.jsx)(`div`,{className:`store-product-chips`,children:m.map(e=>(0,q.jsx)(`span`,{className:`store-chip`,children:e},e))}),u>0&&(0,q.jsxs)(`div`,{className:`store-product-rating`,children:[(0,q.jsxs)(`span`,{className:`store-stars`,"aria-hidden":`true`,children:[`★`.repeat(Math.round(u)),`☆`.repeat(5-Math.round(u))]}),(0,q.jsxs)(`span`,{children:[u.toFixed(1),d?` (${d})`:``]})]})]}),(0,q.jsxs)(`div`,{className:`store-product-foot`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`strong`,{className:`store-price-now`,children:po(o)}),c&&(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`span`,{className:`store-price-old`,children:po(s)}),(0,q.jsxs)(`span`,{className:`store-price-save`,children:[`Save `,po(s-o)]})]}),(0,q.jsx)(`span`,{className:`store-stock${p?``:` is-out`}`,children:p?`In stock`:`Out of stock`})]}),(0,q.jsxs)(`span`,{className:`store-product-cta`,children:[`View `,(0,q.jsx)(`span`,{"aria-hidden":`true`,children:`→`})]})]})]})}function Do({product:e,linked:t=!1}){let n=(0,q.jsx)(Eo,{product:e});return(0,q.jsxs)(`div`,{className:`store-product-item`,children:[(0,q.jsx)(`style`,{children:vo}),t?(0,q.jsx)(G,{to:`/products/${e.id}`,className:`store-product-link`,children:n}):(0,q.jsx)(`div`,{className:`store-product-link`,children:n})]})}var Oo=`
.store-catalog-tools {
  --red-1: #e11d2e;
  --red-2: #b3121f;
  --red-3: #7a0b14;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 18px;
  background: #ffffff;
  border: 1px solid #f3d3d6;
  border-radius: 22px;
  box-shadow: 0 20px 40px -30px rgba(179, 18, 31, 0.55);
  animation: tools-in 0.7s var(--ease) 0.1s both;
}

/* ---------- Search ---------- */
.store-search {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 14px 0 18px;
  height: 54px;
  background: #fff6f6;
  border: 1.5px solid #f3d3d6;
  border-radius: 16px;
  cursor: text;
  transition: border-color 0.3s ease, background 0.3s ease,
    box-shadow 0.4s var(--ease);
}
.store-search svg {
  flex: none;
  color: var(--red-1);
  transition: transform 0.4s var(--ease);
}
.store-search:hover {
  border-color: #eba5ab;
}
.store-search:focus-within {
  background: #ffffff;
  border-color: var(--red-1);
  box-shadow: 0 0 0 4px rgba(225, 29, 46, 0.14),
    0 14px 26px -16px rgba(225, 29, 46, 0.6);
}
.store-search:focus-within svg {
  transform: scale(1.15) rotate(-8deg);
}
.store-search input {
  flex: 1;
  min-width: 0;
  height: 100%;
  font-family: inherit;
  font-size: 15px;
  color: var(--red-3);
  background: transparent;
  border: 0;
  outline: none;
}
.store-search input::placeholder {
  color: #b48a8f;
}
/* hide the browser's native clear "x" — we have our own button */
.store-search input[type="search"]::-webkit-search-cancel-button,
.store-search input[type="search"]::-webkit-search-decoration {
  -webkit-appearance: none;
  appearance: none;
}

.store-search button {
  flex: none;
  padding: 7px 14px;
  font-family: inherit;
  font-size: 12.5px;
  font-weight: 700;
  color: var(--red-2);
  background: #ffffff;
  border: 1px solid #f0b8bd;
  border-radius: 999px;
  cursor: pointer;
  animation: clear-in 0.3s var(--ease) both;
  transition: background 0.25s ease, color 0.25s ease, transform 0.25s var(--ease);
}
.store-search button:hover {
  color: #ffffff;
  background: var(--red-1);
  border-color: var(--red-1);
}
.store-search button:active {
  transform: scale(0.95);
}
.store-search button:focus-visible {
  outline: 2px solid var(--red-1);
  outline-offset: 2px;
}

/* ---------- Filter pills ---------- */
.store-filter-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.store-filter-pills button {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  padding: 10px 20px;
  font-family: inherit;
  font-size: 13.5px;
  font-weight: 700;
  color: var(--red-2);
  background: #ffffff;
  border: 1.5px solid #f0b8bd;
  border-radius: 999px;
  cursor: pointer;
  opacity: 0;
  transform: translateY(10px);
  animation: pill-in 0.5s var(--ease) forwards;
  transition: color 0.3s ease, border-color 0.3s ease, box-shadow 0.35s var(--ease),
    translate 0.3s var(--ease);
}
.store-filter-pills button:nth-child(1) { animation-delay: 0.20s; }
.store-filter-pills button:nth-child(2) { animation-delay: 0.26s; }
.store-filter-pills button:nth-child(3) { animation-delay: 0.32s; }
.store-filter-pills button:nth-child(4) { animation-delay: 0.38s; }
.store-filter-pills button:nth-child(5) { animation-delay: 0.44s; }
.store-filter-pills button:nth-child(6) { animation-delay: 0.50s; }
.store-filter-pills button:nth-child(n+7) { animation-delay: 0.56s; }

/* Red fill that sweeps in from the left */
.store-filter-pills button::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(135deg, var(--red-1), var(--red-2));
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.45s var(--ease);
}
.store-filter-pills button:hover {
  translate: 0 -2px;
  border-color: var(--red-1);
  color: #ffffff;
}
.store-filter-pills button:hover::before {
  transform: scaleX(1);
}
.store-filter-pills button:active {
  translate: 0 0;
}
.store-filter-pills button:focus-visible {
  outline: 2px solid var(--red-1);
  outline-offset: 3px;
}

/* Selected pill */
.store-filter-pills button.is-active {
  color: #ffffff;
  border-color: transparent;
  box-shadow: 0 14px 24px -12px rgba(179, 18, 31, 0.85);
}
.store-filter-pills button.is-active::before {
  transform: scaleX(1);
}

@keyframes tools-in {
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: none; }
}
@keyframes pill-in {
  to { opacity: 1; transform: none; }
}
@keyframes clear-in {
  from { opacity: 0; transform: scale(0.85); }
  to   { opacity: 1; transform: none; }
}

@media (max-width: 640px) {
  .store-catalog-tools { padding: 14px; border-radius: 18px; }
  .store-search { height: 50px; }
  /* pills become one horizontal swipeable row */
  .store-filter-pills {
    flex-wrap: nowrap;
    overflow-x: auto;
    margin: 0 -14px;
    padding: 4px 14px 8px;
    scrollbar-width: none;
  }
  .store-filter-pills::-webkit-scrollbar { display: none; }
  .store-filter-pills button { flex: none; }
}

@media (prefers-reduced-motion: reduce) {
  .store-catalog-tools,
  .store-catalog-tools *,
  .store-catalog-tools *::before {
    animation: none !important;
    transition: none !important;
  }
  .store-filter-pills button { opacity: 1; transform: none; }
}
`;function ko({search:e,onSearchChange:t,activeCategory:n,onCategoryChange:r}){return(0,q.jsxs)(`div`,{className:`store-catalog-tools`,children:[(0,q.jsx)(`style`,{children:Oo}),(0,q.jsxs)(`label`,{className:`store-search`,children:[(0,q.jsx)(la,{size:19}),(0,q.jsx)(`input`,{type:`search`,value:e,onChange:e=>t(e.target.value),placeholder:`Search printers, toner, cartridges...`,"aria-label":`Search printer products`}),e&&(0,q.jsx)(`button`,{type:`button`,onClick:()=>t(``),"aria-label":`Clear search`,children:`Clear`})]}),(0,q.jsx)(`div`,{className:`store-filter-pills`,children:[`All`,...fo.map(e=>e.name)].map(e=>(0,q.jsx)(`button`,{type:`button`,className:n===e?`is-active`:``,onClick:()=>r(e),children:e},e))})]})}function Ao(){return(0,q.jsxs)(`div`,{className:`store-state`,children:[(0,q.jsx)(`span`,{className:`store-loader`}),(0,q.jsx)(`p`,{children:`Loading products...`})]})}function jo({message:e,onRetry:t}){return(0,q.jsxs)(`div`,{className:`store-state store-state-error`,children:[(0,q.jsx)(`h3`,{children:`We couldn't load the products`}),(0,q.jsx)(`p`,{children:e}),(0,q.jsxs)(`button`,{className:`store-primary-btn`,onClick:t,children:[`Try again `,(0,q.jsx)(ta,{size:16})]})]})}function Mo({hasProducts:e,hasFilters:t,onClearFilters:n}){return(0,q.jsxs)(`div`,{className:`store-state`,children:[(0,q.jsx)(Zi,{size:34}),(0,q.jsx)(`h3`,{children:`No matching products found`}),(0,q.jsx)(`p`,{children:e?`Try another search term or choose a different category.`:`Products added through the admin dashboard will appear here.`}),t&&(0,q.jsx)(`button`,{className:`store-secondary-btn`,onClick:n,children:`Clear filters`})]})}var No=`
.store-catalog-section {
  --red-1: #e11d2e;
  --red-2: #b3121f;
  --red-3: #7a0b14;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  max-width: 1240px;
  margin: 0 auto;
  padding: 48px 16px 40px;
  animation: catalog-in 0.8s var(--ease) both;
}

/* ---------- Heading row ---------- */
.store-catalog-section .store-heading-row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 26px;
}
.store-catalog-section .store-eyebrow {
  display: inline-block;
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.14em;
  color: var(--red-2);
  background: #fdecee;
  border: 1px solid #f7c9ce;
}
.store-catalog-section h2 {
  position: relative;
  display: inline-block;
  margin: 14px 0 10px;
  font-size: clamp(1.8rem, 3.4vw, 2.6rem);
  line-height: 1.1;
  letter-spacing: -0.03em;
  font-weight: 800;
  color: var(--red-2);
}
.store-catalog-section h2::after {
  content: "";
  display: block;
  height: 4px;
  width: 64px;
  margin-top: 10px;
  border-radius: 4px;
  background: linear-gradient(90deg, var(--red-1), #ff6b76);
  transform-origin: left;
  animation: underline-grow 0.9s var(--ease) 0.3s both;
}
.store-catalog-section .store-section-heading p {
  margin: 0;
  max-width: 480px;
  font-size: 1rem;
  line-height: 1.6;
  color: #7c5b5f;
}

/* ---------- Refresh button ---------- */
.store-refresh-btn {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 11px 20px;
  font-family: inherit;
  font-size: 14px;
  font-weight: 700;
  color: var(--red-2);
  background: #ffffff;
  border: 1.5px solid #f0b8bd;
  border-radius: 999px;
  cursor: pointer;
  transition: transform 0.3s var(--ease), background 0.3s ease,
    color 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
}
.store-refresh-btn:hover:not(:disabled) {
  color: #ffffff;
  background: linear-gradient(135deg, var(--red-1), var(--red-2));
  border-color: transparent;
  transform: translateY(-2px);
  box-shadow: 0 14px 24px -12px rgba(179, 18, 31, 0.8);
}
.store-refresh-btn:hover:not(:disabled) svg {
  transform: rotate(180deg);
}
.store-refresh-btn svg {
  transition: transform 0.5s var(--ease);
}
.store-refresh-btn:active:not(:disabled) {
  transform: scale(0.97);
}
.store-refresh-btn:disabled {
  opacity: 0.7;
  cursor: progress;
}
.store-refresh-btn:focus-visible {
  outline: 2px solid var(--red-1);
  outline-offset: 3px;
}
.store-refresh-btn .store-spinning {
  animation: catalog-spin 0.8s linear infinite;
}

/* ---------- Results line ---------- */
.store-results-line {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin: 22px 0 18px;
  padding: 7px 14px;
  font-size: 13.5px;
  color: #7c5b5f;
  background: #fff6f6;
  border: 1px solid #f7d9dc;
  border-radius: 999px;
  animation: catalog-in 0.5s var(--ease) both;
}
.store-results-line strong {
  color: var(--red-1);
  font-weight: 800;
}

/* ---------- Product grid: staggered entrance ---------- */
.store-product-grid > * {
  opacity: 0;
  transform: translateY(22px) scale(0.98);
  animation: product-in 0.65s var(--ease) forwards;
}
.store-product-grid > *:nth-child(1)  { animation-delay: 0.03s; }
.store-product-grid > *:nth-child(2)  { animation-delay: 0.08s; }
.store-product-grid > *:nth-child(3)  { animation-delay: 0.13s; }
.store-product-grid > *:nth-child(4)  { animation-delay: 0.18s; }
.store-product-grid > *:nth-child(5)  { animation-delay: 0.23s; }
.store-product-grid > *:nth-child(6)  { animation-delay: 0.28s; }
.store-product-grid > *:nth-child(7)  { animation-delay: 0.33s; }
.store-product-grid > *:nth-child(8)  { animation-delay: 0.38s; }
.store-product-grid > *:nth-child(n+9) { animation-delay: 0.42s; }

@keyframes catalog-in {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: none; }
}
@keyframes underline-grow {
  from { transform: scaleX(0); }
  to   { transform: scaleX(1); }
}
@keyframes product-in {
  to { opacity: 1; transform: none; }
}
@keyframes catalog-spin {
  to { transform: rotate(360deg); }
}

@media (max-width: 640px) {
  .store-catalog-section { padding-top: 36px; }
  .store-catalog-section .store-heading-row {
    flex-direction: column;
    align-items: flex-start;
  }
}

@media (prefers-reduced-motion: reduce) {
  .store-catalog-section,
  .store-catalog-section *,
  .store-catalog-section *::after {
    animation: none !important;
    transition: none !important;
  }
  .store-product-grid > * {
    opacity: 1;
    transform: none;
  }
}
`;function X({products:e,filteredProducts:t,loading:n,refreshing:r,error:i,search:a,activeCategory:o,onSearchChange:s,onCategoryChange:c,onClearFilters:l,onRefresh:u,onRetry:d}){function f(){return n?(0,q.jsx)(Ao,{}):i?(0,q.jsx)(jo,{message:i,onRetry:d}):t.length===0?(0,q.jsx)(Mo,{hasProducts:e.length>0,hasFilters:!!a||o!==`All`,onClearFilters:l}):(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(`div`,{className:`store-results-line`,children:[`Showing `,(0,q.jsx)(`strong`,{children:t.length}),` product`,t.length===1?``:`s`]}),(0,q.jsx)(`div`,{className:`store-product-grid`,children:t.map(e=>(0,q.jsx)(Do,{product:e,linked:!0},e.id))})]})}return(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(`style`,{children:No}),(0,q.jsxs)(`section`,{className:`store-catalog-section`,id:`product-catalog`,children:[(0,q.jsxs)(`div`,{className:`store-section-heading store-heading-row`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`span`,{className:`store-eyebrow`,children:`OUR PRODUCT RANGE`}),(0,q.jsx)(`h2`,{children:o===`All`?`Explore products`:o}),(0,q.jsx)(`p`,{children:`Search our printer and printing supplies collection.`})]}),(0,q.jsxs)(`button`,{className:`store-refresh-btn`,type:`button`,onClick:u,disabled:r,children:[(0,q.jsx)(ta,{size:15,className:r?`store-spinning`:``}),r?`Refreshing`:`Refresh`]})]}),(0,q.jsx)(ko,{search:a,onSearchChange:s,activeCategory:o,onCategoryChange:c}),f()]})]})}var Po=`
.store-bottom-banner {
  max-width: 1240px;
  width: calc(100% - 32px);
  box-sizing: border-box;
  margin: 24px auto 56px;
  padding: clamp(28px, 4vw, 48px);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  border-radius: 28px;
  color: #fff;
  background: linear-gradient(120deg, #e11d2e, #b3121f 55%, #7a0b14);
}
.store-bottom-banner h2 {
  margin: 0 0 8px;
  font-size: clamp(1.4rem, 3vw, 2.1rem);
  color: #fff;
}
.store-bottom-banner p { margin: 0 0 22px; opacity: 0.85; }
.store-bottom-banner button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 13px 22px;
  font-family: inherit;
  font-size: 14px;
  font-weight: 700;
  color: #b3121f;
  background: #fff;
  border: 0;
  border-radius: 12px;
  cursor: pointer;
}
.store-bottom-banner button:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
.store-bottom-banner > svg { flex: none; width: 120px; height: 120px; opacity: 0.35; }
@media (max-width: 560px) {
  .store-bottom-banner > svg { display: none; }
}
`;function Fo(){return(0,q.jsxs)(`section`,{className:`store-bottom-banner`,children:[(0,q.jsx)(`style`,{children:Po}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`h2`,{children:`Running low on ink or toner?`}),(0,q.jsx)(`p`,{children:`Browse cartridges, toner and printing essentials in one place.`}),(0,q.jsxs)(`button`,{type:`button`,onClick:mo,children:[`Shop the catalog `,(0,q.jsx)(nr,{size:16})]})]}),(0,q.jsx)(Zi,{strokeWidth:1.1,"aria-hidden":`true`})]})}var Io=[`Laser printers`,`Multifunction printers`,`Toner cartridges`,`Drum units`,`Printer parts`],Lo=`
.store-ticker {
  max-width: 1240px;
  width: calc(100% - 32px);
  margin: 12px auto 0;
  overflow: hidden;
  padding: 14px 0;
  mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
}
.store-ticker-track {
  display: flex;
  width: max-content;
  animation: ticker 32s linear infinite;
}
.store-ticker:hover .store-ticker-track { animation-play-state: paused; }
.store-ticker ul {
  display: flex;
  margin: 0;
  padding: 0;
  list-style: none;
}
.store-ticker li {
  display: flex;
  align-items: center;
  white-space: nowrap;
  font-size: 14px;
  font-weight: 700;
  color: #7a0b14;
}
.store-ticker li::after {
  content: "";
  width: 7px;
  height: 7px;
  margin: 0 26px;
  border-radius: 50% 50% 50% 0;
  rotate: -45deg;
  background: #e11d2e;
}
@keyframes ticker { to { transform: translateX(-50%); } }

@media (prefers-reduced-motion: reduce) {
  .store-ticker-track { animation: none; }
}
`;function Ro(){return(0,q.jsxs)(`div`,{className:`store-ticker`,children:[(0,q.jsx)(`style`,{children:Lo}),(0,q.jsx)(`div`,{className:`store-ticker-track`,children:[0,1].map(e=>(0,q.jsx)(`ul`,{"aria-hidden":e===1,children:Io.map(e=>(0,q.jsx)(`li`,{children:e},e))},e))})]})}var zo=[{id:`home`,icon:mi,label:`Home`,title:`Inkjet printers`,text:`A good fit for school work, photos and occasional colour printing.`,points:[`Lower upfront cost`,`Colour and photo printing`,`Compact size`],query:`inkjet`},{id:`office`,icon:vr,label:`Small office`,title:`Multifunction printers`,text:`Print, scan and copy from one machine on a shared desk.`,points:[`Print, scan and copy`,`Saves desk space`,`Easy to share`],query:`multifunction`},{id:`business`,icon:br,label:`Business`,title:`Laser printers`,text:`Built for regular, high-volume document printing.`,points:[`Fast text printing`,`Suited to large volumes`,`Sharp documents`],query:`laser`}],Bo=`
.store-finder {
  max-width: 1240px;
  margin: 0 auto;
  padding: 40px 16px 16px;
}
.store-finder-card {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 36px;
  padding: clamp(24px, 4vw, 48px);
  border-radius: 28px;
  background: linear-gradient(135deg, #fff1f2, #ffffff);
  border: 1px solid #f3d3d6;
}
.store-finder h2 {
  margin: 10px 0;
  font-size: clamp(1.7rem, 3vw, 2.3rem);
  line-height: 1.15;
  letter-spacing: -0.03em;
  color: #b3121f;
}
.store-finder-intro { margin: 0 0 24px; color: #7c5b5f; line-height: 1.6; }
.store-finder-tabs { display: flex; flex-wrap: wrap; gap: 10px; }
.store-finder-tabs button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 18px;
  font: 700 14px/1 inherit;
  font-family: inherit;
  color: #b3121f;
  background: #fff;
  border: 1.5px solid #f0b8bd;
  border-radius: 14px;
  cursor: pointer;
  transition: background 0.25s, color 0.25s;
}
.store-finder-tabs button[aria-pressed="true"] {
  color: #fff;
  background: #b3121f;
  border-color: #b3121f;
}
.store-finder-result {
  padding: 28px;
  border-radius: 22px;
  color: #fff;
  background: linear-gradient(135deg, #e11d2e, #7a0b14);
  animation: finder-in 0.4s ease both;
}
.store-finder-result h3 { margin: 0 0 8px; font-size: 1.5rem; color: #fff; }
.store-finder-result p { margin: 0 0 16px; line-height: 1.6; opacity: 0.88; }
.store-finder-result ul { margin: 0 0 22px; padding-left: 18px; line-height: 1.9; }
.store-finder-result button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  font-family: inherit;
  font-size: 14px;
  font-weight: 700;
  color: #b3121f;
  background: #fff;
  border: 0;
  border-radius: 12px;
  cursor: pointer;
}
.store-finder button:focus-visible { outline: 2px solid #e11d2e; outline-offset: 3px; }
.store-finder-result button:focus-visible { outline-color: #fff; }
@keyframes finder-in {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: none; }
}
@media (max-width: 760px) {
  .store-finder-card { grid-template-columns: 1fr; gap: 24px; }
}
@media (prefers-reduced-motion: reduce) {
  .store-finder-result { animation: none; }
}
`;function Vo({onFind:e}){let[t,n]=(0,_.useState)(zo[0]);return(0,q.jsxs)(`section`,{className:`store-finder`,children:[(0,q.jsx)(`style`,{children:Bo}),(0,q.jsxs)(`div`,{className:`store-finder-card`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`span`,{className:`store-eyebrow`,children:`PRINTER FINDER`}),(0,q.jsx)(`h2`,{children:`Where will you be printing?`}),(0,q.jsx)(`p`,{className:`store-finder-intro`,children:`Pick the option closest to you and we'll point you to a printer type.`}),(0,q.jsx)(`div`,{className:`store-finder-tabs`,children:zo.map(e=>{let r=e.icon;return(0,q.jsxs)(`button`,{type:`button`,"aria-pressed":t.id===e.id,onClick:()=>n(e),children:[(0,q.jsx)(r,{size:17}),` `,e.label]},e.id)})})]}),(0,q.jsxs)(`div`,{className:`store-finder-result`,"aria-live":`polite`,children:[(0,q.jsx)(`h3`,{children:t.title}),(0,q.jsx)(`p`,{children:t.text}),(0,q.jsx)(`ul`,{children:t.points.map(e=>(0,q.jsx)(`li`,{children:e},e))}),(0,q.jsxs)(`button`,{type:`button`,onClick:()=>e(t.query),children:[`Show `,t.title.toLowerCase(),` `,(0,q.jsx)(nr,{size:16})]})]},t.id)]})]})}var Ho=e=>e===!0||e===1||e===`1`||e===`true`,Uo=e=>{let t=Number(e.price),n=Number(e.mrp||e.originalPrice||e.oldPrice);return t>0&&n>t?(n-t)/n:0},Wo=e=>Date.parse(e.createdAt||e.created_at)||0;function Go(e){let t=e.filter(e=>Ho(e.is_new_arrival??e.isNewArrival)),n=[...t.length?t:e.filter(Wo)].sort((e,t)=>Wo(t)-Wo(e));return t.length?n:n.slice(0,8)}function Ko(e){let t=e.filter(e=>Ho(e.is_best_offer??e.isBestOffer));return[...t.length?t:e.filter(Uo)].sort((e,t)=>Uo(t)-Uo(e))}var qo=[{id:1,tag:`Printer offer`,title:`Your printer deal here`,text:`Describe the discount and any conditions.`,search:`printer`,endsAt:``,sample:!0},{id:2,tag:`Toner offer`,title:`Your toner deal here`,text:`For example, a combo or multi-buy price.`,search:`toner`,endsAt:``,sample:!0}],Jo=5e3,Yo=[{title:`Printers and supplies`,text:`Machines, ink, toner and parts in one store`},{title:`Easy search`,text:`Filter by category or search by model`},{title:`Printer finder`,text:`Get a suggestion for home or business`},{title:`Stock status`,text:`See availability on each product`}],Xo=`
.store-deals { max-width: 1240px; margin: 0 auto; padding: 36px 16px 8px; }
.store-deals h2 { margin: 0 0 6px; font-size: clamp(1.6rem, 3vw, 2.2rem); letter-spacing: -0.03em; color: #b3121f; }
.store-deals-sub { margin: 0 0 22px; color: #7c5b5f; }
.store-offers { display: grid; grid-template-columns: repeat(auto-fit, minmax(270px, 1fr)); gap: 16px; }
.store-offer {
  display: flex; flex-direction: column; align-items: flex-start; gap: 10px;
  padding: 26px; border-radius: 22px; color: #fff;
  background: linear-gradient(135deg, #e11d2e, #b3121f);
}
.store-offer:nth-child(3n+2) { background: linear-gradient(135deg, #b3121f, #7a0b14); }
.store-offer:nth-child(3n) { color: #7a0b14; background: linear-gradient(135deg, #ffe3e6, #ffc9ce); }
.store-offer-tags { display: flex; flex-wrap: wrap; gap: 8px; }
.store-offer-tags span { padding: 5px 11px; border-radius: 999px; font-size: 11px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; background: #fff; color: #b3121f; }
.store-offer h3 { margin: 0; font-size: 1.4rem; color: inherit; }
.store-offer p { margin: 0; line-height: 1.55; }
.store-offer-time { font-weight: 700; font-variant-numeric: tabular-nums; }
.store-offer button {
  display: inline-flex; align-items: center; gap: 8px; margin-top: auto; padding: 11px 18px;
  font-family: inherit; font-weight: 700; color: #b3121f; background: #fff; border: 0; border-radius: 12px; cursor: pointer;
}
.store-brands { display: flex; flex-wrap: wrap; gap: 12px; }
.store-brands button {
  padding: 14px 26px; font-family: inherit; font-size: 15px; font-weight: 800; color: #7a0b14;
  background: #fff; border: 1px solid #f3d3d6; border-radius: 14px; cursor: pointer;
}
.store-brands button:hover { border-color: #e11d2e; color: #e11d2e; }
.store-deals button:focus-visible { outline: 2px solid #e11d2e; outline-offset: 3px; }
.store-highlights { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 14px; }
.store-highlight { display: flex; gap: 12px; padding: 20px; background: #fff; border: 1px solid #f3d3d6; border-radius: 18px; }
.store-highlight svg { flex: none; color: #e11d2e; }
.store-highlight strong { display: block; color: #b3121f; }
.store-highlight small { display: block; margin-top: 4px; font-size: 13px; color: #7c5b5f; }
`;function Zo(e){let t=Math.floor(e/1e3),n=e=>String(e).padStart(2,`0`);return`${Math.floor(t/86400)}d ${n(Math.floor(t/3600)%24)}h ${n(Math.floor(t/60)%60)}m ${n(t%60)}s`}function Qo({title:e,subtitle:t,children:n}){return(0,q.jsxs)(`section`,{className:`store-deals`,children:[(0,q.jsx)(`style`,{children:Xo}),(0,q.jsx)(`h2`,{children:e}),(0,q.jsx)(`p`,{className:`store-deals-sub`,children:t}),n]})}function $o({onSearch:e}){let[t,n]=(0,_.useState)(Date.now()),r=qo.some(e=>e.endsAt);(0,_.useEffect)(()=>{if(!r)return;let e=setInterval(()=>n(Date.now()),1e3);return()=>clearInterval(e)},[r]);let i=qo.filter(e=>!e.endsAt||new Date(e.endsAt).getTime()>t);return i.length?(0,q.jsx)(Qo,{title:`Offers for you`,subtitle:`Current promotions from our store.`,children:(0,q.jsx)(`div`,{className:`store-offers`,children:i.map(n=>(0,q.jsxs)(`article`,{className:`store-offer`,children:[(0,q.jsxs)(`div`,{className:`store-offer-tags`,children:[(0,q.jsx)(`span`,{children:n.tag}),n.sample&&(0,q.jsx)(`span`,{children:`Sample`})]}),(0,q.jsx)(`h3`,{children:n.title}),(0,q.jsx)(`p`,{children:n.text}),n.endsAt&&(0,q.jsxs)(`p`,{className:`store-offer-time`,children:[`Ends in `,Zo(new Date(n.endsAt)-t)]}),(0,q.jsxs)(`button`,{type:`button`,onClick:()=>e(n.search),children:[`Shop now `,(0,q.jsx)(nr,{size:16})]})]},n.id))})}):null}function es({title:e,subtitle:t,items:n}){return n.length?(0,q.jsx)(Qo,{title:e,subtitle:t,children:(0,q.jsx)(`div`,{className:`store-product-grid`,children:n.slice(0,4).map(e=>(0,q.jsx)(Do,{product:e,linked:!0},e.id))})}):null}function ts({products:e}){return(0,q.jsx)(es,{title:`Best offers`,subtitle:`Our top deals right now.`,items:Ko(e)})}function ns({products:e}){return(0,q.jsx)(es,{title:`New arrivals`,subtitle:`The latest additions to our range.`,items:Go(e)})}function rs({products:e}){let t=e.filter(e=>Number(e.price)>0&&Number(e.price)<=5e3).sort((e,t)=>e.price-t.price);return(0,q.jsx)(es,{title:`Budget picks`,subtitle:`Products up to ${po(Jo)}.`,items:t})}function is({products:e,onSearch:t}){let n=[...new Set(e.map(e=>e.brand?.trim()).filter(Boolean))].sort();return n.length?(0,q.jsx)(Qo,{title:`Shop by brand`,subtitle:`Jump straight to the make you use.`,children:(0,q.jsx)(`div`,{className:`store-brands`,children:n.map(e=>(0,q.jsx)(`button`,{type:`button`,onClick:()=>t(e),children:e},e))})}):null}function as(){return(0,q.jsx)(Qo,{title:`Store highlights`,subtitle:`What you get when you shop with us.`,children:(0,q.jsx)(`div`,{className:`store-highlights`,children:Yo.map(e=>(0,q.jsxs)(`div`,{className:`store-highlight`,children:[(0,q.jsx)(cr,{size:24}),(0,q.jsxs)(`span`,{children:[(0,q.jsx)(`strong`,{children:e.title}),(0,q.jsx)(`small`,{children:e.text})]})]},e.title))})})}function os(){let[e,t]=(0,_.useState)([]),[n,r]=(0,_.useState)(!0),[i,a]=(0,_.useState)(!1),[o,s]=(0,_.useState)(``),c=(0,_.useCallback)(async(e=!1)=>{try{e?a(!0):r(!0),s(``);let n=await K(`/products`);t(Array.isArray(n.products)?n.products:[])}catch(e){s(e.message||`Unable to load products. Please try again.`)}finally{r(!1),a(!1)}},[]);return(0,_.useEffect)(()=>{c()},[c]),{products:e,loading:n,refreshing:i,error:o,loadProducts:c}}var ss=[{label:`LinkedIn`,href:`https://www.linkedin.com/company/vibrant-infotech/`,icon:(0,q.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`18`,height:`18`,fill:`currentColor`,"aria-hidden":`true`,children:(0,q.jsx)(`path`,{d:`M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.54h.05c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.03c0-1.2-.02-2.75-1.68-2.75-1.68 0-1.94 1.31-1.94 2.66V21h-4z`})})},{label:`Facebook`,href:`https://www.facebook.com/profile.php?id=61597378175216`,icon:(0,q.jsx)(`svg`,{viewBox:`0 0 24 24`,width:`18`,height:`18`,fill:`currentColor`,"aria-hidden":`true`,children:(0,q.jsx)(`path`,{d:`M13.5 21v-7.5H16l.5-3h-3V8.6c0-.9.4-1.6 1.7-1.6h1.4V4.3c-.6-.1-1.4-.2-2.3-.2-2.4 0-4 1.5-4 4.1v2.3H7.5v3h2.8V21z`})})},{label:`Instagram`,href:`https://www.instagram.com/vibrant.infotech/`,icon:(0,q.jsxs)(`svg`,{viewBox:`0 0 24 24`,width:`18`,height:`18`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,"aria-hidden":`true`,children:[(0,q.jsx)(`rect`,{x:`3`,y:`3`,width:`18`,height:`18`,rx:`5`}),(0,q.jsx)(`circle`,{cx:`12`,cy:`12`,r:`4`}),(0,q.jsx)(`circle`,{cx:`17.3`,cy:`6.7`,r:`1.1`,fill:`currentColor`,stroke:`none`})]})}],cs=`
.footer {
  --red-1: #e11d2e;
  --red-2: #b3121f;
  --red-3: #7a0b14;
  --red-soft: #fdecee;
  --red-line: #f3d3d6;
  --ink: #3b1f23;
  --muted: #7c5b5f;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  --cols: minmax(0, 1.5fr) minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1.2fr);
  --gap: 44px;
  text-align: left;
  width: 100%;
  box-sizing: border-box;
  position: relative;
  margin-top: 60px;
  background: #fff6f6;
  border-top: 1px solid var(--red-line);
  color: var(--ink);
}
.footer::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--red-3), var(--red-1), #ff6b76, var(--red-1), var(--red-3));
  background-size: 200% 100%;
  animation: footer-line 6s linear infinite;
}

/* same width and padding maths for all three rows */
.footer-trust-inner,
.footer-main,
.footer-bottom-inner {
  box-sizing: border-box;
  width: 100%;
}

/* ---------- TRUST STRIP ---------- */
.footer-trust {
  background: #ffffff;
  border-bottom: 1px solid var(--red-line);
}
.footer-trust-inner {
  max-width: 1440px;
  margin: 0 auto;
  padding: 22px 5%;
  display: grid;
  grid-template-columns: var(--cols);
  gap: var(--gap);
}
.trust-item {
  display: flex;
  align-items: center;
  gap: 12px;
}
.trust-icon {
  width: 44px;
  height: 44px;
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  background: var(--red-soft);
  color: var(--red-1);
  border: 1px solid #f7c9ce;
  transition: background 0.3s ease, color 0.3s ease, transform 0.4s var(--ease);
}
.trust-item:hover .trust-icon {
  background: var(--red-1);
  color: #ffffff;
  transform: translateY(-3px) rotate(-6deg);
}
.trust-item strong {
  display: block;
  font-size: 13px;
  font-weight: 750;
  color: var(--red-3);
}
.trust-item div span {
  font-size: 12px;
  color: var(--muted);
}

/* ---------- MAIN GRID ---------- */
.footer-main {
  max-width: 1440px;
  margin: 0 auto;
  padding: 48px 5% 36px;
  display: grid;
  grid-template-columns: var(--cols);
  gap: var(--gap);
  align-items: start;
}
.footer-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 45px;
  text-decoration: none;
}
.footer-brand-logo {
  width: 45px;
  height: 45px;
  object-fit: contain;
}
.footer-brand-name {
  font-size: 21px;
  font-weight: 800;
  color: #ff0000;
  white-space: nowrap;
}
.footer-brand-name span {
  color: #870000;
}
.footer-about {
  margin: 16px 0 0;
  max-width: 340px;
  font-size: 13px;
  line-height: 1.7;
  color: var(--muted);
}

/* ---------- SOCIAL ---------- */
.footer-social {
  display: flex;
  gap: 12px;
  margin-top: 20px;
}
.footer-social a {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  background: var(--red-soft);
  border: 1px solid #f7c9ce;
  color: var(--red-2);
  transition: background 0.3s ease, color 0.3s ease, transform 0.4s var(--ease);
}
.footer-social a:hover {
  background: var(--red-1);
  color: #ffffff;
  transform: translateY(-3px);
}

.footer-col h4 {
  position: relative;
  display: flex;
  align-items: center;
  height: 45px; /* same height as the logo row */
  margin: 0 0 16px;
  padding: 0;
  font-size: 13.5px;
  font-weight: 800;
  letter-spacing: 0.4px;
  text-transform: uppercase;
  color: var(--red-3);
}
.footer-col h4::after {
  content: "";
  position: absolute;
  left: 0;
  bottom: 0;
  width: 28px;
  height: 3px;
  border-radius: 3px;
  background: var(--red-1);
}
.footer-col ul {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 11px;
}
.footer-col ul a {
  display: inline-block;
  color: var(--muted);
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  transition: color 0.25s ease, transform 0.35s var(--ease);
}
.footer-col ul a:hover {
  color: var(--red-1);
  transform: translateX(6px);
}

/* ---------- CONTACT ---------- */
.footer-contact {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.footer-contact-item {
  display: flex;
  align-items: flex-start;
  gap: 11px;
  color: var(--muted);
  font-size: 13px;
  line-height: 1.55;
  font-weight: 600;
  text-decoration: none;
  overflow-wrap: anywhere;
  transition: color 0.25s ease;
}
a.footer-contact-item:hover {
  color: var(--red-1);
}
.footer-contact-item svg {
  flex: none;
  margin-top: 2px;
  color: var(--red-1);
}

/* ---------- BOTTOM BAR ---------- */
.footer-bottom {
  border-top: 1px solid var(--red-line);
  background: #ffffff;
}
.footer-bottom-inner {
  max-width: 1440px;
  margin: 0 auto;
  padding: 16px 5%;
  display: grid;
  grid-template-columns: var(--cols);
  align-items: center;
  gap: var(--gap);
}
.footer-copy {
  font-size: 12.5px;
  color: var(--muted);
  font-weight: 600;
}
.footer-copy b {
  color: var(--red-2);
}
.footer-legal {
  grid-column: span 2;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 22px;
}
.footer-legal a {
  color: var(--muted);
  font-size: 12.5px;
  font-weight: 600;
  text-decoration: none;
  transition: color 0.25s ease;
}
.footer-legal a:hover {
  color: var(--red-1);
}
.footer-legal span {
  color: var(--muted);
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1.5;
}
.footer-top-btn {
  justify-self: start;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 9px 15px;
  border: 0;
  border-radius: 10px;
  background: linear-gradient(135deg, var(--red-1), var(--red-2));
  color: #ffffff;
  font-family: inherit;
  font-size: 12.5px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 12px 22px -12px rgba(179, 18, 31, 0.9);
  transition: transform 0.3s var(--ease), box-shadow 0.3s ease;
}
.footer-top-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 16px 26px -12px rgba(179, 18, 31, 1);
}
.footer-top-btn:active {
  transform: scale(0.96);
}

@keyframes footer-line {
  to { background-position: -200% 0; }
}

/* ---------- TABLET ---------- */
@media (max-width: 1050px) {
  .footer {
    --cols: minmax(0, 1fr) minmax(0, 1fr);
    --gap: 32px;
  }
  .footer-trust-inner,
  .footer-main,
  .footer-bottom-inner {
    padding-left: 3%;
    padding-right: 3%;
  }
  .footer-legal { grid-column: auto; }
  .footer-top-btn { grid-column: 1 / -1; }
}

/* ---------- MOBILE ---------- */
@media (max-width: 640px) {
  .footer {
    --cols: minmax(0, 1fr);
    --gap: 26px;
    margin-top: 40px;
  }
  .footer-trust-inner { gap: 16px; padding: 20px 17px; }
  .footer-main { padding: 34px 17px 26px; }
  .footer-bottom-inner { gap: 14px; padding: 16px 17px; }
  .footer-legal { gap: 14px; }
}

/* ---------- ACCESSIBILITY ---------- */
.footer a:focus-visible,
.footer button:focus-visible {
  outline: 2px solid var(--red-1);
  outline-offset: 3px;
}
@media (prefers-reduced-motion: reduce) {
  .footer,
  .footer *,
  .footer::before {
    animation: none !important;
    transition: none !important;
  }
}
`;function ls(){let e=new Date().getFullYear();function t(){window.scrollTo({top:0,behavior:`smooth`})}return(0,q.jsxs)(`footer`,{className:`footer`,children:[(0,q.jsx)(`style`,{children:cs}),(0,q.jsx)(`div`,{className:`footer-trust`,children:(0,q.jsxs)(`div`,{className:`footer-trust-inner`,children:[(0,q.jsxs)(`div`,{className:`trust-item`,children:[(0,q.jsx)(`span`,{className:`trust-icon`,children:(0,q.jsx)(ja,{size:21})}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`strong`,{children:`Fast Delivery`}),(0,q.jsx)(`span`,{children:`Safe shipping across India`})]})]}),(0,q.jsxs)(`div`,{className:`trust-item`,children:[(0,q.jsx)(`span`,{className:`trust-icon`,children:(0,q.jsx)(cr,{size:21})}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`strong`,{children:`Genuine Products`}),(0,q.jsx)(`span`,{children:`100% authentic brands`})]})]}),(0,q.jsxs)(`div`,{className:`trust-item`,children:[(0,q.jsx)(`span`,{className:`trust-icon`,children:(0,q.jsx)(da,{size:21})}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`strong`,{children:`Secure Payments`}),(0,q.jsx)(`span`,{children:`Safe & trusted checkout`})]})]}),(0,q.jsxs)(`div`,{className:`trust-item`,children:[(0,q.jsx)(`span`,{className:`trust-icon`,children:(0,q.jsx)(fi,{size:21})}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`strong`,{children:`Expert Support`}),(0,q.jsx)(`span`,{children:`Help before & after purchase`})]})]})]})}),(0,q.jsxs)(`div`,{className:`footer-main`,children:[(0,q.jsxs)(`div`,{className:`footer-col`,children:[(0,q.jsxs)(G,{to:`/`,className:`footer-brand`,children:[(0,q.jsx)(`img`,{src:`/Vlogo.png`,alt:`Vibrant Infotech`,className:`footer-brand-logo`}),(0,q.jsxs)(`span`,{className:`footer-brand-name`,children:[`Vibrant`,(0,q.jsx)(`span`,{children:`Infotech`})]})]}),(0,q.jsx)(`p`,{className:`footer-about`,children:`Your trusted source for laser, inkjet and barcode printers, toners & cartridges, and accessories — genuine products, fair prices and reliable service.`}),(0,q.jsx)(`div`,{className:`footer-social`,children:ss.map(({label:e,href:t,icon:n})=>(0,q.jsx)(`a`,{href:t,target:`_blank`,rel:`noopener noreferrer`,"aria-label":`Vibrant Infotech on ${e}`,title:e,children:n},e))})]}),(0,q.jsxs)(`div`,{className:`footer-col`,children:[(0,q.jsx)(`h4`,{children:`Quick Links`}),(0,q.jsxs)(`ul`,{children:[(0,q.jsx)(`li`,{children:(0,q.jsx)(G,{to:`/`,children:`Home`})}),(0,q.jsx)(`li`,{children:(0,q.jsx)(G,{to:`/products`,children:`All Products`})}),(0,q.jsx)(`li`,{children:(0,q.jsx)(G,{to:`/products?view=brands`,children:`Brands`})}),(0,q.jsx)(`li`,{children:(0,q.jsx)(G,{to:`/cart`,children:`Shopping Cart`})}),(0,q.jsx)(`li`,{children:(0,q.jsx)(G,{to:`/account`,children:`My Account`})}),(0,q.jsx)(`li`,{children:(0,q.jsx)(G,{to:`/contact`,children:`Support`})})]})]}),(0,q.jsxs)(`div`,{className:`footer-col`,children:[(0,q.jsx)(`h4`,{children:`Categories`}),(0,q.jsxs)(`ul`,{children:[(0,q.jsx)(`li`,{children:(0,q.jsx)(G,{to:`/products?category=Printers`,onClick:t,children:`Printers`})}),(0,q.jsx)(`li`,{children:(0,q.jsx)(G,{to:`/products?category=Toner%20Cartridges`,onClick:t,children:`Toner Cartridges`})}),(0,q.jsx)(`li`,{children:(0,q.jsx)(G,{to:`/products?category=Ink%20Cartridges`,onClick:t,children:`Ink Cartridges`})}),(0,q.jsx)(`li`,{children:(0,q.jsx)(G,{to:`/products?category=Drum%20Units`,onClick:t,children:`Drum Units`})}),(0,q.jsx)(`li`,{children:(0,q.jsx)(G,{to:`/products?category=Printer%20Parts`,onClick:t,children:`Printer Parts`})}),(0,q.jsx)(`li`,{children:(0,q.jsx)(G,{to:`/products?category=Printer%20Accessories`,onClick:t,children:`Printer Accessories`})}),(0,q.jsx)(`li`,{children:(0,q.jsx)(G,{to:`/products?category=Labels%20%26%20Ribbons`,onClick:t,children:`Labels & Ribbons`})})]})]}),(0,q.jsxs)(`div`,{className:`footer-col`,children:[(0,q.jsx)(`h4`,{children:`Contact Us`}),(0,q.jsx)(`div`,{className:`footer-contact`,children:(0,q.jsxs)(G,{to:`/contact`,className:`footer-contact-item`,children:[(0,q.jsx)(fi,{size:17}),`Contact our support team`]})})]})]}),(0,q.jsx)(`div`,{className:`footer-bottom`,children:(0,q.jsxs)(`div`,{className:`footer-bottom-inner`,children:[(0,q.jsxs)(`div`,{className:`footer-copy`,children:[`© `,e,` `,(0,q.jsx)(`b`,{children:`VibrantInfotech`}),`. All rights reserved.`]}),(0,q.jsxs)(`div`,{className:`footer-legal`,children:[(0,q.jsx)(G,{to:`/contact`,children:`Contact & Support`}),(0,q.jsx)(`span`,{children:`For order, shipping and return assistance, contact our team.`})]}),(0,q.jsxs)(`button`,{type:`button`,className:`footer-top-btn`,onClick:t,children:[(0,q.jsx)(ir,{size:15}),`Back to top`]})]})})]})}function us(){let{products:e,loading:t,refreshing:n,error:r,loadProducts:i}=os(),[a,o]=(0,_.useState)(``),[s,c]=(0,_.useState)(`All`),l=(0,_.useMemo)(()=>{let t=a.trim().toLowerCase(),n={Printers:[`Printers`],"Ink & Toner":[`Ink Cartridges`,`Toner Cartridges`],"Cartridges & Drums":[`Ink Cartridges`,`Toner Cartridges`,`Drum Units`],Accessories:[`Printer Parts`,`Printer Accessories`,`Labels & Ribbons`]}[s];return({"New Arrivals":Go,"Best Offers":Ko}[s]?.(e)??e).filter(e=>{let r=[e.name,e.description,e.brand,e.model,e.category,JSON.stringify(e.specifications||``)].filter(Boolean).join(` `).toLowerCase(),i=!t||r.includes(t),a=String(e.category||``).trim().toLowerCase(),o=s===`All`||!n||n.some(e=>e.toLowerCase()===a);return i&&o})},[e,a,s]);e.slice(0,4);function u(e){c(e),o(``),mo()}function d(e){o(e),e&&s!==`All`&&c(`All`)}function f(e){d(e),mo()}function p(){o(``),c(`All`)}return(0,q.jsxs)(`div`,{className:`store-home`,children:[(0,q.jsx)(oo,{}),(0,q.jsxs)(`main`,{children:[(0,q.jsx)(so,{onChooseCategory:u}),(0,q.jsx)(Ro,{}),(0,q.jsx)(uo,{}),(0,q.jsx)(ts,{products:e}),(0,q.jsx)($o,{onSearch:f}),(0,q.jsx)(go,{activeCategory:s,onChooseCategory:u}),(0,q.jsx)(ns,{products:e}),(0,q.jsx)(rs,{products:e}),(0,q.jsx)(X,{products:e,filteredProducts:l,loading:t,refreshing:n,error:r,search:a,activeCategory:s,onSearchChange:d,onCategoryChange:c,onClearFilters:p,onRefresh:()=>i(!0),onRetry:()=>i()}),(0,q.jsx)(is,{products:e,onSearch:f}),(0,q.jsx)(Vo,{onFind:f}),(0,q.jsx)(as,{}),(0,q.jsx)(Fo,{})]}),(0,q.jsx)(ls,{})]})}var ds=`
.products-page {
  --red-1: #e11d2e;
  --red-2: #b3121f;
  --red-3: #7a0b14;
  --red-soft: #ffffff;
  --line: #f1dcde;
  --ink: #2d171a;
  --muted: #75575b;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  /* Height of your sticky navbar. Change this if the sidebar overlaps it. */
  --nav-offset: 140px;
  min-height: 100vh;
  background: #fdf9f9;
  color: var(--ink);
  font-family: "DM Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
  font-size: 15px;
}
.products-page *, .products-page *::before, .products-page *::after { box-sizing: border-box; }
.products-page button, .products-page input, .products-page select { font-family: inherit; }
.products-page button { cursor: pointer; }
.products-page button:disabled { cursor: not-allowed; }
.products-page a:focus-visible,
.products-page button:focus-visible,
.products-page select:focus-visible,
.products-page input:focus-visible { outline: 2px solid var(--red-1); outline-offset: 2px; }

.products-page .products-container {
  width: 100%;
  max-width: 1320px;
  margin: 0 auto;
  padding: clamp(14px, 2.5vw, 30px) clamp(12px, 2.5vw, 28px) 72px;
}

/* Banner */
.products-page .products-heading {
  padding: clamp(20px, 3.5vw, 36px);
  border-radius: clamp(18px, 2vw, 26px);
  color: #fff;
  background:
    radial-gradient(520px 260px at 92% 10%, rgba(255,255,255,0.18), transparent 70%),
    linear-gradient(135deg, var(--red-1), var(--red-2) 55%, var(--red-3));
}
.products-page .products-heading h1 {
  margin: 0 0 6px;
  color: #fff;
  font-size: clamp(26px, 3.6vw, 40px);
  line-height: 1.1;
  font-weight: 800;
  letter-spacing: -0.03em;
}
.products-page .products-heading p { margin: 0; color: rgba(255,255,255,0.9); line-height: 1.5; }
.products-page .products-search {
  max-width: 600px;
  height: 52px;
  margin-top: 18px;
  padding: 0 8px 0 16px;
  display: flex;
  align-items: center;
  gap: 10px;
  border-radius: 14px;
  background: #fff;
  color: var(--red-1);
  box-shadow: 0 16px 28px -18px rgba(0,0,0,0.6);
}
.products-page .products-search:focus-within { box-shadow: 0 0 0 4px rgba(255,255,255,0.45); }
.products-page .products-search svg { flex-shrink: 0; }
.products-page .products-search input {
  flex: 1;
  min-width: 0;
  height: 100%;
  border: 0;
  outline: none;
  background: transparent;
  color: var(--ink);
  font-size: 16px; /* 16px stops iOS zooming on focus */
}
.products-page .icon-button {
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border: 0;
  border-radius: 10px;
  background: var(--red-soft);
  color: var(--red-2);
}

/* Category pills */
.products-page .category-pills {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding: 16px 2px;
  scrollbar-width: none;
}
.products-page .category-pills::-webkit-scrollbar { display: none; }
.products-page .category-pills button {
  flex-shrink: 0;
  min-height: 40px;
  padding: 0 18px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: #fff;
  color: var(--ink);
  font-size: 14px;
  font-weight: 600;
}
.products-page .category-pills button.selected { background: var(--red-2); border-color: var(--red-2); color: #fff; }

/* Layout */
.products-page .products-layout {
  display: grid;
  grid-template-columns: 264px minmax(0, 1fr);
  align-items: start;
  gap: 22px;
}
.products-page .products-results { min-width: 0; }

/* Sidebar */
.products-page .products-sidebar {
  position: sticky;
  top: var(--nav-offset);
  max-height: calc(100vh - var(--nav-offset) - 20px);
  display: flex;
  flex-direction: column;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 18px;
  overflow: hidden;
}
.products-page .filter-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 18px;
  border-bottom: 1px solid var(--line);
}
.products-page .filter-heading h2 {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
  font-size: 16px;
  font-weight: 800;
}
.products-page .filter-heading .close-filters { display: none; }
.products-page .filter-body { flex: 1; overflow-y: auto; overscroll-behavior: contain; padding: 4px 18px 16px; }
.products-page .filter-group { display: flex; flex-direction: column; gap: 7px; padding-top: 14px; }
.products-page .filter-group label { font-size: 13px; font-weight: 700; }
.products-page .filter-group select,
.products-page .price-inputs input,
.products-page .products-sort select {
  width: 100%;
  height: 44px;
  padding: 0 12px;
  border: 1px solid var(--line);
  border-radius: 11px;
  background-color: #fff;
  color: var(--ink);
  font-size: 14px;
}
.products-page .filter-group select,
.products-page .products-sort select {
  appearance: none;
  -webkit-appearance: none;
  padding-right: 32px;
  cursor: pointer;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23e11d2e' stroke-width='3'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 11px center;
}
.products-page .price-inputs { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.products-page .price-inputs input { min-width: 0; }
.products-page .filter-footer { display: flex; gap: 10px; padding: 12px 18px; border-top: 1px solid var(--line); }
.products-page .reset-button,
.products-page .apply-button {
  flex: 1;
  min-height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 700;
}
.products-page .reset-button { border: 1px solid #ecb9be; background: #fff; color: var(--red-2); }
.products-page .apply-button { display: none; border: 0; background: var(--red-2); color: #fff; }
.products-page .filter-backdrop { display: none; }

/* Toolbar */
.products-page .products-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  margin-bottom: 14px;
}
.products-page .products-toolbar h2 { margin: 0 0 3px; font-size: 20px; font-weight: 800; }
.products-page .products-toolbar p { margin: 0; color: var(--muted); font-size: 13.5px; }
.products-page .toolbar-actions { display: flex; gap: 10px; }
.products-page .products-sort select { min-width: 190px; }
.products-page .filter-toggle { display: none; }
.products-page .active-filters { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; }
.products-page .active-filters button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 34px;
  padding: 0 12px;
  border: 1px solid #f5c5ca;
  border-radius: 999px;
  background: var(--red-soft);
  color: var(--red-2);
  font-size: 13px;
  font-weight: 700;
}
.products-page .active-filters .clear-all { border: 0; background: none; text-decoration: underline; }

/* Grid: columns adapt to the space available */
.products-page .products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(230px, 100%), 1fr));
  gap: 18px;
}
.products-page .catalog-product-card {
  position: relative;
  min-width: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 18px;
  transition: transform 0.35s var(--ease), box-shadow 0.35s var(--ease);
}
.products-page .catalog-product-image {
  text-decoration: none;
  aspect-ratio: 4 / 3;
  padding: 16px;
  display: block;
  background: #fff;                      /* was #fff6f6 */
  border-bottom: 1px solid var(--line);  /* separates image from details */
}
.products-page .catalog-product-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  transition: transform 0.6s var(--ease); /* mix-blend-mode removed */
}
.products-page .products-image-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: #b9737b;
  font-size: 12px;
}
.products-page .catalog-off {
  position: absolute;
  top: 10px;
  left: 10px;
  padding: 4px 9px;
  border-radius: 8px;
  background: var(--red-1);
  color: #fff;
  font-size: 12px;
  font-weight: 800;
}
.products-page .catalog-product-info { flex: 1; display: flex; flex-direction: column; gap: 6px; padding: 14px; }
.products-page .catalog-product-category {
  color: var(--red-2);
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
}
.products-page .catalog-product-name {
  min-height: 2.8em;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  color: var(--ink);
  font-size: 15.5px;
  font-weight: 700;
  line-height: 1.4;
  text-decoration: none;
  overflow-wrap: anywhere;
}
.products-page .catalog-product-name:hover { color: var(--red-1); }
.products-page .catalog-product-meta,
.products-page .catalog-warranty { margin: 0; color: var(--muted); font-size: 12.5px; }
.products-page .catalog-product-pricing { display: flex; align-items: baseline; flex-wrap: wrap; gap: 8px; margin-top: 4px; }
.products-page .catalog-product-pricing strong { font-size: 21px; font-weight: 800; }
.products-page .catalog-product-pricing del { color: #8f777a; font-size: 12.5px; }
.products-page .catalog-stock { margin: 0; font-size: 12.5px; font-weight: 700; color: #18794e; }
.products-page .catalog-stock.out-stock { color: #8b7a7c; }
.products-page .catalog-card-footer { margin-top: auto; padding-top: 8px; }
.products-page .catalog-add-cart {
  width: 100%;
  min-height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 2px solid var(--red-2);
  border-radius: 12px;
  background: var(--red-2);
  color: #fff;
  font-size: 14px;
  font-weight: 700;
}
.products-page .catalog-add-cart svg { flex-shrink: 0; }
.products-page .catalog-add-cart.is-added { background: #fff; color: var(--red-2); }
.products-page .catalog-add-cart:disabled { border-color: #e6dcdd; background: #efe8e9; color: #7d6c6e; }

@media (hover: hover) {
  .products-page .catalog-product-card:hover { transform: translateY(-4px); box-shadow: 0 22px 34px -24px rgba(122,11,20,0.55); }
  .products-page .catalog-product-card:hover img { transform: scale(1.05); }
  .products-page .catalog-add-cart:hover:not(:disabled):not(.is-added) { background: var(--red-3); border-color: var(--red-3); }
}

/* Loading, empty and error states */
.products-page .products-state {
  min-height: 300px;
  padding: 32px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  border: 1px dashed #e5a9af;
  border-radius: 18px;
  background: #fff;
  color: var(--red-1);
  text-align: center;
}
.products-page .products-state h3 { margin: 0; color: var(--ink); font-size: 18px; }
.products-page .products-state p { margin: 0; color: var(--muted); }
.products-page .products-state button {
  min-height: 44px;
  padding: 0 22px;
  border: 0;
  border-radius: 12px;
  background: var(--red-2);
  color: #fff;
  font-weight: 700;
}
.products-page .skeleton-card { aspect-ratio: 3 / 5; max-height: 410px; width: 100%; border-radius: 18px;
  background: linear-gradient(100deg, #f7ecec 30%, #fff8f8 50%, #f7ecec 70%) 0 0 / 200% 100%;
  animation: pr-shimmer 1.3s linear infinite; }
@keyframes pr-shimmer { to { background-position: -200% 0; } }

/* Tablet and phone: filters become a bottom sheet */
@media (max-width: 900px) {
  .products-page .products-layout { grid-template-columns: minmax(0, 1fr); }
  .products-page .filter-backdrop.open { display: block; position: fixed; inset: 0; z-index: 1000; background: rgba(35,8,11,0.5); }
  .products-page .products-sidebar {
    position: fixed;
    top: auto;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 1001;
    max-width: 640px;
    max-height: 85vh;
    max-height: 85dvh;
    margin: 0 auto;
    border-radius: 22px 22px 0 0;
    visibility: hidden;
    transform: translateY(100%);
    transition: transform 0.35s var(--ease), visibility 0s 0.35s;
  }
  .products-page .products-sidebar.open { visibility: visible; transform: none; transition: transform 0.35s var(--ease); }
  .products-page .filter-heading .close-filters,
  .products-page .apply-button { display: flex; }
  .products-page .filter-heading .close-filters { display: grid; }
  .products-page .filter-group select,
  .products-page .price-inputs input { font-size: 16px; }
  .products-page .filter-footer { padding-bottom: calc(12px + env(safe-area-inset-bottom)); }
  .products-page .filter-toggle {
    min-height: 44px;
    padding: 0 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    border: 1px solid #ecb9be;
    border-radius: 11px;
    background: #fff;
    color: var(--red-2);
    font-size: 14px;
    font-weight: 700;
  }
}

@media (max-width: 600px) {
  .products-page .products-toolbar { flex-direction: column; align-items: stretch; }
  .products-page .toolbar-actions > * { flex: 1; min-width: 0; }
  .products-page .products-sort select { min-width: 0; }
  .products-page .products-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
  .products-page .catalog-product-image { aspect-ratio: 1; padding: 10px; }
  .products-page .catalog-product-info { padding: 10px; gap: 5px; }
  .products-page .catalog-product-name { font-size: 13.5px; }
  .products-page .catalog-product-pricing strong { font-size: 17px; }
  .products-page .catalog-add-cart { font-size: 13px; gap: 6px; }
}

@media (max-width: 359px) {
  .products-page .products-grid { grid-template-columns: minmax(0, 1fr); }
}

@media (prefers-reduced-motion: reduce) {
  .products-page *, .products-page *::before, .products-page *::after { animation: none !important; transition: none !important; }
}
`,fs=e=>`₹${Number(e||0).toLocaleString(`en-IN`,{maximumFractionDigits:2})}`;function ps(e){return[e.name,e.description,e.category,e.brand,e.model,e.sku,JSON.stringify(e.specifications||{})].filter(Boolean).join(` `).toLowerCase()}function ms(e){return String(e||``).toLowerCase().replace(/[^a-z0-9]/g,``)}function hs(e){if(typeof e==`string`)try{return JSON.parse(e)}catch{return[]}return e||[]}var gs={technology:[`technology`,`printing technology`],printerType:[`printer type`,`print type`,`colour mode`,`color mode`],format:[`paper format`,`paper size`,`format`],functionType:[`function`,`function type`,`printer function`]};function _s(e,t){let n=gs[t]||[],r=hs(e?.specifications),i=Array.isArray(r)?r:Array.isArray(r?.sections)?r.sections:[];for(let e of i)for(let t of e?.fields||[]){let e=ms(t?.label);if(n.some(t=>e===ms(t))){let e=String(t?.value??``).trim();if(e)return e}}let a={technology:[`technology`],printerType:[`printer_type`,`printerType`,`printer_type_name`],format:[`paper_format`,`paperFormat`,`format`],functionType:[`function_type`,`functionType`]}[t]||[];for(let t of a){let n=String(e?.[t]??``).trim();if(n)return n}return``}function vs(e,t,n){if(!n)return!0;let r=ms(_s(e,t));if(!r)return!1;let i=ys[t]?.options?.[n];return!i||i.slice(1).map(ms).includes(r)}var ys={technology:{label:`Technology`,all:`All technologies`,options:{laser:[`Laser`,`laser`],inkjet:[`Inkjet`,`inkjet`],barcode:[`Barcode`,`barcode`]}},printerType:{label:`Printer type`,all:`All types`,options:{colour:[`Colour`,`colour`,`color`],mono:[`Mono`,`mono`,`monochrome`,`black and white`,`black/white`,`b&w`]}},format:{label:`Paper format`,all:`All formats`,options:{a3:[`A3`,`a3`],a4:[`A4`,`a4`]}},functionType:{label:`Function`,all:`All functions`,options:{single:[`Single Function`,`single function`,`singlefunction`,`single`],multi:[`Multifunction`,`multifunction`,`multi function`,`multi-function`]}}},bs={brand:``,technology:``,printerType:``,format:``,functionType:``,availability:``,minPrice:``,maxPrice:``};function xs(e,t){return[...new Set(e.map(e=>e[t]).filter(e=>e&&String(e).trim()).map(String))].sort((e,t)=>e.localeCompare(t))}function Ss({product:e}){let[t,n]=(0,_.useState)(!1);return!e.image_type||t?(0,q.jsxs)(`div`,{className:`products-image-placeholder`,children:[(0,q.jsx)(Hi,{size:40}),(0,q.jsx)(`span`,{children:`Image unavailable`})]}):(0,q.jsx)(`img`,{src:`${An}/products/${e.id}/image`,alt:e.name,loading:`lazy`,onError:()=>n(!0)})}function Cs({product:e,added:t,onAdd:n}){let r=Number(e.stock_quantity||0),i=Number(e.price||0),a=Number(e.mrp||0),o=a>i,s=r<=0?`out-stock`:``;return(0,q.jsxs)(`article`,{className:`catalog-product-card`,children:[(0,q.jsxs)(G,{to:`/products/${e.id}`,className:`catalog-product-image`,children:[(0,q.jsx)(Ss,{product:e}),o&&(0,q.jsxs)(`span`,{className:`catalog-off`,children:[Math.round((1-i/a)*100),`% off`]})]}),(0,q.jsxs)(`div`,{className:`catalog-product-info`,children:[(0,q.jsx)(`span`,{className:`catalog-product-category`,children:e.category||`Printer Product`}),(0,q.jsx)(G,{to:`/products/${e.id}`,className:`catalog-product-name`,children:e.name}),(e.brand||e.model)&&(0,q.jsx)(`p`,{className:`catalog-product-meta`,children:[e.brand,e.model].filter(Boolean).join(` · `)}),(0,q.jsxs)(`div`,{className:`catalog-product-pricing`,children:[(0,q.jsx)(`strong`,{children:fs(i)}),o&&(0,q.jsx)(`del`,{children:fs(a)})]}),(0,q.jsx)(`p`,{className:`catalog-stock ${s}`,children:r<=0?`Out of stock`:`In stock`}),e.warranty&&(0,q.jsxs)(`p`,{className:`catalog-warranty`,children:[`Warranty: `,e.warranty]}),(0,q.jsx)(`div`,{className:`catalog-card-footer`,children:(0,q.jsxs)(`button`,{type:`button`,className:`catalog-add-cart ${t?`is-added`:``}`,disabled:r<=0,onClick:()=>n(e),children:[t?(0,q.jsx)(Or,{size:16}):(0,q.jsx)(_a,{size:16}),r<=0?`Out of stock`:t?`Added`:`Add to cart`]})})]})]})}function ws(){let[e,t]=Cn(),{addToCart:n}=Ln(),r=e.get(`search`)||``,i=e.get(`category`)||``,[a,o]=(0,_.useState)([]),[s,c]=(0,_.useState)(!0),[l,u]=(0,_.useState)(``),[d,f]=(0,_.useState)(r),[p,m]=(0,_.useState)(i),[h,g]=(0,_.useState)(()=>({...bs,brand:e.get(`brand`)||``,technology:e.get(`technology`)||``,printerType:e.get(`printerType`)||``,format:e.get(`format`)||``,functionType:e.get(`functionType`)||``,availability:e.get(`availability`)||``,minPrice:e.get(`minPrice`)||``,maxPrice:e.get(`maxPrice`)||``})),[v,y]=(0,_.useState)(`newest`),[b,x]=(0,_.useState)(null),[S,C]=(0,_.useState)(!1),[w,T]=(0,_.useState)(0),E=(0,_.useRef)(null);(0,_.useEffect)(()=>{let e=!0;async function t(){try{c(!0),u(``);let t=await K(`/products`);e&&o(t.products||[])}catch(t){e&&u(t.message||`Unable to load products.`)}finally{e&&c(!1)}}return t(),()=>{e=!1}},[w]),(0,_.useEffect)(()=>f(r),[r]),(0,_.useEffect)(()=>m(i),[i]),(0,_.useEffect)(()=>{g({...bs,brand:e.get(`brand`)||``,technology:e.get(`technology`)||``,printerType:e.get(`printerType`)||``,format:e.get(`format`)||``,functionType:e.get(`functionType`)||``,availability:e.get(`availability`)||``,minPrice:e.get(`minPrice`)||``,maxPrice:e.get(`maxPrice`)||``})},[e]),(0,_.useEffect)(()=>{if(e.get(`view`)!==`brands`||e.get(`brand`))return;C(!0);let t=window.setTimeout(()=>{document.getElementById(`filter-brand`)?.focus()},80);return()=>window.clearTimeout(t)},[e]),(0,_.useEffect)(()=>()=>clearTimeout(E.current),[]),(0,_.useEffect)(()=>{if(!S)return;let e=window.matchMedia(`(min-width: 901px)`),t=()=>C(!1),n=e=>e.key===`Escape`&&t(),r=e=>e.matches&&t(),i=document.body.style.overflow;if(!e.matches)return document.body.style.overflow=`hidden`,window.addEventListener(`keydown`,n),e.addEventListener(`change`,r),()=>{document.body.style.overflow=i,window.removeEventListener(`keydown`,n),e.removeEventListener(`change`,r)}},[S]);let D=(0,_.useMemo)(()=>xs(a,`category`),[a]),O=(0,_.useMemo)(()=>xs(a,`brand`),[a]),k=(0,_.useMemo)(()=>{let e=d.trim().toLowerCase(),{brand:t,availability:n,minPrice:r,maxPrice:i}=h,o=(e,t)=>String(e||``).toLowerCase()===t.toLowerCase();return a.filter(a=>{let s=ps(a),c=Number(a.price||0),l=Number(a.stock_quantity||0)>0;return(!e||s.includes(e))&&(!p||o(a.category,p))&&(!t||o(a.brand,t))&&Object.keys(ys).every(e=>vs(a,e,h[e]))&&(n!==`in-stock`||l)&&(n!==`out-of-stock`||!l)&&(r===``||c>=Number(r))&&(i===``||c<=Number(i))}).sort({"price-low":(e,t)=>Number(e.price)-Number(t.price),"price-high":(e,t)=>Number(t.price)-Number(e.price),name:(e,t)=>String(e.name||``).localeCompare(String(t.name||``)),newest:(e,t)=>Number(t.id)-Number(e.id)}[v])},[a,d,p,h,v]);function A(n,r){let i=new URLSearchParams(e);r?i.set(n,r):i.delete(n),t(i,{replace:!0})}function j(n,r){g(e=>({...e,[n]:r}));let i=new URLSearchParams(e);r?i.set(n,r):i.delete(n),n===`brand`&&r&&i.delete(`view`),t(i,{replace:!0})}function M(e){m(e),A(`category`,e)}function N(){f(``),A(`search`,``)}function P(){f(``),m(``),g(bs),y(`newest`),t({})}function F(e){n(e),x(e.id),clearTimeout(E.current),E.current=setTimeout(()=>x(null),1800)}let ee=[];d&&ee.push([`search`,`Search: ${d}`,N]),p&&ee.push([`category`,p,()=>M(``)]),Object.entries(h).forEach(([e,t])=>{if(t===``)return;let n=t;ys[e]&&(n=ys[e].options[t][0]),e===`availability`&&(n=t===`in-stock`?`In stock`:`Out of stock`),e===`minPrice`&&(n=`Min ${fs(t)}`),e===`maxPrice`&&(n=`Max ${fs(t)}`),ee.push([e,n,()=>j(e,``)])});let te=ee.filter(([e])=>e!==`search`).length,I=(e,t,n,r,i,a)=>(0,q.jsxs)(`div`,{className:`filter-group`,children:[(0,q.jsx)(`label`,{htmlFor:e,children:t}),(0,q.jsxs)(`select`,{id:e,value:n,onChange:e=>r(e.target.value),children:[(0,q.jsx)(`option`,{value:``,children:i}),a.map(([e,t])=>(0,q.jsx)(`option`,{value:e,children:t},e))]})]});return(0,q.jsxs)(`div`,{className:`products-page`,children:[(0,q.jsx)(`style`,{children:ds}),(0,q.jsx)(oo,{}),(0,q.jsxs)(`main`,{className:`products-container`,children:[(0,q.jsxs)(`header`,{className:`products-heading`,children:[(0,q.jsx)(`h1`,{children:`Explore Products`}),(0,q.jsx)(`p`,{children:`Find printers, toners, cartridges and printing accessories.`}),(0,q.jsxs)(`form`,{className:`products-search`,role:`search`,onSubmit:e=>e.preventDefault(),children:[(0,q.jsx)(la,{size:19}),(0,q.jsx)(`input`,{value:d,onChange:e=>f(e.target.value),placeholder:`Search product, brand or model`,"aria-label":`Search products`,enterKeyHint:`search`}),d&&(0,q.jsx)(`button`,{type:`button`,className:`icon-button`,onClick:N,"aria-label":`Clear search`,children:(0,q.jsx)(Za,{size:17})})]})]}),(0,q.jsx)(`nav`,{className:`category-pills`,"aria-label":`Categories`,children:[``,...D].map(e=>{let t=e.toLowerCase()===p.toLowerCase();return(0,q.jsx)(`button`,{type:`button`,className:t?`selected`:``,"aria-pressed":t,onClick:()=>M(e),children:e||`All products`},e||`all`)})}),(0,q.jsxs)(`div`,{className:`products-layout`,children:[(0,q.jsx)(`div`,{className:`filter-backdrop ${S?`open`:``}`,onClick:()=>C(!1)}),(0,q.jsxs)(`aside`,{id:`product-filters`,className:`products-sidebar ${S?`open`:``}`,"aria-label":`Filters`,children:[(0,q.jsxs)(`div`,{className:`filter-heading`,children:[(0,q.jsxs)(`h2`,{children:[(0,q.jsx)(ya,{size:18}),`Filters`]}),(0,q.jsx)(`button`,{type:`button`,className:`icon-button close-filters`,onClick:()=>C(!1),"aria-label":`Close filters`,children:(0,q.jsx)(Za,{size:18})})]}),(0,q.jsxs)(`div`,{className:`filter-body`,children:[I(`filter-brand`,`Brand`,h.brand,e=>j(`brand`,e),`All brands`,O.map(e=>[e,e])),Object.entries(ys).map(([e,{label:t,all:n,options:r}])=>(0,q.jsx)(`div`,{children:I(`filter-${e}`,t,h[e],t=>j(e,t),n,Object.entries(r).map(([e,[t]])=>[e,t]))},e)),I(`filter-stock`,`Availability`,h.availability,e=>j(`availability`,e),`All products`,[[`in-stock`,`In stock`],[`out-of-stock`,`Out of stock`]]),(0,q.jsxs)(`div`,{className:`filter-group`,children:[(0,q.jsx)(`label`,{htmlFor:`filter-min`,children:`Price range`}),(0,q.jsxs)(`div`,{className:`price-inputs`,children:[(0,q.jsx)(`input`,{id:`filter-min`,type:`number`,inputMode:`numeric`,min:`0`,placeholder:`Min ₹`,value:h.minPrice,onChange:e=>j(`minPrice`,e.target.value)}),(0,q.jsx)(`input`,{type:`number`,inputMode:`numeric`,min:`0`,placeholder:`Max ₹`,"aria-label":`Maximum price`,value:h.maxPrice,onChange:e=>j(`maxPrice`,e.target.value)})]})]})]}),(0,q.jsxs)(`div`,{className:`filter-footer`,children:[(0,q.jsxs)(`button`,{type:`button`,className:`reset-button`,onClick:P,children:[(0,q.jsx)(ta,{size:15}),`Reset`]}),(0,q.jsxs)(`button`,{type:`button`,className:`apply-button`,onClick:()=>C(!1),children:[`Show `,k.length,` results`]})]})]}),(0,q.jsxs)(`section`,{className:`products-results`,children:[(0,q.jsxs)(`div`,{className:`products-toolbar`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`h2`,{children:p||`All products`}),(0,q.jsx)(`p`,{"aria-live":`polite`,children:s?`Loading…`:`Showing ${k.length} of ${a.length} products`})]}),(0,q.jsxs)(`div`,{className:`toolbar-actions`,children:[(0,q.jsxs)(`button`,{type:`button`,className:`filter-toggle`,"aria-expanded":S,"aria-controls":`product-filters`,onClick:()=>C(!0),children:[(0,q.jsx)(ya,{size:17}),`Filters`,te>0&&` (${te})`]}),(0,q.jsx)(`div`,{className:`products-sort`,children:(0,q.jsxs)(`select`,{value:v,onChange:e=>y(e.target.value),"aria-label":`Sort products`,children:[(0,q.jsx)(`option`,{value:`newest`,children:`Newest first`}),(0,q.jsx)(`option`,{value:`price-low`,children:`Price: Low to High`}),(0,q.jsx)(`option`,{value:`price-high`,children:`Price: High to Low`}),(0,q.jsx)(`option`,{value:`name`,children:`Name: A to Z`})]})})]})]}),ee.length>0&&(0,q.jsxs)(`div`,{className:`active-filters`,children:[ee.map(([e,t,n])=>(0,q.jsxs)(`button`,{type:`button`,onClick:n,"aria-label":`Remove filter ${t}`,children:[t,` `,(0,q.jsx)(Za,{size:14})]},e)),(0,q.jsx)(`button`,{type:`button`,className:`clear-all`,onClick:P,children:`Clear all`})]}),s?(0,q.jsx)(`div`,{className:`products-grid`,"aria-hidden":`true`,children:Array.from({length:6},(e,t)=>(0,q.jsx)(`div`,{className:`skeleton-card`},t))}):l?(0,q.jsxs)(`div`,{className:`products-state`,role:`alert`,children:[(0,q.jsx)(`p`,{children:l}),(0,q.jsx)(`button`,{type:`button`,onClick:()=>T(e=>e+1),children:`Try again`})]}):k.length===0?(0,q.jsxs)(`div`,{className:`products-state`,children:[(0,q.jsx)(Hi,{size:42}),(0,q.jsx)(`h3`,{children:`No products found`}),(0,q.jsx)(`p`,{children:`Try changing your search or filters.`}),(0,q.jsx)(`button`,{type:`button`,onClick:P,children:`Clear filters`})]}):(0,q.jsx)(`div`,{className:`products-grid`,children:k.map(e=>(0,q.jsx)(Cs,{product:e,added:b===e.id,onAdd:F},e.id))})]})]})]}),(0,q.jsx)(ls,{})]})}var Ts=null,Es=`
.vi-loader {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 22px;
  min-height: 320px;
  padding: 32px 16px;
  text-align: center;
  font-family: "DM Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
}
.vi-loader.full {
  position: fixed;
  inset: 0;
  z-index: 9999;
  min-height: 100vh;
  background: radial-gradient(700px 420px at 50% 40%, rgba(225, 29, 46, 0.09), transparent 70%), #fffafa;
}

/* Logo with spinning rings */
.vi-mark { position: relative; width: 132px; height: 132px; display: grid; place-items: center; }
.vi-ring { position: absolute; inset: 0; border-radius: 50%; border: 4px solid #ffffff; border-top-color: #e11d2e; animation: vi-spin 1.1s linear infinite; }
.vi-ring.two { inset: 11px; border-width: 3px; border-top-color: transparent; border-bottom-color: #7a0b14; animation-duration: 1.6s; animation-direction: reverse; }
.vi-logo {
  width: 82px;
  height: 82px;
  display: grid;
  place-items: center;
  overflow: hidden;
  border-radius: 24px;
  animation: vi-pulse 1.8s ease-in-out infinite;
}
.vi-logo img { width: 100%; height: 100%; object-fit: contain; }
.vi-logo.placeholder {
  background: linear-gradient(135deg, #e11d2e, #b3121f 55%, #7a0b14);
  color: #fff;
  font-size: 13px;
  font-weight: 800;
  letter-spacing: .12em;
  box-shadow: 0 18px 30px -14px rgba(179, 18, 31, .85);
}

/* Brand text: letters rise one by one */
.vi-name { display: flex; flex-wrap: wrap; justify-content: center; gap: 0 .35em; font-size: clamp(24px, 6vw, 34px); font-weight: 800; letter-spacing: -.02em; line-height: 1.2; }
.vi-word { display: inline-flex; color: #3b1f23; }
.vi-word:first-child { color: #e11d2e; }
.vi-word span { display: inline-block; animation: vi-wave 1.8s ease-in-out infinite; }

/* Progress bar */
.vi-bar { width: 190px; height: 5px; overflow: hidden; border-radius: 999px; background: #ffffff; }
.vi-bar i { display: block; width: 40%; height: 100%; border-radius: inherit; background: linear-gradient(90deg, #e11d2e, #7a0b14); animation: vi-slide 1.4s ease-in-out infinite; }
.vi-text { margin: 0; color: #7c5b5f; font-size: 14.5px; font-weight: 600; }

@keyframes vi-spin { to { transform: rotate(360deg); } }
@keyframes vi-pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(.9); } }
@keyframes vi-wave { 0%, 60%, 100% { transform: translateY(0); } 30% { transform: translateY(-8px); } }
@keyframes vi-slide { from { transform: translateX(-100%); } to { transform: translateX(250%); } }

@media (prefers-reduced-motion: reduce) {
  .vi-loader * { animation: none !important; }
  .vi-bar i { width: 100%; }
}
`;function Ds({logo:e=Ts,text:t=`Loading…`,fullScreen:n=!1}){let r=0;return(0,q.jsxs)(`div`,{className:`vi-loader ${n?`full`:``}`,role:`status`,"aria-live":`polite`,children:[(0,q.jsx)(`style`,{children:Es}),(0,q.jsxs)(`div`,{className:`vi-mark`,"aria-hidden":`true`,children:[(0,q.jsx)(`div`,{className:`vi-ring`}),(0,q.jsx)(`div`,{className:`vi-ring two`}),(0,q.jsx)(`div`,{className:`vi-logo ${e?``:`placeholder`}`,children:e?(0,q.jsx)(`img`,{src:e,alt:``}):`LOGO`})]}),(0,q.jsx)(`div`,{className:`vi-name`,"aria-label":`Vibrant Infotech`,children:[`Vibrant`,`Infotech`].map(e=>(0,q.jsx)(`span`,{className:`vi-word`,"aria-hidden":`true`,children:e.split(``).map(e=>{let t=r++*.07;return(0,q.jsx)(`span`,{style:{animationDelay:`${t}s`},children:e},t)})},e))}),(0,q.jsx)(`div`,{className:`vi-bar`,"aria-hidden":`true`,children:(0,q.jsx)(`i`,{})}),t&&(0,q.jsx)(`p`,{className:`vi-text`,children:t})]})}var Os=`
.product-detail-page {
  --red-1: #e11d2e;
  --red-2: #b3121f;
  --red-3: #7a0b14;
  --red-soft: #ffffff;
  --red-line: #f3d3d6;
  --ink: #3b1f23;
  --muted: #7c5b5f;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  min-height: 100vh;
  background: radial-gradient(900px 420px at 100% -80px, rgba(225, 29, 46, 0.07), transparent 70%), #fffafa;
  color: var(--ink);
  font-family: "DM Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
  font-size: 15px;
}
.product-detail-page *,
.product-detail-page *::before,
.product-detail-page *::after {
  box-sizing: border-box;
}
.product-detail-page .pd-container {
  display: block;
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  padding: 30px 24px 70px;
}

/* ---------- Breadcrumb ---------- */
.product-detail-page .pd-breadcrumb {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
  padding: 13px 20px;
  background: #ffffff;
  border: 1px solid var(--red-line);
  border-radius: 16px;
  color: var(--muted);
  font-size: 13.5px;
  overflow-wrap: anywhere;
  animation: pd-rise 0.6s var(--ease) both;
}
.product-detail-page .pd-breadcrumb a {
  color: var(--red-1);
  font-weight: 700;
  text-decoration: none;
  transition: color 0.25s ease;
}
.product-detail-page .pd-breadcrumb a:hover {
  color: var(--red-3);
  text-decoration: underline;
}
.product-detail-page .pd-breadcrumb strong {
  color: var(--red-3);
}

/* ---------- Main overview ---------- */
.product-detail-page .pd-main {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 44px;
  align-items: start;
  padding: 32px;
  background: #ffffff;
  border: 1px solid var(--red-line);
  border-radius: 24px;
  box-shadow: 0 26px 44px -36px rgba(122, 11, 20, 0.55);
  animation: pd-rise 0.8s var(--ease) 0.05s both;
}
.product-detail-page .pd-gallery {
  position: sticky;
  top: 24px;
  animation: pd-slide-right 0.9s var(--ease) 0.15s both;
}
.product-detail-page .pd-main-image {
  position: relative;
  min-height: 430px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: radial-gradient(circle at 50% 40%, #ffffff 40%, #fff1f2 100%);
  border: 1px solid #f7e1e3;
  border-radius: 20px;
}
.product-detail-page .pd-main-image img {
  width: 100%;
  height: 430px;
  object-fit: contain;
  padding: 14px;
  transition: transform 0.8s var(--ease);
}
.product-detail-page .pd-main-image:hover img {
  transform: scale(1.06);
}
.product-detail-page .pd-image-fallback {
  display: none;
  min-height: 300px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
  color: #d49aa0;
}

/* ---------- Info column (staggered) ---------- */
.product-detail-page .pd-product-info > * {
  opacity: 0;
  animation: pd-rise 0.7s var(--ease) forwards;
}
.product-detail-page .pd-product-info > *:nth-child(1) { animation-delay: 0.20s; }
.product-detail-page .pd-product-info > *:nth-child(2) { animation-delay: 0.27s; }
.product-detail-page .pd-product-info > *:nth-child(3) { animation-delay: 0.34s; }
.product-detail-page .pd-product-info > *:nth-child(4) { animation-delay: 0.41s; }
.product-detail-page .pd-product-info > *:nth-child(5) { animation-delay: 0.48s; }
.product-detail-page .pd-product-info > *:nth-child(6) { animation-delay: 0.55s; }
.product-detail-page .pd-product-info > *:nth-child(7) { animation-delay: 0.62s; }
.product-detail-page .pd-product-info > *:nth-child(8) { animation-delay: 0.69s; }
.product-detail-page .pd-product-info > *:nth-child(n+9) { animation-delay: 0.76s; }

.product-detail-page .pd-product-category {
  display: inline-block;
  padding: 6px 14px;
  border-radius: 999px;
  color: var(--red-2);
  background: var(--red-soft);
  border: 1px solid #f7c9ce;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}
.product-detail-page .pd-product-info h1 {
  margin: 14px 0 12px;
  color: var(--red-3);
  font-size: clamp(27px, 3vw, 38px);
  line-height: 1.15;
  font-weight: 800;
  letter-spacing: -0.03em;
}
.product-detail-page .pd-brand-model {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  color: var(--muted);
  font-size: 14px;
}
.product-detail-page .pd-brand-model strong {
  color: var(--red-2);
}
.product-detail-page .pd-sku {
  margin: 12px 0 0;
  color: #a98d91;
  font-size: 13px;
}

/* price: same red banner as the dashboard header */
.product-detail-page .pd-price-block {
  position: relative;
  overflow: hidden;
  margin: 22px 0 16px;
  padding: 22px 24px;
  color: #ffffff;
  background: linear-gradient(135deg, var(--red-1) 0%, var(--red-2) 55%, var(--red-3) 100%);
  border-radius: 20px;
  box-shadow: 0 28px 44px -30px rgba(122, 11, 20, 0.85);
}
.product-detail-page .pd-price-block::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.08) 1px, transparent 1px);
  background-size: 40px 40px;
  -webkit-mask-image: radial-gradient(ellipse at 90% 50%, #000 0%, transparent 70%);
  mask-image: radial-gradient(ellipse at 90% 50%, #000 0%, transparent 70%);
  pointer-events: none;
}
.product-detail-page .pd-price-block > * {
  position: relative;
}
.product-detail-page .pd-price-row {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 6px 14px;
}
.product-detail-page .pd-price {
  font-size: 38px;
  font-weight: 800;
  letter-spacing: -0.03em;
}
.product-detail-page .pd-mrp {
  font-size: 15px;
  opacity: 0.8;
}
.product-detail-page .pd-mrp span {
  text-decoration: line-through;
}
.product-detail-page .pd-off {
  padding: 5px 11px;
  border-radius: 999px;
  background: #ffffff;
  color: var(--red-2);
  font-size: 12.5px;
  font-weight: 800;
}
.product-detail-page .pd-price-block small {
  display: block;
  margin-top: 7px;
  opacity: 0.85;
}

/* stock */
.product-detail-page .pd-stock {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin: 8px 0 12px;
  padding: 8px 14px;
  border-radius: 999px;
  font-size: 13.5px;
  font-weight: 700;
}
.product-detail-page .pd-stock.available {
  color: var(--red-2);
  background: var(--red-soft);
  border: 1px solid #f7c9ce;
}
.product-detail-page .pd-stock.available svg {
  animation: pd-pulse 2s ease-in-out infinite;
}
.product-detail-page .pd-stock.unavailable {
  color: #8f7e80;
  background: #f4eeee;
  border: 1px solid #e6dcdc;
}

.product-detail-page .pd-description {
  margin-top: 16px;
  padding-top: 20px;
  border-top: 1px dashed #f0c4c8;
}
.product-detail-page .pd-description h3 {
  margin: 0 0 10px;
  color: var(--red-2);
  font-size: 16px;
  font-weight: 800;
}
.product-detail-page .pd-description p {
  margin: 0;
  color: var(--muted);
  font-size: 14px;
  line-height: 1.8;
  white-space: pre-line;
}

/* highlights */
.product-detail-page .pd-highlights {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 12px;
  margin: 24px 0;
}
.product-detail-page .pd-highlights > div {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  padding: 16px;
  color: var(--red-1);
  background: #ffffff;
  border: 1px solid #f7e1e3;
  border-radius: 14px;
  transition: transform 0.35s var(--ease), border-color 0.3s ease,
    background 0.3s ease, box-shadow 0.35s var(--ease);
}
.product-detail-page .pd-highlights > div:hover {
  transform: translateY(-4px);
  background: #fff6f6;
  border-color: #f0b8bd;
  box-shadow: 0 14px 26px -20px rgba(179, 18, 31, 0.7);
}
.product-detail-page .pd-highlights > div > svg {
  flex: none;
  padding: 9px;
  box-sizing: content-box;
  border-radius: 12px;
  background: var(--red-soft);
}
.product-detail-page .pd-highlights span {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.product-detail-page .pd-highlights strong {
  color: var(--red-2);
  font-size: 13.5px;
}
.product-detail-page .pd-highlights small {
  color: var(--muted);
  font-size: 12px;
}

/* ---------- Buttons ---------- */
.product-detail-page .pd-action-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 20px;
}
.product-detail-page .pd-primary-btn,
.product-detail-page .pd-add-cart-btn {
  position: relative;
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  padding: 14px 24px;
  border: 0;
  border-radius: 14px;
  background: linear-gradient(135deg, var(--red-1), var(--red-2));
  color: #ffffff;
  font-family: inherit;
  font-size: 14px;
  font-weight: 750;
  text-decoration: none;
  cursor: pointer;
  box-shadow: 0 14px 26px -14px rgba(179, 18, 31, 0.95);
  transition: transform 0.3s var(--ease), box-shadow 0.3s ease,
    background 0.3s ease, color 0.3s ease;
}
.product-detail-page .pd-add-cart-btn::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(110deg, transparent 30%, rgba(255, 255, 255, 0.4) 50%, transparent 70%);
  transform: translateX(-120%);
  animation: pd-sheen 4.5s ease-in-out infinite 1.5s;
}
.product-detail-page .pd-add-cart-btn:hover:not(:disabled),
.product-detail-page .pd-primary-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 20px 32px -14px rgba(179, 18, 31, 1);
}
.product-detail-page .pd-add-cart-btn:active:not(:disabled),
.product-detail-page .pd-primary-btn:active {
  transform: scale(0.97);
}
.product-detail-page .pd-add-cart-btn.is-added {
  color: var(--red-2);
  background: #ffffff;
  box-shadow: inset 0 0 0 2px var(--red-1);
}
.product-detail-page .pd-add-cart-btn.is-added svg {
  animation: pd-pop 0.5s var(--ease);
}
.product-detail-page .pd-add-cart-btn:disabled {
  background: #d9c9cb;
  box-shadow: none;
  cursor: not-allowed;
}
.product-detail-page .pd-add-cart-btn:disabled::after {
  display: none;
}
/* "Continue shopping" = secondary outline style */
.product-detail-page .pd-action-buttons .pd-primary-btn {
  color: var(--red-2);
  background: #ffffff;
  border: 1.5px solid #f0b8bd;
  box-shadow: none;
}
.product-detail-page .pd-action-buttons .pd-primary-btn:hover {
  color: #ffffff;
  background: var(--red-1);
  border-color: var(--red-1);
  box-shadow: 0 16px 28px -14px rgba(179, 18, 31, 0.95);
}
.product-detail-page .pd-action-buttons .pd-primary-btn svg {
  transition: transform 0.35s var(--ease);
}
.product-detail-page .pd-action-buttons .pd-primary-btn:hover svg {
  transform: translateX(-4px);
}

/* ---------- Section headings ---------- */
.product-detail-page .pd-specifications,
.product-detail-page .pd-related {
  margin-top: 65px;
}
.product-detail-page .pd-section-heading {
  margin-bottom: 25px;
}
.product-detail-page .pd-eyebrow {
  display: inline-block;
  padding: 6px 14px;
  border-radius: 999px;
  color: var(--red-2);
  background: var(--red-soft);
  border: 1px solid #f7c9ce;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.14em;
}
.product-detail-page .pd-section-heading h2 {
  margin: 14px 0 8px;
  color: var(--red-3);
  font-size: clamp(1.6rem, 3vw, 2.2rem);
  line-height: 1.1;
  font-weight: 800;
  letter-spacing: -0.03em;
}
.product-detail-page .pd-section-heading h2::after {
  content: "";
  display: block;
  width: 64px;
  height: 4px;
  margin-top: 10px;
  border-radius: 4px;
  background: linear-gradient(90deg, var(--red-1), #ff6b76);
}
.product-detail-page .pd-section-heading p {
  margin: 0;
  color: var(--muted);
  font-size: 14.5px;
}

/* ---------- Specs ---------- */
.product-detail-page .pd-spec-sections {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px;
}
.product-detail-page .pd-spec-card {
  position: relative;
  overflow: hidden;
  padding: 22px;
  background: #ffffff;
  border: 1px solid var(--red-line);
  border-radius: 20px;
  box-shadow: 0 16px 34px -28px rgba(179, 18, 31, 0.55);
  translate: 0 0;
  opacity: 0;
  animation: pd-rise 0.7s var(--ease) forwards;
  transition: translate 0.45s var(--ease), box-shadow 0.45s var(--ease), border-color 0.3s ease;
}
.product-detail-page .pd-spec-card::before {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 5px;
  background: linear-gradient(180deg, var(--red-1), var(--red-3));
}
.product-detail-page .pd-spec-card:nth-child(1) { animation-delay: 0.10s; }
.product-detail-page .pd-spec-card:nth-child(2) { animation-delay: 0.18s; }
.product-detail-page .pd-spec-card:nth-child(3) { animation-delay: 0.26s; }
.product-detail-page .pd-spec-card:nth-child(n+4) { animation-delay: 0.34s; }
.product-detail-page .pd-spec-card:hover {
  translate: 0 -4px;
  border-color: #f0b8bd;
  box-shadow: 0 26px 42px -28px rgba(179, 18, 31, 0.7);
}
.product-detail-page .pd-spec-card h3 {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 14px;
  color: var(--red-2);
  font-size: 16px;
  font-weight: 800;
}
.product-detail-page .pd-spec-card h3 svg {
  padding: 7px;
  box-sizing: content-box;
  border-radius: 10px;
  color: var(--red-1);
  background: var(--red-soft);
}
.product-detail-page .pd-spec-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
  padding: 12px 8px;
  border-top: 1px solid #f7e1e3;
  font-size: 13px;
  border-radius: 8px;
  transition: background 0.25s ease;
}
.product-detail-page .pd-spec-row:hover {
  background: #fff6f6;
}
.product-detail-page .pd-spec-label {
  color: var(--muted);
}
.product-detail-page .pd-spec-value {
  color: var(--red-3);
  font-weight: 650;
  overflow-wrap: anywhere;
}

/* ---------- Related ---------- */
.product-detail-page .pd-related-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 18px;
}
.product-detail-page .pd-related-card {
  position: relative;
  display: block;
  overflow: hidden;
  background: #ffffff;
  border: 1px solid var(--red-line);
  border-radius: 20px;
  box-shadow: 0 14px 30px -24px rgba(179, 18, 31, 0.5);
  color: inherit;
  text-decoration: none;
  translate: 0 0;
  opacity: 0;
  animation: pd-rise 0.7s var(--ease) forwards;
  transition: translate 0.45s var(--ease), box-shadow 0.45s var(--ease), border-color 0.3s ease;
}
.product-detail-page .pd-related-card:nth-child(1) { animation-delay: 0.05s; }
.product-detail-page .pd-related-card:nth-child(2) { animation-delay: 0.12s; }
.product-detail-page .pd-related-card:nth-child(3) { animation-delay: 0.19s; }
.product-detail-page .pd-related-card:nth-child(4) { animation-delay: 0.26s; }
.product-detail-page .pd-related-card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 2;
  height: 3px;
  background: linear-gradient(90deg, var(--red-2), var(--red-1), #ff6b76);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.55s var(--ease);
}
.product-detail-page .pd-related-card:hover {
  translate: 0 -6px;
  border-color: #f0b8bd;
  box-shadow: 0 28px 44px -24px rgba(179, 18, 31, 0.65);
}
.product-detail-page .pd-related-card:hover::before {
  transform: scaleX(1);
}
.product-detail-page .pd-related-card img {
  display: block;
  width: 100%;
  height: 180px;
  padding: 12px;
  object-fit: contain;
  transition: transform 0.7s var(--ease);
}
.product-detail-page .pd-related-card:hover img {
  transform: scale(1.07);
}
.product-detail-page .pd-related-card > div:last-child {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 14px;
  background: #fff6f6;
  border-top: 1px dashed #f0c4c8;
}
.product-detail-page .pd-related-card strong {
  color: var(--red-3);
  font-size: 13.5px;
  line-height: 1.4;
}
.product-detail-page .pd-related-card > div:last-child span {
  color: var(--red-1);
  font-size: 17px;
  font-weight: 800;
}

/* ---------- States ---------- */
.product-detail-page .pd-state {
  min-height: 60vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
  color: var(--muted);
  text-align: center;
  animation: pd-rise 0.6s var(--ease) both;
}
.product-detail-page .pd-error svg {
  color: var(--red-1);
}
.product-detail-page .pd-state h2 {
  margin: 0;
  color: var(--red-2);
}
.product-detail-page .pd-state p {
  margin: 0;
  font-size: 14px;
}
/* ---------- Footer ---------- */
.product-detail-page .pd-footer {
  padding: 32px 20px;
  text-align: center;
  background: #ffffff;
  border-top: 1px solid var(--red-line);
}
.product-detail-page .pd-footer a {
  color: var(--red-3);
  font-size: 20px;
  font-weight: 900;
  letter-spacing: -0.5px;
  text-decoration: none;
}
.product-detail-page .pd-footer a span {
  color: var(--red-1);
}
.product-detail-page .pd-footer p {
  margin: 8px 0 0;
  color: var(--muted);
  font-size: 13px;
}

/* ---------- Refinements ---------- */
.product-detail-page .pd-product-info { min-width: 0; overflow-wrap: anywhere; }
.product-detail-page .pd-gallery { top: var(--nav-offset, 140px); }
.product-detail-page .pd-price-block { margin: 18px 0 4px; }
.product-detail-page .pd-stock { margin: 10px 0 0; }
.product-detail-page .pd-action-buttons { margin-top: 14px; }
.product-detail-page .pd-action-buttons > * { flex: 1 1 200px; min-height: 50px; }
.product-detail-page .pd-policy { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 16px; }
.product-detail-page .pd-policy-item {
  padding: 8px 12px;
  border: 1px dashed #eba5ab;
  border-radius: 10px;
  background: #fff9f9;
  color: var(--red-3);
  font-size: 12.5px;
  font-weight: 600;
}
.product-detail-page .pd-highlights { grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr)); margin: 16px 0; }
.product-detail-page .pd-related-card { display: flex; flex-direction: column; }
.product-detail-page .pd-related-media {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 180px;
  overflow: hidden;
  color: #d49aa0;
}
.product-detail-page .pd-related-media img { position: absolute; inset: 0; height: 100%; background: #ffffff; }
.product-detail-page .pd-related-card > div:last-child { flex: 1; justify-content: space-between; }
.product-detail-page .pd-buy-bar { display: none; }

/* ---------- Keyframes ---------- */
@keyframes pd-rise {
  from { opacity: 0; transform: translateY(22px); }
  to   { opacity: 1; transform: none; }
}
@keyframes pd-slide-right {
  from { opacity: 0; transform: translateX(-30px) scale(0.97); }
  to   { opacity: 1; transform: none; }
}
@keyframes pd-sheen {
  0%, 60% { transform: translateX(-120%); }
  100%    { transform: translateX(120%); }
}
@keyframes pd-pulse {
  0%, 100% { opacity: 1; }
  50%      { opacity: 0.45; }
}
@keyframes pd-pop {
  0%   { transform: scale(0.4); }
  60%  { transform: scale(1.3); }
  100% { transform: scale(1); }
}
/* ---------- Focus ---------- */
.product-detail-page a:focus-visible,
.product-detail-page button:focus-visible {
  outline: 2px solid var(--red-1);
  outline-offset: 3px;
}

/* ---------- Responsive ---------- */
@media (max-width: 850px) {
  .product-detail-page .pd-gallery {
    position: static;
  }
  .product-detail-page .pd-main {
    grid-template-columns: 1fr;
    gap: 30px;
    padding: 20px;
  }
  .product-detail-page .pd-main-image,
  .product-detail-page .pd-main-image img {
    min-height: 300px;
    height: 300px;
  }
  .product-detail-page .pd-related-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 600px) {
  .product-detail-page .pd-container {
    padding: 20px 14px 45px;
  }
  .product-detail-page .pd-spec-sections {
    grid-template-columns: 1fr;
  }
  .product-detail-page .pd-product-info h1 {
    font-size: 27px;
  }
  .product-detail-page .pd-price {
    font-size: 30px;
  }
  .product-detail-page .pd-spec-row {
    grid-template-columns: 0.9fr 1.1fr;
  }
  .product-detail-page .pd-related-grid {
    grid-template-columns: 1fr 1fr;
    gap: 10px;
  }
  .product-detail-page .pd-related-card img {
    height: 135px;
  }
  .product-detail-page .pd-action-buttons {
    flex-direction: column;
  }
  .product-detail-page .pd-action-buttons > * {
    width: 100%;
  }
}

/* Phones: compact layout with a buy bar fixed to the bottom */
@media (max-width: 600px) {
  .product-detail-page { padding-bottom: calc(76px + env(safe-area-inset-bottom)); }
  .product-detail-page .pd-container { padding: 12px 10px 40px; }
  .product-detail-page .pd-breadcrumb {
    flex-wrap: nowrap;
    gap: 7px;
    margin-bottom: 12px;
    padding: 10px 14px;
    white-space: nowrap;
    font-size: 12.5px;
  }
  .product-detail-page .pd-breadcrumb strong { min-width: 0; overflow: hidden; text-overflow: ellipsis; }
  .product-detail-page .pd-main { padding: 12px; gap: 18px; border-radius: 18px; }
  .product-detail-page .pd-main-image,
  .product-detail-page .pd-main-image img { min-height: 0; height: min(78vw, 320px); }
  .product-detail-page .pd-product-info h1 { font-size: 23px; margin: 10px 0 8px; }
  .product-detail-page .pd-price-block { padding: 16px 18px; border-radius: 16px; }
  .product-detail-page .pd-highlights { grid-template-columns: 1fr; gap: 8px; }
  .product-detail-page .pd-highlights > div { flex-direction: row; align-items: center; padding: 12px; }
  .product-detail-page .pd-action-buttons > * { flex: none; }
  .product-detail-page .pd-action-buttons .pd-add-cart-btn { display: none; }
  .product-detail-page .pd-specifications,
  .product-detail-page .pd-related { margin-top: 36px; }
  .product-detail-page .pd-spec-card { padding: 16px 14px 12px 18px; }
  .product-detail-page .pd-related-media { height: 135px; }
  /* room for the buy bar below the footer */
  .product-detail-page .pd-footer { padding: 24px 16px; }
  .product-detail-page .pd-buy-bar {
    position: fixed;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 900;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
    padding: 10px 14px calc(10px + env(safe-area-inset-bottom));
    background: #ffffff;
    border-top: 1px solid var(--red-line);
    box-shadow: 0 -12px 28px -20px rgba(122, 11, 20, 0.55);
  }
  .product-detail-page .pd-buy-bar > div { display: flex; flex-direction: column; min-width: 0; }
  .product-detail-page .pd-buy-bar strong { color: var(--red-3); font-size: 19px; }
  .product-detail-page .pd-buy-bar small { color: var(--muted); font-size: 12px; }
  .product-detail-page .pd-buy-bar button { flex: 1; max-width: 220px; min-height: 48px; padding: 0 16px; }
}

@media (prefers-reduced-motion: reduce) {
  .product-detail-page *,
  .product-detail-page *::before,
  .product-detail-page *::after {
    animation: none !important;
    transition: none !important;
  }
  .product-detail-page .pd-product-info > *,
  .product-detail-page .pd-spec-card,
  .product-detail-page .pd-related-card {
    opacity: 1;
  }
}
`,ks=e=>`₹${Number(e||0).toLocaleString(`en-IN`,{maximumFractionDigits:2})}`;function As(e){if(!e)return[];let t=e;if(typeof t==`string`)try{t=JSON.parse(t)}catch{return[]}return(Array.isArray(t)?t:Array.isArray(t.sections)?t.sections:[]).filter(e=>e&&typeof e==`object`).map((e,t)=>({title:String(e.title||`Specifications ${t+1}`),fields:Array.isArray(e.fields)?e.fields.filter(e=>e&&typeof e==`object`&&String(e.label||``).trim()):[]})).filter(e=>e.fields.length>0)}function js(e){let t=e.value;return e.type===`checkbox`?t===!0||t===`true`||t===1?`Yes`:`No`:Array.isArray(t)?t.join(`, `):t==null||t===``?`—`:String(t)}function Ms(){let{id:e}=ot(),{addToCart:t}=Ln(),[n,r]=(0,_.useState)(null),[i,a]=(0,_.useState)([]),[o,s]=(0,_.useState)(null),[c,l]=(0,_.useState)([]),[u,d]=(0,_.useState)(!0),[f,p]=(0,_.useState)(``),[m,h]=(0,_.useState)(!1),g=(0,_.useRef)(null);(0,_.useEffect)(()=>()=>clearTimeout(g.current),[]);function v(){n&&(t(n),h(!0),clearTimeout(g.current),g.current=setTimeout(()=>{h(!1)},2e3))}if((0,_.useEffect)(()=>{let t=!0;async function n(){try{d(!0),p(``),l([]),h(!1),window.scrollTo(0,0);let n=await K(`/products/${e}`);if(!n.product)throw Error(`Product not found`);if(!t)return;r(n.product),a([]),s(null);let i=await K(`/products/${e}/images`).catch(()=>({images:[]}));t&&a(i.images||[]);let o=await K(`/products`).catch(()=>({}));if(t){let t=(o.products||[]).filter(t=>String(t.id)!==String(e)&&(t.category===n.product.category||!n.product.category)).slice(0,4);l(t)}}catch(e){t&&p(e.message||`Unable to load product.`)}finally{t&&d(!1)}}return n(),()=>{t=!1}},[e]),u)return(0,q.jsxs)(`div`,{className:`product-detail-page`,children:[(0,q.jsx)(`style`,{children:Os}),(0,q.jsx)(oo,{}),(0,q.jsx)(Ds,{text:`Loading product details...`})]});if(f||!n)return(0,q.jsxs)(`div`,{className:`product-detail-page`,children:[(0,q.jsx)(`style`,{children:Os}),(0,q.jsx)(oo,{}),(0,q.jsxs)(`div`,{className:`pd-state pd-error`,children:[(0,q.jsx)(Br,{size:38}),(0,q.jsx)(`h2`,{children:`Product not available`}),(0,q.jsx)(`p`,{children:f||`We couldn't find this product.`}),(0,q.jsx)(G,{to:`/`,className:`pd-primary-btn`,children:`Return to store`})]})]});let y=As(n.specifications),b=`${An}/products/${n.id}/image`,x=Number(n.stock_quantity||0)>0,S=Number(n.mrp)>Number(n.price)?Math.round((1-Number(n.price)/Number(n.mrp))*100):0;return(0,q.jsxs)(`div`,{className:`product-detail-page`,children:[(0,q.jsx)(`style`,{children:Os}),(0,q.jsx)(oo,{}),(0,q.jsxs)(`main`,{className:`pd-container`,children:[(0,q.jsxs)(`div`,{className:`pd-breadcrumb`,children:[(0,q.jsx)(G,{to:`/`,children:`Home`}),(0,q.jsx)(`span`,{children:`/`}),(0,q.jsx)(G,{to:n.category?`/products?category=${encodeURIComponent(n.category)}`:`/products`,children:n.category||`Products`}),(0,q.jsx)(`span`,{children:`/`}),(0,q.jsx)(`strong`,{children:n.name})]}),(0,q.jsxs)(`section`,{className:`pd-main`,children:[(0,q.jsxs)(`div`,{className:`pd-gallery`,children:[(0,q.jsxs)(`div`,{className:`pd-main-image`,children:[i.length>0?(0,q.jsx)(`img`,{src:`${An}/products/${n.id}/images/${o||i[0].id}`,alt:n.name,onError:e=>{e.currentTarget.style.display=`none`,e.currentTarget.nextSibling.style.display=`flex`}}):n.image_type?(0,q.jsx)(`img`,{src:b,alt:n.name,onError:e=>{e.currentTarget.style.display=`none`,e.currentTarget.nextSibling.style.display=`flex`}}):null,(0,q.jsxs)(`div`,{className:`pd-image-fallback`,style:i.length>0||n.image_type?void 0:{display:`flex`},children:[(0,q.jsx)(gi,{size:45}),(0,q.jsx)(`span`,{children:`Image unavailable`})]})]}),i.length>1&&(0,q.jsx)(`div`,{className:`pd-gallery-thumbnails`,style:{display:`flex`,gap:10,flexWrap:`wrap`,marginTop:14},children:i.map(e=>(0,q.jsx)(`button`,{type:`button`,onClick:()=>s(e.id),"aria-label":`View product image ${e.display_order}`,style:{width:76,height:76,padding:4,borderRadius:9,border:String(o||i[0].id)===String(e.id)?`2px solid #e11d2e`:`1px solid #ddd`,background:`#fff`,cursor:`pointer`},children:(0,q.jsx)(`img`,{src:`/api/products/${n.id}/images/${e.id}`,alt:`${n.name} image ${e.display_order}`,style:{width:`100%`,height:`100%`,objectFit:`contain`}})},e.id))})]}),(0,q.jsxs)(`div`,{className:`pd-product-info`,children:[(0,q.jsx)(`div`,{className:`pd-product-category`,children:n.category||`Printer Product`}),(0,q.jsx)(`h1`,{children:n.name}),(n.brand||n.model)&&(0,q.jsxs)(`div`,{className:`pd-brand-model`,children:[n.brand&&(0,q.jsxs)(`span`,{children:[`Brand: `,(0,q.jsx)(`strong`,{children:n.brand})]}),n.model&&(0,q.jsxs)(`span`,{children:[`Model: `,(0,q.jsx)(`strong`,{children:n.model})]})]}),n.sku&&(0,q.jsxs)(`p`,{className:`pd-sku`,children:[`SKU: `,n.sku]}),(0,q.jsxs)(`div`,{className:`pd-price-block`,children:[(0,q.jsxs)(`div`,{className:`pd-price-row`,children:[(0,q.jsx)(`div`,{className:`pd-price`,children:ks(n.price)}),Number(n.mrp)>Number(n.price)&&(0,q.jsxs)(`div`,{className:`pd-mrp`,children:[`MRP: `,(0,q.jsx)(`span`,{children:ks(n.mrp)})]}),S>0&&(0,q.jsxs)(`span`,{className:`pd-off`,children:[S,`% off`]})]}),(0,q.jsx)(`small`,{children:`Inclusive of applicable taxes`})]}),(0,q.jsx)(`div`,{className:`pd-stock ${x?`available`:`unavailable`}`,children:x?(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(Rr,{size:17}),`In stock`]}):(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(Br,{size:17}),`Out of stock`]})}),(0,q.jsxs)(`div`,{className:`pd-action-buttons`,children:[(0,q.jsxs)(`button`,{type:`button`,className:`pd-add-cart-btn ${m?`is-added`:``}`,onClick:v,disabled:!x,children:[(0,q.jsx)(_a,{size:18}),x?m?`Added to Cart!`:`Add to Cart`:`Out of Stock`]}),(0,q.jsxs)(G,{to:`/`,className:`pd-primary-btn`,children:[(0,q.jsx)(er,{size:17}),`Continue Shopping`]})]}),(0,q.jsxs)(`div`,{className:`pd-policy`,children:[Number(n.refund_enabled)===1&&(0,q.jsxs)(`span`,{className:`pd-policy-item`,children:[`Refund available within `,Number(n.refund_days??7),` days of delivery`]}),Number(n.replacement_enabled)===1&&(0,q.jsxs)(`span`,{className:`pd-policy-item`,children:[`Replacement available within `,Number(n.replacement_days??7),` days of delivery`]}),Number(n.refund_enabled)!==1&&Number(n.replacement_enabled)!==1&&(0,q.jsx)(`span`,{className:`pd-policy-item`,children:`No return or replacement available`})]}),(0,q.jsxs)(`div`,{className:`pd-highlights`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(ja,{size:21}),(0,q.jsxs)(`span`,{children:[(0,q.jsx)(`strong`,{children:`Delivery charge`}),(0,q.jsx)(`small`,{children:Number(n.delivery_charge||0)>0?ks(n.delivery_charge)+` per unit`:`Free delivery`})]})]}),n.warranty&&(0,q.jsxs)(`div`,{children:[(0,q.jsx)(da,{size:21}),(0,q.jsxs)(`span`,{children:[(0,q.jsx)(`strong`,{children:`Warranty`}),(0,q.jsx)(`small`,{children:n.warranty})]})]}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(Hi,{size:21}),(0,q.jsxs)(`span`,{children:[(0,q.jsx)(`strong`,{children:`Product quality`}),(0,q.jsx)(`small`,{children:`Printer and printing supplies`})]})]})]}),n.description&&(0,q.jsxs)(`div`,{className:`pd-description`,children:[(0,q.jsx)(`h3`,{children:`Product Description`}),(0,q.jsx)(`p`,{children:n.description})]})]})]}),y.length>0&&(0,q.jsxs)(`section`,{className:`pd-specifications`,children:[(0,q.jsxs)(`div`,{className:`pd-section-heading`,children:[(0,q.jsx)(`span`,{className:`pd-eyebrow`,children:`PRODUCT INFORMATION`}),(0,q.jsx)(`h2`,{children:`Technical Specifications`}),(0,q.jsx)(`p`,{children:`Detailed specifications of this product.`})]}),(0,q.jsx)(`div`,{className:`pd-spec-sections`,children:y.map((e,t)=>(0,q.jsxs)(`div`,{className:`pd-spec-card`,children:[(0,q.jsxs)(`h3`,{children:[(0,q.jsx)(Zi,{size:19}),e.title]}),(0,q.jsx)(`div`,{className:`pd-spec-table`,children:(e.fields||[]).map((e,t)=>(0,q.jsxs)(`div`,{className:`pd-spec-row`,children:[(0,q.jsx)(`div`,{className:`pd-spec-label`,children:e.label}),(0,q.jsx)(`div`,{className:`pd-spec-value`,children:js(e)})]},`${e.label}-${t}`))})]},`${e.title}-${t}`))})]}),c.length>0&&(0,q.jsxs)(`section`,{className:`pd-related`,children:[(0,q.jsxs)(`div`,{className:`pd-section-heading`,children:[(0,q.jsx)(`span`,{className:`pd-eyebrow`,children:`EXPLORE MORE`}),(0,q.jsx)(`h2`,{children:`Related Products`})]}),(0,q.jsx)(`div`,{className:`pd-related-grid`,children:c.map(e=>(0,q.jsxs)(G,{to:`/products/${e.id}`,className:`pd-related-card`,children:[(0,q.jsxs)(`span`,{className:`pd-related-media`,children:[(0,q.jsx)(gi,{size:30}),(0,q.jsx)(`img`,{src:`/api/products/${e.id}/image`,alt:e.name,loading:`lazy`,onError:e=>{e.currentTarget.style.display=`none`}})]}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`strong`,{children:e.name}),(0,q.jsx)(`span`,{children:ks(e.price)})]})]},e.id))})]})]}),(0,q.jsxs)(`div`,{className:`pd-buy-bar`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`strong`,{children:ks(n.price)}),(0,q.jsx)(`small`,{children:x?`In stock`:`Out of stock`})]}),(0,q.jsxs)(`button`,{type:`button`,className:`pd-add-cart-btn ${m?`is-added`:``}`,onClick:v,disabled:!x,children:[(0,q.jsx)(_a,{size:18}),x?m?`Added!`:`Add to Cart`:`Out of Stock`]})]}),(0,q.jsxs)(`footer`,{className:`pd-footer`,children:[(0,q.jsxs)(G,{to:`/`,children:[`Vibrant`,(0,q.jsx)(`span`,{children:`Infotech`})]}),(0,q.jsx)(`p`,{children:`Your destination for printers and printing supplies.`})]})]})}var Ns=`
.cart-page {
  --red-1: #e11d2e;
  --red-2: #b3121f;
  --red-3: #7a0b14;
  --red-soft: #ffffff;
  --line: #f1dcde;
  --ink: #2f1a1d;
  --muted: #75585c;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  --sticky-top: 140px; /* match your Navbar height */
  min-height: 100vh;
  background: linear-gradient(180deg, #fff4f4 0, #fbf9f9 380px);
  color: var(--ink);
}
.cart-page *,
.cart-page *::before,
.cart-page *::after { box-sizing: border-box; }

.cart-page .cart-container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: clamp(22px, 4vw, 44px) clamp(14px, 3vw, 24px) 72px;
}

/* ---------- Heading ---------- */
.cart-page .cart-heading {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 14px;
  margin-bottom: 26px;
}
.cart-page .cart-heading h1 {
  margin: 0 0 6px;
  color: var(--red-3);
  font-size: clamp(1.65rem, 4vw, 2.4rem);
  line-height: 1.15;
  font-weight: 800;
  letter-spacing: -0.03em;
}
.cart-page .cart-heading p {
  margin: 0;
  color: var(--muted);
  font-size: 14px;
}
.cart-page .cart-continue-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 42px;
  padding: 0 18px;
  color: var(--red-2);
  background: #fff;
  border: 1px solid #eec1c5;
  border-radius: 999px;
  font-size: 13.5px;
  font-weight: 700;
  text-decoration: none;
  transition: background 0.2s, color 0.2s;
}
.cart-page .cart-continue-link:hover {
  color: #fff;
  background: var(--red-2);
}

/* ---------- Layout ---------- */
.cart-page .cart-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 360px;
  align-items: start;
  gap: 24px;
}
.cart-page .cart-items {
  display: grid;
  gap: 14px;
}

/* ---------- Item ---------- */
.cart-page .cart-item {
  display: grid;
  grid-template-columns: 128px minmax(0, 1fr);
  grid-template-areas:
    "image info"
    "image footer";
  grid-template-rows: auto 1fr;
  column-gap: 20px;
  row-gap: 14px;
  padding: 18px;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 20px;
  box-shadow: 0 14px 32px -28px rgba(122, 11, 20, 0.6);
  animation: ca-rise 0.5s var(--ease) both;
  animation-delay: calc(min(var(--i, 0), 8) * 60ms);
  transition: border-color 0.2s, box-shadow 0.3s;
}
.cart-page .cart-item:hover {
  border-color: #e9b4b9;
  box-shadow: 0 22px 38px -28px rgba(122, 11, 20, 0.6);
}
.cart-page .cart-item-image {
  grid-area: image;
  align-self: start;
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  color: #d49aa0;
  background: #ffffff;
  border-radius: 14px;
}
.cart-page .cart-item-image img {
  width: 100%;
  height: 100%;
  padding: 8px;
  object-fit: contain;
  mix-blend-mode: multiply;
}
.cart-page .cart-item-info {
  grid-area: info;
  min-width: 0;
}
.cart-page .cart-item-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 10px;
}
.cart-page .cart-item h3 {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
  line-height: 1.4;
  overflow-wrap: anywhere;
}
.cart-page .cart-item h3 a {
  color: var(--ink);
  text-decoration: none;
}
.cart-page .cart-item h3 a:hover { color: var(--red-1); }

.cart-page .cart-remove-btn {
  flex: none;
  width: 38px;
  height: 38px;
  margin: -6px -6px 0 0;
  display: grid;
  place-items: center;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: var(--muted);
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
}
.cart-page .cart-remove-btn:hover {
  color: var(--red-1);
  background: var(--red-soft);
}
.cart-page .cart-item-price {
  display: block;
  margin-top: 6px;
  color: var(--muted);
  font-size: 14px;
  font-weight: 600;
}
.cart-page .cart-item-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
}
.cart-page .cart-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  border-radius: 999px;
  background: #f7f3f3;
  color: var(--muted);
  font-size: 12px;
  font-weight: 600;
}
.cart-page .cart-chip.is-low {
  background: var(--red-soft);
  color: var(--red-2);
}

/* ---------- Quantity + line total ---------- */
.cart-page .cart-item-footer {
  grid-area: footer;
  align-self: end;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}
.cart-page .cart-quantity {
  display: inline-flex;
  align-items: center;
  border: 1px solid #eec1c5;
  border-radius: 999px;
  overflow: hidden;
}
.cart-page .cart-quantity button {
  width: 40px;
  height: 38px;
  display: grid;
  place-items: center;
  border: 0;
  background: #fff;
  color: var(--red-2);
  cursor: pointer;
  transition: background 0.2s;
}
.cart-page .cart-quantity button:hover:not(:disabled) { background: var(--red-soft); }
.cart-page .cart-quantity button:disabled {
  color: #cdbbbd;
  cursor: not-allowed;
}
.cart-page .cart-quantity span {
  min-width: 34px;
  text-align: center;
  font-size: 14px;
  font-weight: 800;
}
.cart-page .cart-item-total {
  margin-left: auto;
  color: var(--red-2);
  font-size: 19px;
  font-weight: 800;
  white-space: nowrap;
}

/* ---------- Summary ---------- */
.cart-page .cart-summary {
  position: sticky;
  top: var(--sticky-top);
  padding: 24px;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 20px;
  box-shadow: 0 24px 48px -36px rgba(122, 11, 20, 0.65);
}
.cart-page .cart-summary h2 {
  margin: 0 0 18px;
  font-size: 19px;
  font-weight: 800;
}
.cart-page .cart-summary-row,
.cart-page .cart-summary-total {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
}
.cart-page .cart-summary-row {
  margin: 12px 0;
  color: var(--muted);
  font-size: 14px;
}
.cart-page .cart-summary-row strong { color: var(--ink); }
.cart-page .cart-summary-total {
  margin-top: 18px;
  padding-top: 18px;
  border-top: 1px dashed #e8c3c7;
  font-weight: 700;
}
.cart-page .cart-summary-total strong {
  color: var(--red-1);
  font-size: 26px;
  letter-spacing: -0.02em;
}
.cart-page .cart-summary-note {
  display: flex;
  gap: 10px;
  margin: 18px 0;
  padding: 12px;
  color: var(--muted);
  background: #fff6f6;
  border-radius: 12px;
  font-size: 12px;
  line-height: 1.55;
}
.cart-page .cart-summary-note svg { flex: none; color: var(--red-2); }

/* ---------- Buttons ---------- */
.cart-page .cart-checkout-btn,
.cart-page .cart-shop-btn {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  min-height: 48px;
  padding: 0 22px;
  color: #fff;
  background: linear-gradient(135deg, var(--red-1), var(--red-2));
  border-radius: 14px;
  box-shadow: 0 14px 24px -16px rgba(179, 18, 31, 0.95);
  font-size: 14px;
  font-weight: 750;
  text-decoration: none;
  white-space: nowrap;
  transition: transform 0.2s var(--ease), filter 0.2s;
}
.cart-page .cart-checkout-btn:hover,
.cart-page .cart-shop-btn:hover {
  transform: translateY(-2px);
  filter: brightness(1.07);
}
.cart-page .cart-mobile-bar { display: none; }

/* ---------- Empty ---------- */
.cart-page .cart-empty {
  min-height: 380px;
  padding: 32px 20px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  color: var(--muted);
  background: #fff;
  border: 1.5px dashed #eab4b9;
  border-radius: 24px;
  animation: ca-rise 0.5s var(--ease) both;
}
.cart-page .cart-empty-icon {
  width: 100px;
  height: 100px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  color: var(--red-1);
  background: var(--red-soft);
}
.cart-page .cart-empty h2 {
  margin: 20px 0 6px;
  color: var(--red-3);
  font-size: 22px;
}
.cart-page .cart-empty p { margin: 0 0 22px; }

@keyframes ca-rise {
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: none; }
}

.cart-page a:focus-visible,
.cart-page button:focus-visible {
  outline: 2px solid var(--red-1);
  outline-offset: 2px;
}
.cart-page .cart-quantity button:focus-visible { outline-offset: -3px; }

/* ---------- Tablet and below ---------- */
@media (max-width: 900px) {
  .cart-page .cart-layout { grid-template-columns: minmax(0, 1fr); }
  .cart-page .cart-summary { position: static; }
  .cart-page .cart-mobile-bar {
    position: sticky;
    bottom: 10px;
    bottom: calc(10px + env(safe-area-inset-bottom, 0px));
    z-index: 20;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    margin-top: 16px;
    padding: 10px 10px 10px 18px;
    background: #fff;
    border: 1px solid var(--line);
    border-radius: 20px;
    box-shadow: 0 16px 40px -14px rgba(122, 11, 20, 0.45);
  }
  .cart-page .cart-mobile-bar small {
    display: block;
    color: var(--muted);
    font-size: 11px;
  }
  .cart-page .cart-mobile-bar strong {
    color: var(--red-1);
    font-size: 19px;
  }
}

/* ---------- Phones ---------- */
@media (max-width: 600px) {
  .cart-page .cart-item {
    grid-template-columns: 84px minmax(0, 1fr);
    grid-template-areas:
      "image info"
      "footer footer";
    column-gap: 12px;
    padding: 14px;
  }
  .cart-page .cart-item h3 { font-size: 14.5px; }
  .cart-page .cart-item-footer {
    padding-top: 12px;
    border-top: 1px solid var(--line);
  }
  .cart-page .cart-summary { padding: 18px; }
  .cart-page .cart-summary .cart-checkout-btn { display: none; }
}
@media (max-width: 360px) {
  .cart-page .cart-item { grid-template-columns: 64px minmax(0, 1fr); }
  .cart-page .cart-mobile-bar { padding-left: 12px; }
  .cart-page .cart-mobile-bar .cart-checkout-btn { padding: 0 14px; }
}

@media (prefers-reduced-motion: reduce) {
  .cart-page *,
  .cart-page *::before,
  .cart-page *::after {
    animation: none !important;
    transition: none !important;
  }
}
`,Ps=e=>`₹${Number(e||0).toLocaleString(`en-IN`,{maximumFractionDigits:2})}`;function Fs(){let{cart:e,cartCount:t,cartTotal:n,cartDeliveryTotal:r,updateQuantity:i,removeFromCart:a}=Ln(),o=n+r,s=t===1?`item`:`items`;return(0,q.jsxs)(`div`,{className:`cart-page`,children:[(0,q.jsx)(`style`,{children:Ns}),(0,q.jsx)(oo,{}),(0,q.jsxs)(`main`,{className:`cart-container`,children:[(0,q.jsxs)(`div`,{className:`cart-heading`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`h1`,{children:`Shopping Cart`}),(0,q.jsxs)(`p`,{children:[t,` `,s,` in your cart`]})]}),(0,q.jsxs)(G,{to:`/`,className:`cart-continue-link`,children:[(0,q.jsx)(er,{size:17}),`Continue Shopping`]})]}),e.length===0?(0,q.jsxs)(`div`,{className:`cart-empty`,children:[(0,q.jsx)(`div`,{className:`cart-empty-icon`,children:(0,q.jsx)(_a,{size:44})}),(0,q.jsx)(`h2`,{children:`Your cart is empty`}),(0,q.jsx)(`p`,{children:`Explore our printers and printing supplies.`}),(0,q.jsx)(G,{to:`/`,className:`cart-shop-btn`,children:`Start Shopping`})]}):(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(`div`,{className:`cart-layout`,children:[(0,q.jsx)(`section`,{className:`cart-items`,"aria-label":`Cart items`,children:e.map((e,t)=>{let n=e.stock_quantity<=5;return(0,q.jsxs)(`article`,{className:`cart-item`,style:{"--i":t},children:[(0,q.jsx)(`div`,{className:`cart-item-image`,children:e.image_type?(0,q.jsx)(`img`,{src:`${An}/products/${e.id}/image`,alt:e.name,loading:`lazy`}):(0,q.jsx)(_a,{size:32})}),(0,q.jsxs)(`div`,{className:`cart-item-info`,children:[(0,q.jsxs)(`div`,{className:`cart-item-top`,children:[(0,q.jsx)(`h3`,{children:(0,q.jsx)(G,{to:`/products/${e.id}`,children:e.name})}),(0,q.jsx)(`button`,{type:`button`,className:`cart-remove-btn`,onClick:()=>a(e.id),"aria-label":`Remove ${e.name}`,title:`Remove`,children:(0,q.jsx)(Ta,{size:17})})]}),(0,q.jsxs)(`span`,{className:`cart-item-price`,children:[Ps(e.price),` each`]}),(0,q.jsxs)(`div`,{className:`cart-item-meta`,children:[(0,q.jsx)(`span`,{className:`cart-chip${n?` is-low`:``}`,children:n?`Only ${e.stock_quantity} left`:`${e.stock_quantity} available`}),(0,q.jsxs)(`span`,{className:`cart-chip`,children:[(0,q.jsx)(ja,{size:13}),Number(e.delivery_charge)>0?`${Ps(e.delivery_charge)} per unit`:`Free delivery`]})]})]}),(0,q.jsxs)(`div`,{className:`cart-item-footer`,children:[(0,q.jsxs)(`div`,{className:`cart-quantity`,children:[(0,q.jsx)(`button`,{type:`button`,onClick:()=>i(e.id,e.quantity-1),disabled:e.quantity<=1,"aria-label":`Decrease quantity`,children:(0,q.jsx)(Ri,{size:15})}),(0,q.jsx)(`span`,{"aria-live":`polite`,children:e.quantity}),(0,q.jsx)(`button`,{type:`button`,onClick:()=>i(e.id,e.quantity+1),disabled:e.quantity>=e.stock_quantity,"aria-label":`Increase quantity`,children:(0,q.jsx)(Y,{size:15})})]}),(0,q.jsx)(`strong`,{className:`cart-item-total`,children:Ps(e.price*e.quantity)})]})]},e.id)})}),(0,q.jsxs)(`aside`,{className:`cart-summary`,children:[(0,q.jsx)(`h2`,{children:`Order Summary`}),(0,q.jsxs)(`div`,{className:`cart-summary-row`,children:[(0,q.jsxs)(`span`,{children:[`Subtotal (`,t,` `,s,`)`]}),(0,q.jsx)(`strong`,{children:Ps(n)})]}),(0,q.jsxs)(`div`,{className:`cart-summary-row`,children:[(0,q.jsx)(`span`,{children:`Delivery charges`}),(0,q.jsx)(`strong`,{children:r>0?Ps(r):`Free`})]}),(0,q.jsxs)(`div`,{className:`cart-summary-total`,children:[(0,q.jsx)(`span`,{children:`Estimated total`}),(0,q.jsx)(`strong`,{children:Ps(o)})]}),(0,q.jsxs)(`p`,{className:`cart-summary-note`,children:[(0,q.jsx)(ja,{size:17}),`Delivery is each product's delivery charge multiplied by its quantity.`]}),(0,q.jsxs)(G,{to:`/checkout`,className:`cart-checkout-btn`,children:[`Proceed to Checkout`,(0,q.jsx)(nr,{size:17})]})]})]}),(0,q.jsxs)(`div`,{className:`cart-mobile-bar`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`small`,{children:`Estimated total`}),(0,q.jsx)(`strong`,{children:Ps(o)})]}),(0,q.jsxs)(G,{to:`/checkout`,className:`cart-checkout-btn`,children:[`Checkout`,(0,q.jsx)(nr,{size:17})]})]})]})]})]})}var Is=`
.contact-page {
  --red-1: #e11d2e;
  --red-2: #b3121f;
  --red-3: #7a0b14;
  --red-soft: #ffffff;
  --red-line: #f3d3d6;
  --ink: #3b1f23;
  --muted: #7c5b5f;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  min-height: 100vh;
  background: linear-gradient(180deg, #fff6f6 0%, #ffffff 420px);
  color: var(--ink);
}
.contact-page *,
.contact-page *::before,
.contact-page *::after {
  box-sizing: border-box;
}

.contact-page .contact-container {
  display: block;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 55px 5% 80px;
}

/* ---------- Hero ---------- */
.contact-page .contact-hero {
  max-width: 680px;
  margin: 0 auto 44px;
  text-align: center;
}
.contact-page .contact-hero > * {
  opacity: 0;
  animation: ct-rise 0.8s var(--ease) forwards;
}
.contact-page .contact-hero > span {
  display: inline-block;
  padding: 7px 15px;
  border-radius: 999px;
  color: var(--red-2);
  background: var(--red-soft);
  border: 1px solid #f7c9ce;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 0.14em;
}
.contact-page .contact-hero h1 {
  margin: 16px 0 14px;
  color: var(--red-3);
  font-size: clamp(2rem, 4.6vw, 3rem);
  line-height: 1.1;
  font-weight: 800;
  letter-spacing: -0.03em;
  animation-delay: 0.12s;
}
.contact-page .contact-hero h1::after {
  content: "";
  display: block;
  width: 64px;
  height: 4px;
  margin: 14px auto 0;
  border-radius: 4px;
  background: linear-gradient(90deg, var(--red-1), #ff6b76);
  transform-origin: center;
  animation: ct-underline 0.9s var(--ease) 0.5s both;
}
.contact-page .contact-hero p {
  margin: 0;
  color: var(--muted);
  font-size: 15.5px;
  line-height: 1.8;
  animation-delay: 0.24s;
}

/* ---------- Cards ---------- */
.contact-page .contact-cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}
.contact-page .contact-card {
  position: relative;
  overflow: hidden;
  min-height: 235px;
  padding: 28px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  background: #ffffff;
  border: 1px solid var(--red-line);
  border-radius: 22px;
  box-shadow: 0 16px 34px -26px rgba(179, 18, 31, 0.55);
  /* "translate" keeps hover lift independent from the entrance animation */
  translate: 0 0;
  opacity: 0;
  animation: ct-rise 0.75s var(--ease) forwards;
  transition: translate 0.45s var(--ease), box-shadow 0.45s var(--ease),
    border-color 0.3s ease;
}
.contact-page .contact-card:nth-child(1) { animation-delay: 0.3s; }
.contact-page .contact-card:nth-child(2) { animation-delay: 0.42s; }
.contact-page .contact-card:nth-child(3) { animation-delay: 0.54s; }

/* red accent line that draws across the top on hover */
.contact-page .contact-card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--red-2), var(--red-1), #ff6b76);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.55s var(--ease);
}
/* soft decorative corner glow */
.contact-page .contact-card::after {
  content: "";
  position: absolute;
  right: -50px;
  bottom: -50px;
  width: 140px;
  height: 140px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(225, 29, 46, 0.12), transparent 70%);
  transition: transform 0.6s var(--ease);
}
.contact-page .contact-card:hover {
  translate: 0 -8px;
  border-color: #f0b8bd;
  box-shadow: 0 30px 46px -26px rgba(179, 18, 31, 0.7);
}
.contact-page .contact-card:hover::before {
  transform: scaleX(1);
}
.contact-page .contact-card:hover::after {
  transform: scale(1.6);
}

.contact-page .contact-icon {
  width: 52px;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 16px;
  color: var(--red-1);
  background: var(--red-soft);
  border: 1px solid #f7c9ce;
  transition: transform 0.5s var(--ease), background 0.3s ease, color 0.3s ease,
    box-shadow 0.3s ease, border-color 0.3s ease;
}
.contact-page .contact-card:hover .contact-icon {
  color: #ffffff;
  background: linear-gradient(135deg, var(--red-1), var(--red-2));
  border-color: transparent;
  transform: rotate(-8deg) scale(1.08);
  box-shadow: 0 14px 24px -10px rgba(225, 29, 46, 0.85);
}
.contact-page .contact-card h3 {
  margin: 22px 0 8px;
  color: var(--red-2);
  font-size: 18px;
  font-weight: 800;
}
.contact-page .contact-card p {
  min-height: 44px;
  margin: 0 0 14px;
  color: var(--muted);
  font-size: 13px;
  line-height: 1.7;
}
.contact-page .contact-card span,
.contact-page .contact-card a {
  position: relative;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  padding: 8px 14px;
  border-radius: 999px;
  color: var(--red-2);
  background: #ffffff;
  border: 1.5px dashed #eba5ab;
  font-size: 12px;
  font-weight: 700;
  text-decoration: none;
}
.contact-page .contact-card a {
  border-style: solid;
  border-color: #f0b8bd;
  transition: color 0.3s ease, background 0.3s ease, border-color 0.3s ease,
    transform 0.3s var(--ease);
}
.contact-page .contact-card a:hover {
  color: #ffffff;
  background: var(--red-1);
  border-color: var(--red-1);
  transform: translateX(4px);
}

/* ---------- Bottom CTA ---------- */
.contact-page .contact-bottom {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  margin-top: 28px;
  padding: 34px 38px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  border-radius: 26px;
  background: linear-gradient(135deg, var(--red-1) 0%, var(--red-2) 55%, var(--red-3) 100%);
  color: #ffffff;
  box-shadow: 0 34px 60px -34px rgba(122, 11, 20, 0.8);
  opacity: 0;
  animation: ct-rise 0.8s var(--ease) 0.7s forwards;
}
/* floating soft circles */
.contact-page .contact-bottom::before,
.contact-page .contact-bottom::after {
  content: "";
  position: absolute;
  z-index: -1;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.12);
}
.contact-page .contact-bottom::before {
  width: 240px;
  height: 240px;
  top: -110px;
  right: 14%;
  animation: ct-float 9s ease-in-out infinite;
}
.contact-page .contact-bottom::after {
  width: 160px;
  height: 160px;
  bottom: -80px;
  left: 34%;
  animation: ct-float 11s ease-in-out infinite reverse;
}
.contact-page .contact-bottom svg {
  padding: 9px;
  box-sizing: content-box;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.18);
  border: 1px solid rgba(255, 255, 255, 0.35);
  animation: ct-bob 3.5s ease-in-out infinite;
}
.contact-page .contact-bottom h2 {
  margin: 14px 0 8px;
  color: #ffffff;
  font-size: 23px;
  font-weight: 800;
  letter-spacing: -0.02em;
}
.contact-page .contact-bottom p {
  max-width: 520px;
  margin: 0;
  color: rgba(255, 255, 255, 0.82);
  font-size: 13.5px;
  line-height: 1.7;
}
.contact-page .contact-shop-button {
  position: relative;
  overflow: hidden;
  flex-shrink: 0;
  padding: 15px 26px;
  border-radius: 14px;
  background: #ffffff;
  color: var(--red-2);
  font-size: 13.5px;
  font-weight: 800;
  text-decoration: none;
  box-shadow: 0 16px 30px -14px rgba(0, 0, 0, 0.55);
  transition: transform 0.3s var(--ease), box-shadow 0.3s ease;
}
.contact-page .contact-shop-button::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(110deg, transparent 30%, rgba(225, 29, 46, 0.22) 50%, transparent 70%);
  transform: translateX(-120%);
  animation: ct-sheen 4.5s ease-in-out infinite 2s;
}
.contact-page .contact-shop-button:hover {
  transform: translateY(-3px);
  box-shadow: 0 22px 36px -14px rgba(0, 0, 0, 0.6);
}
.contact-page .contact-shop-button:active {
  transform: scale(0.97);
}

/* ---------- Keyframes ---------- */
@keyframes ct-rise {
  from { opacity: 0; transform: translateY(22px); }
  to   { opacity: 1; transform: none; }
}
@keyframes ct-underline {
  from { transform: scaleX(0); }
  to   { transform: scaleX(1); }
}
@keyframes ct-float {
  0%, 100% { transform: translate(0, 0); }
  50%      { transform: translate(24px, 18px); }
}
@keyframes ct-bob {
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(-5px); }
}
@keyframes ct-sheen {
  0%, 60% { transform: translateX(-120%); }
  100%    { transform: translateX(120%); }
}

/* ---------- Focus ---------- */
.contact-page a:focus-visible {
  outline: 2px solid #ffffff;
  outline-offset: 3px;
  box-shadow: 0 0 0 5px var(--red-1);
}

/* ---------- Responsive ---------- */
@media (max-width: 900px) {
  .contact-page .contact-cards {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 700px) {
  .contact-page .contact-container {
    padding: 35px 17px 55px;
  }
  .contact-page .contact-cards {
    grid-template-columns: 1fr;
  }
  .contact-page .contact-card {
    min-height: auto;
  }
  .contact-page .contact-bottom {
    align-items: flex-start;
    flex-direction: column;
    padding: 28px 24px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .contact-page *,
  .contact-page *::before,
  .contact-page *::after {
    animation: none !important;
    transition: none !important;
  }
  .contact-page .contact-hero > *,
  .contact-page .contact-card,
  .contact-page .contact-bottom {
    opacity: 1;
  }
}
`;function Ls(){return(0,q.jsxs)(`div`,{className:`contact-page`,children:[(0,q.jsx)(`style`,{children:Is}),(0,q.jsx)(oo,{}),(0,q.jsxs)(`main`,{className:`contact-container`,children:[(0,q.jsxs)(`section`,{className:`contact-hero`,children:[(0,q.jsx)(`span`,{children:`WE ARE HERE TO HELP`}),(0,q.jsx)(`h1`,{children:`How can we help you?`}),(0,q.jsx)(`p`,{children:`Need help choosing a printer, finding supplies or getting assistance with an order? Contact our team.`})]}),(0,q.jsxs)(`section`,{className:`contact-cards`,children:[(0,q.jsxs)(`article`,{className:`contact-card`,children:[(0,q.jsx)(`div`,{className:`contact-icon`,children:(0,q.jsx)(Ji,{size:23})}),(0,q.jsx)(`h3`,{children:`Call Us`}),(0,q.jsx)(`p`,{children:`Speak with our support team for assistance.`}),(0,q.jsx)(`span`,{children:`Contact number to be added`})]}),(0,q.jsxs)(`article`,{className:`contact-card`,children:[(0,q.jsx)(`div`,{className:`contact-icon`,children:(0,q.jsx)(Ai,{size:23})}),(0,q.jsx)(`h3`,{children:`Email Support`}),(0,q.jsx)(`p`,{children:`Send us your questions and product enquiries.`}),(0,q.jsx)(`span`,{children:`Email address to be added`})]}),(0,q.jsxs)(`article`,{className:`contact-card`,children:[(0,q.jsx)(`div`,{className:`contact-icon`,children:(0,q.jsx)(fi,{size:23})}),(0,q.jsx)(`h3`,{children:`Product Assistance`}),(0,q.jsx)(`p`,{children:`Get help selecting printers and consumables.`}),(0,q.jsx)(G,{to:`/products`,children:`Explore Products`})]})]}),(0,q.jsxs)(`section`,{className:`contact-bottom`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(Ii,{size:27}),(0,q.jsx)(`h2`,{children:`Looking for a printer?`}),(0,q.jsx)(`p`,{children:`Browse our printer catalogue and find a product that matches your requirements.`})]}),(0,q.jsx)(G,{to:`/products`,className:`contact-shop-button`,children:`Browse Products`})]})]})]})}var Rs=`${`http://localhost:5000/api`.replace(/\/+$/,``)}/orders/admin/delivery-staff-report`,zs=`Asia/Kolkata`;function Bs(e){if(e==null||e===``)return null;if(e instanceof Date)return Number.isNaN(e.getTime())?null:e;let t=String(e).trim();if(!t)return null;let n=/^\d{4}-\d{2}-\d{2}$/.test(t),r=/[T ]\d{2}:\d{2}.*(?:Z|[+-]\d{2}:?\d{2})$/i.test(t),i=n?`${t}T00:00:00`:t.includes(`T`)?t:t.replace(` `,`T`),a=new Date(r?i:`${i}+05:30`);return Number.isNaN(a.getTime())?null:a}function Vs(e){let t=Bs(e);return t?new Intl.DateTimeFormat(`en-IN`,{timeZone:zs,dateStyle:`medium`,timeStyle:`short`}).format(t):`—`}function Hs(e){let t=Bs(e);if(!t)return``;let n=new Intl.DateTimeFormat(`en-CA`,{timeZone:zs,year:`numeric`,month:`2-digit`,day:`2-digit`}).formatToParts(t),r=e=>n.find(t=>t.type===e)?.value||``;return`${r(`year`)}-${r(`month`)}-${r(`day`)}`}var Us=Vs,Ws=(e=``)=>String(e).replaceAll(`_`,` `).replace(/\b\w/g,e=>e.toUpperCase()),Gs=(e=``)=>String(e).trim().split(/\s+/).slice(0,2).map(e=>e[0]?.toUpperCase()||``).join(``)||`?`;function Ks(){let[e,t]=(0,_.useState)([]),[n,r]=(0,_.useState)([]),[i,a]=(0,_.useState)(!0),[o,s]=(0,_.useState)(``),[c,l]=(0,_.useState)(``),[u,d]=(0,_.useState)(`all`),[f,p]=(0,_.useState)(`all`),[m,h]=(0,_.useState)(``),[g,v]=(0,_.useState)(``),y=async()=>{a(!0),s(``);try{let e=await fetch(Rs,{credentials:`include`}),n=await e.text(),i;try{i=n?JSON.parse(n):{}}catch{throw Error(`The report API returned a non-JSON response (HTTP ${e.status}). Check that the backend route is added and the API URL points to the backend.`)}if(!e.ok)throw Error(i.message||`Unable to load report (HTTP ${e.status})`);t(i.records||[]),r(i.staff||[])}catch(e){s(e.message)}finally{a(!1)}};(0,_.useEffect)(()=>{y()},[]);let b=(0,_.useMemo)(()=>e.filter(e=>{let t=Hs(e.assigned_at),n=`${e.staff_name} ${e.reference} ${e.customer_name} ${e.delivery_type}`.toLowerCase();return(u===`all`||String(e.staff_id)===u)&&(f===`all`||e.report_status===f)&&(!m||t&&t>=m)&&(!g||t&&t<=g)&&(!c||n.includes(c.toLowerCase()))}),[e,u,f,m,g,c]),x=(0,_.useMemo)(()=>{let e=new Map;return b.forEach(t=>{let n=String(t.staff_id);e.has(n)||e.set(n,{id:n,name:t.staff_name,assigned:0,delivered:0,pending:0,replacements:0});let r=e.get(n);r.assigned++,t.report_status===`delivered`&&r.delivered++,t.report_status===`pending`&&r.pending++,t.delivery_type===`Replacement`&&r.replacements++}),[...e.values()].sort((e,t)=>e.name.localeCompare(t.name))},[b]),S={assigned:b.length,delivered:b.filter(e=>e.report_status===`delivered`).length,pending:b.filter(e=>e.report_status===`pending`).length,replacements:b.filter(e=>e.delivery_type===`Replacement`).length},C=!!(c||u!==`all`||f!==`all`||m||g),w=()=>{l(``),d(`all`),p(`all`),h(``),v(``)},T=()=>{let e=[[`Staff`,`Reference`,`Type`,`Customer`,`Assigned Date`,`Status`],...b.map(e=>[e.staff_name,e.reference,e.delivery_type,e.customer_name,Us(e.assigned_at),Ws(e.report_status)])].map(e=>e.map(e=>`"${String(e??``).replaceAll(`"`,`""`)}"`).join(`,`)).join(`\r
`),t=URL.createObjectURL(new Blob([e],{type:`text/csv;charset=utf-8`})),n=document.createElement(`a`);n.href=t,n.download=`delivery-staff-report.csv`,n.click(),URL.revokeObjectURL(t)},E=({title:e,value:t,Icon:n})=>(0,q.jsxs)(`div`,{className:`dsr-stat`,children:[(0,q.jsx)(`div`,{className:`dsr-stat-icon`,children:(0,q.jsx)(n,{size:25})}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`span`,{children:e}),(0,q.jsx)(`b`,{children:t})]})]});return(0,q.jsxs)(`div`,{className:`dsr-root`,children:[(0,q.jsx)(oo,{admin:!0}),(0,q.jsx)(`style`,{children:`
      .dsr-root{
        --a1:#e11d2e;--a2:#b3121f;--a3:#7a0b14;--soft:#fdecee;--line:#f3d3d6;--ink:#3b1f23;--muted:#7c5b5f;--ok:#14753f;
        --ease:cubic-bezier(0.22,1,0.36,1);--field-h:46px;
        min-height:100vh;color:var(--ink);font-size:15px;
        font-family:"DM Sans",system-ui,-apple-system,"Segoe UI",sans-serif;
        background:radial-gradient(900px 420px at 100% -80px,rgba(225,29,46,.08),transparent 70%),
                   radial-gradient(700px 360px at -10% 40%,rgba(225,29,46,.045),transparent 70%),#fffafa;
      }
      .dsr-root *,.dsr-root *::before,.dsr-root *::after{box-sizing:border-box}
      .dsr-root button{font-family:inherit}
      .dsr-page{max-width:1340px;margin:0 auto;padding:30px 24px 80px}

      /* banner */
      .dsr-banner{position:relative;overflow:hidden;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:20px;
        margin-bottom:24px;padding:34px 38px;border-radius:28px;color:#fff;
        background:linear-gradient(135deg,var(--a1) 0%,var(--a2) 55%,var(--a3) 100%);
        box-shadow:0 34px 60px -38px rgba(122,11,20,.85);animation:dsr-in .7s var(--ease) both}
      .dsr-banner::before{content:"";position:absolute;inset:0;pointer-events:none;
        background-image:linear-gradient(rgba(255,255,255,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.07) 1px,transparent 1px);
        background-size:46px 46px;-webkit-mask-image:radial-gradient(ellipse at 90% 50%,#000 0%,transparent 70%);mask-image:radial-gradient(ellipse at 90% 50%,#000 0%,transparent 70%)}
      .dsr-banner::after{content:"";position:absolute;right:-90px;top:-110px;width:320px;height:320px;border-radius:50%;
        background:radial-gradient(circle,rgba(255,255,255,.18),transparent 68%);pointer-events:none}
      .dsr-banner>*{position:relative;z-index:1}
      .dsr-eyebrow{display:inline-block;padding:6px 14px;border-radius:999px;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.42);font-size:12px;font-weight:800;letter-spacing:.16em}
      .dsr-banner h1{margin:14px 0 8px;color:#fff;font-size:clamp(28px,3.6vw,42px);line-height:1.08;letter-spacing:-.035em}
      .dsr-banner p{margin:0;max-width:620px;color:rgba(255,255,255,.88);font-size:16px;line-height:1.55}
      .dsr-actions{display:flex;flex-wrap:wrap;gap:12px}

      /* buttons */
      .dsr-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:0 20px;border-radius:12px;
        border:1.5px solid var(--line);background:#fff;color:var(--ink);font-size:14.5px;font-weight:700;line-height:1;white-space:nowrap;cursor:pointer;
        transition:transform .3s var(--ease),box-shadow .3s ease,background .25s ease,color .25s ease,border-color .25s ease}
      .dsr-btn:hover:not(:disabled){transform:translateY(-2px);border-color:var(--a1);color:var(--a1);box-shadow:0 12px 22px -14px rgba(179,18,31,.7)}
      .dsr-btn:active:not(:disabled){transform:scale(.97)}
      .dsr-btn:disabled{opacity:.55;cursor:not-allowed}
      .dsr-btn:focus-visible{outline:2px solid var(--a1);outline-offset:3px}
      .dsr-btn.light{border-color:transparent;color:var(--a2);box-shadow:0 16px 28px -16px rgba(0,0,0,.55)}
      .dsr-btn.light:hover:not(:disabled){border-color:transparent;color:var(--a2)}
      .dsr-btn.ghost{background:transparent;border-color:rgba(255,255,255,.7);color:#fff}
      .dsr-btn.ghost:hover:not(:disabled){background:#fff;color:var(--a2);border-color:#fff}
      .dsr-btn.red{border-color:transparent;background:linear-gradient(135deg,var(--a1),var(--a2));color:#fff;box-shadow:0 14px 24px -14px rgba(179,18,31,.9)}
      .dsr-btn.red:hover:not(:disabled){color:#fff;border-color:transparent;box-shadow:0 18px 28px -14px rgba(179,18,31,1)}
      .dsr-spin{animation:dsr-rot 1s linear infinite}

      /* stats */
      .dsr-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-bottom:24px}
      .dsr-stat{position:relative;overflow:hidden;display:flex;align-items:center;gap:16px;padding:22px 22px 22px 26px;background:#fff;
        border:1px solid var(--line);border-radius:20px;transition:transform .3s var(--ease),box-shadow .3s ease,border-color .25s ease;animation:dsr-in .7s var(--ease) both}
      .dsr-stat::before{content:"";position:absolute;left:0;top:0;bottom:0;width:5px;background:linear-gradient(180deg,var(--a1),var(--a3))}
      .dsr-stat:nth-child(2){animation-delay:.06s}.dsr-stat:nth-child(3){animation-delay:.12s}.dsr-stat:nth-child(4){animation-delay:.18s}
      .dsr-stat:hover{transform:translateY(-4px);border-color:#eba5ab;box-shadow:0 26px 40px -30px rgba(179,18,31,.75)}
      .dsr-stat-icon{width:54px;height:54px;flex-shrink:0;display:grid;place-items:center;border-radius:16px;background:linear-gradient(135deg,var(--a1),var(--a2));color:#fff;box-shadow:0 14px 22px -12px rgba(179,18,31,.8)}
      .dsr-stat span{display:block;color:var(--muted);font-size:13.5px;font-weight:700}
      .dsr-stat b{display:block;margin-top:3px;color:var(--a3);font-size:32px;line-height:1.1;letter-spacing:-.03em}

      /* panels */
      .dsr-panel{margin-bottom:24px;padding:26px;background:#fff;border:1px solid var(--line);border-radius:22px;box-shadow:0 26px 44px -38px rgba(122,11,20,.55);animation:dsr-in .6s var(--ease) both}
      .dsr-panel-head{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:14px;margin-bottom:20px;padding-bottom:18px;border-bottom:1px dashed var(--line)}
      .dsr-title{display:flex;align-items:center;gap:12px}
      .dsr-title svg{flex:none;width:42px;height:42px;padding:10px;border-radius:13px;background:var(--soft);color:var(--a1)}
      .dsr-title h2{margin:0;color:var(--a3);font-size:19px;letter-spacing:-.01em}
      .dsr-title small{display:block;margin-top:2px;color:var(--muted);font-size:13px}

      /* filters */
      .dsr-filters{display:grid;grid-template-columns:1.6fr 1.2fr 1fr 1fr 1fr;gap:16px;align-items:end}
      .dsr-field{min-width:0;display:flex;flex-direction:column;gap:8px;color:var(--ink);font-size:13.5px;font-weight:700}
      .dsr-field input,.dsr-field select{width:100%;min-width:0;height:var(--field-h);padding:0 14px;border:1.5px solid var(--line);border-radius:13px;background:#fffafa;
        color:var(--ink);font-family:inherit;font-size:14.5px;outline:0;transition:border-color .25s ease,box-shadow .3s ease,background .25s ease}
      .dsr-field select{appearance:none;-webkit-appearance:none;padding-right:40px;cursor:pointer;background-repeat:no-repeat;background-position:right 14px center;background-size:16px;
        background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23b3121f' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")}
      .dsr-field input::placeholder{color:#b48a8f}
      .dsr-field input:hover,.dsr-field select:hover{border-color:#eba5ab}
      .dsr-field input:focus,.dsr-field select:focus{border-color:var(--a1);background-color:#fff;box-shadow:0 0 0 4px rgba(225,29,46,.12)}
      .dsr-searchbox{position:relative}
      .dsr-searchbox svg{position:absolute;left:14px;bottom:14px;color:var(--a1);pointer-events:none}
      .dsr-searchbox input{padding-left:42px}
      .dsr-clear{margin-top:16px}

      /* tables */
      .dsr-table-wrap{overflow:auto;border:1px solid var(--line);border-radius:16px}
      .dsr-table{width:100%;min-width:720px;border-collapse:separate;border-spacing:0}
      .dsr-table th{position:sticky;top:0;text-align:left;padding:14px 16px;background:var(--soft);color:var(--a2);font-size:11.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;border-bottom:1px solid var(--line);white-space:nowrap}
      .dsr-table td{padding:14px 16px;border-bottom:1px solid #f8e6e8;font-size:14px;white-space:nowrap;vertical-align:middle}
      .dsr-table tbody tr{transition:background .2s ease}
      .dsr-table tbody tr:hover{background:#fff8f8}
      .dsr-table tbody tr:last-child td{border-bottom:0}
      .dsr-table .num{text-align:center}
      .dsr-staff{display:flex;align-items:center;gap:12px;font-weight:700}
      .dsr-avatar{flex:none;display:grid;place-items:center;width:36px;height:36px;border-radius:12px;background:linear-gradient(135deg,var(--a1),var(--a2));color:#fff;font-size:13px;font-weight:800;box-shadow:0 10px 16px -10px rgba(179,18,31,.9)}
      .dsr-ref{font-weight:700;color:var(--a3)}
      .dsr-progress{display:flex;align-items:center;gap:10px;min-width:150px}
      .dsr-bar{flex:1;height:8px;border-radius:999px;background:#f8e6e8;overflow:hidden}
      .dsr-bar i{display:block;height:100%;border-radius:999px;background:linear-gradient(90deg,var(--a1),var(--a2))}
      .dsr-progress em{min-width:38px;font-style:normal;font-size:12.5px;font-weight:800;color:var(--a2)}
      .dsr-chip{display:inline-block;padding:4px 12px;border-radius:999px;background:#fff6f6;border:1px solid #f7e1e3;color:var(--muted);font-size:12.5px;font-weight:700}
      .dsr-chip.rep{background:var(--soft);border-color:#f7c9ce;color:var(--a2)}
      .dsr-pill{display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:999px;font-size:12.5px;font-weight:800;background:#fff8e8;color:#8a5b00}
      .dsr-pill::before{content:"";width:7px;height:7px;border-radius:50%;background:currentColor}
      .dsr-pill.delivered{background:#effaf3;color:var(--ok)}
      .dsr-pill.cancelled{background:#f4f1f1;color:#8a7a7c}

      .dsr-empty{padding:48px 20px;text-align:center;background:#fffafa;border:1.5px dashed var(--line);border-radius:16px;color:var(--muted);font-size:15.5px}
      .dsr-error{margin:0 0 20px;padding:14px 18px;border-radius:14px;background:#fff0f1;border:1px solid #f7c9ce;color:var(--a2);font-size:14.5px;font-weight:600;line-height:1.5}
      .dsr-footer{display:flex;justify-content:flex-start;margin-top:8px}

      @keyframes dsr-in{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
      @keyframes dsr-rot{to{transform:rotate(360deg)}}
      @media(max-width:1100px){.dsr-filters{grid-template-columns:repeat(3,minmax(0,1fr))}.dsr-searchbox{grid-column:1/-1}}
      @media(max-width:1000px){.dsr-stats{grid-template-columns:repeat(2,minmax(0,1fr))}}
      @media(max-width:720px){
        .dsr-page{padding:18px 14px 64px}.dsr-banner{padding:24px 20px;border-radius:20px}
        .dsr-actions,.dsr-actions .dsr-btn{width:100%}.dsr-panel{padding:20px 16px;border-radius:18px}
        .dsr-filters{grid-template-columns:1fr 1fr}
      }
      @media(max-width:480px){.dsr-stats{grid-template-columns:1fr}.dsr-filters{grid-template-columns:1fr}}
      @media(prefers-reduced-motion:reduce){.dsr-root *,.dsr-root *::before,.dsr-root *::after{transition:none!important;animation:none!important}}
    `}),(0,q.jsxs)(`main`,{className:`dsr-page`,children:[(0,q.jsxs)(`header`,{className:`dsr-banner`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`span`,{className:`dsr-eyebrow`,children:`DELIVERY MANAGEMENT`}),(0,q.jsx)(`h1`,{children:`Delivery Staff Report`}),(0,q.jsx)(`p`,{children:`Track assigned orders, completed deliveries and replacement deliveries staff-wise.`})]}),(0,q.jsx)(`div`,{className:`dsr-actions`,children:(0,q.jsxs)(`button`,{type:`button`,className:`dsr-btn ghost`,onClick:y,disabled:i,children:[(0,q.jsx)(ta,{size:16,className:i?`dsr-spin`:``}),` Refresh`]})})]}),o&&(0,q.jsx)(`div`,{className:`dsr-error`,children:o}),(0,q.jsxs)(`section`,{className:`dsr-stats`,children:[(0,q.jsx)(E,{title:`Total Assigned`,value:S.assigned,Icon:Hi}),(0,q.jsx)(E,{title:`Delivered`,value:S.delivered,Icon:Rr}),(0,q.jsx)(E,{title:`Pending`,value:S.pending,Icon:Jr}),(0,q.jsx)(E,{title:`Replacement Deliveries`,value:S.replacements,Icon:ja})]}),(0,q.jsxs)(`section`,{className:`dsr-panel`,children:[(0,q.jsx)(`div`,{className:`dsr-panel-head`,children:(0,q.jsxs)(`div`,{className:`dsr-title`,children:[(0,q.jsx)(ui,{}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`h2`,{children:`Filters`}),(0,q.jsx)(`small`,{children:`Narrow the report by staff, status or date.`})]})]})}),(0,q.jsxs)(`div`,{className:`dsr-filters`,children:[(0,q.jsxs)(`label`,{className:`dsr-field dsr-searchbox`,children:[`Search`,(0,q.jsx)(la,{size:18}),(0,q.jsx)(`input`,{value:c,onChange:e=>l(e.target.value),placeholder:`Staff, order or customer`})]}),(0,q.jsxs)(`label`,{className:`dsr-field`,children:[`Delivery Staff`,(0,q.jsxs)(`select`,{value:u,onChange:e=>d(e.target.value),children:[(0,q.jsx)(`option`,{value:`all`,children:`All staff`}),n.map(e=>(0,q.jsx)(`option`,{value:e.id,children:e.full_name},e.id))]})]}),(0,q.jsxs)(`label`,{className:`dsr-field`,children:[`Status`,(0,q.jsxs)(`select`,{value:f,onChange:e=>p(e.target.value),children:[(0,q.jsx)(`option`,{value:`all`,children:`All statuses`}),(0,q.jsx)(`option`,{value:`delivered`,children:`Delivered`}),(0,q.jsx)(`option`,{value:`pending`,children:`Pending`}),(0,q.jsx)(`option`,{value:`cancelled`,children:`Cancelled`})]})]}),(0,q.jsxs)(`label`,{className:`dsr-field`,children:[`From Date`,(0,q.jsx)(`input`,{type:`date`,value:m,onChange:e=>h(e.target.value)})]}),(0,q.jsxs)(`label`,{className:`dsr-field`,children:[`To Date`,(0,q.jsx)(`input`,{type:`date`,value:g,onChange:e=>v(e.target.value)})]})]}),C&&(0,q.jsx)(`button`,{type:`button`,className:`dsr-btn dsr-clear`,onClick:w,children:`Clear filters`})]}),(0,q.jsxs)(`section`,{className:`dsr-panel`,children:[(0,q.jsx)(`div`,{className:`dsr-panel-head`,children:(0,q.jsxs)(`div`,{className:`dsr-title`,children:[(0,q.jsx)(Ga,{}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`h2`,{children:`Staff-wise Summary`}),(0,q.jsxs)(`small`,{children:[x.length,` staff members`]})]})]})}),i?(0,q.jsx)(`div`,{className:`dsr-empty`,children:`Loading report…`}):x.length?(0,q.jsx)(`div`,{className:`dsr-table-wrap`,children:(0,q.jsxs)(`table`,{className:`dsr-table`,children:[(0,q.jsx)(`thead`,{children:(0,q.jsxs)(`tr`,{children:[(0,q.jsx)(`th`,{children:`Delivery Staff`}),(0,q.jsx)(`th`,{className:`num`,children:`Total Assigned`}),(0,q.jsx)(`th`,{className:`num`,children:`Delivered`}),(0,q.jsx)(`th`,{className:`num`,children:`Pending`}),(0,q.jsx)(`th`,{className:`num`,children:`Replacements`}),(0,q.jsx)(`th`,{children:`Completion`})]})}),(0,q.jsx)(`tbody`,{children:x.map(e=>{let t=e.assigned?Math.round(e.delivered/e.assigned*100):0;return(0,q.jsxs)(`tr`,{children:[(0,q.jsx)(`td`,{children:(0,q.jsxs)(`div`,{className:`dsr-staff`,children:[(0,q.jsx)(`span`,{className:`dsr-avatar`,children:Gs(e.name)}),e.name]})}),(0,q.jsx)(`td`,{className:`num`,children:e.assigned}),(0,q.jsx)(`td`,{className:`num`,children:e.delivered}),(0,q.jsx)(`td`,{className:`num`,children:e.pending}),(0,q.jsx)(`td`,{className:`num`,children:e.replacements}),(0,q.jsx)(`td`,{children:(0,q.jsxs)(`div`,{className:`dsr-progress`,children:[(0,q.jsx)(`div`,{className:`dsr-bar`,children:(0,q.jsx)(`i`,{style:{width:`${t}%`}})}),(0,q.jsxs)(`em`,{children:[t,`%`]})]})})]},e.id)})})]})}):(0,q.jsx)(`div`,{className:`dsr-empty`,children:`No delivery records found for the selected filters.`})]}),(0,q.jsxs)(`section`,{className:`dsr-panel`,children:[(0,q.jsxs)(`div`,{className:`dsr-panel-head`,children:[(0,q.jsxs)(`div`,{className:`dsr-title`,children:[(0,q.jsx)(Kr,{}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`h2`,{children:`Delivery Records`}),(0,q.jsxs)(`small`,{children:[b.length,` records`]})]})]}),(0,q.jsxs)(`button`,{type:`button`,className:`dsr-btn red`,onClick:T,disabled:!b.length,children:[(0,q.jsx)(ni,{size:16}),` Export CSV`]})]}),i?(0,q.jsx)(`div`,{className:`dsr-empty`,children:`Loading records…`}):b.length?(0,q.jsx)(`div`,{className:`dsr-table-wrap`,children:(0,q.jsxs)(`table`,{className:`dsr-table`,children:[(0,q.jsx)(`thead`,{children:(0,q.jsxs)(`tr`,{children:[(0,q.jsx)(`th`,{children:`Staff`}),(0,q.jsx)(`th`,{children:`Order / Reference`}),(0,q.jsx)(`th`,{children:`Type`}),(0,q.jsx)(`th`,{children:`Customer`}),(0,q.jsx)(`th`,{children:`Assigned Date`}),(0,q.jsx)(`th`,{children:`Status`})]})}),(0,q.jsx)(`tbody`,{children:b.map(e=>(0,q.jsxs)(`tr`,{children:[(0,q.jsx)(`td`,{children:(0,q.jsxs)(`div`,{className:`dsr-staff`,children:[(0,q.jsx)(`span`,{className:`dsr-avatar`,children:Gs(e.staff_name)}),e.staff_name]})}),(0,q.jsx)(`td`,{children:(0,q.jsx)(`span`,{className:`dsr-ref`,children:e.reference||`—`})}),(0,q.jsx)(`td`,{children:(0,q.jsx)(`span`,{className:`dsr-chip ${e.delivery_type===`Replacement`?`rep`:``}`,children:e.delivery_type})}),(0,q.jsx)(`td`,{children:e.customer_name||`—`}),(0,q.jsx)(`td`,{children:Us(e.assigned_at)}),(0,q.jsx)(`td`,{children:(0,q.jsx)(`span`,{className:`dsr-pill ${e.report_status}`,children:Ws(e.report_status)})})]},e.record_id))})]})}):(0,q.jsx)(`div`,{className:`dsr-empty`,children:`No delivery records found.`})]})]})]})}var qs=`
.login-page {
  --red-1: #e11d2e;
  --red-2: #b3121f;
  --red-3: #7a0b14;
  --red-soft: #fdecee;
  --red-line: #f3d3d6;
  --muted: #7c5b5f;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  position: relative;
  isolation: isolate;
  overflow: hidden;
  width: 100%;
  min-height: 100vh;
  padding: 24px 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--red-1) 0%, var(--red-2) 55%, var(--red-3) 100%);
}
.login-page *,
.login-page *::before,
.login-page *::after {
  box-sizing: border-box;
}

/* animated grid + glow behind the card */
.login-page::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background-image: linear-gradient(rgba(255, 255, 255, 0.07) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.07) 1px, transparent 1px);
  background-size: 48px 48px;
  mask-image: radial-gradient(ellipse at 50% 50%, #000 0%, transparent 72%);
  -webkit-mask-image: radial-gradient(ellipse at 50% 50%, #000 0%, transparent 72%);
  animation: al-grid 24s linear infinite;
}
.login-page::after {
  content: "";
  position: absolute;
  z-index: -1;
  width: 460px;
  height: 460px;
  top: -140px;
  right: -100px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  filter: blur(70px);
  animation: al-orb 14s ease-in-out infinite;
}

/* ---------- Card ---------- */
.login-page .login-card {
  position: relative;
  width: 100%;
  max-width: 430px;
  padding: 38px 34px 28px;
  background: #ffffff;
  border-radius: 28px;
  box-shadow: 0 50px 90px -40px rgba(40, 0, 6, 0.85);
  animation: al-card-in 0.9s var(--ease) both;
}
.login-page .login-brand {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  margin-bottom: 24px;
  color: var(--red-3);
  font-size: 21px;
  font-weight: 900;
  letter-spacing: -0.5px;
  text-decoration: none;
  animation: al-rise 0.7s var(--ease) 0.15s both;
}
.login-page .login-brand svg {
  padding: 8px;
  box-sizing: content-box;
  color: #ffffff;
  background: linear-gradient(135deg, var(--red-1), var(--red-2));
  border-radius: 12px;
  box-shadow: 0 10px 20px -10px rgba(179, 18, 31, 0.9);
  transition: transform 0.5s var(--ease);
}
.login-page .login-brand:hover svg {
  transform: rotate(-10deg) scale(1.08);
}
.login-page .login-brand .brand-accent {
  color: var(--red-1);
}

.login-page .login-heading {
  margin-bottom: 22px;
  text-align: center;
  animation: al-rise 0.7s var(--ease) 0.22s both;
}
.login-page .login-icon {
  position: relative;
  width: 60px;
  height: 60px;
  margin: 0 auto 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--red-1);
  background: var(--red-soft);
  border: 1px solid #f7c9ce;
  border-radius: 20px;
  animation: al-float 4.5s ease-in-out infinite;
}
.login-page .login-icon::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  border: 2px solid var(--red-1);
  animation: al-ring 2.6s ease-out infinite;
}
.login-page .login-heading h2 {
  margin: 0 0 6px;
  color: var(--red-3);
  font-size: 26px;
  font-weight: 800;
  letter-spacing: -0.03em;
}
.login-page .login-heading p {
  margin: 0;
  color: var(--muted);
  font-size: 14px;
}

/* ---------- Form ---------- */
.login-page form > * {
  opacity: 0;
  animation: al-rise 0.6s var(--ease) forwards;
}
.login-page form > *:nth-child(1) { animation-delay: 0.30s; }
.login-page form > *:nth-child(2) { animation-delay: 0.36s; }
.login-page form > *:nth-child(3) { animation-delay: 0.42s; }
.login-page form > *:nth-child(4) { animation-delay: 0.48s; }
.login-page form > *:nth-child(5) { animation-delay: 0.54s; }
.login-page form > *:nth-child(n+6) { animation-delay: 0.6s; }

.login-page form label {
  display: block;
  margin: 16px 0 8px;
  color: var(--red-2);
  font-size: 13px;
  font-weight: 750;
}
.login-page .input-wrapper {
  display: flex;
  align-items: center;
  gap: 11px;
  height: 50px;
  padding: 0 16px;
  color: #b48a8f;
  background: #fff6f6;
  border: 1.5px solid var(--red-line);
  border-radius: 14px;
  transition: border-color 0.3s ease, background 0.3s ease, box-shadow 0.4s var(--ease),
    color 0.3s ease;
}
.login-page .input-wrapper svg {
  flex: none;
  transition: transform 0.4s var(--ease);
}
.login-page .input-wrapper:hover {
  border-color: #eba5ab;
}
.login-page .input-wrapper:focus-within {
  color: var(--red-1);
  background: #ffffff;
  border-color: var(--red-1);
  box-shadow: 0 0 0 4px rgba(225, 29, 46, 0.13), 0 14px 26px -18px rgba(225, 29, 46, 0.7);
}
.login-page .input-wrapper:focus-within svg {
  transform: scale(1.15) rotate(-8deg);
}
.login-page .input-wrapper input {
  flex: 1;
  min-width: 0;
  height: 100%;
  padding: 0;
  color: var(--red-3);
  font-family: inherit;
  font-size: 14.5px;
  background: transparent;
  border: 0;
  outline: none;
  box-shadow: none;
}
.login-page .input-wrapper input::placeholder {
  color: #b48a8f;
}

.login-page .error-message {
  margin: 16px 0 0;
  padding: 11px 14px;
  color: var(--red-3);
  background: #fff1f2;
  border: 1px solid #f0a0a8;
  border-left: 4px solid var(--red-1);
  border-radius: 12px;
  font-size: 13px;
  font-weight: 600;
  animation: al-shake 0.45s ease both;
}

.login-page .primary-btn {
  position: relative;
  overflow: hidden;
  width: 100%;
  height: 52px;
  margin-top: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: #ffffff;
  background: linear-gradient(135deg, var(--red-1), var(--red-2));
  border: 0;
  border-radius: 14px;
  box-shadow: 0 16px 28px -14px rgba(179, 18, 31, 0.95);
  font-family: inherit;
  font-size: 15px;
  font-weight: 750;
  cursor: pointer;
  transition: transform 0.3s var(--ease), box-shadow 0.3s ease, opacity 0.3s ease;
}
.login-page .primary-btn::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(110deg, transparent 30%, rgba(255, 255, 255, 0.4) 50%, transparent 70%);
  transform: translateX(-120%);
  animation: al-sheen 4.5s ease-in-out infinite 1.5s;
}
.login-page .primary-btn:hover:not(:disabled) {
  transform: translateY(-3px);
  box-shadow: 0 22px 34px -14px rgba(179, 18, 31, 1);
}
.login-page .primary-btn:active:not(:disabled) {
  transform: scale(0.98);
}
.login-page .primary-btn:disabled {
  opacity: 0.85;
  cursor: progress;
}
.login-page .primary-btn:disabled::before {
  content: "";
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.4);
  border-top-color: #ffffff;
  border-radius: 50%;
  animation: al-spin 0.7s linear infinite;
}

.login-page .back-link {
  display: block;
  margin-top: 22px;
  color: var(--red-2);
  text-align: center;
  font-size: 13.5px;
  font-weight: 700;
  text-decoration: none;
  transition: color 0.25s ease, transform 0.35s var(--ease);
  animation: al-rise 0.6s var(--ease) 0.7s both;
}
.login-page .back-link:hover {
  color: var(--red-1);
  transform: translateX(-4px);
}

/* ---------- Keyframes ---------- */
@keyframes al-card-in {
  from { opacity: 0; transform: translateY(34px) scale(0.96); }
  to   { opacity: 1; transform: none; }
}
@keyframes al-rise {
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: none; }
}
@keyframes al-float {
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(-6px); }
}
@keyframes al-ring {
  0%   { opacity: 0.6; transform: scale(1); }
  100% { opacity: 0; transform: scale(1.5); }
}
@keyframes al-grid {
  to { background-position: 48px 48px; }
}
@keyframes al-orb {
  0%, 100% { transform: translate(0, 0); }
  50%      { transform: translate(-30px, 30px); }
}
@keyframes al-sheen {
  0%, 60% { transform: translateX(-120%); }
  100%    { transform: translateX(120%); }
}
@keyframes al-shake {
  0%   { opacity: 0; transform: translateX(-8px); }
  30%  { opacity: 1; transform: translateX(7px); }
  60%  { transform: translateX(-4px); }
  100% { transform: none; }
}
@keyframes al-spin {
  to { transform: rotate(360deg); }
}

.login-page a:focus-visible,
.login-page button:focus-visible {
  outline: 2px solid var(--red-1);
  outline-offset: 3px;
}

@media (max-width: 480px) {
  .login-page .login-card {
    padding: 30px 22px 24px;
    border-radius: 24px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .login-page *,
  .login-page *::before,
  .login-page *::after {
    animation: none !important;
    transition: none !important;
  }
  .login-page form > *,
  .login-page .login-brand,
  .login-page .login-heading,
  .login-page .back-link {
    opacity: 1;
  }
}
`;function Js(){let e=it(),[t,n]=(0,_.useState)(``),[r,i]=(0,_.useState)(``),[a,o]=(0,_.useState)(!1),[s,c]=(0,_.useState)(``);async function l(n){n.preventDefault();try{o(!0),c(``),await K(`/admin/login`,{method:`POST`,body:JSON.stringify({username:t,password:r})}),localStorage.setItem(`admin_session_active`,`1`),e(`/admin/dashboard`)}catch(e){c(e.message)}finally{o(!1)}}return(0,q.jsxs)(`div`,{className:`login-page`,children:[(0,q.jsx)(`style`,{children:qs}),(0,q.jsxs)(`div`,{className:`login-card`,children:[(0,q.jsxs)(G,{to:`/`,className:`brand login-brand`,children:[(0,q.jsx)(ha,{size:26}),(0,q.jsxs)(`span`,{children:[`Vibrant`,(0,q.jsx)(`span`,{className:`brand-accent`,children:`Infotech`})]})]}),(0,q.jsxs)(`div`,{className:`login-heading`,children:[(0,q.jsx)(`div`,{className:`login-icon`,children:(0,q.jsx)(Si,{size:25})}),(0,q.jsx)(`h2`,{children:`Admin Login`}),(0,q.jsx)(`p`,{children:`Sign in to manage your products.`})]}),(0,q.jsxs)(`form`,{onSubmit:l,children:[(0,q.jsx)(`label`,{children:`Username`}),(0,q.jsxs)(`div`,{className:`input-wrapper`,children:[(0,q.jsx)(Ua,{size:18}),(0,q.jsx)(`input`,{value:t,onChange:e=>n(e.target.value),placeholder:`Enter username`,required:!0})]}),(0,q.jsx)(`label`,{children:`Password`}),(0,q.jsxs)(`div`,{className:`input-wrapper`,children:[(0,q.jsx)(Si,{size:18}),(0,q.jsx)(`input`,{type:`password`,value:r,onChange:e=>i(e.target.value),placeholder:`Enter password`,required:!0})]}),s&&(0,q.jsx)(`p`,{className:`error-message`,children:s}),(0,q.jsx)(`button`,{className:`primary-btn`,disabled:a,children:a?`Signing in...`:`Sign In`})]}),(0,q.jsx)(G,{to:`/`,className:`back-link`,children:`← Back to website`})]})]})}function Ys(){try{return JSON.parse(localStorage.getItem(`admin_access`)||`null`)}catch{return null}}function Xs(){return(0,_.useMemo)(()=>{let e=Ys(),t=e?.role===`master`;return{admin:e,isMaster:t,can:(n,r=`view`)=>t||e?.permissions?.[n]?.[r]===!0}},[])}var Zs=`
.vdo { min-height:100vh; color:#3b1f23; background:radial-gradient(900px 420px at 100% -80px,rgba(225,29,46,.07),transparent 70%),#fffafa; font-family:"DM Sans",system-ui,sans-serif; }
.vdo * { box-sizing:border-box; }
.vdo-wrap { max-width:1440px; margin:auto; padding:30px 5% 70px; }
.vdo-head { display:flex; justify-content:space-between; align-items:flex-start; gap:18px; margin-bottom:24px; flex-wrap:wrap; }
.vdo-head h1 { margin:0; font-size:clamp(26px,3vw,36px); color:#7a0b14; letter-spacing:-.04em; }
.vdo-head p { margin:7px 0 0; color:#85666a; }
.vdo-actions { display:flex; align-items:center; gap:10px; flex-wrap:wrap; }
.vdo-btn,.vdo-select { min-height:42px; border:1px solid #f0d5d8; border-radius:11px; background:#fff; color:#542a30; padding:0 13px; font:600 13px inherit; }
.vdo-btn { display:inline-flex; align-items:center; gap:8px; cursor:pointer; }
.vdo-btn.primary { background:linear-gradient(135deg,#e11d2e,#b3121f); border-color:transparent; color:#fff; }
.vdo-btn:disabled { opacity:.6; cursor:wait; }
.vdo-alert { padding:13px 16px; border-radius:12px; margin-bottom:18px; background:#fff0f1; border:1px solid #f2c8cc; color:#9c1723; }
.vdo-grid { display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:15px; margin-bottom:20px; }
.vdo-card { background:#fff; border:1px solid #f0d9dc; border-radius:17px; padding:19px; box-shadow:0 15px 30px -28px rgba(122,11,20,.45); min-width:0; }
.vdo-kpi-top { display:flex; justify-content:space-between; align-items:center; gap:10px; color:#84676b; font-size:13px; font-weight:700; }
.vdo-icon { width:39px; height:39px; display:grid; place-items:center; border-radius:12px; background:#ffffff; color:#cf1d2c; }
.vdo-value { margin:13px 0 4px; font-size:clamp(24px,2.4vw,31px); font-weight:850; letter-spacing:-.04em; color:#7a0b14; }
.vdo-sub { color:#987d80; font-size:12px; }
.vdo-main { display:grid; grid-template-columns:minmax(0,1.55fr) minmax(280px,.9fr); gap:18px; margin-bottom:18px; }
.vdo-section-title { display:flex; align-items:center; justify-content:space-between; gap:12px; margin-bottom:17px; }
.vdo-section-title h2 { margin:0; color:#63232b; font-size:17px; }
.vdo-section-title span { color:#987d80; font-size:12px; }
.vdo-bars { height:230px; display:flex; align-items:flex-end; gap:clamp(4px,1vw,12px); padding:12px 2px 0; border-bottom:1px solid #f1dfe1; }
.vdo-bar-col { flex:1; min-width:0; height:100%; display:flex; flex-direction:column; justify-content:flex-end; align-items:center; gap:7px; }
.vdo-bar-track { height:190px; width:100%; display:flex; align-items:flex-end; justify-content:center; }
.vdo-bar { width:min(30px,70%); min-height:3px; border-radius:7px 7px 2px 2px; background:linear-gradient(180deg,#f15a66,#bd1423); transition:height .25s ease; }
.vdo-bar-label { color:#987d80; font-size:10px; white-space:nowrap; }
.vdo-legend { display:flex; gap:15px; flex-wrap:wrap; color:#85666a; font-size:12px; margin-top:14px; }
.vdo-dot { display:inline-block; width:8px; height:8px; border-radius:50%; background:#d51f30; margin-right:6px; }
.vdo-status-list { display:flex; flex-direction:column; gap:14px; }
.vdo-status-row { display:grid; grid-template-columns:105px 1fr 35px; gap:10px; align-items:center; font-size:12px; color:#76565b; }
.vdo-track { height:9px; background:#fff0f1; border-radius:99px; overflow:hidden; }
.vdo-fill { height:100%; background:linear-gradient(90deg,#ed5260,#b3121f); border-radius:99px; }
.vdo-lower { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:18px; }
.vdo-metric { display:flex; justify-content:space-between; gap:12px; padding:12px 0; border-bottom:1px solid #f7e8e9; }
.vdo-metric:last-child { border-bottom:0; }
.vdo-metric strong { color:#7a0b14; }
.vdo-metric span { color:#86696d; font-size:13px; }
.vdo-links { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:9px; }
.vdo-link { display:flex; align-items:center; gap:8px; min-height:42px; padding:10px; border:1px solid #f1dcdf; border-radius:10px; color:#7b2730; font-size:12px; font-weight:700; background:#fffafa; }
.vdo-link:hover { border-color:#e11d2e; background:#fff2f3; }
.vdo-empty { color:#987d80; font-size:13px; padding:18px 0; }
.vdo-loading { display:flex; align-items:center; gap:10px; color:#896c70; padding:40px 0; }
@media(max-width:1050px){.vdo-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.vdo-lower{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:760px){.vdo-main{grid-template-columns:1fr}.vdo-lower{grid-template-columns:1fr}.vdo-wrap{padding:22px 16px 50px}.vdo-head{align-items:stretch}}
@media(max-width:430px){.vdo-grid{grid-template-columns:1fr 1fr;gap:9px}.vdo-card{padding:13px}.vdo-value{font-size:22px}.vdo-status-row{grid-template-columns:88px 1fr 25px}}
.vdo-head { position:relative; overflow:hidden; align-items:center; padding:28px 30px; border-radius:24px; color:#fff; background:linear-gradient(120deg,#ef2b3d,#b81425 55%,#6f0c16); box-shadow:0 18px 40px rgba(162,15,27,.2); }
.vdo-head::after { content:""; position:absolute; width:280px; height:280px; border-radius:50%; right:-70px; top:-150px; background:rgba(255,255,255,.09); }
.vdo-head > * { position:relative; z-index:1; }
.vdo .vdo-head h1 { color:#fff; }
.vdo .vdo-head p { color:#ffe1e4; }
.vdo-head .vdo-select { display:inline-flex; align-items:center; }
.vdo-head input { border:0; background:transparent; font:inherit; color:inherit; }
.vdo-head .vdo-btn.primary { background:#fff; color:#b3121f; }
.vdo-card { border-radius:20px; box-shadow:0 10px 30px rgba(90,16,26,.06); }
.vdo-grid .vdo-card { position:relative; overflow:hidden; border-top:4px solid var(--c); transition:transform .2s, box-shadow .2s; }
.vdo-grid .vdo-card:hover { transform:translateY(-4px); box-shadow:0 18px 34px rgba(90,16,26,.12); }
.vdo-grid .vdo-icon { color:var(--c); background:color-mix(in srgb,var(--c) 12%,#fff); width:44px; height:44px; border-radius:14px; }
.vdo-grid .vdo-value { color:#3b1f23; }
.vdo-bar-col { position:relative; border-radius:8px; }
.vdo-bar-col:hover { background:#fff3f4; }
.vdo-bar-col:hover .vdo-bar { filter:brightness(1.15); }
.vdo-bar-label { height:13px; }
.vdo-donut-wrap { display:flex; flex-direction:column; align-items:center; gap:20px; }
.vdo-donut { width:170px; height:170px; border-radius:50%; display:grid; place-items:center; }
.vdo-donut div { width:118px; height:118px; border-radius:50%; background:#fff; display:flex; flex-direction:column; align-items:center; justify-content:center; }
.vdo-donut strong { font-size:28px; color:#3b1f23; }
.vdo-donut span { font-size:11px; color:#987d80; }
.vdo-status-list { width:100%; gap:11px; }
.vdo-status-row { display:flex; font-size:13px; text-transform:capitalize; }
.vdo-status-row i { width:10px; height:10px; border-radius:3px; flex:none; }
.vdo-status-row span { flex:1; }
.vdo-lower .vdo-card { display:flex; flex-direction:column; }
.vdo-lower .vdo-link { justify-content:center; margin-top:auto; }
.vdo-section-title h2 { display:flex; align-items:center; gap:9px; }
.vdo-section-title h2::before { content:""; width:4px; height:18px; border-radius:4px; background:#e11d2e; }
.vdo-link { transition:transform .15s, background .15s; text-decoration:none; }
.vdo-link:hover { transform:translateY(-2px); }
.vdo-rank { display:flex; align-items:center; gap:12px; padding:11px 0; }
.vdo-rank b { width:30px; height:30px; flex:none; display:grid; place-items:center; border-radius:10px; background:#ffffff; color:#b3121f; font-size:12px; }
.vdo-rank div { flex:1; min-width:0; font-size:13px; }
.vdo-rank .vdo-track { height:6px; margin-top:6px; }
.vdo-rank strong { font-size:13px; color:#7a0b14; white-space:nowrap; }
.vdo-btn:focus-visible,.vdo-link:focus-visible { outline:3px solid rgba(225,29,46,.4); outline-offset:2px; }
.vdo-spin { animation:vdo-spin .9s linear infinite; }
@keyframes vdo-spin { to { transform:rotate(360deg); } }
@media(max-width:760px){.vdo-head{padding:22px 18px}}
@media(prefers-reduced-motion:reduce){.vdo *{animation:none!important;transition:none!important}}
`,Qs=e=>`₹${Number(e||0).toLocaleString(`en-IN`,{maximumFractionDigits:0})}`,$s=e=>Number(e||0).toLocaleString(`en-IN`),ec=e=>`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`,tc=()=>ec(new Date),nc=()=>{let e=new Date;return e.setDate(e.getDate()-29),ec(e)},rc=6e4,ic={delivered:`#16a05d`,cancelled:`#d91f30`,pending:`#e9a100`,confirmed:`#2b6fd6`,processing:`#7b4ddb`,shipped:`#0e9aa7`,out_for_delivery:`#f06a1d`},ac=[`#8a5a62`,`#c2417a`,`#5c7c2f`,`#4b5bbd`];function oc({icon:e,label:t,value:n,note:r,color:i}){return(0,q.jsxs)(`article`,{className:`vdo-card`,style:{"--c":i},children:[(0,q.jsxs)(`div`,{className:`vdo-kpi-top`,children:[(0,q.jsx)(`span`,{children:t}),(0,q.jsx)(`span`,{className:`vdo-icon`,children:(0,q.jsx)(e,{size:19})})]}),(0,q.jsx)(`div`,{className:`vdo-value`,children:n}),(0,q.jsx)(`div`,{className:`vdo-sub`,children:r})]})}function sc(){let{can:e}=Xs(),[t,n]=(0,_.useState)(nc),[r,i]=(0,_.useState)(tc),[a,o]=(0,_.useState)(null),[s,c]=(0,_.useState)(!0),[l,u]=(0,_.useState)(!1),[d,f]=(0,_.useState)(``),[p,m]=(0,_.useState)(null),h=(0,_.useCallback)(async(e=!1)=>{try{e?u(!0):c(!0),f(``);let n=await K(`/reports/summary?from=${encodeURIComponent(t)}&to=${encodeURIComponent(r)}`);o(n),m(new Date)}catch(e){f(e.message||`Unable to load dashboard analytics.`)}finally{c(!1),u(!1)}},[t,r]);(0,_.useEffect)(()=>{h()},[h]),(0,_.useEffect)(()=>{let e=()=>{document.hidden||h(!0)},t=setInterval(e,rc);return document.addEventListener(`visibilitychange`,e),()=>{clearInterval(t),document.removeEventListener(`visibilitychange`,e)}},[h]);let g=a?.sales||{},v=a?.products||{},y=a?.cod_collections||{},b=a?.order_statuses||[],x=a?.daily_sales||[],S=a?.payments||[],C=a?.delivery||[],w=a?.top_products||[],T=(0,_.useMemo)(()=>Math.max(1,...x.map(e=>Number(e.order_value||0))),[x]),E=b.filter(e=>![`delivered`,`cancelled`].includes(String(e.status||``).toLowerCase())).reduce((e,t)=>e+Number(t.total||0),0),D=S.filter(e=>String(e.payment_status||``).toLowerCase()===`paid`).reduce((e,t)=>e+Number(t.amount||0),0),O=S.reduce((e,t)=>e+Number(t.total_orders||0),0),k=b.map((e,t)=>({name:String(e.status||`Unknown`),total:Number(e.total||0),color:ic[String(e.status||``).toLowerCase()]||ac[t%ac.length]})),A=k.reduce((e,t)=>e+t.total,0),j=0,M=A?`conic-gradient(${k.map(e=>{let t=j;return j+=e.total/A*100,`${e.color} ${t}% ${j}%`}).join(`, `)})`:`#fff0f1`,N=Math.max(1,Math.ceil(x.length/8)),P=Math.max(1,...w.map(e=>Number(e.units_sold||0)));return(0,q.jsxs)(`div`,{className:`vdo`,children:[(0,q.jsx)(`style`,{children:Zs}),(0,q.jsx)(oo,{admin:!0}),(0,q.jsxs)(`main`,{className:`vdo-wrap`,children:[(0,q.jsxs)(`header`,{className:`vdo-head`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`h1`,{children:`Business Overview`}),(0,q.jsx)(`p`,{children:`Your store performance at a glance.`}),(0,q.jsxs)(`p`,{style:{fontSize:12},children:[`Auto-refreshes every minute`,p?` · Last updated ${p.toLocaleTimeString(`en-IN`)}`:``]})]}),(0,q.jsxs)(`div`,{className:`vdo-actions`,children:[(0,q.jsxs)(`label`,{className:`vdo-select`,children:[(0,q.jsx)(Sr,{size:14,style:{verticalAlign:`middle`,marginRight:7}}),(0,q.jsx)(`input`,{"aria-label":`From date`,type:`date`,value:t,max:r,onChange:e=>n(e.target.value)})]}),(0,q.jsxs)(`label`,{className:`vdo-select`,children:[(0,q.jsx)(`span`,{style:{marginRight:7},children:`To`}),(0,q.jsx)(`input`,{"aria-label":`To date`,type:`date`,value:r,min:t,max:tc(),onChange:e=>i(e.target.value)})]}),(0,q.jsxs)(`button`,{className:`vdo-btn primary`,onClick:()=>h(!0),disabled:l,children:[(0,q.jsx)(ta,{size:15,className:l?`vdo-spin`:``}),l?`Refreshing`:`Refresh`]})]})]}),d&&(0,q.jsxs)(`div`,{className:`vdo-alert`,children:[(0,q.jsx)(ka,{size:16,style:{verticalAlign:`middle`,marginRight:8}}),d,` `,(0,q.jsx)(`button`,{className:`vdo-btn`,onClick:()=>h(),children:`Retry`})]}),s&&!a?(0,q.jsxs)(`div`,{className:`vdo-loading`,children:[(0,q.jsx)(ta,{size:18}),` Loading business analytics…`]}):(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(`section`,{className:`vdo-grid`,children:[(0,q.jsx)(oc,{icon:qa,label:`Collected revenue`,color:`#16a05d`,value:Qs(g.collected_revenue),note:`Paid orders in selected period`}),(0,q.jsx)(oc,{icon:ha,label:`Total orders`,color:`#2b6fd6`,value:$s(g.total_orders),note:`${$s(E)} not yet delivered or cancelled`}),(0,q.jsx)(oc,{icon:Da,label:`Average order value`,color:`#7b4ddb`,value:Qs(g.average_order_value),note:`Excludes cancelled orders`}),(0,q.jsx)(oc,{icon:Wr,label:`Cancelled orders`,color:`#d91f30`,value:$s(g.cancelled_orders),note:`Orders cancelled in selected period`})]}),(0,q.jsxs)(`section`,{className:`vdo-main`,children:[(0,q.jsxs)(`article`,{className:`vdo-card`,children:[(0,q.jsxs)(`div`,{className:`vdo-section-title`,children:[(0,q.jsx)(`h2`,{children:`Sales trend`}),(0,q.jsx)(`span`,{children:`Order value by day`})]}),x.length?(0,q.jsx)(`div`,{className:`vdo-bars`,children:x.map((e,t)=>(0,q.jsxs)(`div`,{className:`vdo-bar-col`,title:`${e.date}: ${Qs(e.order_value)} · ${e.total_orders} orders`,children:[(0,q.jsx)(`div`,{className:`vdo-bar-track`,children:(0,q.jsx)(`div`,{className:`vdo-bar`,style:{height:`${Math.max(2,Number(e.order_value||0)/T*100)}%`}})}),(0,q.jsx)(`span`,{className:`vdo-bar-label`,children:t%N===0?String(e.date||``).slice(5,10):``})]},`${e.date}-${t}`))}):(0,q.jsx)(`div`,{className:`vdo-empty`,children:`No sales data for this date range.`}),(0,q.jsxs)(`div`,{className:`vdo-legend`,children:[(0,q.jsxs)(`span`,{children:[(0,q.jsx)(`i`,{className:`vdo-dot`}),`Order value`]}),(0,q.jsxs)(`span`,{children:[`Collected revenue: `,(0,q.jsx)(`strong`,{children:Qs(g.collected_revenue)})]})]})]}),(0,q.jsxs)(`article`,{className:`vdo-card`,children:[(0,q.jsxs)(`div`,{className:`vdo-section-title`,children:[(0,q.jsx)(`h2`,{children:`Order status`}),(0,q.jsxs)(`span`,{children:[$s(g.total_orders),` orders`]})]}),k.length?(0,q.jsxs)(`div`,{className:`vdo-donut-wrap`,children:[(0,q.jsx)(`div`,{className:`vdo-donut`,style:{background:M},"aria-hidden":`true`,children:(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`strong`,{children:$s(A)}),(0,q.jsx)(`span`,{children:`orders`})]})}),(0,q.jsx)(`div`,{className:`vdo-status-list`,children:k.map((e,t)=>(0,q.jsxs)(`div`,{className:`vdo-status-row`,children:[(0,q.jsx)(`i`,{style:{background:e.color}}),(0,q.jsx)(`span`,{children:e.name.replaceAll(`_`,` `)}),(0,q.jsx)(`strong`,{children:$s(e.total)})]},`${e.name}-${t}`))})]}):(0,q.jsx)(`div`,{className:`vdo-empty`,children:`No order status data.`})]})]}),(0,q.jsxs)(`section`,{className:`vdo-lower`,children:[(0,q.jsxs)(`article`,{className:`vdo-card`,children:[(0,q.jsxs)(`div`,{className:`vdo-section-title`,children:[(0,q.jsx)(`h2`,{children:`Inventory`}),(0,q.jsx)(Hi,{size:18})]}),(0,q.jsxs)(`div`,{className:`vdo-metric`,children:[(0,q.jsx)(`span`,{children:`Total products`}),(0,q.jsx)(`strong`,{children:$s(v.total)})]}),(0,q.jsxs)(`div`,{className:`vdo-metric`,children:[(0,q.jsx)(`span`,{children:`Published`}),(0,q.jsx)(`strong`,{children:$s(v.published)})]}),(0,q.jsxs)(`div`,{className:`vdo-metric`,children:[(0,q.jsx)(`span`,{children:`Unpublished`}),(0,q.jsx)(`strong`,{children:$s(v.unpublished)})]}),(0,q.jsxs)(`div`,{className:`vdo-metric`,children:[(0,q.jsx)(`span`,{children:`Low stock`}),(0,q.jsx)(`strong`,{children:$s(v.low_stock)})]}),(0,q.jsxs)(`div`,{className:`vdo-metric`,children:[(0,q.jsx)(`span`,{children:`Out of stock`}),(0,q.jsx)(`strong`,{children:$s(v.out_of_stock)})]}),e(`products`,`view`)&&(0,q.jsxs)(G,{className:`vdo-link`,to:`/admin/products`,children:[`Manage products `,(0,q.jsx)(gr,{size:15})]})]}),(0,q.jsxs)(`article`,{className:`vdo-card`,children:[(0,q.jsxs)(`div`,{className:`vdo-section-title`,children:[(0,q.jsx)(`h2`,{children:`Payments & COD`}),(0,q.jsx)(fr,{size:18})]}),(0,q.jsxs)(`div`,{className:`vdo-metric`,children:[(0,q.jsx)(`span`,{children:`Paid payment value`}),(0,q.jsx)(`strong`,{children:Qs(D)})]}),(0,q.jsxs)(`div`,{className:`vdo-metric`,children:[(0,q.jsx)(`span`,{children:`Orders in period`}),(0,q.jsx)(`strong`,{children:$s(O)})]}),(0,q.jsxs)(`div`,{className:`vdo-metric`,children:[(0,q.jsx)(`span`,{children:`COD verified`}),(0,q.jsx)(`strong`,{children:Qs(y.verified_amount)})]}),(0,q.jsxs)(`div`,{className:`vdo-metric`,children:[(0,q.jsx)(`span`,{children:`COD pending`}),(0,q.jsx)(`strong`,{children:Qs(y.pending_amount)})]}),(0,q.jsxs)(`div`,{className:`vdo-metric`,children:[(0,q.jsx)(`span`,{children:`Awaiting verification`}),(0,q.jsx)(`strong`,{children:$s(y.pending_verifications)})]}),e(`payments_cod`,`view`)&&(0,q.jsxs)(G,{className:`vdo-link`,to:`/admin/cod-collections`,children:[`Review COD collections `,(0,q.jsx)(qa,{size:15})]})]}),(0,q.jsxs)(`article`,{className:`vdo-card`,children:[(0,q.jsxs)(`div`,{className:`vdo-section-title`,children:[(0,q.jsx)(`h2`,{children:`Delivery performance`}),(0,q.jsx)(ja,{size:18})]}),C.length?C.slice(0,5).map(e=>(0,q.jsxs)(`div`,{className:`vdo-metric`,children:[(0,q.jsx)(`span`,{children:e.full_name||e.username}),(0,q.jsxs)(`strong`,{children:[$s(e.delivered_orders),` / `,$s(e.assigned_orders)]})]},e.staff_id)):(0,q.jsx)(`div`,{className:`vdo-empty`,children:`No delivery staff activity in this period.`}),e(`reports`,`view`)&&(0,q.jsxs)(G,{className:`vdo-link`,to:`/admin/delivery-staff-report`,children:[`View staff report `,(0,q.jsx)(Qn,{size:15})]})]})]}),(0,q.jsxs)(`section`,{className:`vdo-main`,style:{marginTop:18},children:[(0,q.jsxs)(`article`,{className:`vdo-card`,children:[(0,q.jsxs)(`div`,{className:`vdo-section-title`,children:[(0,q.jsx)(`h2`,{children:`Top-selling products`}),(0,q.jsx)(`span`,{children:`By units sold`})]}),w.length?w.map((e,t)=>(0,q.jsxs)(`div`,{className:`vdo-rank`,children:[(0,q.jsx)(`b`,{children:t+1}),(0,q.jsxs)(`div`,{children:[e.product_name,(0,q.jsx)(`div`,{className:`vdo-track`,children:(0,q.jsx)(`div`,{className:`vdo-fill`,style:{width:`${Number(e.units_sold||0)/P*100}%`}})})]}),(0,q.jsxs)(`strong`,{children:[$s(e.units_sold),` units`]})]},`${e.product_id}-${t}`)):(0,q.jsx)(`div`,{className:`vdo-empty`,children:`No product sales in this period.`})]}),(0,q.jsxs)(`article`,{className:`vdo-card`,children:[(0,q.jsxs)(`div`,{className:`vdo-section-title`,children:[(0,q.jsx)(`h2`,{children:`Quick actions`}),(0,q.jsx)(Qn,{size:18})]}),(0,q.jsxs)(`div`,{className:`vdo-links`,children:[e(`products`,`create`)&&(0,q.jsxs)(G,{className:`vdo-link`,to:`/admin/products/add`,children:[(0,q.jsx)(Hi,{size:15}),` Add product`]}),e(`orders`,`view`)&&(0,q.jsxs)(G,{className:`vdo-link`,to:`/admin/orders`,children:[(0,q.jsx)(ha,{size:15}),` View orders`]}),e(`returns_replacements`,`view`)&&(0,q.jsxs)(G,{className:`vdo-link`,to:`/admin/returns`,children:[(0,q.jsx)(aa,{size:15}),` Returns`]}),e(`reports`,`view`)&&(0,q.jsxs)(G,{className:`vdo-link`,to:`/admin/reports`,children:[(0,q.jsx)(Da,{size:15}),` Full reports`]}),e(`audit_logs`,`view`)&&(0,q.jsxs)(G,{className:`vdo-link`,to:`/admin/audit-logs`,children:[(0,q.jsx)(Rr,{size:15}),` Audit logs`]})]}),(0,q.jsxs)(`p`,{className:`vdo-sub`,style:{marginTop:15},children:[`Analytics shown for `,t,` to `,r,`. Data refreshes every minute, when you change the range, or when you press Refresh.`]})]})]})]})]})]})}var cc=`
.adm {
  --a1: #e11d2e;
  --a2: #b3121f;
  --a3: #7a0b14;
  --soft: #ffffff;
  --line: #f3d3d6;
  --ink: #3b1f23;
  --muted: #7c5b5f;
  --ok: #14753f;
  --field-h: 48px;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  min-height: 100vh;
  background:
    radial-gradient(900px 420px at 100% -80px, rgba(225, 29, 46, 0.08), transparent 70%),
    radial-gradient(700px 360px at -10% 40%, rgba(225, 29, 46, 0.045), transparent 70%),
    #fffafa;
  color: var(--ink);
  font-family: "DM Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
  font-size: 15px;
}
.adm *, .adm *::before, .adm *::after { box-sizing: border-box; }
.adm button { font-family: inherit; }
.adm-wrap { max-width: 1280px; margin: 0 auto; padding: 30px 24px 80px; }

/* ---------- Banner ---------- */
.adm-banner {
  position: relative;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 20px;
  margin-bottom: 24px;
  padding: 34px 38px;
  border-radius: 28px;
  color: #fff;
  background: radial-gradient(circle at 100% 0, rgba(255,255,255,0.18), transparent 320px), linear-gradient(135deg, var(--a1) 0%, var(--a2) 55%, var(--a3) 100%);
  box-shadow: 0 34px 60px -38px rgba(122, 11, 20, 0.85);
}
.adm-banner::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background-image:
    linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px);
  background-size: 46px 46px;
  mask-image: radial-gradient(ellipse at 90% 50%, #000 0%, transparent 70%);
  -webkit-mask-image: radial-gradient(ellipse at 90% 50%, #000 0%, transparent 70%);
  pointer-events: none;
}
.adm-banner > * { position: relative; z-index: 1; }
.adm-eyebrow {
  display: inline-block;
  padding: 6px 14px;
  border-radius: 999px;
  background: rgba(255,255,255,0.16);
  border: 1px solid rgba(255,255,255,0.42);
  font-size: 12px;
  font-weight: 800;
  letter-spacing: .16em;
}
.adm-banner h1 { margin: 14px 0 8px; color: #fff; font-size: clamp(28px, 3.6vw, 42px); line-height: 1.08; letter-spacing: -.035em; }
.adm-banner p { margin: 0; color: rgba(255,255,255,0.88); font-size: 16px; line-height: 1.55; }

.adm-banner-actions { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; }
/* ---------- Buttons ---------- */
.adm-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
  padding: 0 20px;
  border-radius: 12px;
  border: 1.5px solid var(--line);
  background: #fff;
  color: var(--ink);
  font-size: 14.5px;
  font-weight: 700;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: transform .3s var(--ease), box-shadow .3s ease, background .25s ease, color .25s ease, border-color .25s ease;
}
.adm-btn:hover:not(:disabled) { transform: translateY(-2px); border-color: var(--a1); color: var(--a1); box-shadow: 0 12px 22px -14px rgba(179, 18, 31, 0.7); }
.adm-btn:active:not(:disabled) { transform: scale(.97); }
.adm-btn:disabled { opacity: .55; cursor: not-allowed; }
.adm-btn:focus-visible { outline: 2px solid var(--a1); outline-offset: 3px; }
.adm-btn-light { background: #fff; border-color: transparent; color: var(--a2); box-shadow: 0 16px 28px -16px rgba(0,0,0,.55); }
.adm-btn-light:hover:not(:disabled) { border-color: transparent; color: var(--a2); }
.adm-btn-ghost { background: transparent; border-color: rgba(255,255,255,.7); color: #fff; }
.adm-btn-ghost:hover:not(:disabled) { background: #fff; color: var(--a2); border-color: #fff; }
.adm-btn-primary { border-color: transparent; background: linear-gradient(135deg, var(--a1), var(--a2)); color: #fff; box-shadow: 0 14px 24px -14px rgba(179, 18, 31, .9); }
.adm-btn-primary:hover:not(:disabled) { background: linear-gradient(135deg, var(--a1), var(--a2)); color: #fff; border-color: transparent; box-shadow: 0 18px 28px -14px rgba(179, 18, 31, 1); }
.adm-btn-danger { background: var(--soft); border-color: #f7c9ce; color: var(--a2); }
.adm-btn-danger:hover:not(:disabled) { background: var(--a1); border-color: var(--a1); color: #fff; }
.adm-btn-sm { min-height: 40px; padding: 0 14px; font-size: 13.5px; border-radius: 10px; }
.adm-btn-icon { width: var(--field-h); min-height: var(--field-h); padding: 0; flex: none; }
.adm-btn-block { width: 100%; min-height: 52px; font-size: 15.5px; }

/* ---------- Stats ---------- */
.adm-stats { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; margin-bottom: 24px; }
.adm-stat {
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 22px 22px 22px 26px;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 20px;
  transition: transform .3s var(--ease), box-shadow .3s ease, border-color .25s ease;
  animation: adm-in .7s var(--ease) both;
}
.adm-stat::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 5px; background: linear-gradient(180deg, var(--a1), var(--a3)); }
.adm-stat:nth-child(2) { animation-delay: .06s; } .adm-stat:nth-child(3) { animation-delay: .12s; } .adm-stat:nth-child(4) { animation-delay: .18s; }
.adm-stat:hover { transform: translateY(-4px); border-color: #eba5ab; box-shadow: 0 26px 40px -30px rgba(179, 18, 31, .75); }
.adm-stat-icon { width: 54px; height: 54px; flex-shrink: 0; display: grid; place-items: center; border-radius: 16px; background: linear-gradient(135deg, var(--a1), var(--a2)); color: #fff; box-shadow: 0 14px 22px -12px rgba(179, 18, 31, .8); }
.adm-stat span { display: block; color: var(--muted); font-size: 13.5px; font-weight: 700; }
.adm-stat h2 { margin: 3px 0 0; color: var(--a3); font-size: 32px; line-height: 1.1; letter-spacing: -.03em; }

/* ---------- Alerts ---------- */
.adm-alert { margin: 0 0 18px; padding: 14px 18px; border-radius: 14px; font-size: 14.5px; font-weight: 600; line-height: 1.45; }
.adm-alert.error { background: #fff0f1; border: 1px solid #f7c9ce; color: var(--a2); }
.adm-alert.success { background: #effaf3; border: 1px solid #bfe8cf; color: var(--ok); }

/* ---------- Form page layout ---------- */
.adm-pagehead { display: flex; align-items: center; gap: 14px; margin: 0 0 22px; }
.adm-pagehead svg { flex: none; padding: 10px; width: 46px; height: 46px; border-radius: 14px; background: var(--soft); color: var(--a1); }
.adm-pagehead h2 { margin: 0; color: var(--a3); font-size: 24px; letter-spacing: -.02em; }
.adm-pagehead p { margin: 2px 0 0; color: var(--muted); font-size: 14px; }

.adm-form {
  counter-reset: sec;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 360px;
  gap: 24px;
  align-items: start;
}
.adm-main { min-width: 0; display: flex; flex-direction: column; gap: 20px; }
.adm-aside { min-width: 0; position: sticky; top: 132px; display: flex; flex-direction: column; gap: 20px; }

.adm-sec {
  padding: 26px;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 22px;
  box-shadow: 0 26px 44px -38px rgba(122, 11, 20, .55);
  animation: adm-in .6s var(--ease) both;
}
.adm-sec-head { display: flex; align-items: flex-start; gap: 14px; margin: 0 0 22px; padding-bottom: 18px; border-bottom: 1px dashed var(--line); }
.adm-sec-head h3 {
  counter-increment: sec;
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 0;
  color: var(--a3);
  font-size: 17.5px;
  line-height: 1.3;
  letter-spacing: -.01em;
}
.adm-sec-head h3::before {
  content: counter(sec);
  flex: none;
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 10px;
  background: linear-gradient(135deg, var(--a1), var(--a2));
  color: #fff;
  font-size: 14px;
  font-weight: 800;
  box-shadow: 0 10px 16px -10px rgba(179, 18, 31, .9);
}
.adm-sec-sub { margin: 4px 0 0; color: var(--muted); font-size: 13.5px; line-height: 1.5; }

.adm-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 20px 22px; align-items: start; }
.adm-grid.three { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.fld { min-width: 0; display: flex; flex-direction: column; gap: 8px; }
.fld.full { grid-column: 1 / -1; }
.fld label { color: var(--ink); font-size: 13.5px; font-weight: 700; letter-spacing: .01em; }
.adm input:not([type="file"]), .adm select, .adm textarea {
  width: 100%;
  min-width: 0;
  height: var(--field-h);
  padding: 0 15px;
  border: 1.5px solid var(--line);
  border-radius: 13px;
  background: #fffafa;
  color: var(--ink);
  font-family: inherit;
  font-size: 15px;
  outline: 0;
  transition: border-color .25s ease, box-shadow .3s ease, background .25s ease;
}
.adm select {
  appearance: none;
  -webkit-appearance: none;
  padding-right: 42px;
  cursor: pointer;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%23b3121f' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 14px center;
  background-size: 16px;
}
.adm input::placeholder, .adm textarea::placeholder { color: #b48a8f; }
.adm input:hover:not([type="file"]), .adm select:hover, .adm textarea:hover { border-color: #eba5ab; }
.adm input:focus:not([type="file"]), .adm select:focus, .adm textarea:focus { border-color: var(--a1); background-color: #fff; box-shadow: 0 0 0 4px rgba(225, 29, 46, .12); }
.adm textarea { height: auto; padding: 13px 15px; resize: vertical; line-height: 1.6; min-height: 130px; }
.adm small, .adm .adm-hint { color: var(--muted); font-size: 13px; line-height: 1.5; }
.adm-hint { display: flex; gap: 8px; align-items: flex-start; margin: 16px 0 0; padding: 11px 14px; border-radius: 12px; background: #fff6f6; border: 1px solid #f7e1e3; }

/* ---------- Specifications builder ---------- */
.adm-spec-section {
  padding: 18px;
  border: 1px solid var(--line);
  border-radius: 18px;
  background: #fffafa;
}
.adm-spec-list { display: flex; flex-direction: column; gap: 14px; }
.adm-spec-head { display: flex; align-items: center; gap: 12px; padding-bottom: 14px; margin-bottom: 4px; border-bottom: 1px dashed var(--line); }
.adm-spec-head input { flex: 1; font-weight: 800; color: var(--a3); }
.adm-spec-row { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) var(--field-h); gap: 10px; align-items: center; margin-top: 10px; }
.adm-spec-actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 14px; }
.adm-add-section { align-self: flex-start; }

/* ---------- Image upload ---------- */
.upload-box {
  min-height: 230px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 18px;
  border: 2px dashed #eba5ab;
  border-radius: 18px;
  background: #fff6f6;
  color: var(--a1);
  text-align: center;
  cursor: pointer;
  transition: background .25s ease, border-color .25s ease, transform .3s var(--ease);
}
.upload-box:hover { background: var(--soft); border-color: var(--a1); transform: translateY(-2px); }
.upload-box .up-icon { display: grid; place-items: center; width: 64px; height: 64px; border-radius: 20px; background: #fff; box-shadow: 0 14px 24px -16px rgba(179, 18, 31, .8); }
.upload-box span { font-weight: 700; font-size: 15.5px; }
.upload-box img { max-width: 100%; max-height: 280px; object-fit: contain; border-radius: 12px; }
.adm-replace { margin-top: 12px; width: 100%; }

/* ---------- Save card ---------- */
.adm-save { padding: 22px; background: #fff; border: 1px solid var(--line); border-radius: 22px; box-shadow: 0 26px 44px -34px rgba(122, 11, 20, .65); }
.adm-save .adm-alert { margin-bottom: 14px; }
.adm-form-actions { display: flex; flex-direction: column; gap: 12px; }
.adm-save-note { margin: 14px 0 0; text-align: center; color: var(--muted); font-size: 13px; }

/* ---------- Product list: toolbar ---------- */
.adm-toolbar { display: grid; gap: 16px; margin-bottom: 20px; padding: 20px; background: #fff; border: 1px solid var(--line); border-radius: 22px; box-shadow: 0 22px 36px -32px rgba(122, 11, 20, .6); }
.adm-toolbar-row { display: flex; flex-wrap: wrap; gap: 14px; align-items: center; }
.adm-search { flex: 1 1 320px; display: flex; align-items: center; gap: 10px; height: var(--field-h); padding: 0 15px; border: 1.5px solid var(--line); border-radius: 13px; background: #fffafa; color: var(--a1); transition: border-color .25s ease, box-shadow .3s ease; }
.adm-search:focus-within { border-color: var(--a1); background: #fff; box-shadow: 0 0 0 4px rgba(225, 29, 46, .12); }
.adm .adm-search input { border: 0 !important; background: transparent !important; box-shadow: none !important; padding: 0; height: 100%; }
.adm-select { flex: 0 1 220px; }
.adm-chipbar { display: flex; flex-wrap: wrap; gap: 10px; padding-top: 16px; border-top: 1px dashed var(--line); }
.adm-chipbar button {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 16px;
  border: 1.5px solid var(--line);
  border-radius: 999px;
  background: #fff;
  color: var(--muted);
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: background .25s ease, color .25s ease, border-color .25s ease, transform .3s var(--ease);
}
.adm-chipbar button em { padding: 1px 8px; border-radius: 999px; background: var(--soft); color: var(--a2); font-size: 12px; font-style: normal; font-weight: 800; }
.adm-chipbar button:hover { border-color: var(--a1); color: var(--a1); transform: translateY(-2px); }
.adm-chipbar button.active { background: linear-gradient(135deg, var(--a1), var(--a2)); border-color: transparent; color: #fff; box-shadow: 0 12px 20px -14px rgba(179, 18, 31, .9); }
.adm-chipbar button.active em { background: rgba(255,255,255,.25); color: #fff; }
.adm-result-line { margin: 0 0 14px; color: var(--muted); font-size: 14.5px; font-weight: 600; }
.adm-result-line strong { color: var(--ink); }

.adm-empty { padding: 56px 20px; text-align: center; background: #fff; border: 1.5px dashed var(--line); border-radius: 20px; color: var(--muted); font-size: 16px; }
.adm-empty .adm-btn { margin-top: 16px; }

/* ---------- Product cards ---------- */
.adm-products { display: grid; grid-template-columns: repeat(auto-fill, minmax(290px, 1fr)); gap: 22px; }
.adm-pcard {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 22px;
  transition: transform .3s var(--ease), box-shadow .3s ease, border-color .25s ease;
  animation: adm-in .6s var(--ease) both;
}
.adm-pcard:hover { transform: translateY(-5px); border-color: #eba5ab; box-shadow: 0 32px 46px -32px rgba(179, 18, 31, .75); }
.adm-pimg { position: relative; display: grid; place-items: center; height: 220px; padding: 22px; background: linear-gradient(180deg, #fff6f6, #fff); border-bottom: 1px solid #f7e1e3; overflow: hidden; }
.adm-pimg img { max-width: 100%; max-height: 100%; object-fit: contain; transition: transform .5s var(--ease); }
.adm-pcard:hover .adm-pimg img { transform: scale(1.06); }
.adm-badge { position: absolute; top: 12px; left: 12px; display: inline-flex; align-items: center; gap: 6px; padding: 5px 12px; border-radius: 999px; font-size: 12.5px; font-weight: 800; box-shadow: 0 8px 14px -10px rgba(0,0,0,.4); }
.adm-badge::before { content: ""; width: 7px; height: 7px; border-radius: 50%; background: currentColor; }
.adm-badge.on { background: #effaf3; color: var(--ok); }
.adm-badge.off { background: #f4f1f1; color: #8a7a7c; }
.adm-off { position: absolute; top: 12px; right: 12px; padding: 5px 11px; border-radius: 999px; background: var(--a1); color: #fff; font-size: 12.5px; font-weight: 800; box-shadow: 0 10px 16px -10px rgba(179, 18, 31, .9); }
.adm-pbody { display: flex; flex: 1; flex-direction: column; gap: 12px; padding: 18px 18px 16px; }
.adm-cat { color: var(--a1); font-size: 12px; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; }
.adm-name { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; min-height: 2.8em; margin-top: -6px; color: var(--ink); font-size: 16.5px; line-height: 1.4; letter-spacing: -.01em; }
.adm-chips { display: flex; flex-wrap: wrap; gap: 7px; }
.adm-chip { padding: 5px 11px; border-radius: 999px; background: #fff6f6; border: 1px solid #f7e1e3; color: var(--muted); font-size: 12.5px; font-weight: 600; }
.adm-chip.low { background: #fff8e8; border-color: #f3dfae; color: #8a5b00; }
.adm-chip.out { background: var(--soft); border-color: #f7c9ce; color: var(--a2); }
.adm-price { display: flex; align-items: baseline; flex-wrap: wrap; gap: 4px 10px; margin-top: auto; padding-top: 14px; border-top: 1px dashed var(--line); }
.adm-price strong { color: var(--a1); font-size: 25px; letter-spacing: -.03em; }
.adm-price s { color: #b48a8f; font-size: 14px; }
.adm-price small { flex-basis: 100%; }
.adm-actions { display: grid; grid-template-columns: 1fr 1.3fr 44px; gap: 9px; padding: 0 18px 18px; }
.adm-actions .adm-btn { width: 100%; padding: 0 10px; }
.adm-actions .adm-btn-danger { padding: 0; }

.adm-pager { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 14px; margin-top: 26px; padding: 14px 18px; background: #fff; border: 1px solid var(--line); border-radius: 18px; color: var(--muted); font-size: 14.5px; font-weight: 600; }
.adm-pager-controls { display: flex; align-items: center; gap: 10px; }
.adm-pager-controls strong { min-width: 60px; color: var(--ink); text-align: center; }
.adm-pager-controls select { width: auto; height: 42px; padding: 0 36px 0 12px; }
.adm-pager-controls button { display: grid; place-items: center; width: 42px; height: 42px; border: 1.5px solid var(--line); border-radius: 11px; background: #fff; color: var(--a2); cursor: pointer; transition: background .25s ease, color .25s ease, border-color .25s ease; }
.adm-pager-controls button:hover:not(:disabled) { background: var(--a1); border-color: var(--a1); color: #fff; }
.adm-pager-controls button:disabled { opacity: .4; cursor: not-allowed; }

@keyframes adm-in { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }

/* ---------- Responsive ---------- */
@media (max-width: 1100px) {
  .adm-form { grid-template-columns: 1fr; }
  .adm-aside { position: static; }
}
@media (max-width: 1000px) {
  .adm-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .adm-grid.three { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 720px) {
  .adm-wrap { padding: 18px 14px 64px; }
  .adm-banner { padding: 24px 20px; border-radius: 20px; }
  .adm-banner-actions, .adm-banner-actions .adm-btn { width: 100%; }
  .adm-sec { padding: 20px 16px; border-radius: 18px; }
  .adm-grid, .adm-grid.three { grid-template-columns: 1fr; }
  .adm-toolbar { padding: 16px; }
  .adm-select { flex: 1 1 100%; }
  .adm-products { grid-template-columns: 1fr; }
  .adm-pager { justify-content: center; }
  .adm-spec-row { grid-template-columns: minmax(0, 1fr) var(--field-h); }
  .adm-spec-row input:nth-child(2) { grid-column: 1; }
  .adm-spec-row .adm-btn-icon { grid-column: 2; grid-row: 1 / span 2; align-self: stretch; height: auto; }
  .adm-spec-head { align-items: stretch; }
}
/* ---------- Layout fixes ---------- */
.adm-btn svg { flex: none; }
.adm .fld label, .adm .fld input, .adm .fld select, .adm .fld textarea { margin: 0; }
.adm-aside .adm-sec-head h3 { counter-increment: none; }
.adm-aside .adm-sec-head h3::before { content: none; }
.adm-products { grid-template-columns: repeat(auto-fill, minmax(min(290px, 100%), 1fr)); }
.adm-stat > div:last-child { min-width: 0; }
@media (min-width: 1101px) {
  .adm-aside { max-height: calc(100vh - 150px); overflow-y: auto; }
}
@media (max-width: 720px) {
  .adm input:not([type="file"]), .adm select, .adm textarea { font-size: 16px; }
  .adm-banner-actions { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); }
      .adm-banner-actions .adm-btn { padding: 0 10px; }
  .adm-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; }
  .adm-stat { flex-direction: column; align-items: flex-start; gap: 10px; padding: 14px 14px 14px 18px; }
  .adm-stat-icon { width: 40px; height: 40px; border-radius: 12px; }
  .adm-stat-icon svg { width: 20px; height: 20px; }
  .adm-stat h2 { font-size: 26px; }
  .adm-chipbar { flex-wrap: nowrap; overflow-x: auto; padding-bottom: 4px; }
  .adm-chipbar button { flex: none; }
  .adm-spec-section { padding: 12px; }
  .adm-spec-head { flex-direction: column; }
  .adm-spec-head input { flex: none; }
  .adm-add-section, .adm-spec-actions .adm-btn { width: 100%; }
}
@media (max-width: 380px) {
  .adm-actions { grid-template-columns: 1fr 1fr; }
  .adm-actions .adm-btn-danger { grid-column: 1 / -1; }
  .adm-banner-actions .adm-btn { font-size: 13px; gap: 6px; }
}
/* ---------- Highlight checkboxes ---------- */
.adm-check { display: flex; align-items: center; gap: 14px; padding: 16px; border: 1.5px solid var(--line); border-radius: 14px; background: #fffafa; cursor: pointer; }
.adm-check:hover { border-color: var(--a1); }
.adm .adm-check input { width: 22px; min-width: 22px; height: 22px; padding: 0; accent-color: var(--a1); cursor: pointer; }
.adm-check strong, .adm-check small { display: block; }
@media (prefers-reduced-motion: reduce) {
  .adm *, .adm *::before, .adm *::after { transition: none !important; animation: none !important; }
}

/* ---------- JSON bulk product importer ---------- */
.adm-import-tabs { display:flex; gap:10px; flex-wrap:wrap; margin:0 0 20px; }
.adm-import-tab { display:inline-flex; align-items:center; gap:9px; min-height:44px; padding:0 18px; border:1.5px solid var(--line); border-radius:12px; background:#fff; color:var(--muted); font:inherit; font-weight:750; cursor:pointer; }
.adm-import-tab.active { border-color:var(--a1); background:var(--soft); color:var(--a2); }
.adm-json-layout { display:grid; grid-template-columns:minmax(0,1.2fr) minmax(280px,.8fr); gap:20px; align-items:start; }
.adm-json-editor { min-height:420px; width:100%; font-family:ui-monospace,SFMono-Regular,Menlo,monospace !important; font-size:12.5px !important; line-height:1.65 !important; white-space:pre; tab-size:2; }
.adm-file-drop { display:flex; align-items:center; gap:14px; padding:18px; border:1.5px dashed #eba5ab; border-radius:14px; background:#fff6f6; color:var(--a2); cursor:pointer; }
.adm-file-drop strong,.adm-file-drop small { display:block; }
.adm-file-drop small { color:var(--muted); margin-top:3px; }
.adm-import-summary { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:10px; margin:16px 0; }
.adm-import-stat { padding:14px; border:1px solid var(--line); border-radius:13px; background:#fff; }
.adm-import-stat strong { display:block; color:var(--a3); font-size:24px; }
.adm-import-stat small { color:var(--muted); font-size:12px; }
.adm-import-list { display:flex; flex-direction:column; gap:9px; max-height:420px; overflow:auto; }
.adm-import-row { display:flex; align-items:flex-start; justify-content:space-between; gap:12px; padding:12px 14px; border:1px solid var(--line); border-radius:12px; background:#fff; }
.adm-import-row strong { display:block; color:var(--ink); font-size:13px; }
.adm-import-row small { display:block; margin-top:3px; color:var(--muted); font-size:11px; }
.adm-import-row .ok { color:var(--ok); }
.adm-import-row .bad { color:var(--a2); }
.adm-import-help { margin:0; padding-left:18px; color:var(--muted); font-size:13px; line-height:1.8; }
.adm-import-actions { display:flex; gap:10px; flex-wrap:wrap; margin-top:16px; }
@media(max-width:900px) { .adm-json-layout { grid-template-columns:1fr; } }
@media(max-width:720px) { .adm-import-summary { grid-template-columns:repeat(3,minmax(0,1fr)); } .adm-import-stat { padding:10px; } .adm-import-stat strong { font-size:20px; } .adm-json-editor { min-height:320px; } }

`,lc={name:``,category:``,brand:``,brand_custom:``,model:``,technology:``,printer_type:``,paper_format:``,function_type:``,sku:``,hsn_code:``,gst_rate:``,price_includes_gst:`1`,mrp:``,price:``,delivery_charge:`0`,refund_enabled:`1`,replacement_enabled:`0`,refund_days:`7`,replacement_days:`7`,stock_quantity:`0`,warranty:``,description:``,specifications:`[]`,is_new_arrival:`0`,is_best_offer:`0`},uc=[`CWC`,`Canon`,`HP`,`Epson`,`Brother`,`Ricoh`,`Xerox`,`Pantum`];function dc(e,t){let n=e.specifications?.sections||[];for(let e of n){let n=(e.fields||[]).find(e=>String(e.label||``).toLowerCase()===t.toLowerCase());if(n?.value!=null)return String(n.value)}return``}function fc(e){let t=e;if(typeof t==`string`)try{t=JSON.parse(t)}catch{t=[]}let n=Array.isArray(t)?t:t?.sections||[];return!Array.isArray(n)||n.length===0?[{title:`General`,fields:[{label:``,type:`text`,value:``}]}]:n.map(e=>({title:e.title||`General`,fields:Array.isArray(e.fields)&&e.fields.length?e.fields.map(e=>({label:e.label||``,type:e.type||`text`,value:e.value==null?``:String(e.value)})):[{label:``,type:`text`,value:``}]}))}var pc={products:[{name:`HP LaserJet Enterprise MFP`,category:`Printers`,brand:`HP`,model:`M430f`,sku:`HP-M430F-001`,homepage:{is_new_arrival:1,is_best_offer:0},classification:{technology:`Laser`,printer_type:`Mono`,paper_format:`A4`,function_type:`Multifunction`},pricing:{mrp:45e3,price:39999,delivery_charge:0},return_policy:{refund_enabled:1,refund_days:7,replacement_enabled:1,replacement_days:7},inventory:{stock_quantity:15,warranty:`1 Year Onsite Warranty`},description:`Professional monochrome multifunction printer.`,specifications:[{title:`General`,fields:[{label:`Technology`,type:`text`,value:`Laser`},{label:`Print Speed`,type:`text`,value:`40 ppm`}]},{title:`Connectivity`,fields:[{label:`USB`,type:`text`,value:`Yes`},{label:`Ethernet`,type:`text`,value:`Yes`}]}],images:[]}]},mc=`
.irm-back { position: fixed; inset: 0; z-index: 1000; display: grid; place-items: center; padding: 18px; background: rgba(59, 12, 18, .55); backdrop-filter: blur(4px); animation: irm-fade .2s ease both; }
.irm-box { width: min(460px, 100%); max-height: calc(100vh - 36px); overflow-y: auto; padding: 30px 26px 24px; border-radius: 24px; background: #fff; text-align: center; box-shadow: 0 40px 70px -30px rgba(0,0,0,.6); animation: irm-pop .35s cubic-bezier(.22,1,.36,1) both; }
.irm-icon { display: grid; place-items: center; width: 76px; height: 76px; margin: 0 auto 16px; border-radius: 50%; }
.irm-icon.ok { background: #effaf3; color: #14753f; }
.irm-icon.warn { background: #fff8e8; color: #8a5b00; }
.irm-icon.bad { background: #ffffff; color: #b3121f; }
.irm-box h3 { margin: 0 0 6px; color: #3b1f23; font-size: 22px; }
.irm-box p { margin: 0; color: #7c5b5f; line-height: 1.5; }
.irm-fails { max-height: 180px; overflow-y: auto; margin: 18px 0 0; padding: 0; list-style: none; text-align: left; }
.irm-fails li { margin-top: 8px; padding: 10px 12px; border: 1px solid #f7c9ce; border-radius: 12px; background: #fff6f6; font-size: 13px; color: #b3121f; overflow-wrap: anywhere; }
.irm-fails strong { display: block; color: #3b1f23; }
.irm-actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 22px; }
.irm-actions .adm-btn { flex: 1 1 160px; }
@keyframes irm-fade { from { opacity: 0; } }
@keyframes irm-pop { from { opacity: 0; transform: translateY(20px) scale(.95); } }
`;function hc({result:e,onClose:t,onViewProducts:n}){if((0,_.useEffect)(()=>{if(!e)return;let n=e=>e.key===`Escape`&&t();return window.addEventListener(`keydown`,n),()=>window.removeEventListener(`keydown`,n)},[e,t]),!e)return null;let{imported:r,failed:i}=e,a=e=>`${e} product${e===1?``:`s`}`,o=i.length?r?`warn`:`bad`:`ok`,s={ok:Rr,warn:ka,bad:Wr}[o],c={ok:`Import successful!`,warn:`Partly imported`,bad:`Import failed`}[o];return(0,q.jsxs)(`div`,{className:`irm-back`,children:[(0,q.jsx)(`style`,{children:mc}),(0,q.jsxs)(`div`,{className:`irm-box`,role:`dialog`,"aria-modal":`true`,"aria-labelledby":`irm-title`,children:[(0,q.jsx)(`div`,{className:`irm-icon ${o}`,children:(0,q.jsx)(s,{size:40})}),(0,q.jsx)(`h3`,{id:`irm-title`,children:c}),(0,q.jsxs)(`p`,{children:[a(r),` added`,i.length>0&&`, ${i.length} failed`,`.`]}),i.length>0&&(0,q.jsx)(`ul`,{className:`irm-fails`,children:i.map((e,t)=>(0,q.jsxs)(`li`,{children:[(0,q.jsx)(`strong`,{children:e.name}),e.message]},t))}),(0,q.jsxs)(`div`,{className:`irm-actions`,children:[(0,q.jsx)(`button`,{type:`button`,className:`adm-btn`,onClick:t,autoFocus:!0,children:i.length?`Close`:`Import more`}),r>0&&(0,q.jsx)(`button`,{type:`button`,className:`adm-btn adm-btn-primary`,onClick:n,children:`View products`})]})]})]})}function gc(e){let t=e.homepage||{},n=e.classification||{},r=e.pricing||{},i=e.return_policy||{},a=e.inventory||{};return{name:String(e.name||``).trim(),category:String(e.category||``).trim(),brand:String(e.brand||``).trim(),model:String(e.model||``).trim(),sku:String(e.sku||``).trim(),hsn_code:String(r.hsn_code??e.hsn_code??``).trim(),gst_rate:r.gst_rate??e.gst_rate??``,price_includes_gst:String(r.price_includes_gst??e.price_includes_gst??1),is_new_arrival:String(t.is_new_arrival??e.is_new_arrival??0),is_best_offer:String(t.is_best_offer??e.is_best_offer??0),technology:String(n.technology||e.technology||``),printer_type:String(n.printer_type||e.printer_type||``),paper_format:String(n.paper_format||e.paper_format||``),function_type:String(n.function_type||e.function_type||``),mrp:r.mrp??e.mrp??``,price:r.price??e.price??``,delivery_charge:r.delivery_charge??e.delivery_charge??0,refund_enabled:String(i.refund_enabled??e.refund_enabled??1),refund_days:String(i.refund_days??e.refund_days??7),replacement_enabled:String(i.replacement_enabled??e.replacement_enabled??0),replacement_days:String(i.replacement_days??e.replacement_days??7),stock_quantity:a.stock_quantity??e.stock_quantity??0,warranty:String(a.warranty??e.warranty??``),description:String(e.description||``),specifications:Array.isArray(e.specifications)?e.specifications:e.specifications?.sections||[],images:Array.isArray(e.images)?e.images.map(e=>String(e||``).trim()).filter(Boolean):e.image?[String(e.image).trim()]:[]}}function _c(){let{can:e}=Xs(),t=e(`products`,`create`),n=e(`products`,`edit`),r=e(`products`,`delete`),i=it(),a=tt(),o=a.pathname===`/admin/products/add`,s=a.pathname===`/admin/products`,[c,l]=(0,_.useState)([]),[u,d]=(0,_.useState)(lc),[f,p]=(0,_.useState)([{title:`General`,fields:[{label:``,type:`text`,value:``}]}]),[m,h]=(0,_.useState)(null),[g,v]=(0,_.useState)([]),[y,b]=(0,_.useState)([]),[x,S]=(0,_.useState)([]),[C,w]=(0,_.useState)(!1),[T,E]=(0,_.useState)(!0),[D,O]=(0,_.useState)(null),[k,A]=(0,_.useState)(``),[j,M]=(0,_.useState)(``),[N,P]=(0,_.useState)(null),[F,ee]=(0,_.useState)(`manual`),[te,I]=(0,_.useState)(JSON.stringify(pc,null,2)),[ne,L]=(0,_.useState)([]),[re,R]=(0,_.useState)([]),[z,ie]=(0,_.useState)([]),[ae,oe]=(0,_.useState)([]),[se,ce]=(0,_.useState)(!1);async function le(){try{E(!0);let e=await K(`/admin/products`);l(e.products||[])}catch(e){A(e.message)}finally{E(!1)}}(0,_.useEffect)(()=>{le()},[]),(0,_.useEffect)(()=>()=>y.forEach(e=>{e.startsWith(`blob:`)&&URL.revokeObjectURL(e)}),[y]);function B(e){let{name:t,value:n}=e.target;d(e=>({...e,[t]:n}))}function V(e,t){p(n=>n.map((n,r)=>r===e?{...n,...t}:n))}function H(e,t,n,r){p(i=>i.map((i,a)=>a===e?{...i,fields:i.fields.map((e,i)=>i===t?{...e,[n]:r}:e)}:i))}function ue(){p(e=>[...e,{title:`Section ${e.length+1}`,fields:[{label:``,type:`text`,value:``}]}])}function de(e){p(t=>t.filter((t,n)=>n!==e))}function fe(e){p(t=>t.map((t,n)=>n===e?{...t,fields:[...t.fields,{label:``,type:`text`,value:``}]}:t))}function pe(e,t){p(n=>n.map((n,r)=>{if(r!==e)return n;let i=n.fields.filter((e,n)=>n!==t);return{...n,fields:i.length?i:[{label:``,type:`text`,value:``}]}}))}function me(e){let t=Array.from(e.target.files||[]);if(t.length+x.length>4){A(`This product can have only 4 images. ${Math.max(0,4-x.length)} slot(s) remain.`),e.target.value=``;return}let n=[`image/jpeg`,`image/png`,`image/webp`];for(let r of t){if(!n.includes(r.type)){A(`Only JPG, PNG and WebP images are allowed.`),e.target.value=``;return}if(r.size>2097152){A(`Each image must be smaller than 2 MB.`),e.target.value=``;return}}v(t),b(t.map(e=>URL.createObjectURL(e))),A(``)}function U(){h(null),d(lc),p([{title:`General`,fields:[{label:``,type:`text`,value:``}]}]),v([]),b([]),S([]),ee(`manual`);let e=document.getElementById(`product-images`);e&&(e.value=``)}function he(e){i(`/admin/products/add`),h(e.id),d({name:e.name||``,category:e.category||``,brand:uc.includes(e.brand)?e.brand:e.brand?`Other`:``,brand_custom:e.brand&&!uc.includes(e.brand)?e.brand:``,model:e.model||``,technology:dc(e,`Technology`)||``,printer_type:dc(e,`Printer Type`)||``,paper_format:dc(e,`Paper Format`)||``,function_type:dc(e,`Function`)||``,sku:e.sku||``,hsn_code:e.hsn_code||``,gst_rate:e.gst_rate??``,price_includes_gst:String(e.price_includes_gst??1),mrp:e.mrp??``,price:e.price??``,delivery_charge:e.delivery_charge??`0`,refund_enabled:String(e.refund_enabled??1),replacement_enabled:String(e.replacement_enabled??0),refund_days:String(e.refund_days??7),replacement_days:String(e.replacement_days??7),stock_quantity:e.stock_quantity??`0`,warranty:e.warranty||``,description:e.description||``,specifications:JSON.stringify(e.specifications?.sections||[],null,2),is_new_arrival:Number(e.is_new_arrival)?`1`:`0`,is_best_offer:Number(e.is_best_offer)?`1`:`0`}),p(fc(e.specifications)),v([]),b([]),S([]),K(`/admin/products/${e.id}/images`).then(e=>S(e.images||[])).catch(()=>S([])),A(``),M(``),document.getElementById(`product-form`)?.scrollIntoView({behavior:`smooth`,block:`start`})}async function ge(e){e.preventDefault();let t=Number(u.price),n=u.mrp===``?null:Number(u.mrp),r=Number(u.delivery_charge),i=u.gst_rate===``?null:Number(u.gst_rate),a=Number(u.stock_quantity);if(!m&&g.length<1){A(`Please upload at least one product image.`);return}if(g.length+(m?x.length:0)>4){A(`A product can have a maximum of 4 images.`);return}if(!Number.isFinite(t)||t<=0){A(`Enter a valid selling price.`);return}if(n!==null&&(!Number.isFinite(n)||n<0)){A(`Enter a valid MRP.`);return}if(n!==null&&n<t){A(`MRP should be equal to or greater than the selling price.`);return}if(!Number.isFinite(r)||r<0){A(`Enter a valid delivery charge.`);return}if(i!==null&&(!Number.isFinite(i)||i<0||i>28)){A(`GST rate must be between 0 and 40.`);return}if(!Number.isInteger(a)||a<0){A(`Stock quantity must be a non-negative whole number.`);return}let o=f.map(e=>({title:String(e.title||``).trim(),fields:(e.fields||[]).map(e=>({label:String(e.label||``).trim(),type:`text`,value:String(e.value||``).trim()})).filter(e=>e.label&&e.value)})).filter(e=>e.title&&e.fields.length);try{w(!0),A(``),M(``);let e=u.brand===`Other`?u.brand_custom.trim():u.brand;if(u.brand===`Other`&&!e){A(`Please enter the brand name.`);return}let t=[[`Technology`,u.technology],[`Printer Type`,u.printer_type],[`Paper Format`,u.paper_format],[`Function`,u.function_type]].filter(([,e])=>e),n=o.map(e=>({...e,fields:(e.fields||[]).filter(e=>![`technology`,`printer type`,`paper format`,`function`].includes(String(e.label||``).toLowerCase()))})).filter(e=>e.fields.length);if(t.length&&n.unshift({title:`Product Classification`,fields:t.map(([e,t])=>({label:e,type:`text`,value:t}))}),!n.length){A(`Please add at least one technical specification before saving.`);return}let i=new FormData;if(Object.entries(u).forEach(([e,t])=>{e!==`brand_custom`&&e!==`technology`&&e!==`printer_type`&&e!==`paper_format`&&e!==`function_type`&&i.append(e,t)}),i.set(`brand`,e),i.set(`delivery_charge`,String(r)),i.set(`specifications`,JSON.stringify(n)),m){if(await K(`/products/${m}`,{method:`PUT`,body:i}),g.length){let e=new FormData;g.forEach(t=>e.append(`images`,t)),await K(`/products/${m}/images`,{method:`POST`,body:e})}}else g.forEach(e=>i.append(`images`,e)),await K(`/products`,{method:`POST`,body:i});M(m?`Product updated successfully!`:`Product added successfully!`),U(),await le()}catch(e){A(e.message)}finally{w(!1)}}async function _e(e){let t=Number(e.is_published)===1?0:1,n=t?`publish`:`unpublish`;if(window.confirm(`Are you sure you want to ${n} "${e.name}"?`))try{O(e.id),A(``),M(``),await K(`/products/${e.id}/publish`,{method:`PATCH`,body:JSON.stringify({is_published:t})}),M(t?`Product published successfully.`:`Product unpublished successfully.`),await le()}catch(t){let r=Array.isArray(t?.data?.missingFields)?t.data.missingFields:[],i=r.length?`${t.message}\nMissing or incomplete: ${r.join(`, `)}. Open Edit for this product, complete these fields, save, and try again.`:t.message||`Unable to update product visibility.`;A(i),console.error(`Unable to ${n} product ${e.id}:`,{status:t?.status,response:t?.data})}finally{O(null)}}async function ve(e){if(window.confirm(`Permanently delete "${e.name}"? This cannot be undone.`))try{O(e.id),await K(`/products/${e.id}`,{method:`DELETE`}),String(m)===String(e.id)&&U(),M(`Product deleted successfully.`),await le()}catch(e){A(e.message)}finally{O(null)}}async function ye(){try{await K(`/admin/logout`,{method:`POST`})}finally{localStorage.removeItem(`admin_session_active`),localStorage.removeItem(`admin_token`),i(`/admin/login`)}}function be(){ie([]),oe([]);let e;try{e=JSON.parse(te)}catch(e){L([]),ie([`Invalid JSON: ${e.message}`]);return}let t=Array.isArray(e)?e:e.products;if(!Array.isArray(t)||t.length===0){L([]),ie([`JSON must contain a non-empty "products" array, or be an array of products.`]);return}let n=new Set(c.map(e=>String(e.sku||``).trim().toLowerCase()).filter(Boolean)),r=new Set,i=[],a=t.map((e,t)=>{if(!e||typeof e!=`object`||Array.isArray(e))return i.push(`Product ${t+1}: each product must be a JSON object.`),null;let a=gc(e),o=[];if(a.images.length>4&&o.push(`maximum 4 images are allowed`),a.name||o.push(`name is required`),a.category||o.push(`category is required`),a.brand||o.push(`brand is required`),(!Number.isFinite(Number(a.price))||Number(a.price)<=0)&&o.push(`valid pricing.price is required`),a.mrp!==``&&(!Number.isFinite(Number(a.mrp))||Number(a.mrp)<Number(a.price))&&o.push(`MRP must be >= selling price`),(!Number.isInteger(Number(a.stock_quantity))||Number(a.stock_quantity)<0)&&o.push(`inventory.stock_quantity must be a non-negative integer`),Array.isArray(a.specifications)&&a.specifications.some(e=>e&&String(e.title||``).trim()&&Array.isArray(e.fields)&&e.fields.some(e=>String(e.label||``).trim()&&String(e.value??``).trim()))||o.push(`at least one specification section with a label and value is required`),a.sku){let e=a.sku.toLowerCase();n.has(e)&&o.push(`SKU "${a.sku}" already exists`),r.has(e)&&o.push(`SKU "${a.sku}" is duplicated in this JSON`),r.add(e)}return o.length&&i.push(`Product ${t+1} (${a.name||`unnamed`}): ${o.join(`; `)}`),{...a,_index:t,_errors:o}});L(a.filter(Boolean)),ie(i),i.length?oe(a.filter(Boolean).map(e=>({name:e.name||`Product ${e._index+1}`,sku:e.sku,status:e._errors.length?`Needs correction`:`Ready`,message:e._errors.join(`; `)||`₹${Number(e.price).toLocaleString(`en-IN`)}`}))):oe(a.map(e=>({name:e.name,sku:e.sku,status:`Ready`,message:`₹${Number(e.price).toLocaleString(`en-IN`)} · ${e.category}`})))}function xe(){let e=new Blob([JSON.stringify(pc,null,2)],{type:`application/json`}),t=URL.createObjectURL(e),n=document.createElement(`a`);n.href=t,n.download=`vib-ecom-products-template.json`,n.click(),URL.revokeObjectURL(t)}function Se(e){let t=e.target.files?.[0];if(!t)return;let n=new FileReader;n.onload=()=>{I(String(n.result||``)),L([]),ie([]),oe([])},n.onerror=()=>ie([`Could not read the selected JSON file.`]),n.readAsText(t),e.target.value=``}function Ce(e){R(Array.from(e.target.files||[]))}async function we(){if(!ne.length||z.length){ie(e=>e.length?e:[`Validate the JSON before importing.`]);return}let e=new Map(re.map(e=>[e.name.toLowerCase(),e])),t=ne.flatMap(t=>t.images.filter(t=>!e.has(t.toLowerCase())).map(e=>`${t.name}: image file "${e}" was not selected.`));if(t.length){ie(t);return}ce(!0),P(null),oe([]),ie([]);let n=[];for(let t of ne){try{let r=new FormData,i={name:t.name,category:t.category,brand:t.brand,model:t.model,sku:t.sku,hsn_code:t.hsn_code||``,gst_rate:t.gst_rate===``||t.gst_rate==null?``:String(t.gst_rate),price_includes_gst:t.price_includes_gst||`1`,mrp:t.mrp===``?``:String(t.mrp),price:String(t.price),delivery_charge:String(t.delivery_charge),refund_enabled:t.refund_enabled,replacement_enabled:t.replacement_enabled,refund_days:t.refund_days,replacement_days:t.replacement_days,stock_quantity:String(t.stock_quantity),warranty:t.warranty,description:t.description,is_new_arrival:t.is_new_arrival===`true`?`1`:t.is_new_arrival,is_best_offer:t.is_best_offer===`true`?`1`:t.is_best_offer};Object.entries(i).forEach(([e,t])=>r.append(e,t));let a=[[`Technology`,t.technology],[`Printer Type`,t.printer_type],[`Paper Format`,t.paper_format],[`Function`,t.function_type]].filter(([,e])=>e),o=t.specifications.map(e=>({title:String(e.title||``).trim(),fields:(e.fields||[]).map(e=>({label:String(e.label||``).trim(),type:`text`,value:String(e.value??``).trim()})).filter(e=>e.label&&e.value)})).filter(e=>e.title&&e.fields.length);a.length&&o.unshift({title:`Product Classification`,fields:a.map(([e,t])=>({label:e,type:`text`,value:t}))}),r.set(`specifications`,JSON.stringify(o)),r.set(`import_mode`,`json_bulk`),t.images.forEach(t=>{let n=e.get(t.toLowerCase());n&&r.append(`images`,n)}),await K(`/products`,{method:`POST`,body:r}),n.push({name:t.name,sku:t.sku,status:`Imported`,message:`Product saved successfully.`})}catch(e){n.push({name:t.name,sku:t.sku,status:`Failed`,message:e.message||`Import failed.`})}oe([...n,...ne.slice(n.length).map(e=>({name:e.name,sku:e.sku,status:`Pending`,message:`Waiting to import`}))])}let r=n.filter(e=>e.status===`Imported`).length,i=n.length-r;oe(n),M(`JSON import completed: ${r} imported, ${i} failed.`),L(ne.filter((e,t)=>n[t].status===`Failed`)),P({imported:r,failed:n.filter(e=>e.status===`Failed`)}),await le(),ce(!1)}function Te(e){return Number(e||0).toLocaleString(`en-IN`,{maximumFractionDigits:2})}let Ee=c.filter(e=>Number(e.is_published)===1).length,[De,Oe]=(0,_.useState)(``),[ke,Ae]=(0,_.useState)(`all`),[je,Me]=(0,_.useState)(``),[Ne,Pe]=(0,_.useState)(`default`),[Fe,Ie]=(0,_.useState)(1),[Le,Re]=(0,_.useState)(12),ze=e=>Number(e.stock_quantity??0),Be=c.filter(e=>ze(e)>0&&ze(e)<=5).length,Ve=c.filter(e=>ze(e)<=0).length,He=(0,_.useMemo)(()=>[...new Set(c.map(e=>e.category).filter(Boolean))].sort(),[c]),Ue=(0,_.useMemo)(()=>{let e=De.trim().toLowerCase(),t=c.filter(t=>!(e&&![t.name,t.brand,t.model,t.sku,t.category].join(` `).toLowerCase().includes(e)||je&&t.category!==je||ke===`published`&&Number(t.is_published)!==1||ke===`unpublished`&&Number(t.is_published)===1||ke===`low`&&!(ze(t)>0&&ze(t)<=5)||ke===`out`&&ze(t)>0)),n={name:(e,t)=>String(e.name||``).localeCompare(String(t.name||``)),price_asc:(e,t)=>Number(e.price||0)-Number(t.price||0),price_desc:(e,t)=>Number(t.price||0)-Number(e.price||0),stock_asc:(e,t)=>ze(e)-ze(t)};return n[Ne]?[...t].sort(n[Ne]):t},[c,De,ke,je,Ne]),We=Math.max(1,Math.ceil(Ue.length/Le)),Ge=Math.min(Fe,We),Ke=(Ge-1)*Le,qe=Ue.slice(Ke,Ke+Le),Je=!!(De.trim()||je||ke!==`all`);function Ye(){Oe(``),Me(``),Ae(`all`),Pe(`default`),Ie(1)}return(0,q.jsxs)(`div`,{className:`adm`,children:[(0,q.jsx)(`style`,{children:cc}),(0,q.jsx)(oo,{admin:!0}),(0,q.jsxs)(`main`,{className:`adm-wrap`,children:[(0,q.jsxs)(`header`,{className:`adm-banner`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`span`,{className:`adm-eyebrow`,children:`STORE MANAGEMENT`}),(0,q.jsx)(`h1`,{children:o?m?`Edit Product`:`Add Product`:`All Products`}),(0,q.jsx)(`p`,{children:o?`Add or update product information.`:`Manage your product catalogue, stock and storefront visibility.`})]}),(0,q.jsxs)(`div`,{className:`adm-banner-actions`,children:[o?(0,q.jsxs)(`button`,{type:`button`,className:`adm-btn adm-btn-light`,onClick:()=>i(`/admin/products`),children:[(0,q.jsx)(er,{size:17}),` All products`]}):t?(0,q.jsxs)(`button`,{type:`button`,className:`adm-btn adm-btn-light`,onClick:()=>i(`/admin/products/add`),children:[(0,q.jsx)(Y,{size:17}),` Add product`]}):null,(0,q.jsxs)(`button`,{className:`adm-btn adm-btn-ghost`,onClick:ye,children:[(0,q.jsx)(Oi,{size:17}),` Logout`]})]})]}),(0,q.jsxs)(`div`,{className:`adm-stats`,children:[(0,q.jsxs)(`div`,{className:`adm-stat`,children:[(0,q.jsx)(`div`,{className:`adm-stat-icon`,children:(0,q.jsx)(Hi,{size:26})}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`span`,{children:`Total Products`}),(0,q.jsx)(`h2`,{children:c.length})]})]}),(0,q.jsxs)(`div`,{className:`adm-stat`,children:[(0,q.jsx)(`div`,{className:`adm-stat-icon`,children:(0,q.jsx)(oi,{size:26})}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`span`,{children:`Published`}),(0,q.jsx)(`h2`,{children:Ee})]})]}),(0,q.jsxs)(`div`,{className:`adm-stat`,children:[(0,q.jsx)(`div`,{className:`adm-stat-icon`,children:(0,q.jsx)(ii,{size:26})}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`span`,{children:`Unpublished`}),(0,q.jsx)(`h2`,{children:c.length-Ee})]})]}),(0,q.jsxs)(`div`,{className:`adm-stat`,children:[(0,q.jsx)(`div`,{className:`adm-stat-icon`,children:(0,q.jsx)(ka,{size:26})}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`span`,{children:`Low / out of stock`}),(0,q.jsx)(`h2`,{children:Be+Ve})]})]})]}),!o&&k&&(0,q.jsx)(`p`,{className:`adm-alert error`,children:k}),!o&&j&&(0,q.jsx)(`p`,{className:`adm-alert success`,children:j}),o&&!(m?n:t)&&(0,q.jsxs)(`div`,{className:`adm-alert error`,children:[`You do not have permission to `,m?`edit`:`create`,` products.`]}),o&&(m?n:t)&&(0,q.jsxs)(`section`,{id:`product-form`,children:[(0,q.jsxs)(`div`,{className:`adm-pagehead`,children:[m?(0,q.jsx)(Ki,{size:22}):(0,q.jsx)(Y,{size:22}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`h2`,{children:m?`Edit Product`:`Add New Product`}),(0,q.jsx)(`p`,{children:`Fill in the product details. Images are optional while saving a Draft; add at least one before publishing.`})]})]}),(0,q.jsxs)(`div`,{className:`adm-import-tabs`,children:[(0,q.jsxs)(`button`,{type:`button`,className:`adm-import-tab ${F===`manual`?`active`:``}`,onClick:()=>ee(`manual`),children:[(0,q.jsx)(Y,{size:17}),` Manual Product Entry`]}),(0,q.jsxs)(`button`,{type:`button`,className:`adm-import-tab ${F===`json`?`active`:``}`,onClick:()=>ee(`json`),children:[(0,q.jsx)(ci,{size:17}),` JSON Bulk Import`]})]}),F===`manual`?(0,q.jsxs)(`form`,{className:`adm-form`,onSubmit:ge,children:[(0,q.jsxs)(`div`,{className:`adm-main`,children:[(0,q.jsxs)(`div`,{className:`adm-sec`,children:[(0,q.jsx)(`div`,{className:`adm-sec-head`,children:(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`h3`,{children:`Basic Information`}),(0,q.jsx)(`p`,{className:`adm-sec-sub`,children:`Name, category, brand and identifiers.`})]})}),(0,q.jsxs)(`div`,{className:`adm-grid`,children:[(0,q.jsxs)(`div`,{className:`fld full`,children:[(0,q.jsx)(`label`,{children:`Product Name *`}),(0,q.jsx)(`input`,{name:`name`,value:u.name,onChange:B,placeholder:`e.g. Colour A3 Multifunction Laser Printer`,required:!0})]}),(0,q.jsxs)(`div`,{className:`fld`,children:[(0,q.jsx)(`label`,{children:`Category *`}),(0,q.jsxs)(`select`,{name:`category`,value:u.category,onChange:B,required:!0,children:[(0,q.jsx)(`option`,{value:``,children:`Select category`}),(0,q.jsx)(`option`,{value:`Printers`,children:`Printers`}),(0,q.jsx)(`option`,{value:`Toner Cartridges`,children:`Toner Cartridges`}),(0,q.jsx)(`option`,{value:`Ink Cartridges`,children:`Ink Cartridges`}),(0,q.jsx)(`option`,{value:`Drum Units`,children:`Drum Units`}),(0,q.jsx)(`option`,{value:`Printer Parts`,children:`Printer Parts`}),(0,q.jsx)(`option`,{value:`Printer Accessories`,children:`Printer Accessories`}),(0,q.jsx)(`option`,{value:`Labels & Ribbons`,children:`Labels & Ribbons`})]})]}),(0,q.jsxs)(`div`,{className:`fld`,children:[(0,q.jsx)(`label`,{children:`Brand *`}),(0,q.jsxs)(`select`,{name:`brand`,value:u.brand,onChange:B,required:!0,children:[(0,q.jsx)(`option`,{value:``,children:`Select brand`}),uc.map(e=>(0,q.jsx)(`option`,{value:e,children:e},e)),(0,q.jsx)(`option`,{value:`Other`,children:`Other / Custom brand`})]})]}),u.brand===`Other`&&(0,q.jsxs)(`div`,{className:`fld full`,children:[(0,q.jsx)(`label`,{children:`Custom Brand Name *`}),(0,q.jsx)(`input`,{name:`brand_custom`,value:u.brand_custom,onChange:B,placeholder:`Enter brand name`,required:!0})]}),(0,q.jsxs)(`div`,{className:`fld`,children:[(0,q.jsx)(`label`,{children:`Model Number`}),(0,q.jsx)(`input`,{name:`model`,value:u.model,onChange:B,placeholder:`Enter model number`})]}),(0,q.jsxs)(`div`,{className:`fld`,children:[(0,q.jsx)(`label`,{children:`SKU / Product Code`}),(0,q.jsx)(`input`,{name:`sku`,value:u.sku,onChange:B,placeholder:`Enter product SKU`})]})]})]}),(0,q.jsxs)(`div`,{className:`adm-sec`,children:[(0,q.jsx)(`div`,{className:`adm-sec-head`,children:(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`h3`,{children:`Home Page Highlights`}),(0,q.jsx)(`p`,{className:`adm-sec-sub`,children:`Tick where this product should be featured. It stays in its normal category too.`})]})}),(0,q.jsx)(`div`,{className:`adm-grid`,children:[[`is_new_arrival`,`New Arrival`,`Shows under New arrivals`],[`is_best_offer`,`Best Offer`,`Shows under Best offers`]].map(([e,t,n])=>(0,q.jsxs)(`label`,{className:`adm-check`,children:[(0,q.jsx)(`input`,{type:`checkbox`,checked:u[e]===`1`,onChange:t=>d(n=>({...n,[e]:t.target.checked?`1`:`0`}))}),(0,q.jsxs)(`span`,{children:[(0,q.jsx)(`strong`,{children:t}),(0,q.jsx)(`small`,{children:n})]})]},e))})]}),(0,q.jsxs)(`div`,{className:`adm-sec`,children:[(0,q.jsx)(`div`,{className:`adm-sec-head`,children:(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`h3`,{children:`Product Filters & Classification`}),(0,q.jsx)(`p`,{className:`adm-sec-sub`,children:`These selections power the filters shown on the customer product listing page.`})]})}),(0,q.jsxs)(`div`,{className:`adm-grid`,children:[(0,q.jsxs)(`div`,{className:`fld`,children:[(0,q.jsx)(`label`,{children:`Printing Technology`}),(0,q.jsxs)(`select`,{name:`technology`,value:u.technology,onChange:B,children:[(0,q.jsx)(`option`,{value:``,children:`Select technology`}),(0,q.jsx)(`option`,{value:`Laser`,children:`Laser`}),(0,q.jsx)(`option`,{value:`Inkjet`,children:`Inkjet`}),(0,q.jsx)(`option`,{value:`Barcode`,children:`Barcode`})]})]}),(0,q.jsxs)(`div`,{className:`fld`,children:[(0,q.jsx)(`label`,{children:`Printer Type`}),(0,q.jsxs)(`select`,{name:`printer_type`,value:u.printer_type,onChange:B,children:[(0,q.jsx)(`option`,{value:``,children:`Select printer type`}),(0,q.jsx)(`option`,{value:`Colour`,children:`Colour`}),(0,q.jsx)(`option`,{value:`Mono`,children:`Mono / Monochrome`})]})]}),(0,q.jsxs)(`div`,{className:`fld`,children:[(0,q.jsx)(`label`,{children:`Paper / Media Format`}),(0,q.jsxs)(`select`,{name:`paper_format`,value:u.paper_format,onChange:B,children:[(0,q.jsx)(`option`,{value:``,children:`Select format`}),(0,q.jsx)(`option`,{value:`A3`,children:`A3`}),(0,q.jsx)(`option`,{value:`A4`,children:`A4`}),(0,q.jsx)(`option`,{value:`A3 / A4`,children:`A3 / A4`})]})]}),(0,q.jsxs)(`div`,{className:`fld`,children:[(0,q.jsx)(`label`,{children:`Function`}),(0,q.jsxs)(`select`,{name:`function_type`,value:u.function_type,onChange:B,children:[(0,q.jsx)(`option`,{value:``,children:`Select function`}),(0,q.jsx)(`option`,{value:`Single Function`,children:`Single Function`}),(0,q.jsx)(`option`,{value:`Multifunction`,children:`Multifunction`})]})]})]})]}),(0,q.jsxs)(`div`,{className:`adm-sec`,children:[(0,q.jsx)(`div`,{className:`adm-sec-head`,children:(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`h3`,{children:`Pricing Information`}),(0,q.jsx)(`p`,{className:`adm-sec-sub`,children:`MRP, selling price and delivery charge.`})]})}),(0,q.jsxs)(`div`,{className:`adm-grid three`,children:[(0,q.jsxs)(`div`,{className:`fld`,children:[(0,q.jsx)(`label`,{children:`MRP (₹)`}),(0,q.jsx)(`input`,{type:`number`,name:`mrp`,min:`0`,step:`0.01`,value:u.mrp,onChange:B,placeholder:`Maximum retail price`})]}),(0,q.jsxs)(`div`,{className:`fld`,children:[(0,q.jsx)(`label`,{children:`Selling Price (₹) *`}),(0,q.jsx)(`input`,{type:`number`,name:`price`,min:`0.01`,step:`0.01`,value:u.price,onChange:B,placeholder:`Selling price`,required:!0})]}),(0,q.jsxs)(`div`,{className:`fld`,children:[(0,q.jsx)(`label`,{children:`Delivery Charge / Unit (₹)`}),(0,q.jsx)(`input`,{type:`number`,name:`delivery_charge`,min:`0`,step:`0.01`,value:u.delivery_charge,onChange:B,required:!0})]}),(0,q.jsxs)(`div`,{className:`fld`,children:[(0,q.jsx)(`label`,{children:`HSN Code`}),(0,q.jsx)(`input`,{name:`hsn_code`,value:u.hsn_code,onChange:B,placeholder:`Enter accountant-verified HSN`})]}),(0,q.jsxs)(`div`,{className:`fld`,children:[(0,q.jsx)(`label`,{children:`GST Rate (%)`}),(0,q.jsx)(`input`,{type:`number`,name:`gst_rate`,min:`0`,max:`40`,step:`0.01`,value:u.gst_rate,onChange:B,placeholder:`Accountant-verified rate`})]}),(0,q.jsxs)(`div`,{className:`fld`,children:[(0,q.jsx)(`label`,{children:`Product Price Includes GST?`}),(0,q.jsxs)(`select`,{name:`price_includes_gst`,value:u.price_includes_gst,onChange:B,children:[(0,q.jsx)(`option`,{value:`1`,children:`Yes — inclusive`}),(0,q.jsx)(`option`,{value:`0`,children:`No — exclusive`})]})]})]}),(0,q.jsx)(`p`,{className:`adm-hint`,children:`Enter HSN and GST rate only after accounting verification. Product selling prices are GST-inclusive by default. Delivery charge is multiplied by the ordered quantity; its tax treatment is configured separately.`})]}),(0,q.jsxs)(`div`,{className:`adm-sec`,children:[(0,q.jsx)(`div`,{className:`adm-sec-head`,children:(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`h3`,{children:`Return & Replacement Policy`}),(0,q.jsx)(`p`,{className:`adm-sec-sub`,children:`Configure refund and replacement windows.`})]})}),(0,q.jsxs)(`div`,{className:`adm-grid`,children:[(0,q.jsxs)(`div`,{className:`fld`,children:[(0,q.jsx)(`label`,{children:`Refund Available`}),(0,q.jsxs)(`select`,{name:`refund_enabled`,value:u.refund_enabled,onChange:B,children:[(0,q.jsx)(`option`,{value:`1`,children:`Yes`}),(0,q.jsx)(`option`,{value:`0`,children:`No`})]})]}),(0,q.jsxs)(`div`,{className:`fld`,children:[(0,q.jsx)(`label`,{children:`Refund Period (Days)`}),(0,q.jsx)(`input`,{type:`number`,name:`refund_days`,min:`0`,max:`365`,step:`1`,value:u.refund_days,onChange:B})]}),(0,q.jsxs)(`div`,{className:`fld`,children:[(0,q.jsx)(`label`,{children:`Replacement Available`}),(0,q.jsxs)(`select`,{name:`replacement_enabled`,value:u.replacement_enabled,onChange:B,children:[(0,q.jsx)(`option`,{value:`1`,children:`Yes`}),(0,q.jsx)(`option`,{value:`0`,children:`No`})]})]}),(0,q.jsxs)(`div`,{className:`fld`,children:[(0,q.jsx)(`label`,{children:`Replacement Period (Days)`}),(0,q.jsx)(`input`,{type:`number`,name:`replacement_days`,min:`0`,max:`365`,step:`1`,value:u.replacement_days,onChange:B})]})]}),(0,q.jsx)(`p`,{className:`adm-hint`,children:`Set each option independently. A period of 0 days disables that option's time window.`})]}),(0,q.jsxs)(`div`,{className:`adm-sec`,children:[(0,q.jsx)(`div`,{className:`adm-sec-head`,children:(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`h3`,{children:`Inventory Information`}),(0,q.jsx)(`p`,{className:`adm-sec-sub`,children:`Stock on hand and warranty details.`})]})}),(0,q.jsxs)(`div`,{className:`adm-grid`,children:[(0,q.jsxs)(`div`,{className:`fld`,children:[(0,q.jsx)(`label`,{children:`Available Stock Quantity *`}),(0,q.jsx)(`input`,{type:`number`,name:`stock_quantity`,min:`0`,step:`1`,value:u.stock_quantity,onChange:B,required:!0})]}),(0,q.jsxs)(`div`,{className:`fld`,children:[(0,q.jsx)(`label`,{children:`Warranty`}),(0,q.jsx)(`input`,{name:`warranty`,value:u.warranty,onChange:B,placeholder:`e.g. 1 Year Onsite Warranty`})]})]})]}),(0,q.jsxs)(`div`,{className:`adm-sec`,children:[(0,q.jsx)(`div`,{className:`adm-sec-head`,children:(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`h3`,{children:`Product Details`}),(0,q.jsx)(`p`,{className:`adm-sec-sub`,children:`Description and technical specifications. Empty rows are ignored when saving.`})]})}),(0,q.jsxs)(`div`,{className:`adm-grid`,children:[(0,q.jsxs)(`div`,{className:`fld full`,children:[(0,q.jsx)(`label`,{children:`Description`}),(0,q.jsx)(`textarea`,{name:`description`,value:u.description,onChange:B,placeholder:`Enter complete product description`,rows:`5`})]}),(0,q.jsxs)(`div`,{className:`fld full`,children:[(0,q.jsx)(`label`,{children:`Technical Specifications`}),(0,q.jsx)(`small`,{children:`Create groups such as General, Print, Connectivity or Paper Handling.`}),(0,q.jsx)(`div`,{className:`adm-spec-list`,children:f.map((e,t)=>(0,q.jsxs)(`div`,{className:`adm-spec-section`,children:[(0,q.jsxs)(`div`,{className:`adm-spec-head`,children:[(0,q.jsx)(`input`,{value:e.title,onChange:e=>V(t,{title:e.target.value}),placeholder:`Section name (e.g. General)`,"aria-label":`Section ${t+1} name`}),(0,q.jsxs)(`button`,{type:`button`,className:`adm-btn adm-btn-danger`,onClick:()=>de(t),disabled:f.length===1,title:`Remove section`,children:[(0,q.jsx)(Ta,{size:15}),` Remove`]})]}),e.fields.map((e,n)=>(0,q.jsxs)(`div`,{className:`adm-spec-row`,children:[(0,q.jsx)(`input`,{value:e.label,onChange:e=>H(t,n,`label`,e.target.value),placeholder:`Specification (e.g. Print Speed)`,"aria-label":`Specification name`}),(0,q.jsx)(`input`,{value:e.value,onChange:e=>H(t,n,`value`,e.target.value),placeholder:`Value (e.g. 50 ppm)`,"aria-label":`Specification value`}),(0,q.jsx)(`button`,{type:`button`,className:`adm-btn adm-btn-danger adm-btn-icon`,onClick:()=>pe(t,n),title:`Remove specification`,"aria-label":`Remove specification`,children:(0,q.jsx)(Ta,{size:16})})]},`spec-${t}-${n}`)),(0,q.jsx)(`div`,{className:`adm-spec-actions`,children:(0,q.jsxs)(`button`,{type:`button`,className:`adm-btn adm-btn-sm`,onClick:()=>fe(t),children:[(0,q.jsx)(Y,{size:15}),` Add specification`]})})]},`spec-section-${t}`))}),(0,q.jsxs)(`button`,{type:`button`,className:`adm-btn adm-btn-primary adm-add-section`,onClick:ue,children:[(0,q.jsx)(Y,{size:16}),` Add section`]})]})]})]})]}),(0,q.jsxs)(`aside`,{className:`adm-aside`,children:[(0,q.jsxs)(`div`,{className:`adm-sec`,children:[(0,q.jsx)(`div`,{className:`adm-sec-head`,children:(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`h3`,{children:`Product Images`}),(0,q.jsx)(`p`,{className:`adm-sec-sub`,children:`Manual creation: 1 to 4 images · JPG, PNG or WebP · max 2 MB each`})]})}),(0,q.jsxs)(`label`,{htmlFor:`product-images`,className:`adm-file-drop`,children:[(0,q.jsx)(vi,{size:28}),(0,q.jsxs)(`span`,{children:[(0,q.jsx)(`strong`,{children:m?`Add gallery images`:`Select product images`}),(0,q.jsx)(`small`,{children:g.length?`${g.length} image(s) selected`:m?`Add images now or later · at least 1 required to publish`:`Required: select 1 to 4 images`})]})]}),(0,q.jsx)(`input`,{id:`product-images`,type:`file`,accept:`image/jpeg,image/png,image/webp`,multiple:!0,onChange:me,hidden:!0}),m&&x.length>0&&(0,q.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(2,minmax(0,1fr))`,gap:10,marginTop:12},children:x.map(e=>(0,q.jsxs)(`div`,{style:{border:`1px solid #ddd`,borderRadius:10,padding:6},children:[(0,q.jsx)(`img`,{src:`/api/admin/products/${m}/images/${e.id}`,alt:`Existing product image ${e.display_order}`,style:{width:`100%`,height:110,objectFit:`contain`}}),(0,q.jsx)(`small`,{children:e.display_order===1?`Existing main image`:`Existing image ${e.display_order}`})]},e.id))}),y.length>0&&(0,q.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(2,minmax(0,1fr))`,gap:10,marginTop:12},children:y.map((e,t)=>(0,q.jsxs)(`div`,{style:{border:`1px solid #ddd`,borderRadius:10,padding:6},children:[(0,q.jsx)(`img`,{src:e,alt:`Selected product ${t+1}`,style:{width:`100%`,height:110,objectFit:`contain`}}),(0,q.jsx)(`small`,{children:t===0?`Main image`:`Image ${t+1}`})]},`${e}-${t}`))}),(0,q.jsxs)(`p`,{className:`adm-hint`,children:[`Save without images if needed. Add at least one image before publishing.`,m?` New images are added to the existing gallery; existing images are retained.`:``]})]}),(0,q.jsxs)(`div`,{className:`adm-save`,children:[k&&(0,q.jsx)(`p`,{className:`adm-alert error`,children:k}),j&&(0,q.jsx)(`p`,{className:`adm-alert success`,children:j}),(0,q.jsxs)(`div`,{className:`adm-form-actions`,children:[(0,q.jsx)(`button`,{className:`adm-btn adm-btn-primary adm-btn-block`,disabled:C,children:C?`Saving...`:m?`Update Product`:`Save Product`}),m&&(0,q.jsxs)(`button`,{type:`button`,className:`adm-btn adm-btn-block`,onClick:U,children:[(0,q.jsx)(Za,{size:17}),` Cancel Editing`]})]}),(0,q.jsx)(`p`,{className:`adm-save-note`,children:`Fields marked * are required.`})]})]})]}):(0,q.jsxs)(`div`,{className:`adm-json-layout`,children:[(0,q.jsxs)(`div`,{className:`adm-main`,children:[(0,q.jsxs)(`div`,{className:`adm-sec`,children:[(0,q.jsx)(`div`,{className:`adm-sec-head`,children:(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`h3`,{children:`JSON Product Data`}),(0,q.jsx)(`p`,{className:`adm-sec-sub`,children:`Paste a product array or upload a JSON file. Every product supports all manual-entry sections and nested technical specification groups.`})]})}),(0,q.jsxs)(`div`,{className:`adm-import-actions`,style:{marginTop:0,marginBottom:14},children:[(0,q.jsxs)(`label`,{className:`adm-btn adm-btn-sm`,children:[(0,q.jsx)(Na,{size:15}),` Upload JSON`,(0,q.jsx)(`input`,{type:`file`,accept:`.json,application/json`,onChange:Se,hidden:!0})]}),(0,q.jsxs)(`button`,{type:`button`,className:`adm-btn adm-btn-sm`,onClick:xe,children:[(0,q.jsx)(ni,{size:15}),` Download template`]})]}),(0,q.jsx)(`textarea`,{className:`adm-json-editor`,value:te,onChange:e=>{I(e.target.value),L([]),ie([]),oe([])},spellCheck:`false`,"aria-label":`Product JSON data`}),(0,q.jsxs)(`div`,{className:`adm-import-actions`,children:[(0,q.jsxs)(`button`,{type:`button`,className:`adm-btn adm-btn-primary`,onClick:be,children:[(0,q.jsx)(Rr,{size:16}),` Validate & Preview`]}),(0,q.jsx)(`button`,{type:`button`,className:`adm-btn`,onClick:()=>{I(JSON.stringify(pc,null,2)),L([]),ie([]),oe([])},children:`Reset example`})]})]}),(0,q.jsxs)(`div`,{className:`adm-sec`,children:[(0,q.jsx)(`div`,{className:`adm-sec-head`,children:(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`h3`,{children:`Product Images`}),(0,q.jsx)(`p`,{className:`adm-sec-sub`,children:`Images are optional. If JSON contains an "images" array, select matching filenames here. Up to 4 images per product.`})]})}),(0,q.jsxs)(`label`,{className:`adm-file-drop`,children:[(0,q.jsx)(vi,{size:28}),(0,q.jsxs)(`span`,{children:[(0,q.jsx)(`strong`,{children:`Select product images`}),(0,q.jsx)(`small`,{children:re.length?`${re.length} image file(s) selected`:`Choose multiple JPG, PNG or WebP files (optional)`})]}),(0,q.jsx)(`input`,{type:`file`,accept:`image/jpeg,image/png,image/webp`,multiple:!0,onChange:Ce,hidden:!0})]}),re.length>0&&(0,q.jsx)(`p`,{className:`adm-hint`,children:re.map(e=>e.name).join(` · `)})]})]}),(0,q.jsxs)(`aside`,{className:`adm-aside`,children:[(0,q.jsxs)(`div`,{className:`adm-sec`,children:[(0,q.jsx)(`div`,{className:`adm-sec-head`,children:(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`h3`,{children:`Import Guide`}),(0,q.jsx)(`p`,{className:`adm-sec-sub`,children:`How the importer works.`})]})}),(0,q.jsxs)(`ul`,{className:`adm-import-help`,children:[(0,q.jsxs)(`li`,{children:[`Wrap multiple products inside a top-level `,(0,q.jsx)(`code`,{children:`products`}),` array.`]}),(0,q.jsx)(`li`,{children:`Use the same category and brand names as the manual form.`}),(0,q.jsx)(`li`,{children:`Include at least one specification section with a label and value.`}),(0,q.jsxs)(`li`,{children:[`Set `,(0,q.jsx)(`code`,{children:`image`}),` to the exact filename selected above.`]}),(0,q.jsx)(`li`,{children:`Existing and repeated SKUs are blocked during validation.`}),(0,q.jsx)(`li`,{children:`Products are submitted one at a time through the existing product API.`})]})]}),(0,q.jsxs)(`div`,{className:`adm-save`,children:[(0,q.jsxs)(`div`,{className:`adm-import-summary`,children:[(0,q.jsxs)(`div`,{className:`adm-import-stat`,children:[(0,q.jsx)(`strong`,{children:ne.length}),(0,q.jsx)(`small`,{children:`Parsed`})]}),(0,q.jsxs)(`div`,{className:`adm-import-stat`,children:[(0,q.jsx)(`strong`,{children:z.length}),(0,q.jsx)(`small`,{children:`Errors`})]}),(0,q.jsxs)(`div`,{className:`adm-import-stat`,children:[(0,q.jsx)(`strong`,{children:re.length}),(0,q.jsx)(`small`,{children:`Images`})]})]}),z.length>0&&(0,q.jsxs)(`div`,{className:`adm-alert error`,children:[(0,q.jsx)(`strong`,{children:`Fix these issues before importing:`}),(0,q.jsx)(`ul`,{children:z.map((e,t)=>(0,q.jsx)(`li`,{children:e},t))})]}),ae.length>0&&(0,q.jsx)(`div`,{className:`adm-import-list`,children:ae.map((e,t)=>(0,q.jsxs)(`div`,{className:`adm-import-row`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`strong`,{children:e.name}),(0,q.jsxs)(`small`,{children:[e.sku||`No SKU`,` · `,e.message]})]}),(0,q.jsx)(`small`,{className:e.status===`Imported`||e.status===`Ready`?`ok`:e.status===`Failed`||e.status===`Needs correction`?`bad`:``,children:e.status})]},`${e.sku}-${t}`))}),(0,q.jsx)(`div`,{className:`adm-form-actions`,children:(0,q.jsx)(`button`,{type:`button`,className:`adm-btn adm-btn-primary adm-btn-block`,onClick:we,disabled:se||!ne.length||z.length>0,children:se?`Importing ${ae.filter(e=>e.status!==`Pending`).length} of ${ne.length}...`:(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(ci,{size:17}),` Import `,ne.length,` product(s)`]})})}),(0,q.jsx)(`p`,{className:`adm-save-note`,children:`Import uses your existing product creation API. Failed rows are reported separately.`})]})]})]})]}),(0,q.jsx)(hc,{result:N,onClose:()=>P(null),onViewProducts:()=>{P(null),i(`/admin/products`)}}),s&&(0,q.jsxs)(`section`,{children:[(0,q.jsxs)(`div`,{className:`adm-toolbar`,children:[(0,q.jsxs)(`div`,{className:`adm-toolbar-row`,children:[(0,q.jsxs)(`label`,{className:`adm-search`,children:[(0,q.jsx)(la,{size:18}),(0,q.jsx)(`input`,{value:De,onChange:e=>{Oe(e.target.value),Ie(1)},placeholder:`Search by name, brand, model or SKU…`})]}),(0,q.jsxs)(`select`,{className:`adm-select`,value:je,onChange:e=>{Me(e.target.value),Ie(1)},children:[(0,q.jsx)(`option`,{value:``,children:`All categories`}),He.map(e=>(0,q.jsx)(`option`,{value:e,children:e},e))]}),(0,q.jsxs)(`select`,{className:`adm-select`,value:Ne,onChange:e=>{Pe(e.target.value),Ie(1)},children:[(0,q.jsx)(`option`,{value:`default`,children:`Sort: Default`}),(0,q.jsx)(`option`,{value:`name`,children:`Name A–Z`}),(0,q.jsx)(`option`,{value:`price_asc`,children:`Price: low to high`}),(0,q.jsx)(`option`,{value:`price_desc`,children:`Price: high to low`}),(0,q.jsx)(`option`,{value:`stock_asc`,children:`Stock: lowest first`})]})]}),(0,q.jsx)(`div`,{className:`adm-chipbar`,role:`group`,"aria-label":`Filter by status`,children:[[`all`,`All`,c.length],[`published`,`Published`,Ee],[`unpublished`,`Unpublished`,c.length-Ee],[`low`,`Low stock`,Be],[`out`,`Out of stock`,Ve]].map(([e,t,n])=>(0,q.jsxs)(`button`,{type:`button`,className:ke===e?`active`:``,onClick:()=>{Ae(e),Ie(1)},children:[t,` `,(0,q.jsx)(`em`,{children:n})]},e))})]}),T?(0,q.jsx)(`div`,{className:`adm-empty`,children:`Loading products...`}):c.length===0?(0,q.jsxs)(`div`,{className:`adm-empty`,children:[`No products added yet.`,(0,q.jsx)(`div`,{children:t&&(0,q.jsxs)(`button`,{type:`button`,className:`adm-btn adm-btn-primary`,onClick:()=>i(`/admin/products/add`),children:[(0,q.jsx)(Y,{size:17}),` Add your first product`]})})]}):Ue.length===0?(0,q.jsxs)(`div`,{className:`adm-empty`,children:[`No products match your filters.`,(0,q.jsx)(`div`,{children:(0,q.jsx)(`button`,{type:`button`,className:`adm-btn`,onClick:Ye,children:`Clear filters`})})]}):(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(`p`,{className:`adm-result-line`,children:[`Showing `,(0,q.jsxs)(`strong`,{children:[Ke+1,`–`,Math.min(Ke+Le,Ue.length)]}),` of`,` `,(0,q.jsx)(`strong`,{children:Ue.length}),` products`,Je?` (filtered)`:``]}),(0,q.jsx)(`div`,{className:`adm-products`,children:qe.map(e=>{let t=Number(e.is_published)===1,i=ze(e),a=e.mrp!=null&&Number(e.mrp)>Number(e.price)?Math.round((1-Number(e.price)/Number(e.mrp))*100):0;return(0,q.jsxs)(`article`,{className:`adm-pcard`,children:[(0,q.jsxs)(`div`,{className:`adm-pimg`,children:[(0,q.jsx)(`img`,{src:`/api/admin/products/${e.id}/image`,alt:e.name}),(0,q.jsx)(`span`,{className:`adm-badge ${t?`on`:`off`}`,children:t?`Published`:`Unpublished`}),a>0&&(0,q.jsxs)(`span`,{className:`adm-off`,children:[a,`% off`]})]}),(0,q.jsxs)(`div`,{className:`adm-pbody`,children:[e.category&&(0,q.jsx)(`span`,{className:`adm-cat`,children:e.category}),(0,q.jsx)(`strong`,{className:`adm-name`,children:e.name}),(0,q.jsxs)(`div`,{className:`adm-chips`,children:[Number(e.is_new_arrival)===1&&(0,q.jsx)(`span`,{className:`adm-chip low`,children:`New Arrival`}),Number(e.is_best_offer)===1&&(0,q.jsx)(`span`,{className:`adm-chip out`,children:`Best Offer`}),e.brand&&(0,q.jsx)(`span`,{className:`adm-chip`,children:e.brand}),e.model&&(0,q.jsxs)(`span`,{className:`adm-chip`,children:[`Model: `,e.model]}),e.sku&&(0,q.jsxs)(`span`,{className:`adm-chip`,children:[`SKU: `,e.sku]}),e.hsn_code&&(0,q.jsxs)(`span`,{className:`adm-chip`,children:[`HSN: `,e.hsn_code]}),e.gst_rate!==null&&e.gst_rate!==void 0&&(0,q.jsxs)(`span`,{className:`adm-chip`,children:[`GST: `,e.gst_rate,`%`]}),(0,q.jsx)(`span`,{className:`adm-chip ${i<=0?`out`:i<=5?`low`:``}`,children:i<=0?`Out of stock`:`Stock: ${i}`}),e.warranty&&(0,q.jsxs)(`span`,{className:`adm-chip`,children:[`Warranty: `,e.warranty]})]}),(0,q.jsxs)(`div`,{className:`adm-price`,children:[(0,q.jsxs)(`strong`,{children:[`₹`,Te(e.price)]}),e.mrp!=null&&(0,q.jsxs)(`s`,{children:[`MRP ₹`,Te(e.mrp)]}),(0,q.jsxs)(`small`,{children:[`Delivery ₹`,Te(e.delivery_charge),` / unit`]})]})]}),(0,q.jsxs)(`div`,{className:`adm-actions`,children:[n&&(0,q.jsxs)(`button`,{type:`button`,className:`adm-btn adm-btn-sm`,onClick:()=>he(e),disabled:D===e.id,children:[(0,q.jsx)(Ki,{size:15}),` Edit`]}),n&&(0,q.jsx)(`button`,{type:`button`,className:`adm-btn adm-btn-sm`,onClick:()=>_e(e),disabled:D===e.id,children:t?(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(ii,{size:15}),` Unpublish`]}):(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(oi,{size:15}),` Publish`]})}),r&&(0,q.jsx)(`button`,{type:`button`,className:`adm-btn adm-btn-sm adm-btn-danger`,onClick:()=>ve(e),disabled:D===e.id,title:`Delete product`,"aria-label":`Delete product`,children:(0,q.jsx)(Ta,{size:16})})]})]},e.id)})}),(0,q.jsxs)(`div`,{className:`adm-pager`,children:[(0,q.jsxs)(`span`,{children:[`Page `,Ge,` of `,We]}),(0,q.jsxs)(`div`,{className:`adm-pager-controls`,children:[(0,q.jsxs)(`select`,{value:Le,onChange:e=>{Re(Number(e.target.value)),Ie(1)},"aria-label":`Products per page`,children:[(0,q.jsx)(`option`,{value:12,children:`12 / page`}),(0,q.jsx)(`option`,{value:24,children:`24 / page`}),(0,q.jsx)(`option`,{value:48,children:`48 / page`})]}),(0,q.jsx)(`button`,{type:`button`,disabled:Ge<=1,onClick:()=>Ie(Ge-1),"aria-label":`Previous page`,children:(0,q.jsx)(Mr,{size:18})}),(0,q.jsxs)(`strong`,{children:[Ge,` / `,We]}),(0,q.jsx)(`button`,{type:`button`,disabled:Ge>=We,onClick:()=>Ie(Ge+1),"aria-label":`Next page`,children:(0,q.jsx)(Pr,{size:18})})]})]})]})]})]})]})}var vc=e=>`₹${Number(e||0).toLocaleString(`en-IN`,{minimumFractionDigits:2,maximumFractionDigits:2})}`,yc=e=>e?new Date(e).toLocaleString(`en-IN`,{dateStyle:`medium`,timeStyle:`short`}):`—`,bc=e=>String(e||`—`).replaceAll(`_`,` `).replace(/\b\w/g,e=>e.toUpperCase()),xc=[`pending_confirmation`,`confirmed`,`processing`,`packing`,`ready_to_ship`,`shipped`,`delivered`,`cancelled`],Sc=[`confirmed`,`processing`,`packing`,`ready_to_ship`,`shipped`],Cc=[`delivered`,`cancelled`],wc=(e,t)=>t===`all`?!0:t===`in_progress`?Sc.includes(e.order_status):e.order_status===t||e.shipping_status===t,Tc=e=>{let t=new Date(e);return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,`0`)}-${String(t.getDate()).padStart(2,`0`)}`},Ec=e=>{let t=new Date;return t.setDate(t.getDate()-e),Tc(t)},Dc=`
.cod{--red:#d7192d;--dark:#8f1020;--line:#f3d3d7;--ink:#321418;--muted:#8a5f65;--soft:#fff5f6;min-height:100vh;background:#fff;color:var(--ink);font:14px "DM Sans",system-ui,sans-serif}
.cod *{box-sizing:border-box}
.cod-wrap{max-width:1200px;margin:auto;padding:28px 22px 70px}

.cod-head{display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:18px;padding:24px 26px;border-radius:18px;background:linear-gradient(130deg,#e11d2e,#8f1020);color:#fff}
.cod-eyebrow{font-size:11px;font-weight:800;letter-spacing:.14em}
.cod-head h1{font-size:clamp(23px,3vw,30px);letter-spacing:-.02em;margin:5px 0 4px}
.cod-head p{margin:0;color:#ffe8eb}
.cod-refresh{border:0;background:#fff;border-radius:10px;padding:10px 16px;font:inherit;font-weight:800;color:var(--red);cursor:pointer}
.cod-refresh:hover{background:var(--soft)}
.cod-refresh:disabled{opacity:.7;cursor:wait}

.cod-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-bottom:18px}
.cod-stat{text-align:left;background:#fff;border:1px solid var(--line);border-radius:14px;padding:15px 17px;font:inherit;color:inherit;cursor:pointer}
.cod-stat:hover{border-color:var(--red)}
.cod-stat span{display:block;color:var(--muted);font-size:12px;font-weight:700}
.cod-stat strong{display:block;font-size:22px;margin:7px 0 2px;color:var(--red);overflow-wrap:anywhere}
.cod-stat small{color:var(--muted)}
.cod-stat.active{background:var(--red);border-color:var(--red)}
.cod-stat.active span,.cod-stat.active strong,.cod-stat.active small{color:#fff}

.cod-panel{background:#fff;border:1px solid var(--line);border-radius:16px;overflow:hidden}
.cod-controls{display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap;padding:12px;border-bottom:1px solid var(--line)}
.cod-filters{display:flex;gap:12px;align-items:flex-end;flex-wrap:wrap}
.cod-field{display:flex;flex-direction:column;gap:5px;font-size:11px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--muted)}
.cod-field input,.cod-field select{height:40px;min-width:160px;padding:0 11px;border:1px solid var(--line);border-radius:10px;background:#fff;color:var(--ink);font:14px "DM Sans",system-ui,sans-serif}
.cod-field input:focus,.cod-field select:focus{outline:2px solid rgba(215,25,45,.25);border-color:var(--red)}
.cod-quick{display:flex;gap:6px;flex-wrap:wrap;align-items:center;width:100%}
.cod-quick button{border:1px solid var(--line);background:#fff;border-radius:20px;padding:6px 13px;font:inherit;font-size:13px;font-weight:700;color:var(--muted);cursor:pointer}
.cod-quick button.active{background:var(--red);border-color:var(--red);color:#fff}
.cod-quick span{margin-left:auto;color:var(--muted);font-size:13px}
.cod-search{width:320px;max-width:100%;padding:10px 13px;border:1px solid var(--line);border-radius:10px;font:inherit;background:#fff}
.cod-search:focus,.cod-review textarea:focus{outline:2px solid rgba(215,25,45,.25);border-color:var(--red)}

.cod-row{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1.2fr) minmax(0,1.2fr) 70px 100px 125px 16px;gap:14px;align-items:center;padding:0 18px}
.cod-columns{min-height:36px;background:var(--soft);color:var(--dark);font-size:11px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;border-bottom:1px solid var(--line)}
.cod-item+.cod-item{border-top:1px solid var(--line)}
.cod-summary{width:100%;min-height:54px;border:0;background:#fff;text-align:left;color:inherit;font:inherit;cursor:pointer}
.cod-summary:hover{background:var(--soft)}
.cod-summary:focus-visible{outline:2px solid var(--red);outline-offset:-2px}
.cod-item.open .cod-summary{background:var(--soft);box-shadow:inset 3px 0 0 var(--red)}
.cod-cell{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cod-order{font-weight:800}
.cod-muted{color:var(--muted);font-size:13px}
.cod-method{text-transform:uppercase;font-size:12px;font-weight:700;color:var(--muted)}
.cod-amount{text-align:right;font-weight:800;font-variant-numeric:tabular-nums;white-space:nowrap}
.cod-badge{display:inline-block;font-size:12px;font-weight:800;text-transform:capitalize;border-radius:20px;padding:3px 11px;border:1px solid var(--red);background:#fff;color:var(--red)}
.cod-badge.submitted{background:#ffe3e6;border-color:#ffe3e6;color:var(--dark)}
.cod-badge.verified{background:var(--red);color:#fff}
.cod-chevron{width:8px;height:8px;border-right:2px solid var(--muted);border-bottom:2px solid var(--muted);transform:rotate(45deg);transition:transform .15s}
.cod-item.open .cod-chevron{transform:rotate(225deg)}

.cod-details{padding:18px;background:var(--soft);border-top:1px solid var(--line)}
.cod-groups{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.cod-group{background:#fff;border:1px solid var(--line);border-radius:12px;padding:14px 15px;min-width:0}
.cod-group h3{margin:0 0 8px;font-size:11px;letter-spacing:.09em;text-transform:uppercase;color:var(--dark)}
.cod-group dl{margin:0}
.cod-group dl div{display:flex;justify-content:space-between;gap:14px;padding:6px 0;border-top:1px solid var(--line)}
.cod-group dt{color:var(--muted);font-size:12px;flex-shrink:0}
.cod-group dd{margin:0;font-size:13px;font-weight:700;text-align:right;min-width:0;overflow-wrap:anywhere}
.cod-note{margin-top:12px;padding:11px 14px;background:#fff;border:1px solid var(--line);border-left:3px solid var(--red);border-radius:8px;line-height:1.5;overflow-wrap:anywhere}
.cod-note b{display:block;color:var(--dark);font-size:12px}
.cod-review{margin-top:14px}
.cod-review textarea{width:100%;min-height:72px;padding:11px;border:1px solid var(--line);border-radius:10px;font:inherit;resize:vertical;background:#fff}
.cod-field-error{margin:5px 0 0;color:#a71928;font-weight:700;font-size:13px}
.cod-footer{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-top:14px}
.cod-actions{display:flex;gap:9px;flex-wrap:wrap}
.cod-btn{border:1px solid transparent;border-radius:10px;padding:10px 16px;font:inherit;font-weight:800;cursor:pointer}
.cod-btn:disabled{opacity:.55;cursor:not-allowed}
.cod-verify{background:var(--red);color:#fff}
.cod-reject{background:#fff;color:var(--red);border-color:var(--red)}
.cod-link{color:var(--red);font-weight:800;text-decoration:none;margin-left:auto}
.cod-link:hover{text-decoration:underline}

.cod-alert,.cod-success{padding:12px 15px;border-radius:12px;margin:0 0 14px;border:1px solid var(--line);background:var(--soft);color:var(--dark)}
.cod-alert{border-color:var(--red)}
.cod-empty{margin:0;padding:48px 18px;text-align:center;color:var(--muted)}

@media(max-width:900px){
 .cod-stats{grid-template-columns:repeat(2,minmax(0,1fr))}
 .cod-row{grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) 100px 115px 16px;gap:10px}
 .cod-hide-md{display:none}
 .cod-groups{grid-template-columns:1fr}
}
@media(max-width:600px){
 .cod-wrap{padding:18px 12px 50px}
 .cod-controls,.cod-search,.cod-filters,.cod-field{width:100%}
 .cod-columns{display:none}
 .cod-row{grid-template-columns:minmax(0,1fr) auto auto 14px;gap:9px;padding:0 13px}
 .cod-hide-sm{display:none}
 .cod-details{padding:12px}
 .cod-actions,.cod-actions .cod-btn{width:100%}
}
.cod-orders{grid-template-columns:minmax(0,1.3fr) minmax(0,1.2fr) minmax(0,1.1fr) 70px 110px 190px 30px}
.cod-line{min-height:58px;cursor:pointer;background:#fff}
.cod-line:hover,.cod-item.open .cod-line{background:var(--soft)}
.cod-item.open .cod-line{box-shadow:inset 3px 0 0 var(--red)}
.cod-select{width:100%;min-width:0;padding:8px 10px;border:1px solid var(--line);border-radius:9px;background:#fff;color:var(--dark);font:inherit;font-size:13px;font-weight:700;text-transform:capitalize;cursor:pointer}
.cod-select:focus,.cod-toggle:focus-visible{outline:2px solid var(--red)}
.cod-select:disabled{background:var(--soft);color:var(--muted);cursor:not-allowed}
.cod-toggle{width:30px;height:30px;display:grid;place-items:center;border:0;border-radius:8px;background:transparent;cursor:pointer}
@media(max-width:900px){.cod-orders{grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) 100px 170px 30px}}
@media(max-width:600px){.cod-orders{grid-template-columns:minmax(0,1fr) auto 30px;row-gap:8px;padding:10px 13px}
 .cod-orders>.cod-order{grid-area:1/1}.cod-orders>.cod-amount{grid-area:1/2}.cod-orders>.cod-toggle{grid-area:1/3}.cod-orders>.cod-state{grid-area:2/1/3/-1}}
`;function Oc({title:e,rows:t}){return(0,q.jsxs)(`div`,{className:`cod-group`,children:[(0,q.jsx)(`h3`,{children:e}),(0,q.jsx)(`dl`,{children:t.map(([e,t])=>(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`dt`,{children:e}),(0,q.jsx)(`dd`,{children:t||`—`})]},e))})]})}function kc(){let{can:e}=Xs(),t=e(`orders`,`edit`),[n,r]=(0,_.useState)([]),[i,a]=(0,_.useState)(`all`),[o,s]=(0,_.useState)(``),[c,l]=(0,_.useState)(``),[u,d]=(0,_.useState)(``),[f,p]=(0,_.useState)(null),[m,h]=(0,_.useState)(!0),[g,v]=(0,_.useState)(``),[y,b]=(0,_.useState)(``),[x,S]=(0,_.useState)(``);async function C(){h(!0),b(``);try{let e=await K(`/orders/admin/all`);r(e.orders||[])}catch(e){b(e.message||`Unable to load orders.`)}finally{h(!1)}}(0,_.useEffect)(()=>{C()},[]);async function w(e,t){if(t!==e.order_status&&(!Cc.includes(t)||window.confirm(`Mark order ${e.order_number} as ${bc(t)}? This cannot be changed afterwards.`))){v(String(e.id)),b(``),S(``);try{await K(`/orders/admin/${e.id}/status`,{method:`PATCH`,body:JSON.stringify({order_status:t})}),S(`Order ${e.order_number} updated to ${bc(t)}.`),await C()}catch(e){b(e.message||`Unable to update order status.`)}finally{v(``)}}}let T=n.filter(e=>{if(!c&&!u)return!0;if(!e.created_at)return!1;let t=Tc(e.created_at);return(!c||t>=c)&&(!u||t<=u)}),E=e=>T.filter(t=>wc(t,e)).length,D=o.trim().toLowerCase(),O=T.filter(e=>wc(e,i)&&[e.order_number,e.customer_name,e.customer_email,e.customer_mobile].join(` `).toLowerCase().includes(D)),k=Ec(0),A=[[`All time`,``,``],[`Today`,k,k],[`Last 7 days`,Ec(6),k],[`Last 30 days`,Ec(29),k]],j=i!==`all`||c||u||o,M=()=>{a(`all`),l(``),d(``),s(``)};return(0,q.jsxs)(`div`,{className:`cod`,children:[(0,q.jsx)(`style`,{children:Dc}),(0,q.jsx)(oo,{admin:!0}),(0,q.jsxs)(`main`,{className:`cod-wrap`,children:[(0,q.jsxs)(`header`,{className:`cod-head`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`span`,{className:`cod-eyebrow`,children:`STORE MANAGEMENT`}),(0,q.jsx)(`h1`,{children:`Order Management`}),(0,q.jsx)(`p`,{children:`Review orders, update fulfilment and track delivery charges.`})]}),(0,q.jsx)(`button`,{type:`button`,className:`cod-refresh`,onClick:C,disabled:m,children:m?`Refreshing…`:`↻ Refresh orders`})]}),(0,q.jsx)(`section`,{className:`cod-stats`,"aria-label":`Order summary`,children:[[`all`,`Total orders`],[`pending_confirmation`,`Pending`],[`in_progress`,`In progress`],[`delivered`,`Delivered`]].map(([e,t])=>(0,q.jsxs)(`button`,{type:`button`,className:`cod-stat ${i===e?`active`:``}`,"aria-pressed":i===e,onClick:()=>a(e),children:[(0,q.jsx)(`span`,{children:t}),(0,q.jsx)(`strong`,{children:E(e)})]},e))}),y&&(0,q.jsx)(`p`,{className:`cod-alert`,role:`alert`,children:y}),x&&(0,q.jsx)(`p`,{className:`cod-success`,role:`status`,children:x}),(0,q.jsxs)(`section`,{className:`cod-panel`,children:[(0,q.jsxs)(`div`,{className:`cod-controls`,children:[(0,q.jsxs)(`div`,{className:`cod-filters`,children:[(0,q.jsxs)(`label`,{className:`cod-field`,children:[`Status`,(0,q.jsx)(`select`,{value:i,onChange:e=>a(e.target.value),children:[`all`,`in_progress`,...xc].map(e=>(0,q.jsxs)(`option`,{value:e,children:[e===`all`?`All statuses`:bc(e),` (`,E(e),`)`]},e))})]}),(0,q.jsxs)(`label`,{className:`cod-field`,children:[`From date`,(0,q.jsx)(`input`,{type:`date`,value:c,max:u||void 0,onChange:e=>l(e.target.value)})]}),(0,q.jsxs)(`label`,{className:`cod-field`,children:[`To date`,(0,q.jsx)(`input`,{type:`date`,value:u,min:c||void 0,onChange:e=>d(e.target.value)})]})]}),(0,q.jsx)(`input`,{type:`search`,className:`cod-search`,value:o,onChange:e=>s(e.target.value),placeholder:`Search order, customer, email or mobile…`,"aria-label":`Search orders`}),(0,q.jsxs)(`div`,{className:`cod-quick`,children:[A.map(([e,t,n])=>(0,q.jsx)(`button`,{type:`button`,className:c===t&&u===n?`active`:``,"aria-pressed":c===t&&u===n,onClick:()=>{l(t),d(n)},children:e},e)),j&&(0,q.jsx)(`button`,{type:`button`,onClick:M,children:`✕ Clear filters`}),(0,q.jsxs)(`span`,{children:[`Showing `,O.length,` of `,n.length,` orders`]})]})]}),m&&!n.length?(0,q.jsx)(`p`,{className:`cod-empty`,children:`Loading orders…`}):O.length?(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(`div`,{className:`cod-row cod-orders cod-columns`,"aria-hidden":`true`,children:[(0,q.jsx)(`span`,{children:`Order`}),(0,q.jsx)(`span`,{className:`cod-hide-sm`,children:`Customer`}),(0,q.jsx)(`span`,{className:`cod-hide-md`,children:`Placed`}),(0,q.jsx)(`span`,{className:`cod-hide-md`,children:`Payment`}),(0,q.jsx)(`span`,{className:`cod-amount`,children:`Total`}),(0,q.jsx)(`span`,{children:`Order status`}),(0,q.jsx)(`span`,{})]}),O.map(e=>{let n=f===e.id,r=g===String(e.id),i=()=>p(n?null:e.id);return(0,q.jsxs)(`article`,{className:`cod-item ${n?`open`:``}`,children:[(0,q.jsxs)(`div`,{className:`cod-row cod-orders cod-line`,onClick:i,children:[(0,q.jsx)(`span`,{className:`cod-cell cod-order`,children:e.order_number}),(0,q.jsx)(`span`,{className:`cod-cell cod-hide-sm`,children:e.customer_name||`Customer #${e.customer_id}`}),(0,q.jsx)(`span`,{className:`cod-cell cod-muted cod-hide-md`,children:yc(e.created_at)}),(0,q.jsx)(`span`,{className:`cod-cell cod-method cod-hide-md`,children:e.payment_method||`—`}),(0,q.jsx)(`span`,{className:`cod-amount`,children:vc(e.total_amount)}),(0,q.jsx)(`span`,{className:`cod-state`,onClick:e=>e.stopPropagation(),children:t?(0,q.jsx)(`select`,{className:`cod-select`,"aria-label":`Status of order ${e.order_number}`,value:e.order_status,disabled:r||Cc.includes(e.order_status),onChange:t=>w(e,t.target.value),children:xc.map(t=>(0,q.jsx)(`option`,{value:t,children:r&&t===e.order_status?`Updating…`:bc(t)},t))}):(0,q.jsx)(`span`,{children:bc(e.order_status)})}),(0,q.jsx)(`button`,{type:`button`,className:`cod-toggle`,"aria-expanded":n,"aria-label":`Details of order ${e.order_number}`,onClick:e=>{e.stopPropagation(),i()},children:(0,q.jsx)(`span`,{className:`cod-chevron`})})]}),n&&(0,q.jsxs)(`div`,{className:`cod-details`,children:[(0,q.jsxs)(`div`,{className:`cod-groups`,children:[(0,q.jsx)(Oc,{title:`Customer`,rows:[[`Name`,e.customer_name||`Customer #${e.customer_id}`],[`Email`,e.customer_email],[`Mobile`,e.customer_mobile]]}),(0,q.jsx)(Oc,{title:`Amount`,rows:[[`Items subtotal`,vc(e.subtotal)],[`Delivery`,vc(e.shipping_charge)],[`Total`,vc(e.total_amount)]]}),(0,q.jsx)(Oc,{title:`Order`,rows:[[`Order ID`,`#${e.id}`],[`Placed`,yc(e.created_at)],[`Shipping`,bc(e.shipping_status)],[`Payment method`,String(e.payment_method||``).toUpperCase()],[`Payment status`,bc(e.payment_status)]]})]}),e.order_status===`packing`&&(0,q.jsx)(`div`,{className:`cod-note`,children:`Packing has started. Customer cancellation is locked.`}),(0,q.jsx)(`div`,{className:`cod-footer`,children:(0,q.jsx)(G,{className:`cod-link`,to:`/admin/orders/${e.id}`,children:t?`View / Manage Order →`:`View Order Details →`})})]})]},e.id)})]}):(0,q.jsx)(`p`,{className:`cod-empty`,children:D?`No orders match your search.`:`No orders found for these filters.`})]})]})]})}var Ac=[`all`,`requested`,`pickup_pending`,`pickup_assigned`,`picked_up`,`in_transit`,`received_at_warehouse`,`inspection_failed`,`refund_pending`,`refund_processing`,`replacement_pending`,`completed`,`rejected`],jc=e=>String(e||`—`).replaceAll(`_`,` `).replace(/\b\w/g,e=>e.toUpperCase()),Mc=e=>`₹${Number(e||0).toLocaleString(`en-IN`,{minimumFractionDigits:2,maximumFractionDigits:2})}`,Nc=`Asia/Kolkata`;function Pc(e){if(e==null||e===``)return null;if(e instanceof Date)return Number.isNaN(e.getTime())?null:e;let t=String(e).trim();if(!t)return null;let n=/^\d{4}-\d{2}-\d{2}$/.test(t),r=/[T ]\d{2}:\d{2}.*(?:Z|[+-]\d{2}:?\d{2})$/i.test(t),i=n?`${t}T00:00:00`:t.includes(`T`)?t:t.replace(` `,`T`),a=new Date(r?i:`${i}+05:30`);return Number.isNaN(a.getTime())?null:a}function Fc(e){let t=Pc(e);return t?new Intl.DateTimeFormat(`en-IN`,{timeZone:Nc,dateStyle:`medium`,timeStyle:`short`}).format(t):`—`}var Ic=Fc,Lc=e=>{let t=Pc(e);return t?new Intl.DateTimeFormat(`en-CA`,{timeZone:Nc}).format(t):``},Rc=e=>(e.items||[]).reduce((e,t)=>e+Number(t.unit_price||0)*Number(t.quantity||0),0),zc=e=>e===`completed`?`completed`:e===`rejected`||e===`inspection_failed`?``:`open-state`,Bc=`
.cod{--red:#d7192d;--dark:#8f1020;--line:#f3d3d7;--ink:#321418;--muted:#8a5f65;--soft:#fff5f6;min-height:100vh;background:#fff;color:var(--ink);font:14px "DM Sans",system-ui,sans-serif}
.cod *{box-sizing:border-box}
.cod-wrap{max-width:1200px;margin:auto;padding:28px 22px 70px}

.cod-head{display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:18px;padding:24px 26px;border-radius:18px;background:linear-gradient(130deg,#e11d2e,#8f1020);color:#fff}
.cod-eyebrow{font-size:11px;font-weight:800;letter-spacing:.14em}
.cod-head h1{font-size:clamp(23px,3vw,30px);letter-spacing:-.02em;margin:5px 0 4px}
.cod-head p{margin:0;color:#ffe8eb}
.cod-refresh{border:0;background:#fff;border-radius:10px;padding:10px 16px;font:inherit;font-weight:800;color:var(--red);cursor:pointer}
.cod-refresh:hover{background:var(--soft)}
.cod-refresh:disabled{opacity:.7;cursor:wait}

.cod-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-bottom:18px}
.cod-stat{text-align:left;background:#fff;border:1px solid var(--line);border-radius:14px;padding:15px 17px;font:inherit;color:inherit;cursor:pointer}
.cod-stat:hover{border-color:var(--red)}
.cod-stat span{display:block;color:var(--muted);font-size:12px;font-weight:700}
.cod-stat strong{display:block;font-size:22px;margin:7px 0 2px;color:var(--red);overflow-wrap:anywhere}
.cod-stat small{color:var(--muted)}
.cod-stat.active{background:var(--red);border-color:var(--red)}
.cod-stat.active span,.cod-stat.active strong,.cod-stat.active small{color:#fff}

.cod-panel{background:#fff;border:1px solid var(--line);border-radius:16px;overflow:hidden}
.cod-controls{display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap;padding:12px;border-bottom:1px solid var(--line)}
.cod-tabs{display:flex;gap:3px;flex-wrap:wrap;background:var(--soft);padding:4px;border-radius:11px}
.cod-tabs button{border:0;background:transparent;border-radius:8px;padding:8px 13px;font:inherit;font-weight:700;color:var(--muted);cursor:pointer}
.cod-tabs button.active{background:var(--red);color:#fff}
.cod-tabs button{font-size:12px}
.cod-search{width:320px;max-width:100%;padding:10px 13px;border:1px solid var(--line);border-radius:10px;font:inherit;background:#fff}
.cod-search:focus,.cod-review textarea:focus{outline:2px solid rgba(215,25,45,.25);border-color:var(--red)}

.cod-dates{display:flex;gap:12px;align-items:flex-end;flex-wrap:wrap;padding:12px;border-bottom:1px solid var(--line)}
.cod-field{display:flex;flex-direction:column;gap:5px;font-size:11px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--muted)}
.cod-field input{height:40px;min-width:160px;padding:0 11px;border:1px solid var(--line);border-radius:10px;background:#fff;color:var(--ink);font:14px "DM Sans",system-ui,sans-serif}
.cod-field input:focus{outline:2px solid rgba(215,25,45,.25);border-color:var(--red)}
.cod-quick{display:flex;gap:6px;flex-wrap:wrap;margin-left:auto}
.cod-quick button{height:40px;border:1px solid var(--line);background:#fff;border-radius:10px;padding:0 13px;font:inherit;font-size:13px;font-weight:700;color:var(--muted);cursor:pointer}
.cod-quick button.active{background:var(--red);border-color:var(--red);color:#fff}

.cod-row{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1.1fr) minmax(0,1.1fr) 100px 170px 100px 16px;gap:14px;align-items:center;padding:0 18px}
.cod-columns{min-height:36px;background:var(--soft);color:var(--dark);font-size:11px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;border-bottom:1px solid var(--line)}
.cod-item+.cod-item{border-top:1px solid var(--line)}
.cod-summary{width:100%;min-height:54px;border:0;background:#fff;text-align:left;color:inherit;font:inherit;cursor:pointer}
.cod-summary:hover{background:var(--soft)}
.cod-summary:focus-visible{outline:2px solid var(--red);outline-offset:-2px}
.cod-item.open .cod-summary{background:var(--soft);box-shadow:inset 3px 0 0 var(--red)}
.cod-cell{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cod-order{font-weight:800}
.cod-muted{color:var(--muted);font-size:13px}
.cod-method{text-transform:uppercase;font-size:12px;font-weight:700;color:var(--muted)}
.cod-amount{text-align:right;font-weight:800;font-variant-numeric:tabular-nums;white-space:nowrap}
.cod-badge{display:inline-block;font-size:12px;font-weight:800;text-transform:capitalize;border-radius:20px;padding:3px 11px;border:1px solid var(--red);background:#fff;color:var(--red)}
.cod-badge.open-state{background:#ffe3e6;border-color:#ffe3e6;color:var(--dark)}
.cod-badge.completed{background:var(--red);color:#fff}
.cod-badge{white-space:nowrap}
.cod-chevron{width:8px;height:8px;border-right:2px solid var(--muted);border-bottom:2px solid var(--muted);transform:rotate(45deg);transition:transform .15s}
.cod-item.open .cod-chevron{transform:rotate(225deg)}

.cod-details{padding:18px;background:var(--soft);border-top:1px solid var(--line)}
.cod-groups{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.cod-group{background:#fff;border:1px solid var(--line);border-radius:12px;padding:14px 15px;min-width:0}
.cod-group h3{margin:0 0 8px;font-size:11px;letter-spacing:.09em;text-transform:uppercase;color:var(--dark)}
.cod-group dl{margin:0}
.cod-group dl div{display:flex;justify-content:space-between;gap:14px;padding:6px 0;border-top:1px solid var(--line)}
.cod-group dt{color:var(--muted);font-size:12px;flex-shrink:0}
.cod-group dd{margin:0;font-size:13px;font-weight:700;text-align:right;min-width:0;overflow-wrap:anywhere}
.cod-note{margin-top:12px;padding:11px 14px;background:#fff;border:1px solid var(--line);border-left:3px solid var(--red);border-radius:8px;line-height:1.5;overflow-wrap:anywhere}
.cod-note b{display:block;color:var(--dark);font-size:12px}
.cod-review{margin-top:14px}
.cod-review textarea{width:100%;min-height:72px;padding:11px;border:1px solid var(--line);border-radius:10px;font:inherit;resize:vertical;background:#fff}
.cod-field-error{margin:5px 0 0;color:#a71928;font-weight:700;font-size:13px}
.cod-footer{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-top:14px}
.cod-actions{display:flex;gap:9px;flex-wrap:wrap}
.cod-btn{border:1px solid transparent;border-radius:10px;padding:10px 16px;font:inherit;font-weight:800;cursor:pointer}
.cod-btn:disabled{opacity:.55;cursor:not-allowed}
.cod-verify{background:var(--red);color:#fff}
.cod-reject{background:#fff;color:var(--red);border-color:var(--red)}
.cod-link{color:var(--red);font-weight:800;text-decoration:none;margin-left:auto}
.cod-link:hover{text-decoration:underline}

.cod-alert,.cod-success{padding:12px 15px;border-radius:12px;margin:0 0 14px;border:1px solid var(--line);background:var(--soft);color:var(--dark)}
.cod-alert{border-color:var(--red)}
.cod-empty{margin:0;padding:48px 18px;text-align:center;color:var(--muted)}

@media(max-width:900px){
 .cod-stats{grid-template-columns:repeat(2,minmax(0,1fr))}
 .cod-row{grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) 160px 90px 16px;gap:10px}
 .cod-hide-md{display:none}
 .cod-groups{grid-template-columns:1fr}
}
@media(max-width:600px){
 .cod-wrap{padding:18px 12px 50px}
 .cod-controls,.cod-search,.cod-field,.cod-field input{width:100%}
 .cod-quick{margin-left:0}
 .cod-columns{display:none}
 .cod-tabs{width:100%;flex-wrap:nowrap;overflow-x:auto}
 .cod-tabs button{white-space:nowrap}
 .cod-row{grid-template-columns:minmax(0,1fr) auto auto 14px;gap:9px;padding:0 13px}
 .cod-hide-sm{display:none}
 .cod-details{padding:12px}
 .cod-actions,.cod-actions .cod-btn{width:100%}
}
`;function Vc({title:e,rows:t}){return(0,q.jsxs)(`div`,{className:`cod-group`,children:[(0,q.jsx)(`h3`,{children:e}),(0,q.jsx)(`dl`,{children:t.map(([e,t],n)=>(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`dt`,{children:e}),(0,q.jsx)(`dd`,{children:t||`—`})]},`${e}-${n}`))})]})}function Hc(){let[e,t]=(0,_.useState)([]),[n,r]=(0,_.useState)(`all`),[i,a]=(0,_.useState)(``),[o,s]=(0,_.useState)(``),[c,l]=(0,_.useState)(``),[u,d]=(0,_.useState)(null),[f,p]=(0,_.useState)(!0),[m,h]=(0,_.useState)(``),g=(0,_.useCallback)(async()=>{p(!0),h(``);try{let e=await K(`/orders/admin/returns`);t(e.returns||[])}catch(e){h(e.message||`Unable to load return requests`)}finally{p(!1)}},[]);(0,_.useEffect)(()=>{g()},[g]);let v=e.filter(e=>{if(!o&&!c)return!0;let t=Lc(e.requested_at);return t!==``&&(!o||t>=o)&&(!c||t<=c)}),y=e=>e===`all`?v:v.filter(t=>t.return_status===e),b=Lc(new Date),x=e=>Lc(new Date(Date.now()-e*24*60*60*1e3)),S=[[`All time`,``,``],[`Today`,b,b],[`Last 7 days`,x(6),b],[`Last 30 days`,x(29),b]],C=i.trim().toLowerCase(),w=y(n).filter(e=>[e.return_number,e.order_number,e.customer_name,e.customer_mobile,e.delivery_staff_name,e.replacement_tracking_number].some(e=>String(e||``).toLowerCase().includes(C)));return(0,q.jsxs)(`div`,{className:`cod`,children:[(0,q.jsx)(`style`,{children:Bc}),(0,q.jsx)(oo,{admin:!0}),(0,q.jsxs)(`main`,{className:`cod-wrap`,children:[(0,q.jsxs)(`header`,{className:`cod-head`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`span`,{className:`cod-eyebrow`,children:`REVERSE LOGISTICS`}),(0,q.jsx)(`h1`,{children:`Return Management`}),(0,q.jsx)(`p`,{children:`Review return requests, pickups, warehouse receipt, refunds and replacements.`})]}),(0,q.jsxs)(`div`,{className:`cod-actions`,children:[(0,q.jsx)(G,{className:`cod-refresh`,style:{textDecoration:`none`},to:`/admin/orders`,children:`Order Management`}),(0,q.jsx)(`button`,{type:`button`,className:`cod-refresh`,onClick:g,disabled:f,children:f?`Refreshing…`:`↻ Refresh`})]})]}),(0,q.jsx)(`section`,{className:`cod-stats`,"aria-label":`Return summary`,children:[[`all`,`Total returns`],[`requested`,`New requests`],[`completed`,`Completed`],[`rejected`,`Rejected`]].map(([e,t])=>{let i=y(e);return(0,q.jsxs)(`button`,{type:`button`,className:`cod-stat ${n===e?`active`:``}`,"aria-pressed":n===e,onClick:()=>r(e),children:[(0,q.jsx)(`span`,{children:t}),(0,q.jsx)(`strong`,{children:i.length}),(0,q.jsx)(`small`,{children:Mc(i.reduce((e,t)=>e+Rc(t),0))})]},e)})}),m&&(0,q.jsx)(`p`,{className:`cod-alert`,role:`alert`,children:m}),(0,q.jsxs)(`section`,{className:`cod-panel`,children:[(0,q.jsxs)(`div`,{className:`cod-controls`,children:[(0,q.jsx)(`div`,{className:`cod-tabs`,role:`tablist`,"aria-label":`Return status`,children:Ac.map(e=>(0,q.jsxs)(`button`,{type:`button`,role:`tab`,"aria-selected":n===e,className:n===e?`active`:``,onClick:()=>r(e),children:[jc(e),` (`,y(e).length,`)`]},e))}),(0,q.jsx)(`input`,{type:`search`,className:`cod-search`,value:i,onChange:e=>a(e.target.value),placeholder:`Search return, order, customer or staff…`,"aria-label":`Search return requests`})]}),(0,q.jsxs)(`div`,{className:`cod-dates`,children:[(0,q.jsxs)(`label`,{className:`cod-field`,children:[`From date`,(0,q.jsx)(`input`,{type:`date`,value:o,max:c||void 0,onChange:e=>s(e.target.value)})]}),(0,q.jsxs)(`label`,{className:`cod-field`,children:[`To date`,(0,q.jsx)(`input`,{type:`date`,value:c,min:o||void 0,onChange:e=>l(e.target.value)})]}),(0,q.jsx)(`div`,{className:`cod-quick`,children:S.map(([e,t,n])=>(0,q.jsx)(`button`,{type:`button`,className:o===t&&c===n?`active`:``,"aria-pressed":o===t&&c===n,onClick:()=>{s(t),l(n)},children:e},e))})]}),f&&!e.length?(0,q.jsx)(`p`,{className:`cod-empty`,children:`Loading return requests…`}):w.length?(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(`div`,{className:`cod-row cod-columns`,"aria-hidden":`true`,children:[(0,q.jsx)(`span`,{children:`Return`}),(0,q.jsx)(`span`,{className:`cod-hide-sm`,children:`Customer`}),(0,q.jsx)(`span`,{className:`cod-hide-md`,children:`Requested`}),(0,q.jsx)(`span`,{className:`cod-hide-md`,children:`Type`}),(0,q.jsx)(`span`,{children:`Status`}),(0,q.jsx)(`span`,{className:`cod-amount`,children:`Value`}),(0,q.jsx)(`span`,{})]}),w.map(e=>{let t=u===e.id,n=e.request_type===`replacement`;return(0,q.jsxs)(`article`,{className:`cod-item ${t?`open`:``}`,children:[(0,q.jsxs)(`button`,{type:`button`,className:`cod-row cod-summary`,"aria-expanded":t,onClick:()=>d(t?null:e.id),children:[(0,q.jsx)(`span`,{className:`cod-cell cod-order`,children:e.return_number}),(0,q.jsx)(`span`,{className:`cod-cell cod-hide-sm`,children:e.customer_name||`—`}),(0,q.jsx)(`span`,{className:`cod-cell cod-muted cod-hide-md`,children:Ic(e.requested_at)}),(0,q.jsx)(`span`,{className:`cod-cell cod-method cod-hide-md`,children:n?`Replacement`:`Refund`}),(0,q.jsx)(`span`,{children:(0,q.jsx)(`span`,{className:`cod-badge ${zc(e.return_status)}`,children:jc(e.return_status)})}),(0,q.jsx)(`span`,{className:`cod-amount`,children:Mc(Rc(e))}),(0,q.jsx)(`span`,{className:`cod-chevron`,"aria-hidden":`true`})]}),t&&(0,q.jsxs)(`div`,{className:`cod-details`,children:[(0,q.jsxs)(`div`,{className:`cod-groups`,children:[(0,q.jsx)(Vc,{title:`Customer`,rows:[[`Name`,e.customer_name],[`Mobile`,e.customer_mobile]]}),(0,q.jsx)(Vc,{title:`Return`,rows:[[`Order`,e.order_number],[`Type`,n?`Replacement`:`Refund`],[`Reason`,jc(e.reason)],[`Requested`,Ic(e.requested_at)],[`Pickup staff`,e.delivery_staff_name||`Not assigned`],...n&&e.replacement_tracking_number?[[`Courier`,e.replacement_courier||`Not specified`],[`Tracking`,e.replacement_tracking_number],[`Replacement status`,jc(e.replacement_status)]]:[]]}),!n&&(0,q.jsx)(Vc,{title:`Refund payment details`,rows:[[`Method`,jc(e.refund_payment_method)],[`UPI ID`,e.refund_destination?.upi_id],[`Account holder`,e.refund_destination?.account_holder],[`Bank`,e.refund_destination?.bank_name],[`Account number`,e.refund_destination?.account_number],[`IFSC`,e.refund_destination?.ifsc]]}),(0,q.jsx)(Vc,{title:`Items`,rows:[...(e.items||[]).map(e=>[e.product_name,`× ${e.quantity}`]),[`Return value`,Mc(Rc(e))]]})]}),e.customer_note&&(0,q.jsxs)(`div`,{className:`cod-note`,children:[(0,q.jsx)(`b`,{children:`Customer note`}),e.customer_note]}),!n&&(0,q.jsxs)(`div`,{className:`cod-note`,children:[(0,q.jsx)(`b`,{children:`Refund timeline`}),`3–4 business days after successful warehouse inspection and refund approval. Bank credit time may vary.`]}),(0,q.jsx)(`div`,{className:`cod-footer`,children:(0,q.jsx)(G,{className:`cod-link`,to:`/admin/orders/${e.order_id}`,children:`Open original order →`})})]})]},e.id)})]}):(0,q.jsx)(`p`,{className:`cod-empty`,children:i?`No returns match your search.`:`No return requests found for these filters.`})]})]})]})}function Uc(e){return String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}var Wc=e=>`₹${Number(e||0).toLocaleString(`en-IN`,{minimumFractionDigits:2,maximumFractionDigits:2})}`,Gc=`
@page{size:A4;margin:9mm}
*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:"Segoe UI",Arial,sans-serif;color:#1f2733;font-size:11px;line-height:1.45;margin:0;background:#fff}
.sheet{max-width:192mm;margin:auto;border:1.5px solid #273444;border-top:6px solid #a91527}

.top{display:flex;justify-content:space-between;align-items:stretch;border-bottom:1.5px solid #273444}
.top>div{padding:14px}
.top>div:first-child{flex:1}
.brand{font-size:22px;font-weight:800;color:#a91527;margin-bottom:4px;line-height:1.2}
.muted{color:#667085}
.doc{text-align:right;min-width:62mm;background:#fbf1f2;border-left:1px solid #c5ccd6}
.doc h1{font-size:21px;margin:0 0 6px;letter-spacing:2px;color:#a91527}
.doc b{display:block;font-size:13px}

.status{padding:7px 12px;border-bottom:1px solid #c5ccd6;background:#eef7f0;color:#17603a;font-weight:700;text-align:center;letter-spacing:.5px}
.status.draft{background:#fff7e8;color:#92400e;letter-spacing:0}

.grid{display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #c5ccd6}
.panel{padding:0 10px 10px;overflow-wrap:anywhere}
.panel+.panel{border-left:1px solid #c5ccd6}
.panel h3{margin:0 -10px 8px;padding:6px 10px;font-size:10px;letter-spacing:.8px;text-transform:uppercase;background:#eef1f5;border-bottom:1px solid #c5ccd6;color:#273444}
.panel strong{font-size:13px}

.meta{display:grid;grid-template-columns:repeat(3,1fr)}
.meta div{padding:8px 10px;overflow-wrap:anywhere}
.meta div+div{border-left:1px solid #c5ccd6}
.meta small{display:block;color:#667085;text-transform:uppercase;font-size:9px;font-weight:700;letter-spacing:.5px}
.meta b{display:block;margin-top:2px;font-size:11.5px}

table{width:100%;border-collapse:collapse}
thead{display:table-header-group}
tr{page-break-inside:avoid}
.items{font-size:10px}
.items th{background:#273444;color:#fff;padding:8px 4px;font-size:9px;text-transform:uppercase;text-align:center;vertical-align:middle;border:1px solid #4a5868}
.items td{padding:7px 4px;border:1px solid #c5ccd6;vertical-align:top}
.items th:first-child,.items td:first-child{border-left:0}
.items th:last-child,.items td:last-child{border-right:0}
.items tbody tr:nth-child(even){background:#f7f8fa}
.items small{color:#667085}
.num{text-align:right;white-space:nowrap}
.center{text-align:center}

.summary{display:flex;align-items:stretch;border-top:1px solid #c5ccd6;border-bottom:1.5px solid #273444;page-break-inside:avoid}
.notes{flex:1;min-width:0}
.note{padding:10px 12px}
.note+.note{border-top:1px solid #c5ccd6}
.note ul{margin:5px 0 0;padding-left:16px}
.totals{width:44%;align-self:flex-start;border-left:1px solid #c5ccd6}
.totals td{padding:6px 10px;border-bottom:1px solid #c5ccd6}
.totals td:first-child{background:#f4f6f8;font-weight:600}
.totals .grand td{background:#a91527;color:#fff;font-size:14px;font-weight:800;border-bottom-color:#a91527}
.totals tr:last-child td{font-weight:800;font-size:12px}

.sign{display:flex;justify-content:flex-end;page-break-inside:avoid}
.sign div{width:44%;padding:48px 10px 10px;text-align:center;border-left:1px solid #c5ccd6;font-weight:600}
footer{padding:7px 10px;text-align:center;color:#667085;font-size:9px;border-top:1px solid #c5ccd6;background:#f4f6f8}
`;function Kc(e){let t=e.seller||{},n=e.buyer||{},r=(e.lines||[]).map((e,t)=>`
    <tr>
      <td class="center">${t+1}</td>
      <td><b>${Uc(e.description)}</b>${e.sku?`<br><small>SKU: ${Uc(e.sku)}</small>`:``}</td>
      <td>${Uc(e.hsn_code||`—`)}</td>
      <td class="center">${Number(e.quantity||0)}</td>
      <td class="num">${e.tax_pending?`Pending`:`${Number(e.gst_rate||0)}%`}</td>
      <td class="num">${e.tax_pending?`Pending`:Wc(e.taxable_value)}</td>
      <td class="num">${e.tax_pending?`—`:Wc(e.cgst_amount)}</td>
      <td class="num">${e.tax_pending?`—`:Wc(e.sgst_amount)}</td>
      <td class="num">${e.tax_pending?`—`:Wc(e.igst_amount)}</td>
      <td class="num"><b>${Wc(e.line_total)}</b></td>
    </tr>`).join(``),i=e.totals||{},a=[t.address_line1,t.address_line2,t.city,t.state,t.pincode,t.country].filter(Boolean).join(`, `);return`<!doctype html><html><head><meta charset="utf-8"><title>${Uc(e.invoice_number)}</title><style>${Gc}</style></head><body>
  <main class="sheet">
    <header class="top"><div><div class="brand">${Uc(t.legal_name||`Vibrant Infotech`)}</div>
      <div>${Uc(a)}</div><div>GSTIN: ${Uc(t.gstin||`NOT CONFIGURED`)}</div>
      <div>${Uc(t.phone||``)} ${Uc(t.email||``)}</div></div>
      <div class="doc"><h1>TAX INVOICE</h1><b>${Uc(e.invoice_number)}</b><div class="muted">Original for recipient</div></div></header>
    ${e.document_status===`draft`?`<div class="status draft">DRAFT — NOT A VALID TAX INVOICE. Complete the seller GSTIN/address and verified HSN/GST/SAC configuration before issuing. Lines marked Pending retain the order amount but have no assumed tax calculation.</div>`:`<div class="status">ISSUED TAX INVOICE</div>`}
    <section class="grid">
      <div class="panel"><h3>Bill To</h3><strong>${Uc(n.name||`Customer`)}</strong><div>${Uc(n.billing_address||`—`)}</div><div>Phone: ${Uc(n.phone||`—`)}</div><div>Email: ${Uc(n.email||`—`)}</div>${n.gstin?`<div>GSTIN: ${Uc(n.gstin)}</div>`:``}</div>
      <div class="panel"><h3>Ship To</h3><strong>${Uc(n.name||`Customer`)}</strong><div>${Uc(n.shipping_address||`—`)}</div><div>Place of Supply: ${Uc(e.place_of_supply||`—`)}</div><div>Reverse Charge: ${Uc(e.reverse_charge||`No`)}</div></div>
    </section>
    <section class="meta">
      <div><small>Invoice Date</small><b>${Uc(e.invoice_date)}</b></div>
      <div><small>Order Reference</small><b>${Uc(e.order_number)}</b></div>
      <div><small>Payment</small><b>${Uc(e.payment_method)} · ${Uc(e.payment_status)}</b></div>
    </section>
    <table class="items"><thead><tr><th>#</th><th>Product / Service</th><th>HSN/SAC</th><th>Qty</th><th>GST</th><th>Taxable Value</th><th>CGST</th><th>SGST</th><th>IGST</th><th>Total</th></tr></thead><tbody>${r||`<tr><td colspan="10">No products were found for this order. Check the order_items records.</td></tr>`}</tbody></table>
    <section class="summary">
      <div class="notes">
        <div class="note"><b>Amount in words:</b> ${Uc(e.amount_in_words||`—`)}<br><b>Declaration:</b> ${Uc(e.declaration||``)}</div>
        ${e.draft_reasons?.length?`<div class="note"><b>Pending accounting setup:</b><ul>${e.draft_reasons.map(e=>`<li>${Uc(e)}</li>`).join(``)}</ul></div>`:``}
      </div>
      <table class="totals">
        <tr><td>Taxable Value</td><td class="num">${Wc(i.taxable_value)}</td></tr>
        <tr><td>CGST</td><td class="num">${Wc(i.cgst)}</td></tr>
        <tr><td>SGST</td><td class="num">${Wc(i.sgst)}</td></tr>
        <tr><td>IGST</td><td class="num">${Wc(i.igst)}</td></tr>
        <tr><td>Total Tax</td><td class="num">${Wc(i.tax_total)}</td></tr>
        <tr class="grand"><td>Invoice Total</td><td class="num">${Wc(i.grand_total)}</td></tr>
        <tr><td>Amount Due</td><td class="num">${Wc(i.amount_due)}</td></tr>
      </table>
    </section>
    <div class="sign"><div>For ${Uc(t.legal_name||`Vibrant Infotech`)}<br>Authorised Signatory</div></div>
    <footer>This document is generated from the order record. Preserve this invoice number and snapshot for accounting records.</footer>
  </main><script>window.onload=()=>{window.focus();window.print();};<\/script></body></html>`}function qc(e,t=null){let n=t||window.open(``,`_blank`);if(!n)throw Error(`Allow pop-ups to print or save the invoice.`);n.document.open(),n.document.write(Kc(e)),n.document.close()}var Jc=`
.adm {
  --a1: #e11d2e;
  --a2: #b3121f;
  --a3: #7a0b14;
  --soft: #ffffff;
  --line: #f3d3d6;
  --ink: #3b1f23;
  --muted: #7c5b5f;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  min-height: 100vh;
  background: radial-gradient(900px 420px at 100% -80px, rgba(225, 29, 46, 0.07), transparent 70%), #fffafa;
  color: var(--ink);
  font-family: "DM Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
  font-size: 15px;
}
.adm *, .adm *::before, .adm *::after { box-sizing: border-box; }
.adm-wrap { max-width: 1280px; margin: 0 auto; padding: 30px 24px 80px; }

/* Banner */
.adm-banner {
  position: relative;
  overflow: hidden;
  margin-bottom: 24px;
  padding: 32px 36px;
  border-radius: 26px;
  color: #fff;
  background: linear-gradient(135deg, var(--a1) 0%, var(--a2) 55%, var(--a3) 100%);
  box-shadow: 0 34px 60px -38px rgba(122, 11, 20, 0.85);
  animation: adm-in .7s var(--ease) both;
}
.adm-banner::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px);
  background-size: 46px 46px;
  mask-image: radial-gradient(ellipse at 90% 50%, #000 0%, transparent 70%);
  -webkit-mask-image: radial-gradient(ellipse at 90% 50%, #000 0%, transparent 70%);
  pointer-events: none;
}
.adm-banner > * { position: relative; }
.adm-eyebrow { display: inline-block; padding: 6px 14px; border-radius: 999px; background: rgba(255,255,255,0.16); border: 1px solid rgba(255,255,255,0.42); font-size: 12px; font-weight: 800; letter-spacing: .16em; }
.adm-banner h1 { margin: 14px 0 8px; color: #fff; font-size: clamp(28px, 3.6vw, 42px); line-height: 1.08; letter-spacing: -.035em; }
.adm-banner p { margin: 0; color: rgba(255,255,255,0.88); font-size: 16px; line-height: 1.55; }

/* Buttons */
.adm-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 12px 20px; border-radius: 12px; border: 1.5px solid var(--line); background: #fff; color: var(--ink); font-family: inherit; font-size: 14.5px; font-weight: 700; cursor: pointer; transition: transform .3s var(--ease), box-shadow .3s ease, background .25s ease, color .25s ease, border-color .25s ease; }
.adm-btn:hover:not(:disabled) { transform: translateY(-2px); border-color: var(--a1); color: var(--a1); box-shadow: 0 12px 22px -14px rgba(179, 18, 31, 0.7); }
.adm-btn:active:not(:disabled) { transform: scale(.97); }
.adm-btn:disabled { opacity: .55; cursor: not-allowed; }
.adm-btn:focus-visible { outline: 2px solid var(--a1); outline-offset: 3px; }
.adm-btn-primary { border-color: transparent; background: linear-gradient(135deg, var(--a1), var(--a2)); color: #fff; box-shadow: 0 14px 24px -14px rgba(179, 18, 31, .9); }
.adm-btn-primary:hover:not(:disabled) { color: #fff; border-color: transparent; box-shadow: 0 18px 28px -14px rgba(179, 18, 31, 1); }
.adm-btn-danger { background: var(--soft); border-color: #f7c9ce; color: var(--a2); }
.adm-btn-danger:hover:not(:disabled) { background: var(--a1); border-color: var(--a1); color: #fff; }
.adm-btn-block { width: 100%; padding: 15px; font-size: 15.5px; }

/* Alerts */
.adm-alert { margin: 0 0 18px; padding: 14px 18px; border-radius: 14px; font-size: 15px; font-weight: 600; }
.adm-alert.error { background: #fff0f1; border: 1px solid #f7c9ce; color: var(--a2); }
.adm-alert.success { background: var(--soft); border: 1px solid var(--a1); color: var(--a3); }

/* Banner with action */
.adm-banner { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 20px; }
.adm-btn-light { border-color: transparent; color: var(--a2); box-shadow: 0 16px 28px -16px rgba(0,0,0,.55); }
.adm-btn-light:hover:not(:disabled) { border-color: transparent; color: var(--a2); }

.adm-empty { padding: 56px 20px; text-align: center; background: #fff; border: 1.5px dashed var(--line); border-radius: 20px; color: var(--muted); font-size: 16px; }
.adm-muted { color: var(--muted); font-size: 13.5px; line-height: 1.55; overflow-wrap: anywhere; }
.adm-pills { display: flex; flex-wrap: wrap; gap: 8px; }
.adm-pill { padding: 6px 12px; border-radius: 999px; background: var(--soft); border: 1px solid #f7c9ce; color: var(--a2); font-size: 12.5px; font-weight: 800; text-transform: capitalize; }
.adm-pill.done { background: var(--a1); border-color: var(--a1); color: #fff; }
.adm-pill.wait { background: #fff; border-color: var(--a1); color: var(--a1); }
.adm-label { display: block; margin-bottom: 6px; color: var(--muted); font-size: 12px; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; }
.adm-value { display: block; font-size: 16px; font-weight: 800; overflow-wrap: anywhere; }
.adm-value.total { color: var(--a1); font-size: 23px; letter-spacing: -.03em; }
.adm-cap { text-transform: capitalize; }
.adm a.adm-btn { text-decoration: none; }
.adm a.adm-btn-primary, .adm a.adm-btn-primary:hover { color: #fff; }
@keyframes adm-in { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
.adm-banner h1 { overflow-wrap: anywhere; }

/* Layout and cards */
.adm-card { background: #fff; border: 1px solid var(--line); border-radius: 24px; padding: 26px; box-shadow: 0 26px 44px -36px rgba(122, 11, 20, .55); animation: adm-in .6s var(--ease) both; }
.adm-card-title { display: flex; align-items: center; gap: 12px; margin: 0 0 20px; color: var(--a3); font-size: 20px; letter-spacing: -.02em; }
.adm-card-title svg { flex-shrink: 0; padding: 9px; width: 40px; height: 40px; border-radius: 13px; background: var(--soft); color: var(--a1); }
.adm-text { margin: 4px 0 0; line-height: 1.6; white-space: pre-line; overflow-wrap: anywhere; }

/* Items and totals */
.adm-item { display: flex; justify-content: space-between; align-items: flex-start; gap: 14px; padding: 16px; margin-bottom: 10px; border: 1px solid var(--line); border-radius: 16px; background: #fffafa; }
.adm-item > div { min-width: 0; }
.adm-item strong { white-space: nowrap; font-size: 17px; color: var(--a3); }
.adm-row { display: flex; justify-content: space-between; gap: 12px; padding: 12px 4px; border-bottom: 1px dashed var(--line); color: var(--muted); font-weight: 600; }
.adm-row b { color: var(--ink); text-align: right; overflow-wrap: anywhere; }
.adm-total { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 8px; padding: 16px 4px 0; font-size: 17px; font-weight: 800; }
.adm-total strong { color: var(--a1); font-size: 30px; letter-spacing: -.03em; }

/* Assignment */
.adm-assign { display: grid; gap: 12px; }
.adm-assign label { font-size: 14px; font-weight: 700; }
.adm-assign select, .adm-assign input, .adm-assign textarea { width: 100%; min-width: 0; padding: 13px 15px; border: 1.5px solid var(--line); border-radius: 13px; background: #fffafa; color: var(--ink); font-family: inherit; font-size: 15px; outline: 0; }
.adm-assign select:focus, .adm-assign input:focus, .adm-assign textarea:focus { border-color: var(--a1); box-shadow: 0 0 0 4px rgba(225, 29, 46, .12); }
.adm-warn { margin: 0; padding: 12px 15px; border-radius: 13px; background: var(--soft); border: 1px solid #f7c9ce; color: var(--a3); font-size: 14px; font-weight: 600; }

/* Activity timeline: same connected history treatment as order progress. */
.adm-timeline { display: grid; gap: 0; margin-top: 14px; }
.adm-timeline-item {
  position: relative;
  display: grid;
  grid-template-columns: 16px minmax(0, 1fr);
  gap: 13px;
  padding-bottom: 20px;
}
.adm-timeline-item:last-child { padding-bottom: 0; }
.adm-timeline-item::before {
  content: "";
  position: absolute;
  top: 17px;
  bottom: 0;
  left: 6px;
  width: 2px;
  background: var(--line);
}
.adm-timeline-item:last-child::before { display: none; }
.adm-timeline-dot {
  width: 14px;
  height: 14px;
  margin-top: 3px;
  border-radius: 50%;
  background: var(--a1);
  box-shadow: 0 0 0 4px var(--soft);
}
.adm-timeline-item:not(:first-child) .adm-timeline-dot { background: #e6a2a9; }
.adm-timeline-content { min-width: 0; padding: 0 0 2px; }
.adm-timeline-title { display: block; color: var(--a3); font-size: 15px; font-weight: 800; text-transform: capitalize; }
.adm-timeline-note { margin: 5px 0; color: var(--muted); font-size: 13.5px; line-height: 1.55; overflow-wrap: anywhere; white-space: pre-line; }
.adm-timeline-meta { color: var(--muted); font-size: 12px; }

.adm-status { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); margin-bottom: 24px; background: #fff; border: 1px solid var(--line); border-radius: 18px; overflow: hidden; }
.adm-status > div { padding: 15px 18px; border-left: 1px solid var(--line); min-width: 0; }
.adm-status > div:first-child { border-left: 0; }
.adm-heading { margin: 0 0 12px; color: var(--a3); font-size: 17px; }
.adm-actions { columns: 2 420px; column-gap: 20px; margin-bottom: 8px; }
.adm-actions > .adm-card { break-inside: avoid; margin: 0 0 20px; }
.adm-folds { display: grid; gap: 10px; }
.adm-fold { background: #fff; border: 1px solid var(--line); border-radius: 16px; overflow: hidden; }
.adm-fold summary { display: flex; align-items: center; gap: 12px; padding: 15px 20px; cursor: pointer; list-style: none; }
.adm-fold summary::-webkit-details-marker { display: none; }
.adm-fold summary:hover, .adm-fold[open] summary { background: var(--soft); }
.adm-fold summary:focus-visible { outline: 2px solid var(--a1); outline-offset: -2px; }
.adm-fold summary > svg { flex-shrink: 0; color: var(--a1); }
.adm-fold-title { font-weight: 800; color: var(--a3); white-space: nowrap; }
.adm-fold-sum { margin-left: auto; min-width: 0; color: var(--muted); font-size: 13.5px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; text-transform: capitalize; }
.adm-fold summary i { flex-shrink: 0; width: 8px; height: 8px; border-right: 2px solid var(--a1); border-bottom: 2px solid var(--a1); transform: rotate(45deg); }
.adm-fold[open] summary i { transform: rotate(225deg); }
.adm-fold-body { padding: 18px 20px; border-top: 1px solid var(--line); }

/* compact sizing */
.adm-banner { padding: 22px 28px; border-radius: 20px; margin-bottom: 18px; }
.adm-banner h1 { margin: 10px 0 4px; font-size: clamp(24px, 3vw, 32px); }
.adm-banner p { font-size: 14.5px; }
.adm-status { margin-bottom: 22px; }
.adm-status .adm-pill { display: inline-block; }
.adm-card { padding: 20px 22px; border-radius: 18px; box-shadow: 0 18px 34px -32px rgba(122, 11, 20, .55); }
.adm-card-title { margin-bottom: 14px; font-size: 18px; }
.adm-card-title svg { width: 36px; height: 36px; border-radius: 11px; padding: 8px; }
.adm-row { padding: 10px 2px; }
.adm-assign { gap: 10px; }
.adm-assign select, .adm-assign input, .adm-assign textarea { padding: 11px 13px; background: #fff; }

@media (max-width: 860px) {
  .adm-status { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .adm-status > div { border-top: 1px solid var(--line); margin: -1px 0 0 -1px; border-left: 1px solid var(--line); }
  .adm-status > div:last-child { grid-column: 1 / -1; }
}
@media (max-width: 720px) {
  .adm-wrap { padding: 18px 14px 64px; }
  .adm-banner { padding: 24px 20px; border-radius: 20px; }
  .adm-banner h1 { overflow-wrap: anywhere; }
  .adm-banner .adm-btn { width: 100%; }
  .adm-card { padding: 20px 16px; border-radius: 18px; }
}
@media (max-width: 480px) {
  .adm-item { flex-direction: column; }
}
@media (prefers-reduced-motion: reduce) {
  .adm *, .adm *::before, .adm *::after { transition: none !important; animation: none !important; }
}
`,Yc=`Asia/Kolkata`;function Xc(e){if(e==null||e===``)return null;if(e instanceof Date)return Number.isNaN(e.getTime())?null:e;let t=String(e).trim();if(!t)return null;let n=/^\d{4}-\d{2}-\d{2}$/.test(t),r=/[T ]\d{2}:\d{2}.*(?:Z|[+-]\d{2}:?\d{2})$/i.test(t),i=n?`${t}T00:00:00`:t.includes(`T`)?t:t.replace(` `,`T`),a=new Date(r?i:`${i}+05:30`);return Number.isNaN(a.getTime())?null:a}function Zc(e){let t=Xc(e);return t?new Intl.DateTimeFormat(`en-IN`,{timeZone:Yc,dateStyle:`medium`,timeStyle:`short`}).format(t):`—`}var Qc=e=>e==null?`—`:`₹${Number(e).toLocaleString(`en-IN`,{maximumFractionDigits:2})}`,$c=e=>String(e||`—`).replaceAll(`_`,` `),el=e=>{let t=String(e||``).toLowerCase(),n={replacement_packed:`Replacement Packed`,replacement_shipped:`Replacement Shipped`,replacement_out_for_delivery:`Replacement Out for Delivery`,replacement_delivered:`Replacement Delivered`};return n[t]?n[t]:$c(t).replace(/\b\w/g,e=>e.toUpperCase())},tl=e=>e===`delivered`?`done`:String(e||``).startsWith(`pending`)?`wait`:``;function nl({icon:e,title:t,summary:n,children:r}){return(0,q.jsxs)(`details`,{className:`adm-fold`,children:[(0,q.jsxs)(`summary`,{children:[e,(0,q.jsx)(`span`,{className:`adm-fold-title`,children:t}),(0,q.jsx)(`span`,{className:`adm-fold-sum`,children:n}),(0,q.jsx)(`i`,{"aria-hidden":`true`})]}),(0,q.jsx)(`div`,{className:`adm-fold-body`,children:r})]})}function rl(e){return String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e])}var il=`
  @page { size: A4; margin: 9mm; }
  * { box-sizing: border-box; margin: 0; padding: 0;
      -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  body { font-family: "Segoe UI", Arial, sans-serif; color: #1f2733; font-size: 12px; line-height: 1.5; }
  .sheet { max-width: 192mm; margin: 0 auto; border: 1.5px solid #273444; border-top: 6px solid #a91527; }

  .head { display: flex; justify-content: space-between; align-items: stretch; border-bottom: 1.5px solid #273444; }
  .head > div { padding: 14px; }
  .head > div:first-child { flex: 1; }
  .brand { font-size: 22px; font-weight: 800; color: #a91527; line-height: 1.2; margin-bottom: 4px; }
  .tagline { font-size: 11px; color: #4b5565; }
  .doc { min-width: 64mm; text-align: right; background: #fbf1f2; border-left: 1px solid #c5ccd6; }
  .doc h1 { font-size: 18px; letter-spacing: 2px; color: #a91527; }
  .doc span { display: inline-block; margin-top: 6px; font-size: 13px; font-weight: 800; }

  .meta { display: grid; grid-template-columns: 1.4fr 1.3fr .8fr .7fr; border-bottom: 1px solid #c5ccd6; }
  .meta div { padding: 8px 10px; overflow-wrap: anywhere; }
  .meta div + div { border-left: 1px solid #c5ccd6; }
  .label { display: block; font-size: 9px; font-weight: 800; letter-spacing: .8px;
           text-transform: uppercase; color: #667085; }
  .meta b { font-size: 12px; }

  .transport { padding: 8px 10px; border-bottom: 1px solid #c5ccd6; background: #f4f6f8; overflow-wrap: anywhere; }

  .customer { padding: 0 10px 10px; overflow-wrap: anywhere; }
  .customer > .label { margin: 0 -10px 8px; padding: 6px 10px; background: #eef1f5;
                       border-bottom: 1px solid #c5ccd6; color: #273444; font-size: 10px; }
  .customer .name { font-size: 15px; font-weight: 800; margin-bottom: 2px; }
  .address { margin-top: 6px; padding-top: 6px; border-top: 1px dashed #c5ccd6; white-space: pre-line; }

  table { width: 100%; border-collapse: collapse; }
  th { padding: 8px 10px; background: #273444; color: #fff; text-align: left; border: 1px solid #4a5868;
       font-size: 9.5px; letter-spacing: .8px; text-transform: uppercase; }
  td { padding: 8px 10px; border: 1px solid #c5ccd6; vertical-align: top; overflow-wrap: anywhere; }
  th:first-child, td:first-child { border-left: 0; }
  th:last-child, td:last-child { border-right: 0; }
  tbody tr:nth-child(even) { background: #f7f8fa; }
  tr { break-inside: avoid; }
  .center { text-align: center; }

  .total { display: flex; justify-content: flex-end; border-bottom: 1.5px solid #273444; break-inside: avoid; }
  .total div { display: flex; justify-content: space-between; align-items: center; gap: 28px;
               min-width: 64mm; padding: 8px 12px; background: #a91527; color: #fff; font-weight: 700; }
  .total strong { font-size: 18px; }

  .closing { break-inside: avoid; }
  .note { padding: 9px 12px; border-bottom: 1px solid #c5ccd6; text-align: center; color: #4b5565; }
  .signs { display: grid; grid-template-columns: repeat(3, 1fr); }
  .sign { min-height: 105px; padding: 8px 10px; display: flex; flex-direction: column; justify-content: space-between; }
  .sign + .sign { border-left: 1px solid #c5ccd6; }
  .sign small { border-top: 1px solid #667085; padding-top: 5px; text-align: center; color: #4b5565; }
  footer { padding: 7px 10px; text-align: center; font-size: 9.5px; color: #667085;
           border-top: 1px solid #c5ccd6; background: #f4f6f8; }
`;function al(e,t){let n=(e.items||[]).map((e,t)=>`
    <tr>
      <td class="center">${t+1}</td>
      <td><b>${rl(e.product_name)}</b></td>
      <td>${rl(e.sku||`—`)}</td>
      <td>${rl(e.hsn_code||`—`)}</td>
      <td class="center"><b>${Number(e.quantity||0)}</b></td>
    </tr>`).join(``);return`<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <title>${rl(e.challan_number)}</title>
  <style>${il}</style>
</head>
<body>
  <div class="sheet">
    <header class="head">
      <div>
        <div class="brand">${rl(e.seller?.legal_name||`Vibrant Infotech`)}</div>
        <div class="tagline">${rl([e.seller?.address_line1,e.seller?.address_line2,e.seller?.city,e.seller?.state,e.seller?.pincode].filter(Boolean).join(`, `))}</div>
        <div class="tagline">GSTIN: ${rl(e.seller?.gstin||`Not configured`)} · Goods dispatch document · No prices shown</div>
      </div>
      <div class="doc">
        <h1>DELIVERY CHALLAN</h1>
        <span>${rl(e.challan_number)}</span>
      </div>
    </header>

    <section class="meta">
      <div><span class="label">Order No</span><b>${rl(e.order_number)}</b></div>
      <div><span class="label">Challan Date</span><b>${rl(t)}</b></div>
      <div><span class="label">Payment</span><b>${rl(String(e.payment_method||`—`).toUpperCase())}</b></div>
      <div><span class="label">Total Qty</span><b>${Number(e.total_quantity||0)}</b></div>
    </section>
    <section class="transport">
      <b>Dispatch purpose:</b> ${rl(e.dispatch_reason||`Supply of goods`)}
      &nbsp; <b>Transport mode:</b> ${rl(e.transport_mode||`—`)}
      &nbsp; <b>Vehicle / Tracking:</b> ${rl(e.vehicle_number||`To be recorded`)}
    </section>

    <section class="customer">
      <span class="label">Deliver To</span>
      <div class="name">${rl(e.customer_name||`—`)}</div>
      <div>Place of Supply: ${rl(e.place_of_supply||`—`)}</div>
      <div>${[e.customer_mobile,e.customer_email].filter(Boolean).map(rl).join(` &nbsp;•&nbsp; `)}</div>
      <div class="address">${rl(e.shipping_address||`—`)}</div>
    </section>

    <table>
      <thead>
        <tr>
          <th class="center" style="width:48px">#</th>
          <th>Product</th>
          <th style="width:20%">SKU</th>
          <th style="width:18%">HSN</th>
          <th class="center" style="width:64px">Qty</th>
        </tr>
      </thead>
      <tbody>${n}</tbody>
    </table>

    <div class="total">
      <div>Total quantity <strong>${Number(e.total_quantity||0)}</strong></div>
    </div>

    <div class="closing">
      <p class="note">Received the above goods in good condition.</p>
      <div class="signs">
        <div class="sign"><span class="label">Delivery Staff</span><small>Name &amp; Signature</small></div>
        <div class="sign"><span class="label">Customer</span><small>Signature &amp; Date</small></div>
        <div class="sign"><span class="label">For ${rl(e.seller?.legal_name||`Vibrant Infotech`)}</span><small>Authorized Signature</small></div>
      </div>
      <footer>This is a computer-generated delivery challan.</footer>
    </div>
  </div>
  <script>window.onload = () => { window.focus(); window.print(); };<\/script>
</body>
</html>`}function ol(){let{can:e}=Xs(),t=e(`orders`,`view`),n=e(`orders`,`edit`),r=e(`returns_replacements`,`edit`),i=e(`refunds`,`edit`),a=e(`refunds`,`create`),o=e(`refunds`,`view`)||i||a,s=e(`delivery_staff`,`view`)||n||r,{id:c}=ot(),[l,u]=(0,_.useState)(null),[d,f]=(0,_.useState)([]),[p,m]=(0,_.useState)(``),[h,g]=(0,_.useState)(``),[v,y]=(0,_.useState)(``),[b,x]=(0,_.useState)(!1),[S,C]=(0,_.useState)(!1),[w,T]=(0,_.useState)(null),[E,D]=(0,_.useState)(`upi`),[O,k]=(0,_.useState)(``),[A,j]=(0,_.useState)(``),[M,N]=(0,_.useState)(!1),[P,F]=(0,_.useState)(``),[ee,te]=(0,_.useState)(``),[I,ne]=(0,_.useState)(`passed`),[L,re]=(0,_.useState)(``),[R,z]=(0,_.useState)(!1),[ie,ae]=(0,_.useState)(`packed`),[oe,se]=(0,_.useState)(``),[ce,le]=(0,_.useState)(!1),[B,V]=(0,_.useState)(``),[H,ue]=(0,_.useState)(``),[de,fe]=(0,_.useState)(``),[pe,me]=(0,_.useState)(!1),U=(0,_.useCallback)(async()=>{try{let[e,t,n]=await Promise.all([K(`/orders/admin/${c}`),s?K(`/delivery/admin/staff`):Promise.resolve({staff:[]}),o?K(`/delivery/admin/orders/${c}/refund`):Promise.resolve({refund:null})]);u(e.order),f(t.staff||[]),T(n.refund||null),[`upi`,`bank_transfer`].includes(e.order.product_return?.refund_payment_method)&&D(e.order.product_return.refund_payment_method),m(e.order.delivery_staff_id?String(e.order.delivery_staff_id):``),F(e.order.product_return?.delivery_staff_id?String(e.order.product_return.delivery_staff_id):``),ae(e.order.product_return?.replacement_status||`packed`),se(e.order.product_return?.replacement_delivery_staff_id?String(e.order.product_return.replacement_delivery_staff_id):``),V(e.order.product_return?.replacement_courier||``),ue(e.order.product_return?.replacement_tracking_number||``),fe(e.order.product_return?.replacement_dispatch_note||``),g(``)}catch(e){g(e.message)}},[c,s,o]);(0,_.useEffect)(()=>{U()},[U]);let he=[`pending_confirmation`,`confirmed`,`processing`,`packing`,`ready_to_ship`,`shipped`,`delivered`,`cancelled`],ge=[`delivered`,`cancelled`];async function _e(e){if(l&&e!==l.order_status&&(!ge.includes(e)||window.confirm(`Mark order ${l.order_number} as ${$c(e)}? This action is final and cannot be changed from the admin screen.`))){C(!0),g(``),y(``);try{await K(`/orders/admin/${c}/status`,{method:`PATCH`,body:JSON.stringify({order_status:e})}),y(`Order ${l.order_number} updated to ${$c(e)}.`),await U()}catch(e){g(e.message||`Unable to update order status.`)}finally{C(!1)}}}async function ve(){x(!0),g(``),y(``);try{await K(`/delivery/admin/orders/${c}/assign`,{method:`PATCH`,body:JSON.stringify({delivery_staff_id:p||null})}),y(`Delivery assignment updated.`),await U()}catch(e){g(e.message)}finally{x(!1)}}async function ye(){let e=window.open(``,`_blank`);if(!e)g(`Allow pop-ups to print the delivery challan.`);else{e.document.write(`<p style='font-family:Arial;padding:24px'>Loading delivery challan…</p>`);try{let t=(await K(`/orders/admin/${c}/challan`)).challan,n=al(t,new Intl.DateTimeFormat(`en-IN`,{timeZone:Yc,dateStyle:`medium`}).format(Xc(t.generated_at)||new Date));e.document.open(),e.document.write(n),e.document.close()}catch(t){e.close(),g(t.message||`Unable to generate delivery challan.`)}}}async function be(){g(``),y(``);let e=window.open(``,`_blank`);if(!e)g(`Allow pop-ups to print the tax invoice.`);else{e.document.write(`<p style='font-family:Arial;padding:24px'>Preparing tax invoice…</p>`);try{let t=await K(`/orders/admin/${c}/invoice`,{method:`POST`});qc(t.invoice,e),t.invoice.document_status===`draft`?y(`Draft invoice ${t.invoice.invoice_number} created. It is NOT a valid tax invoice yet. Complete the accounting setup shown in the printed draft.`):y(`Tax invoice ${t.invoice.invoice_number} is ready.`)}catch(t){e.close(),g(t.message||`Unable to generate tax invoice.`)}}}async function xe(){let e=l?.product_return?`Record the refund for the returned products only? The refund will remain Processing until you confirm the money has been returned.`:`Record a full refund for this paid order? The refund will remain Processing until you confirm the money has been returned.`;if(window.confirm(e)){N(!0),g(``),y(``);try{await K(`/delivery/admin/orders/${c}/refund`,{method:`POST`,body:JSON.stringify({refund_method:E,transaction_reference:O,admin_note:A})}),y(`Refund recorded as processing.`),k(``),await U()}catch(e){g(e.message)}finally{N(!1)}}}async function Se(e){let t=e===`refunded`?`Confirm that the money has actually been returned to the customer?`:`Mark this refund attempt as failed? The order will remain paid.`;if(window.confirm(t)){N(!0),g(``),y(``);try{await K(`/delivery/admin/refunds/${w.id}/status`,{method:`PATCH`,body:JSON.stringify({refund_status:e,admin_note:A})}),y(e===`refunded`?`Refund completed.`:`Refund marked failed.`),await U()}catch(e){g(e.message)}finally{N(!1)}}}async function Ce(e){let t=ee.trim();if(e===`reject`&&!t){g(`Please enter a reason before rejecting this return.`);return}let n=l?.product_return?.request_type===`replacement`?`replacement`:`refund`,r=e===`approve`?`Approve this ${n} request? Pickup can be assigned after approval.`:`Reject this ${n} request?`;if(window.confirm(r)){z(!0),g(``),y(``);try{await K(`/orders/admin/returns/${l.product_return.id}/review`,{method:`PATCH`,body:JSON.stringify({decision:e,admin_note:t})}),y(e===`approve`?`${n.charAt(0).toUpperCase()+n.slice(1)} request approved. Assign delivery staff for pickup.`:`${n.charAt(0).toUpperCase()+n.slice(1)} request rejected.`),await U()}catch(e){g(e.message)}finally{z(!1)}}}async function we(){if(!P)g(`Select delivery staff for the return pickup.`);else{z(!0),g(``),y(``);try{await K(`/orders/admin/returns/${l.product_return.id}/assign`,{method:`PATCH`,body:JSON.stringify({delivery_staff_id:P})}),y(`Return pickup assigned to delivery staff.`),await U()}catch(e){g(e.message)}finally{z(!1)}}}async function Te(){let e=l?.product_return?.id;if(!e||!oe)g(`Select a delivery partner for the replacement.`);else{le(!0),g(``),y(``);try{let t=await K(`/orders/admin/returns/${e}/assign-replacement`,{method:`PATCH`,body:JSON.stringify({delivery_staff_id:oe})});y(t.message||`Replacement delivery assigned.`),await U()}catch(e){g(e.message||`Unable to assign replacement delivery.`)}finally{le(!1)}}}async function Ee(){let e=l?.product_return?.id;if(!e)g(`Replacement request not found for this order.`);else if(!B.trim()||!H.trim())g(`Enter both courier name and tracking number before saving.`);else{me(!0),g(``),y(``);try{let t=await K(`/orders/admin/returns/${e}/replacement-tracking`,{method:`PATCH`,body:JSON.stringify({replacement_status:ie,replacement_courier:B.trim(),replacement_tracking_number:H.trim(),replacement_dispatch_note:de.trim()})});y(t.message||`Replacement tracking saved.`),await U()}catch(e){g(e.message||`Unable to save replacement tracking.`)}finally{me(!1)}}}async function De(){if(!L.trim()){g(`Enter inspection notes before saving the result.`);return}let e=l?.product_return?.request_type===`replacement`?`replacement`:`refund`,t=I===`passed`?`Confirm that the returned product passed inspection? This will make it eligible for ${e}.`:`Confirm that the returned product failed inspection? ${e.charAt(0).toUpperCase()+e.slice(1)} will remain blocked.`;if(window.confirm(t)){z(!0),g(``),y(``);try{await K(`/orders/admin/returns/${l.product_return.id}/inspection`,{method:`PATCH`,body:JSON.stringify({result:I,inspection_note:L.trim()})}),y(I===`passed`?`Inspection passed. ${e.charAt(0).toUpperCase()+e.slice(1)} is now eligible.`:`Inspection failed. ${e.charAt(0).toUpperCase()+e.slice(1)} is blocked.`),await U()}catch(e){g(e.message)}finally{z(!1)}}}let Oe=l?.order_status===`delivered`||l?.order_status===`cancelled`,ke=(l?.product_return?.items||[]).reduce((e,t)=>e+Number(t.unit_price||0)*Number(t.quantity||0),0),Ae=l?.product_return?.request_type===`replacement`,je=Ae?`Replacement`:`Refund`;return(0,q.jsxs)(`div`,{className:`adm`,children:[(0,q.jsx)(`style`,{children:Jc}),(0,q.jsx)(oo,{admin:!0}),(0,q.jsxs)(`main`,{className:`adm-wrap`,children:[(0,q.jsxs)(`header`,{className:`adm-banner`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`span`,{className:`adm-eyebrow`,children:`ORDER DETAILS`}),(0,q.jsx)(`h1`,{children:l?l.order_number:`Order`}),(0,q.jsx)(`p`,{children:`Update status here. Open any section below for full details.`})]}),(0,q.jsxs)(`div`,{style:{display:`flex`,gap:10,flexWrap:`wrap`},children:[l&&[`confirmed`,`processing`,`packing`,`ready_to_ship`,`shipped`,`delivered`].includes(l.order_status)&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(`button`,{type:`button`,className:`adm-btn adm-btn-light`,hidden:!t,onClick:be,children:[(0,q.jsx)($i,{size:17}),` Tax invoice / Print`]}),(0,q.jsxs)(`button`,{type:`button`,className:`adm-btn adm-btn-light`,hidden:!t,onClick:ye,children:[(0,q.jsx)($i,{size:17}),` Delivery challan / Print`]})]}),(0,q.jsxs)(G,{to:`/admin/orders`,className:`adm-btn adm-btn-light`,children:[(0,q.jsx)(er,{size:17}),` Back to orders`]})]})]}),h&&(0,q.jsx)(`p`,{role:`alert`,className:`adm-alert error`,children:h}),v&&(0,q.jsx)(`p`,{role:`status`,className:`adm-alert success`,children:v}),!l&&!h&&(0,q.jsx)(`div`,{className:`adm-empty`,children:`Loading order…`}),l&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(`section`,{className:`adm-status`,"aria-label":`Order status`,children:[[[`Order`,l.order_status],[`Shipping`,l.shipping_status],[`Payment`,l.payment_status]].map(([e,t])=>(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`span`,{className:`adm-label`,children:e}),(0,q.jsx)(`span`,{className:`adm-pill ${tl(t)}`,children:$c(t)})]},e)),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`span`,{className:`adm-label`,children:`Method`}),(0,q.jsx)(`span`,{className:`adm-value`,children:String(l.payment_method||`—`).toUpperCase()})]}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`span`,{className:`adm-label`,children:`Total`}),(0,q.jsx)(`span`,{className:`adm-value total`,children:Qc(l.total_amount)})]})]}),(0,q.jsx)(`h2`,{className:`adm-heading`,children:`Update status`}),(0,q.jsxs)(`section`,{className:`adm-card`,style:{marginBottom:20},children:[(0,q.jsxs)(`h2`,{className:`adm-card-title`,children:[(0,q.jsx)(Hi,{size:22}),` Order fulfilment status`]}),(0,q.jsxs)(`div`,{className:`adm-assign`,children:[(0,q.jsx)(`label`,{htmlFor:`order-status`,children:`Order status`}),n?(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(`select`,{id:`order-status`,value:l.order_status||`pending_confirmation`,disabled:S||ge.includes(l.order_status),onChange:e=>_e(e.target.value),children:[...new Set([...he,l.order_status].filter(Boolean))].map(e=>(0,q.jsx)(`option`,{value:e,children:$c(e)},e))}),(0,q.jsx)(`p`,{className:`adm-muted`,children:`Update the order through confirmation, processing, packing, dispatch and delivery. Delivered and cancelled orders are final.`}),ge.includes(l.order_status)&&(0,q.jsxs)(`p`,{className:`adm-warn`,children:[`This order is `,$c(l.order_status).toLowerCase(),` and its status is locked.`]})]}):(0,q.jsx)(`span`,{className:`adm-value`,children:$c(l.order_status)}),S&&(0,q.jsx)(`p`,{className:`adm-muted`,children:`Saving order status…`})]})]}),(0,q.jsxs)(`div`,{className:`adm-actions`,children:[l.product_return&&(0,q.jsxs)(`section`,{className:`adm-card`,children:[(0,q.jsxs)(`h2`,{className:`adm-card-title`,children:[(0,q.jsx)(Hi,{size:22}),` `,je,` request`]}),(0,q.jsxs)(`div`,{className:`adm-row`,children:[(0,q.jsx)(`span`,{children:`Return status`}),(0,q.jsx)(`span`,{className:`adm-pill ${[`completed`,`refunded`].includes(l.product_return.return_status)?`done`:`wait`}`,children:$c(l.product_return.return_status)})]}),l.product_return.request_type===`refund`&&(0,q.jsxs)(`div`,{className:`adm-warn`,style:{marginTop:12},children:[(0,q.jsx)(`strong`,{children:`Customer refund destination`}),(0,q.jsxs)(`p`,{style:{margin:`7px 0 0`},children:[`Method: `,$c(l.product_return.refund_payment_method)]}),l.product_return.refund_destination?.upi_id&&(0,q.jsxs)(`p`,{style:{margin:`5px 0 0`},children:[`UPI ID: `,l.product_return.refund_destination.upi_id]}),l.product_return.refund_destination?.account_holder&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(`p`,{style:{margin:`5px 0 0`},children:[`Account holder: `,l.product_return.refund_destination.account_holder]}),(0,q.jsxs)(`p`,{style:{margin:`5px 0 0`},children:[`Bank: `,l.product_return.refund_destination.bank_name]}),(0,q.jsxs)(`p`,{style:{margin:`5px 0 0`},children:[`Account: `,l.product_return.refund_destination.account_number]}),(0,q.jsxs)(`p`,{style:{margin:`5px 0 0`},children:[`IFSC: `,l.product_return.refund_destination.ifsc]})]}),(0,q.jsx)(`p`,{style:{margin:`8px 0 0`},children:`Refund timeline: 3–4 business days after inspection and approval.`})]}),(0,q.jsxs)(`div`,{className:`adm-assign`,style:{marginTop:16},children:[(0,q.jsxs)(`div`,{className:`adm-row`,children:[(0,q.jsx)(`span`,{children:`Delivery staff`}),(0,q.jsx)(`b`,{children:l.product_return.delivery_staff_name||`Not assigned`})]}),[`requested`,`under_review`].includes(l.product_return.return_status)&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(`label`,{htmlFor:`return-admin-note`,children:[`Admin review note `,l.product_return.return_status===`requested`?`(required for rejection)`:``]}),(0,q.jsx)(`textarea`,{id:`return-admin-note`,rows:`3`,value:ee,onChange:e=>te(e.target.value),placeholder:`Add review notes or rejection reason`}),(0,q.jsxs)(`div`,{className:`adm-pills`,children:[(0,q.jsx)(`button`,{type:`button`,className:`adm-btn adm-btn-primary`,disabled:R,hidden:!r,onClick:()=>Ce(`approve`),children:R?`Saving…`:`Approve ${je.toLowerCase()}`}),(0,q.jsxs)(`button`,{type:`button`,className:`adm-btn adm-btn-danger`,disabled:R||!ee.trim(),hidden:!r,onClick:()=>Ce(`reject`),children:[`Reject `,je.toLowerCase()]})]})]}),[`pickup_pending`,`pickup_assigned`].includes(l.product_return.return_status)&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(`label`,{htmlFor:`return-delivery-staff`,children:`Assign return pickup to`}),(0,q.jsxs)(`select`,{id:`return-delivery-staff`,value:P,hidden:!r,onChange:e=>F(e.target.value),children:[(0,q.jsx)(`option`,{value:``,children:`Select delivery staff`}),d.filter(e=>e.is_active).map(e=>(0,q.jsxs)(`option`,{value:e.id,children:[e.full_name,` — `,e.mobile]},e.id))]}),(0,q.jsx)(`button`,{type:`button`,className:`adm-btn adm-btn-primary`,disabled:R||!P,hidden:!r,onClick:we,children:R?`Saving…`:l.product_return.return_status===`pickup_assigned`?`Reassign pickup`:`Assign pickup`})]}),[`received_at_warehouse`,`inspection_pending`].includes(l.product_return.return_status)&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(`label`,{htmlFor:`inspection-result`,children:`Product inspection result`}),(0,q.jsxs)(`select`,{id:`inspection-result`,value:I,hidden:!r,onChange:e=>ne(e.target.value),children:[(0,q.jsxs)(`option`,{value:`passed`,children:[`Passed – `,Ae?`eligible for replacement`:`eligible for refund`]}),(0,q.jsxs)(`option`,{value:`failed`,children:[`Failed – `,Ae?`block replacement`:`block refund`]})]}),(0,q.jsx)(`label`,{htmlFor:`inspection-note`,children:`Inspection notes (required)`}),(0,q.jsx)(`textarea`,{id:`inspection-note`,rows:`3`,value:L,hidden:!r,onChange:e=>re(e.target.value),placeholder:`Condition, serial number, accessories and test results`}),(0,q.jsx)(`button`,{type:`button`,className:`adm-btn adm-btn-primary`,disabled:R||!L.trim(),hidden:!r,onClick:De,children:R?`Saving…`:`Save inspection`})]}),l.product_return.return_status===`inspection_failed`&&(0,q.jsxs)(`p`,{className:`adm-warn`,children:[`Inspection failed. `,je,` is blocked until the request is resolved by an admin.`]}),l.product_return.return_status===`refund_pending`&&(0,q.jsx)(`p`,{className:`adm-warn`,children:`Inspection passed. You can now record the return refund in the Refund section.`}),Ae&&l.product_return.return_status!==`rejected`&&l.product_return.return_status!==`cancelled`&&(0,q.jsxs)(`div`,{className:`adm-assign`,style:{marginTop:22,paddingTop:20,borderTop:`1px solid var(--line)`},children:[(0,q.jsx)(`h3`,{style:{margin:`0 0 4px`,color:`var(--a3)`},children:`Replacement dispatch tracking`}),(0,q.jsx)(`p`,{className:`adm-muted`,children:`Tracking is attached to this original order. Saving will not create another order or payment.`}),l.product_return.return_status===`replacement_pending`&&l.product_return.replacement_status!==`delivered`&&(0,q.jsxs)(`div`,{style:{margin:`14px 0`,padding:14,border:`1px solid var(--line)`,borderRadius:12},children:[(0,q.jsx)(`label`,{htmlFor:`replacement-delivery-staff`,children:`Assign replacement delivery partner`}),(0,q.jsxs)(`select`,{id:`replacement-delivery-staff`,value:oe,hidden:!r,onChange:e=>se(e.target.value),children:[(0,q.jsx)(`option`,{value:``,children:`Select delivery partner`}),d.filter(e=>e.is_active).map(e=>(0,q.jsxs)(`option`,{value:e.id,children:[e.full_name,` — `,e.mobile]},e.id))]}),l.product_return.replacement_delivery_staff_name&&(0,q.jsxs)(`p`,{className:`adm-muted`,children:[`Currently assigned to: `,l.product_return.replacement_delivery_staff_name]}),(0,q.jsx)(`button`,{type:`button`,className:`adm-btn adm-btn-primary adm-btn-block`,style:{marginTop:12},disabled:ce||!oe,hidden:!r,onClick:Te,children:ce?`Assigning…`:l.product_return.replacement_delivery_staff_id?`Reassign delivery partner`:`Assign delivery partner`}),l.product_return.replacement_delivery_assigned_at&&(0,q.jsxs)(`p`,{className:`adm-muted`,children:[`Assigned: `,Zc(l.product_return.replacement_delivery_assigned_at)]})]}),l.product_return.replacement_status&&(0,q.jsxs)(`div`,{className:`adm-row`,children:[(0,q.jsx)(`span`,{children:`Current replacement status`}),(0,q.jsx)(`b`,{className:`adm-cap`,children:$c(l.product_return.replacement_status)})]}),l.product_return.replacement_status===`delivered`||l.product_return.return_status===`replacement_delivered`?(0,q.jsx)(`p`,{className:`adm-muted`,style:{marginTop:12,color:`var(--ok)`,fontWeight:700},children:`Replacement delivered. Tracking is read-only and can no longer be changed.`}):(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(`label`,{htmlFor:`replacement-status`,children:`Replacement status`}),(0,q.jsxs)(`select`,{id:`replacement-status`,value:ie,hidden:!r,onChange:e=>ae(e.target.value),children:[(0,q.jsx)(`option`,{value:`packed`,children:`Packed`}),(0,q.jsx)(`option`,{value:`shipped`,children:`Shipped`}),(0,q.jsx)(`option`,{value:`out_for_delivery`,children:`Out for delivery`}),(0,q.jsx)(`option`,{value:`delivered`,children:`Delivered`})]}),(0,q.jsx)(`label`,{htmlFor:`replacement-courier`,children:`Courier name`}),(0,q.jsx)(`input`,{id:`replacement-courier`,value:B,hidden:!r,onChange:e=>V(e.target.value),placeholder:`e.g. Delhivery, Blue Dart`}),(0,q.jsx)(`label`,{htmlFor:`replacement-tracking-number`,children:`Tracking / AWB number`}),(0,q.jsx)(`input`,{id:`replacement-tracking-number`,value:H,hidden:!r,onChange:e=>ue(e.target.value),placeholder:`Enter courier tracking number`}),(0,q.jsx)(`label`,{htmlFor:`replacement-dispatch-note`,children:`Dispatch note`}),(0,q.jsx)(`textarea`,{id:`replacement-dispatch-note`,rows:`3`,value:de,onChange:e=>fe(e.target.value),placeholder:`Optional dispatch or delivery note`}),(0,q.jsx)(`button`,{type:`button`,className:`adm-btn adm-btn-primary adm-btn-block`,disabled:pe||!B.trim()||!H.trim(),hidden:!r,onClick:Ee,children:pe?`Saving replacement tracking…`:`Save replacement tracking`})]}),l.product_return.replacement_shipped_at&&(0,q.jsxs)(`p`,{className:`adm-muted`,children:[`Shipped: `,Zc(l.product_return.replacement_shipped_at)]}),l.product_return.replacement_delivered_at&&(0,q.jsxs)(`p`,{className:`adm-muted`,children:[`Delivered: `,Zc(l.product_return.replacement_delivered_at)]})]})]})]}),(l.payment_method===`cod`||Number(l.is_replacement)===1)&&(0,q.jsxs)(`section`,{className:`adm-card`,children:[(0,q.jsxs)(`h2`,{className:`adm-card-title`,children:[(0,q.jsx)(ja,{size:22}),` `,Number(l.is_replacement)===1?`Replacement delivery assignment`:`Delivery assignment`]}),Number(l.is_replacement)===1&&(0,q.jsx)(`p`,{className:`adm-muted`,children:`This is a no-charge replacement order. Assign delivery staff to dispatch it to the customer.`}),(0,q.jsxs)(`div`,{className:`adm-assign`,children:[(0,q.jsx)(`label`,{htmlFor:`delivery-staff`,children:`Delivery staff`}),(0,q.jsxs)(`select`,{id:`delivery-staff`,value:p,hidden:!n,onChange:e=>m(e.target.value),children:[(0,q.jsx)(`option`,{value:``,children:`Unassigned`}),d.filter(e=>e.is_active).map(e=>(0,q.jsxs)(`option`,{value:e.id,children:[e.full_name,` — `,e.mobile]},e.id))]}),(0,q.jsx)(`button`,{type:`button`,className:`adm-btn adm-btn-primary`,disabled:b||Oe,hidden:!n,onClick:ve,children:b?`Saving…`:`Save assignment`}),Oe&&(0,q.jsx)(`p`,{className:`adm-warn`,children:`Assignment is locked for delivered or cancelled orders.`}),l.payment_method===`cod`&&l.cod_collection&&(0,q.jsxs)(`div`,{className:`adm-muted`,style:{marginTop:12},children:[(0,q.jsx)(`strong`,{children:`COD collection: `}),(0,q.jsx)(`span`,{style:{textTransform:`capitalize`},children:l.cod_collection.collection_status}),` · `,Qc(l.cod_collection.amount)]})]})]}),o&&(0,q.jsxs)(`section`,{className:`adm-card`,children:[(0,q.jsxs)(`h2`,{className:`adm-card-title`,children:[(0,q.jsx)($i,{size:22}),` Manual refund`]}),w?(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(`div`,{className:`adm-row`,children:[(0,q.jsx)(`span`,{children:`Refund amount`}),(0,q.jsx)(`b`,{children:Qc(w.refund_amount)})]}),(0,q.jsxs)(`div`,{className:`adm-row`,children:[(0,q.jsx)(`span`,{children:`Refund method`}),(0,q.jsx)(`b`,{className:`adm-cap`,children:$c(w.refund_method)})]}),(0,q.jsxs)(`div`,{className:`adm-row`,children:[(0,q.jsx)(`span`,{children:`Refund status`}),(0,q.jsx)(`span`,{className:`adm-pill ${w.refund_status===`refunded`?`done`:w.refund_status===`processing`?`wait`:``}`,children:$c(w.refund_status)})]}),(0,q.jsxs)(`div`,{className:`adm-row`,children:[(0,q.jsx)(`span`,{children:`Transaction reference`}),(0,q.jsx)(`b`,{children:w.transaction_reference||`—`})]}),(0,q.jsxs)(`div`,{className:`adm-row`,children:[(0,q.jsx)(`span`,{children:`Initiated`}),(0,q.jsx)(`b`,{children:w.initiated_at?Zc(w.initiated_at):`—`})]}),w.completed_at&&(0,q.jsxs)(`div`,{className:`adm-row`,children:[(0,q.jsx)(`span`,{children:`Reviewed`}),(0,q.jsx)(`b`,{children:Zc(w.completed_at)})]}),w.admin_note&&(0,q.jsxs)(`p`,{className:`adm-muted`,children:[`Note: `,w.admin_note]}),w.refund_status===`processing`&&(0,q.jsxs)(`div`,{className:`adm-assign`,children:[(0,q.jsx)(`label`,{htmlFor:`refund-note`,children:`Admin note (optional)`}),(0,q.jsx)(`textarea`,{id:`refund-note`,rows:`3`,value:A,hidden:!a&&!i,onChange:e=>j(e.target.value)}),(0,q.jsx)(`button`,{type:`button`,className:`adm-btn adm-btn-primary`,disabled:M,hidden:!i,onClick:()=>Se(`refunded`),children:M?`Saving…`:`Confirm money returned`}),(0,q.jsx)(`button`,{type:`button`,className:`adm-btn adm-btn-danger`,disabled:M,hidden:!i,onClick:()=>Se(`failed`),children:`Mark refund failed`})]})]}):l.payment_status===`paid`&&(!l.product_return||l.product_return.return_status===`refund_pending`&&l.product_return.inspection_result===`passed`)?(0,q.jsxs)(`div`,{className:`adm-assign`,children:[(0,q.jsx)(`p`,{className:`adm-muted`,children:l.product_return?`Record the refund for the returned products only. The backend calculates the return-item amount. The refund remains Processing until you confirm the money has been returned.`:`Record a full manual refund. The order will remain Paid until you confirm that the money has been returned.`}),(0,q.jsx)(`label`,{htmlFor:`refund-method`,children:`Refund method`}),(0,q.jsxs)(`select`,{id:`refund-method`,value:E,hidden:!a,onChange:e=>D(e.target.value),children:[(0,q.jsx)(`option`,{value:`upi`,children:`UPI`}),(0,q.jsx)(`option`,{value:`bank_transfer`,children:`Bank transfer`})]}),(0,q.jsxs)(`label`,{htmlFor:`refund-reference`,children:[`Transaction reference `,E===`upi`?`(required)`:`(optional)`]}),(0,q.jsx)(`input`,{id:`refund-reference`,value:O,hidden:!a,onChange:e=>k(e.target.value),maxLength:150}),(0,q.jsx)(`label`,{htmlFor:`refund-note-new`,children:`Admin note (optional)`}),(0,q.jsx)(`textarea`,{id:`refund-note-new`,rows:`3`,value:A,hidden:!a&&!i,onChange:e=>j(e.target.value)}),(0,q.jsxs)(`div`,{className:`adm-row`,children:[(0,q.jsx)(`span`,{children:l.product_return?`Return item refund amount`:`Full refund amount`}),(0,q.jsx)(`b`,{children:Qc(l.product_return?ke:l.total_amount)})]}),(0,q.jsx)(`button`,{type:`button`,className:`adm-btn adm-btn-primary`,disabled:M||E===`upi`&&!O.trim(),hidden:!a,onClick:xe,children:M?`Saving…`:`Record refund`})]}):(0,q.jsx)(`p`,{className:`adm-warn`,children:l.payment_status===`paid`?`Return refund is not available at this stage. Current return status: ${$c(l.product_return?.return_status)}. The return must be received at the warehouse and pass inspection first.`:`Refund is available only for orders with Paid payment status.`})]})]}),(0,q.jsx)(`h2`,{className:`adm-heading`,children:`Details`}),(0,q.jsxs)(`div`,{className:`adm-folds`,children:[(0,q.jsxs)(nl,{icon:(0,q.jsx)(Hi,{size:19}),title:`Products`,summary:`${l.items.length} ${l.items.length===1?`item`:`items`} · ${Qc(l.total_amount)}`,children:[l.items.map((e,t)=>(0,q.jsxs)(`div`,{className:`adm-item`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsxs)(`span`,{className:`adm-value`,children:[e.product_name,` × `,e.quantity]}),e.sku&&(0,q.jsxs)(`div`,{className:`adm-muted`,children:[`SKU: `,e.sku]}),(0,q.jsxs)(`div`,{className:`adm-muted`,children:[`Item: `,Qc(e.unit_price),` each · Delivery: `,Qc(e.delivery_charge_per_unit),` per unit × `,e.quantity,` = `,Qc(e.delivery_total)]})]}),(0,q.jsx)(`strong`,{children:Qc(e.line_total)})]},`${e.product_id}-${t}`)),(0,q.jsxs)(`div`,{className:`adm-row`,children:[(0,q.jsx)(`span`,{children:`Subtotal`}),(0,q.jsx)(`b`,{children:Qc(l.subtotal)})]}),(0,q.jsxs)(`div`,{className:`adm-row`,children:[(0,q.jsx)(`span`,{children:`Product delivery charges`}),(0,q.jsx)(`b`,{children:Qc(l.shipping_charge)})]}),(0,q.jsxs)(`div`,{className:`adm-total`,children:[(0,q.jsx)(`span`,{children:`Total`}),(0,q.jsx)(`strong`,{children:Qc(l.total_amount)})]})]}),(0,q.jsxs)(nl,{icon:(0,q.jsx)(Ua,{size:19}),title:`Customer`,summary:l.customer_name,children:[(0,q.jsx)(`span`,{className:`adm-value`,children:l.customer_name}),(0,q.jsx)(`div`,{className:`adm-muted`,children:l.customer_email}),(0,q.jsx)(`div`,{className:`adm-muted`,children:l.customer_mobile})]}),(0,q.jsx)(nl,{icon:(0,q.jsx)(Mi,{size:19}),title:`Delivery address`,summary:l.shipping_address,children:(0,q.jsx)(`p`,{className:`adm-text`,children:l.shipping_address})}),l.product_return&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(nl,{icon:(0,q.jsx)($i,{size:19}),title:`${je} details`,summary:l.product_return.return_number,children:[(0,q.jsxs)(`div`,{className:`adm-row`,children:[(0,q.jsx)(`span`,{children:`Return Number`}),(0,q.jsx)(`b`,{children:l.product_return.return_number||`—`})]}),(0,q.jsxs)(`div`,{className:`adm-row`,children:[(0,q.jsx)(`span`,{children:`Return Status`}),(0,q.jsx)(`span`,{className:`adm-pill ${[`completed`,`refunded`].includes(l.product_return.return_status)?`done`:`wait`}`,children:$c(l.product_return.return_status)})]}),(0,q.jsxs)(`div`,{className:`adm-row`,children:[(0,q.jsx)(`span`,{children:`Requested`}),(0,q.jsx)(`b`,{children:l.product_return.requested_at?Zc(l.product_return.requested_at):`—`})]}),(0,q.jsxs)(`div`,{className:`adm-row`,children:[(0,q.jsx)(`span`,{children:`Reason`}),(0,q.jsx)(`b`,{children:l.product_return.reason||`—`})]}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`span`,{className:`adm-label`,children:`Customer note`}),(0,q.jsx)(`p`,{className:`adm-text`,children:l.product_return.customer_note||`No additional note`})]}),(0,q.jsx)(`h3`,{children:Ae?`Products requested for replacement`:`Products requested for refund`}),(l.product_return.items||[]).length?l.product_return.items.map((e,t)=>(0,q.jsxs)(`div`,{className:`adm-item`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`span`,{className:`adm-value`,children:e.product_name||`Product`}),(0,q.jsxs)(`div`,{className:`adm-muted`,children:[`Quantity: `,e.quantity]}),(0,q.jsxs)(`div`,{className:`adm-muted`,children:[`Unit price: `,Qc(e.unit_price)]})]}),(0,q.jsx)(`strong`,{children:Qc(Number(e.unit_price||0)*Number(e.quantity||0))})]},`${e.order_item_id||e.product_id}-${t}`)):(0,q.jsx)(`p`,{className:`adm-muted`,children:`No returned product details were found.`}),l.product_return.approved_at&&(0,q.jsxs)(`div`,{className:`adm-row`,children:[(0,q.jsx)(`span`,{children:`Approved`}),(0,q.jsx)(`b`,{children:Zc(l.product_return.approved_at)})]}),l.product_return.pickup_assigned_at&&(0,q.jsxs)(`div`,{className:`adm-row`,children:[(0,q.jsx)(`span`,{children:`Pickup assigned`}),(0,q.jsx)(`b`,{children:Zc(l.product_return.pickup_assigned_at)})]}),l.product_return.picked_up_at&&(0,q.jsxs)(`div`,{className:`adm-row`,children:[(0,q.jsx)(`span`,{children:`Picked up`}),(0,q.jsx)(`b`,{children:Zc(l.product_return.picked_up_at)})]}),l.product_return.in_transit_at&&(0,q.jsxs)(`div`,{className:`adm-row`,children:[(0,q.jsx)(`span`,{children:`In transit`}),(0,q.jsx)(`b`,{children:Zc(l.product_return.in_transit_at)})]}),l.product_return.received_at&&(0,q.jsxs)(`div`,{className:`adm-row`,children:[(0,q.jsx)(`span`,{children:`Warehouse received`}),(0,q.jsx)(`b`,{children:Zc(l.product_return.received_at)})]}),l.product_return.inspection_result&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(`div`,{className:`adm-row`,children:[(0,q.jsx)(`span`,{children:`Inspection result`}),(0,q.jsx)(`b`,{className:`adm-cap`,children:l.product_return.inspection_result})]}),l.product_return.inspection_note&&(0,q.jsxs)(`p`,{className:`adm-muted`,children:[`Inspection note: `,l.product_return.inspection_note]})]}),l.product_return.pickup_note&&(0,q.jsxs)(`p`,{className:`adm-muted`,children:[`Pickup note: `,l.product_return.pickup_note]}),l.product_return.handover_note&&(0,q.jsxs)(`p`,{className:`adm-muted`,children:[`Warehouse handover: `,l.product_return.handover_note]}),l.product_return.admin_note&&(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`span`,{className:`adm-label`,children:`Admin note`}),(0,q.jsx)(`p`,{className:`adm-text`,children:l.product_return.admin_note})]})]}),(0,q.jsx)(nl,{icon:(0,q.jsx)(ja,{size:19}),title:Ae?`Replacement & return activity`:`Return activity`,summary:`${(l.product_return.history||[]).length} updates`,children:(l.product_return.history||[]).length>0?(0,q.jsx)(`div`,{className:`adm-timeline`,"aria-label":`Replacement and return history`,children:[...l.product_return.history||[]].map((e,t)=>({...e,_index:t})).sort((e,t)=>(Xc(e.created_at)?.getTime()||0)-(Xc(t.created_at)?.getTime()||0)).filter((e,t,n)=>{if(t===0)return!0;let r=n[t-1];return String(e.new_status||``)!==String(r.new_status||``)||String(e.note||``)!==String(r.note||``)}).map(e=>(0,q.jsxs)(`div`,{className:`adm-timeline-item`,children:[(0,q.jsx)(`span`,{className:`adm-timeline-dot`}),(0,q.jsxs)(`div`,{className:`adm-timeline-content`,children:[(0,q.jsx)(`strong`,{className:`adm-timeline-title`,children:el(e.new_status)}),e.note&&(0,q.jsx)(`p`,{className:`adm-timeline-note`,children:e.note}),(0,q.jsxs)(`span`,{className:`adm-timeline-meta`,children:[e.created_at?Zc(e.created_at):`—`,e.actor_type?` · ${$c(e.actor_type)}`:``]})]})]},`${e.created_at}-${e._index}`))}):(0,q.jsx)(`p`,{className:`adm-muted`,children:`Activity will appear here as the return and replacement progress is updated.`})})]})]})]})]})]})}var sl=e=>`₹${Number(e||0).toLocaleString(`en-IN`,{minimumFractionDigits:2,maximumFractionDigits:2})}`,cl=`Asia/Kolkata`;function ll(e){if(e==null||e===``)return null;if(e instanceof Date)return Number.isNaN(e.getTime())?null:e;let t=String(e).trim();if(!t)return null;let n=/^\d{4}-\d{2}-\d{2}$/.test(t),r=/[T ]\d{2}:\d{2}.*(?:Z|[+-]\d{2}:?\d{2})$/i.test(t),i=n?`${t}T00:00:00`:t.includes(`T`)?t:t.replace(` `,`T`),a=new Date(r?i:`${i}+05:30`);return Number.isNaN(a.getTime())?null:a}function ul(e){let t=ll(e);return t?new Intl.DateTimeFormat(`en-IN`,{timeZone:cl,dateStyle:`medium`,timeStyle:`short`}).format(t):`—`}function dl(e){let t=ll(e);if(!t)return``;let n=new Intl.DateTimeFormat(`en-CA`,{timeZone:cl,year:`numeric`,month:`2-digit`,day:`2-digit`}).formatToParts(t),r=e=>n.find(t=>t.type===e)?.value||``;return`${r(`year`)}-${r(`month`)}-${r(`day`)}`}var fl=ul,pl=e=>e===`submitted`?`Pending`:e||`—`,ml=`
.cod{--red:#d7192d;--dark:#8f1020;--line:#f3d3d7;--ink:#321418;--muted:#8a5f65;--soft:#fff5f6;min-height:100vh;background:#fff;color:var(--ink);font:14px "DM Sans",system-ui,sans-serif}
.cod *{box-sizing:border-box}
.cod-wrap{max-width:1200px;margin:auto;padding:28px 22px 70px}

.cod-head{display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:18px;padding:24px 26px;border-radius:18px;background:linear-gradient(130deg,#e11d2e,#8f1020);color:#fff}
.cod-eyebrow{font-size:11px;font-weight:800;letter-spacing:.14em}
.cod-head h1{font-size:clamp(23px,3vw,30px);letter-spacing:-.02em;margin:5px 0 4px}
.cod-head p{margin:0;color:#ffe8eb}
.cod-refresh{border:0;background:#fff;border-radius:10px;padding:10px 16px;font:inherit;font-weight:800;color:var(--red);cursor:pointer}
.cod-refresh:hover{background:var(--soft)}
.cod-refresh:disabled{opacity:.7;cursor:wait}

.cod-stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-bottom:18px}
.cod-stat{text-align:left;background:#fff;border:1px solid var(--line);border-radius:14px;padding:15px 17px;font:inherit;color:inherit;cursor:pointer}
.cod-stat:hover{border-color:var(--red)}
.cod-stat span{display:block;color:var(--muted);font-size:12px;font-weight:700}
.cod-stat strong{display:block;font-size:22px;margin:7px 0 2px;color:var(--red);overflow-wrap:anywhere}
.cod-stat small{color:var(--muted)}
.cod-stat.active{background:var(--red);border-color:var(--red)}
.cod-stat.active span,.cod-stat.active strong,.cod-stat.active small{color:#fff}

.cod-panel{background:#fff;border:1px solid var(--line);border-radius:16px;overflow:hidden}
.cod-controls{display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap;padding:12px;border-bottom:1px solid var(--line)}
.cod-tabs{display:flex;gap:3px;flex-wrap:wrap;background:var(--soft);padding:4px;border-radius:11px}
.cod-tabs button{border:0;background:transparent;border-radius:8px;padding:8px 13px;font:inherit;font-weight:700;color:var(--muted);cursor:pointer}
.cod-tabs button.active{background:var(--red);color:#fff}
.cod-search{width:320px;max-width:100%;padding:10px 13px;border:1px solid var(--line);border-radius:10px;font:inherit;background:#fff}
.cod-search:focus,.cod-review textarea:focus{outline:2px solid rgba(215,25,45,.25);border-color:var(--red)}

.cod-dates{display:flex;gap:12px;align-items:flex-end;flex-wrap:wrap;padding:12px;border-bottom:1px solid var(--line)}
.cod-field{display:flex;flex-direction:column;gap:5px;font-size:11px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;color:var(--muted)}
.cod-field input{height:40px;min-width:160px;padding:0 11px;border:1px solid var(--line);border-radius:10px;background:#fff;color:var(--ink);font:14px "DM Sans",system-ui,sans-serif}
.cod-field input:focus{outline:2px solid rgba(215,25,45,.25);border-color:var(--red)}
.cod-quick{display:flex;gap:6px;flex-wrap:wrap;margin-left:auto}
.cod-quick button{height:40px;border:1px solid var(--line);background:#fff;border-radius:10px;padding:0 13px;font:inherit;font-size:13px;font-weight:700;color:var(--muted);cursor:pointer}
.cod-quick button.active{background:var(--red);border-color:var(--red);color:#fff}

.cod-row{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1.2fr) minmax(0,1.2fr) 70px 100px 125px 16px;gap:14px;align-items:center;padding:0 18px}
.cod-columns{min-height:36px;background:var(--soft);color:var(--dark);font-size:11px;font-weight:800;letter-spacing:.07em;text-transform:uppercase;border-bottom:1px solid var(--line)}
.cod-item+.cod-item{border-top:1px solid var(--line)}
.cod-summary{width:100%;min-height:54px;border:0;background:#fff;text-align:left;color:inherit;font:inherit;cursor:pointer}
.cod-summary:hover{background:var(--soft)}
.cod-summary:focus-visible{outline:2px solid var(--red);outline-offset:-2px}
.cod-item.open .cod-summary{background:var(--soft);box-shadow:inset 3px 0 0 var(--red)}
.cod-cell{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.cod-order{font-weight:800}
.cod-muted{color:var(--muted);font-size:13px}
.cod-method{text-transform:uppercase;font-size:12px;font-weight:700;color:var(--muted)}
.cod-amount{text-align:right;font-weight:800;font-variant-numeric:tabular-nums;white-space:nowrap}
.cod-badge{display:inline-block;font-size:12px;font-weight:800;text-transform:capitalize;border-radius:20px;padding:3px 11px;border:1px solid var(--red);background:#fff;color:var(--red)}
.cod-badge.submitted{background:#ffe3e6;border-color:#ffe3e6;color:var(--dark)}
.cod-badge.verified{background:var(--red);color:#fff}
.cod-chevron{width:8px;height:8px;border-right:2px solid var(--muted);border-bottom:2px solid var(--muted);transform:rotate(45deg);transition:transform .15s}
.cod-item.open .cod-chevron{transform:rotate(225deg)}

.cod-details{padding:18px;background:var(--soft);border-top:1px solid var(--line)}
.cod-groups{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.cod-group{background:#fff;border:1px solid var(--line);border-radius:12px;padding:14px 15px;min-width:0}
.cod-group h3{margin:0 0 8px;font-size:11px;letter-spacing:.09em;text-transform:uppercase;color:var(--dark)}
.cod-group dl{margin:0}
.cod-group dl div{display:flex;justify-content:space-between;gap:14px;padding:6px 0;border-top:1px solid var(--line)}
.cod-group dt{color:var(--muted);font-size:12px;flex-shrink:0}
.cod-group dd{margin:0;font-size:13px;font-weight:700;text-align:right;min-width:0;overflow-wrap:anywhere}
.cod-note{margin-top:12px;padding:11px 14px;background:#fff;border:1px solid var(--line);border-left:3px solid var(--red);border-radius:8px;line-height:1.5;overflow-wrap:anywhere}
.cod-note b{display:block;color:var(--dark);font-size:12px}
.cod-review{margin-top:14px}
.cod-review textarea{width:100%;min-height:72px;padding:11px;border:1px solid var(--line);border-radius:10px;font:inherit;resize:vertical;background:#fff}
.cod-field-error{margin:5px 0 0;color:#a71928;font-weight:700;font-size:13px}
.cod-footer{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-top:14px}
.cod-actions{display:flex;gap:9px;flex-wrap:wrap}
.cod-btn{border:1px solid transparent;border-radius:10px;padding:10px 16px;font:inherit;font-weight:800;cursor:pointer}
.cod-btn:disabled{opacity:.55;cursor:not-allowed}
.cod-verify{background:var(--red);color:#fff}
.cod-reject{background:#fff;color:var(--red);border-color:var(--red)}
.cod-link{color:var(--red);font-weight:800;text-decoration:none;margin-left:auto}
.cod-link:hover{text-decoration:underline}

.cod-alert,.cod-success{padding:12px 15px;border-radius:12px;margin:0 0 14px;border:1px solid var(--line);background:var(--soft);color:var(--dark)}
.cod-alert{border-color:var(--red)}
.cod-empty{margin:0;padding:48px 18px;text-align:center;color:var(--muted)}

@media(max-width:900px){
 .cod-stats{grid-template-columns:repeat(2,minmax(0,1fr))}
 .cod-row{grid-template-columns:minmax(0,1.2fr) minmax(0,1fr) 100px 115px 16px;gap:10px}
 .cod-hide-md{display:none}
 .cod-groups{grid-template-columns:1fr}
}
@media(max-width:600px){
 .cod-wrap{padding:18px 12px 50px}
 .cod-controls,.cod-search,.cod-field,.cod-field input{width:100%}
 .cod-quick{margin-left:0}
 .cod-columns{display:none}
 .cod-row{grid-template-columns:minmax(0,1fr) auto auto 14px;gap:9px;padding:0 13px}
 .cod-hide-sm{display:none}
 .cod-details{padding:12px}
 .cod-actions,.cod-actions .cod-btn{width:100%}
}
`;function hl({title:e,rows:t}){return(0,q.jsxs)(`div`,{className:`cod-group`,children:[(0,q.jsx)(`h3`,{children:e}),(0,q.jsx)(`dl`,{children:t.map(([e,t])=>(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`dt`,{children:e}),(0,q.jsx)(`dd`,{children:t||`—`})]},e))})]})}function gl(){let{can:e}=Xs(),t=e(`payments_cod`,`edit`),[n,r]=(0,_.useState)([]),[i,a]=(0,_.useState)(`all`),[o,s]=(0,_.useState)(``),[c,l]=(0,_.useState)(``),[u,d]=(0,_.useState)(``),[f,p]=(0,_.useState)({}),[m,h]=(0,_.useState)(null),[g,v]=(0,_.useState)(null),[y,b]=(0,_.useState)(null),[x,S]=(0,_.useState)(``),[C,w]=(0,_.useState)(``),[T,E]=(0,_.useState)(!0),D=(0,_.useCallback)(async()=>{E(!0);try{let e=await K(`/delivery/admin/collections?status=all`);r(e.collections||[]),S(``)}catch(e){S(e.message||`Unable to load COD collections`)}finally{E(!1)}},[]);(0,_.useEffect)(()=>{D()},[D]);let O=(0,_.useMemo)(()=>n.filter(e=>{if(!c&&!u)return!0;let t=dl(e.created_at);return t!==``&&(!c||t>=c)&&(!u||t<=u)}),[n,c,u]),k=(0,_.useMemo)(()=>({submitted:O.filter(e=>e.collection_status===`submitted`),verified:O.filter(e=>e.collection_status===`verified`),rejected:O.filter(e=>e.collection_status===`rejected`)}),[O]),A=(0,_.useMemo)(()=>{let e=o.trim().toLowerCase();return(i===`all`?O:k[i]||[]).filter(t=>[t.order_number,t.customer_name,t.customer_email,t.customer_mobile,t.delivery_staff_name,t.delivery_staff_username,t.transaction_reference].some(t=>String(t||``).toLowerCase().includes(e)))},[O,k,i,o]),j=e=>e.reduce((e,t)=>e+Number(t.amount||0),0);async function M(e,t){let n=String(f[e.id]||``).trim();if(t===`reject`&&!n){h(e.id);return}let r=t===`verify`?`Verify COD collection for ${e.order_number} of ${sl(e.amount)}? This will mark the order payment as Paid.`:`Reject COD collection for ${e.order_number}? The order payment will remain Pending.`;if(window.confirm(r)){v(e.id),h(null),S(``),w(``);try{let r=await K(`/delivery/admin/collections/${e.id}/${t}`,{method:`PATCH`,body:JSON.stringify({verification_note:n})});w(r.message||`Collection ${t===`verify`?`verified`:`rejected`} successfully.`),p(t=>({...t,[e.id]:``})),await D()}catch(e){S(e.message||`Unable to review collection`)}finally{v(null)}}}let N=[[`all`,`All`,`Total collections`,O],[`submitted`,`Pending`,`Awaiting verification`,k.submitted],[`verified`,`Verified`,`Verified`,k.verified],[`rejected`,`Rejected`,`Rejected`,k.rejected]],P=dl(new Date),F=e=>dl(new Date(Date.now()-e*24*60*60*1e3)),ee=[[`All time`,``,``],[`Today`,P,P],[`Last 7 days`,F(6),P],[`Last 30 days`,F(29),P]];return(0,q.jsxs)(`div`,{className:`cod`,children:[(0,q.jsx)(`style`,{children:ml}),(0,q.jsx)(oo,{admin:!0}),(0,q.jsxs)(`main`,{className:`cod-wrap`,children:[(0,q.jsxs)(`header`,{className:`cod-head`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`span`,{className:`cod-eyebrow`,children:`PAYMENT CONTROL`}),(0,q.jsx)(`h1`,{children:`COD Collection Verification`}),(0,q.jsx)(`p`,{children:`Order payment is marked Paid only after admin verification.`})]}),(0,q.jsx)(`button`,{type:`button`,className:`cod-refresh`,onClick:D,disabled:T,children:T?`Refreshing…`:`↻ Refresh`})]}),(0,q.jsx)(`section`,{className:`cod-stats`,"aria-label":`COD collection summary`,children:N.map(([e,,t,n])=>(0,q.jsxs)(`button`,{type:`button`,className:`cod-stat ${e} ${i===e?`active`:``}`,"aria-pressed":i===e,onClick:()=>a(e),children:[(0,q.jsx)(`span`,{children:t}),(0,q.jsx)(`strong`,{children:sl(j(n))}),(0,q.jsxs)(`small`,{children:[n.length,` `,n.length===1?`record`:`records`]})]},e))}),x&&(0,q.jsx)(`p`,{className:`cod-alert`,role:`alert`,children:x}),C&&(0,q.jsx)(`p`,{className:`cod-success`,role:`status`,children:C}),(0,q.jsxs)(`section`,{className:`cod-panel`,children:[(0,q.jsxs)(`div`,{className:`cod-controls`,children:[(0,q.jsx)(`div`,{className:`cod-tabs`,role:`tablist`,"aria-label":`Collection status`,children:N.map(([e,t,,n])=>(0,q.jsxs)(`button`,{type:`button`,role:`tab`,"aria-selected":i===e,className:i===e?`active`:``,onClick:()=>a(e),children:[t,` (`,n.length,`)`]},e))}),(0,q.jsx)(`input`,{type:`search`,className:`cod-search`,value:o,onChange:e=>s(e.target.value),placeholder:`Search order, customer, staff or UPI reference…`,"aria-label":`Search COD collections`})]}),(0,q.jsxs)(`div`,{className:`cod-dates`,children:[(0,q.jsxs)(`label`,{className:`cod-field`,children:[`From date`,(0,q.jsx)(`input`,{type:`date`,value:c,max:u||void 0,onChange:e=>l(e.target.value)})]}),(0,q.jsxs)(`label`,{className:`cod-field`,children:[`To date`,(0,q.jsx)(`input`,{type:`date`,value:u,min:c||void 0,onChange:e=>d(e.target.value)})]}),(0,q.jsx)(`div`,{className:`cod-quick`,children:ee.map(([e,t,n])=>(0,q.jsx)(`button`,{type:`button`,className:c===t&&u===n?`active`:``,"aria-pressed":c===t&&u===n,onClick:()=>{l(t),d(n)},children:e},e))})]}),T&&!n.length?(0,q.jsx)(`p`,{className:`cod-empty`,children:`Loading COD collections…`}):A.length?(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(`div`,{className:`cod-row cod-columns`,"aria-hidden":`true`,children:[(0,q.jsx)(`span`,{children:`Order`}),(0,q.jsx)(`span`,{className:`cod-hide-sm`,children:`Customer`}),(0,q.jsx)(`span`,{className:`cod-hide-md`,children:`Submitted`}),(0,q.jsx)(`span`,{className:`cod-hide-md`,children:`Method`}),(0,q.jsx)(`span`,{children:`Status`}),(0,q.jsx)(`span`,{className:`cod-amount`,children:`Amount`}),(0,q.jsx)(`span`,{})]}),A.map(e=>{let n=y===e.id;return(0,q.jsxs)(`article`,{className:`cod-item ${n?`open`:``}`,children:[(0,q.jsxs)(`button`,{type:`button`,className:`cod-row cod-summary`,"aria-expanded":n,onClick:()=>b(n?null:e.id),children:[(0,q.jsx)(`span`,{className:`cod-cell cod-order`,children:e.order_number||`Order #${e.order_id}`}),(0,q.jsx)(`span`,{className:`cod-cell cod-hide-sm`,children:e.customer_name||`—`}),(0,q.jsx)(`span`,{className:`cod-cell cod-muted cod-hide-md`,children:fl(e.created_at)}),(0,q.jsx)(`span`,{className:`cod-cell cod-method cod-hide-md`,children:e.collection_method||`—`}),(0,q.jsx)(`span`,{className:`cod-status`,children:(0,q.jsx)(`span`,{className:`cod-badge ${e.collection_status}`,children:pl(e.collection_status)})}),(0,q.jsx)(`span`,{className:`cod-amount`,children:sl(e.amount)}),(0,q.jsx)(`span`,{className:`cod-chevron`,"aria-hidden":`true`})]}),n&&(0,q.jsxs)(`div`,{className:`cod-details`,children:[(0,q.jsxs)(`div`,{className:`cod-groups`,children:[(0,q.jsx)(hl,{title:`Customer`,rows:[[`Name`,e.customer_name],[`Email`,e.customer_email],[`Mobile`,e.customer_mobile]]}),(0,q.jsx)(hl,{title:`Collection`,rows:[[`Amount`,sl(e.amount)],[`Method`,e.collection_method?.toUpperCase()],[`UPI reference`,e.transaction_reference],[`Delivery staff`,e.delivery_staff_name||e.delivery_staff_username],[`Submitted`,fl(e.created_at)],...e.collection_status===`verified`?[[`Verified at`,fl(e.verified_at)]]:[],...e.collection_status===`rejected`?[[`Rejected at`,fl(e.rejected_at)]]:[]]}),(0,q.jsx)(hl,{title:`Order`,rows:[[`Order total`,sl(e.total_amount)],[`Payment status`,e.payment_status],[`Order status`,e.order_status],[`Delivery status`,e.shipping_status]]})]}),e.collection_note&&(0,q.jsxs)(`div`,{className:`cod-note`,children:[(0,q.jsx)(`b`,{children:`Delivery staff note`}),e.collection_note]}),e.verification_note&&(0,q.jsxs)(`div`,{className:`cod-note`,children:[(0,q.jsx)(`b`,{children:`Admin review note`}),e.verification_note]}),e.collection_status===`submitted`&&(0,q.jsxs)(`div`,{className:`cod-review`,children:[(0,q.jsx)(`textarea`,{"aria-label":`Admin note for ${e.order_number}`,placeholder:`Optional note for verification; required reason for rejection`,value:f[e.id]||``,onChange:t=>{p(n=>({...n,[e.id]:t.target.value})),h(null)}}),m===e.id&&(0,q.jsx)(`p`,{className:`cod-field-error`,role:`alert`,children:`Please enter a reason before rejecting this collection.`})]}),(0,q.jsxs)(`div`,{className:`cod-footer`,children:[e.collection_status===`submitted`&&t&&(0,q.jsxs)(`div`,{className:`cod-actions`,children:[(0,q.jsx)(`button`,{type:`button`,className:`cod-btn cod-verify`,disabled:g!==null,onClick:()=>M(e,`verify`),children:g===e.id?`Processing…`:`Verify collection`}),(0,q.jsx)(`button`,{type:`button`,className:`cod-btn cod-reject`,disabled:g!==null,onClick:()=>M(e,`reject`),children:`Reject collection`})]}),(0,q.jsx)(G,{className:`cod-link`,to:`/admin/orders/${e.order_id}`,children:`View order details →`})]})]})]},e.id)})]}):(0,q.jsx)(`p`,{className:`cod-empty`,children:o?`No collections match your search.`:`No COD collection records in this view.`})]})]})]})}var _l=`
.adm {
  --a1: #e11d2e;
  --a2: #b3121f;
  --a3: #7a0b14;
  --soft: #ffffff;
  --line: #f3d3d6;
  --ink: #3b1f23;
  --muted: #7c5b5f;
  --ok: #14753f;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  min-height: 100vh;
  background:
    radial-gradient(900px 420px at 100% -80px, rgba(225, 29, 46, 0.08), transparent 70%),
    radial-gradient(700px 380px at -10% 40%, rgba(225, 29, 46, 0.04), transparent 70%),
    #fffafa;
  color: var(--ink);
  font-family: "DM Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
  font-size: 15px;
}
.adm *, .adm *::before, .adm *::after { box-sizing: border-box; }
.adm-wrap { max-width: 1280px; margin: 0 auto; padding: 30px 24px 80px; }

/* Banner */
.adm-banner {
  position: relative; overflow: hidden; margin-bottom: 24px; padding: 34px 38px; border-radius: 28px; color: #fff;
  background: linear-gradient(135deg, var(--a1) 0%, var(--a2) 55%, var(--a3) 100%);
  box-shadow: 0 34px 60px -38px rgba(122, 11, 20, 0.85);
  animation: adm-in .7s var(--ease) both;
}
.adm-banner::before {
  content: ""; position: absolute; inset: 0;
  background-image: linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px);
  background-size: 46px 46px;
  mask-image: radial-gradient(ellipse at 90% 50%, #000 0%, transparent 70%);
  -webkit-mask-image: radial-gradient(ellipse at 90% 50%, #000 0%, transparent 70%);
  pointer-events: none;
}
.adm-banner-art { position: absolute; right: 38px; top: 50%; transform: translateY(-50%); width: 120px; height: 120px; display: grid; place-items: center; border-radius: 34px; background: rgba(255,255,255,0.12); border: 1px solid rgba(255,255,255,0.3); backdrop-filter: blur(4px); }
.adm-banner > * { position: relative; }
.adm-banner > .adm-banner-art { position: absolute; }
.adm-eyebrow { display: inline-block; padding: 6px 14px; border-radius: 999px; background: rgba(255,255,255,0.16); border: 1px solid rgba(255,255,255,0.42); font-size: 12px; font-weight: 800; letter-spacing: .16em; }
.adm-banner h1 { margin: 14px 0 8px; color: #fff; font-size: clamp(28px, 3.6vw, 42px); line-height: 1.08; letter-spacing: -.035em; }
.adm-banner p { margin: 0; max-width: 520px; color: rgba(255,255,255,0.88); font-size: 16px; line-height: 1.55; }

/* Buttons */
.adm-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; padding: 12px 20px; border-radius: 12px; border: 1.5px solid var(--line); background: #fff; color: var(--ink); font-family: inherit; font-size: 14.5px; font-weight: 700; cursor: pointer; transition: transform .3s var(--ease), box-shadow .3s ease, background .25s ease, color .25s ease, border-color .25s ease; }
.adm-btn:hover:not(:disabled) { transform: translateY(-2px); border-color: var(--a1); color: var(--a1); box-shadow: 0 12px 22px -14px rgba(179, 18, 31, 0.7); }
.adm-btn:active:not(:disabled) { transform: scale(.97); }
.adm-btn:disabled { opacity: .55; cursor: not-allowed; }
.adm-btn:focus-visible { outline: 2px solid var(--a1); outline-offset: 3px; }
.adm-btn-primary { border-color: transparent; background: linear-gradient(135deg, var(--a1), var(--a2)); color: #fff; box-shadow: 0 14px 24px -14px rgba(179, 18, 31, .9); }
.adm-btn-primary:hover:not(:disabled) { color: #fff; border-color: transparent; box-shadow: 0 18px 28px -14px rgba(179, 18, 31, 1); }
.adm-btn-danger { background: var(--soft); border-color: #f7c9ce; color: var(--a2); }
.adm-btn-danger:hover:not(:disabled) { background: var(--a1); border-color: var(--a1); color: #fff; }
.adm-btn-block { width: 100%; padding: 15px; font-size: 15.5px; }
.adm-btn-sm { padding: 9px 14px; font-size: 13.5px; border-radius: 10px; }
.adm-spin { animation: adm-spin 0.9s linear infinite; }

/* Stats */
.adm-stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; margin-bottom: 24px; }
.adm-stat { position: relative; overflow: hidden; display: flex; align-items: center; gap: 16px; padding: 22px 20px; background: #fff; border: 1px solid var(--line); border-radius: 20px; transition: transform .3s var(--ease), box-shadow .3s ease, border-color .25s ease; animation: adm-in .7s var(--ease) both; }
.adm-stat:nth-child(2) { animation-delay: .06s; }
.adm-stat:nth-child(3) { animation-delay: .12s; }
.adm-stat::before { content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 5px; background: linear-gradient(180deg, var(--a1), var(--a3)); }
.adm-stat:hover { transform: translateY(-4px); border-color: #eba5ab; box-shadow: 0 26px 40px -30px rgba(179, 18, 31, .75); }
.adm-stat-icon { width: 54px; height: 54px; flex-shrink: 0; display: grid; place-items: center; border-radius: 16px; background: linear-gradient(135deg, var(--a1), var(--a2)); color: #fff; box-shadow: 0 14px 22px -12px rgba(179, 18, 31, .8); }
.adm-stat span { display: block; color: var(--muted); font-size: 14px; font-weight: 700; }
.adm-stat h2 { margin: 3px 0 0; color: var(--a3); font-size: 32px; line-height: 1.1; letter-spacing: -.03em; }

/* Alerts */
.adm-alert { display: flex; align-items: flex-start; gap: 10px; margin: 0 0 18px; padding: 14px 16px; border-radius: 14px; font-size: 15px; font-weight: 600; animation: adm-in .35s var(--ease) both; }
.adm-alert > svg { flex-shrink: 0; margin-top: 1px; }
.adm-alert > span { flex: 1; min-width: 0; }
.adm-alert.error { background: #fff0f1; border: 1px solid #f7c9ce; color: var(--a2); }
.adm-alert.success { background: #effaf3; border: 1px solid #bfe8cf; color: var(--ok); }
.adm-alert-x { flex-shrink: 0; display: grid; place-items: center; width: 28px; height: 28px; margin: -3px -4px 0 0; border: 0; border-radius: 8px; background: transparent; color: inherit; cursor: pointer; }
.adm-alert-x:hover { background: rgba(0,0,0,0.06); }

/* Layout and cards */
.adm-layout { display: grid; grid-template-columns: minmax(0, 420px) minmax(0, 1fr); gap: 24px; align-items: start; }
.adm-card { position: relative; background: #fff; border: 1px solid var(--line); border-radius: 24px; padding: 30px; box-shadow: 0 26px 44px -36px rgba(122, 11, 20, .55); transition: border-color .3s ease, box-shadow .3s ease; }
.adm-card.is-editing { border-color: var(--a1); box-shadow: 0 0 0 4px rgba(225, 29, 46, .08), 0 26px 44px -30px rgba(122, 11, 20, .65); }
.adm-card-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin: 0 0 24px; }
.adm-card-title { display: flex; align-items: center; gap: 12px; margin: 0; color: var(--a3); font-size: 22px; letter-spacing: -.02em; }
.adm-card-title svg { flex-shrink: 0; padding: 9px; width: 42px; height: 42px; border-radius: 13px; background: var(--soft); color: var(--a1); }
.adm-pill { display: inline-grid; place-items: center; min-width: 28px; height: 28px; padding: 0 9px; border-radius: 999px; background: var(--soft); color: var(--a2); font-size: 13px; font-weight: 800; }
.adm-editbar { display: flex; align-items: center; gap: 10px; margin: -6px 0 20px; padding: 11px 14px; border-radius: 13px; background: var(--soft); border: 1px dashed #eba5ab; color: var(--a2); font-size: 13.5px; font-weight: 700; }
.adm-editbar > span { flex: 1; min-width: 0; overflow-wrap: anywhere; }

/* Form */
.adm-fields { display: grid; gap: 18px; }
.fld { min-width: 0; display: flex; flex-direction: column; gap: 8px; }
.fld-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.fld label { font-size: 14px; font-weight: 700; }
.fld label i { color: var(--a1); font-style: normal; }
.fld label small { color: var(--muted); font-size: 12.5px; font-weight: 600; }
.adm .fld input { width: 100%; min-width: 0; padding: 13px 15px; border: 1.5px solid var(--line); border-radius: 13px; background: #fffafa; color: var(--ink); font-family: inherit; font-size: 15px; outline: 0; transition: border-color .25s ease, box-shadow .3s ease, background .25s ease; }
.adm .fld input::placeholder { color: #b48a8f; }
.adm .fld input:hover { border-color: #eba5ab; }
.adm .fld input:focus { border-color: var(--a1); background: #fff; box-shadow: 0 0 0 4px rgba(225, 29, 46, .12); }
.adm .fld.bad input { border-color: var(--a1); background: #fff7f8; }
.adm .fld.good input { border-color: #8fd1ab; }
.fld-msg { display: flex; align-items: center; gap: 6px; margin: 0; font-size: 13px; font-weight: 600; color: var(--a2); }
.fld-help { margin: 0; font-size: 13px; color: var(--muted); }
.adm-pass { position: relative; }
.adm .adm-pass input { padding-right: 52px; }
.adm-pass button { position: absolute; top: 50%; right: 8px; transform: translateY(-50%); display: grid; place-items: center; width: 36px; height: 36px; border: 0; border-radius: 9px; background: transparent; color: var(--a2); cursor: pointer; }
.adm-pass button:hover { background: var(--soft); }
.adm-link { display: inline-flex; align-items: center; gap: 5px; padding: 3px 6px; margin: -3px -6px; border: 0; border-radius: 8px; background: transparent; color: var(--a1); font-family: inherit; font-size: 13px; font-weight: 700; cursor: pointer; }
.adm-link:hover { background: var(--soft); }
.adm-hint { color: var(--muted); font-size: 13.5px; }
.adm-actions { display: grid; gap: 10px; }

/* Password strength */
.adm-meter { display: grid; grid-template-columns: repeat(4, 1fr); gap: 5px; margin-top: 2px; }
.adm-meter i { height: 5px; border-radius: 99px; background: #f1e4e5; transition: background .3s ease; }
.adm-meter[data-s="1"] i:nth-child(-n+1) { background: #e11d2e; }
.adm-meter[data-s="2"] i:nth-child(-n+2) { background: #e8873a; }
.adm-meter[data-s="3"] i:nth-child(-n+3) { background: #c9a227; }
.adm-meter[data-s="4"] i { background: #1f9d57; }
.adm-meter-label { font-size: 12.5px; font-weight: 700; color: var(--muted); }

/* Staff list */
.adm-tools { display: flex; flex-wrap: wrap; gap: 12px; margin-bottom: 16px; }
.adm-search { flex: 1 1 240px; display: flex; align-items: center; gap: 10px; padding: 0 12px 0 15px; border: 1.5px solid var(--line); border-radius: 13px; background: #fffafa; color: var(--a1); }
.adm-search:focus-within { border-color: var(--a1); background: #fff; box-shadow: 0 0 0 4px rgba(225, 29, 46, .12); }
.adm-search input { flex: 1; min-width: 0; padding: 14px 0; border: 0; outline: 0; background: transparent; color: var(--ink); font-family: inherit; font-size: 15px; }
.adm-search button { display: grid; place-items: center; width: 28px; height: 28px; border: 0; border-radius: 8px; background: transparent; color: var(--muted); cursor: pointer; }
.adm-search button:hover { background: var(--soft); color: var(--a2); }
.adm-tabs { display: inline-flex; padding: 4px; gap: 4px; border: 1.5px solid var(--line); border-radius: 13px; background: #fffafa; }
.adm-tab { padding: 9px 14px; border: 0; border-radius: 9px; background: transparent; color: var(--muted); font-family: inherit; font-size: 13.5px; font-weight: 700; cursor: pointer; transition: background .25s ease, color .25s ease; white-space: nowrap; }
.adm-tab:hover { color: var(--a1); }
.adm-tab[aria-pressed="true"] { background: linear-gradient(135deg, var(--a1), var(--a2)); color: #fff; }
.adm-tab:focus-visible { outline: 2px solid var(--a1); outline-offset: 2px; }
.adm-count { margin: 0 0 12px; color: var(--muted); font-size: 13.5px; font-weight: 600; }
.adm-list { display: grid; gap: 12px; }
.adm-person { position: relative; display: flex; align-items: center; flex-wrap: wrap; gap: 14px; padding: 16px; border: 1px solid var(--line); border-radius: 18px; background: #fff; transition: transform .3s var(--ease), box-shadow .3s ease, border-color .25s ease, background .4s ease; animation: adm-in .45s var(--ease) both; }
.adm-person:hover { transform: translateY(-3px); border-color: #eba5ab; box-shadow: 0 24px 36px -30px rgba(179, 18, 31, .75); }
.adm-person.is-off { background: #fcf9f9; }
.adm-person.is-off .adm-avatar { background: linear-gradient(135deg, #c9b4b7, #a08b8e); box-shadow: none; }
.adm-person.is-editing { border-color: var(--a1); background: var(--soft); }
.adm-person.is-flash { animation: adm-flash 2.2s ease both; }
.adm-avatar { width: 52px; height: 52px; flex-shrink: 0; display: grid; place-items: center; border-radius: 16px; background: linear-gradient(135deg, var(--a1), var(--a2)); color: #fff; font-size: 18px; font-weight: 800; letter-spacing: .02em; box-shadow: 0 12px 18px -12px rgba(179, 18, 31, .8); }
.adm-info { flex: 1 1 220px; min-width: 0; overflow-wrap: anywhere; }
.adm-name { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; font-size: 16.5px; font-weight: 800; }
.adm-meta { display: flex; flex-wrap: wrap; gap: 4px 16px; margin-top: 6px; color: var(--muted); font-size: 13.5px; font-weight: 600; }
.adm-meta span { display: inline-flex; align-items: center; gap: 5px; }
.adm-meta a { color: inherit; text-decoration: none; }
.adm-meta a:hover { color: var(--a1); text-decoration: underline; }
.adm-row-actions { display: flex; gap: 8px; flex-shrink: 0; }
.adm-badge { display: inline-flex; align-items: center; gap: 6px; padding: 4px 11px; border-radius: 999px; font-size: 12px; font-weight: 800; }
.adm-badge::before { content: ""; width: 7px; height: 7px; border-radius: 50%; background: currentColor; }
.adm-badge.on { background: #effaf3; color: var(--ok); }
.adm-badge.off { background: #f4f1f1; color: #8a7a7c; }
.adm-empty { padding: 44px 20px; text-align: center; border: 1.5px dashed var(--line); border-radius: 18px; color: var(--muted); }
.adm-empty strong { display: block; margin-bottom: 6px; color: var(--a3); font-size: 16px; }
.adm-empty .adm-btn { margin-top: 16px; }

/* Skeleton */
.adm-skel { display: flex; align-items: center; gap: 14px; padding: 16px; border: 1px solid var(--line); border-radius: 18px; }
.adm-skel i { display: block; border-radius: 10px; background: linear-gradient(90deg, #f6e8ea 25%, #fdf3f4 50%, #f6e8ea 75%); background-size: 200% 100%; animation: adm-shimmer 1.3s linear infinite; }
.adm-skel .a { width: 52px; height: 52px; border-radius: 16px; flex-shrink: 0; }
.adm-skel .b { flex: 1; display: grid; gap: 9px; }
.adm-skel .b i:first-child { height: 15px; width: 45%; }
.adm-skel .b i:last-child { height: 12px; width: 75%; }

/* Confirm dialog */
.adm-overlay { position: fixed; inset: 0; z-index: 1000; display: grid; place-items: center; padding: 20px; background: rgba(59, 31, 35, 0.5); backdrop-filter: blur(3px); animation: adm-fade .2s ease both; }
.adm-dialog { width: 100%; max-width: 440px; padding: 28px; border-radius: 22px; background: #fff; border: 1px solid var(--line); box-shadow: 0 40px 70px -30px rgba(122, 11, 20, .7); animation: adm-in .3s var(--ease) both; }
.adm-dialog-icon { display: grid; place-items: center; width: 52px; height: 52px; margin-bottom: 16px; border-radius: 16px; background: var(--soft); color: var(--a1); }
.adm-dialog h3 { margin: 0 0 8px; color: var(--a3); font-size: 20px; letter-spacing: -.02em; }
.adm-dialog p { margin: 0; color: var(--muted); line-height: 1.55; }
.adm-dialog-actions { display: flex; gap: 10px; margin-top: 24px; }
.adm-dialog-actions .adm-btn { flex: 1; }

@keyframes adm-in { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: none; } }
@keyframes adm-fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes adm-spin { to { transform: rotate(360deg); } }
@keyframes adm-shimmer { to { background-position: -200% 0; } }
@keyframes adm-flash { 0%, 55% { background: #effaf3; border-color: #8fd1ab; } 100% { background: #fff; } }

@media (max-width: 1000px) {
  .adm-layout { grid-template-columns: 1fr; }
}
@media (max-width: 820px) {
  .adm-banner-art { display: none; }
}
@media (max-width: 720px) {
  .adm-wrap { padding: 18px 14px 64px; }
  .adm-banner { padding: 24px 20px; border-radius: 20px; }
  .adm-card { padding: 22px 16px; border-radius: 18px; }
  .adm-row-actions { width: 100%; }
  .adm-row-actions .adm-btn { flex: 1; }
  .adm-tabs { width: 100%; }
  .adm-tab { flex: 1; padding: 9px 8px; }
}
@media (max-width: 480px) {
  .adm-stats { grid-template-columns: 1fr; }
  .adm-dialog-actions { flex-direction: column-reverse; }
}
@media (prefers-reduced-motion: reduce) {
  .adm *, .adm *::before, .adm *::after { transition: none !important; animation: none !important; }
}
`,vl=/^[^\s@]+@[^\s@]+\.[^\s@]+$/,yl=/^[a-zA-Z0-9._-]{3,30}$/,bl={full_name:``,email:``,mobile:``,username:``,password:``,confirm_password:``},xl=e=>e.replace(/[\s\-().]/g,``),Sl=e=>e.trim().replace(/\s+/g,` `);function Cl(e){let t=String(e||``).trim().split(/\s+/).filter(Boolean);return t.length?(t[0][0]+(t.length>1?t[t.length-1][0]:``)).toUpperCase():`?`}function wl(e){if(!e)return 0;let t=0;return e.length>=8&&t++,/[a-z]/.test(e)&&/[A-Z]/.test(e)&&t++,/\d/.test(e)&&t++,(/[^A-Za-z0-9]/.test(e)||e.length>=12)&&t++,t}var Tl=[``,`Weak`,`Fair`,`Good`,`Strong`];function El(e=12){let t=[`ABCDEFGHJKLMNPQRSTUVWXYZ`,`abcdefghijkmnopqrstuvwxyz`,`23456789`,`!@#$%&*?`],n=t.join(``),r=e=>{if(window.crypto?.getRandomValues){let t=new Uint32Array(1);return window.crypto.getRandomValues(t),t[0]%e}return Math.floor(Math.random()*e)},i=t.map(e=>e[r(e.length)]);for(;i.length<e;)i.push(n[r(n.length)]);for(let e=i.length-1;e>0;e--){let t=r(e+1);[i[e],i[t]]=[i[t],i[e]]}return i.join(``)}function Dl(e,t,n){let r={},i=n!==null,a=i?t.filter(e=>e.id!==n):t,o=e.email.trim().toLowerCase(),s=xl(e.mobile.trim()),c=e.username.trim();return Sl(e.full_name).length<2&&(r.full_name=`Enter the full name (at least 2 characters).`),o?vl.test(o)?a.some(e=>String(e.email||``).toLowerCase()===o)&&(r.email=`A staff account with this email already exists.`):r.email=`Enter a valid email address, e.g. name@example.com.`:r.email=`Email address is required.`,s?/^\+?\d{7,15}$/.test(s)||(r.mobile=`Enter a valid mobile number (7–15 digits).`):r.mobile=`Mobile number is required.`,c?yl.test(c)?a.some(e=>String(e.username||``).toLowerCase()===c.toLowerCase())&&(r.username=`This username is already taken.`):r.username=`3–30 characters: letters, numbers, dot, dash or underscore. No spaces.`:r.username=`Username is required.`,!i&&!e.password?r.password=`Temporary password is required.`:e.password&&e.password.length<8&&(r.password=`Password must be at least 8 characters.`),(e.password||!i)&&(e.confirm_password?e.password!==e.confirm_password&&(r.confirm_password=`Passwords do not match.`):r.confirm_password=`Please re-enter the password.`),r}function Ol(){let{can:e}=Xs(),t=e(`delivery_staff`,`create`),n=e(`delivery_staff`,`edit`),[r,i]=(0,_.useState)([]),[a,o]=(0,_.useState)(bl),[s,c]=(0,_.useState)({}),[l,u]=(0,_.useState)(!1),[d,f]=(0,_.useState)(``),[p,m]=(0,_.useState)(``),[h,g]=(0,_.useState)(!1),[v,y]=(0,_.useState)(!0),[b,x]=(0,_.useState)(``),[S,C]=(0,_.useState)(!1),[w,T]=(0,_.useState)(!1),[E,D]=(0,_.useState)(``),[O,k]=(0,_.useState)(`all`),[A,j]=(0,_.useState)(null),[M,N]=(0,_.useState)(null),[P,F]=(0,_.useState)(null),[ee,te]=(0,_.useState)(null),I=(0,_.useRef)(!0),ne=(0,_.useRef)(null),L=(0,_.useRef)(null);(0,_.useEffect)(()=>(I.current=!0,()=>{I.current=!1}),[]);let re=(0,_.useCallback)(async({silent:e=!1}={})=>{e&&C(!0),x(``);try{let e=await K(`/delivery/admin/staff`);I.current&&i(Array.isArray(e?.staff)?e.staff:[])}catch(e){I.current&&x(e?.message||`Could not load delivery staff.`)}finally{I.current&&(y(!1),C(!1))}},[]);(0,_.useEffect)(()=>{re()},[re]),(0,_.useEffect)(()=>{if(!p)return;let e=setTimeout(()=>m(``),5e3);return()=>clearTimeout(e)},[p]),(0,_.useEffect)(()=>{if(ee===null)return;let e=setTimeout(()=>te(null),2400);return()=>clearTimeout(e)},[ee]),(0,_.useEffect)(()=>{if(!P)return;let e=e=>{e.key===`Escape`&&M===null&&F(null)};document.addEventListener(`keydown`,e);let t=document.body.style.overflow;return document.body.style.overflow=`hidden`,L.current?.focus(),()=>{document.removeEventListener(`keydown`,e),document.body.style.overflow=t}},[P,M]);let R=A!==null,z=R?r.find(e=>e.id===A):null,ie=(0,_.useMemo)(()=>Dl(a,r,A),[a,r,A]),ae=e=>(s[e]||l)&&ie[e],oe=(0,_.useMemo)(()=>!R||!z||Sl(a.full_name)!==Sl(z.full_name||``)||a.email.trim().toLowerCase()!==String(z.email||``).toLowerCase()||xl(a.mobile.trim())!==xl(String(z.mobile||``))||a.username.trim()!==String(z.username||``)||a.password!==``,[a,R,z]),se=e=>c(t=>({...t,[e]:!0})),ce=(e,t)=>o(n=>({...n,[e]:t}));function le(){let e=El();o(t=>({...t,password:e,confirm_password:e})),T(!0),c(e=>({...e,password:!0,confirm_password:!0}))}function B(){j(null),o(bl),c({}),u(!1),T(!1)}function V(e){j(e.id),o({full_name:e.full_name||``,email:e.email||``,mobile:e.mobile||``,username:e.username||``,password:``,confirm_password:``}),c({}),u(!1),f(``),m(``),T(!1),ne.current?.scrollIntoView({behavior:`smooth`,block:`start`}),setTimeout(()=>document.getElementById(`staff-full_name`)?.focus({preventScroll:!0}),350)}function H(){B(),f(``),m(``)}async function ue(e){if(e.preventDefault(),h)return;f(``),m(``),u(!0);let t=Object.keys(ie)[0];if(t)f(`Please fix the highlighted fields and try again.`),document.getElementById(`staff-${t}`)?.focus();else{g(!0);try{let e={full_name:Sl(a.full_name),email:a.email.trim().toLowerCase(),mobile:xl(a.mobile.trim()),username:a.username.trim()};a.password&&(e.password=a.password);let t=R,n=A;if(await K(t?`/delivery/admin/staff/${n}`:`/delivery/admin/staff`,{method:t?`PATCH`:`POST`,body:JSON.stringify(e)}),!I.current)return;B(),m(t?`Details updated for ${e.full_name}.`:`Account created for ${e.full_name}. Share the temporary password with them securely.`),t&&te(n),await re({silent:!0})}catch(e){I.current&&f(e?.message||`Could not save. Please try again.`)}finally{I.current&&g(!1)}}}async function de(e){if(M===null){f(``),m(``),N(e.id);try{if(await K(`/delivery/admin/staff/${e.id}/status`,{method:`PATCH`,body:JSON.stringify({is_active:!e.is_active})}),!I.current)return;m(`${e.full_name} is now ${e.is_active?`inactive`:`active`}.`),await re({silent:!0})}catch(e){I.current&&f(e?.message||`Could not update the status. Please try again.`)}finally{I.current&&(N(null),F(null))}}}function fe(e){e.is_active?F(e):de(e)}let pe=r.filter(e=>!!e.is_active).length,me=E.trim().toLowerCase(),U=(0,_.useMemo)(()=>r.filter(e=>O===`active`&&!e.is_active||O===`inactive`&&e.is_active?!1:!me||[e.full_name,e.email,e.mobile,e.username].join(` `).toLowerCase().includes(me)).sort((e,t)=>String(e.full_name||``).localeCompare(String(t.full_name||``),void 0,{sensitivity:`base`})),[r,O,me]),he=wl(a.password),ge=(e,t,n,{type:r=`text`,help:i,optional:o=!1}={})=>{let c=r===`password`,u=ae(e),d=(s[e]||l)&&!ie[e]&&a[e],f=u?`staff-${e}-err`:i?`staff-${e}-help`:void 0,p=(0,q.jsx)(`input`,{id:`staff-${e}`,type:c&&w?`text`:r,maxLength:e===`mobile`?20:e===`username`?30:e===`full_name`?80:e===`email`?120:64,autoComplete:c?`new-password`:e===`email`?`email`:`off`,autoCapitalize:e===`email`||e===`username`?`none`:void 0,spellCheck:e===`email`||e===`username`?!1:void 0,inputMode:e===`mobile`?`tel`:e===`email`?`email`:void 0,placeholder:n,value:a[e],"aria-invalid":u?`true`:void 0,"aria-required":!o,"aria-describedby":f,onChange:t=>ce(e,t.target.value),onBlur:()=>se(e)});return(0,q.jsxs)(`div`,{className:`fld ${u?`bad`:d?`good`:``}`,children:[(0,q.jsxs)(`div`,{className:`fld-top`,children:[(0,q.jsxs)(`label`,{htmlFor:`staff-${e}`,children:[t,` `,o?(0,q.jsx)(`small`,{children:`(optional)`}):(0,q.jsx)(`i`,{"aria-hidden":`true`,children:`*`})]}),e===`password`&&(0,q.jsxs)(`button`,{type:`button`,className:`adm-link`,onClick:le,children:[(0,q.jsx)(Ya,{size:14}),` Generate`]})]}),c?(0,q.jsxs)(`div`,{className:`adm-pass`,children:[p,(0,q.jsx)(`button`,{type:`button`,onClick:()=>T(e=>!e),"aria-label":w?`Hide password`:`Show password`,children:w?(0,q.jsx)(ii,{size:18}):(0,q.jsx)(oi,{size:18})})]}):p,e===`password`&&a.password&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(`div`,{className:`adm-meter`,"data-s":he,"aria-hidden":`true`,children:[(0,q.jsx)(`i`,{}),(0,q.jsx)(`i`,{}),(0,q.jsx)(`i`,{}),(0,q.jsx)(`i`,{})]}),(0,q.jsxs)(`span`,{className:`adm-meter-label`,children:[`Strength: `,Tl[he]||`Too short`]})]}),u?(0,q.jsxs)(`p`,{className:`fld-msg`,id:`staff-${e}-err`,role:`alert`,children:[(0,q.jsx)(Br,{size:14}),` `,u]}):i?(0,q.jsx)(`p`,{className:`fld-help`,id:`staff-${e}-help`,children:i}):null]})};return(0,q.jsxs)(`div`,{className:`adm`,children:[(0,q.jsx)(`style`,{children:_l}),(0,q.jsx)(oo,{admin:!0}),(0,q.jsxs)(`main`,{className:`adm-wrap`,children:[(0,q.jsxs)(`header`,{className:`adm-banner`,children:[(0,q.jsx)(`span`,{className:`adm-eyebrow`,children:`STORE MANAGEMENT`}),(0,q.jsx)(`h1`,{children:`Delivery Staff`}),(0,q.jsx)(`p`,{children:`Create delivery accounts, update their details and control who can sign in.`}),(0,q.jsx)(`div`,{className:`adm-banner-art`,"aria-hidden":`true`,children:(0,q.jsx)(ja,{size:54,strokeWidth:1.6})})]}),(0,q.jsx)(`div`,{className:`adm-stats`,children:[[`Total Staff`,r.length,Ga],[`Active`,pe,Fa],[`Inactive`,r.length-pe,Va]].map(([e,t,n])=>(0,q.jsxs)(`div`,{className:`adm-stat`,children:[(0,q.jsx)(`div`,{className:`adm-stat-icon`,children:(0,q.jsx)(n,{size:26})}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`span`,{children:e}),(0,q.jsx)(`h2`,{children:v?`–`:t})]})]},e))}),d&&(0,q.jsxs)(`div`,{role:`alert`,className:`adm-alert error`,children:[(0,q.jsx)(Br,{size:18}),(0,q.jsx)(`span`,{children:d}),(0,q.jsx)(`button`,{type:`button`,className:`adm-alert-x`,onClick:()=>f(``),"aria-label":`Dismiss`,children:(0,q.jsx)(Za,{size:16})})]}),p&&(0,q.jsxs)(`div`,{role:`status`,className:`adm-alert success`,children:[(0,q.jsx)(Rr,{size:18}),(0,q.jsx)(`span`,{children:p}),(0,q.jsx)(`button`,{type:`button`,className:`adm-alert-x`,onClick:()=>m(``),"aria-label":`Dismiss`,children:(0,q.jsx)(Za,{size:16})})]}),(0,q.jsxs)(`div`,{className:`adm-layout`,children:[(t||R&&n)&&(0,q.jsxs)(`section`,{className:`adm-card ${R?`is-editing`:``}`,ref:ne,children:[(0,q.jsx)(`div`,{className:`adm-card-head`,children:(0,q.jsxs)(`h2`,{className:`adm-card-title`,children:[R?(0,q.jsx)(Ki,{size:22}):(0,q.jsx)(La,{size:22}),R?`Update staff`:`Create delivery account`]})}),R&&(0,q.jsxs)(`div`,{className:`adm-editbar`,children:[(0,q.jsx)(Ki,{size:16}),(0,q.jsxs)(`span`,{children:[`Editing `,z?.full_name||`staff member`]})]}),(0,q.jsxs)(`form`,{className:`adm-fields`,onSubmit:ue,noValidate:!0,children:[ge(`full_name`,`Full name`,`Enter full name`),ge(`email`,`Email address`,`name@example.com`,{type:`email`,help:`Must be unique. Used for account contact.`}),ge(`mobile`,`Mobile`,`Enter mobile number`,{type:`tel`}),ge(`username`,`Username`,`Choose a username`,{help:`Used to sign in. Letters, numbers, . - _ only.`}),ge(`password`,R?`New password`:`Temporary password`,R?`Leave blank to keep current password`:`At least 8 characters`,{type:`password`,optional:R}),(!R||a.password)&&ge(`confirm_password`,`Confirm password`,`Re-enter password`,{type:`password`}),(0,q.jsx)(`span`,{className:`adm-hint`,children:R?`Only fill in a password if you want to change it.`:`Staff can sign in with this temporary password right away.`}),(0,q.jsxs)(`div`,{className:`adm-actions`,children:[(0,q.jsx)(`button`,{className:`adm-btn adm-btn-primary adm-btn-block`,disabled:h||R&&!oe,children:h?(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(ta,{size:17,className:`adm-spin`}),` Saving…`]}):R?(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(sa,{size:17}),` Save changes`]}):(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(La,{size:17}),` Create account`]})}),R&&(0,q.jsxs)(`button`,{type:`button`,className:`adm-btn adm-btn-block`,onClick:H,disabled:h,children:[(0,q.jsx)(Za,{size:17}),` Cancel editing`]})]}),R&&!oe&&(0,q.jsx)(`span`,{className:`adm-hint`,children:`Make a change to enable saving.`})]})]}),(0,q.jsxs)(`section`,{className:`adm-card`,children:[(0,q.jsxs)(`div`,{className:`adm-card-head`,children:[(0,q.jsxs)(`h2`,{className:`adm-card-title`,children:[(0,q.jsx)(Ga,{size:22}),` Existing staff`,!v&&(0,q.jsx)(`span`,{className:`adm-pill`,children:r.length})]}),(0,q.jsxs)(`button`,{type:`button`,className:`adm-btn adm-btn-sm`,onClick:()=>re({silent:!0}),disabled:S||v,"aria-label":`Refresh staff list`,children:[(0,q.jsx)(ta,{size:15,className:S?`adm-spin`:``}),` Refresh`]})]}),(0,q.jsxs)(`div`,{className:`adm-tools`,children:[(0,q.jsxs)(`label`,{className:`adm-search`,children:[(0,q.jsx)(la,{size:18}),(0,q.jsx)(`input`,{value:E,onChange:e=>D(e.target.value),placeholder:`Search name, email, mobile or username…`,"aria-label":`Search staff`}),E&&(0,q.jsx)(`button`,{type:`button`,onClick:()=>D(``),"aria-label":`Clear search`,children:(0,q.jsx)(Za,{size:16})})]}),(0,q.jsx)(`div`,{className:`adm-tabs`,role:`group`,"aria-label":`Filter by status`,children:[[`all`,`All`],[`active`,`Active`],[`inactive`,`Inactive`]].map(([e,t])=>(0,q.jsx)(`button`,{type:`button`,className:`adm-tab`,"aria-pressed":O===e,onClick:()=>k(e),children:t},e))})]}),v?(0,q.jsx)(`div`,{className:`adm-list`,"aria-busy":`true`,"aria-label":`Loading staff`,children:[0,1,2].map(e=>(0,q.jsxs)(`div`,{className:`adm-skel`,children:[(0,q.jsx)(`i`,{className:`a`}),(0,q.jsxs)(`div`,{className:`b`,children:[(0,q.jsx)(`i`,{}),(0,q.jsx)(`i`,{})]})]},e))}):b&&r.length===0?(0,q.jsxs)(`div`,{className:`adm-empty`,role:`alert`,children:[(0,q.jsx)(`strong`,{children:`Couldn't load staff`}),b,(0,q.jsx)(`div`,{children:(0,q.jsxs)(`button`,{type:`button`,className:`adm-btn adm-btn-primary`,onClick:()=>{y(!0),re()},children:[(0,q.jsx)(ta,{size:16}),` Try again`]})})]}):U.length===0?(0,q.jsx)(`div`,{className:`adm-empty`,children:r.length===0?(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(`strong`,{children:`No delivery staff yet`}),`Create the first account using the form.`]}):(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(`strong`,{children:`No staff match`}),`Try a different search or filter.`,(0,q.jsx)(`div`,{children:(0,q.jsx)(`button`,{type:`button`,className:`adm-btn adm-btn-sm`,onClick:()=>{D(``),k(`all`)},children:`Clear filters`})})]})}):(0,q.jsxs)(q.Fragment,{children:[b&&(0,q.jsxs)(`p`,{className:`fld-msg`,role:`alert`,style:{marginBottom:12},children:[(0,q.jsx)(Br,{size:14}),` Could not refresh: `,b]}),(0,q.jsxs)(`p`,{className:`adm-count`,"aria-live":`polite`,children:[`Showing `,U.length,` of `,r.length]}),(0,q.jsx)(`div`,{className:`adm-list`,children:U.map(e=>{let t=M===e.id,r=[`adm-person`,e.is_active?``:`is-off`,A===e.id?`is-editing`:``,ee===e.id?`is-flash`:``].join(` `);return(0,q.jsxs)(`article`,{className:r,children:[(0,q.jsx)(`div`,{className:`adm-avatar`,"aria-hidden":`true`,children:Cl(e.full_name)}),(0,q.jsxs)(`div`,{className:`adm-info`,children:[(0,q.jsxs)(`div`,{className:`adm-name`,children:[e.full_name,(0,q.jsx)(`span`,{className:`adm-badge ${e.is_active?`on`:`off`}`,children:e.is_active?`Active`:`Inactive`})]}),(0,q.jsxs)(`div`,{className:`adm-meta`,children:[(0,q.jsxs)(`span`,{children:[(0,q.jsx)(Ai,{size:14}),e.email?(0,q.jsx)(`a`,{href:`mailto:${e.email}`,children:e.email}):`Email not available`]}),(0,q.jsxs)(`span`,{children:[(0,q.jsx)(Ji,{size:14}),e.mobile?(0,q.jsx)(`a`,{href:`tel:${e.mobile}`,children:e.mobile}):`—`]}),(0,q.jsxs)(`span`,{children:[(0,q.jsx)(or,{size:14}),` `,e.username]})]})]}),(0,q.jsxs)(`div`,{className:`adm-row-actions`,children:[n&&(0,q.jsxs)(`button`,{type:`button`,onClick:()=>V(e),className:`adm-btn`,disabled:h||M!==null,children:[(0,q.jsx)(Ki,{size:16}),` `,A===e.id?`Editing`:`Edit`]}),n&&(0,q.jsx)(`button`,{type:`button`,onClick:()=>fe(e),disabled:M!==null||h,className:`adm-btn ${e.is_active?`adm-btn-danger`:``}`,children:t?(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(ta,{size:15,className:`adm-spin`}),` Updating…`]}):e.is_active?`Deactivate`:`Activate`})]})]},e.id)})})]})]})]})]}),P&&(0,q.jsx)(`div`,{className:`adm-overlay`,onMouseDown:e=>{e.target===e.currentTarget&&M===null&&F(null)},children:(0,q.jsxs)(`div`,{className:`adm-dialog`,role:`alertdialog`,"aria-modal":`true`,"aria-labelledby":`adm-confirm-title`,"aria-describedby":`adm-confirm-desc`,children:[(0,q.jsx)(`div`,{className:`adm-dialog-icon`,children:(0,q.jsx)(pa,{size:26})}),(0,q.jsxs)(`h3`,{id:`adm-confirm-title`,children:[`Deactivate `,P.full_name,`?`]}),(0,q.jsx)(`p`,{id:`adm-confirm-desc`,children:`They will no longer be able to sign in or receive deliveries. You can activate the account again at any time.`}),(0,q.jsxs)(`div`,{className:`adm-dialog-actions`,children:[(0,q.jsx)(`button`,{type:`button`,ref:L,className:`adm-btn`,disabled:M!==null,onClick:()=>F(null),children:`Cancel`}),(0,q.jsx)(`button`,{type:`button`,className:`adm-btn adm-btn-primary`,disabled:M!==null,onClick:()=>de(P),children:M===null?`Yes, deactivate`:(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(ta,{size:15,className:`adm-spin`}),` Deactivating…`]})})]})]})})]})}function kl(e){return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`}function Al(e){return new Intl.NumberFormat(`en-IN`,{style:`currency`,currency:`INR`,maximumFractionDigits:0}).format(Number(e||0))}function jl(e){return String(e||`—`).replaceAll(`_`,` `).replace(/\b\w/g,e=>e.toUpperCase())}function Ml(e,t){let n=t.map(e=>e.map(e=>`"${String(e??``).replaceAll(`"`,`""`)}"`).join(`,`)).join(`
`),r=new Blob([`﻿${n}`],{type:`text/csv;charset=utf-8;`}),i=URL.createObjectURL(r),a=document.createElement(`a`);a.href=i,a.download=e,a.click(),URL.revokeObjectURL(i)}var Nl=[{id:`7d`,label:`7 days`},{id:`30d`,label:`30 days`},{id:`90d`,label:`90 days`},{id:`month`,label:`This month`},{id:`year`,label:`This year`}];function Pl(e){let t=new Date,n=new Date(t);return e===`7d`?n.setDate(t.getDate()-6):e===`30d`?n.setDate(t.getDate()-29):e===`90d`?n.setDate(t.getDate()-89):e===`month`?n.setDate(1):e===`year`&&(n.setMonth(0),n.setDate(1)),{from:kl(n),to:kl(t)}}function Fl(e,t){let n=Math.round((new Date(`${t}T00:00:00`)-new Date(`${e}T00:00:00`))/864e5)+1;return n<=45?`day`:n<=200?`week`:`month`}function Il(e){return new Date(`${String(e).slice(0,10)}T00:00:00`).toLocaleDateString(`en-IN`,{day:`2-digit`,month:`short`})}function Ll(e,t){if(t===`day`)return e.map(e=>({key:String(e.date).slice(0,10),label:Il(e.date),title:Il(e.date),value:Number(e.order_value||0)}));let n=new Map;return e.forEach(e=>{let r=new Date(`${String(e.date).slice(0,10)}T00:00:00`),i,a,o;if(t===`week`){let e=new Date(r);e.setDate(r.getDate()-(r.getDay()+6)%7);let t=new Date(e);t.setDate(e.getDate()+6),i=kl(e),a=Il(i),o=`${Il(i)} – ${Il(kl(t))}`}else i=`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,`0`)}`,a=r.toLocaleDateString(`en-IN`,{month:`short`,year:`2-digit`}),o=r.toLocaleDateString(`en-IN`,{month:`long`,year:`numeric`});let s=n.get(i)||{key:i,label:a,title:o,value:0};s.value+=Number(e.order_value||0),n.set(i,s)}),[...n.values()].sort((e,t)=>e.key.localeCompare(t.key))}function Rl({columns:e,rows:t,rowKey:n,emptyText:r,defaultSort:i,searchPlaceholder:a}){let[o,s]=(0,_.useState)(``),[c,l]=(0,_.useState)(1),[u,d]=(0,_.useState)(10),[f,p]=(0,_.useState)(i||null),m=(0,_.useMemo)(()=>{let n=o.trim().toLowerCase();return n?t.filter(t=>e.some(e=>String(e.text?e.text(t):t[e.key]??``).toLowerCase().includes(n))):t},[t,o,e]),h=(0,_.useMemo)(()=>{if(!f)return m;let e=[...m];return e.sort((e,t)=>{let n=e[f.key],r=t[f.key],i=Number(n),a=Number(r),o=Number.isFinite(i)&&Number.isFinite(a)&&n!==``&&r!==``?i-a:String(n??``).localeCompare(String(r??``));return f.dir===`asc`?o:-o}),e},[m,f]);if(!t.length)return(0,q.jsx)(`div`,{className:`reports-empty`,children:r});let g=Math.max(1,Math.ceil(h.length/u)),v=Math.min(c,g),y=(v-1)*u,b=h.slice(y,y+u);function x(e){l(1),p(t=>t&&t.key===e?{key:e,dir:t.dir===`asc`?`desc`:`asc`}:{key:e,dir:`desc`})}return(0,q.jsxs)(`div`,{className:`reports-paged`,children:[t.length>5&&(0,q.jsxs)(`label`,{className:`reports-search`,children:[(0,q.jsx)(la,{size:17}),(0,q.jsx)(`input`,{value:o,onChange:e=>{s(e.target.value),l(1)},placeholder:a||`Search…`})]}),(0,q.jsx)(`div`,{className:`reports-table-wrap reports-table-scroll`,children:(0,q.jsxs)(`table`,{className:`reports-table`,children:[(0,q.jsx)(`thead`,{children:(0,q.jsx)(`tr`,{children:e.map(e=>(0,q.jsx)(`th`,{className:e.numeric?`num`:``,children:(0,q.jsxs)(`button`,{type:`button`,onClick:()=>x(e.key),children:[e.label,f?.key===e.key?f.dir===`asc`?(0,q.jsx)(Ir,{size:14}):(0,q.jsx)(Ar,{size:14}):null]})},e.key))})}),(0,q.jsx)(`tbody`,{children:b.length?b.map(t=>(0,q.jsx)(`tr`,{children:e.map(e=>(0,q.jsx)(`td`,{className:e.numeric?`num`:``,children:e.render?e.render(t):t[e.key]},e.key))},n(t))):(0,q.jsx)(`tr`,{children:(0,q.jsx)(`td`,{colSpan:e.length,className:`reports-no-match`,children:`No matching results.`})})})]})}),(0,q.jsxs)(`div`,{className:`reports-pager`,children:[(0,q.jsx)(`span`,{children:h.length?`Showing ${y+1}–${Math.min(y+u,h.length)} of ${h.length}`:`0 results`}),h.length>10&&(0,q.jsxs)(`div`,{className:`reports-pager-controls`,children:[(0,q.jsxs)(`select`,{value:u,onChange:e=>{d(Number(e.target.value)),l(1)},"aria-label":`Rows per page`,children:[(0,q.jsx)(`option`,{value:10,children:`10 / page`}),(0,q.jsx)(`option`,{value:25,children:`25 / page`}),(0,q.jsx)(`option`,{value:50,children:`50 / page`})]}),(0,q.jsx)(`button`,{type:`button`,disabled:v<=1,onClick:()=>l(v-1),"aria-label":`Previous page`,children:(0,q.jsx)(Mr,{size:17})}),(0,q.jsxs)(`strong`,{children:[v,` / `,g]}),(0,q.jsx)(`button`,{type:`button`,disabled:v>=g,onClick:()=>l(v+1),"aria-label":`Next page`,children:(0,q.jsx)(Pr,{size:17})})]})]})]})}function zl(){let e=(0,_.useMemo)(()=>new Date,[]),t=kl(e),n=new Date(e);n.setDate(n.getDate()-29);let[r,i]=(0,_.useState)(kl(n)),[a,o]=(0,_.useState)(t),[s,c]=(0,_.useState)(null),[l,u]=(0,_.useState)(!0),[d,f]=(0,_.useState)(``),[p,m]=(0,_.useState)(`overview`),[h,g]=(0,_.useState)(`30d`),[v,y]=(0,_.useState)(`day`),[b,x]=(0,_.useState)(!1),S=(0,_.useRef)(null),C=(0,_.useRef)(null);async function w(e){let t=e?.from??r,n=e?.to??a;if(!t||!n||t>n)f(`Please select a valid date range.`);else{u(!0),f(``);try{let e=await K(`/reports/summary?from=${encodeURIComponent(t)}&to=${encodeURIComponent(n)}`);c(e),y(Fl(t,n))}catch(e){f(e.message||`Unable to load reports.`)}finally{u(!1)}}}(0,_.useEffect)(()=>{w()},[]),(0,_.useEffect)(()=>{let e=()=>x(window.scrollY>700);return e(),window.addEventListener(`scroll`,e,{passive:!0}),()=>window.removeEventListener(`scroll`,e)},[]);function T(e){let t=Pl(e);g(e),i(t.from),o(t.to),w(t)}let E=(0,_.useMemo)(()=>Ll(s?.daily_sales||[],v),[s,v]),D=Math.max(1,...E.map(e=>e.value)),O=(0,_.useMemo)(()=>{let e=s?.daily_sales||[],t=e.reduce((e,t)=>e+Number(t.order_value||0),0),n=e.reduce((e,t)=>Number(t.order_value||0)>Number(e?.order_value||0)?t:e,null);return{total:t,average:e.length?t/e.length:0,best:n}},[s]);(0,_.useEffect)(()=>{let e=C.current;e&&(e.scrollLeft=e.scrollWidth)},[E,p,s]);function k(){if(!s)return;let e=[[`Vib_Ecom Admin Report`],[`From`,r,`To`,a],[],[`Sales Summary`],[`Metric`,`Value`],[`Total Orders`,s.sales.total_orders],[`Order Value`,s.sales.order_value],[`Collected Revenue`,s.sales.collected_revenue],[`Average Order Value`,s.sales.average_order_value],[`Cancelled Orders`,s.sales.cancelled_orders],[],[`Order Status`,`Orders`],...s.order_statuses.map(e=>[jl(e.status),e.total]),[],[`Payment Method`,`Payment Status`,`Orders`,`Amount`],...s.payments.map(e=>[jl(e.payment_method),jl(e.payment_status),e.total_orders,e.amount]),[],[`Top Products`,`Units Sold`,`Sales Value`],...s.top_products.map(e=>[e.product_name,e.units_sold,e.sales_value]),[],[`Delivery Staff`,`Assigned Orders`,`Delivered`,`Active`],...s.delivery.map(e=>[e.full_name,e.assigned_orders,e.delivered_orders,e.active_orders])];Ml(`vib-ecom-admin-report-${r}-to-${a}.csv`,e)}let A=s?[{id:`overview`,label:`Overview`,icon:wr},{id:`products`,label:`Products`,icon:Hi,count:s.top_products.length},{id:`payments`,label:`Payments & COD`,icon:bi,count:s.payments.length},{id:`delivery`,label:`Delivery`,icon:ja,count:s.delivery.length}]:[];return(0,q.jsxs)(`div`,{className:`reports-page`,children:[(0,q.jsx)(oo,{admin:!0}),(0,q.jsxs)(`main`,{className:`reports-wrap`,children:[(0,q.jsxs)(`header`,{className:`reports-heading`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`span`,{className:`reports-eyebrow`,children:`ADMIN ANALYTICS`}),(0,q.jsx)(`h1`,{children:`Reports Dashboard`}),(0,q.jsx)(`p`,{children:`Monitor sales, orders, products, payments and delivery performance.`})]}),(0,q.jsxs)(`button`,{className:`reports-export`,onClick:k,disabled:!s||l,children:[(0,q.jsx)(ni,{size:17}),` Export CSV`]})]}),(0,q.jsxs)(`section`,{className:`reports-filter`,ref:S,children:[(0,q.jsx)(`div`,{className:`reports-presets`,role:`group`,"aria-label":`Quick date ranges`,children:Nl.map(e=>(0,q.jsx)(`button`,{type:`button`,className:h===e.id?`active`:``,onClick:()=>T(e.id),disabled:l,children:e.label},e.id))}),(0,q.jsxs)(`div`,{className:`reports-filter-row`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`label`,{htmlFor:`report-from`,children:`From date`}),(0,q.jsx)(`input`,{id:`report-from`,type:`date`,value:r,max:a,onChange:e=>{i(e.target.value),g(`custom`)}})]}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`label`,{htmlFor:`report-to`,children:`To date`}),(0,q.jsx)(`input`,{id:`report-to`,type:`date`,value:a,min:r,max:t,onChange:e=>{o(e.target.value),g(`custom`)}})]}),(0,q.jsxs)(`button`,{onClick:()=>w(),disabled:l,children:[(0,q.jsx)(ta,{size:16,className:l?`reports-spin`:``}),l?`Loading...`:`Apply Filters`]})]})]}),d&&(0,q.jsxs)(`div`,{className:`reports-error`,children:[(0,q.jsx)(ka,{size:18}),` `,d]}),l&&!s?(0,q.jsx)(`div`,{className:`reports-loading`,children:`Loading report data from database...`}):s?(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(`section`,{className:`reports-kpis`,children:[(0,q.jsxs)(`article`,{className:`reports-kpi`,children:[(0,q.jsx)(`span`,{className:`reports-kpi-icon red`,children:(0,q.jsx)(bi,{size:21})}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`small`,{children:`Collected Revenue`}),(0,q.jsx)(`strong`,{children:Al(s.sales.collected_revenue)}),(0,q.jsx)(`em`,{children:`Orders marked as paid`})]})]}),(0,q.jsxs)(`article`,{className:`reports-kpi`,children:[(0,q.jsx)(`span`,{className:`reports-kpi-icon purple`,children:(0,q.jsx)(Da,{size:21})}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`small`,{children:`Order Value`}),(0,q.jsx)(`strong`,{children:Al(s.sales.order_value)}),(0,q.jsx)(`em`,{children:`Excludes cancelled orders`})]})]}),(0,q.jsxs)(`article`,{className:`reports-kpi`,children:[(0,q.jsx)(`span`,{className:`reports-kpi-icon blue`,children:(0,q.jsx)(ha,{size:21})}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`small`,{children:`Total Orders`}),(0,q.jsx)(`strong`,{children:s.sales.total_orders}),(0,q.jsxs)(`em`,{children:[s.sales.cancelled_orders,` cancelled`]})]})]}),(0,q.jsxs)(`article`,{className:`reports-kpi`,children:[(0,q.jsx)(`span`,{className:`reports-kpi-icon green`,children:(0,q.jsx)(Hi,{size:21})}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`small`,{children:`Average Order Value`}),(0,q.jsx)(`strong`,{children:Al(s.sales.average_order_value)}),(0,q.jsx)(`em`,{children:`Non-cancelled orders`})]})]})]}),(0,q.jsxs)(`nav`,{className:`reports-tabs`,"aria-label":`Report sections`,children:[(0,q.jsx)(`div`,{className:`reports-tablist`,role:`tablist`,children:A.map(e=>{let t=e.icon;return(0,q.jsxs)(`button`,{type:`button`,role:`tab`,"aria-selected":p===e.id,className:p===e.id?`active`:``,onClick:()=>m(e.id),children:[(0,q.jsx)(t,{size:17}),e.label,e.count!=null&&(0,q.jsx)(`em`,{children:e.count})]},e.id)})}),(0,q.jsxs)(`button`,{type:`button`,className:`reports-range-chip`,onClick:()=>S.current?.scrollIntoView({behavior:`smooth`,block:`center`}),title:`Change date range`,children:[(0,q.jsx)(Sr,{size:16}),Il(r),` – `,Il(a),(0,q.jsx)(`span`,{children:`Change`})]})]}),p===`overview`&&(0,q.jsxs)(`section`,{className:`reports-grid reports-grid-main`,children:[(0,q.jsxs)(`article`,{className:`reports-card reports-wide`,children:[(0,q.jsxs)(`div`,{className:`reports-card-head`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`h2`,{children:`Sales overview`}),(0,q.jsx)(`p`,{children:`Order value by order date`})]}),(0,q.jsxs)(`span`,{className:`reports-period`,children:[r,` – `,a]})]}),s.daily_sales.length>0&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(`div`,{className:`reports-mini-stats`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`span`,{children:`Total in range`}),(0,q.jsx)(`strong`,{children:Al(O.total)})]}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`span`,{children:`Average / active day`}),(0,q.jsx)(`strong`,{children:Al(O.average)})]}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`span`,{children:`Best day`}),(0,q.jsx)(`strong`,{children:Al(O.best?.order_value)}),(0,q.jsx)(`small`,{children:O.best?Il(O.best.date):``})]})]}),(0,q.jsx)(`div`,{className:`reports-segment`,role:`group`,"aria-label":`Group chart by`,children:Object.entries({day:`Daily`,week:`Weekly`,month:`Monthly`}).map(([e,t])=>(0,q.jsx)(`button`,{type:`button`,className:v===e?`active`:``,onClick:()=>y(e),children:t},e))})]}),E.length?(0,q.jsx)(`div`,{className:`reports-chart`,ref:C,children:E.map(e=>{let t=Math.max(4,e.value/D*100);return(0,q.jsxs)(`div`,{className:`reports-chart-col`,title:`${e.title}: ${Al(e.value)}`,children:[(0,q.jsx)(`div`,{className:`reports-chart-value`,children:Al(e.value)}),(0,q.jsx)(`div`,{className:`reports-bar-track`,children:(0,q.jsx)(`div`,{className:`reports-bar`,style:{height:`${t}%`}})}),(0,q.jsx)(`span`,{children:e.label})]},e.key)})}):(0,q.jsx)(`div`,{className:`reports-empty`,children:`No orders found for this date range.`}),(0,q.jsxs)(`div`,{className:`reports-chart-legend`,children:[(0,q.jsx)(`i`,{}),` Order value (excluding cancelled orders)`,E.length>12?` · scroll sideways for more`:``]})]}),(0,q.jsxs)(`article`,{className:`reports-card`,children:[(0,q.jsx)(`div`,{className:`reports-card-head`,children:(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`h2`,{children:`Order status`}),(0,q.jsx)(`p`,{children:`Order count by current status`})]})}),(0,q.jsx)(`div`,{className:`reports-status-list`,children:s.order_statuses.length?s.order_statuses.map(e=>(0,q.jsxs)(`div`,{className:`reports-status-row`,children:[(0,q.jsx)(`span`,{children:jl(e.status)}),(0,q.jsx)(`strong`,{children:e.total})]},e.status)):(0,q.jsx)(`div`,{className:`reports-empty`,children:`No order data available.`})})]})]}),p===`products`&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(`section`,{className:`reports-card reports-section-gap`,children:[(0,q.jsx)(`div`,{className:`reports-card-head`,children:(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`h2`,{children:`Product inventory`}),(0,q.jsx)(`p`,{children:`Current catalogue and stock status`})]})}),(0,q.jsxs)(`div`,{className:`reports-inventory-grid reports-inventory-wide`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`strong`,{children:s.products.total}),(0,q.jsx)(`span`,{children:`Total products`})]}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`strong`,{children:s.products.published}),(0,q.jsx)(`span`,{children:`Published`})]}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`strong`,{children:s.products.unpublished}),(0,q.jsx)(`span`,{children:`Unpublished`})]}),(0,q.jsxs)(`div`,{className:`warning`,children:[(0,q.jsx)(`strong`,{children:s.products.low_stock}),(0,q.jsx)(`span`,{children:`Low stock (1–5)`})]}),(0,q.jsxs)(`div`,{className:`danger`,children:[(0,q.jsx)(`strong`,{children:s.products.out_of_stock}),(0,q.jsx)(`span`,{children:`Out of stock`})]})]}),(0,q.jsx)(`p`,{className:`reports-note`,children:`Inventory counts show the current product catalogue, not only products changed during the selected period.`})]}),(0,q.jsxs)(`section`,{className:`reports-card`,children:[(0,q.jsx)(`div`,{className:`reports-card-head`,children:(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`h2`,{children:`Top-selling products`}),(0,q.jsx)(`p`,{children:`Based on non-cancelled order items · click a column to sort`})]})}),(0,q.jsx)(Rl,{rows:s.top_products,rowKey:e=>`${e.product_id}-${e.product_name}`,emptyText:`No product sales found for this period.`,searchPlaceholder:`Search products…`,defaultSort:{key:`sales_value`,dir:`desc`},columns:[{key:`product_name`,label:`Product`},{key:`units_sold`,label:`Units sold`,numeric:!0},{key:`sales_value`,label:`Sales value`,numeric:!0,render:e=>Al(e.sales_value),text:e=>Al(e.sales_value)}]})]})]}),p===`payments`&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(`section`,{className:`reports-card reports-section-gap`,children:[(0,q.jsx)(`div`,{className:`reports-card-head`,children:(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`h2`,{children:`COD collections`}),(0,q.jsx)(`p`,{children:`Collection verification summary`})]})}),(0,q.jsxs)(`div`,{className:`reports-cod-summary reports-cod-row`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`span`,{children:`Verified amount`}),(0,q.jsx)(`strong`,{children:Al(s.cod_collections.verified_amount)})]}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`span`,{children:`Pending amount`}),(0,q.jsx)(`strong`,{children:Al(s.cod_collections.pending_amount)})]}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`span`,{children:`Pending verifications`}),(0,q.jsx)(`strong`,{children:s.cod_collections.pending_verifications})]})]})]}),(0,q.jsxs)(`section`,{className:`reports-card`,children:[(0,q.jsx)(`div`,{className:`reports-card-head`,children:(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`h2`,{children:`Payment summary`}),(0,q.jsx)(`p`,{children:`Payment method and payment status breakdown`})]})}),(0,q.jsx)(Rl,{rows:s.payments,rowKey:e=>`${e.payment_method}-${e.payment_status}`,emptyText:`No payment records found.`,searchPlaceholder:`Search payments…`,defaultSort:{key:`amount`,dir:`desc`},columns:[{key:`payment_method`,label:`Method`,render:e=>jl(e.payment_method),text:e=>jl(e.payment_method)},{key:`payment_status`,label:`Payment status`,render:e=>jl(e.payment_status),text:e=>jl(e.payment_status)},{key:`total_orders`,label:`Orders`,numeric:!0},{key:`amount`,label:`Amount`,numeric:!0,render:e=>Al(e.amount),text:e=>Al(e.amount)}]})]})]}),p===`delivery`&&(0,q.jsxs)(`section`,{className:`reports-card`,children:[(0,q.jsxs)(`div`,{className:`reports-card-head`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`h2`,{children:`Delivery performance`}),(0,q.jsx)(`p`,{children:`Orders assigned during selected period · click a column to sort`})]}),(0,q.jsx)(ja,{size:22})]}),(0,q.jsx)(Rl,{rows:s.delivery,rowKey:e=>e.staff_id,emptyText:`No delivery staff records found.`,searchPlaceholder:`Search delivery staff…`,defaultSort:{key:`assigned_orders`,dir:`desc`},columns:[{key:`full_name`,label:`Staff`},{key:`assigned_orders`,label:`Assigned`,numeric:!0},{key:`delivered_orders`,label:`Delivered`,numeric:!0},{key:`active_orders`,label:`Active`,numeric:!0}]})]})]}):null]}),b&&(0,q.jsx)(`button`,{type:`button`,className:`reports-top`,onClick:()=>window.scrollTo({top:0,behavior:`smooth`}),"aria-label":`Back to top`,children:(0,q.jsx)(ir,{size:20})})]})}var Bl=[25,50,75,100],Vl={module:``,action:``,actor_type:``,entity_type:``,entity_id:``,from:``,to:``,search:``},Hl={module:`Module`,action:`Action`,actor_type:`Actor`,entity_type:`Record type`,entity_id:`Record ID`,from:`From`,to:`To`,search:`Search`},Ul=e=>{if(e==null||e===``)return`—`;try{return JSON.stringify(typeof e==`string`?JSON.parse(e):e,null,2)}catch{return String(e)}},Wl=e=>e?new Date(e).toLocaleString(`en-IN`,{dateStyle:`medium`,timeStyle:`short`}):`—`,Gl=e=>e?new Date(e).toLocaleDateString(`en-IN`,{dateStyle:`medium`}):`—`,Kl=e=>e?new Date(e).toLocaleTimeString(`en-IN`,{timeStyle:`short`}):``,ql=(e=``)=>String(e??``).replaceAll(`_`,` `).replace(/\b\w/g,e=>e.toUpperCase()),Jl=e=>String(e||`System`).trim().split(/\s+/).slice(0,2).map(e=>e[0]).join(``).toUpperCase(),Yl=e=>{if(e==null||e===``)return null;if(typeof e==`object`)return e;try{return JSON.parse(e)}catch{return e}},Xl=e=>({id:`Record ID`,order_number:`Order number`,customer_id:`Customer ID`,subtotal:`Subtotal`,shipping_charge:`Shipping charge`,total_amount:`Total amount`,shipping_status:`Shipping status`,quote_response:`Quote response`,order_status:`Order status`,payment_method:`Payment method`,payment_status:`Payment status`,cancellation_reason:`Cancellation reason`,product_name:`Product`,product_id:`Product ID`,quantity:`Quantity`,stock:`Available stock`,price:`Price`,assigned_to:`Assigned delivery staff`,delivery_status:`Delivery status`,refund_status:`Refund status`,return_status:`Return status`,created_at:`Created on`,updated_at:`Last updated`})[e]||ql(e),Zl=(e,t=``)=>e==null||e===``?`Not set`:typeof e==`boolean`?e?`Yes`:`No`:Array.isArray(e)?e.length?`${e.length} item(s)`:`None`:typeof e==`object`?`Detailed information`:/amount|subtotal|shipping_charge|price|total/i.test(t)&&!Number.isNaN(Number(e))?`₹${Number(e).toLocaleString(`en-IN`,{minimumFractionDigits:2,maximumFractionDigits:2})}`:ql(String(e)),Ql=e=>{let t=Yl(e);return!t||typeof t!=`object`||Array.isArray(t)?[]:Object.entries(t).filter(([e])=>!/password|token|secret|cookie|otp|hash/i.test(e))},$l=e=>/view|read|access|download/i.test(String(e?.action||``)),eu=(e=``)=>{let t=String(e).toLowerCase();return/delete|remove|cancel|reject|fail|block/.test(t)?`red`:/create|add|approve|complete|deliver/.test(t)?`green`:/update|edit|change|assign/.test(t)?`blue`:/login|logout|auth|password/.test(t)?`violet`:`amber`},tu=`
.al { max-width:1440px; margin:0 auto; padding:28px 24px 56px; color:#3b1f23; }
.al *, .al-overlay * { box-sizing:border-box; }
.al-hero { position:relative; overflow:hidden; background:linear-gradient(120deg,#ef2b3d 0%,#b81425 55%,#6f0c16 100%); color:#fff; border-radius:24px; padding:28px 30px; margin-bottom:20px; box-shadow:0 18px 40px #a20f1b33; display:flex; justify-content:space-between; align-items:center; gap:20px; flex-wrap:wrap; }
.al-hero::before, .al-hero::after { content:""; position:absolute; border-radius:50%; background:#ffffff14; }
.al-hero::before { width:260px; height:260px; right:-60px; top:-130px; }
.al-hero::after { width:160px; height:160px; right:180px; bottom:-110px; }
.al-title { display:flex; align-items:center; gap:16px; position:relative; z-index:1; }
.al-logo { width:56px; height:56px; border-radius:16px; background:#ffffff24; border:1px solid #ffffff40; display:grid; place-items:center; flex:none; }
.al-title h1 { margin:4px 0; font-size:30px; letter-spacing:-.5px; }
.al-stats { display:flex; gap:12px; position:relative; z-index:1; flex-wrap:wrap; }
.al-stat { background:#ffffff1f; border:1px solid #ffffff33; border-radius:14px; padding:11px 18px; min-width:112px; }
.al-stat b { display:block; font-size:22px; }
.al-stat span { font-size:11px; opacity:.85; text-transform:uppercase; letter-spacing:1px; }
.al-card { background:#fff; border:1px solid #f0e0e3; border-radius:20px; box-shadow:0 8px 28px #5a101a0d; margin-bottom:18px; }
.al-filters { padding:20px; }
.al-head { display:flex; align-items:center; gap:8px; font-weight:800; margin-bottom:14px; }
.al-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(160px,1fr)); gap:14px; align-items:end; }
.al-grid label { display:block; font-size:11px; font-weight:800; letter-spacing:.6px; text-transform:uppercase; color:#8a686d; margin-bottom:6px; }
.al-input { width:100%; min-width:0; height:44px; border:1px solid #eadadd; border-radius:12px; padding:0 12px; background:#fffbfb; color:#3b1f23; font:inherit; font-size:14px; transition:border-color .15s, box-shadow .15s; }
.al-input:focus { outline:none; border-color:#e11d2e; background:#fff; box-shadow:0 0 0 4px #e11d2e1a; }
.al-btn { height:44px; display:inline-flex; align-items:center; justify-content:center; gap:7px; border:1px solid #eadadd; border-radius:12px; padding:0 15px; background:#fff; color:#5d3a40; font:inherit; font-size:14px; font-weight:700; cursor:pointer; transition:transform .15s, box-shadow .15s, background .15s; }
.al-btn:hover:not(:disabled) { transform:translateY(-1px); background:#fff5f6; box-shadow:0 6px 14px #5a101a14; }
.al-btn:disabled { opacity:.45; cursor:not-allowed; }
.al-btn.primary, .al-btn.primary:hover:not(:disabled) { flex:1; border:0; color:#fff; background:linear-gradient(120deg,#e8243a,#a81221); box-shadow:0 8px 18px #c5152933; }
.al button:focus-visible, .al-overlay button:focus-visible { outline:3px solid #e11d2e66; outline-offset:2px; }
.al-chips { display:flex; flex-wrap:wrap; gap:8px; margin-top:14px; font-size:12px; color:#80666a; align-items:center; }
.al-chip { display:inline-flex; align-items:center; gap:6px; border:1px solid #f6cdd1; background:#fff0f1; color:#a71927; border-radius:30px; padding:5px 10px; font-weight:700; cursor:pointer; }
.al-toolbar { display:flex; justify-content:space-between; align-items:center; gap:12px; padding:18px 20px; border-bottom:1px solid #f3e6e8; }
.al-muted { color:#8a686d; font-size:12px; margin-top:3px; }
.al-table { width:100%; border-collapse:collapse; min-width:900px; }
.al-table th { background:#fff8f8; text-align:left; color:#8a686d; font-size:11px; letter-spacing:.8px; text-transform:uppercase; padding:12px 16px; }
.al-table td { padding:15px 16px; border-top:1px solid #f5ebec; vertical-align:middle; font-size:13px; }
.al-row { cursor:pointer; transition:background .15s; }
.al-row:hover { background:#fff7f8; }
.al-person { display:flex; align-items:center; gap:10px; }
.al-avatar { width:36px; height:36px; flex:none; border-radius:50%; display:grid; place-items:center; font-size:12px; font-weight:800; color:#a71927; background:linear-gradient(135deg,#ffe3e6,#ffc9ce); }
.al-badge { display:inline-flex; align-items:center; gap:6px; padding:5px 11px; border-radius:30px; font-size:11px; font-weight:800; white-space:nowrap; }
.al-badge::before { content:""; width:6px; height:6px; border-radius:50%; background:currentColor; }
.al-badge.red { background:#ffffff; color:#b01828; }
.al-badge.green { background:#e7f7ee; color:#157347; }
.al-badge.blue { background:#e9f1ff; color:#1d5bbf; }
.al-badge.violet { background:#f1ecff; color:#6236c9; }
.al-badge.amber { background:#fff4df; color:#99620a; }
.al-empty { padding:56px 20px; text-align:center; color:#8a686d; }
.al-empty h3 { margin:12px 0 6px; color:#512d32; }
.al-skel { height:44px; margin:12px 16px; border-radius:12px; background:linear-gradient(90deg,#fbf1f2 25%,#f4e3e5 50%,#fbf1f2 75%); background-size:200% 100%; animation:al-shine 1.2s linear infinite; }
.al-spin { animation:al-rotate .9s linear infinite; }
.al-error { display:flex; align-items:center; gap:10px; margin:16px; padding:13px 15px; background:#fff0f1; border:1px solid #f6cdd1; color:#9b1724; border-radius:12px; }
.al-pages { display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; padding:14px 20px; border-top:1px solid #f3e6e8; color:#80666a; font-size:13px; }
.al-size { display:flex; align-items:center; gap:8px; }
.al-size select { width:auto; height:40px; }
.al-overlay { position:fixed; inset:0; z-index:100; background:#2410137a; backdrop-filter:blur(4px); display:flex; justify-content:flex-end; color:#3b1f23; }
.al-drawer { width:min(620px,100%); height:100%; overflow:auto; background:#fff; box-shadow:-20px 0 60px #0004; animation:al-slide .25s ease-out; }
.al-drawer-head { position:sticky; top:0; display:flex; justify-content:space-between; align-items:flex-start; gap:12px; padding:22px 24px; color:#fff; background:linear-gradient(120deg,#df1e30,#8e101b); }
.al-drawer-body { padding:22px 24px 36px; }
.al-facts { display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:12px; margin:18px 0; }
.al-fact { background:#fff8f8; border:1px solid #f3e3e5; border-radius:14px; padding:13px; }
.al-pre { white-space:pre-wrap; overflow-wrap:anywhere; background:#2b1519; color:#ffe9ec; border-radius:14px; padding:15px; font-size:12px; line-height:1.6; margin:8px 0 0; }
.al-section { margin-top:22px; }
.al-section-title { display:flex; align-items:center; justify-content:space-between; gap:12px; margin-bottom:10px; }
.al-section-title strong { font-size:16px; }
.al-section-help { color:#8a686d; font-size:12px; margin-top:3px; }
.al-change-list { display:grid; gap:10px; }
.al-change { border:1px solid #f0e0e3; border-radius:14px; padding:13px 14px; background:#fff; }
.al-change-name { font-weight:800; margin-bottom:9px; }
.al-change-values { display:grid; grid-template-columns:1fr 1fr; gap:10px; }
.al-change-value { min-width:0; padding:10px; border-radius:10px; background:#fff8f8; }
.al-change-value small { display:block; color:#8a686d; margin-bottom:4px; }
.al-change-value b { display:block; overflow-wrap:anywhere; font-size:13px; }
.al-snapshot { display:grid; grid-template-columns:repeat(auto-fit,minmax(180px,1fr)); gap:9px; }
.al-snapshot-item { min-width:0; padding:11px 12px; background:#fff8f8; border:1px solid #f3e3e5; border-radius:12px; }
.al-snapshot-item small { display:block; color:#8a686d; margin-bottom:4px; }
.al-snapshot-item b { display:block; overflow-wrap:anywhere; font-size:13px; }
.al-tech { margin-top:20px; border:1px solid #eee1e3; border-radius:14px; padding:13px 15px; }
.al-tech summary { cursor:pointer; font-weight:800; }
.al-tech-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(190px,1fr)); gap:10px; margin-top:13px; }
.al-tech-item small { display:block; color:#8a686d; margin-bottom:3px; }
.al-tech-item b { display:block; overflow-wrap:anywhere; font-size:12px; }
.al-raw { margin-top:12px; }
.al-raw summary { cursor:pointer; color:#80666a; font-size:12px; font-weight:700; }
@media (max-width:480px) { .al-change-values { grid-template-columns:1fr; } .al-drawer-head { padding:18px; } .al-drawer-body { padding:18px 16px 30px; } }

@keyframes al-shine { to { background-position:-200% 0; } }
@keyframes al-rotate { to { transform:rotate(360deg); } }
@keyframes al-slide { from { transform:translateX(40px); opacity:0; } }
@media (max-width:720px) {
  .al { padding:16px 12px 40px; }
  .al-hero { padding:22px 18px; }
  .al-table { min-width:0; }
  .al-table thead { display:none; }
  .al-table, .al-table tbody, .al-table tr, .al-table td { display:block; width:100%; }
  .al-table tr { border-top:1px solid #f0e0e3; padding:10px 0; }
  .al-table tr:focus-visible { outline:3px solid #e11d2e66; outline-offset:2px; }
  .al-table td { border:0; padding:6px 16px; }
}
@media (prefers-reduced-motion:reduce) { .al *, .al-overlay * { animation:none !important; transition:none !important; } }
`;function nu(){let[e,t]=(0,_.useState)(Vl),[n,r]=(0,_.useState)(Vl),[i,a]=(0,_.useState)(1),[o,s]=(0,_.useState)(25),[c,l]=(0,_.useState)({logs:[],total:0,pages:1,modules:[],actions:[]}),[u,d]=(0,_.useState)(!0),[f,p]=(0,_.useState)(``),[m,h]=(0,_.useState)(null),g=(0,_.useRef)(0),v=(0,_.useCallback)(async()=>{let e=++g.current;d(!0),p(``);try{let t=new URLSearchParams({page:String(i),limit:String(o)});Object.entries(n).forEach(([e,n])=>{n&&t.set(e,n)});let r=await K(`/admin/audit-logs?${t.toString()}`,{cache:`no-store`});if(e!==g.current)return;let a=r?.pagination||{};l({logs:Array.isArray(r?.logs)?r.logs:[],total:Number(r?.total??a.total??0),pages:Math.max(1,Number(r?.pages??a.totalPages??1)||1),modules:Array.isArray(r?.modules)?r.modules:[],actions:Array.isArray(r?.actions)?r.actions:[]})}catch(t){e===g.current&&p(t.message||`Could not load audit logs.`)}finally{e===g.current&&d(!1)}},[n,i,o]);(0,_.useEffect)(()=>{v()},[v]),(0,_.useEffect)(()=>{if(!m)return;let e=e=>{e.key===`Escape`&&h(null)};return window.addEventListener(`keydown`,e),()=>window.removeEventListener(`keydown`,e)},[m]);let y=t=>{t.preventDefault(),e.from&&e.to&&e.from>e.to?p(`The From date must be earlier than or equal to the To date.`):(a(1),r({...e}))},b=()=>{t({...Vl}),r({...Vl}),a(1),h(null)},x=(e,n)=>t(t=>({...t,[e]:n})),S=e=>{x(e,``),r(t=>({...t,[e]:``})),a(1)},C=Object.entries(n).filter(([,e])=>e),w=Math.max(1,c.pages);return(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(`style`,{children:tu}),(0,q.jsx)(oo,{admin:!0}),(0,q.jsxs)(`main`,{className:`al`,children:[(0,q.jsxs)(`section`,{className:`al-hero`,children:[(0,q.jsxs)(`div`,{className:`al-title`,children:[(0,q.jsx)(`div`,{className:`al-logo`,children:(0,q.jsx)(ra,{size:28})}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`div`,{style:{fontSize:11,fontWeight:800,letterSpacing:2,opacity:.85},children:`ADMINISTRATION`}),(0,q.jsx)(`h1`,{children:`Audit Logs`}),(0,q.jsx)(`div`,{style:{opacity:.9},children:`A central record of activity across your store.`})]})]}),(0,q.jsxs)(`div`,{className:`al-stats`,children:[(0,q.jsxs)(`div`,{className:`al-stat`,children:[(0,q.jsx)(`b`,{children:c.total.toLocaleString(`en-IN`)}),(0,q.jsx)(`span`,{children:`Records`})]}),(0,q.jsxs)(`div`,{className:`al-stat`,children:[(0,q.jsx)(`b`,{children:c.modules.length}),(0,q.jsx)(`span`,{children:`Modules`})]}),(0,q.jsxs)(`div`,{className:`al-stat`,children:[(0,q.jsx)(`b`,{children:c.actions.length}),(0,q.jsx)(`span`,{children:`Action types`})]})]})]}),(0,q.jsxs)(`section`,{className:`al-card al-filters`,children:[(0,q.jsxs)(`div`,{className:`al-head`,children:[(0,q.jsx)(ya,{size:17,color:`#d91f30`}),` Filters`]}),(0,q.jsxs)(`form`,{onSubmit:y,className:`al-grid`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`label`,{htmlFor:`al-module`,children:`Module`}),(0,q.jsxs)(`select`,{id:`al-module`,className:`al-input`,value:e.module,onChange:e=>x(`module`,e.target.value),children:[(0,q.jsx)(`option`,{value:``,children:`All modules`}),c.modules.map(e=>(0,q.jsx)(`option`,{value:e,children:ql(e)},e))]})]}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`label`,{htmlFor:`al-action`,children:`Action`}),(0,q.jsxs)(`select`,{id:`al-action`,className:`al-input`,value:e.action,onChange:e=>x(`action`,e.target.value),children:[(0,q.jsx)(`option`,{value:``,children:`All actions`}),c.actions.map(e=>(0,q.jsx)(`option`,{value:e,children:ql(e)},e))]})]}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`label`,{htmlFor:`al-actor`,children:`Actor type`}),(0,q.jsxs)(`select`,{id:`al-actor`,className:`al-input`,value:e.actor_type,onChange:e=>x(`actor_type`,e.target.value),children:[(0,q.jsx)(`option`,{value:``,children:`Everyone`}),(0,q.jsx)(`option`,{value:`admin`,children:`Admin`}),(0,q.jsx)(`option`,{value:`customer`,children:`Customer`}),(0,q.jsx)(`option`,{value:`delivery`,children:`Delivery staff`}),(0,q.jsx)(`option`,{value:`system`,children:`System`})]})]}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`label`,{htmlFor:`al-entity-type`,children:`Record type`}),(0,q.jsx)(`input`,{id:`al-entity-type`,className:`al-input`,placeholder:`e.g. order, product, refund`,value:e.entity_type,onChange:e=>x(`entity_type`,e.target.value)})]}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`label`,{htmlFor:`al-entity-id`,children:`Record ID`}),(0,q.jsx)(`input`,{id:`al-entity-id`,className:`al-input`,inputMode:`numeric`,placeholder:`Enter record ID`,value:e.entity_id,onChange:e=>x(`entity_id`,e.target.value)})]}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`label`,{htmlFor:`al-from`,children:`From`}),(0,q.jsx)(`input`,{id:`al-from`,className:`al-input`,type:`date`,value:e.from,max:e.to||void 0,onChange:e=>x(`from`,e.target.value)})]}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`label`,{htmlFor:`al-to`,children:`To`}),(0,q.jsx)(`input`,{id:`al-to`,className:`al-input`,type:`date`,value:e.to,min:e.from||void 0,onChange:e=>x(`to`,e.target.value)})]}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`label`,{htmlFor:`al-search`,children:`Search`}),(0,q.jsx)(`input`,{id:`al-search`,className:`al-input`,placeholder:`Record, actor, description...`,value:e.search,onChange:e=>x(`search`,e.target.value)})]}),(0,q.jsxs)(`div`,{style:{display:`flex`,gap:8},children:[(0,q.jsxs)(`button`,{type:`submit`,className:`al-btn primary`,children:[(0,q.jsx)(la,{size:16}),` Filter`]}),(0,q.jsx)(`button`,{type:`button`,className:`al-btn`,onClick:b,title:`Clear filters`,"aria-label":`Clear filters`,children:(0,q.jsx)(Za,{size:17})})]})]}),(0,q.jsx)(`div`,{className:`al-chips`,children:C.length?C.map(([e,t])=>(0,q.jsxs)(`button`,{type:`button`,className:`al-chip`,onClick:()=>S(e),title:`Remove filter`,children:[Hl[e],`: `,[`module`,`action`,`actor_type`].includes(e)?ql(t):t,(0,q.jsx)(Za,{size:13})]},e)):(0,q.jsx)(`span`,{children:`Filter choices are based on all recorded audit activity.`})})]}),(0,q.jsxs)(`section`,{className:`al-card`,style:{overflow:`hidden`},children:[(0,q.jsxs)(`div`,{className:`al-toolbar`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`strong`,{style:{fontSize:16},children:`All activity`}),(0,q.jsxs)(`div`,{className:`al-muted`,children:[c.total.toLocaleString(`en-IN`),` records found`]})]}),(0,q.jsxs)(`button`,{type:`button`,className:`al-btn`,onClick:v,disabled:u,children:[(0,q.jsx)(ta,{size:15,className:u?`al-spin`:``}),` Refresh`]})]}),f&&(0,q.jsxs)(`div`,{className:`al-error`,role:`alert`,children:[(0,q.jsx)(Br,{size:18}),f]}),u?(0,q.jsx)(`div`,{"aria-label":`Loading audit logs`,style:{padding:`6px 0`},children:[1,2,3,4,5].map(e=>(0,q.jsx)(`div`,{className:`al-skel`},e))}):c.logs.length?(0,q.jsx)(`div`,{style:{overflowX:`auto`},children:(0,q.jsxs)(`table`,{className:`al-table`,children:[(0,q.jsx)(`thead`,{children:(0,q.jsxs)(`tr`,{children:[(0,q.jsx)(`th`,{children:`Date & time`}),(0,q.jsx)(`th`,{children:`Performed by`}),(0,q.jsx)(`th`,{children:`Action`}),(0,q.jsx)(`th`,{children:`Module / record`}),(0,q.jsx)(`th`,{children:`Description`}),(0,q.jsx)(`th`,{})]})}),(0,q.jsx)(`tbody`,{children:c.logs.map(e=>(0,q.jsxs)(`tr`,{className:`al-row`,tabIndex:0,onClick:()=>h(e),onKeyDown:t=>{(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),h(e))},children:[(0,q.jsxs)(`td`,{style:{whiteSpace:`nowrap`},children:[(0,q.jsx)(`strong`,{children:Gl(e.created_at)}),(0,q.jsx)(`div`,{className:`al-muted`,children:Kl(e.created_at)})]}),(0,q.jsx)(`td`,{children:(0,q.jsxs)(`div`,{className:`al-person`,children:[(0,q.jsx)(`div`,{className:`al-avatar`,children:Jl(e.actor_name)}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`strong`,{children:e.actor_name||`System`}),(0,q.jsx)(`div`,{className:`al-muted`,children:ql(e.actor_type||`system`)})]})]})}),(0,q.jsx)(`td`,{children:(0,q.jsx)(`span`,{className:`al-badge ${eu(e.action)}`,children:ql(e.action)})}),(0,q.jsxs)(`td`,{children:[(0,q.jsx)(`strong`,{children:ql(e.module)}),(0,q.jsxs)(`div`,{className:`al-muted`,children:[e.entity_type,` · #`,e.entity_id,e.entity_label?` · ${e.entity_label}`:``]})]}),(0,q.jsx)(`td`,{style:{maxWidth:360,lineHeight:1.5},children:e.description||`—`}),(0,q.jsx)(`td`,{children:(0,q.jsxs)(`button`,{type:`button`,className:`al-btn`,style:{height:36},onClick:t=>{t.stopPropagation(),h(e)},children:[(0,q.jsx)(oi,{size:15}),` View`]})})]},e.id))})]})}):(0,q.jsxs)(`div`,{className:`al-empty`,children:[(0,q.jsx)(ra,{size:36}),(0,q.jsx)(`h3`,{children:`No audit records found`}),(0,q.jsx)(`div`,{children:`No records match the current filters.`})]}),(0,q.jsxs)(`div`,{className:`al-pages`,children:[(0,q.jsxs)(`div`,{className:`al-size`,children:[(0,q.jsx)(`label`,{htmlFor:`al-limit`,children:`Logs per page`}),(0,q.jsx)(`select`,{id:`al-limit`,className:`al-input`,value:o,onChange:e=>{s(Number(e.target.value)),a(1)},children:Bl.map(e=>(0,q.jsx)(`option`,{value:e,children:e},e))})]}),(0,q.jsxs)(`span`,{children:[`Page `,(0,q.jsx)(`strong`,{children:i}),` of `,(0,q.jsx)(`strong`,{children:w})]}),(0,q.jsxs)(`div`,{style:{display:`flex`,gap:8},children:[(0,q.jsx)(`button`,{type:`button`,className:`al-btn`,"aria-label":`Previous page`,disabled:i<=1||u,onClick:()=>a(e=>e-1),children:(0,q.jsx)(Mr,{size:17})}),(0,q.jsx)(`button`,{type:`button`,className:`al-btn`,"aria-label":`Next page`,disabled:i>=c.pages||u,onClick:()=>a(e=>e+1),children:(0,q.jsx)(Pr,{size:17})})]})]})]})]}),m&&(0,q.jsx)(`div`,{className:`al-overlay`,onClick:()=>h(null),children:(0,q.jsxs)(`section`,{className:`al-drawer`,role:`dialog`,"aria-modal":`true`,"aria-label":`Audit entry ${m.id}`,onClick:e=>e.stopPropagation(),children:[(0,q.jsxs)(`div`,{className:`al-drawer-head`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsxs)(`div`,{style:{fontSize:11,fontWeight:800,letterSpacing:1.5,opacity:.85},children:[`AUDIT ENTRY #`,m.id]}),(0,q.jsxs)(`h2`,{style:{margin:`6px 0 0`,fontSize:20},children:[ql(m.module),` / `,m.entity_type,` #`,m.entity_id]})]}),(0,q.jsx)(`button`,{type:`button`,className:`al-btn`,"aria-label":`Close`,onClick:()=>h(null),children:(0,q.jsx)(Za,{size:18})})]}),(0,q.jsxs)(`div`,{className:`al-drawer-body`,children:[(0,q.jsx)(`span`,{className:`al-badge ${eu(m.action)}`,children:ql(m.action)}),(0,q.jsx)(`p`,{style:{lineHeight:1.6,fontSize:16,margin:`12px 0 18px`},children:m.description||`This activity was recorded for ${m.entity_type||`this record`}.`}),(0,q.jsxs)(`div`,{className:`al-facts`,children:[(0,q.jsxs)(`div`,{className:`al-fact`,children:[(0,q.jsx)(`div`,{className:`al-muted`,children:`Performed by`}),(0,q.jsx)(`strong`,{children:m.actor_name||`System`}),(0,q.jsx)(`div`,{className:`al-muted`,children:ql(m.actor_type||`system`)})]}),(0,q.jsxs)(`div`,{className:`al-fact`,children:[(0,q.jsx)(`div`,{className:`al-muted`,children:`Date and time`}),(0,q.jsx)(`strong`,{children:Wl(m.created_at)})]}),(0,q.jsxs)(`div`,{className:`al-fact`,children:[(0,q.jsx)(`div`,{className:`al-muted`,children:`Record`}),(0,q.jsx)(`strong`,{children:m.entity_label||`${ql(m.entity_type)} #${m.entity_id}`}),(0,q.jsxs)(`div`,{className:`al-muted`,children:[ql(m.module),` · ID `,m.entity_id??`—`]})]})]}),(()=>{let e=Ql(m.old_values),t=Ql(m.new_values),n=Object.fromEntries(e),r=Object.fromEntries(t),i=[...new Set([...Object.keys(n),...Object.keys(r)])].filter(e=>JSON.stringify(n[e])!==JSON.stringify(r[e])),a=$l(m),o=a?e:[];return(0,q.jsxs)(q.Fragment,{children:[a?(0,q.jsxs)(`section`,{className:`al-section`,children:[(0,q.jsx)(`div`,{className:`al-section-title`,children:(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`strong`,{children:`Information viewed`}),(0,q.jsx)(`div`,{className:`al-section-help`,children:`A readable snapshot of the record at the time it was opened.`})]})}),o.length?(0,q.jsx)(`div`,{className:`al-snapshot`,children:o.map(([e,t])=>(0,q.jsxs)(`div`,{className:`al-snapshot-item`,children:[(0,q.jsx)(`small`,{children:Xl(e)}),(0,q.jsx)(`b`,{children:Zl(t,e)})]},e))}):(0,q.jsx)(`p`,{className:`al-section-help`,children:`No record snapshot was saved for this activity.`})]}):(0,q.jsxs)(`section`,{className:`al-section`,children:[(0,q.jsx)(`div`,{className:`al-section-title`,children:(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`strong`,{children:`What changed?`}),(0,q.jsx)(`div`,{className:`al-section-help`,children:`Only fields with a recorded difference are shown here.`})]})}),i.length?(0,q.jsx)(`div`,{className:`al-change-list`,children:i.map(e=>(0,q.jsxs)(`div`,{className:`al-change`,children:[(0,q.jsx)(`div`,{className:`al-change-name`,children:Xl(e)}),(0,q.jsxs)(`div`,{className:`al-change-values`,children:[(0,q.jsxs)(`div`,{className:`al-change-value`,children:[(0,q.jsx)(`small`,{children:`Before`}),(0,q.jsx)(`b`,{children:Zl(n[e],e)})]}),(0,q.jsxs)(`div`,{className:`al-change-value`,children:[(0,q.jsx)(`small`,{children:`After`}),(0,q.jsx)(`b`,{children:Zl(r[e],e)})]})]})]},e))}):(0,q.jsx)(`p`,{className:`al-section-help`,children:`No before-and-after values were recorded for this event. This can happen for activities such as login, viewing, or notifications.`})]}),m.metadata&&(0,q.jsxs)(`details`,{className:`al-raw`,children:[(0,q.jsx)(`summary`,{children:`Additional event information`}),(0,q.jsx)(`pre`,{className:`al-pre`,children:Ul(m.metadata)})]})]})})(),(0,q.jsxs)(`details`,{className:`al-tech`,children:[(0,q.jsx)(`summary`,{children:`Technical details (for support / troubleshooting)`}),(0,q.jsxs)(`div`,{className:`al-tech-grid`,children:[(0,q.jsxs)(`div`,{className:`al-tech-item`,children:[(0,q.jsx)(`small`,{children:`Actor ID`}),(0,q.jsx)(`b`,{children:m.actor_id??`—`})]}),(0,q.jsxs)(`div`,{className:`al-tech-item`,children:[(0,q.jsx)(`small`,{children:`IP address`}),(0,q.jsx)(`b`,{children:m.ip_address||`Not captured`})]}),(0,q.jsxs)(`div`,{className:`al-tech-item`,children:[(0,q.jsx)(`small`,{children:`Request ID`}),(0,q.jsx)(`b`,{children:m.request_id||`Not captured`})]}),(0,q.jsxs)(`div`,{className:`al-tech-item`,children:[(0,q.jsx)(`small`,{children:`Browser / device`}),(0,q.jsx)(`b`,{children:m.user_agent||`Not captured`})]})]}),m.old_values&&(0,q.jsxs)(`details`,{className:`al-raw`,children:[(0,q.jsx)(`summary`,{children:`View original saved data`}),(0,q.jsx)(`pre`,{className:`al-pre`,children:Ul(m.old_values)})]}),m.new_values&&(0,q.jsxs)(`details`,{className:`al-raw`,children:[(0,q.jsx)(`summary`,{children:`View original new data`}),(0,q.jsx)(`pre`,{className:`al-pre`,children:Ul(m.new_values)})]})]})]})]})})]})}var ru=[{key:`can_view`,label:`View`},{key:`can_create`,label:`Create`},{key:`can_edit`,label:`Edit`},{key:`can_delete`,label:`Delete`}],iu=e=>({module_key:e,can_view:!1,can_create:!1,can_edit:!1,can_delete:!1}),au=`
.am-page{min-height:100vh;background:#fdf8f8;color:#3b1f23;font-family:"DM Sans",system-ui,sans-serif}
.am-page *{box-sizing:border-box}
.am-wrap{max-width:1280px;margin:auto;padding:28px 5% 70px}
.am-hero{padding:28px 30px;border-radius:22px;color:#fff;background:radial-gradient(480px 240px at 90% 0,rgba(255,255,255,.2),transparent 70%),linear-gradient(135deg,#e11d2e,#b3121f 55%,#7a0b14)}
.am-hero h1{margin:0;color:#fff;font-size:31px;letter-spacing:-.02em}
.am-hero p{margin:6px 0 0;color:rgba(255,255,255,.88)}
.am-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin:16px 0 18px}
.am-stat{display:flex;align-items:center;gap:13px;padding:16px;background:#fff;border:1px solid #f1dcde;border-radius:16px}
.am-stat i{display:grid;place-items:center;width:44px;height:44px;flex:none;border-radius:13px;background:#ffffff;color:#b3121f}
.am-stat strong{display:block;font-size:23px;line-height:1.1}
.am-stat span{font-size:12.5px;color:#85666a}
.am-card{background:#fff;border:1px solid #f1dcde;border-radius:18px;padding:22px;margin-bottom:18px;box-shadow:0 18px 36px -30px #7a0b14}
.am-title{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:16px}
.am-title h2{display:flex;align-items:center;gap:9px;margin:0;font-size:18px;color:#70202a}
.am-btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;min-height:40px;padding:0 14px;border:1px solid #efd4d7;border-radius:11px;background:#fff;color:#7a0b14;font:inherit;font-size:13px;font-weight:700;cursor:pointer;transition:background .2s,transform .2s,box-shadow .2s}
.am-btn:hover:not(:disabled){background:#ffffff;transform:translateY(-1px)}
.am-btn.primary{background:linear-gradient(135deg,#e11d2e,#b3121f);border-color:#b3121f;color:#fff;box-shadow:0 12px 20px -12px #b3121f}
.am-btn.danger{color:#b3121f}
.am-btn:disabled{opacity:.55;cursor:wait}
.am-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.am-field label{display:block;font-size:12.5px;font-weight:750;color:#79585d;margin-bottom:6px}
.am-field input{width:100%;height:46px;border:1.5px solid #eed7da;border-radius:11px;padding:0 13px;font:inherit;background:#fffafa}
.am-field input:focus{outline:0;border-color:#e11d2e;background:#fff;box-shadow:0 0 0 4px rgba(225,29,46,.12)}
.am-password{position:relative}
.am-password input{padding-right:48px}
.am-password button{position:absolute;right:5px;top:5px;width:36px;height:36px;display:grid;place-items:center;border:0;border-radius:8px;background:transparent;color:#8b6c70;cursor:pointer}
.am-note{font-size:12.5px;color:#8b6c70;margin:10px 0 0}
.am-sub{margin:24px 0 12px;font-size:15px;color:#70202a}
.am-permissions{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(280px,100%),1fr));gap:11px}
.am-module{border:1.5px solid #f1e1e3;border-radius:14px;padding:13px;min-width:0;transition:border-color .2s,background .2s}
.am-module.on{border-color:#eba5ab;background:#fff7f8}
.am-module-head{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:11px;font-weight:800;color:#6e2730}
.am-module-head button{border:0;background:none;color:#b3121f;font:inherit;font-size:12px;cursor:pointer;white-space:nowrap}
.am-actions{display:flex;gap:7px;flex-wrap:wrap}
.am-chip{position:relative;cursor:pointer}
.am-chip input{position:absolute;opacity:0;width:1px;height:1px}
.am-chip span{display:inline-block;padding:6px 13px;border:1px solid #e9cdd1;border-radius:99px;background:#fff;font-size:12px;font-weight:700;color:#76575b}
.am-chip input:checked+span{background:#b3121f;border-color:#b3121f;color:#fff}
.am-chip input:focus-visible+span,.am-btn:focus-visible,.am-password button:focus-visible,.am-module-head button:focus-visible{outline:2px solid #e11d2e;outline-offset:2px}
.am-form-footer{display:flex;gap:10px;justify-content:flex-end;margin-top:20px}
.am-alert{padding:13px 15px;border-radius:12px;margin:16px 0;background:#fff0f1;border:1px solid #efc4c9;color:#9b1725;font-weight:600}
.am-success{background:#effaf2;border-color:#c7e8cf;color:#176b34}
.am-table-wrap{overflow:auto}
.am-table{width:100%;border-collapse:collapse;min-width:680px}
.am-table th,.am-table td{text-align:left;padding:13px 12px;border-bottom:1px solid #f3e5e7;font-size:13px}
.am-table th{color:#87676b;background:#fff7f8;font-size:11px;text-transform:uppercase;letter-spacing:.05em}
.am-table tbody tr:hover{background:#fffafa}
.am-user{display:flex;align-items:center;gap:11px}
.am-avatar{display:grid;place-items:center;width:38px;height:38px;flex:none;border-radius:50%;background:linear-gradient(135deg,#e11d2e,#7a0b14);color:#fff;font-weight:800;text-transform:uppercase}
.am-user small{display:block;color:#987d80;font-size:11px}
.am-role{display:inline-flex;padding:5px 10px;border-radius:99px;background:#fcebed;color:#a21a28;font-size:11px;font-weight:800}
.am-role.master{background:#eeeafe;color:#5940a4}
.am-status{display:inline-flex;align-items:center;gap:6px;font-weight:750}
.am-status::before{content:"";width:8px;height:8px;border-radius:50%;background:currentColor}
.am-status.off{color:#b3121f}.am-status.on{color:#18834a}
.am-row-actions{display:flex;gap:7px}
.am-empty{padding:28px;text-align:center;color:#987d80}
@media(max-width:700px){
.am-wrap{padding:18px 14px 50px}.am-hero{padding:22px 20px}.am-hero h1{font-size:25px}
.am-stats{gap:8px}.am-stat{flex-direction:column;text-align:center;gap:6px;padding:12px 6px}
.am-card{padding:16px}.am-grid{grid-template-columns:1fr}
.am-form-footer{flex-direction:column-reverse}
.am-table{min-width:0;display:block}.am-table thead{display:none}
.am-table tbody,.am-table tr,.am-table td{display:block}
.am-table tr{border:1px solid #f1dcde;border-radius:14px;margin-bottom:10px;padding:6px 4px}
.am-table td{border:0;padding:7px 10px}
}
`;function ou(){let[e,t]=(0,_.useState)([]),[n,r]=(0,_.useState)([]),[i,a]=(0,_.useState)(null),[o,s]=(0,_.useState)(``),[c,l]=(0,_.useState)(``),[u,d]=(0,_.useState)([]),[f,p]=(0,_.useState)(!0),[m,h]=(0,_.useState)(!1),[g,v]=(0,_.useState)(``),[y,b]=(0,_.useState)(``),[x,S]=(0,_.useState)(!1),C=(0,_.useMemo)(()=>new Map(u.map(e=>[e.module_key,e])),[u]),w=(0,_.useCallback)(async()=>{p(!0),v(``);try{let[e,n]=await Promise.all([K(`/admin/modules`),K(`/admin/admins`)]);t(e.modules||[]),r(n.admins||[]),d(t=>t.length?t:(e.modules||[]).map(e=>iu(e.module_key)))}catch(e){v(e.message||`Unable to load admin management data.`)}finally{p(!1)}},[]);(0,_.useEffect)(()=>{let e=!0;return(async()=>{try{let[n,i]=await Promise.all([K(`/admin/modules`),K(`/admin/admins`)]);if(!e)return;t(n.modules||[]),r(i.admins||[]),d(e=>e.length?e:(n.modules||[]).map(e=>iu(e.module_key)))}catch(t){e&&v(t.message||`Unable to load admin management data.`)}finally{e&&p(!1)}})(),()=>{e=!1}},[]);function T(){a(null),s(``),l(``),S(!1),d(e.map(e=>iu(e.module_key)))}function E(t){a(t.id),s(t.username),l(``);let n=new Map((t.permissions||[]).map(e=>[e.module_key,e]));d(e.map(e=>({...iu(e.module_key),...n.get(e.module_key)||{}}))),b(``),v(``),window.scrollTo({top:0,behavior:`smooth`})}function D(t,n,r){d(i=>(i.length?i:e.map(e=>iu(e.module_key))).map(e=>{if(e.module_key!==t)return e;let i={...e,[n]:r};return n===`can_view`&&!r&&(i.can_create=!1,i.can_edit=!1,i.can_delete=!1),r&&n!==`can_view`&&(i.can_view=!0),i}))}function O(e,t){ru.forEach(n=>D(e,n.key,t))}async function k(e){e.preventDefault(),h(!0),v(``),b(``);try{let e={username:o.trim(),permissions:u};if(c&&(e.password=c),i)await K(`/admin/admins/${i}`,{method:`PATCH`,body:JSON.stringify(e)}),b(`Admin account and permissions updated.`);else{if(!c)throw Error(`Set a password of at least 12 characters.`);e.password=c,await K(`/admin/admins`,{method:`POST`,body:JSON.stringify(e)}),b(`Normal Admin created successfully.`)}T(),await w()}catch(e){v(e.message||`Unable to save admin account.`)}finally{h(!1)}}async function A(e){if(window.confirm(`Deactivate ${e.username}? They will immediately lose access.`)){v(``),b(``);try{await K(`/admin/admins/${e.id}`,{method:`DELETE`}),b(`${e.username} has been deactivated.`),i===e.id&&T(),await w()}catch(e){v(e.message||`Unable to deactivate admin.`)}}}async function j(e){v(``),b(``);try{await K(`/admin/admins/${e.id}`,{method:`PATCH`,body:JSON.stringify({is_active:!0})}),b(`${e.username} has been reactivated.`),await w()}catch(e){v(e.message||`Unable to activate admin.`)}}let M=n.filter(e=>e.is_active).length,N=[{label:`Total admins`,value:n.length,icon:Ga},{label:`Active`,value:M,icon:Fa},{label:`Inactive`,value:n.length-M,icon:Va}];return(0,q.jsxs)(`div`,{className:`am-page`,children:[(0,q.jsx)(`style`,{children:au}),(0,q.jsx)(oo,{admin:!0}),(0,q.jsxs)(`main`,{className:`am-wrap`,children:[(0,q.jsxs)(`header`,{className:`am-hero`,children:[(0,q.jsx)(`h1`,{children:`Admin Management`}),(0,q.jsx)(`p`,{children:`Create Normal Admin accounts and assign module-wise access.`})]}),(0,q.jsx)(`div`,{className:`am-stats`,children:N.map(({label:e,value:t,icon:n})=>(0,q.jsxs)(`div`,{className:`am-stat`,children:[(0,q.jsx)(`i`,{children:(0,q.jsx)(n,{size:21})}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`strong`,{children:f?`–`:t}),(0,q.jsx)(`span`,{children:e})]})]},e))}),g&&(0,q.jsx)(`div`,{className:`am-alert`,role:`alert`,children:g}),y&&(0,q.jsx)(`div`,{className:`am-alert am-success`,role:`status`,children:y}),(0,q.jsxs)(`section`,{className:`am-card`,children:[(0,q.jsx)(`div`,{className:`am-title`,children:(0,q.jsxs)(`h2`,{children:[(0,q.jsx)(La,{size:19}),i?`Edit ${n.find(e=>e.id===i)?.username||`Normal Admin`}`:`Create Normal Admin`]})}),(0,q.jsxs)(`form`,{onSubmit:k,children:[(0,q.jsxs)(`div`,{className:`am-grid`,children:[(0,q.jsxs)(`div`,{className:`am-field`,children:[(0,q.jsx)(`label`,{htmlFor:`am-username`,children:`Username`}),(0,q.jsx)(`input`,{id:`am-username`,value:o,onChange:e=>s(e.target.value),minLength:3,maxLength:80,required:!0,placeholder:`e.g. order.manager`})]}),(0,q.jsxs)(`div`,{className:`am-field`,children:[(0,q.jsx)(`label`,{htmlFor:`am-password`,children:i?`New password (optional)`:`Password (minimum 12 characters)`}),(0,q.jsxs)(`div`,{className:`am-password`,children:[(0,q.jsx)(`input`,{id:`am-password`,type:x?`text`:`password`,value:c,onChange:e=>l(e.target.value),minLength:i&&!c?void 0:12,required:!i,autoComplete:`new-password`,placeholder:i?`Leave blank to keep current password`:`Set a secure password`}),(0,q.jsx)(`button`,{type:`button`,onClick:()=>S(e=>!e),"aria-label":x?`Hide password`:`Show password`,children:x?(0,q.jsx)(ii,{size:17}):(0,q.jsx)(oi,{size:17})})]})]})]}),(0,q.jsx)(`p`,{className:`am-note`,children:`New accounts are always created as Normal Admin. Master Admin status cannot be assigned from this screen.`}),(0,q.jsx)(`h3`,{className:`am-sub`,children:`Module permissions`}),(0,q.jsx)(`div`,{className:`am-permissions`,children:e.map(e=>{let t=C.get(e.module_key)||iu(e.module_key),n=ru.some(e=>t[e.key]),r=ru.every(e=>t[e.key]);return(0,q.jsxs)(`div`,{className:`am-module ${n?`on`:``}`,children:[(0,q.jsxs)(`div`,{className:`am-module-head`,children:[e.module_name,(0,q.jsx)(`button`,{type:`button`,onClick:()=>O(e.module_key,!r),children:r?`Clear`:`Select all`})]}),(0,q.jsx)(`div`,{className:`am-actions`,children:ru.map(n=>(0,q.jsxs)(`label`,{className:`am-chip`,children:[(0,q.jsx)(`input`,{type:`checkbox`,checked:!!t[n.key],onChange:t=>D(e.module_key,n.key,t.target.checked)}),(0,q.jsx)(`span`,{children:n.label})]},n.key))})]},e.module_key)})}),(0,q.jsxs)(`div`,{className:`am-form-footer`,children:[i&&(0,q.jsx)(`button`,{className:`am-btn`,type:`button`,onClick:T,children:`Cancel edit`}),(0,q.jsxs)(`button`,{className:`am-btn primary`,type:`submit`,disabled:m||f,children:[(0,q.jsx)(da,{size:16}),m?`Saving...`:i?`Save changes`:`Create Normal Admin`]})]})]})]}),(0,q.jsxs)(`section`,{className:`am-card`,children:[(0,q.jsxs)(`div`,{className:`am-title`,children:[(0,q.jsxs)(`h2`,{children:[(0,q.jsx)(Ga,{size:19}),`Existing administrators`]}),(0,q.jsxs)(`button`,{className:`am-btn`,type:`button`,onClick:w,disabled:f,children:[(0,q.jsx)(ta,{size:15}),` Refresh`]})]}),f?(0,q.jsx)(`div`,{className:`am-empty`,children:`Loading administrators...`}):n.length===0?(0,q.jsx)(`div`,{className:`am-empty`,children:`No administrator accounts found.`}):(0,q.jsx)(`div`,{className:`am-table-wrap`,children:(0,q.jsxs)(`table`,{className:`am-table`,children:[(0,q.jsx)(`thead`,{children:(0,q.jsxs)(`tr`,{children:[(0,q.jsx)(`th`,{children:`Username`}),(0,q.jsx)(`th`,{children:`Role`}),(0,q.jsx)(`th`,{children:`Status`}),(0,q.jsx)(`th`,{children:`Permissions`}),(0,q.jsx)(`th`,{children:`Actions`})]})}),(0,q.jsx)(`tbody`,{children:n.map(e=>(0,q.jsxs)(`tr`,{children:[(0,q.jsx)(`td`,{children:(0,q.jsxs)(`div`,{className:`am-user`,children:[(0,q.jsx)(`span`,{className:`am-avatar`,"aria-hidden":`true`,children:String(e.username).charAt(0)}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`strong`,{children:e.username}),(0,q.jsxs)(`small`,{children:[`ID: `,e.id]})]})]})}),(0,q.jsx)(`td`,{children:(0,q.jsx)(`span`,{className:`am-role ${e.role===`master`?`master`:``}`,children:e.role===`master`?`Master Admin`:`Normal Admin`})}),(0,q.jsx)(`td`,{children:(0,q.jsx)(`span`,{className:`am-status ${e.is_active?`on`:`off`}`,children:e.is_active?`Active`:`Inactive`})}),(0,q.jsx)(`td`,{children:e.role===`master`?`Full access`:`${(e.permissions||[]).filter(e=>e.can_view||e.can_create||e.can_edit||e.can_delete).length} module(s) assigned`}),(0,q.jsx)(`td`,{children:e.role===`master`?(0,q.jsx)(`span`,{style:{color:`#987d80`,fontSize:12},children:`Protected account`}):(0,q.jsxs)(`div`,{className:`am-row-actions`,children:[(0,q.jsxs)(`button`,{className:`am-btn`,type:`button`,onClick:()=>E(e),children:[(0,q.jsx)(Ki,{size:14}),` Edit`]}),e.is_active?(0,q.jsxs)(`button`,{className:`am-btn danger`,type:`button`,onClick:()=>A(e),children:[(0,q.jsx)(Va,{size:14}),` Deactivate`]}):(0,q.jsxs)(`button`,{className:`am-btn`,type:`button`,onClick:()=>j(e),children:[(0,q.jsx)(da,{size:14}),` Activate`]})]})})]},e.id))})]})})]})]})]})}var su=`
.customer-auth-page {
  --red-1: #e11d2e;
  --red-2: #b3121f;
  --red-3: #7a0b14;
  --red-soft: #ffffff;
  --red-line: #f3d3d6;
  --ink: #3b1f23;
  --muted: #7c5b5f;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  position: relative;
  isolation: isolate;
  overflow: hidden;
  width: 100%;
  min-height: calc(100vh - 124px);
  padding: 48px 16px 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(180deg, #fff6f6 0%, #ffffff 100%);
  color: var(--ink);
}

.customer-auth-page *,
.customer-auth-page *::before,
.customer-auth-page *::after {
  box-sizing: border-box;
}

/* soft animated background shapes */
.customer-auth-page::before,
.customer-auth-page::after {
  content: "";
  position: absolute;
  z-index: -1;
  border-radius: 50%;
  filter: blur(60px);
}

.customer-auth-page::before {
  width: 360px;
  height: 360px;
  top: -120px;
  left: -100px;
  background: rgba(225, 29, 46, 0.22);
  animation: au-orb 14s ease-in-out infinite;
}

.customer-auth-page::after {
  width: 320px;
  height: 320px;
  bottom: -120px;
  right: -80px;
  background: rgba(255, 107, 118, 0.25);
  animation: au-orb 17s ease-in-out infinite reverse;
}

/* ---------- Card ---------- */
.customer-auth-page .customer-auth-card {
  position: relative;
  width: 100%;
  max-width: 440px;
  padding: 38px 34px 32px;
  background: #ffffff;
  border: 1px solid var(--red-line);
  border-top: 4px solid var(--red-1);
  border-radius: 28px;
  box-shadow: 0 40px 70px -40px rgba(179, 18, 31, 0.7);
  animation: au-card-in 0.9s var(--ease) both;
}

.customer-auth-page .customer-auth-icon {
  position: relative;
  width: 62px;
  height: 62px;
  margin: 0 auto 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  background: linear-gradient(135deg, var(--red-1), var(--red-2));
  border-radius: 20px;
  box-shadow: 0 16px 28px -12px rgba(179, 18, 31, 0.9);
  animation: au-float 4.5s ease-in-out infinite;
}

.customer-auth-page .customer-auth-icon::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  border: 2px solid var(--red-1);
  animation: au-ring 2.6s ease-out infinite;
}

.customer-auth-page .customer-auth-card h1 {
  margin: 0 0 8px;
  color: var(--red-3);
  text-align: center;
  font-size: 28px;
  font-weight: 800;
  letter-spacing: -0.03em;
}

.customer-auth-page .customer-auth-subtitle {
  margin: 0 0 26px;
  color: var(--muted);
  text-align: center;
  font-size: 14px;
  line-height: 1.6;
}

/* ---------- Form ---------- */
.customer-auth-page form > * {
  opacity: 0;
  animation: au-rise 0.6s var(--ease) forwards;
}

.customer-auth-page form > *:nth-child(1) {
  animation-delay: 0.20s;
}

.customer-auth-page form > *:nth-child(2) {
  animation-delay: 0.26s;
}

.customer-auth-page form > *:nth-child(3) {
  animation-delay: 0.32s;
}

.customer-auth-page form > *:nth-child(4) {
  animation-delay: 0.38s;
}

.customer-auth-page form > *:nth-child(5) {
  animation-delay: 0.44s;
}

.customer-auth-page form > *:nth-child(6) {
  animation-delay: 0.50s;
}

.customer-auth-page form > *:nth-child(7) {
  animation-delay: 0.56s;
}

.customer-auth-page form > *:nth-child(8) {
  animation-delay: 0.62s;
}

.customer-auth-page form > *:nth-child(9) {
  animation-delay: 0.68s;
}

.customer-auth-page form > *:nth-child(10) {
  animation-delay: 0.74s;
}

.customer-auth-page form > *:nth-child(n+11) {
  animation-delay: 0.8s;
}

.customer-auth-page form label {
  display: block;
  margin: 16px 0 8px;
  color: var(--red-2);
  font-size: 13px;
  font-weight: 750;
}

.customer-auth-page form label span {
  color: var(--muted);
  font-weight: 500;
}

.customer-auth-page .customer-input {
  display: flex;
  align-items: center;
  gap: 11px;
  height: 50px;
  padding: 0 16px;
  color: #b48a8f;
  background: #fff6f6;
  border: 1.5px solid var(--red-line);
  border-radius: 14px;
  transition:
    border-color 0.3s ease,
    background 0.3s ease,
    box-shadow 0.4s var(--ease),
    color 0.3s ease;
}

.customer-auth-page .customer-input svg {
  flex: none;
  transition: transform 0.4s var(--ease);
}

.customer-auth-page .customer-input:hover {
  border-color: #eba5ab;
}

.customer-auth-page .customer-input:focus-within {
  color: var(--red-1);
  background: #ffffff;
  border-color: var(--red-1);
  box-shadow:
    0 0 0 4px rgba(225, 29, 46, 0.13),
    0 14px 26px -18px rgba(225, 29, 46, 0.7);
}

.customer-auth-page .customer-input:focus-within svg {
  transform: scale(1.15) rotate(-8deg);
}

.customer-auth-page .customer-input input {
  flex: 1;
  min-width: 0;
  height: 100%;
  padding: 0;
  color: var(--red-3);
  font-family: inherit;
  font-size: 14.5px;
  background: transparent;
  border: 0;
  outline: none;
  box-shadow: none;
}

.customer-auth-page .customer-input input::placeholder {
  color: #b48a8f;
}

.customer-auth-page .error-message {
  margin: 16px 0 0;
  padding: 11px 14px;
  color: var(--red-3);
  background: #fff1f2;
  border: 1px solid #f0a0a8;
  border-left: 4px solid var(--red-1);
  border-radius: 12px;
  font-size: 13px;
  font-weight: 600;
  animation: au-shake 0.45s ease both;
}

/* ---------- Button ---------- */
.customer-auth-page .customer-primary-btn {
  position: relative;
  overflow: hidden;
  width: 100%;
  height: 52px;
  margin-top: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: #ffffff;
  background: linear-gradient(135deg, var(--red-1), var(--red-2));
  border: 0;
  border-radius: 14px;
  box-shadow: 0 16px 28px -14px rgba(179, 18, 31, 0.95);
  font-family: inherit;
  font-size: 15px;
  font-weight: 750;
  cursor: pointer;
  transition:
    transform 0.3s var(--ease),
    box-shadow 0.3s ease,
    opacity 0.3s ease;
}

.customer-auth-page .customer-primary-btn::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    110deg,
    transparent 30%,
    rgba(255, 255, 255, 0.4) 50%,
    transparent 70%
  );
  transform: translateX(-120%);
  animation: au-sheen 4.5s ease-in-out infinite 1.5s;
}

.customer-auth-page .customer-primary-btn:hover:not(:disabled) {
  transform: translateY(-3px);
  box-shadow: 0 22px 34px -14px rgba(179, 18, 31, 1);
}

.customer-auth-page .customer-primary-btn:active:not(:disabled) {
  transform: scale(0.98);
}

.customer-auth-page .customer-primary-btn:disabled {
  opacity: 0.85;
  cursor: progress;
}

.customer-auth-page .customer-primary-btn:disabled::before {
  content: "";
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.4);
  border-top-color: #ffffff;
  border-radius: 50%;
  animation: au-spin 0.7s linear infinite;
}

/* ---------- Footer link ---------- */
.customer-auth-page .customer-auth-footer {
  margin: 24px 0 0;
  color: var(--muted);
  text-align: center;
  font-size: 13.5px;
}

.customer-auth-page .customer-auth-footer a {
  position: relative;
  color: var(--red-1);
  font-weight: 750;
  text-decoration: none;
}

.customer-auth-page .customer-auth-footer a::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -2px;
  height: 2px;
  background: var(--red-1);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.4s var(--ease);
}

.customer-auth-page .customer-auth-footer a:hover::after {
  transform: scaleX(1);
}

/* ---------- Keyframes ---------- */
@keyframes au-card-in {
  from {
    opacity: 0;
    transform: translateY(30px) scale(0.97);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@keyframes au-rise {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@keyframes au-float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-6px);
  }
}

@keyframes au-ring {
  0% {
    opacity: 0.6;
    transform: scale(1);
  }
  100% {
    opacity: 0;
    transform: scale(1.5);
  }
}

@keyframes au-orb {
  0%, 100% {
    transform: translate(0, 0);
  }
  50% {
    transform: translate(30px, 24px);
  }
}

@keyframes au-sheen {
  0%, 60% {
    transform: translateX(-120%);
  }
  100% {
    transform: translateX(120%);
  }
}

@keyframes au-shake {
  0% {
    opacity: 0;
    transform: translateX(-8px);
  }
  30% {
    opacity: 1;
    transform: translateX(7px);
  }
  60% {
    transform: translateX(-4px);
  }
  100% {
    transform: none;
  }
}

@keyframes au-spin {
  to {
    transform: rotate(360deg);
  }
}

.customer-auth-page a:focus-visible,
.customer-auth-page button:focus-visible {
  outline: 2px solid var(--red-1);
  outline-offset: 3px;
}

@media (max-width: 480px) {
  .customer-auth-page {
    padding: 28px 14px 48px;
    align-items: flex-start;
  }

  .customer-auth-page .customer-auth-card {
    padding: 30px 22px 26px;
    border-radius: 24px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .customer-auth-page *,
  .customer-auth-page *::before,
  .customer-auth-page *::after {
    animation: none !important;
    transition: none !important;
  }

  .customer-auth-page form > * {
    opacity: 1;
  }
}
`;function cu(){let e=it(),[t]=Cn(),[n,r]=(0,_.useState)(``),[i,a]=(0,_.useState)(``),[o,s]=(0,_.useState)(``),[c,l]=(0,_.useState)(!1);async function u(r){r.preventDefault(),s(``),l(!0);try{let r=await ro(`/customer/login`,{method:`POST`,body:JSON.stringify({email:n,password:i})});if(!r.success||!r.token||!r.customer)throw Error(`Login response is missing authentication details`);to(r.token,r.customer);let a=t.get(`redirect`);e(a&&a.startsWith(`/`)?a:`/`)}catch(e){s(e.message||`Unable to log in. Please try again.`)}finally{l(!1)}}return(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(`style`,{children:su}),(0,q.jsx)(oo,{}),(0,q.jsx)(`main`,{className:`customer-auth-page`,children:(0,q.jsxs)(`section`,{className:`customer-auth-card`,children:[(0,q.jsx)(`div`,{className:`customer-auth-icon`,children:(0,q.jsx)(Ei,{size:26})}),(0,q.jsx)(`h1`,{children:`Welcome back`}),(0,q.jsx)(`p`,{className:`customer-auth-subtitle`,children:`Login to your customer account.`}),(0,q.jsxs)(`form`,{onSubmit:u,children:[(0,q.jsx)(`label`,{children:`Email address`}),(0,q.jsxs)(`div`,{className:`customer-input`,children:[(0,q.jsx)(Ai,{size:18}),(0,q.jsx)(`input`,{type:`email`,placeholder:`you@example.com`,value:n,onChange:e=>r(e.target.value),autoComplete:`email`,required:!0})]}),(0,q.jsx)(`label`,{children:`Password`}),(0,q.jsxs)(`div`,{className:`customer-input`,children:[(0,q.jsx)(wi,{size:18}),(0,q.jsx)(`input`,{type:`password`,placeholder:`Enter your password`,value:i,onChange:e=>a(e.target.value),autoComplete:`current-password`,required:!0})]}),o&&(0,q.jsx)(`p`,{className:`error-message`,role:`alert`,children:o}),(0,q.jsx)(`button`,{type:`submit`,className:`customer-primary-btn`,disabled:c,children:c?`Logging in...`:`Login`})]}),(0,q.jsxs)(`p`,{className:`customer-auth-footer`,children:[`New customer?`,` `,(0,q.jsx)(G,{to:`/register`,children:`Create an account`})]})]})})]})}var lu=`
.customer-auth-page {
  --red-1: #e11d2e;
  --red-2: #b3121f;
  --red-3: #7a0b14;
  --red-soft: #ffffff;
  --red-line: #f3d3d6;
  --ink: #3b1f23;
  --muted: #7c5b5f;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  position: relative;
  isolation: isolate;
  overflow: hidden;
  width: 100%;
  min-height: calc(100vh - 124px);
  padding: 48px 16px 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(180deg, #fff6f6 0%, #ffffff 100%);
  color: var(--ink);
}
.customer-auth-page *,
.customer-auth-page *::before,
.customer-auth-page *::after {
  box-sizing: border-box;
}

/* soft animated background shapes */
.customer-auth-page::before,
.customer-auth-page::after {
  content: "";
  position: absolute;
  z-index: -1;
  border-radius: 50%;
  filter: blur(60px);
}
.customer-auth-page::before {
  width: 360px;
  height: 360px;
  top: -120px;
  left: -100px;
  background: rgba(225, 29, 46, 0.22);
  animation: au-orb 14s ease-in-out infinite;
}
.customer-auth-page::after {
  width: 320px;
  height: 320px;
  bottom: -120px;
  right: -80px;
  background: rgba(255, 107, 118, 0.25);
  animation: au-orb 17s ease-in-out infinite reverse;
}

/* ---------- Card ---------- */
.customer-auth-page .customer-auth-card {
  position: relative;
  width: 100%;
  max-width: 460px;
  padding: 38px 34px 32px;
  background: #ffffff;
  border: 1px solid var(--red-line);
  border-top: 4px solid var(--red-1);
  border-radius: 28px;
  box-shadow: 0 40px 70px -40px rgba(179, 18, 31, 0.7);
  animation: au-card-in 0.9s var(--ease) both;
}
.customer-auth-page .customer-auth-icon {
  position: relative;
  width: 62px;
  height: 62px;
  margin: 0 auto 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  background: linear-gradient(135deg, var(--red-1), var(--red-2));
  border-radius: 20px;
  box-shadow: 0 16px 28px -12px rgba(179, 18, 31, 0.9);
  animation: au-float 4.5s ease-in-out infinite;
}
.customer-auth-page .customer-auth-icon::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  border: 2px solid var(--red-1);
  animation: au-ring 2.6s ease-out infinite;
}
.customer-auth-page .customer-auth-card h1 {
  margin: 0 0 8px;
  color: var(--red-3);
  text-align: center;
  font-size: 28px;
  font-weight: 800;
  letter-spacing: -0.03em;
}
.customer-auth-page .customer-auth-subtitle {
  margin: 0 0 26px;
  color: var(--muted);
  text-align: center;
  font-size: 14px;
  line-height: 1.6;
}

/* ---------- Form ---------- */
.customer-auth-page form > * {
  opacity: 0;
  animation: au-rise 0.6s var(--ease) forwards;
}
.customer-auth-page form > *:nth-child(1)  { animation-delay: 0.20s; }
.customer-auth-page form > *:nth-child(2)  { animation-delay: 0.25s; }
.customer-auth-page form > *:nth-child(3)  { animation-delay: 0.30s; }
.customer-auth-page form > *:nth-child(4)  { animation-delay: 0.35s; }
.customer-auth-page form > *:nth-child(5)  { animation-delay: 0.40s; }
.customer-auth-page form > *:nth-child(6)  { animation-delay: 0.45s; }
.customer-auth-page form > *:nth-child(7)  { animation-delay: 0.50s; }
.customer-auth-page form > *:nth-child(8)  { animation-delay: 0.55s; }
.customer-auth-page form > *:nth-child(9)  { animation-delay: 0.60s; }
.customer-auth-page form > *:nth-child(10) { animation-delay: 0.65s; }
.customer-auth-page form > *:nth-child(11) { animation-delay: 0.70s; }
.customer-auth-page form > *:nth-child(n+12) { animation-delay: 0.75s; }

.customer-auth-page form label {
  display: block;
  margin: 16px 0 8px;
  color: var(--red-2);
  font-size: 13px;
  font-weight: 750;
}
.customer-auth-page form label span {
  color: var(--muted);
  font-weight: 500;
}
.customer-auth-page .customer-input {
  display: flex;
  align-items: center;
  gap: 11px;
  height: 50px;
  padding: 0 16px;
  color: #b48a8f;
  background: #fff6f6;
  border: 1.5px solid var(--red-line);
  border-radius: 14px;
  transition: border-color 0.3s ease, background 0.3s ease, box-shadow 0.4s var(--ease),
    color 0.3s ease;
}
.customer-auth-page .customer-input svg {
  flex: none;
  transition: transform 0.4s var(--ease);
}
.customer-auth-page .customer-input:hover {
  border-color: #eba5ab;
}
.customer-auth-page .customer-input:focus-within {
  color: var(--red-1);
  background: #ffffff;
  border-color: var(--red-1);
  box-shadow: 0 0 0 4px rgba(225, 29, 46, 0.13), 0 14px 26px -18px rgba(225, 29, 46, 0.7);
}
.customer-auth-page .customer-input:focus-within svg {
  transform: scale(1.15) rotate(-8deg);
}
.customer-auth-page .customer-input input {
  flex: 1;
  min-width: 0;
  height: 100%;
  padding: 0;
  color: var(--red-3);
  font-family: inherit;
  font-size: 14.5px;
  background: transparent;
  border: 0;
  outline: none;
  box-shadow: none;
}
.customer-auth-page .customer-input input::placeholder {
  color: #b48a8f;
}

/* ---------- Validation: per-field errors ---------- */
.customer-auth-page .customer-input.has-error {
  color: var(--red-1);
  background: #fff1f2;
  border-color: var(--red-1);
}
.customer-auth-page form > p.field-error {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  margin: 7px 2px 0;
  color: var(--red-2);
  font-size: 12.5px;
  font-weight: 650;
  line-height: 1.4;
  opacity: 1;
  animation: au-fade 0.25s ease both;
}
.customer-auth-page .field-error svg {
  flex: none;
  margin-top: 1px;
}

/* ---------- Validation: summary banner (stays until user edits) ---------- */
.customer-auth-page form > p.error-message {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin: 18px 0 0;
  padding: 12px 14px;
  color: var(--red-3);
  background: #fff1f2;
  border: 1px solid #f0a0a8;
  border-left: 4px solid var(--red-1);
  border-radius: 12px;
  font-size: 13.5px;
  font-weight: 600;
  line-height: 1.45;
  opacity: 1;
  animation: au-shake 0.45s ease both;
}
.customer-auth-page .error-message svg {
  flex: none;
  margin-top: 1px;
  color: var(--red-1);
}

/* ---------- Button ---------- */
.customer-auth-page .customer-primary-btn {
  position: relative;
  overflow: hidden;
  width: 100%;
  height: 52px;
  margin-top: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: #ffffff;
  background: linear-gradient(135deg, var(--red-1), var(--red-2));
  border: 0;
  border-radius: 14px;
  box-shadow: 0 16px 28px -14px rgba(179, 18, 31, 0.95);
  font-family: inherit;
  font-size: 15px;
  font-weight: 750;
  cursor: pointer;
  transition: transform 0.3s var(--ease), box-shadow 0.3s ease, opacity 0.3s ease;
}
.customer-auth-page .customer-primary-btn::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(110deg, transparent 30%, rgba(255, 255, 255, 0.4) 50%, transparent 70%);
  transform: translateX(-120%);
  animation: au-sheen 4.5s ease-in-out infinite 1.5s;
}
.customer-auth-page .customer-primary-btn:hover:not(:disabled) {
  transform: translateY(-3px);
  box-shadow: 0 22px 34px -14px rgba(179, 18, 31, 1);
}
.customer-auth-page .customer-primary-btn:active:not(:disabled) {
  transform: scale(0.98);
}
.customer-auth-page .customer-primary-btn:disabled {
  opacity: 0.85;
  cursor: progress;
}
.customer-auth-page .customer-primary-btn:disabled::before {
  content: "";
  width: 16px;
  height: 16px;
  border: 2px solid rgba(255, 255, 255, 0.4);
  border-top-color: #ffffff;
  border-radius: 50%;
  animation: au-spin 0.7s linear infinite;
}

/* ---------- Footer link ---------- */
.customer-auth-page .customer-auth-footer {
  margin: 24px 0 0;
  color: var(--muted);
  text-align: center;
  font-size: 13.5px;
}
.customer-auth-page .customer-auth-footer a {
  position: relative;
  color: var(--red-1);
  font-weight: 750;
  text-decoration: none;
}
.customer-auth-page .customer-auth-footer a::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -2px;
  height: 2px;
  background: var(--red-1);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.4s var(--ease);
}
.customer-auth-page .customer-auth-footer a:hover::after {
  transform: scaleX(1);
}

/* ---------- Keyframes ---------- */
@keyframes au-card-in {
  from { opacity: 0; transform: translateY(30px) scale(0.97); }
  to   { opacity: 1; transform: none; }
}
@keyframes au-rise {
  from { opacity: 0; transform: translateY(14px); }
  to   { opacity: 1; transform: none; }
}
@keyframes au-fade {
  from { opacity: 0; transform: translateY(-4px); }
  to   { opacity: 1; transform: none; }
}
@keyframes au-float {
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(-6px); }
}
@keyframes au-ring {
  0%   { opacity: 0.6; transform: scale(1); }
  100% { opacity: 0; transform: scale(1.5); }
}
@keyframes au-orb {
  0%, 100% { transform: translate(0, 0); }
  50%      { transform: translate(30px, 24px); }
}
@keyframes au-sheen {
  0%, 60% { transform: translateX(-120%); }
  100%    { transform: translateX(120%); }
}
@keyframes au-shake {
  0%   { opacity: 0; transform: translateX(-8px); }
  30%  { opacity: 1; transform: translateX(7px); }
  60%  { transform: translateX(-4px); }
  100% { opacity: 1; transform: none; }
}
@keyframes au-spin {
  to { transform: rotate(360deg); }
}

.customer-auth-page a:focus-visible,
.customer-auth-page button:focus-visible {
  outline: 2px solid var(--red-1);
  outline-offset: 3px;
}

@media (max-width: 480px) {
  .customer-auth-page {
    padding: 28px 14px 48px;
    align-items: flex-start;
  }
  .customer-auth-page .customer-auth-card {
    padding: 30px 22px 26px;
    border-radius: 24px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .customer-auth-page *,
  .customer-auth-page *::before,
  .customer-auth-page *::after {
    animation: none !important;
    transition: none !important;
  }
  .customer-auth-page form > * {
    opacity: 1;
  }
}
`,uu=/^[^\s@]+@[^\s@]+\.[^\s@]+$/,du=/^[0-9+\-\s()]{7,20}$/;function fu(){let e=it(),[t,n]=(0,_.useState)({full_name:``,email:``,mobile:``,password:``,confirm_password:``}),[r,i]=(0,_.useState)(``),[a,o]=(0,_.useState)({}),[s,c]=(0,_.useState)(!1);function l(e){let{name:t,value:r}=e.target;n(e=>({...e,[t]:r})),o(e=>({...e,[t]:``})),i(``)}function u(){let e={},n=t.email.trim().toLowerCase(),r=t.mobile.trim();return t.full_name.trim()||(e.full_name=`Please enter your full name.`),n?uu.test(n)?n.length>190&&(e.email=`Email address is too long (maximum 190 characters).`):e.email=`Enter a valid email address, e.g. name@example.com.`:e.email=`Email address is required.`,r&&!du.test(r)&&(e.mobile=`Enter a valid mobile number (7 to 20 digits).`),t.password?t.password.length<8&&(e.password=`Password must be at least 8 characters (you have ${t.password.length}).`):e.password=`Please create a password.`,t.confirm_password?t.password!==t.confirm_password&&(e.confirm_password=`Passwords do not match.`):e.confirm_password=`Please re-enter your password.`,e}async function d(n){n.preventDefault(),i(``);let r=u();o(r);let a=Object.keys(r)[0];if(a)i(`Please fix the highlighted fields below.`),document.querySelector(`.customer-auth-page [name="${a}"]`)?.focus();else{c(!0);try{await ro(`/customer/register`,{method:`POST`,body:JSON.stringify({...t,full_name:t.full_name.trim(),email:t.email.trim().toLowerCase(),mobile:t.mobile.trim()})}),e(`/customerlogin`,{state:{message:`Account created successfully. Please log in.`}})}catch(e){let t=e.message||`Unable to create account. Please try again.`;/e-?mail/i.test(t)?o({email:t}):/mobile|phone/i.test(t)&&o({mobile:t}),i(t)}finally{c(!1)}}}function f({name:e}){return a[e]?(0,q.jsxs)(`p`,{id:`${e}-error`,className:`field-error`,role:`alert`,children:[(0,q.jsx)(Br,{size:14}),(0,q.jsx)(`span`,{children:a[e]})]}):null}return(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(`style`,{children:lu}),(0,q.jsx)(oo,{}),(0,q.jsx)(`main`,{className:`customer-auth-page`,children:(0,q.jsxs)(`section`,{className:`customer-auth-card`,children:[(0,q.jsx)(`div`,{className:`customer-auth-icon`,children:(0,q.jsx)(La,{size:26})}),(0,q.jsx)(`h1`,{children:`Create your account`}),(0,q.jsx)(`p`,{className:`customer-auth-subtitle`,children:`Sign up to shop printers, supplies and accessories.`}),(0,q.jsxs)(`form`,{onSubmit:d,noValidate:!0,children:[(0,q.jsx)(`label`,{htmlFor:`full_name`,children:`Full name`}),(0,q.jsxs)(`div`,{className:`customer-input ${a.full_name?`has-error`:``}`,children:[(0,q.jsx)(Ua,{size:18}),(0,q.jsx)(`input`,{id:`full_name`,name:`full_name`,placeholder:`Enter your full name`,value:t.full_name,onChange:l,maxLength:150,autoComplete:`name`,"aria-invalid":!!a.full_name,"aria-describedby":a.full_name?`full_name-error`:void 0})]}),(0,q.jsx)(f,{name:`full_name`}),(0,q.jsxs)(`label`,{htmlFor:`email`,children:[`Email address `,(0,q.jsx)(`span`,{children:`(Required)`})]}),(0,q.jsxs)(`div`,{className:`customer-input ${a.email?`has-error`:``}`,children:[(0,q.jsx)(Ai,{size:18}),(0,q.jsx)(`input`,{id:`email`,type:`email`,name:`email`,placeholder:`you@example.com`,value:t.email,onChange:l,maxLength:190,autoComplete:`email`,inputMode:`email`,"aria-invalid":!!a.email,"aria-describedby":a.email?`email-error`:void 0})]}),(0,q.jsx)(f,{name:`email`}),(0,q.jsxs)(`label`,{htmlFor:`mobile`,children:[`Mobile number `,(0,q.jsx)(`span`,{children:`(Optional)`})]}),(0,q.jsxs)(`div`,{className:`customer-input ${a.mobile?`has-error`:``}`,children:[(0,q.jsx)(Ji,{size:18}),(0,q.jsx)(`input`,{id:`mobile`,type:`tel`,name:`mobile`,placeholder:`Enter mobile number`,value:t.mobile,onChange:l,maxLength:20,autoComplete:`tel`,"aria-invalid":!!a.mobile,"aria-describedby":a.mobile?`mobile-error`:void 0})]}),(0,q.jsx)(f,{name:`mobile`}),(0,q.jsx)(`label`,{htmlFor:`password`,children:`Password`}),(0,q.jsxs)(`div`,{className:`customer-input ${a.password?`has-error`:``}`,children:[(0,q.jsx)(wi,{size:18}),(0,q.jsx)(`input`,{id:`password`,type:`password`,name:`password`,placeholder:`Minimum 8 characters`,value:t.password,onChange:l,autoComplete:`new-password`,"aria-invalid":!!a.password,"aria-describedby":a.password?`password-error`:void 0})]}),(0,q.jsx)(f,{name:`password`}),(0,q.jsx)(`label`,{htmlFor:`confirm_password`,children:`Confirm password`}),(0,q.jsxs)(`div`,{className:`customer-input ${a.confirm_password?`has-error`:``}`,children:[(0,q.jsx)(wi,{size:18}),(0,q.jsx)(`input`,{id:`confirm_password`,type:`password`,name:`confirm_password`,placeholder:`Re-enter your password`,value:t.confirm_password,onChange:l,autoComplete:`new-password`,"aria-invalid":!!a.confirm_password,"aria-describedby":a.confirm_password?`confirm_password-error`:void 0})]}),(0,q.jsx)(f,{name:`confirm_password`}),r&&(0,q.jsxs)(`p`,{className:`error-message`,role:`alert`,children:[(0,q.jsx)(Br,{size:18}),(0,q.jsx)(`span`,{children:r})]}),(0,q.jsx)(`button`,{className:`customer-primary-btn`,disabled:s,children:s?`Creating account...`:`Create account`})]}),(0,q.jsxs)(`p`,{className:`customer-auth-footer`,children:[`Already have an account? `,(0,q.jsx)(G,{to:`/customerlogin`,children:`Login`})]})]})})]})}var pu=`
.ac {
  --red: #c91f32;
  --red-dark: #9f1020;
  --soft: #fff0f1;
  --line: #efdfe1;
  --ink: #2b171b;
  --muted: #7d6468;
  min-height: 100vh;
  background: #fbf7f7;
  color: var(--ink);
  font-family: "DM Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
}
.ac *, .ac *::before, .ac *::after { box-sizing: border-box; }
.ac-wrap { max-width: 1040px; margin: 0 auto; padding: 32px 18px 72px; }
.ac-head { margin-bottom: 22px; }
.ac-head h1 { margin: 0 0 4px; font-size: clamp(26px, 4vw, 34px); line-height: 1.15; letter-spacing: -0.03em; }
.ac-muted, .ac-head p { margin: 0; color: var(--muted); font-size: 13.5px; line-height: 1.5; }

.ac-layout { display: grid; grid-template-columns: 300px minmax(0, 1fr); gap: 18px; align-items: start; }
.ac-main { display: grid; grid-template-columns: minmax(0, 1fr); gap: 18px; }
.ac-card { background: #fff; border: 1px solid var(--line); border-radius: 16px; padding: 22px; }
.ac-card-head { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; margin-bottom: 18px; }
.ac-card h2 { margin: 0 0 2px; font-size: 18px; letter-spacing: -0.01em; }
.ac-card h3 { margin: 0; font-size: 15px; }

/* buttons */
.ac-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 7px;
  padding: 10px 16px; border-radius: 10px; border: 1px solid var(--red);
  background: var(--red); color: #fff;
  font: inherit; font-size: 13.5px; font-weight: 700; line-height: 1;
  text-decoration: none; cursor: pointer; transition: background .2s, border-color .2s;
}
.ac-btn:hover:not(:disabled) { background: var(--red-dark); border-color: var(--red-dark); }
.ac-btn.ghost { background: #fff; color: var(--red-dark); border-color: #e5bfc3; }
.ac-btn.ghost:hover:not(:disabled) { background: var(--soft); border-color: var(--red); }
.ac-btn:disabled { opacity: .65; cursor: not-allowed; }
.ac-btn.block { width: 100%; }
.ac-text-btn {
  display: inline-flex; align-items: center; gap: 5px; padding: 4px 0;
  border: 0; background: none; color: var(--red-dark);
  font: inherit; font-size: 12.5px; font-weight: 700; text-decoration: none; cursor: pointer;
}
.ac-text-btn:hover { text-decoration: underline; }
.ac-text-btn.quiet { color: var(--muted); }
.ac :is(a, button):focus-visible { outline: 2px solid var(--red); outline-offset: 2px; }

/* profile */
.ac-profile { text-align: center; }
.ac-avatar {
  width: 72px; height: 72px; margin: 0 auto 12px; border-radius: 50%;
  display: grid; place-items: center;
  background: var(--soft); color: var(--red-dark); font-size: 24px; font-weight: 800;
}
.ac-profile h2 { overflow-wrap: anywhere; }
.ac-info { list-style: none; margin: 18px 0; padding: 16px 0 0; border-top: 1px solid var(--line); display: grid; gap: 12px; text-align: left; }
.ac-info li { display: flex; align-items: center; gap: 10px; font-size: 13.5px; overflow-wrap: anywhere; min-width: 0; }
.ac-info svg { flex: none; color: var(--red); }
.ac-info .ac-verified { margin-left: auto; color: #136b39; }
.ac-profile > .ac-text-btn { margin-top: 14px; }

/* forms */
.ac-form { display: grid; gap: 12px; text-align: left; }
.ac-form label { display: grid; gap: 6px; font-size: 12.5px; font-weight: 700; min-width: 0; }
.ac-form input:not([type="checkbox"]), .ac-form select {
  width: 100%; height: 44px; padding: 0 12px;
  border: 1px solid #e2cdd0; border-radius: 10px; background: #fff;
  color: var(--ink); font: inherit; font-size: 14px; font-weight: 500;
}
.ac-form :is(input, select):focus { outline: 2px solid var(--red); outline-offset: 1px; }
.ac-form input:disabled { background: #f6f1f2; color: var(--muted); cursor: not-allowed; }
.ac-form .ac-check { display: flex; align-items: center; gap: 9px; font-size: 13.5px; font-weight: 600; }
.ac-check input { width: 17px; height: 17px; margin: 0; accent-color: var(--red); }
.ac-actions { display: flex; flex-wrap: wrap; gap: 10px; }
.ac-address-form { margin-bottom: 18px; padding: 18px; border-radius: 12px; background: #fdf9f9; border: 1px solid var(--line); }
.ac-grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.ac-wide { grid-column: 1 / -1; }

/* orders */
.ac-orders { list-style: none; margin: 0; padding: 0; }
.ac-order { padding: 15px 0; border-top: 1px solid var(--line); }
.ac-order:last-child { padding-bottom: 0; }
.ac-order-row { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px 16px; }
.ac-no { font-size: 14.5px; font-weight: 800; overflow-wrap: anywhere; }
.ac-amount { font-size: 16px; font-weight: 800; }
.ac-badge {
  display: inline-block; margin-left: 8px; padding: 5px 9px; border-radius: 999px;
  background: #eef4ff; color: #2455a6; font-size: 11.5px; font-weight: 700; line-height: 1; text-transform: capitalize;
}
.ac-badge.good { background: #eaf7ef; color: #136b39; }
.ac-badge.bad { background: var(--soft); color: var(--red-dark); }
.ac-badge.warn { background: #fff6df; color: #855700; }
.ac-notice { margin: 10px 0 0; padding: 10px 12px; border-radius: 10px; background: #fff6df; color: #6f4b0c; font-size: 12.5px; }

/* addresses */
.ac-addresses { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(250px, 100%), 1fr)); gap: 12px; }
.ac-address { display: flex; flex-direction: column; padding: 16px; border: 1px solid var(--line); border-radius: 12px; overflow-wrap: anywhere; }
.ac-address.default { border-color: var(--red); background: #fffafa; }
.ac-type { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 10px; color: var(--muted); font-size: 12.5px; font-weight: 700; text-transform: capitalize; }
.ac-type > span:first-child { display: inline-flex; align-items: center; gap: 6px; }
.ac-default { display: inline-flex; align-items: center; gap: 4px; padding: 4px 9px; border-radius: 999px; background: var(--red); color: #fff; font-size: 11px; }
.ac-address p { margin: 3px 0 0; color: var(--muted); font-size: 13px; line-height: 1.55; }
.ac-address-actions { display: flex; flex-wrap: wrap; gap: 14px; margin-top: auto; padding-top: 14px; }

/* states */
.ac-alert { margin-bottom: 18px; padding: 13px 16px; border-radius: 12px; font-size: 13.5px; font-weight: 600; }
.ac-alert.error { background: var(--soft); border: 1px solid #f7c9ce; color: var(--red-dark); }
.ac-alert.success { background: #eaf7ef; border: 1px solid #bfe3cc; color: #136b39; }
.ac-empty { padding: 28px 16px; text-align: center; border: 1.5px dashed #e8cdd0; border-radius: 12px; }
.ac-empty svg { color: var(--red); }
.ac-empty h3 { margin: 8px 0 4px; }
.ac-empty .ac-btn { margin-top: 14px; }
.ac-skel { height: 220px; border-radius: 16px; background: linear-gradient(90deg, #fff, #fbeced, #fff); background-size: 200% 100%; animation: ac-shimmer 1.4s linear infinite; }
@keyframes ac-shimmer { from { background-position: 200% 0; } to { background-position: -200% 0; } }

@media (max-width: 800px) {
  .ac-layout { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 520px) {
  .ac-wrap { padding: 20px 12px 56px; }
  .ac-card { padding: 16px; }
  .ac-address-form { padding: 14px; }
  .ac-grid-2 { grid-template-columns: minmax(0, 1fr); }
  .ac-actions > * { flex: 1 1 100%; }
}
@media (prefers-reduced-motion: reduce) {
  .ac * { animation: none !important; transition: none !important; }
}
`,mu=e=>e==null?`—`:`₹${Number(e).toLocaleString(`en-IN`,{maximumFractionDigits:2})}`,hu=e=>String(e||`pending`).replaceAll(`_`,` `),gu=e=>{let t=String(e||`pending`).toLowerCase();return t===`delivered`?`good`:[`cancelled`,`canceled`,`failed`,`delivery_failed`,`rejected`].includes(t)?`bad`:[`pending`,`placed`,`processing`,`pending_payment`].includes(t)?`warn`:``},_u={full_name:``,mobile:``,address_line1:``,address_line2:``,city:``,state:``,pincode:``,address_type:`home`,is_default:!1};function vu(){let e=it(),[t,n]=(0,_.useState)(null),[r,i]=(0,_.useState)([]),[a,o]=(0,_.useState)([]),[s,c]=(0,_.useState)(!0),[l,u]=(0,_.useState)(``),[d,f]=(0,_.useState)({full_name:``,mobile:``}),[p,m]=(0,_.useState)(_u),[h,g]=(0,_.useState)(!1),[v,y]=(0,_.useState)(!1),[b,x]=(0,_.useState)(null),[S,C]=(0,_.useState)(!0),[w,T]=(0,_.useState)(!1),[E,D]=(0,_.useState)(!1),[O,k]=(0,_.useState)(``),[A,j]=(0,_.useState)(``);async function M(){try{let[e,t]=await Promise.all([ro(`/customer/me`),ro(`/customer/addresses`)]);n(e.customer),i(t.addresses||[]),c(!0),u(``),ro(`/orders/mine`).then(e=>o(e.orders||[])).catch(e=>u(e.message||`Unable to load orders.`)).finally(()=>c(!1)),f({full_name:e.customer.full_name||``,mobile:e.customer.mobile||``});let r=JSON.parse(localStorage.getItem(`customer_data`)||`{}`);to(eo(),{...r,...e.customer})}catch(t){if(t.message.toLowerCase().includes(`token`)||t.message.toLowerCase().includes(`session`)){no(),e(`/login`,{replace:!0});return}k(t.message)}finally{C(!1)}}(0,_.useEffect)(()=>{eo()?M():e(`/login`,{replace:!0})},[]);function N(e){f({...d,[e.target.name]:e.target.value})}async function P(e){e.preventDefault(),k(``),j(``),T(!0);try{let e=await ro(`/customer/me`,{method:`PUT`,body:JSON.stringify(d)});n(e.customer);let t=JSON.parse(localStorage.getItem(`customer_data`)||`{}`);to(eo(),{...t,...e.customer}),f({full_name:e.customer.full_name,mobile:e.customer.mobile||``}),g(!1),j(`Profile updated successfully.`)}catch(e){k(e.message)}finally{T(!1)}}function F(){f({full_name:t.full_name||``,mobile:t.mobile||``}),g(!1),k(``)}function ee(){x(null),m({..._u,full_name:t.full_name||``,mobile:t.mobile||``,is_default:r.length===0}),y(!0),k(``),j(``)}function te(e){x(e.id),m({full_name:e.full_name||``,mobile:e.mobile||``,address_line1:e.address_line1||``,address_line2:e.address_line2||``,city:e.city||``,state:e.state||``,pincode:e.pincode||``,address_type:e.address_type||`home`,is_default:!!e.is_default}),y(!0),k(``),j(``)}function I(e){let{name:t,value:n,type:r,checked:i}=e.target;m({...p,[t]:r===`checkbox`?i:n})}async function ne(e){e.preventDefault(),k(``),j(``),D(!0);try{let e=await ro(b?`/customer/addresses/${b}`:`/customer/addresses`,{method:b?`PUT`:`POST`,body:JSON.stringify(p)});j(e.message),y(!1),x(null),m(_u),await L()}catch(e){k(e.message)}finally{D(!1)}}async function L(){let e=await ro(`/customer/addresses`);i(e.addresses||[])}async function re(e){k(``),j(``);try{let t=await ro(`/customer/addresses/${e}/default`,{method:`PATCH`});await L(),j(t.message)}catch(e){k(e.message)}}async function R(e){if(window.confirm(`Are you sure you want to delete this address?`)){k(``),j(``);try{let t=await ro(`/customer/addresses/${e}`,{method:`DELETE`});await L(),j(t.message)}catch(e){k(e.message)}}}function z(){y(!1),x(null),m(_u),k(``)}function ie(){no(),e(`/`,{replace:!0})}function ae(e){return e===`home`?(0,q.jsx)(mi,{size:18}):e===`work`?(0,q.jsx)(vr,{size:18}):(0,q.jsx)(Mi,{size:18})}if(S)return(0,q.jsxs)(`div`,{className:`ac`,children:[(0,q.jsx)(`style`,{children:pu}),(0,q.jsx)(oo,{}),(0,q.jsx)(`main`,{className:`ac-wrap`,"aria-busy":`true`,"aria-label":`Loading your account`,children:(0,q.jsx)(`div`,{className:`ac-skel`})})]});if(!t)return(0,q.jsxs)(`div`,{className:`ac`,children:[(0,q.jsx)(`style`,{children:pu}),(0,q.jsx)(oo,{}),(0,q.jsx)(`main`,{className:`ac-wrap`,children:(0,q.jsx)(`div`,{className:`ac-alert error`,role:`alert`,children:O||`Unable to load your account.`})})]});let oe=String(t.full_name||`?`).trim().split(/\s+/).slice(0,2).map(e=>e.charAt(0).toUpperCase()).join(``);return(0,q.jsxs)(`div`,{className:`ac`,children:[(0,q.jsx)(`style`,{children:pu}),(0,q.jsx)(oo,{}),(0,q.jsxs)(`main`,{className:`ac-wrap`,children:[(0,q.jsxs)(`header`,{className:`ac-head`,children:[(0,q.jsx)(`h1`,{children:`My Account`}),(0,q.jsx)(`p`,{children:`Manage your profile, orders and delivery addresses.`})]}),O&&(0,q.jsx)(`div`,{className:`ac-alert error`,role:`alert`,children:O}),A&&(0,q.jsx)(`div`,{className:`ac-alert success`,role:`status`,children:A}),(0,q.jsxs)(`div`,{className:`ac-layout`,children:[(0,q.jsxs)(`aside`,{className:`ac-card ac-profile`,"aria-label":`Personal information`,children:[h?(0,q.jsxs)(`form`,{onSubmit:P,className:`ac-form`,children:[(0,q.jsx)(`h2`,{children:`Edit profile`}),(0,q.jsxs)(`label`,{children:[`Full Name`,(0,q.jsx)(`input`,{name:`full_name`,value:d.full_name,onChange:N,maxLength:150,required:!0,autoFocus:!0})]}),(0,q.jsxs)(`label`,{children:[`Email Address`,(0,q.jsx)(`input`,{value:t.email,disabled:!0})]}),(0,q.jsxs)(`label`,{children:[`Mobile Number`,(0,q.jsx)(`input`,{name:`mobile`,type:`tel`,value:d.mobile,onChange:N,maxLength:20,placeholder:`Enter mobile number`})]}),(0,q.jsxs)(`button`,{className:`ac-btn block`,disabled:w,children:[(0,q.jsx)(sa,{size:15}),w?`Saving...`:`Save Changes`]}),(0,q.jsxs)(`button`,{type:`button`,className:`ac-btn ghost block`,onClick:F,children:[(0,q.jsx)(Za,{size:15}),` Cancel`]})]}):(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(`div`,{className:`ac-avatar`,"aria-hidden":`true`,children:oe}),(0,q.jsx)(`h2`,{children:t.full_name}),(0,q.jsxs)(`p`,{className:`ac-muted`,children:[`Customer since `,new Date(t.created_at).toLocaleDateString(`en-IN`)]}),(0,q.jsxs)(`ul`,{className:`ac-info`,children:[(0,q.jsxs)(`li`,{children:[(0,q.jsx)(Ai,{size:16}),` `,t.email,(0,q.jsx)(da,{size:16,className:`ac-verified`})]}),(0,q.jsxs)(`li`,{children:[(0,q.jsx)(Ji,{size:16}),` `,t.mobile||`Mobile not added`]})]}),(0,q.jsxs)(`button`,{type:`button`,className:`ac-btn ghost block`,onClick:()=>{g(!0),k(``),j(``)},children:[(0,q.jsx)(Wi,{size:15}),` Edit profile`]})]}),(0,q.jsxs)(`button`,{type:`button`,className:`ac-text-btn quiet`,onClick:ie,children:[(0,q.jsx)(Oi,{size:15}),` Logout`]})]}),(0,q.jsxs)(`div`,{className:`ac-main`,children:[(0,q.jsxs)(`section`,{className:`ac-card`,children:[(0,q.jsxs)(`div`,{className:`ac-card-head`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`h2`,{children:`Recent Orders`}),(0,q.jsx)(`p`,{className:`ac-muted`,children:s?`Loading your recent orders...`:`${a.length} order(s) placed`})]}),(0,q.jsxs)(G,{to:`/account/orders`,className:`ac-btn ghost`,children:[`View all `,(0,q.jsx)(Pr,{size:15})]})]}),s?null:l?(0,q.jsx)(`div`,{className:`ac-alert error`,role:`alert`,children:l}):a.length===0?(0,q.jsxs)(`div`,{className:`ac-empty`,children:[(0,q.jsx)(ha,{size:28}),(0,q.jsx)(`h3`,{children:`No orders yet`}),(0,q.jsx)(`p`,{className:`ac-muted`,children:`Your placed orders and delivery updates will appear here.`}),(0,q.jsx)(G,{to:`/products`,className:`ac-btn`,children:`Start Shopping`})]}):(0,q.jsx)(`ul`,{className:`ac-orders`,children:a.slice(0,3).map(e=>(0,q.jsxs)(`li`,{className:`ac-order`,children:[(0,q.jsxs)(`div`,{className:`ac-order-row`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`span`,{className:`ac-no`,children:e.order_number}),(0,q.jsx)(`span`,{className:`ac-badge ${gu(e.order_status)}`,children:hu(e.order_status)})]}),e.total_amount!=null&&(0,q.jsx)(`span`,{className:`ac-amount`,children:mu(e.total_amount)})]}),(0,q.jsxs)(`p`,{className:`ac-muted`,children:[e.created_at?new Date(e.created_at).toLocaleDateString(`en-IN`,{day:`2-digit`,month:`short`,year:`numeric`}):`Date unavailable`,` · `,String(e.payment_method||``).toUpperCase(),` `,hu(e.payment_status)]}),(0,q.jsxs)(`div`,{className:`ac-order-row`,children:[(0,q.jsxs)(`span`,{className:`ac-muted`,children:[`Items `,mu(e.subtotal),(e.shipping_status===`quoted`||Number(e.shipping_charge)>0)&&` · Delivery ${mu(e.shipping_charge)}`]}),(0,q.jsxs)(G,{to:`/account/orders/${e.id}`,className:`ac-text-btn`,"aria-label":`View details for order ${e.order_number}`,children:[`View details `,(0,q.jsx)(Pr,{size:14})]})]}),e.shipping_status===`quoted`&&e.quote_response===`pending`&&(0,q.jsx)(`p`,{className:`ac-notice`,children:`Shipping quote received. Open the order to approve or reject it.`})]},e.id))})]}),(0,q.jsxs)(`section`,{className:`ac-card`,children:[(0,q.jsxs)(`div`,{className:`ac-card-head`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`h2`,{children:`Delivery Addresses`}),(0,q.jsxs)(`p`,{className:`ac-muted`,children:[r.length,` saved address(es)`]})]}),!v&&r.length>0&&(0,q.jsxs)(`button`,{type:`button`,className:`ac-btn`,onClick:ee,children:[(0,q.jsx)(Y,{size:16}),` Add Address`]})]}),v&&(0,q.jsxs)(`form`,{onSubmit:ne,className:`ac-form ac-address-form`,children:[(0,q.jsx)(`h3`,{children:b?`Edit Address`:`Add New Address`}),(0,q.jsxs)(`div`,{className:`ac-grid-2`,children:[(0,q.jsxs)(`label`,{children:[`Full Name *`,(0,q.jsx)(`input`,{name:`full_name`,value:p.full_name,onChange:I,maxLength:150,required:!0,autoFocus:!0})]}),(0,q.jsxs)(`label`,{children:[`Mobile Number *`,(0,q.jsx)(`input`,{name:`mobile`,type:`tel`,value:p.mobile,onChange:I,maxLength:20,required:!0})]}),(0,q.jsxs)(`label`,{className:`ac-wide`,children:[`House / Flat / Building *`,(0,q.jsx)(`input`,{name:`address_line1`,value:p.address_line1,onChange:I,maxLength:255,required:!0})]}),(0,q.jsxs)(`label`,{className:`ac-wide`,children:[`Street / Area / Landmark`,(0,q.jsx)(`input`,{name:`address_line2`,value:p.address_line2,onChange:I,maxLength:255})]}),(0,q.jsxs)(`label`,{children:[`City *`,(0,q.jsx)(`input`,{name:`city`,value:p.city,onChange:I,maxLength:100,required:!0})]}),(0,q.jsxs)(`label`,{children:[`State *`,(0,q.jsx)(`input`,{name:`state`,value:p.state,onChange:I,maxLength:100,required:!0})]}),(0,q.jsxs)(`label`,{children:[`PIN Code *`,(0,q.jsx)(`input`,{name:`pincode`,value:p.pincode,onChange:I,maxLength:10,inputMode:`numeric`,required:!0})]}),(0,q.jsxs)(`label`,{children:[`Address Type`,(0,q.jsxs)(`select`,{name:`address_type`,value:p.address_type,onChange:I,children:[(0,q.jsx)(`option`,{value:`home`,children:`Home`}),(0,q.jsx)(`option`,{value:`work`,children:`Work`}),(0,q.jsx)(`option`,{value:`other`,children:`Other`})]})]})]}),(0,q.jsxs)(`label`,{className:`ac-check`,children:[(0,q.jsx)(`input`,{type:`checkbox`,name:`is_default`,checked:p.is_default,onChange:I}),`Set as default delivery address`]}),(0,q.jsxs)(`div`,{className:`ac-actions`,children:[(0,q.jsxs)(`button`,{className:`ac-btn`,disabled:E,children:[(0,q.jsx)(sa,{size:15}),E?`Saving...`:`Save Address`]}),(0,q.jsxs)(`button`,{type:`button`,className:`ac-btn ghost`,onClick:z,disabled:E,children:[(0,q.jsx)(Za,{size:15}),` Cancel`]})]})]},b||`new`),r.length===0&&!v&&(0,q.jsxs)(`div`,{className:`ac-empty`,children:[(0,q.jsx)(Mi,{size:28}),(0,q.jsx)(`h3`,{children:`No delivery addresses yet`}),(0,q.jsx)(`p`,{className:`ac-muted`,children:`Add an address for faster checkout and delivery.`}),(0,q.jsxs)(`button`,{type:`button`,className:`ac-btn`,onClick:ee,children:[(0,q.jsx)(Y,{size:15}),` Add Your First Address`]})]}),(0,q.jsx)(`div`,{className:`ac-addresses`,children:r.map(e=>(0,q.jsxs)(`article`,{className:`ac-address${e.is_default?` default`:``}`,children:[(0,q.jsxs)(`div`,{className:`ac-type`,children:[(0,q.jsxs)(`span`,{children:[ae(e.address_type),` `,e.address_type]}),!!e.is_default&&(0,q.jsxs)(`span`,{className:`ac-default`,children:[(0,q.jsx)(Ca,{size:11}),` Default`]})]}),(0,q.jsx)(`h3`,{children:e.full_name}),(0,q.jsx)(`p`,{children:e.address_line1}),e.address_line2&&(0,q.jsx)(`p`,{children:e.address_line2}),(0,q.jsxs)(`p`,{children:[e.city,`, `,e.state,` - `,e.pincode]}),(0,q.jsxs)(`p`,{children:[`Mobile: `,e.mobile]}),(0,q.jsxs)(`div`,{className:`ac-address-actions`,children:[(0,q.jsxs)(`button`,{type:`button`,className:`ac-text-btn`,onClick:()=>te(e),children:[(0,q.jsx)(Ki,{size:13}),` Edit`]}),!e.is_default&&(0,q.jsxs)(`button`,{type:`button`,className:`ac-text-btn`,onClick:()=>re(e.id),children:[(0,q.jsx)(Ca,{size:13}),` Set default`]}),(0,q.jsxs)(`button`,{type:`button`,className:`ac-text-btn quiet`,onClick:()=>R(e.id),children:[(0,q.jsx)(Ta,{size:13}),` Delete`]})]})]},e.id))})]})]})]})]})]})}var yu=e=>`₹${Number(e||0).toLocaleString(`en-IN`,{maximumFractionDigits:2})}`;function bu(){let e=it(),{cart:t,cartTotal:n,cartDeliveryTotal:r,clearCart:i}=Ln(),[a,o]=(0,_.useState)([]),[s,c]=(0,_.useState)(``),[l,u]=(0,_.useState)(`cod`),[d,f]=(0,_.useState)(!0),[p,m]=(0,_.useState)(!1),[h,g]=(0,_.useState)(``),[v,y]=(0,_.useState)(null);(0,_.useEffect)(()=>{eo()?t.length?ro(`/customer/addresses`).then(e=>{let t=e.addresses||[];o(t);let n=t.find(e=>e.is_default)||t[0];n&&c(String(n.id))}).catch(e=>g(e.message)).finally(()=>f(!1)):e(`/cart`,{replace:!0}):e(`/login?redirect=/checkout`,{replace:!0})},[e,t.length]);async function b(e){if(e.preventDefault(),g(``),!s)g(`Please add a delivery address in your account before checkout.`);else{m(!0);try{let e=await ro(`/orders`,{method:`POST`,body:JSON.stringify({address_id:Number(s),payment_method:l,items:t.map(e=>({id:e.id,quantity:e.quantity}))})});i(),y(e.order)}catch(e){g(e.message)}finally{m(!1)}}}return(0,q.jsxs)(`div`,{className:`checkout-page`,children:[(0,q.jsx)(`style`,{children:xu}),(0,q.jsx)(oo,{}),(0,q.jsxs)(`main`,{className:`checkout-main`,children:[(0,q.jsx)(`h1`,{className:`checkout-title`,children:`Checkout`}),(0,q.jsx)(`p`,{className:`checkout-muted`,children:`Confirm your delivery details and payment preference.`}),d?(0,q.jsx)(`p`,{children:`Loading your saved addresses…`}):v?(0,q.jsxs)(`section`,{className:`checkout-panel`,children:[(0,q.jsx)(`h2`,{children:`Order request received`}),(0,q.jsxs)(`p`,{children:[`Your order number is `,(0,q.jsx)(`strong`,{children:v.order_number}),`.`]}),(0,q.jsxs)(`p`,{children:[`Items subtotal: `,(0,q.jsx)(`strong`,{children:yu(v.subtotal)})]}),(0,q.jsxs)(`p`,{children:[`Delivery charges: `,(0,q.jsx)(`strong`,{children:yu(v.shipping_charge)})]}),(0,q.jsxs)(`p`,{children:[`Order total: `,(0,q.jsx)(`strong`,{children:yu(v.total_amount)})]}),(0,q.jsx)(`p`,{children:`Your order has been placed with the delivery charge calculated from the products in your cart.`}),(0,q.jsxs)(`div`,{className:`checkout-actions`,children:[(0,q.jsx)(`button`,{onClick:()=>e(`/account/orders`),className:`checkout-button`,children:`View my orders`}),(0,q.jsx)(G,{to:`/products`,className:`checkout-link`,children:`Continue shopping`})]})]}):(0,q.jsxs)(`form`,{onSubmit:b,className:`checkout-grid`,children:[(0,q.jsxs)(`section`,{className:`checkout-panel`,children:[(0,q.jsx)(`h2`,{children:`1. Delivery address`}),a.length?a.map(e=>(0,q.jsxs)(`label`,{className:`checkout-address${s===String(e.id)?` is-selected`:``}`,children:[(0,q.jsx)(`input`,{type:`radio`,name:`address`,value:e.id,checked:s===String(e.id),onChange:()=>c(String(e.id))}),(0,q.jsxs)(`span`,{children:[(0,q.jsxs)(`strong`,{children:[e.full_name,` · `,e.mobile]}),(0,q.jsx)(`br`,{}),e.address_line1,e.address_line2?`, ${e.address_line2}`:``,`, `,e.city,`, `,e.state,` - `,e.pincode,e.is_default?(0,q.jsx)(`small`,{className:`checkout-default`,children:`Default address`}):null]})]},e.id)):(0,q.jsx)(`p`,{children:`You haven't saved a delivery address yet. Add one from your account, then return to checkout.`}),(0,q.jsx)(G,{to:`/account`,className:`checkout-link`,children:`Manage delivery addresses`}),(0,q.jsx)(`h2`,{className:`checkout-payment-title`,children:`2. Payment method`}),(0,q.jsxs)(`label`,{className:`checkout-choice`,children:[(0,q.jsx)(`input`,{type:`radio`,name:`payment`,value:`cod`,checked:l===`cod`,onChange:()=>u(`cod`)}),(0,q.jsx)(`span`,{children:`Cash on Delivery`})]}),(0,q.jsxs)(`label`,{className:`checkout-choice`,children:[(0,q.jsx)(`input`,{type:`radio`,name:`payment`,value:`razorpay`,checked:l===`razorpay`,onChange:()=>u(`razorpay`)}),(0,q.jsx)(`span`,{children:`Online payment (Razorpay) — available after shipping quote`})]}),(0,q.jsx)(`p`,{className:`checkout-note`,children:`Shipping charges are confirmed manually by our team. Online payment is not collected until the final amount is confirmed.`})]}),(0,q.jsxs)(`aside`,{className:`checkout-panel`,children:[(0,q.jsx)(`h2`,{children:`Order summary`}),t.map(e=>(0,q.jsxs)(`div`,{className:`checkout-item`,children:[(0,q.jsxs)(`span`,{children:[e.name,` × `,e.quantity,(0,q.jsxs)(`small`,{className:`checkout-item-delivery`,children:[`Delivery: `,yu(e.delivery_charge),` × `,e.quantity]})]}),(0,q.jsx)(`strong`,{children:yu(e.price*e.quantity)})]},e.id)),(0,q.jsxs)(`div`,{className:`checkout-row`,children:[(0,q.jsx)(`span`,{children:`Subtotal`}),(0,q.jsx)(`strong`,{children:yu(n)})]}),(0,q.jsxs)(`div`,{className:`checkout-row`,children:[(0,q.jsx)(`span`,{children:`Delivery charges`}),(0,q.jsx)(`strong`,{children:yu(r)})]}),(0,q.jsxs)(`div`,{className:`checkout-row checkout-total`,children:[(0,q.jsx)(`strong`,{children:`Estimated total`}),(0,q.jsx)(`strong`,{children:yu(n+r)})]}),(0,q.jsx)(`p`,{className:`checkout-note`,children:`Delivery is calculated as each product's delivery charge multiplied by its quantity.`}),h&&(0,q.jsx)(`p`,{role:`alert`,className:`checkout-error`,children:h}),(0,q.jsx)(`button`,{disabled:p||!a.length,type:`submit`,className:`checkout-button checkout-submit`,children:p?`Placing order…`:`Place order`}),(0,q.jsx)(G,{to:`/cart`,className:`checkout-link checkout-back`,children:`Back to cart`})]})]})]})]})}var xu=`
.checkout-page { min-height: 100vh; background: #ffffff; color: #351b20; }
.checkout-main { box-sizing: border-box; width: 100%; max-width: 1050px; margin: 0 auto; padding: 36px 18px 70px; }
.checkout-title { color: #9f1020; }
.checkout-muted { color: #795c60; }
.checkout-grid { display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(280px, .8fr); gap: 22px; align-items: start; }
.checkout-panel { box-sizing: border-box; min-width: 0; overflow-wrap: anywhere; background: #fff; border: 1px solid #f0cbd0; border-radius: 18px; padding: 22px; box-shadow: 0 12px 30px rgba(110,20,30,.05); }
.checkout-address, .checkout-choice { display: flex; gap: 10px; border: 1px solid #ead4d7; cursor: pointer; }
.checkout-address { padding: 14px; border-width: 2px; border-radius: 12px; margin-bottom: 10px; }
.checkout-address.is-selected { border-color: #d5283a; }
.checkout-choice { align-items: center; padding: 12px; border-radius: 10px; margin: 8px 0; }
.checkout-address input, .checkout-choice input { flex-shrink: 0; }
.checkout-address span, .checkout-choice span { min-width: 0; }
.checkout-default { display: block; color: #13804a; }
.checkout-payment-title { margin-top: 28px; }
.checkout-note { color: #795c60; font-size: 13px; }
.checkout-item { display: flex; justify-content: space-between; gap: 12px; padding: 10px 0; border-bottom: 1px solid #f0e1e3; }
.checkout-item > span { min-width: 0; }
.checkout-item > strong, .checkout-row > strong:last-child { white-space: nowrap; }
.checkout-item-delivery { display: block; color: #795c60; margin-top: 4px; }
.checkout-row { display: flex; justify-content: space-between; gap: 12px; margin-top: 10px; }
.checkout-total { margin-top: 12px; padding-top: 12px; border-top: 1px solid #f0e1e3; font-size: 17px; }
.checkout-error { color: #b42332; }
.checkout-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 16px; }
.checkout-button { background: #c91f32; color: #fff; border: 0; border-radius: 10px; padding: 12px 18px; font-weight: 700; cursor: pointer; }
.checkout-button:disabled { opacity: .6; cursor: not-allowed; }
.checkout-submit { width: 100%; }
.checkout-link { color: #a31324; }
.checkout-back { display: block; margin-top: 14px; }

@media (max-width: 760px) {
  .checkout-main { padding: 24px 14px 48px; }
  .checkout-grid { grid-template-columns: minmax(0, 1fr); gap: 16px; }
  .checkout-panel { padding: 16px; border-radius: 14px; }
  .checkout-actions { flex-direction: column; align-items: stretch; text-align: center; }
  .checkout-button { min-height: 48px; }
}
`,Su=`
.co {
  --red: #c91f32;
  --red-dark: #9f1020;
  --soft: #fff0f1;
  --line: #efdfe1;
  --ink: #2b171b;
  --muted: #7d6468;
  min-height: 100vh;
  background: #fbf7f7;
  color: var(--ink);
  font-family: "DM Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
}
.co *, .co *::before, .co *::after { box-sizing: border-box; }
.co-wrap { max-width: 880px; margin: 0 auto; padding: 32px 18px 72px; }

.co-header { display: flex; align-items: flex-end; justify-content: space-between; flex-wrap: wrap; gap: 14px; margin-bottom: 22px; }
.co-header h1 { margin: 0 0 4px; font-size: clamp(26px, 4vw, 34px); line-height: 1.15; letter-spacing: -0.03em; }
.co-header p { margin: 0; color: var(--muted); font-size: 14px; }

.co-btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 6px;
  padding: 11px 18px; border-radius: 10px; border: 1px solid var(--red);
  background: var(--red); color: #fff;
  font: inherit; font-size: 13.5px; font-weight: 700; line-height: 1;
  text-decoration: none; cursor: pointer;
  transition: background .2s, color .2s;
}
.co-btn:hover { background: var(--red-dark); border-color: var(--red-dark); }
.co-btn.ghost { background: #fff; color: var(--red-dark); border-color: #e5bfc3; }
.co-btn.ghost:hover { background: var(--soft); border-color: var(--red); }
.co :is(.co-btn, .co-tab):focus-visible { outline: 2px solid var(--red); outline-offset: 2px; }

/* toolbar */
.co-toolbar { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; margin-bottom: 18px; }
.co-tabs { display: flex; gap: 6px; overflow-x: auto; max-width: 100%; padding: 3px; }
.co-tab {
  display: inline-flex; align-items: center; gap: 7px; white-space: nowrap;
  padding: 8px 14px; border-radius: 999px; border: 1px solid var(--line);
  background: #fff; color: var(--muted);
  font: inherit; font-size: 13px; font-weight: 700; cursor: pointer;
}
.co-tab span { font-size: 11px; opacity: .75; }
.co-tab[aria-pressed="true"] { background: var(--ink); border-color: var(--ink); color: #fff; }
.co-search {
  flex: 1 1 200px; max-width: 260px; padding: 10px 14px;
  border: 1px solid var(--line); border-radius: 10px; background: #fff;
  color: var(--ink); font: inherit; font-size: 13.5px;
}
.co-search:focus { outline: 2px solid var(--red); outline-offset: 1px; }

/* cards */
.co-list { display: grid; gap: 14px; }
.co-card { background: #fff; border: 1px solid var(--line); border-radius: 16px; transition: border-color .2s, box-shadow .2s; }
.co-card:hover { border-color: #e3adb3; box-shadow: 0 16px 32px -24px rgba(122, 11, 20, .5); }
.co-top { display: flex; align-items: flex-start; justify-content: space-between; flex-wrap: wrap; gap: 10px; padding: 18px 20px 0; }
.co-no { display: block; margin: 0; font-size: 16px; font-weight: 800; letter-spacing: -0.01em; overflow-wrap: anywhere; }
.co-date { display: block; margin-top: 3px; color: var(--muted); font-size: 12.5px; }

.co-badges { display: flex; flex-wrap: wrap; gap: 6px; }
.co-badge {
  display: inline-flex; align-items: center; gap: 6px; padding: 6px 11px;
  border-radius: 999px; background: #f4f1f1; color: #6f5c5f;
  font-size: 12px; font-weight: 700; line-height: 1; white-space: nowrap; text-transform: capitalize;
}

.co-badge::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
.co-badge.warn { background: #fff6df; color: #855700; }
.co-badge.info { background: #eef4ff; color: #2455a6; }
.co-badge.good { background: #eaf7ef; color: #136b39; }
.co-badge.bad, .co-badge.returned { background: var(--soft); color: var(--red-dark); }

/* progress tracker */
.co-track { display: grid; grid-template-columns: repeat(4, 1fr); margin: 20px 8px 0; padding: 0; list-style: none; }
.co-step { position: relative; padding-top: 22px; text-align: center; color: var(--muted); font-size: 12px; font-weight: 600; }
.co-step::before {
  content: ""; position: absolute; z-index: 1; top: 0; left: calc(50% - 7px);
  width: 14px; height: 14px; border-radius: 50%; background: #fff; border: 3px solid #e6d6d8;
}
.co-step::after { content: ""; position: absolute; top: 6px; right: 50%; width: 100%; height: 2px; background: #e6d6d8; }
.co-step:first-child::after { display: none; }
.co-step.done { color: var(--ink); }
.co-step.done::before { border-color: var(--red); background: var(--red); }
.co-step.done::after { background: var(--red); }
.co-step.now::before { background: #fff; box-shadow: 0 0 0 4px var(--soft); }

.co-refund {
  margin: 16px 20px 0; padding: 11px 14px; border-radius: 10px;
  background: #fff6df; color: #6f4b0c; font-size: 13px; line-height: 1.5;
}
.co-refund span { text-transform: capitalize; }

.co-bottom {
  display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 14px;
  margin-top: 18px; padding: 16px 20px; border-top: 1px solid var(--line);
}
.co-total { display: block; font-size: 21px; font-weight: 800; letter-spacing: -0.02em; }
.co-break { display: block; margin-top: 3px; color: var(--muted); font-size: 12.5px; line-height: 1.5; }

/* states */
.co-alert {
  display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;
  margin-bottom: 18px; padding: 13px 16px; border-radius: 12px;
  background: var(--soft); border: 1px solid #f7c9ce; color: var(--red-dark);
  font-size: 13.5px; font-weight: 600;
}
.co-empty { padding: 52px 22px; text-align: center; background: #fff; border: 1.5px dashed #e8cdd0; border-radius: 16px; }
.co-empty h2 { margin: 0 0 6px; font-size: 19px; }
.co-empty p { margin: 0 0 18px; color: var(--muted); font-size: 14px; }
.co-skel {
  height: 210px; border-radius: 16px; border: 1px solid var(--line);
  background: linear-gradient(90deg, #fff 0%, #fbeced 50%, #fff 100%);
  background-size: 200% 100%; animation: co-shimmer 1.4s linear infinite;
}
@keyframes co-shimmer { from { background-position: 200% 0; } to { background-position: -200% 0; } }

@media (max-width: 520px) {
  .co-wrap { padding: 20px 12px 56px; }
  .co-header .co-btn, .co-bottom .co-btn { width: 100%; }
  .co-search { max-width: none; flex-basis: 100%; }
  .co-top, .co-bottom { padding-left: 16px; padding-right: 16px; }
  .co-track { margin-left: 4px; margin-right: 4px; }
  .co-step { font-size: 11px; }
  .co-refund { margin-left: 16px; margin-right: 16px; }
}
@media (prefers-reduced-motion: reduce) {
  .co *, .co *::before { animation: none !important; transition: none !important; }
}
`,Cu=e=>e==null?`₹0`:`₹${Number(e).toLocaleString(`en-IN`,{maximumFractionDigits:2})}`,wu=e=>String(e||``).replaceAll(`_`,` `),Tu=e=>String(e||``).toLowerCase(),Eu=`Asia/Kolkata`;function Du(e){if(e==null||e===``)return null;if(e instanceof Date)return Number.isNaN(e.getTime())?null:e;let t=String(e).trim();if(!t)return null;let n=/^\d{4}-\d{2}-\d{2}$/.test(t),r=/[T ]\d{2}:\d{2}.*(?:Z|[+-]\d{2}:?\d{2})$/i.test(t),i=n?`${t}T00:00:00`:t.includes(`T`)?t:t.replace(` `,`T`),a=new Date(r?i:`${i}+05:30`);return Number.isNaN(a.getTime())?null:a}function Ou(e){let t=Du(e);return t?new Intl.DateTimeFormat(`en-IN`,{timeZone:Eu,dateStyle:`medium`,timeStyle:`short`}).format(t):`—`}var ku=Ou,Au=[`Placed`,`Processing`,`Shipped`,`Delivered`],ju={pending:0,placed:0,confirmed:0,processing:1,packed:1,shipped:2,out_for_delivery:2,delivered:3},Mu=[`cancelled`,`canceled`,`failed`,`rejected`];function Nu(e){let t=Tu(e);return[`delivered`,`paid`,`completed`,`verified`].includes(t)?`good`:[...Mu,`delivery_failed`].includes(t)?`bad`:[`pending`,`placed`,`processing`,`unpaid`,`pending_payment`].includes(t)?`warn`:`info`}function Pu(e){return e.return_status||e.product_return?.return_status||e.return?.return_status||``}function Fu(e){let t=Tu(Pu(e));return t?t===`completed`:e.order_status===`delivered`&&Tu(e.refund_status)===`refunded`}function Iu(e){if(Fu(e))return{text:`Returned`,tone:`returned`};let t=Tu(Pu(e));return t?[`rejected`,`inspection_failed`].includes(t)?{text:`Return ${wu(t)}`,tone:`bad`}:{text:`Return: ${wu(t)}`,tone:`warn`}:null}var Lu=[{id:`all`,name:`All`,match:()=>!0},{id:`active`,name:`Active`,match:e=>![...Mu,`delivered`].includes(Tu(e.order_status))},{id:`delivered`,name:`Delivered`,match:e=>Tu(e.order_status)===`delivered`&&!Fu(e)},{id:`returns`,name:`Returns`,match:e=>!!Pu(e)||Fu(e)},{id:`cancelled`,name:`Cancelled`,match:e=>Mu.includes(Tu(e.order_status))}];function Ru({order:e}){let t=ju[Tu(e.order_status)],n=Iu(e);return(0,q.jsxs)(`article`,{className:`co-card`,children:[(0,q.jsxs)(`div`,{className:`co-top`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`h2`,{className:`co-no`,children:e.order_number}),(0,q.jsxs)(`span`,{className:`co-date`,children:[`Placed `,ku(e.created_at)]})]}),(0,q.jsxs)(`div`,{className:`co-badges`,children:[(0,q.jsx)(`span`,{className:`co-badge ${Nu(e.order_status)}`,children:wu(e.order_status)}),n&&(0,q.jsx)(`span`,{className:`co-badge ${n.tone}`,children:n.text})]})]}),t!==void 0&&!n&&(0,q.jsx)(`ol`,{className:`co-track`,"aria-label":`Order progress`,children:Au.map((e,n)=>(0,q.jsx)(`li`,{className:`co-step${n<=t?` done`:``}${n===t&&n<Au.length-1?` now`:``}`,"aria-current":n===t?`step`:void 0,children:e},e))}),e.shipping_status===`quoted`&&e.quote_response===`pending`&&(0,q.jsx)(`div`,{className:`co-refund`,children:`Shipping quote received. Open the order to approve or reject it.`}),e.refund_status&&(0,q.jsxs)(`div`,{className:`co-refund`,children:[(0,q.jsxs)(`strong`,{children:[`Refund: `,wu(e.refund_status)]}),e.refund_amount!=null&&(0,q.jsxs)(q.Fragment,{children:[` · `,Cu(e.refund_amount)]}),e.refund_method&&(0,q.jsxs)(q.Fragment,{children:[` · `,(0,q.jsx)(`span`,{children:wu(e.refund_method)})]})]}),(0,q.jsxs)(`div`,{className:`co-bottom`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`span`,{className:`co-total`,children:e.total_amount==null?`Awaiting quote`:Cu(e.total_amount)}),(0,q.jsxs)(`span`,{className:`co-break`,children:[`Items `,Cu(e.subtotal),` · Delivery`,` `,e.shipping_status===`quoted`?Cu(e.shipping_charge):`awaiting quote`,(0,q.jsx)(`br`,{}),String(e.payment_method||``).toUpperCase(),` · `,wu(e.payment_status)]})]}),(0,q.jsx)(G,{to:`/account/orders/${e.id}`,className:`co-btn ghost`,"aria-label":`View details for order ${e.order_number}`,children:`View details →`})]})]})}function zu(){let e=it(),[t,n]=(0,_.useState)([]),[r,i]=(0,_.useState)(``),[a,o]=(0,_.useState)(!0),[s,c]=(0,_.useState)(`all`),[l,u]=(0,_.useState)(``),d=(0,_.useCallback)(()=>{o(!0),i(``),ro(`/orders/mine`).then(e=>n(e.orders||[])).catch(e=>i(e.message)).finally(()=>o(!1))},[]);(0,_.useEffect)(()=>{eo()?d():e(`/login?redirect=/account/orders`,{replace:!0})},[e,d]);let f=Lu.find(e=>e.id===s),p=t.filter(e=>f.match(e)&&Tu(e.order_number).includes(Tu(l.trim())));return(0,q.jsxs)(`div`,{className:`co`,children:[(0,q.jsx)(`style`,{children:Su}),(0,q.jsx)(oo,{}),(0,q.jsxs)(`main`,{className:`co-wrap`,children:[(0,q.jsxs)(`header`,{className:`co-header`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`h1`,{children:`My Orders`}),(0,q.jsx)(`p`,{children:`Track your purchases, returns and refunds.`})]}),(0,q.jsx)(G,{to:`/products`,className:`co-btn`,children:`Continue shopping →`})]}),r&&(0,q.jsxs)(`div`,{role:`alert`,className:`co-alert`,children:[r,(0,q.jsx)(`button`,{type:`button`,className:`co-btn ghost`,onClick:d,children:`Try again`})]}),a?(0,q.jsxs)(`div`,{className:`co-list`,"aria-busy":`true`,"aria-label":`Loading your orders`,children:[(0,q.jsx)(`div`,{className:`co-skel`}),(0,q.jsx)(`div`,{className:`co-skel`})]}):t.length?(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(`div`,{className:`co-toolbar`,children:[(0,q.jsx)(`div`,{className:`co-tabs`,role:`group`,"aria-label":`Filter orders`,children:Lu.map(e=>(0,q.jsxs)(`button`,{type:`button`,className:`co-tab`,"aria-pressed":s===e.id,onClick:()=>c(e.id),children:[e.name,(0,q.jsx)(`span`,{children:t.filter(e.match).length})]},e.id))}),(0,q.jsx)(`input`,{type:`search`,className:`co-search`,placeholder:`Search order number`,"aria-label":`Search by order number`,value:l,onChange:e=>u(e.target.value)})]}),p.length?(0,q.jsx)(`div`,{className:`co-list`,children:p.map(e=>(0,q.jsx)(Ru,{order:e},e.id))}):(0,q.jsxs)(`section`,{className:`co-empty`,children:[(0,q.jsx)(`h2`,{children:`No matching orders`}),(0,q.jsx)(`p`,{children:`Try a different filter or order number.`}),(0,q.jsx)(`button`,{type:`button`,className:`co-btn ghost`,onClick:()=>{c(`all`),u(``)},children:`Show all orders`})]})]}):!r&&(0,q.jsxs)(`section`,{className:`co-empty`,children:[(0,q.jsx)(`h2`,{children:`No orders yet`}),(0,q.jsx)(`p`,{children:`Your placed orders will appear here.`}),(0,q.jsx)(G,{to:`/products`,className:`co-btn`,children:`Browse products`})]})]})]})}var Bu=`
.od {
  --a1: #c91f32;
  --a2: #9f1020;
  --a3: #7a0b14;
  --soft: #ffffff;
  --line: #f0cbd0;
  --ink: #351b20;
  --muted: #795c60;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  min-height: 100vh;
  background: #ffffff;
  color: var(--ink);
  font-family: "DM Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
}
.od *, .od *::before, .od *::after { box-sizing: border-box; }
.od-main { width: 100%; max-width: 1000px; margin: 0 auto; padding: 24px 18px 72px; }

.od-back {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 16px;
  color: var(--a2);
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
  transition: transform .25s var(--ease);
}
.od-back:hover { transform: translateX(-3px); }

/* hero */
.od-hero {
  position: relative;
  overflow: hidden;
  padding: 28px;
  border-radius: 24px;
  color: #fff;
  background: linear-gradient(135deg, var(--a1) 0%, var(--a2) 55%, var(--a3) 100%);
  box-shadow: 0 30px 60px -38px rgba(122, 11, 20, 0.85);
}
.od-hero::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px);
  background-size: 44px 44px;
  mask-image: radial-gradient(ellipse at 85% 40%, #000 0%, transparent 70%);
  -webkit-mask-image: radial-gradient(ellipse at 85% 40%, #000 0%, transparent 70%);
  pointer-events: none;
}
.od-hero > * { position: relative; }
.od-hero-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 14px;
}
.od-eyebrow { font-size: 11px; font-weight: 800; letter-spacing: .16em; color: rgba(255,255,255,0.75); }
.od-hero h1 {
  margin: 8px 0 6px;
  font-size: clamp(24px, 4vw, 34px);
  line-height: 1.15;
  letter-spacing: -0.03em;
  overflow-wrap: anywhere;
}
.od-hero p { margin: 0; color: rgba(255,255,255,0.82); font-size: 13.5px; line-height: 1.5; }
.od-hero-actions { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.od-refresh {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 15px;
  border: 1.5px solid rgba(255,255,255,0.7);
  border-radius: 11px;
  background: transparent;
  color: #fff;
  font-family: inherit;
  font-size: 13px;
  font-weight: 700;
  line-height: 1;
  cursor: pointer;
  transition: background .25s ease, color .25s ease, transform .3s var(--ease);
}
.od-refresh:hover:not(:disabled) { background: #fff; color: var(--a2); transform: translateY(-2px); }
.od-refresh:disabled { opacity: .6; cursor: not-allowed; }
.od-refresh:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }

.od-pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 14px;
  border-radius: 999px;
  background: #fff;
  color: var(--a2);
  font-size: 12.5px;
  font-weight: 800;
  line-height: 1;
  white-space: nowrap;
}
.od-pill::before { content: ""; width: 7px; height: 7px; border-radius: 50%; background: currentColor; }
.od-pill.good { background: var(--soft); }

/* tracker */
.od-track {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  margin-top: 26px;
  padding: 18px 12px 14px;
  border-radius: 16px;
  background: rgba(255,255,255,0.12);
  border: 1px solid rgba(255,255,255,0.22);
}
.od-step { position: relative; display: flex; flex-direction: column; align-items: center; gap: 8px; text-align: center; }
.od-step::before {
  content: "";
  position: absolute;
  top: 17px;
  right: 50%;
  width: 100%;
  height: 3px;
  border-radius: 3px;
  background: rgba(255,255,255,0.3);
}
.od-step:first-child::before { display: none; }
.od-step.done::before, .od-step.current::before { background: #fff; }
.od-dot {
  position: relative;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(255,255,255,0.22);
  color: rgba(255,255,255,0.85);
  border: 2px solid rgba(255,255,255,0.4);
}
.od-step.done .od-dot { background: #fff; color: var(--a2); border-color: #fff; }
.od-step.current .od-dot { background: #fff; color: var(--a2); border-color: #fff; box-shadow: 0 0 0 5px rgba(255,255,255,0.28); }
.od-step span { font-size: 11.5px; font-weight: 700; color: rgba(255,255,255,0.72); line-height: 1.25; }
.od-step.done span, .od-step.current span { color: #fff; }

/* panels */
.od-panel {
  margin-top: 18px;
  padding: 22px;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 18px;
  box-shadow: 0 12px 30px rgba(110, 20, 30, 0.045);
}
.od-title {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 18px;
  color: var(--a3);
  font-size: 18px;
  line-height: 1.2;
  letter-spacing: -0.02em;
}
.od-title i {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  border-radius: 10px;
  background: var(--soft);
  color: var(--a1);
}
.od-muted { margin: 0; color: var(--muted); font-size: 14px; line-height: 1.6; }
.od-small { display: block; margin-top: 5px; color: #866d71; font-size: 12px; line-height: 1.4; }
.od-note { margin: 12px 0 0; color: #866d71; font-size: 12.5px; line-height: 1.6; }
.od-text { margin: 4px 0; color: var(--muted); font-size: 13px; line-height: 1.55; }

.od-alert, .od-ok {
  margin: 18px 0 0;
  padding: 13px 16px;
  border-radius: 12px;
  font-size: 13.5px;
  font-weight: 600;
  line-height: 1.5;
}
.od-alert { background: #fff0f1; border: 1px solid #f7c9ce; color: var(--a2); }
.od-ok { background: var(--soft); border: 1px solid var(--a1); color: var(--a3); }

/* summary tiles */
.od-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 14px;
}
.od-tile {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  padding: 14px;
  background: #fffafa;
  border: 1px solid #f7e1e4;
  border-radius: 14px;
}
.od-tile-icon {
  display: grid;
  place-items: center;
  flex: 0 0 40px;
  width: 40px;
  height: 40px;
  border-radius: 11px;
  background: var(--soft);
  color: var(--a2);
}
.od-tile small { display: block; color: #866d71; font-size: 11px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; }
.od-tile strong { display: block; margin-top: 4px; color: #492b30; font-size: 14px; line-height: 1.35; overflow-wrap: anywhere; }

.od-box {
  margin-top: 16px;
  padding: 14px;
  border-radius: 12px;
  background: #fffafa;
  border: 1px solid #f2e2e4;
}

/* items */
.od-item {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 16px 0;
  border-bottom: 1px dashed var(--line);
}
.od-item:first-of-type { padding-top: 0; }
.od-item-main { display: flex; gap: 13px; min-width: 0; }
.od-product-image {
  display: block;
  flex: 0 0 76px;
  width: 76px;
  height: 76px;
  object-fit: contain;
  padding: 5px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: #fff;
}
.od-product-image-fallback {
  display: grid;
  place-items: center;
  flex: 0 0 76px;
  width: 76px;
  height: 76px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: #fffafa;
  color: var(--a1);
}
.od-item-ico {
  display: grid;
  place-items: center;
  flex: 0 0 46px;
  width: 46px;
  height: 46px;
  border-radius: 12px;
  background: var(--soft);
  color: var(--a1);
}
.od-item-name { display: block; color: #492b30; font-size: 14.5px; line-height: 1.35; overflow-wrap: anywhere; }
.od-amount { color: var(--a2); font-size: 15px; font-weight: 800; white-space: nowrap; }

.od-totals {
  max-width: 460px;
  margin: 16px 0 0 auto;
  padding: 6px 16px;
  border-radius: 14px;
  background: #fffafa;
  border: 1px solid #f7e1e4;
}
.od-total-row { display: flex; justify-content: space-between; gap: 15px; padding: 10px 0; color: #65494e; font-size: 14px; }
.od-total-row.grand {
  margin-top: 4px;
  padding-top: 14px;
  border-top: 1px dashed #e7b5bb;
  color: var(--a2);
  font-size: 19px;
  font-weight: 800;
}

/* status rows */
.od-status-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  padding: 13px 14px;
  background: var(--soft);
  border: 1px solid #f7c9ce;
  border-radius: 12px;
  color: var(--a2);
}

/* timeline */
.od-tl { display: grid; gap: 0; }
.od-tl-row {
  position: relative;
  display: grid;
  grid-template-columns: 14px minmax(0, 1fr);
  gap: 14px;
  padding-bottom: 20px;
}
.od-tl-row:last-child { padding-bottom: 0; }
.od-tl-row::before {
  content: "";
  position: absolute;
  top: 18px;
  bottom: 0;
  left: 6px;
  width: 2px;
  background: var(--line);
}
.od-tl-row:last-child::before { display: none; }
.od-tl-dot {
  width: 14px;
  height: 14px;
  margin-top: 3px;
  border-radius: 50%;
  background: var(--a1);
  box-shadow: 0 0 0 4px var(--soft);
}
.od-tl-row:not(:first-child) .od-tl-dot { background: #e6a2a9; }

.od-address {
  margin: 0;
  padding: 16px;
  border-radius: 12px;
  background: #fffafa;
  border: 1px solid #f7e1e4;
  color: #594247;
  line-height: 1.8;
  overflow-wrap: anywhere;
}

/* forms */
.od-form { display: grid; gap: 10px; margin-top: 16px; }
.od-label { margin-top: 6px; color: #65494e; font-size: 13px; font-weight: 700; }
.od-choice {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 13px;
  border: 1.5px solid #f2e2e4;
  border-radius: 12px;
  background: #fffafa;
  color: #492b30;
  font-size: 13.5px;
  cursor: pointer;
  transition: border-color .25s ease, background .25s ease;
}
.od-choice:hover { border-color: #eba5ab; }
.od-choice input[type="checkbox"] { width: 18px; height: 18px; accent-color: var(--a1); flex-shrink: 0; }
.od-choice > span { flex: 1; min-width: 0; }
.od-input {
  display: block;
  width: 100%;
  padding: 12px 13px;
  border: 1.5px solid var(--line);
  border-radius: 11px;
  background: #fffafa;
  color: #492b30;
  font-family: inherit;
  font-size: 14px;
  line-height: 1.4;
  outline: 0;
  transition: border-color .25s ease, box-shadow .3s ease, background .25s ease;
}
textarea.od-input { resize: vertical; min-height: 84px; }
.od-input:hover { border-color: #eba5ab; }
.od-input:focus { border-color: var(--a1); background: #fff; box-shadow: 0 0 0 4px rgba(201, 31, 50, 0.12); }
select.od-input.qty { width: auto; min-width: 64px; padding: 8px 10px; }
select.od-input:disabled { opacity: .5; }

.od-actions { display: flex; justify-content: flex-end; flex-wrap: wrap; gap: 10px; margin-top: 8px; }
.od-btn, .od-btn-ghost {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 18px;
  border-radius: 11px;
  font-family: inherit;
  font-size: 13.5px;
  font-weight: 800;
  line-height: 1;
  cursor: pointer;
  transition: transform .3s var(--ease), box-shadow .3s ease, opacity .2s ease, background .25s ease;
}
.od-btn {
  border: 0;
  background: linear-gradient(135deg, var(--a1), var(--a2));
  color: #fff;
  box-shadow: 0 14px 24px -14px rgba(159, 16, 32, 0.95);
}
.od-btn-ghost { border: 1.5px solid #dcaab1; background: #fff; color: var(--a2); }
.od-btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 18px 28px -14px rgba(159, 16, 32, 1); }
.od-btn-ghost:hover:not(:disabled) { background: var(--soft); transform: translateY(-2px); }
.od-btn:disabled, .od-btn-ghost:disabled { opacity: .55; cursor: not-allowed; }
.od-btn:focus-visible, .od-btn-ghost:focus-visible { outline: 2px solid var(--a1); outline-offset: 3px; }

.od-cancel {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  margin-top: 18px;
  padding: 20px 22px;
  background: linear-gradient(135deg, #fff, #fff0f1);
  border: 1px solid var(--line);
  border-radius: 18px;
}

.od-skel {
  height: 160px;
  margin-top: 18px;
  border-radius: 18px;
  border: 1px solid var(--line);
  background: linear-gradient(90deg, #fff 0%, #ffffff 50%, #fff 100%);
  background-size: 200% 100%;
  animation: od-shimmer 1.4s linear infinite;
}
@keyframes od-shimmer { from { background-position: 200% 0; } to { background-position: -200% 0; } }

.od-folds { display: grid; gap: 10px; margin-top: 18px; }
.od-fold { background: #fff; border: 1px solid var(--line); border-radius: 16px; overflow: hidden; }
.od-fold summary { display: flex; align-items: center; gap: 12px; padding: 14px 18px; cursor: pointer; list-style: none; }
.od-fold summary::-webkit-details-marker { display: none; }
.od-fold summary:hover, .od-fold[open] summary { background: var(--soft); }
.od-fold summary:focus-visible { outline: 2px solid var(--a1); outline-offset: -2px; }
.od-fold summary > svg { flex-shrink: 0; color: var(--a1); }
.od-fold-title { color: var(--a3); font-size: 14.5px; font-weight: 800; }
.od-fold-sum { flex: 1; min-width: 0; text-align: right; color: var(--muted); font-size: 13px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.od-fold summary i { flex-shrink: 0; width: 8px; height: 8px; border-right: 2px solid var(--a1); border-bottom: 2px solid var(--a1); transform: rotate(45deg); }
.od-fold[open] summary i { transform: rotate(225deg); }
.od-fold-body { padding: 18px; border-top: 1px solid var(--line); }

@media (max-width: 560px) {
  .od-main { padding: 16px 14px 56px; }
  .od-hero { padding: 22px 18px; border-radius: 20px; }
  .od-panel { padding: 18px; }
  .od-track { padding: 16px 4px 12px; }
  .od-dot { width: 30px; height: 30px; }
  .od-step::before { top: 14px; }
  .od-step span { font-size: 10px; }
  .od-item { flex-direction: column; gap: 8px; }
  .od-choice { flex-wrap: wrap; }
  .od-actions .od-btn, .od-actions .od-btn-ghost, .od-cancel .od-btn-ghost { width: 100%; }
}
@media (prefers-reduced-motion: reduce) {
  .od *, .od *::before { animation: none !important; transition: none !important; }
}
`,Vu=e=>`₹${Number(e||0).toLocaleString(`en-IN`,{minimumFractionDigits:2,maximumFractionDigits:2})}`,Hu=e=>String(e||`—`).replaceAll(`_`,` `).replace(/\b\w/g,e=>e.toUpperCase()),Uu=`Asia/Kolkata`;function Wu(e){if(e==null||e===``)return null;if(e instanceof Date)return Number.isNaN(e.getTime())?null:e;let t=String(e).trim();if(!t)return null;let n=/^\d{4}-\d{2}-\d{2}$/.test(t),r=/[T ]\d{2}:\d{2}.*(?:Z|[+-]\d{2}:?\d{2})$/i.test(t),i=n?`${t}T00:00:00`:t.includes(`T`)?t:t.replace(` `,`T`),a=new Date(r?i:`${i}+05:30`);return Number.isNaN(a.getTime())?null:a}function Gu(e){let t=Wu(e);return t?new Intl.DateTimeFormat(`en-IN`,{timeZone:Uu,dateStyle:`medium`,timeStyle:`short`}).format(t):`—`}var Ku=Gu,qu=e=>!!e&&![`cancelled`,`shipped`,`delivered`,`packing`,`ready_to_ship`].includes(e.order_status)&&!e.packing_started_at,Ju=[{label:`Placed`,icon:Kr},{label:`Packing`,icon:Bi},{label:`Shipped`,icon:Hi},{label:`Out for delivery`,icon:ja},{label:`Delivered`,icon:mi}];function Yu(e){let t=e?.order_status,n=e?.shipping_status;return t===`delivered`||n===`delivered`?4:n===`out_for_delivery`?3:[`shipped`,`in_transit`].includes(n)||t===`shipped`?2:[`packing`,`ready_to_ship`].includes(t)||n===`ready_to_ship`?1:0}function Xu(){let{id:e}=ot(),[t,n]=(0,_.useState)(null),[r,i]=(0,_.useState)(!0),[a,o]=(0,_.useState)(!1),[s,c]=(0,_.useState)(!1),[l,u]=(0,_.useState)(!1),[d,f]=(0,_.useState)(!1),[p,m]=(0,_.useState)(`damaged_product`),[h,g]=(0,_.useState)(`refund`),[v,y]=(0,_.useState)(``),[b,x]=(0,_.useState)(`upi`),[S,C]=(0,_.useState)(``),[w,T]=(0,_.useState)(``),[E,D]=(0,_.useState)(``),[O,k]=(0,_.useState)(``),[A,j]=(0,_.useState)(``),[M,N]=(0,_.useState)({}),[P,F]=(0,_.useState)(``),[ee,te]=(0,_.useState)(``),I=(0,_.useCallback)(async(t=!1)=>{t?o(!0):i(!0),F(``);try{let t=await ro(`/orders/${e}`);n(t.order||null)}catch(e){F(e.message||`Unable to load order details.`)}finally{i(!1),o(!1)}},[e]);(0,_.useEffect)(()=>{I()},[I]);async function ne(){if(window.confirm(`Cancel order ${t.order_number}? This cannot be undone.`)){c(!0),F(``),te(``);try{let t=await ro(`/orders/${e}/cancel`,{method:`POST`,body:JSON.stringify({reason:`Customer requested cancellation`})});te(t.message||`Your order has been cancelled.`),await I(!0)}catch(e){F(e.message||`Unable to cancel this order.`)}finally{c(!1)}}}let L=t?.items||[],re=t?.history||[],R=t?.cancellation_requests||[],z=t?.product_return||null,ie=[...t?.created_at?[{source:`order`,new_status:`order_placed`,note:`Order placed successfully`,actor_type:`system`,created_at:t.created_at,_key:`order-created`}]:[],...re.map((e,t)=>({...e,source:`order`,actor_type:e.changed_by_type||`system`,_key:`order-${t}`})),...(z?.history||[]).map((e,t)=>({...e,source:`return`,_key:`return-${t}`}))].sort((e,t)=>(Wu(e.created_at)?.getTime()??0)-(Wu(t.created_at)?.getTime()??0)),ae=t?.order_status===`delivered`&&t?.shipping_status===`delivered`&&!!t?.delivered_at;L.filter(e=>h===`refund`?Number(e.refund_enabled_snapshot)===1&&Number(e.refund_window_open)===1:Number(e.replacement_enabled_snapshot)===1&&Number(e.replacement_window_open)===1);let oe=L.some(e=>Number(e.refund_enabled_snapshot)===1&&Number(e.refund_window_open)===1),se=L.some(e=>Number(e.replacement_enabled_snapshot)===1&&Number(e.replacement_window_open)===1),ce=Yu(t),le=t?.order_status===`cancelled`;function B(e,t){let n=Number(e.order_item_id);N(r=>{let i={...r};return t?i[n]=Number(e.quantity):delete i[n],i})}async function V(){let t=Object.entries(M).map(([e,t])=>({order_item_id:Number(e),quantity:Number(t)}));if(!t.length)F(`Select at least one item to return.`);else{if(h===`refund`){if(b===`upi`){if(!/^[\w.\-]{2,256}@[\w.-]{2,64}$/.test(S.trim())){F(`Enter a valid UPI ID to receive your refund.`);return}}else if(!w.trim()||!E.trim()||!/^\d{6,34}$/.test(O.replace(/\s+/g,``))||!/^[A-Za-z]{4}0[A-Za-z0-9]{6}$/.test(A.trim())){F(`Enter valid account holder, bank name, account number and IFSC details.`);return}}u(!0),F(``),te(``);try{let n=await ro(`/orders/${e}/return`,{method:`POST`,body:JSON.stringify({request_type:h,reason:p,customer_note:v,items:t,...h===`refund`?{refund_payment_method:b,refund_upi_id:b===`upi`?S.trim():void 0,refund_account_holder:b===`bank_transfer`?w.trim():void 0,refund_bank_name:b===`bank_transfer`?E.trim():void 0,refund_account_number:b===`bank_transfer`?O.replace(/\s+/g,``):void 0,refund_ifsc:b===`bank_transfer`?A.trim().toUpperCase():void 0}:{}})});te(n.message||`Your return request has been submitted.`),f(!1),N({}),await I(!0)}catch(e){F(e.message||`Unable to submit your return request.`)}finally{u(!1)}}}async function H(){F(``),te(``);let t=window.open(``,`_blank`);if(!t)F(`Allow pop-ups to print or save the invoice.`);else{t.document.write(`<p style='font-family:Arial;padding:24px'>Loading invoice…</p>`);try{let n=await ro(`/orders/${e}/invoice`);qc(n.invoice,t),te(`Invoice ${n.invoice.invoice_number} opened for printing or saving as PDF.`)}catch(e){t.close(),F(e.message||`Invoice is not available yet.`)}}}return(0,q.jsxs)(`div`,{className:`od`,children:[(0,q.jsx)(`style`,{children:Bu}),(0,q.jsx)(oo,{}),(0,q.jsxs)(`main`,{className:`od-main`,children:[(0,q.jsxs)(G,{to:`/account/orders`,className:`od-back`,children:[(0,q.jsx)(er,{size:17}),` Back to My Orders`]}),(0,q.jsxs)(`header`,{className:`od-hero`,children:[(0,q.jsxs)(`div`,{className:`od-hero-top`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`span`,{className:`od-eyebrow`,children:`ORDER INFORMATION`}),(0,q.jsx)(`h1`,{children:t?t.order_number:`Order Details`}),(0,q.jsx)(`p`,{children:t?`Placed on ${Ku(t.created_at)}`:`Review your items, delivery information and order progress.`})]}),(0,q.jsxs)(`div`,{className:`od-hero-actions`,children:[t&&(0,q.jsx)(`span`,{className:`od-pill ${t.order_status===`delivered`?`good`:``}`,children:Hu(t.order_status)}),t&&[`confirmed`,`processing`,`packing`,`ready_to_ship`,`shipped`,`delivered`].includes(t.order_status)&&(0,q.jsxs)(`button`,{onClick:H,className:`od-refresh`,type:`button`,children:[(0,q.jsx)($i,{size:16}),` Tax Invoice`]}),(0,q.jsxs)(`button`,{onClick:()=>I(!0),disabled:a||r,className:`od-refresh`,children:[(0,q.jsx)(ta,{size:16}),` `,a?`Refreshing...`:`Refresh`]})]})]}),t&&!le&&(0,q.jsx)(`div`,{className:`od-track`,"aria-label":`Order progress`,children:Ju.map((e,t)=>{let n=e.icon;return(0,q.jsxs)(`div`,{className:`od-step ${t<ce?`done`:t===ce?`current`:``}`,children:[(0,q.jsx)(`div`,{className:`od-dot`,children:t<ce?(0,q.jsx)(Or,{size:17}):(0,q.jsx)(n,{size:16})}),(0,q.jsx)(`span`,{children:e.label})]},e.label)})})]}),P&&(0,q.jsx)(`p`,{role:`alert`,className:`od-alert`,children:P}),ee&&(0,q.jsx)(`p`,{role:`status`,className:`od-ok`,children:ee}),r?(0,q.jsxs)(`div`,{"aria-busy":`true`,children:[(0,q.jsx)(`div`,{className:`od-skel`}),(0,q.jsx)(`div`,{className:`od-skel`})]}):!t&&!P?(0,q.jsxs)(`section`,{className:`od-panel`,children:[(0,q.jsx)(`h2`,{className:`od-title`,children:`Order not found`}),(0,q.jsx)(`p`,{className:`od-muted`,children:`We couldn't find this order or you may not have permission to view it.`})]}):t&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(`section`,{className:`od-panel`,children:(0,q.jsxs)(`div`,{className:`od-grid`,children:[(0,q.jsx)(Q,{icon:(0,q.jsx)(Hi,{size:18}),label:`Order status`,value:Hu(t.order_status)}),(0,q.jsx)(Q,{icon:(0,q.jsx)(Qr,{size:18}),label:`Payment`,value:`${Hu(t.payment_method)} · ${Hu(t.payment_status)}`}),(0,q.jsx)(Q,{icon:(0,q.jsx)(ja,{size:18}),label:`Delivery status`,value:Hu(t.shipping_status)})]})}),z?(0,q.jsxs)(`section`,{className:`od-panel`,children:[(0,q.jsx)(Z,{icon:(0,q.jsx)(ta,{size:18}),title:`Return request`}),(0,q.jsxs)(`div`,{className:`od-status-row`,children:[(0,q.jsx)(`strong`,{children:Hu(z.request_type===`replacement`&&z.replacement_status?`replacement_${z.replacement_status}`:z.return_status)}),z.return_number&&(0,q.jsxs)(`small`,{style:{fontWeight:700},children:[`Return ID: `,z.return_number]})]}),(0,q.jsxs)(`div`,{style:{marginTop:12},children:[(0,q.jsxs)(`p`,{className:`od-text`,children:[`Reason: `,Hu(z.reason)]}),z.customer_note&&(0,q.jsxs)(`p`,{className:`od-text`,children:[`Your note: `,z.customer_note]}),z.admin_note&&(0,q.jsxs)(`p`,{className:`od-text`,children:[`Admin update: `,z.admin_note]}),z.request_type===`refund`&&(0,q.jsx)(`p`,{className:`od-note`,children:`Refunds are processed within 3–4 business days after successful product inspection and approval. Bank credit time may vary.`}),z.items?.length>0&&z.items.map((e,t)=>(0,q.jsxs)(`p`,{className:`od-text`,children:[e.product_name,` · Qty: `,e.quantity]},`${e.order_item_id}-${t}`))]}),(0,q.jsx)(`p`,{className:`od-note`,children:z.request_type===`replacement`&&z.replacement_status===`delivered`?`Your replacement has been delivered. This request is complete.`:z.return_status===`requested`?`Your request is waiting for admin review.`:z.return_status===`pickup_pending`?`Your return is approved. A delivery partner will be assigned for pickup.`:z.return_status===`pickup_assigned`?`Your return is approved and pickup has been assigned.`:z.return_status===`picked_up`?`The product has been collected and is awaiting return transit.`:z.return_status===`in_transit`?`Your product is on its way back to our warehouse.`:z.return_status===`received_at_warehouse`?`The warehouse has received your product. Inspection is pending.`:z.return_status===`refund_pending`?`Your returned product passed inspection. Refund processing can now begin.`:z.return_status===`refund_processing`?`Your refund is being processed.`:z.return_status===`inspection_failed`?`The returned product did not pass inspection. Our team will contact you with the next update.`:z.return_status===`rejected`?`Your return request was rejected. Please review the admin note above.`:z.return_status===`completed`?`Your return has been completed.`:z.request_type===`replacement`&&z.replacement_status===`out_for_delivery`?`Your replacement is out for delivery.`:z.request_type===`replacement`&&z.replacement_status===`shipped`?`Your replacement has been shipped.`:z.request_type===`replacement`&&z.replacement_status===`packed`?`Your replacement is packed and being prepared for dispatch.`:`Pickup and product inspection must be completed before any refund is processed.`})]}):ae&&(0,q.jsxs)(`section`,{className:`od-panel`,children:[(0,q.jsx)(Z,{icon:(0,q.jsx)(ta,{size:18}),title:`Return this order`}),(0,q.jsx)(`p`,{className:`od-muted`,children:`Choose an available option and select the eligible item(s) you want to return or replace.`}),d?(0,q.jsxs)(`div`,{className:`od-form`,children:[(0,q.jsx)(`label`,{className:`od-label`,children:`Request type`}),(0,q.jsxs)(`select`,{value:h,onChange:e=>{g(e.target.value),N({})},className:`od-input`,children:[oe&&(0,q.jsx)(`option`,{value:`refund`,children:`Refund`}),se&&(0,q.jsx)(`option`,{value:`replacement`,children:`Replacement`})]}),(0,q.jsxs)(`label`,{className:`od-label`,children:[`Select items for `,h]}),L.map((e,t)=>(0,q.jsxs)(`label`,{className:`od-choice`,children:[(0,q.jsx)(`input`,{type:`checkbox`,checked:!!M[Number(e.order_item_id)],disabled:!e.order_item_id||!(h===`refund`?Number(e.refund_enabled_snapshot)===1&&Number(e.refund_window_open)===1:Number(e.replacement_enabled_snapshot)===1&&Number(e.replacement_window_open)===1),onChange:t=>B(e,t.target.checked)}),(0,q.jsxs)(`span`,{children:[(0,q.jsx)(`strong`,{children:e.product_name}),(0,q.jsxs)(`small`,{className:`od-small`,children:[`Purchased quantity: `,e.quantity]})]}),(0,q.jsx)(`select`,{"aria-label":`Return quantity for ${e.product_name}`,value:M[Number(e.order_item_id)]||``,disabled:!M[Number(e.order_item_id)],onChange:t=>N(n=>({...n,[Number(e.order_item_id)]:Number(t.target.value)})),className:`od-input qty`,children:Array.from({length:Number(e.quantity)||0},(e,t)=>t+1).map(e=>(0,q.jsx)(`option`,{value:e,children:e},e))})]},`${e.order_item_id}-${t}`)),(0,q.jsx)(`label`,{className:`od-label`,children:`Reason for return`}),(0,q.jsxs)(`select`,{value:p,onChange:e=>m(e.target.value),className:`od-input`,children:[(0,q.jsx)(`option`,{value:`damaged_product`,children:`Damaged product`}),(0,q.jsx)(`option`,{value:`defective_product`,children:`Defective product`}),(0,q.jsx)(`option`,{value:`wrong_product`,children:`Wrong product received`}),(0,q.jsx)(`option`,{value:`missing_parts`,children:`Missing parts or accessories`}),(0,q.jsx)(`option`,{value:`other`,children:`Other`})]}),h===`refund`&&(0,q.jsxs)(`div`,{className:`od-refund-destination`,style:{border:`1px solid var(--line)`,borderRadius:12,padding:14,margin:`14px 0`},children:[(0,q.jsx)(`strong`,{style:{display:`block`,marginBottom:8},children:`Refund payment details (required)`}),(0,q.jsx)(`p`,{className:`od-note`,style:{marginTop:0},children:`Cash refunds are not available. Provide either a UPI ID or bank account to receive your refund.`}),(0,q.jsx)(`label`,{className:`od-label`,children:`Refund method`}),(0,q.jsxs)(`select`,{value:b,onChange:e=>x(e.target.value),className:`od-input`,children:[(0,q.jsx)(`option`,{value:`upi`,children:`UPI ID`}),(0,q.jsx)(`option`,{value:`bank_transfer`,children:`Bank account`})]}),b===`upi`?(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(`label`,{className:`od-label`,children:`UPI ID`}),(0,q.jsx)(`input`,{value:S,onChange:e=>C(e.target.value),maxLength:120,required:!0,placeholder:`name@bank`,className:`od-input`})]}):(0,q.jsxs)(q.Fragment,{children:[(0,q.jsx)(`label`,{className:`od-label`,children:`Account holder name`}),(0,q.jsx)(`input`,{value:w,onChange:e=>T(e.target.value),maxLength:150,required:!0,className:`od-input`}),(0,q.jsx)(`label`,{className:`od-label`,children:`Bank name`}),(0,q.jsx)(`input`,{value:E,onChange:e=>D(e.target.value),maxLength:150,required:!0,className:`od-input`}),(0,q.jsx)(`label`,{className:`od-label`,children:`Account number`}),(0,q.jsx)(`input`,{value:O,onChange:e=>k(e.target.value),inputMode:`numeric`,maxLength:34,required:!0,className:`od-input`}),(0,q.jsx)(`label`,{className:`od-label`,children:`IFSC code`}),(0,q.jsx)(`input`,{value:A,onChange:e=>j(e.target.value.toUpperCase()),maxLength:11,required:!0,className:`od-input`})]}),(0,q.jsx)(`p`,{className:`od-note`,children:`Refunds are processed within 3–4 business days after the returned product passes inspection and the refund is approved. Bank credit time may vary.`})]}),(0,q.jsx)(`label`,{className:`od-label`,children:`Additional details (optional)`}),(0,q.jsx)(`textarea`,{value:v,onChange:e=>y(e.target.value),maxLength:2e3,rows:3,placeholder:`Tell us more about the issue...`,className:`od-input`}),(0,q.jsxs)(`div`,{className:`od-actions`,children:[(0,q.jsx)(`button`,{type:`button`,onClick:()=>f(!1),className:`od-btn-ghost`,children:`Cancel`}),(0,q.jsx)(`button`,{type:`button`,onClick:V,disabled:l,className:`od-btn`,children:l?`Submitting...`:`Submit ${h===`refund`?`Refund`:`Replacement`} Request`})]})]}):oe||se?(0,q.jsx)(`div`,{className:`od-actions`,style:{justifyContent:`flex-start`,marginTop:16},children:(0,q.jsx)(`button`,{className:`od-btn`,onClick:()=>{let e=oe?`refund`:`replacement`,t=L.filter(t=>e===`refund`?Number(t.refund_enabled_snapshot)===1&&Number(t.refund_window_open)===1:Number(t.replacement_enabled_snapshot)===1&&Number(t.replacement_window_open)===1);g(e),N(Object.fromEntries(t.map(e=>[Number(e.order_item_id),Number(e.quantity)]))),f(!0)},children:`Request Return / Replacement`})}):(0,q.jsx)(`p`,{className:`od-note`,children:`No refund or replacement option is currently available for these items.`}),(0,q.jsx)(`p`,{className:`od-note`,children:`Requests are subject to the product policy and admin approval. The returned product must be received and inspected first.`})]}),qu(t)&&(0,q.jsxs)(`section`,{className:`od-cancel`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`strong`,{children:`Need to cancel this order?`}),(0,q.jsx)(`p`,{className:`od-muted`,style:{marginTop:5},children:`You can cancel before packing starts. Once the order enters packing, cancellation is no longer available.`})]}),(0,q.jsxs)(`button`,{onClick:ne,disabled:s,className:`od-btn-ghost`,children:[(0,q.jsx)(Wr,{size:17}),` `,s?`Cancelling...`:`Cancel order`]})]}),le&&(0,q.jsx)(`p`,{className:`od-alert`,children:`This order has been cancelled.`}),(0,q.jsxs)(`div`,{className:`od-folds`,children:[(0,q.jsxs)(Zu,{icon:(0,q.jsx)(Hi,{size:18}),title:`Items ordered`,summary:`${L.length} ${L.length===1?`item`:`items`} · ${Vu(t.total_amount)}`,children:[L.length?L.map((e,t)=>(0,q.jsxs)(`div`,{className:`od-item`,children:[(0,q.jsxs)(`div`,{className:`od-item-main`,children:[e.product_id?(0,q.jsx)(`img`,{className:`od-product-image`,src:`/api/products/${e.product_id}/image`,alt:e.product_name||`Product image`,loading:`lazy`,onError:e=>{let t=document.createElement(`span`);t.className=`od-product-image-fallback`,t.setAttribute(`aria-label`,`Product image unavailable`),t.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/></svg>`,e.currentTarget.replaceWith(t)}}):(0,q.jsx)(`span`,{className:`od-product-image-fallback`,children:(0,q.jsx)(Hi,{size:24})}),(0,q.jsxs)(`div`,{style:{minWidth:0},children:[(0,q.jsx)(`strong`,{className:`od-item-name`,children:e.product_name}),e.sku&&(0,q.jsxs)(`small`,{className:`od-small`,children:[`SKU: `,e.sku]}),(0,q.jsxs)(`small`,{className:`od-small`,children:[Vu(e.unit_price),` × `,e.quantity]}),(0,q.jsxs)(`small`,{className:`od-small`,children:[`Delivery: `,Vu(e.delivery_charge_per_unit),` per unit · `,Vu(e.delivery_total),` total`]})]})]}),(0,q.jsx)(`strong`,{className:`od-amount`,children:Vu(e.line_total)})]},`${e.product_id}-${t}`)):(0,q.jsx)(`p`,{className:`od-muted`,children:`No item details are available.`}),(0,q.jsxs)(`div`,{className:`od-totals`,children:[(0,q.jsxs)(`div`,{className:`od-total-row`,children:[(0,q.jsx)(`span`,{children:`Items subtotal`}),(0,q.jsx)(`strong`,{children:Vu(t.subtotal)})]}),(0,q.jsxs)(`div`,{className:`od-total-row`,children:[(0,q.jsx)(`span`,{children:`Delivery charges`}),(0,q.jsx)(`strong`,{children:Vu(t.shipping_charge)})]}),(0,q.jsxs)(`div`,{className:`od-total-row grand`,children:[(0,q.jsx)(`span`,{children:`Order total`}),(0,q.jsx)(`strong`,{children:Vu(t.total_amount)})]})]}),(0,q.jsx)(`p`,{className:`od-note`,children:`Delivery charges are calculated from each product's delivery charge multiplied by the ordered quantity.`})]}),t.refund&&(0,q.jsxs)(Zu,{icon:(0,q.jsx)(Qr,{size:18}),title:`Refund information`,summary:`${Hu(t.refund.refund_status)} · ${Vu(t.refund.refund_amount)}`,children:[(0,q.jsxs)(`div`,{className:`od-grid`,children:[(0,q.jsx)(Q,{icon:(0,q.jsx)(Qr,{size:18}),label:`Refund status`,value:Hu(t.refund.refund_status)}),(0,q.jsx)(Q,{icon:(0,q.jsx)(Qr,{size:18}),label:`Refund amount`,value:Vu(t.refund.refund_amount)}),(0,q.jsx)(Q,{icon:(0,q.jsx)(Qr,{size:18}),label:`Refund method`,value:Hu(t.refund.refund_method)})]}),(t.refund.transaction_reference||t.refund.admin_note||t.refund.completed_at)&&(0,q.jsxs)(`div`,{className:`od-box`,children:[t.refund.transaction_reference&&(0,q.jsxs)(`p`,{className:`od-text`,children:[`Transaction reference: `,t.refund.transaction_reference]}),t.refund.admin_note&&(0,q.jsxs)(`p`,{className:`od-text`,children:[`Update: `,t.refund.admin_note]}),t.refund.completed_at&&(0,q.jsxs)(`small`,{className:`od-small`,children:[`Updated: `,Ku(t.refund.completed_at)]})]}),t.refund.refund_status===`processing`&&(0,q.jsx)(`p`,{className:`od-note`,children:`Your refund is being processed. Please check again later for the final status.`}),t.refund.refund_status===`refunded`&&(0,q.jsx)(`p`,{className:`od-note`,children:`Your refund has been marked as completed by our team.`}),t.refund.refund_status===`failed`&&(0,q.jsx)(`p`,{className:`od-note`,children:`The refund could not be completed. Please contact customer support.`})]}),(0,q.jsx)(Zu,{icon:(0,q.jsx)(Mi,{size:18}),title:`Delivery address`,summary:t.shipping_address||`Not available`,children:(0,q.jsx)(`p`,{className:`od-address`,children:t.shipping_address||`Delivery address not available.`})}),ie.length>0&&(0,q.jsx)(Zu,{icon:(0,q.jsx)(Xr,{size:18}),title:`Order timeline`,summary:`${ie.length} ${ie.length===1?`update`:`updates`}`,children:(0,q.jsx)(`div`,{className:`od-tl`,children:ie.map((e,t)=>{let n=String(e.new_status||``),r=n.startsWith(`replacement_`),i=n===`order_placed`?`Order Placed`:r?Hu(n):`${e.source===`order`?`Order`:`Return`} ${Hu(n)}`;return(0,q.jsxs)(`div`,{className:`od-tl-row`,children:[(0,q.jsx)(`span`,{className:`od-tl-dot`}),(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`strong`,{className:`od-item-name`,children:i}),e.note&&(0,q.jsx)(`p`,{className:`od-text`,children:e.note}),(0,q.jsxs)(`small`,{className:`od-small`,children:[Ku(e.created_at),e.actor_type?` · ${Hu(e.actor_type)}`:``]})]})]},e._key||`${e.created_at}-${t}`)})})}),R.length>0&&(0,q.jsx)(Zu,{icon:(0,q.jsx)(Wr,{size:18}),title:`Cancellation requests`,summary:Hu(R[R.length-1].request_status),children:R.map(e=>(0,q.jsxs)(`div`,{className:`od-box`,style:{marginTop:0,marginBottom:10},children:[(0,q.jsx)(`strong`,{children:Hu(e.request_status)}),(0,q.jsx)(`p`,{className:`od-text`,children:e.reason}),e.admin_note&&(0,q.jsxs)(`p`,{className:`od-text`,children:[`Admin note: `,e.admin_note]}),(0,q.jsx)(`small`,{className:`od-small`,children:Ku(e.created_at)})]},e.id))})]})]})]})]})}function Z({icon:e,title:t}){return(0,q.jsxs)(`h2`,{className:`od-title`,children:[(0,q.jsx)(`i`,{children:e}),t]})}function Q({icon:e,label:t,value:n}){return(0,q.jsxs)(`div`,{className:`od-tile`,children:[(0,q.jsx)(`span`,{className:`od-tile-icon`,children:e}),(0,q.jsxs)(`div`,{style:{minWidth:0},children:[(0,q.jsx)(`small`,{children:t}),(0,q.jsx)(`strong`,{children:n})]})]})}function Zu({icon:e,title:t,summary:n,children:r}){return(0,q.jsxs)(`details`,{className:`od-fold`,children:[(0,q.jsxs)(`summary`,{children:[e,(0,q.jsx)(`span`,{className:`od-fold-title`,children:t}),(0,q.jsx)(`span`,{className:`od-fold-sum`,children:n}),(0,q.jsx)(`i`,{"aria-hidden":`true`})]}),(0,q.jsx)(`div`,{className:`od-fold-body`,children:r})]})}var Qu=`
.dlg {
  --a1: #e11d2e;
  --a2: #b3121f;
  --a3: #7a0b14;
  --soft: #ffffff;
  --line: #f3d3d6;
  --ink: #3b1f23;
  --muted: #7c5b5f;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  position: relative;
  isolation: isolate;
  overflow: hidden;
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 24px 18px;
  font-family: "DM Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
  color: var(--ink);
  background: linear-gradient(135deg, var(--a1) 0%, var(--a2) 55%, var(--a3) 100%);
}
.dlg *, .dlg *::before, .dlg *::after { box-sizing: border-box; }
.dlg::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background-image:
    linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px);
  background-size: 48px 48px;
  mask-image: radial-gradient(ellipse at 50% 45%, #000 0%, transparent 72%);
  -webkit-mask-image: radial-gradient(ellipse at 50% 45%, #000 0%, transparent 72%);
}
.dlg-orb {
  position: absolute;
  z-index: -1;
  border-radius: 50%;
  filter: blur(80px);
  pointer-events: none;
}
.dlg-orb.a { width: 360px; height: 360px; top: -120px; left: -90px; background: #ff6b76; opacity: .45; }
.dlg-orb.b { width: 340px; height: 340px; bottom: -140px; right: -80px; background: #fff; opacity: .2; }

.dlg-card {
  width: 100%;
  max-width: 430px;
  display: grid;
  gap: 18px;
  padding: 34px 30px 28px;
  background: #fff;
  border-radius: 24px;
  box-shadow: 0 40px 80px -30px rgba(40, 0, 6, 0.7);
  animation: dlg-in 0.8s var(--ease) both;
}
@keyframes dlg-in {
  from { opacity: 0; transform: translateY(24px) scale(0.98); }
  to   { opacity: 1; transform: none; }
}
.dlg-icon {
  width: 58px;
  height: 58px;
  display: grid;
  place-items: center;
  margin: 0 auto;
  border-radius: 17px;
  color: #fff;
  background: linear-gradient(135deg, var(--a1), var(--a2));
  box-shadow: 0 16px 28px -14px rgba(225, 29, 46, 0.95);
}
.dlg-card h1 {
  margin: 0;
  text-align: center;
  color: var(--a3);
  font-size: 24px;
  letter-spacing: -0.03em;
}
.dlg-sub {
  margin: -6px 0 0;
  text-align: center;
  color: var(--muted);
  font-size: 14px;
  line-height: 1.6;
}
.dlg-error {
  margin: 0;
  padding: 12px 14px;
  border-radius: 12px;
  background: #fff0f1;
  border: 1px solid #f7c9ce;
  color: var(--a2);
  font-size: 13px;
  font-weight: 600;
}
.dlg-field {
  display: block;
  color: var(--ink);
  font-size: 13px;
  font-weight: 700;
}
.dlg-field input {
  display: block;
  width: 100%;
  margin-top: 7px;
  padding: 13px 14px;
  border: 1.5px solid var(--line);
  border-radius: 12px;
  background: #fffafa;
  color: var(--ink);
  font-family: inherit;
  font-size: 14px;
  outline: 0;
  transition: border-color .25s ease, box-shadow .3s ease, background .25s ease;
}
.dlg-field input:hover { border-color: #eba5ab; }
.dlg-field input:focus {
  border-color: var(--a1);
  background: #fff;
  box-shadow: 0 0 0 4px rgba(225, 29, 46, 0.12);
}
.dlg-btn {
  padding: 14px;
  border: 0;
  border-radius: 12px;
  color: #fff;
  background: linear-gradient(135deg, var(--a1), var(--a2));
  font-family: inherit;
  font-size: 14px;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 16px 28px -14px rgba(179, 18, 31, 0.95);
  transition: transform .3s var(--ease), box-shadow .3s ease, opacity .2s ease;
}
.dlg-btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 20px 32px -14px rgba(179, 18, 31, 1); }
.dlg-btn:active:not(:disabled) { transform: scale(0.98); }
.dlg-btn:disabled { opacity: .65; cursor: not-allowed; }
.dlg-btn:focus-visible { outline: 2px solid var(--a1); outline-offset: 3px; }
.dlg-back {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  color: var(--muted);
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  transition: color .25s ease, gap .3s var(--ease);
}
.dlg-back:hover { color: var(--a1); gap: 10px; }
@media (max-width: 480px) {
  .dlg-card { padding: 28px 20px 24px; border-radius: 20px; }
}
@media (prefers-reduced-motion: reduce) {
  .dlg *, .dlg *::before { animation: none !important; transition: none !important; }
}
`;function $u(){let e=it(),[t,n]=(0,_.useState)(``),[r,i]=(0,_.useState)(``),[a,o]=(0,_.useState)(``),[s,c]=(0,_.useState)(!1);async function l(n){n.preventDefault(),o(``),c(!0);try{await K(`/delivery/login`,{method:`POST`,body:JSON.stringify({username:t,password:r})}),e(`/delivery/dashboard`,{replace:!0})}catch(e){o(e.message)}finally{c(!1)}}return(0,q.jsxs)(`main`,{className:`dlg`,children:[(0,q.jsx)(`style`,{children:Qu}),(0,q.jsx)(`span`,{className:`dlg-orb a`,"aria-hidden":`true`}),(0,q.jsx)(`span`,{className:`dlg-orb b`,"aria-hidden":`true`}),(0,q.jsxs)(`form`,{onSubmit:l,className:`dlg-card`,children:[(0,q.jsx)(`span`,{className:`dlg-icon`,"aria-hidden":`true`,children:(0,q.jsx)(ja,{size:28})}),(0,q.jsx)(`h1`,{children:`Delivery Staff Login`}),(0,q.jsx)(`p`,{className:`dlg-sub`,children:`Sign in to view your assigned COD deliveries.`}),a&&(0,q.jsx)(`p`,{role:`alert`,className:`dlg-error`,children:a}),(0,q.jsxs)(`label`,{className:`dlg-field`,children:[`Username`,(0,q.jsx)(`input`,{required:!0,value:t,onChange:e=>n(e.target.value),autoComplete:`username`})]}),(0,q.jsxs)(`label`,{className:`dlg-field`,children:[`Password`,(0,q.jsx)(`input`,{required:!0,type:`password`,value:r,onChange:e=>i(e.target.value),autoComplete:`current-password`})]}),(0,q.jsx)(`button`,{disabled:s,className:`dlg-btn`,children:s?`Signing in…`:`Sign in`}),(0,q.jsxs)(G,{to:`/`,className:`dlg-back`,children:[(0,q.jsx)(er,{size:15}),` Back to store`]})]})]})}var ed=`
.dd {
  --a1: #e11d2e;
  --a2: #b3121f;
  --a3: #7a0b14;
  --soft: #ffffff;
  --line: #f3d3d6;
  --ink: #3b1f23;
  --muted: #7c5b5f;
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  min-height: 100vh;
  background: #fffafa;
  color: var(--ink);
  font-family: "DM Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
}
.dd *, .dd *::before, .dd *::after { box-sizing: border-box; }
.dd-wrap { max-width: 1140px; margin: 0 auto; padding: 24px 20px 64px; }

/* header */
.dd-header {
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 16px;
  padding: 26px 28px;
  margin-bottom: 20px;
  border-radius: 24px;
  color: #fff;
  background: linear-gradient(135deg, var(--a1) 0%, var(--a2) 55%, var(--a3) 100%);
  box-shadow: 0 30px 60px -36px rgba(122, 11, 20, 0.8);
}
.dd-header::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px);
  background-size: 44px 44px;
  mask-image: radial-gradient(ellipse at 85% 50%, #000 0%, transparent 70%);
  -webkit-mask-image: radial-gradient(ellipse at 85% 50%, #000 0%, transparent 70%);
  pointer-events: none;
}
.dd-header > * { position: relative; }
.dd-header h1 {
  margin: 0 0 6px;
  font-size: clamp(22px, 3.4vw, 30px);
  line-height: 1.15;
  letter-spacing: -0.03em;
}
.dd-header p { margin: 0; color: rgba(255,255,255,0.82); font-size: 14px; line-height: 1.4; }
.dd-logout {
  padding: 11px 20px;
  border: 1.5px solid rgba(255,255,255,0.7);
  border-radius: 12px;
  background: transparent;
  color: #fff;
  font-family: inherit;
  font-size: 13px;
  font-weight: 700;
  line-height: 1;
  cursor: pointer;
  transition: background .25s ease, color .25s ease, transform .3s var(--ease);
}
.dd-logout:hover { background: #fff; color: var(--a2); transform: translateY(-2px); }
.dd-logout:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }


/* delivery staff profile */
.dd-profile {
  margin-bottom: 20px;
  overflow: hidden;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 22px;
  box-shadow: 0 26px 44px -38px rgba(122, 11, 20, .6);
  animation: dd-in .55s var(--ease) both;
}
.dd-profile.is-editing { border-color: var(--a1); box-shadow: 0 0 0 4px rgba(225, 29, 46, .08), 0 26px 44px -34px rgba(122, 11, 20, .6); }
.dd-profile-top {
  position: relative;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
  padding: 22px 24px;
  background: linear-gradient(135deg, var(--soft) 0%, #fff 75%);
  border-bottom: 1px solid var(--line);
}
.dd-profile-top::after {
  content: ""; position: absolute; left: 0; top: 0; bottom: 0; width: 5px;
  background: linear-gradient(180deg, var(--a1), var(--a3));
}
.dd-avatar {
  width: 68px; height: 68px; flex-shrink: 0;
  display: grid; place-items: center;
  border-radius: 20px;
  background: linear-gradient(135deg, var(--a1), var(--a2));
  color: #fff; font-size: 24px; font-weight: 800; letter-spacing: .02em;
  box-shadow: 0 16px 24px -14px rgba(179, 18, 31, .85);
}
.dd-profile-id { flex: 1 1 220px; min-width: 0; }
.dd-profile-id h2 { margin: 0 0 8px; color: var(--a3); font-size: 22px; line-height: 1.15; letter-spacing: -.02em; overflow-wrap: anywhere; }
.dd-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.dd-chip {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 5px 11px; border-radius: 999px;
  background: #fff; border: 1px solid var(--line);
  color: var(--muted); font-size: 12px; font-weight: 800; line-height: 1;
}
.dd-chip.role { background: var(--a1); border-color: var(--a1); color: #fff; }
.dd-pbtn {
  display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  padding: 11px 18px; border: 1.5px solid var(--line); border-radius: 12px;
  background: #fff; color: var(--a2);
  font-family: inherit; font-size: 13.5px; font-weight: 800; line-height: 1; cursor: pointer;
  transition: transform .3s var(--ease), box-shadow .3s ease, background .25s ease, color .25s ease, border-color .25s ease;
}
.dd-pbtn:hover:not(:disabled) { transform: translateY(-2px); border-color: var(--a1); background: var(--a1); color: #fff; box-shadow: 0 12px 22px -14px rgba(179, 18, 31, .8); }
.dd-pbtn:disabled { opacity: .55; cursor: not-allowed; }
.dd-pbtn:focus-visible { outline: 2px solid var(--a1); outline-offset: 3px; }

.dd-profile-body { padding: 22px 24px 24px; }
.dd-info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 230px), 1fr));
  gap: 14px;
}
.dd-info {
  display: flex; align-items: center; gap: 13px; min-width: 0;
  padding: 14px 16px;
  border: 1px solid var(--line); border-radius: 16px; background: #fffafa;
  transition: border-color .25s ease, background .25s ease, transform .3s var(--ease);
}
.dd-info:hover { border-color: #eba5ab; background: #fff; transform: translateY(-2px); }
.dd-info-icon {
  width: 42px; height: 42px; flex-shrink: 0; display: grid; place-items: center;
  border-radius: 13px; background: var(--soft); color: var(--a1);
}
.dd-info-text { min-width: 0; }
.dd-info-text span { display: block; margin-bottom: 3px; color: var(--muted); font-size: 11.5px; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; }
.dd-info-text strong { display: block; font-size: 14.5px; font-weight: 700; overflow-wrap: anywhere; }
.dd-info-text strong a { color: inherit; text-decoration: none; }
.dd-info-text strong a:hover { color: var(--a1); text-decoration: underline; }
.dd-info-text .dd-empty-val { color: #b48a8f; font-weight: 600; }

.dd-pform {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
  gap: 6px 18px;
}
.dd-pform .dd-field { margin-bottom: 8px; }
.dd-pform .dd-field.bad .dd-input { border-color: var(--a1); background-color: #fff7f8; }
.dd-ferr { display: flex; align-items: center; gap: 6px; margin: 7px 0 0; color: var(--a2); font-size: 12.5px; font-weight: 600; }
.dd-fhelp { display: flex; align-items: center; gap: 6px; margin: 7px 0 0; color: var(--muted); font-size: 12.5px; font-weight: 600; }
.dd-input[readonly] { background-color: #f6f0f0; color: var(--muted); cursor: not-allowed; }
.dd-input[readonly]:hover { border-color: var(--line); }
.dd-profile-actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 12px; }
.dd-profile-actions .dd-btn { flex: 1 1 180px; display: inline-flex; align-items: center; justify-content: center; gap: 8px; }
.dd-profile-secondary {
  flex: 1 1 140px; display: inline-flex; align-items: center; justify-content: center; gap: 8px;
  padding: 13px; border: 1.5px solid var(--line); border-radius: 12px;
  background: #fff; color: var(--ink); font: inherit; font-size: 13.5px; font-weight: 800; cursor: pointer;
  transition: border-color .25s ease, color .25s ease, transform .3s var(--ease);
}
.dd-profile-secondary:hover:not(:disabled) { border-color: var(--a1); color: var(--a1); transform: translateY(-2px); }
.dd-profile-secondary:disabled { opacity: .55; cursor: not-allowed; }
.dd-profile-note { display: flex; align-items: center; gap: 9px; margin-top: 16px; }
.dd-profile-note svg { flex-shrink: 0; }
.dd-pskel { display: flex; align-items: center; gap: 16px; padding: 22px 24px; }
.dd-pskel i { display: block; border-radius: 12px; background: linear-gradient(90deg, #f6e8ea 25%, #fdf3f4 50%, #f6e8ea 75%); background-size: 200% 100%; animation: dd-shimmer 1.3s linear infinite; }
.dd-pskel .a { width: 68px; height: 68px; border-radius: 20px; flex-shrink: 0; }
.dd-pskel .b { flex: 1; display: grid; gap: 10px; }
.dd-pskel .b i:first-child { height: 18px; width: 40%; }
.dd-pskel .b i:last-child { height: 13px; width: 60%; }

@keyframes dd-in { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
@keyframes dd-shimmer { to { background-position: -200% 0; } }

/* report */
.dd-report {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr));
  gap: 14px;
  margin-bottom: 20px;
}
.dd-stat {
  min-width: 0;
  padding: 18px 20px;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 18px;
}
.dd-stat h2 {
  margin: 0 0 14px;
  color: var(--a2);
  font-size: 12px;
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: .08em;
  text-transform: uppercase;
}
.dd-stat-nums { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.dd-stat-num { text-align: center; padding: 10px 4px; border-radius: 12px; background: #fffafa; border: 1px solid var(--line); }
.dd-stat-num strong { display: block; font-size: 24px; font-weight: 800; line-height: 1.1; letter-spacing: -0.03em; color: var(--ink); }
.dd-stat-num span { display: block; margin-top: 4px; color: var(--muted); font-size: 11px; font-weight: 700; }
.dd-stat-num.pending { background: var(--soft); border-color: #f7c9ce; }
.dd-stat-num.pending strong { color: var(--a1); }
.dd-stat-num.done { background: #effaf3; border-color: #bfe8cf; }
.dd-stat-num.done strong { color: #14753f; }

/* navbar */
.dd-nav {
  position: sticky;
  top: 10px;
  z-index: 10;
  display: flex;
  gap: 6px;
  padding: 6px;
  margin-bottom: 26px;
  background: rgba(255,255,255,0.95);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  border: 1px solid var(--line);
  border-radius: 16px;
  box-shadow: 0 18px 34px -26px rgba(179, 18, 31, 0.7);
  overflow-x: auto;
}
.dd-tab {
  flex: 1 0 auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  padding: 12px 18px;
  border: 0;
  border-radius: 11px;
  background: transparent;
  color: var(--muted);
  font-family: inherit;
  font-size: 14px;
  font-weight: 700;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: background .25s ease, color .25s ease, box-shadow .3s ease;
}
.dd-tab:hover { background: var(--soft); color: var(--a2); }
.dd-tab:focus-visible { outline: 2px solid var(--a1); outline-offset: 2px; }
.dd-tab.active {
  background: linear-gradient(135deg, var(--a1), var(--a2));
  color: #fff;
  box-shadow: 0 12px 22px -14px rgba(179, 18, 31, 0.95);
}
.dd-tab-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 22px;
  height: 22px;
  padding: 0 7px;
  border-radius: 999px;
  background: var(--a1);
  color: #fff;
  font-size: 11px;
  font-weight: 800;
  line-height: 1;
}
.dd-tab-badge.zero { background: #f4f1f1; color: #7c6a6c; }
.dd-tab.active .dd-tab-badge { background: #fff; color: var(--a2); }

.dd-alert {
  margin: 0 0 20px;
  padding: 13px 16px;
  border-radius: 12px;
  background: #fff0f1;
  border: 1px solid #f7c9ce;
  color: var(--a2);
  font-size: 13px;
  font-weight: 600;
  line-height: 1.5;
}

.dd-title {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 18px;
  color: var(--a3);
  font-size: 20px;
  line-height: 1.2;
  letter-spacing: -0.02em;
}
.dd-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 28px;
  height: 24px;
  padding: 0 11px;
  border-radius: 999px;
  background: var(--soft);
  border: 1px solid #f7c9ce;
  color: var(--a2);
  font-size: 12px;
  font-weight: 800;
  line-height: 1;
}
.dd-empty {
  margin: 0 0 8px;
  padding: 50px 20px;
  text-align: center;
  background: #fff;
  border: 1.5px dashed var(--line);
  border-radius: 16px;
  color: var(--muted);
  font-size: 14px;
}

/* cards */
.dd-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr));
  gap: 18px;
  align-items: stretch;
}
.dd-card {
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
  padding: 20px;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 18px;
  transition: transform .3s var(--ease), box-shadow .3s ease, border-color .25s ease;
}
.dd-card > * { flex-shrink: 0; margin-top: 0; margin-bottom: 0; }
/* last block sits at the bottom so buttons line up across cards */
.dd-card > :last-child { margin-top: auto; }
.dd-card:hover {
  transform: translateY(-3px);
  border-color: #eba5ab;
  box-shadow: 0 24px 40px -30px rgba(179, 18, 31, 0.7);
}
.dd-card-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}
.dd-card-top > div { min-width: 0; }
.dd-card h3 {
  margin: 0;
  color: var(--ink);
  font-size: 17px;
  line-height: 1.3;
  letter-spacing: -0.02em;
  overflow-wrap: anywhere;
}
.dd-total {
  display: block;
  margin-top: 4px;
  color: var(--a1);
  font-size: 22px;
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: -0.03em;
  overflow-wrap: anywhere;
}
.dd-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
  padding: 6px 11px;
  border-radius: 999px;
  background: #f4f1f1;
  color: #7c6a6c;
  font-size: 11px;
  font-weight: 800;
  line-height: 1;
  white-space: nowrap;
}
.dd-badge::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
.dd-badge.shipped, .dd-badge.in_transit, .dd-badge.out_for_delivery { background: var(--soft); color: var(--a2); }
.dd-badge.delivered, .dd-badge.paid, .dd-badge.received_at_warehouse { background: #effaf3; color: #14753f; }
.dd-badge.delivery_failed { background: var(--a2); color: #fff; }
.dd-pills { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 6px; }
.dd-badge.replacement-tag { background: #fff1d6; color: #8a4b08; border: 1px solid #f2d19b; letter-spacing: .05em; }
.dd-muted { color: var(--muted); font-size: 12px; line-height: 1.5; }


.dd-rows { display: grid; gap: 10px; }
.dd-row {
  display: grid;
  grid-template-columns: minmax(90px, 40%) minmax(0, 1fr);
  align-items: start;
  column-gap: 14px;
  font-size: 13px;
  line-height: 1.45;
}
.dd-row span { color: var(--muted); font-weight: 600; }
.dd-row strong { text-align: right; font-weight: 700; overflow-wrap: anywhere; }

.dd-section {
  padding-top: 16px;
  border-top: 1px dashed var(--line);
}
.dd-section h4 {
  display: flex;
  align-items: center;
  gap: 9px;
  margin: 0 0 14px;
  color: var(--a2);
  font-size: 12px;
  font-weight: 800;
  line-height: 1.2;
  letter-spacing: .08em;
  text-transform: uppercase;
}
.dd-section h4::before { content: ""; width: 4px; height: 14px; border-radius: 4px; background: var(--a1); }
.dd-section > .dd-rows { margin-top: 12px; }
.dd-section > .dd-rows:first-child { margin-top: 0; }

.dd-field {
  display: block;
  margin-bottom: 14px;
  color: var(--ink);
  font-size: 12.5px;
  font-weight: 700;
  line-height: 1.3;
}
.dd-input {
  display: block;
  width: 100%;
  margin-top: 7px;
  padding: 12px 13px;
  border: 1.5px solid var(--line);
  border-radius: 11px;
  background: #fffafa;
  color: var(--ink);
  font-family: inherit;
  font-size: 14px;
  line-height: 1.4;
  outline: 0;
  transition: border-color .25s ease, box-shadow .3s ease, background .25s ease;
}
select.dd-input {
  height: 46px;
  padding-right: 38px;
  cursor: pointer;
  appearance: none;
  -webkit-appearance: none;
  background-color: #fffafa;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8' viewBox='0 0 12 8'%3E%3Cpath d='M1 1.5l5 5 5-5' fill='none' stroke='%23b3121f' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 14px center;
}
select.dd-input:focus { background-color: #fff; }
input.dd-input { height: 46px; }
textarea.dd-input { min-height: 84px; resize: vertical; }
.dd-input:hover { border-color: #eba5ab; }
.dd-input:focus { border-color: var(--a1); background-color: #fff; box-shadow: 0 0 0 4px rgba(225, 29, 46, 0.12); }

.dd-btn {
  display: block;
  width: 100%;
  padding: 13px;
  border: 0;
  border-radius: 12px;
  background: linear-gradient(135deg, var(--a1), var(--a2));
  color: #fff;
  font-family: inherit;
  font-size: 13.5px;
  font-weight: 800;
  line-height: 1.2;
  text-align: center;
  cursor: pointer;
  box-shadow: 0 14px 24px -14px rgba(179, 18, 31, 0.95);
  transition: transform .3s var(--ease), box-shadow .3s ease, opacity .2s ease;
}
.dd-btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 18px 28px -14px rgba(179, 18, 31, 1); }
.dd-btn:active:not(:disabled) { transform: scale(0.98); }
.dd-btn:disabled { opacity: .55; cursor: not-allowed; }
.dd-btn:focus-visible { outline: 2px solid var(--a1); outline-offset: 3px; }

.dd-note {
  margin: 0;
  padding: 11px 13px;
  border-radius: 11px;
  font-size: 12.5px;
  font-weight: 700;
  line-height: 1.5;
}
.dd-section > .dd-note { margin-bottom: 0; }
.dd-section > .dd-rows + .dd-note { margin-top: 14px; }
.dd-note.success { background: #effaf3; border: 1px solid #bfe8cf; color: #14753f; }
.dd-note.warning { background: #fff8e8; border: 1px solid #f3dfae; color: #8a5b00; }
.dd-note.error { background: #fff0f1; border: 1px solid #f7c9ce; color: var(--a2); }

@media (max-width: 520px) {
  .dd-wrap { padding: 16px 14px 52px; }
  .dd-header { padding: 20px 18px; border-radius: 20px; }
  .dd-card { padding: 18px; }
  .dd-row { grid-template-columns: minmax(80px, 38%) minmax(0, 1fr); }
  .dd-tab { padding: 11px 14px; font-size: 13px; }
  .dd-profile-top { padding: 18px 18px 18px 22px; }
  .dd-profile-body { padding: 18px; }
  .dd-avatar { width: 58px; height: 58px; border-radius: 17px; font-size: 20px; }
  .dd-profile-id h2 { font-size: 19px; }
  .dd-pbtn { width: 100%; }
}
@media (prefers-reduced-motion: reduce) {
  .dd *, .dd *::before { animation: none !important; transition: none !important; }
}
`,td=e=>`₹${Number(e||0).toLocaleString(`en-IN`,{maximumFractionDigits:2})}`,nd={ready_to_ship:[`shipped`],shipped:[`in_transit`,`out_for_delivery`,`delivered`,`delivery_failed`],in_transit:[`out_for_delivery`,`delivered`,`delivery_failed`],out_for_delivery:[`delivered`,`delivery_failed`],delivery_failed:[`out_for_delivery`]},rd={ready_to_ship:`Ready to ship`,shipped:`Shipped`,in_transit:`In transit`,out_for_delivery:`Out for delivery`,delivered:`Delivered`,delivery_failed:`Delivery failed`},id=/^[^\s@]+@[^\s@]+\.[^\s@]+$/,ad=e=>String(e||``).replace(/[\s\-().]/g,``),od=e=>String(e||``).trim().replace(/\s+/g,` `);function sd(e){let t=String(e||``).trim().split(/\s+/).filter(Boolean);return t.length?(t[0][0]+(t.length>1?t[t.length-1][0]:``)).toUpperCase():`?`}function cd(e){let t={};od(e.full_name).length<2&&(t.full_name=`Enter your full name (at least 2 characters).`);let n=String(e.email||``).trim();n?id.test(n)||(t.email=`Enter a valid email, e.g. name@example.com.`):t.email=`Email address is required.`;let r=ad(e.mobile);return r?/^\+?\d{7,15}$/.test(r)||(t.mobile=`Enter a valid mobile number (7–15 digits).`):t.mobile=`Mobile number is required.`,t}function ld(){let e=it(),[t,n]=(0,_.useState)(null),[r,i]=(0,_.useState)([]),[a,o]=(0,_.useState)([]),[s,c]=(0,_.useState)([]),[l,u]=(0,_.useState)(``),[d,f]=(0,_.useState)({}),[p,m]=(0,_.useState)({}),[h,g]=(0,_.useState)(null),[v,y]=(0,_.useState)(null),[b,x]=(0,_.useState)(`orders`),[S,C]=(0,_.useState)(!1),[w,T]=(0,_.useState)({full_name:``,email:``,mobile:``}),[E,D]=(0,_.useState)({}),[O,k]=(0,_.useState)(!1),[A,j]=(0,_.useState)(null),M=(0,_.useCallback)(async()=>{try{let[e,t,r,a]=await Promise.all([K(`/delivery/me`),K(`/delivery/my-orders`),K(`/delivery/my-returns`),K(`/delivery/my-replacements`)]);n(e.staff),i(t.orders||[]),o(r.returns||[]),c(a.replacements||[]),u(``)}catch(t){u(t.message),/login|session|expired/i.test(t.message)&&e(`/delivery/login`,{replace:!0})}},[e]);(0,_.useEffect)(()=>{M()},[M]),(0,_.useEffect)(()=>{if(A?.type!==`success`)return;let e=setTimeout(()=>j(null),4500);return()=>clearTimeout(e)},[A]);function N(e,t,n){f(r=>({...r,[e]:{...r[e]||{},[t]:n}}))}async function P(e){let t=d[e.id]||{},n=t.nextStatus;if(!n)u(`Please select a delivery status.`);else if(n===`delivered`&&![`yes`,`no`].includes(t.paymentReceived))u(`Please confirm whether payment was received.`);else if((n===`delivery_failed`||n===`delivered`&&t.paymentReceived===`no`)&&!String(t.statusNote||``).trim())u(`Please enter a reason or note.`);else{y(e.id),u(``);try{await K(`/delivery/orders/${e.id}/delivery-status`,{method:`PATCH`,body:JSON.stringify({shipping_status:n,payment_received:n===`delivered`?t.paymentReceived===`yes`:void 0,note:t.statusNote||``})}),f(t=>({...t,[e.id]:{}})),await M()}catch(e){u(e.message)}finally{y(null)}}}async function F(e){g(e.id),u(``);try{let t=await K(`/delivery/orders/${e.id}/upi-qr`);m(n=>({...n,[e.id]:t})),N(e.id,`method`,`upi`)}catch(e){u(e.message)}finally{g(null)}}async function ee(e){let t=p[e.id];if(t?.qr_code_data_url)try{let n=await(await fetch(t.qr_code_data_url)).blob(),r=new File([n],`${e.order_number}-UPI-QR.png`,{type:`image/png`});if(navigator.share&&navigator.canShare?.({files:[r]}))await navigator.share({title:`UPI payment for ${e.order_number}`,text:`Scan to pay ₹${Number(t.amount).toFixed(2)} for order ${e.order_number}.`,files:[r]});else{let n=document.createElement(`a`);n.href=t.qr_code_data_url,n.download=`${e.order_number}-UPI-QR.png`,document.body.appendChild(n),n.click(),n.remove()}}catch(e){u(e.message||`Unable to share QR. Please download or display it to the customer.`)}}async function te(e){let t=d[e.id]||{};y(e.id),u(``);try{await K(`/delivery/orders/${e.id}/collection`,{method:`POST`,body:JSON.stringify({collection_method:t.method||`cash`,transaction_reference:t.reference||``,qr_request_id:(t.method||`cash`)===`upi`&&p[e.id]?.qr_request_id||null,collection_note:t.note||``})}),await M(),f(t=>({...t,[e.id]:{...t[e.id],submitted:!0}}))}catch(e){u(e.message)}finally{y(null)}}async function I(e){let t=`return-${e.id}`,n=d[t]||{},r={pickup_assigned:`picked_up`,picked_up:`in_transit`,in_transit:`received_at_warehouse`}[e.return_status];if(r){if(r===`received_at_warehouse`&&!String(n.note||``).trim())u(`Please enter the warehouse handover note.`);else{y(t),u(``);try{await K(`/delivery/returns/${e.id}/status`,{method:`PATCH`,body:JSON.stringify({return_status:r,note:n.note||``})}),f(e=>({...e,[t]:{}})),await M()}catch(e){u(e.message)}finally{y(null)}}}}async function ne(e,t){let n=`replacement-${e.id}`,r=d[n]||{};y(n),u(``);try{await K(`/delivery/replacements/${e.id}/status`,{method:`PATCH`,body:JSON.stringify({replacement_status:t,note:r.note||``})}),f(e=>({...e,[n]:{}})),await M()}catch(e){u(e.message)}finally{y(null)}}function L(){T({full_name:t?.full_name||``,email:t?.email||``,mobile:t?.mobile||``}),D({}),j(null),C(!0)}function re(){C(!1),D({}),j(null)}let R=cd(w),z=!!t&&(od(w.full_name)!==od(t.full_name)||String(w.email).trim().toLowerCase()!==String(t.email||``).toLowerCase()||ad(w.mobile)!==ad(t.mobile)),ie=e=>E[e]&&R[e];async function ae(e){if(e&&e.preventDefault(),O)return;D({full_name:!0,email:!0,mobile:!0});let t=Object.keys(R)[0];if(t)j({type:`error`,text:`Please fix the highlighted fields.`}),document.getElementById(`profile-${t}`)?.focus();else if(!z)C(!1);else{k(!0),j(null);try{let e=await K(`/delivery/me`,{method:`PATCH`,body:JSON.stringify({full_name:od(w.full_name),email:String(w.email).trim().toLowerCase(),mobile:ad(w.mobile)})});e?.staff&&n(e.staff),C(!1),D({}),j({type:`success`,text:`Profile updated successfully.`})}catch(e){j({type:`error`,text:e?.message||`Unable to update profile.`})}finally{k(!1)}}}async function oe(){await K(`/delivery/logout`,{method:`POST`}).catch(()=>{}),e(`/delivery/login`,{replace:!0})}let se=r.filter(e=>e.shipping_status===`delivered`).length,ce=a.filter(e=>e.return_status===`received_at_warehouse`).length,le=s.filter(e=>(e.replacement_status||`packed`)===`delivered`).length,B=[{label:`Orders`,total:r.length,done:se},{label:`Returns`,total:a.length,done:ce},{label:`Replacements`,total:s.length,done:le}],V=[{key:`orders`,label:`Orders`,count:r.length},{key:`returns`,label:`Returns`,count:a.length},{key:`replacements`,label:`Replacements`,count:s.length}],H=(e,t,n,r,i)=>{let a=ie(e);return(0,q.jsxs)(`div`,{className:`dd-field ${a?`bad`:``}`,style:{marginBottom:8},children:[(0,q.jsx)(`label`,{htmlFor:`profile-${e}`,children:t}),(0,q.jsx)(`input`,{id:`profile-${e}`,className:`dd-input`,type:n,autoFocus:e===`full_name`,placeholder:r,autoComplete:i,inputMode:e===`mobile`?`tel`:e===`email`?`email`:void 0,maxLength:e===`mobile`?20:e===`email`?120:80,autoCapitalize:e===`email`?`none`:void 0,spellCheck:e!==`email`&&void 0,value:w[e],"aria-invalid":a?`true`:void 0,"aria-describedby":a?`profile-${e}-err`:void 0,onChange:t=>T(n=>({...n,[e]:t.target.value})),onBlur:()=>D(t=>({...t,[e]:!0}))}),a&&(0,q.jsxs)(`p`,{className:`dd-ferr`,id:`profile-${e}-err`,role:`alert`,children:[(0,q.jsx)(Br,{size:14}),` `,a]})]})};return(0,q.jsxs)(`main`,{className:`dd`,children:[(0,q.jsx)(`style`,{children:ed}),(0,q.jsxs)(`div`,{className:`dd-wrap`,children:[(0,q.jsxs)(`header`,{className:`dd-header`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`h1`,{children:`Delivery Dashboard`}),(0,q.jsx)(`p`,{children:t?`Welcome, ${t.full_name}`:`Loading staff profile…`})]}),(0,q.jsx)(`button`,{onClick:oe,className:`dd-logout`,children:`Logout`})]}),(0,q.jsx)(`section`,{className:`dd-profile ${S?`is-editing`:``}`,"aria-label":`My profile`,children:t?(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(`div`,{className:`dd-profile-top`,children:[(0,q.jsx)(`div`,{className:`dd-avatar`,"aria-hidden":`true`,children:sd(t.full_name)}),(0,q.jsxs)(`div`,{className:`dd-profile-id`,children:[(0,q.jsx)(`h2`,{children:t.full_name||`Delivery staff`}),(0,q.jsxs)(`div`,{className:`dd-chips`,children:[(0,q.jsxs)(`span`,{className:`dd-chip role`,children:[(0,q.jsx)(cr,{size:13}),` Delivery staff`]}),t.username&&(0,q.jsxs)(`span`,{className:`dd-chip`,children:[(0,q.jsx)(or,{size:13}),t.username]})]})]}),!S&&(0,q.jsxs)(`button`,{type:`button`,className:`dd-pbtn`,onClick:L,children:[(0,q.jsx)(Ki,{size:15}),` Edit profile`]})]}),(0,q.jsxs)(`div`,{className:`dd-profile-body`,children:[S?(0,q.jsxs)(`form`,{onSubmit:ae,noValidate:!0,children:[(0,q.jsxs)(`div`,{className:`dd-pform`,children:[H(`full_name`,`Full name`,`text`,`Enter your full name`,`name`),H(`email`,`Email address`,`email`,`name@example.com`,`email`),H(`mobile`,`Mobile number`,`tel`,`Enter mobile number`,`tel`),(0,q.jsxs)(`div`,{className:`dd-field`,style:{marginBottom:8},children:[(0,q.jsx)(`label`,{htmlFor:`profile-username`,children:`Username`}),(0,q.jsx)(`input`,{id:`profile-username`,className:`dd-input`,value:t.username||``,readOnly:!0,"aria-describedby":`profile-username-help`}),(0,q.jsxs)(`p`,{className:`dd-fhelp`,id:`profile-username-help`,children:[(0,q.jsx)(wi,{size:13}),` Username can only be changed by the admin.`]})]})]}),(0,q.jsxs)(`div`,{className:`dd-profile-actions`,children:[(0,q.jsxs)(`button`,{type:`submit`,className:`dd-btn`,disabled:O||!z,children:[(0,q.jsx)(sa,{size:16}),` `,O?`Saving…`:`Save profile`]}),(0,q.jsxs)(`button`,{type:`button`,className:`dd-profile-secondary`,disabled:O,onClick:re,children:[(0,q.jsx)(Za,{size:16}),` Cancel`]})]}),!z&&(0,q.jsx)(`p`,{className:`dd-muted`,style:{margin:`10px 0 0`},children:`Make a change to enable saving.`})]}):(0,q.jsxs)(`div`,{className:`dd-info-grid`,children:[(0,q.jsxs)(`div`,{className:`dd-info`,children:[(0,q.jsx)(`div`,{className:`dd-info-icon`,children:(0,q.jsx)(Ai,{size:19})}),(0,q.jsxs)(`div`,{className:`dd-info-text`,children:[(0,q.jsx)(`span`,{children:`Email address`}),(0,q.jsx)(`strong`,{children:t.email?(0,q.jsx)(`a`,{href:`mailto:${t.email}`,children:t.email}):(0,q.jsx)(`em`,{className:`dd-empty-val`,style:{fontStyle:`normal`},children:`Not added`})})]})]}),(0,q.jsxs)(`div`,{className:`dd-info`,children:[(0,q.jsx)(`div`,{className:`dd-info-icon`,children:(0,q.jsx)(Ji,{size:19})}),(0,q.jsxs)(`div`,{className:`dd-info-text`,children:[(0,q.jsx)(`span`,{children:`Mobile number`}),(0,q.jsx)(`strong`,{children:t.mobile?(0,q.jsx)(`a`,{href:`tel:${t.mobile}`,children:t.mobile}):(0,q.jsx)(`em`,{className:`dd-empty-val`,style:{fontStyle:`normal`},children:`Not added`})})]})]}),(0,q.jsxs)(`div`,{className:`dd-info`,children:[(0,q.jsx)(`div`,{className:`dd-info-icon`,children:(0,q.jsx)(or,{size:19})}),(0,q.jsxs)(`div`,{className:`dd-info-text`,children:[(0,q.jsx)(`span`,{children:`Username`}),(0,q.jsx)(`strong`,{children:t.username||`—`})]})]})]}),A&&(0,q.jsxs)(`p`,{className:`dd-note ${A.type} dd-profile-note`,role:A.type===`error`?`alert`:`status`,children:[A.type===`success`?(0,q.jsx)(Rr,{size:16}):(0,q.jsx)(Br,{size:16}),A.text]})]})]}):(0,q.jsxs)(`div`,{className:`dd-pskel`,"aria-busy":`true`,"aria-label":`Loading profile`,children:[(0,q.jsx)(`i`,{className:`a`}),(0,q.jsxs)(`div`,{className:`b`,children:[(0,q.jsx)(`i`,{}),(0,q.jsx)(`i`,{})]})]})}),(0,q.jsx)(`section`,{className:`dd-report`,"aria-label":`Delivery report`,children:B.map(e=>(0,q.jsxs)(`div`,{className:`dd-stat`,children:[(0,q.jsx)(`h2`,{children:e.label}),(0,q.jsxs)(`div`,{className:`dd-stat-nums`,children:[(0,q.jsxs)(`div`,{className:`dd-stat-num`,children:[(0,q.jsx)(`strong`,{children:e.total}),(0,q.jsx)(`span`,{children:`Assigned`})]}),(0,q.jsxs)(`div`,{className:`dd-stat-num pending`,children:[(0,q.jsx)(`strong`,{children:e.total-e.done}),(0,q.jsx)(`span`,{children:`Pending`})]}),(0,q.jsxs)(`div`,{className:`dd-stat-num done`,children:[(0,q.jsx)(`strong`,{children:e.done}),(0,q.jsx)(`span`,{children:`Completed`})]})]})]},e.label))}),(0,q.jsx)(`nav`,{className:`dd-nav`,"aria-label":`Dashboard sections`,children:V.map(e=>(0,q.jsxs)(`button`,{type:`button`,className:`dd-tab ${b===e.key?`active`:``}`,"aria-current":b===e.key?`page`:void 0,onClick:()=>x(e.key),children:[e.label,(0,q.jsx)(`span`,{className:`dd-tab-badge ${e.count?``:`zero`}`,children:e.count})]},e.key))}),l&&(0,q.jsx)(`p`,{role:`alert`,className:`dd-alert`,children:l}),b===`orders`&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(`h2`,{className:`dd-title`,children:[`My assigned COD orders`,(0,q.jsx)(`span`,{className:`dd-count`,children:r.length})]}),!r.length&&(0,q.jsx)(`p`,{className:`dd-empty`,children:`No assigned COD orders found.`}),(0,q.jsx)(`div`,{className:`dd-grid`,children:r.map(e=>{let t=d[e.id]||{},n=e.order_status===`delivered`&&e.shipping_status===`delivered`,r=[`submitted`,`verified`].includes(e.collection_status),i=n&&Number(e.delivery_payment_received)===1&&e.payment_status!==`paid`&&!r,a=e.payment_method===`cod`&&e.payment_status!==`paid`&&[`out_for_delivery`,`delivered`].includes(e.shipping_status)&&![`submitted`,`verified`].includes(e.collection_status),o=p[e.id],s=nd[e.shipping_status]||[];return(0,q.jsxs)(`section`,{className:`dd-card`,children:[(0,q.jsxs)(`div`,{className:`dd-card-top`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`h3`,{children:e.order_number}),(0,q.jsx)(`span`,{className:`dd-total`,children:td(e.total_amount)})]}),(0,q.jsx)(`span`,{className:`dd-badge ${e.shipping_status}`,children:rd[e.shipping_status]||e.shipping_status})]}),(0,q.jsxs)(`div`,{className:`dd-rows`,children:[(0,q.jsxs)(`div`,{className:`dd-row`,children:[(0,q.jsx)(`span`,{children:`Payment status`}),(0,q.jsx)(`strong`,{children:e.payment_status})]}),(0,q.jsxs)(`div`,{className:`dd-row`,children:[(0,q.jsx)(`span`,{children:`Address`}),(0,q.jsx)(`strong`,{children:e.shipping_address})]}),e.collection_status&&(0,q.jsxs)(`div`,{className:`dd-row`,children:[(0,q.jsx)(`span`,{children:`Collection`}),(0,q.jsxs)(`strong`,{children:[e.collection_status,e.collection_method?` (${e.collection_method})`:``]})]})]}),!n&&s.length>0&&(0,q.jsxs)(`div`,{className:`dd-section`,children:[(0,q.jsx)(`h4`,{children:`Update delivery status`}),(0,q.jsxs)(`label`,{className:`dd-field`,children:[`New status`,(0,q.jsxs)(`select`,{className:`dd-input`,value:t.nextStatus||``,onChange:t=>N(e.id,`nextStatus`,t.target.value),children:[(0,q.jsx)(`option`,{value:``,children:`Select status`}),s.map(e=>(0,q.jsx)(`option`,{value:e,children:rd[e]},e))]})]}),t.nextStatus===`delivered`&&(0,q.jsxs)(`label`,{className:`dd-field`,children:[`Was payment received?`,(0,q.jsxs)(`select`,{className:`dd-input`,value:t.paymentReceived||``,onChange:t=>N(e.id,`paymentReceived`,t.target.value),children:[(0,q.jsx)(`option`,{value:``,children:`Select answer`}),(0,q.jsx)(`option`,{value:`yes`,children:`Yes, received`}),(0,q.jsx)(`option`,{value:`no`,children:`No, not received`})]})]}),(t.nextStatus===`delivery_failed`||t.nextStatus===`delivered`&&t.paymentReceived===`no`)&&(0,q.jsxs)(`label`,{className:`dd-field`,children:[`Reason / Note`,(0,q.jsx)(`textarea`,{className:`dd-input`,value:t.statusNote||``,onChange:t=>N(e.id,`statusNote`,t.target.value),placeholder:`Enter reason or details`})]}),(0,q.jsx)(`button`,{disabled:v===e.id||!t.nextStatus,className:`dd-btn`,onClick:()=>P(e),children:v===e.id?`Updating…`:`Update delivery`})]}),n&&(0,q.jsxs)(`div`,{className:`dd-section`,children:[(0,q.jsx)(`p`,{className:`dd-note success`,children:`Order delivered.`}),(0,q.jsxs)(`div`,{className:`dd-rows`,children:[(0,q.jsxs)(`div`,{className:`dd-row`,children:[(0,q.jsx)(`span`,{children:`Payment received by staff`}),(0,q.jsx)(`strong`,{children:Number(e.delivery_payment_received)===1?`Yes`:`No`})]}),e.delivery_payment_note&&(0,q.jsxs)(`div`,{className:`dd-row`,children:[(0,q.jsx)(`span`,{children:`Staff note`}),(0,q.jsx)(`strong`,{children:e.delivery_payment_note})]})]})]}),e.refund_status&&(0,q.jsxs)(`div`,{className:`dd-section`,children:[(0,q.jsx)(`h4`,{children:`Refund update`}),(0,q.jsxs)(`div`,{className:`dd-rows`,children:[(0,q.jsxs)(`div`,{className:`dd-row`,children:[(0,q.jsx)(`span`,{children:`Refund status`}),(0,q.jsx)(`strong`,{children:String(e.refund_status).replaceAll(`_`,` `)})]}),e.refund_amount!=null&&(0,q.jsxs)(`div`,{className:`dd-row`,children:[(0,q.jsx)(`span`,{children:`Refund amount`}),(0,q.jsx)(`strong`,{children:td(e.refund_amount)})]})]}),(0,q.jsx)(`p`,{className:`dd-note warning`,style:{marginTop:14},children:`Refunds are managed by the admin team. No action is required from delivery staff.`})]}),a&&(0,q.jsxs)(`div`,{className:`dd-section`,children:[(0,q.jsx)(`h4`,{children:`Collect COD payment by UPI`}),(0,q.jsx)(`p`,{className:`dd-note`,children:`Generate a QR with the exact order amount. Ask the customer to scan and pay. The demo UPI ID must be replaced before accepting real payments.`}),(0,q.jsx)(`button`,{type:`button`,className:`dd-btn`,disabled:h===e.id,onClick:()=>F(e),children:h===e.id?`Generating QR…`:o?`Regenerate UPI QR`:`Generate UPI QR`}),o&&(0,q.jsxs)(`div`,{style:{marginTop:14,padding:14,border:`1px solid #f3d3d6`,borderRadius:12,textAlign:`center`,background:`#fff`},children:[(0,q.jsxs)(`strong`,{style:{display:`block`,marginBottom:6},children:[`Pay ₹`,Number(o.amount).toFixed(2)]}),(0,q.jsx)(`img`,{src:o.qr_code_data_url,alt:`UPI QR for ${e.order_number}`,style:{width:220,maxWidth:`100%`,height:`auto`,display:`block`,margin:`0 auto`}}),(0,q.jsxs)(`p`,{style:{margin:`8px 0`,fontSize:12,color:`#7c5b5f`},children:[`UPI ID: `,o.merchant_upi_id]}),o.is_demo_upi&&(0,q.jsx)(`p`,{className:`dd-note warning`,children:`Demo QR only. This placeholder UPI ID cannot receive real payments.`}),(0,q.jsx)(`button`,{type:`button`,className:`dd-btn`,onClick:()=>ee(e),children:`Share / Download QR`})]})]}),e.collection_status===`rejected`&&(0,q.jsx)(`p`,{className:`dd-note error`,children:`Previous payment submission rejected. You may submit again.`}),i&&(0,q.jsxs)(`div`,{className:`dd-section`,children:[(0,q.jsx)(`h4`,{children:`Submit received payment`}),(0,q.jsxs)(`p`,{className:`dd-note`,children:[`Order amount: `,(0,q.jsx)(`strong`,{children:td(e.total_amount)}),`. Amount is locked and calculated by the server.`]}),(0,q.jsxs)(`label`,{className:`dd-field`,children:[`Method`,(0,q.jsxs)(`select`,{className:`dd-input`,value:t.method||`cash`,onChange:t=>N(e.id,`method`,t.target.value),children:[(0,q.jsx)(`option`,{value:`cash`,children:`Cash`}),(0,q.jsx)(`option`,{value:`upi`,children:`UPI`})]})]}),t.method===`upi`&&(0,q.jsxs)(`label`,{className:`dd-field`,children:[`UPI transaction reference`,(0,q.jsx)(`input`,{className:`dd-input`,value:t.reference||``,onChange:t=>N(e.id,`reference`,t.target.value)})]}),(0,q.jsxs)(`label`,{className:`dd-field`,children:[`Note (optional)`,(0,q.jsx)(`textarea`,{className:`dd-input`,value:t.note||``,onChange:t=>N(e.id,`note`,t.target.value)})]}),(0,q.jsx)(`button`,{disabled:v===e.id,className:`dd-btn`,onClick:()=>te(e),children:v===e.id?`Submitting…`:`Submit payment collection`})]}),Number(e.delivery_payment_received)===0&&n&&(0,q.jsx)(`p`,{className:`dd-note warning`,children:`Payment was not received. Admin must follow up.`}),r&&(0,q.jsx)(`p`,{className:`dd-note warning`,children:`Payment submitted. Awaiting admin verification.`}),e.payment_status===`paid`&&(0,q.jsx)(`p`,{className:`dd-note success`,children:`Payment verified by admin.`})]},e.id)})})]}),b===`returns`&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(`h2`,{className:`dd-title`,children:[`My assigned return pickups`,(0,q.jsx)(`span`,{className:`dd-count`,children:a.length})]}),!a.length&&(0,q.jsx)(`p`,{className:`dd-empty`,children:`No assigned return pickups found.`}),(0,q.jsx)(`div`,{className:`dd-grid`,children:a.map(e=>{let t=`return-${e.id}`,n=d[t]||{},r={pickup_assigned:`picked_up`,picked_up:`in_transit`,in_transit:`received_at_warehouse`}[e.return_status];return(0,q.jsxs)(`section`,{className:`dd-card`,children:[(0,q.jsxs)(`div`,{className:`dd-card-top`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`h3`,{children:e.return_number}),(0,q.jsx)(`span`,{className:`dd-total`,children:e.order_number})]}),(0,q.jsx)(`span`,{className:`dd-badge ${e.return_status}`,children:{pickup_assigned:`Pickup assigned`,picked_up:`Picked up`,in_transit:`In transit`,received_at_warehouse:`Received at warehouse`}[e.return_status]||String(e.return_status||``).replaceAll(`_`,` `)})]}),(0,q.jsxs)(`div`,{className:`dd-rows`,children:[(0,q.jsxs)(`div`,{className:`dd-row`,children:[(0,q.jsx)(`span`,{children:`Customer`}),(0,q.jsx)(`strong`,{children:e.customer_name||`—`})]}),(0,q.jsxs)(`div`,{className:`dd-row`,children:[(0,q.jsx)(`span`,{children:`Mobile`}),(0,q.jsx)(`strong`,{children:e.customer_mobile||`—`})]}),(0,q.jsxs)(`div`,{className:`dd-row`,children:[(0,q.jsx)(`span`,{children:`Pickup address`}),(0,q.jsx)(`strong`,{children:e.shipping_address||`—`})]}),(0,q.jsxs)(`div`,{className:`dd-row`,children:[(0,q.jsx)(`span`,{children:`Return reason`}),(0,q.jsx)(`strong`,{children:e.reason||`—`})]}),e.customer_note&&(0,q.jsxs)(`div`,{className:`dd-row`,children:[(0,q.jsx)(`span`,{children:`Customer note`}),(0,q.jsx)(`strong`,{children:e.customer_note})]})]}),Array.isArray(e.items)&&e.items.length>0&&(0,q.jsxs)(`div`,{className:`dd-section`,children:[(0,q.jsx)(`h4`,{children:`Return items`}),(0,q.jsx)(`div`,{className:`dd-rows`,children:e.items.map((t,n)=>(0,q.jsxs)(`div`,{className:`dd-row`,children:[(0,q.jsxs)(`span`,{children:[t.product_name,` × `,t.quantity]}),(0,q.jsx)(`strong`,{children:td(Number(t.unit_price)*Number(t.quantity))})]},`${e.id}-${n}`))})]}),e.return_status===`received_at_warehouse`?(0,q.jsx)(`p`,{className:`dd-note success`,children:`Return handed over to the warehouse. Admin can now inspect it.`}):r?(0,q.jsxs)(`div`,{className:`dd-section`,children:[(0,q.jsx)(`h4`,{children:`Update return pickup`}),(r===`picked_up`||r===`received_at_warehouse`)&&(0,q.jsxs)(`label`,{className:`dd-field`,children:[r===`picked_up`?`Pickup note (optional)`:`Warehouse handover note`,(0,q.jsx)(`textarea`,{className:`dd-input`,value:n.note||``,onChange:e=>N(t,`note`,e.target.value),placeholder:r===`received_at_warehouse`?`Enter handover details`:`Enter pickup details`})]}),(0,q.jsx)(`button`,{className:`dd-btn`,disabled:v===t||r===`received_at_warehouse`&&!String(n.note||``).trim(),onClick:()=>I(e),children:v===t?`Updating…`:{picked_up:`Confirm pickup`,in_transit:`Mark in transit`,received_at_warehouse:`Confirm warehouse handover`}[r]})]}):null]},e.id)})})]}),b===`replacements`&&(0,q.jsxs)(q.Fragment,{children:[(0,q.jsxs)(`h2`,{className:`dd-title`,children:[`My replacement deliveries`,(0,q.jsx)(`span`,{className:`dd-count`,children:s.length})]}),!s.length&&(0,q.jsx)(`p`,{className:`dd-empty`,children:`No replacement deliveries assigned to you.`}),(0,q.jsx)(`div`,{className:`dd-grid`,children:s.map(e=>{let t=`replacement-${e.id}`,n=d[t]||{},r=e.replacement_status||`packed`,i={packed:`shipped`,shipped:`out_for_delivery`,out_for_delivery:`delivered`}[r],a={packed:`Packed`,shipped:`Shipped`,out_for_delivery:`Out for delivery`,delivered:`Delivered`};return(0,q.jsxs)(`section`,{className:`dd-card`,children:[(0,q.jsxs)(`div`,{className:`dd-card-top`,children:[(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`h3`,{children:e.order_number}),(0,q.jsx)(`span`,{className:`dd-total`,children:`Replacement delivery`})]}),(0,q.jsxs)(`div`,{className:`dd-pills`,children:[(0,q.jsx)(`span`,{className:`dd-badge replacement-tag`,children:`REPLACEMENT`}),(0,q.jsx)(`span`,{className:`dd-badge ${r}`,children:a[r]||r.replaceAll(`_`,` `)})]})]}),(0,q.jsxs)(`div`,{className:`dd-rows`,children:[(0,q.jsxs)(`div`,{className:`dd-row`,children:[(0,q.jsx)(`span`,{children:`Return reference`}),(0,q.jsx)(`strong`,{children:e.return_number})]}),(0,q.jsxs)(`div`,{className:`dd-row`,children:[(0,q.jsx)(`span`,{children:`Customer`}),(0,q.jsx)(`strong`,{children:e.customer_name||`—`})]}),(0,q.jsxs)(`div`,{className:`dd-row`,children:[(0,q.jsx)(`span`,{children:`Mobile`}),(0,q.jsx)(`strong`,{children:e.customer_mobile||`—`})]}),(0,q.jsxs)(`div`,{className:`dd-row`,children:[(0,q.jsx)(`span`,{children:`Delivery address`}),(0,q.jsx)(`strong`,{children:e.shipping_address||`—`})]}),e.replacement_courier&&(0,q.jsxs)(`div`,{className:`dd-row`,children:[(0,q.jsx)(`span`,{children:`Courier`}),(0,q.jsx)(`strong`,{children:e.replacement_courier})]}),e.replacement_tracking_number&&(0,q.jsxs)(`div`,{className:`dd-row`,children:[(0,q.jsx)(`span`,{children:`Tracking / AWB`}),(0,q.jsx)(`strong`,{children:e.replacement_tracking_number})]}),Array.isArray(e.items)&&e.items.length>0&&(0,q.jsxs)(`div`,{className:`dd-section`,children:[(0,q.jsx)(`h4`,{children:`Replacement items`}),(0,q.jsx)(`div`,{className:`dd-rows`,children:e.items.map((t,n)=>(0,q.jsxs)(`div`,{className:`dd-row`,children:[(0,q.jsxs)(`span`,{children:[t.product_name,` × `,t.quantity]}),(0,q.jsx)(`strong`,{children:td(Number(t.unit_price)*Number(t.quantity))})]},`${e.id}-${n}`))})]})]}),i?(0,q.jsxs)(`div`,{className:`dd-section`,children:[(0,q.jsx)(`h4`,{children:`Update replacement delivery`}),i===`delivered`&&(0,q.jsxs)(`label`,{className:`dd-field`,children:[`Delivery note (optional)`,(0,q.jsx)(`textarea`,{className:`dd-input`,value:n.note||``,onChange:e=>N(t,`note`,e.target.value),placeholder:`Add delivery confirmation details`})]}),(0,q.jsx)(`button`,{className:`dd-btn`,disabled:v===t,onClick:()=>ne(e,i),children:v===t?`Updating…`:`Mark ${a[i]}`})]}):(0,q.jsx)(`p`,{className:`dd-note success`,children:`Replacement delivered successfully.`})]},e.id)})})]})]})]})}var ud=[`orders`,`returns_replacements`,`refunds`,`payments_cod`];function dd({admin:e}){let t=[[`dashboard`,`Overview`,`/admin/dashboard`],[`products`,`Products`,`/admin/products`],[`orders`,`Orders`,`/admin/orders`],[`returns_replacements`,`Returns`,`/admin/returns`],[`delivery_staff`,`Delivery Staff`,`/admin/delivery-staff`],[`payments_cod`,`COD Collections`,`/admin/cod-collections`],[`reports`,`Reports`,`/admin/reports`],[`audit_logs`,`Audit Logs`,`/admin/audit-logs`]].filter(([t])=>e?.role===`master`||e?.permissions?.[t]?.view===!0);return(0,q.jsx)(`div`,{style:{minHeight:`55vh`,display:`grid`,placeItems:`center`,padding:24,textAlign:`center`},children:(0,q.jsxs)(`div`,{children:[(0,q.jsx)(`h2`,{style:{color:`#7a0b14`},children:`Access restricted`}),(0,q.jsx)(`p`,{children:`Your admin account does not have permission to open this module.`}),(0,q.jsx)(`p`,{children:`Open a module assigned to your account:`}),(0,q.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,justifyContent:`center`,gap:12},children:t.map(([e,t,n])=>(0,q.jsx)(`a`,{href:n,children:t},e))})]})})}function fd({children:e,moduleKey:t,anyModuleKeys:n,masterOnly:r=!1}){let[i,a]=(0,_.useState)(`checking`),[o,s]=(0,_.useState)(null);return(0,_.useEffect)(()=>{let e=!0;return K(`/admin/me`).then(i=>{if(!e)return;let o=i.admin||{};s(o),localStorage.setItem(`admin_session_active`,`1`),localStorage.setItem(`admin_access`,JSON.stringify(o));let c=(n?.length?n.some(e=>o.role===`master`||o.permissions?.[e]?.view===!0):!t||o.role===`master`||o.permissions?.[t]?.view===!0)&&(!r||o.role===`master`);a(c?`valid`:`denied`)}).catch(()=>{e&&(localStorage.removeItem(`admin_session_active`),localStorage.removeItem(`admin_access`),a(`invalid`))}),()=>{e=!1}},[t,n,r]),i===`checking`?(0,q.jsx)(`div`,{style:{padding:32,textAlign:`center`},children:`Checking admin access...`}):i===`denied`?(0,q.jsx)(dd,{admin:o}):i===`valid`?e:(0,q.jsx)(Ot,{to:`/admin/login`,replace:!0})}function pd({children:e}){let[t,n]=(0,_.useState)(`checking`);return(0,_.useEffect)(()=>{let e=!0;return K(`/delivery/me`).then(()=>{e&&n(`valid`)}).catch(()=>{e&&n(`invalid`)}),()=>{e=!1}},[]),t===`checking`?(0,q.jsx)(`div`,{style:{padding:32,textAlign:`center`},children:`Checking delivery session...`}):t===`valid`?e:(0,q.jsx)(Ot,{to:`/delivery/login`,replace:!0})}function md(){return(0,q.jsx)(In,{children:(0,q.jsxs)(jt,{children:[(0,q.jsx)(kt,{path:`/`,element:(0,q.jsx)(us,{})}),(0,q.jsx)(kt,{path:`/products`,element:(0,q.jsx)(ws,{})}),(0,q.jsx)(kt,{path:`/products/:id`,element:(0,q.jsx)(Ms,{})}),(0,q.jsx)(kt,{path:`/cart`,element:(0,q.jsx)(Fs,{})}),(0,q.jsx)(kt,{path:`/checkout`,element:(0,q.jsx)(bu,{})}),(0,q.jsx)(kt,{path:`/login`,element:(0,q.jsx)(cu,{})}),(0,q.jsx)(kt,{path:`/register`,element:(0,q.jsx)(fu,{})}),(0,q.jsx)(kt,{path:`/account`,element:(0,q.jsx)(vu,{})}),(0,q.jsx)(kt,{path:`/account/orders`,element:(0,q.jsx)(zu,{})}),(0,q.jsx)(kt,{path:`/account/orders/:id`,element:(0,q.jsx)(Xu,{})}),(0,q.jsx)(kt,{path:`/contact`,element:(0,q.jsx)(Ls,{})}),(0,q.jsx)(kt,{path:`/admin/login`,element:(0,q.jsx)(Js,{})}),(0,q.jsx)(kt,{path:`/admin/dashboard`,element:(0,q.jsx)(fd,{moduleKey:`dashboard`,children:(0,q.jsx)(sc,{})})}),(0,q.jsx)(kt,{path:`/admin/products/add`,element:(0,q.jsx)(fd,{moduleKey:`products`,children:(0,q.jsx)(_c,{})})}),(0,q.jsx)(kt,{path:`/admin/products`,element:(0,q.jsx)(fd,{moduleKey:`products`,children:(0,q.jsx)(_c,{})})}),(0,q.jsx)(kt,{path:`/admin/orders`,element:(0,q.jsx)(fd,{moduleKey:`orders`,children:(0,q.jsx)(kc,{})})}),(0,q.jsx)(kt,{path:`/admin/returns`,element:(0,q.jsx)(fd,{moduleKey:`returns_replacements`,children:(0,q.jsx)(Hc,{})})}),(0,q.jsx)(kt,{path:`/admin/orders/:id`,element:(0,q.jsx)(fd,{anyModuleKeys:ud,children:(0,q.jsx)(ol,{})})}),(0,q.jsx)(kt,{path:`/admin/delivery-staff`,element:(0,q.jsx)(fd,{moduleKey:`delivery_staff`,children:(0,q.jsx)(Ol,{})})}),(0,q.jsx)(kt,{path:`/admin/delivery-staff-report`,element:(0,q.jsx)(fd,{moduleKey:`reports`,children:(0,q.jsx)(Ks,{})})}),(0,q.jsx)(kt,{path:`/admin/cod-collections`,element:(0,q.jsx)(fd,{moduleKey:`payments_cod`,children:(0,q.jsx)(gl,{})})}),(0,q.jsx)(kt,{path:`/admin/reports`,element:(0,q.jsx)(fd,{moduleKey:`reports`,children:(0,q.jsx)(zl,{})})}),(0,q.jsx)(kt,{path:`/admin/audit-logs`,element:(0,q.jsx)(fd,{moduleKey:`audit_logs`,children:(0,q.jsx)(nu,{})})}),(0,q.jsx)(kt,{path:`/admin/admins`,element:(0,q.jsx)(fd,{moduleKey:`admin_management`,masterOnly:!0,children:(0,q.jsx)(ou,{})})}),(0,q.jsx)(kt,{path:`/delivery/login`,element:(0,q.jsx)($u,{})}),(0,q.jsx)(kt,{path:`/delivery/dashboard`,element:(0,q.jsx)(pd,{children:(0,q.jsx)(ld,{})})}),(0,q.jsx)(kt,{path:`*`,element:(0,q.jsx)(Ot,{to:`/`,replace:!0})})]})})}kn.createRoot(document.getElementById(`root`)).render((0,q.jsx)(_.StrictMode,{children:(0,q.jsx)(_n,{children:(0,q.jsx)(md,{})})}));