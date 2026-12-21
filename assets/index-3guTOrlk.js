(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`},t=([e,n,r])=>{let i=document.createElementNS(`http://www.w3.org/2000/svg`,e);return Object.keys(n).forEach(e=>{i.setAttribute(e,String(n[e]))}),r?.length&&r.forEach(e=>{let n=t(e);i.appendChild(n)}),i},n=(n,r={})=>t([`svg`,{...e,...r},n]),r=[[`path`,{d:`m12 19-7-7 7-7`}],[`path`,{d:`M19 12H5`}]],i=[[`path`,{d:`M12 5v16`}],[`path`,{d:`M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z`}]],a=[[`path`,{d:`m6 17 5-5-5-5`}],[`path`,{d:`m13 17 5-5-5-5`}]],o=[[`path`,{d:`M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z`}],[`path`,{d:`m2.5 21.5 1.4-1.4`}],[`path`,{d:`m20.1 3.9 1.4-1.4`}],[`path`,{d:`M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z`}],[`path`,{d:`m9.6 14.4 4.8-4.8`}]],s=[[`line`,{x1:`6`,x2:`10`,y1:`11`,y2:`11`}],[`line`,{x1:`8`,x2:`8`,y1:`9`,y2:`13`}],[`line`,{x1:`15`,x2:`15.01`,y1:`12`,y2:`12`}],[`line`,{x1:`18`,x2:`18.01`,y1:`10`,y2:`10`}],[`path`,{d:`M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5`}]],c=[[`path`,{d:`M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z`}],[`path`,{d:`M22 10v6`}],[`path`,{d:`M6 12.5V16a6 3 0 0 0 12 0v-3.5`}]],l=[[`circle`,{cx:`12`,cy:`16`,r:`1`}],[`rect`,{x:`3`,y:`10`,width:`18`,height:`12`,rx:`2`}],[`path`,{d:`M7 10V7a5 5 0 0 1 10 0v3`}]],u=[[`path`,{d:`M8 3H5a2 2 0 0 0-2 2v3`}],[`path`,{d:`M21 8V5a2 2 0 0 0-2-2h-3`}],[`path`,{d:`M3 16v3a2 2 0 0 0 2 2h3`}],[`path`,{d:`M16 21h3a2 2 0 0 0 2-2v-3`}]],d=[[`path`,{d:`M8 3v3a2 2 0 0 1-2 2H3`}],[`path`,{d:`M21 8h-3a2 2 0 0 1-2-2V3`}],[`path`,{d:`M3 16h3a2 2 0 0 1 2 2v3`}],[`path`,{d:`M16 21v-3a2 2 0 0 1 2-2h3`}]],f=[[`rect`,{x:`14`,y:`3`,width:`5`,height:`18`,rx:`1`}],[`rect`,{x:`5`,y:`3`,width:`5`,height:`18`,rx:`1`}]],p=[[`path`,{d:`M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915`}],[`circle`,{cx:`12`,cy:`12`,r:`3`}]],m=[[`path`,{d:`m13 19 6-6`}],[`path`,{d:`M14.5 17.5 3.586 6.586A2 2 0 0 1 3 5.172V3h2.172a2 2 0 0 1 1.414.586L17.5 14.5`}],[`path`,{d:`m14.828 6.172 2.586-2.586A2 2 0 0 1 18.828 3H21v2.172a2 2 0 0 1-.586 1.414l-2.586 2.586`}],[`path`,{d:`m16 16 4 4`}],[`path`,{d:`m19 21 2-2`}],[`path`,{d:`m5 14 4 4`}],[`path`,{d:`m5 21-2-2`}],[`path`,{d:`M7.5 16.5 4 20`}]],h=[[`path`,{d:`m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3`}],[`path`,{d:`M12 9v4`}],[`path`,{d:`M12 17h.01`}]],g=[[`path`,{d:`M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z`}],[`path`,{d:`M16 9a5 5 0 0 1 0 6`}],[`path`,{d:`M19.364 18.364a9 9 0 0 0 0-12.728`}]],_=[[`path`,{d:`M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z`}],[`path`,{d:`m16.5 14.5 5-5`}],[`path`,{d:`m16.5 9.5 5 5`}]],v=[4.6,5.15,3.6,5.4,4.2,5,4.38,4.75],[y,b,x,S,C,w,T,E]=v.keys(),D=6,O=.4,k=27,A={punch:`airjab`,kick:`airkick`,heavy:`spike`},j=e=>e===`airjab`||e===`airkick`||e===`spike`,ee={uppercut:16,airjab:12},M=(e,t,n)=>Math.max(t,Math.min(n,e)),N=e=>Number(!!e.right)-Number(!!e.left);function P(e,t,n,r,i,a,o,s,c,l,u,d=`mid`){return{frames:e,start:t,end:n,damage:r,reach:i,bottom:a,top:o,travel:s,stun:c,push:l,rank:u,guard:d}}var te={punch:P(18,5,8,7,1.2,1.32,1.97,.16,16,.19,1),kick:P(26,8,13,10,1.6,.82,1.78,.28,22,.33,2),uppercut:P(35,11,18,14,1.22,.64,2.65,.68,30,.23,3),airjab:P(18,5,8,6,1.34,1.05,2.18,0,26,.13,3),airkick:P(29,8,13,13,1.63,.65,2.13,0,21,2.35,3),spike:P(34,11,17,17,1.49,.34,2.24,0,26,.56,3),sweep:P(32,10,16,12,1.52,.08,.52,.48,18,.68,2,`low`),laser:P(55,18,36,31,14,2,2.1,0,28,1.85,4),rocket:P(49,18,29,38,1.5,.78,2.18,4.5,30,2.75,4),dropkick:P(53,19,34,34,1.58,.64,1.44,4.85,30,2.15,4,`high`)},F=[P(35,13,19,17,1.43,1.02,2.04,.85,22,.89,3),P(34,13,18,16,1.55,.83,2.53,.56,21,.82,3,`high`),P(42,16,23,22,1.4,.62,2.45,.5,24,1.28,3,`high`),P(31,12,17,15,1.42,.82,1.95,1.34,21,.75,3),P(37,14,20,18,1.54,1.12,2.04,.68,23,1.65,3),P(33,12,18,17,1.82,1.06,2.34,.58,22,1.16,3,`high`),P(28,10,15,19,1.15,.84,1.53,.59,20,.38,3),P(36,14,20,18,1.52,.93,2.04,.75,24,1.47,3)],ne=[{damage:17,vy:-17,push:.42,recovery:34},{damage:16,vy:-8,push:1.68,recovery:28},{damage:21,vy:-19,push:.74,recovery:34,bounce:5.3},{damage:15,vy:-13,push:.92,recovery:23},{damage:18,vy:-5,push:3.25,recovery:34},{damage:17,vy:-10,push:2.02,recovery:26},{damage:20,vy:-16,push:.35,recovery:30},{damage:18,vy:-15,push:1.59,recovery:29}],re={[b]:{airkick:{...te.airkick,damage:18}},[w]:{kick:{...te.kick,damage:13,reach:1.81},sweep:{...te.sweep,damage:14,reach:1.77}},[T]:{punch:{...te.punch,damage:10},airjab:{...te.airjab,damage:7}}},I=(e,t)=>t===`heavy`?F[e]:re[e]?.[t]??te[t];function L(e,t){return{id:e,face:t,x:-2.3*t,y:0,vx:0,vy:0,push:0,hp:100,meter:20,combo:0,juggle:0,jabs:0,timed:!1,launched:!1,relaunchLock:!1,bounce:0,guardWindow:0,guardCooldown:0,state:`idle`,frame:0,duration:0,progress:0,active:!1,airborne:!1,low:!1,lock:0,connected:!1,landed:!1,previous:{},buffer:null}}function R(e,t,n=0){e.state=t,e.duration=n,e.progress=e.frame=0,e.active=e.low=e.connected=e.landed=!1,e.juggle=0,j(t)||(e.jabs=0),e.timed=e.launched=!1,e.bounce=0}function z(e,t){let n=n=>t[n]&&!e.previous[n],r;if(n(`block`)&&!e.guardCooldown&&(e.guardWindow=e.id===E?8:5,e.guardCooldown=20),n(`super`)?r=t.down?`dropkick`:N(t)===e.face?`rocket`:`laser`:n(`heavy`)?r=`heavy`:n(`kick`)?r=t.down&&!e.airborne&&!e.juggle?`sweep`:`kick`:n(`punch`)?r=t.down&&!e.airborne&&!e.juggle?`uppercut`:`punch`:n(`dash`)?r=`dash`:n(`up`)&&(r=`jump`),r){let n=e.juggle>0&&e.juggle>ee[e.state]-6;e.buffer={action:r,dir:N(t),life:11,timed:n}}e.previous={...t}}function B(e,t,n,r){e.push({type:r,side:n,move:t.state,x:t.x,y:t.y+1.45})}function ie(e,t,n){let{timed:r}=e.buffer,i=te[n],a=60/(i.start+1),o=n===`spike`?.32:-.08,s=(t.x-e.x)*e.face;e.vx=e.face*M((s-1.12)*a,0,9),e.vy=M(t.vy+(t.y-e.y+o)*a,-6,13),R(e,n,i.frames),n===`airjab`&&++e.jabs,e.timed=r,e.buffer=null}function ae(e,t,n,r,i){let a=I(e.id,e.state),{action:o,dir:s}=e.buffer??{},c=I(e.id,o);if(!(e.lock>0||e.state===`hit`||e.state===`dash`)){if(e.juggle&&A[o])o===`punch`&&e.jabs>=3?e.buffer=null:ie(e,t,A[o]);else if(!j(e.state)&&(!a||e.landed&&c&&c.rank>a.rank)){if(c&&(c.rank!==4||e.meter>=100&&!e.airborne))R(e,o,c.frames),c.rank===4&&(e.meter=0,B(i,e,n,`super`)),e.buffer=null;else if(!a){if(!e.airborne&&o===`dash`)R(e,`dash`,12),e.dashDir=s||e.face,e.buffer=null,B(i,e,n,`dash`);else if(!e.airborne&&o===`jump`)R(e,`jump`),e.vy=10.8,e.vx=s*v[e.id],e.buffer=null,B(i,e,n,`jump`);else{let t=e.airborne?`jump`:r.block?`block`:r.charge&&e.meter<100?`charge`:r.down?`crouch`:N(r)?`walk`:`idle`;t!==e.state&&(R(e,t),t===`charge`&&B(i,e,n,`charge`)),e.low=t===`crouch`||t===`block`&&!!r.down}}}}}function oe(e,t,n,r,i){++e.frame,!e.airborne&&e.state!==`hit`&&(e.relaunchLock=!1),e.lock&&--e.lock,e.duration&&e.frame>=e.duration&&!e.juggle&&(e.state===`hit`&&(t.combo=0),R(e,`idle`)),!I(e.id,e.state)&&e.state!==`dash`&&e.state!==`hit`&&(e.face=Math.sign(t.x-e.x)||e.face),ae(e,t,n,r,i),e.juggle&&--e.juggle,e.buffer&&--e.buffer.life===0&&(e.buffer=null);let a=I(e.id,e.state);if((!e.airborne&&e.state!==`jump`||a?.rank===4)&&(e.vx=0),a){e.active=e.frame>=a.start&&e.frame<=a.end,e.frame===a.start&&B(i,e,n,`swing`);let t=Math.floor(a.start*.6);e.frame>=t&&e.frame<=a.end&&(!e.airborne||a.rank===4)&&(e.vx=60*e.face*a.travel/(a.end-t+1)),e.state===`uppercut`&&e.frame===a.start-2&&(e.vy=5.1),e.state===`dropkick`&&e.frame===10&&(e.vy=6.4),e.low=e.state===`sweep`&&e.frame<=a.end}else e.state===`dash`?e.vx=e.dashDir*(11-e.frame*.58)*(e.id===S?1.35:1):e.state===`walk`?e.vx=N(r)*v[e.id]:e.state===`charge`?e.meter=Math.min(100,e.meter+(e.id===y?1:.75)):e.state===`jump`&&(e.vx+=(N(r)*v[e.id]-e.vx)*.1);if(e.x=M(e.x+(e.vx+e.push)/60,-6,D),e.push*=.84,e.y=Math.max(0,e.y+e.vy/60),!e.y&&e.bounce&&(e.vy=e.bounce,e.bounce=0),e.airborne=e.y>0||e.vy>0,e.vy=e.airborne?e.vy-k/60:0,e.progress=e.duration?Math.min(1,e.frame/(e.duration-1)):e.state===`jump`?M((10.8-e.vy)/21.6,0,1):e.state===`charge`?e.meter/100:0,e.state===`spike`&&e.duration<a.frames){let t=Math.max(0,e.frame-a.end)/(e.duration-1-a.end);e.progress=(Math.min(e.frame,a.end)+t*(a.frames-1-a.end))/(a.frames-1)}}function se(e,t){if(Math.abs(e.y-t.y)>1.45)return;let[n,r]=e.x<=t.x?[e,t]:[t,e],i=1.02;r.x-n.x>=i||(n.x=M((n.x+r.x-i)/2,-6,4.98),r.x=n.x+i)}function ce(e,t,n){if(!e.active||e.connected||t.launched&&!j(e.state)||e.state===`uppercut`&&t.relaunchLock)return null;let r=I(e.id,e.state),i=(t.x-e.x)*e.face,a=t.y+(t.low?1.52:2.4);if(i<0||i>r.reach+O||e.y+r.top<t.y||e.y+r.bottom>a)return null;let o=e.airborne&&r.rank<4&&e.state!==`uppercut`?`high`:r.guard,s=t.state===`block`&&(o===`mid`||o===`low`===t.low),c=s?t.guardWindow>0:e.timed,l=e.id===b&&e.airborne&&[`punch`,`kick`,`heavy`].includes(e.state),u=e.state===`spike`?ne[e.id].damage:r.damage+(l?4:0),d=s?c?0:Math.floor(u*(t.id===x?.06:.12)):Math.round(u*Math.max(.65,1-e.combo*.1))+Number(c);return{type:s?`block`:`hit`,side:n,move:e.state,damage:d,perfect:c,combo:s?0:e.combo+1,x:t.x-e.face*.32,y:M(e.y+(r.bottom+r.top)/2,t.y,a)}}function le(e,t,n){if(t.launched=!0,t.relaunchLock=!0,e.vx=0,e.juggle=ee[n]||0,n===`uppercut`||n===`airjab`){let r=Math.sqrt(54*Math.max(0,2.34-t.y));t.vy=n===`uppercut`?r:r*.84,e.vy=n===`uppercut`?6.8:Math.min(t.vy,7.3)}else if(n===`airkick`)e.vy=2,t.vy=-4;else{let n=ne[e.id];e.duration=n.recovery,e.vy=e.id===S?-11:e.id===E?-9:-2,t.vy=n.vy,t.push=e.face*n.push*9.6,t.bounce=n.bounce||0}}function ue(e,t,n,r,i){let a=I(e.id,n.move),o=n.type===`block`;r&&(n.damage=0),i||(e.connected=!0,e.landed=!o,e.combo=n.combo),t.combo=0,t.hp=Math.max(0,t.hp-n.damage);let s=j(n.move)?4+(n.perfect?3:0):8+4*a.rank;a.rank<4&&(e.meter=Math.min(100,e.meter+(o?4:s)));let c=n.perfect?t.id===E?20:12:3;return t.meter=Math.min(100,t.meter+(o?c:n.damage)),t.push=e.face*a.push*(o?e.id===C?13:6:9.6),t.id===x&&(t.push*=.66),o?t.lock=n.perfect?t.push=t.guardWindow=0:Math.floor(a.stun*.6):(R(t,`hit`,a.stun),t.lock=t.vx=0,!i&&(n.move===`uppercut`||j(n.move))?le(e,t,n.move):a.rank===4&&(t.vy=5)),n.move===`airjab`?4:o?3:[0,4,5,7,10][a.rank]}function de(e,t,n,r,i){return e<1?t+(n-t)*e:e<2?n+(r-n)*(e-1):r+(i-r)*(e-2)}function fe(e,t,n,r){if(n.juggle&&t>=2)return n.juggle>e.followAt?{}:n.jabs<e.followCount?{punch:!0}:Math.random()<.5?{kick:!0}:{heavy:!0};if(e.counter&&n.lock<=1){e.counter=!1,e.hold={},e.wait=12;let t=Math.abs(n.x-r.x);return t<1.72?{punch:!0}:t<2.2?{kick:!0}:{heavy:!0}}if(--e.wait>0)return e.hold;let i=Math.abs(r.x-n.x),a=r.x>n.x?{right:!0}:{left:!0},o=r.x>n.x?{left:!0}:{right:!0},s=de(t,34,19,12,8);e.wait=Math.round(s*(1+Math.random()*.5)),e.hold={};let c=t=>e.hold=t,l=I(r.id,r.state);if(l&&!r.connected&&i<l.reach+l.travel+.6&&Math.random()<de(t,.12,.34,.56,.79))return r.state===`laser`&&t>=2?c({down:!0}):c({block:!0,down:l.guard===`low`&&t>0});if(n.state===`hit`||n.lock)return{};if(n.landed&&t>=1&&Math.random()<t*.34){if(n.state===`punch`)return{kick:!0};if(n.state===`kick`)return t>=2&&Math.random()<.4?{down:!0,punch:!0}:{heavy:!0}}if(I(n.id,n.state)&&!n.landed||Math.random()<de(t,.32,.17,.09,.04))return{};if(n.meter>=100&&!n.airborne&&Math.random()<.7)return i>5||Math.random()<.32?{super:!0}:Math.random()<.5?{super:!0,down:!0}:{super:!0,...a};if(i>2.2)return i>4&&n.meter<100&&Math.random()<(n.id===y?.33:.14)?c({charge:!0}):i>3&&Math.random()<(n.id===b?.27:.09)?c({up:!0,...a}):t>0&&i>3.4&&Math.random()<(n.id===S?.48:.18)?{dash:!0,...a}:c(a);if(r.airborne&&t>=1)return{punch:!0,down:!0};if(r.state===`block`&&!r.low&&t>0)return{kick:!0,down:!0};if(t>=2&&i<1.72&&Math.random()<.16)return{punch:!0,down:!0};if(Math.random()<.36){if(n.id===T)return i>1.7?c(a):{punch:!0};if(n.id===w)return Math.random()<.6?{kick:!0}:{heavy:!0};if(n.id===E&&l)return c({block:!0,down:l.guard===`low`});if(n.id===b&&n.airborne)return{kick:!0};if([x,C,S].includes(n.id))return{heavy:!0}}return t>0&&Math.random()<.09?c(o):i<1.72&&Math.random()<.48?{punch:!0}:Math.random()<.49?{kick:!0,down:Math.random()<.23}:{heavy:!0}}function pe(e,t,n,r){if(n.side===1){if(r.juggle&&t>=2){n.move===`uppercut`&&(e.followCount=Math.floor(t-1+Math.random()*2)),e.followAt=r.juggle-Math.round(7-4*(t-2)),e.wait=0,e.hold={};return}Math.random()<de(t,.95,.58,.23,0)&&(e.wait=Math.round(de(t,76,52,35,0)),e.hold=r.face>0?{left:!0}:{right:!0})}else if(e.repeats=n.move===e.last?Math.min(3,e.repeats+1):0,e.last=n.move,n.type===`block`)e.counter=Math.random()<de(t,.1,.64,.85,1);else{e.counter=!1;let r=de(t,.06,.23,.45,.68)+e.repeats*de(t,.02,.22,.27,.32);Math.random()<r&&(e.hold={block:!0,down:n.move===`sweep`},e.wait=42)}}var me=class{constructor(e,t,n=1,r=void 0){this.fighters=[L(e,1),L(t,-1)],this.difficulty=M(r===void 0?n:r*3/11,0,3),this.brain={wait:0,hold:{}},this.winner=null,this.time=75,this.ticks=this.hitstop=0}step(e={},t={}){let[n,r]=this.fighters,i=[];if(this.winner!==null){for(let e of this.fighters)e.progress=Math.min(1,++e.frame/45),e.y=Math.max(0,e.y-.12),e.airborne=e.y>0;return i}if(z(n,e),t.cpuInput&&z(r,t.cpuInput),t.infinite&&(n.meter=100),t.dummy&&!t.cpuInput&&(r.buffer=null,this.brain.wait=0,this.brain.counter=!1),this.hitstop>0)return--this.hitstop,i;let a=t.cpuInput??(t.dummy?{}:fe(this.brain,this.difficulty,r,n));t.cpuInput||z(r,a),oe(n,r,0,e,i),oe(r,n,1,a,i),se(n,r);let o=[ce(n,r,0),ce(r,n,1)];for(let e of o){if(!e)continue;let n=e.side,r=this.fighters[n],a=ue(r,this.fighters[1-n],e,n===1&&t.god,o[1-n]);!t.dummy&&!t.cpuInput&&pe(this.brain,this.difficulty,e,r),this.hitstop=Math.max(this.hitstop,a),i.push(e)}for(let e of this.fighters)e.guardWindow&&--e.guardWindow,e.guardCooldown&&--e.guardCooldown;return t.infinite&&(n.meter=100),t.freezeTime||(this.time=Math.max(0,75-++this.ticks/60)),n.hp&&r.hp&&this.time||(this.winner=n.hp===r.hp?-1:n.hp>r.hp?0:1,this.hitstop=0,this.fighters.forEach((e,t)=>R(e,this.winner===t?`win`:`ko`)),i.push({type:!n.hp||!r.hp?`ko`:`time`,side:this.winner,move:``,x:0,y:0})),i}},he=[`Jax`,`Rift`,`Bastion`,`Viper`,`Crown`,`Mira`,`Knox`,`Sora`],ge=[`#45edff`,`#ff438b`,`#ff9529`,`#b3ff35`,`#d292ff`,`#ff394f`,`#4b92ff`,`#00ffce`],_e=[`Cyborg brawler`,`Arc kickboxer`,`Heavy boxer`,`Blade runner`,`Royal sentinel`,`Taekwondo`,`Pressure boxer`,`Counter kung fu`],V=[`Piston cross`,`Axe kick`,`Hammer fist`,`Blade slash`,`Repulsor palm`,`Wheel kick`,`Body hook`,`Twin palms`],ve=[`Thunder drive`,`Comet heel`,`Pile driver`,`Falling fang`,`Royal decree`,`Scissor drop`,`Haymaker`,`Diving palm`],ye=[`Charge faster. Close the gap with a piston cross and drive your rival straight down.`,`Jumping strikes hit harder. Cut through a low guard with an overhead axe kick.`,`Resist knockback and chip damage. Your hammer blow bounces rivals off the ground.`,`Dash farther. Chase a blade slash with a quick diving strike.`,`Push through a guard and send your opponent flying with a repulsor palm.`,`Keep rivals at the tip of your longer kicks. Sweep low or spin into an overhead heel.`,`Get close for heavy punches. Your air jabs also deal extra damage.`,`Time a perfect guard for extra energy. Counter with a double palm strike.`],be=[`Easy`,`Normal`,`Hard`,`Extreme`],H=[[`Last train`,`At midnight the lights go out. A train hangs over the river with forty passengers aboard. Jax has a battery in his courier bag and a delivery address on the other side. Mira plants a heel against the door. “That battery belongs to the train.”`,0,5,`subway`,`The train starts moving before Jax even opens the bag. Something inside it is drawing power from his eye.`],[`Stolen face`,`The station cameras show Jax stealing the battery six hours ago. He was asleep then. Rift, the city’s patrol android, follows the same footage to the roof. “Put your hands where I can see them.”`,0,1,`arena`,`Rift plays the recording backward. The thief casts no shadow. Someone is feeding the patrol a forgery.`],[`The bell`,`Mira takes the bag to her old boxing gym under the tracks. Knox has barricaded the platform. A voice on his radio has been promising to turn the lights back on if he brings in the courier.`,5,6,`subway`,`Knox hands over the radio. The voice is his own, down to the whistle through his chipped tooth.`],[`Gate nine`,`Rift traces the broadcast to a maintenance line below Gate Nine. Bastion has welded the gate shut. Jax can hear a familiar tapping on the far side. Three short knocks. His sister’s signal.`,0,2,`subway`,`Behind the gate sits an empty chair. A recorder plays those three knocks over and over.`],[`A borrowed voice`,`Knox tracks the recorder to Sora, the engineer who taught the city to speak. Sora backs toward the transmitter. “If you break this, the people trapped in the network go with it.” Knox raises his gloves.`,6,7,`arena`,`Sora drops the transmitter. Hundreds of voices spill out, each asking someone different for help.`],[`Cut the wire`,`A blade severs the transmitter cable. Viper catches the loose end and starts erasing names. Mira sees her brother’s name next in line. She has to force the blade away from the socket.`,5,3,`arena`,`The list survives. Jax’s sister Iona is awake inside the tower. She left a route to the top in the train schedule.`],[`No witnesses`,`Rift opens the sealed train for the team. Her patrol orders change mid-sentence. “No witnesses.” Her hands rise against her will. Sora steps between her and the passengers.`,7,1,`subway`,`Sora frees Rift by cutting her radio. Her first independent decision is to steal the train.`],[`The decoy`,`Crown’s crest lights up on the roof of the moving train. A white machine demands the bag. Jax recognizes the three knocks coming from its chest. He aims for the gold hinges.`,0,4,`arena`,`The shell splits open. Inside is a tiny speaker and a map of every apartment still connected to Crown.`],[`Holding the line`,`The train reaches the tower. A second gate unit drops onto the platform behind it. Knox stays with the passengers. “I can give you two rounds. Make them count.”`,6,2,`subway`,`The gates lock behind Knox. The tower starts counting down to a citywide memory wipe.`],[`The architect`,`At the reactor Sora reaches for the battery. He built Crown to preserve the voices of people the city lost. He will defend that archive even if it costs everyone outside their memories.`,0,7,`tower`,`Sora lets go. Iona speaks through the battery. “I was never trapped. I’ve been keeping the door open.”`],[`A clean cut`,`Viper unfolds from the reactor housing. One blade points at Iona’s cable, the other at the emergency switch. Rift knows the patrol’s orders by heart. This time she chooses her own target.`,1,3,`tower`,`Rift pins both blades. Iona opens a return channel through Jax’s eye. One last machine stands between the voices and home.`],[`Return address`,`Crown offers Jax a perfect copy of his sister if he leaves the battery in the throne. A voice in his ear laughs. “Ask him what I used to call you.” Crown answers with silence.`,0,4,`tower`,`Jax drives the battery into the return socket. Every speaker in the city draws a breath.`],[`Morning service`,`“Late again, little spark.” Iona steps off the first train at dawn, blinking in the daylight. Knox rings the station bell. Mira hands Jax a fresh delivery slip. This time the address is their apartment.`,0,0,`subway`,``]],xe=H.length-1,U=[0,0,4,6,12,0,3,5],W={left:[`KeyA`,`ArrowLeft`],right:[`KeyD`,`ArrowRight`],up:[`KeyW`,`ArrowUp`],down:[`KeyS`,`ArrowDown`],punch:[`KeyJ`],kick:[`KeyK`],heavy:[`KeyL`],block:[`Space`],charge:[`KeyU`],super:[`KeyI`],dash:[`ShiftLeft`,`ShiftRight`],ok:[`Enter`,`NumpadEnter`],back:[`Escape`,`Backspace`],pause:[`KeyP`],lab:[`Backquote`],demo:[`KeyT`],reset:[`KeyR`]},Se=[[`Move / jump / crouch`,`W A S D  /  Arrows`,`D-pad / Stick`,`D-pad / Stick`],[`Punch`,`J`,`X`,`□`],[`Kick`,`K`,`A`,`×`],[`Signature`,`L`,`Y`,`△`],[`Guard · hold`,`Space`,`B`,`○`],[`Dash`,`Shift`,`LB`,`L1`],[`Charge · hold`,`U`,`LT`,`L2`],[`Super`,`I`,`RT`,`R2`],[`Pause`,`Esc`,`Menu`,`Options`]],Ce={laser:`Optic laser`,rocket:`Rocket punch`,dropkick:`Meteor dropkick`},we=[{title:`Close the gap`,route:[`punch`],hint:`Walk right until you are close, then land a punch.`,distance:4.6},{title:`Guard`,route:[`block`],hint:`Hold guard to stop Rift’s kick. Guard low against sweeps.`,defend:!0},{title:`Ground chain`,route:[`punch`,`kick`,`heavy`],hint:`Press the next button as each strike lands. A missed hit breaks the chain.`,speed:.8},{title:`Launch & chase`,route:[`uppercut`,`airjab`],hint:`Hold down and punch. Release both, then tap punch again on impact to follow Rift up.`,speed:.65},{title:`Air rush`,route:[`uppercut`,`airjab`,`airjab`,`airjab`,`spike`],hint:`Launch, tap three separate punches, then use your signature to slam Rift down.`,speed:.8},{title:`Optic laser`,route:[`charge`,`laser`],hint:`Hold charge to 100%, release, then press Super without a direction.`,distance:4.6},{title:`Perfect guard`,route:[`perfect`],hint:`Wait for the kick. Start guarding just before it lands to take zero damage.`,defend:!0,speed:.6},{title:`Seven-hit trial`,route:[`punch`,`kick`,`uppercut`,`airjab`,`airjab`,`airjab`,`spike`],hint:`Full speed. Link punch and kick into the uppercut, then finish the air rush.`}],Te={uppercut:`punch`,airjab:`punch`,spike:`heavy`,laser:`super`,perfect:`block`},Ee=e=>Te[e]||e,et=class{constructor(e,t=!1){this.index=e,this.spec=we[e],this.demo=t,this.duel=new me(0,1,0),this.tick=0,this.progress=0,this.cue=``,this.outcome=``,this.wait=0,this.nextInput=t?26:0;let n=this.spec.distance||1.48;this.duel.fighters[0].x=-n/2,this.duel.fighters[1].x=n/2}get speed(){return this.outcome?1:this.index===6&&this.tick>=62&&this.tick<74?.23:this.demo?.56:this.spec.speed||1}get expected(){return this.spec.route[this.progress]}get hint(){return this.cue?this.cue:this.demo?`Watch the highlighted inputs. You will get the same setup next.`:this.spec.defend&&this.tick>=52&&this.tick<=68?this.expected===`perfect`?`Wait for the marker to reach gold…`:`Hold guard now.`:this.expected===`perfect`&&this.tick>=69?`Guard now!`:this.expected===`spike`?`Signature now! A kick also ends an air combo in a match.`:this.expected===`airjab`?`Tap punch again. Early taps after contact deal extra damage.`:this.expected===`uppercut`&&this.progress?`Press down and punch together to launch.`:this.expected===`laser`?`Meter full. Release charge and fire your super.`:this.spec.hint}demoInput(){return this.tick<this.nextInput?{}:this.index===0&&this.tick<68?{right:!0}:this.spec.defend?{block:this.tick>=(this.index===6?70:54)}:(this.nextInput=this.tick+50,this.expected===`charge`&&(this.nextInput=this.tick),{[Ee(this.expected)]:!0,down:this.expected===`uppercut`})}finish(e,t){this.outcome=e?`pass`:`retry`,this.cue=t,this.wait=e?62:69}step(e){if(this.outcome)return this.wait--,this.duel.step({},{cpuInput:{},freezeTime:!0}),[];this.tick++;let[t,n]=this.duel.fighters,r=this.spec.defend&&this.tick===65?{kick:!0}:{},i=this.duel.step(this.demo?this.demoInput():e,{cpuInput:r,freezeTime:!0});this.expected===`charge`&&t.meter===100&&(this.progress++,this.nextInput=this.tick+15);for(let e of i)[`hit`,`block`].includes(e.type)&&(this.spec.defend?e.side===1&&e.type===`block`?this.expected===`perfect`&&!e.perfect?this.finish(!1,`A little early. Release guard and wait for the kick.`):this.progress++:this.finish(!1,`Stay in place and guard just before the kick lands.`):e.side===0&&e.move===this.expected&&(this.index===5||e.combo===this.progress+1)?(this.progress++,this.nextInput=this.tick+5):this.finish(!1,`Follow the highlighted sequence. Try again.`));return this.expected||this.finish(!0,this.demo?`Your turn. Repeat the sequence.`:this.index===we.length-1?`Seven hits! Trial cleared.`:`Lesson complete.`),this.outcome||(this.spec.defend&&this.tick>94?this.finish(!1,`Stand your ground. Wait for the kick and guard.`):this.progress&&this.index!==5&&(!t.combo||[`airjab`,`spike`].includes(this.expected)&&!t.juggle&&t.landed)?this.finish(!1,`The link expired. Tap the next input as the hit connects.`):this.index!==0&&this.index!==5&&Math.abs(n.x-t.x)>2.5&&!t.combo?this.finish(!1,`Stay close for this exercise.`):this.index===0?this.cue=Math.abs(n.x-t.x)<1.6?`In range. Tap punch now.`:t.state===`punch`?`Move closer before you punch.`:``:this.index===5&&this.progress&&t.meter<100&&t.state!==`laser`?this.finish(!1,`Release all directions before pressing Super.`):this.duel.winner!==null&&this.finish(!1,`Resetting the drill.`)),i}},tt=Object.fromEntries(Object.entries(W).flatMap(([e,t])=>t.map(t=>[t,e]))),nt=e=>{let t=t=>!!e.buttons[t]?.pressed||e.buttons[t]?.value>.5,[n,r]=e.axes;return{left:t(14)||n<-.45,right:t(15)||n>.45,up:t(12)||r<-.5,down:t(13)||r>.55,punch:t(2),kick:t(0),heavy:t(3),block:t(1),dash:t(4),charge:t(6),super:t(7)||t(5),pause:t(9),demo:t(8),reset:t(10)}},G,rt,it,at,ot=0,st=0,ct,lt=!1;function ut(e,t,n,r,i=`sine`,a=rt,o=G.currentTime){let s=i===`noise`?G.createBufferSource():G.createOscillator();i===`noise`?s.buffer=it:(s.type=i,s.frequency.setValueAtTime(e,o),s.frequency.exponentialRampToValueAtTime(t,o+n));let c=G.createGain();c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(r,o+.007),c.gain.exponentialRampToValueAtTime(1e-4,o+n),s.connect(c).connect(a),s.start(o),s.stop(o+n+.01)}function dt(e,t){ct=e,lt=t,G&&(rt.gain.setTargetAtTime(e.mute?0:e.fx/100,G.currentTime,.02),at.gain.setTargetAtTime(e.mute?0:e.music/100,G.currentTime,.025))}function ft(){if(!G||ct.mute||!ct.music||document.hidden)return;let e=G.currentTime;for(ot<e&&(ot=e);ot<e+.09;){let e=st++%64,t=[55,43.65,65.41,49][e>>4],n=e%16;e%4==0&&ut(130,35,.28,.28,`sine`,at,ot),e%8==4&&ut(0,0,.16,.085,`noise`,at,ot),e%4==2&&ut(0,0,.065,.04,`noise`,at,ot),[0,3,6,8,11,14].includes(n)&&(ut(t,t,.32,.22,`triangle`,at,ot),ut(t*2,t*2,.17,.037,`sawtooth`,at,ot));let r=t*[4,6,8,12,6,9,8,6][(e>>1)%8];e%(lt?2:4)==0&&ut(r,r,.35,.063,`triangle`,at,ot),ot+=lt?.12:.15625}}function pt(e,t,n=!1,r=1){if(G&&!ct.mute&&ct.fx)switch(n&&ut(820,1560,.24,.105,`triangle`),e){case`pass`:for(let[e,t]of[440,660,880].entries())ut(t,t,.38,.16,`triangle`,rt,G.currentTime+e*.08);break;case`select`:ut(530,1060,.13,.15,`triangle`);break;case`tick`:ut(640,450,.06,.085);break;case`charge`:ut(78,600,1.7,.09,`sawtooth`);break;case`super`:ut(120,1230,.32,.23,`triangle`);break;case`swing`:t===`laser`?ut(1400,60,.52,.16,`sawtooth`):ut(0,0,.11,.074,`noise`);break;case`hit`:if(t===`airjab`){ut(240+r*42,63,.12,.4),ut(0,0,.073,.22,`noise`),ut(390+r*100,200,.105,.12,`triangle`);break}t===`uppercut`&&ut(170,956,.26,.18,`triangle`),t===`spike`&&(ut(170,25,.55,.58),ut(0,0,.29,.16,`noise`)),ut(195,29,.31,.55),ut(0,0,.17,.26,`noise`),ut(760,82,.18,.12,`square`);break;case`block`:ut(560,280,.25,.21,`triangle`),ut(0,0,.08,.13,`noise`);break;case`jump`:case`dash`:ut(100,290,.17,.08,`triangle`);break;case`ko`:case`time`:ut(280,30,1.1,.32,`sawtooth`);break;case`fight`:ut(440,880,.4,.17,`square`)}}var mt=1e3,ht=1001,gt=1002,_t=1003,vt=1004,yt=1005,bt=1006,xt=1007,St=1008,Ct=1009,wt=1010,Tt=1011,Et=1012,en=1013,tn=1014,nn=1015,rn=1016,an=1017,on=1018,sn=1020,cn=35902,ln=35899,un=1021,dn=1022,fn=1023,pn=1026,mn=1027,hn=1028,gn=1029,_n=1030,vn=1031,yn=1033,bn=33776,xn=33777,Sn=33778,Cn=33779,wn=35840,Tn=35841,En=35842,er=35843,tr=36196,nr=37492,rr=37496,ir=37488,ar=37489,or=37490,sr=37491,cr=37808,lr=37809,ur=37810,dr=37811,fr=37812,pr=37813,mr=37814,hr=37815,gr=37816,_r=37817,vr=37818,yr=37819,br=37820,xr=37821,Sr=36492,Cr=36494,wr=36495,Tr=36283,Er=36284,ei=36285,ti=36286,ni=2300,ri=2301,ii=2302,ai=2303,oi=2400,si=2401,ci=2402,li=3200,ui=`srgb`,di=`srgb-linear`,fi=`linear`,pi=`srgb`,mi=7680,hi=35044,gi=2e3;function _i(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function vi(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function yi(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function bi(){let e=yi(`canvas`);return e.style.display=`block`,e}var xi={};function Si(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ci(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function K(...e){e=Ci(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function q(...e){e=Ci(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function wi(...e){let t=e.join(` `);t in xi||(xi[t]=!0,K(...e))}function Ti(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Ei={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ea=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ta=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),na=1234567,ra=Math.PI/180,ia=180/Math.PI;function aa(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ta[e&255]+ta[e>>8&255]+ta[e>>16&255]+ta[e>>24&255]+`-`+ta[t&255]+ta[t>>8&255]+`-`+ta[t>>16&15|64]+ta[t>>24&255]+`-`+ta[n&63|128]+ta[n>>8&255]+`-`+ta[n>>16&255]+ta[n>>24&255]+ta[r&255]+ta[r>>8&255]+ta[r>>16&255]+ta[r>>24&255]).toLowerCase()}function J(e,t,n){return Math.max(t,Math.min(n,e))}function oa(e,t){return(e%t+t)%t}function sa(e,t,n){return(1-n)*e+n*t}function ca(e){return 2**Math.floor(Math.log2(e))}function la(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function ua(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=la(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function da(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=la(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var fa={DEG2RAD:ra,RAD2DEG:ia,generateUUID:aa,clamp:J,euclideanModulo:oa,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:sa,damp:function(e,t,n,r){return sa(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(oa(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(na=e);let t=na+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*ra},radToDeg:function(e){return e*ia},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:ca,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:K(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:da,denormalize:ua},pa=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=J(this.x,e.x,t.x),this.y=J(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=J(this.x,e,t),this.y=J(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(J(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(J(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ma=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:K(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(J(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Y=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ga.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ga.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=J(this.x,e.x,t.x),this.y=J(this.y,e.y,t.y),this.z=J(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=J(this.x,e,t),this.y=J(this.y,e,t),this.z=J(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(J(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ha.copy(this).projectOnVector(e),this.sub(ha)}reflect(e){return this.sub(ha.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(J(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ha=new Y,ga=new ma,X=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return wi(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(_a.makeScale(e,t)),this}rotate(e){return wi(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(_a.makeRotation(-e)),this}translate(e,t){return wi(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(_a.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_a=new X,va=new X().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ya=new X().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ba=function(){let e={enabled:!0,workingColorSpace:di,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=xa(e.r),e.g=xa(e.g),e.b=xa(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Sa(e.r),e.g=Sa(e.g),e.b=Sa(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?fi:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[di]:{primaries:t,whitePoint:r,transfer:fi,toXYZ:va,fromXYZ:ya,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ui},outputColorSpaceConfig:{drawingBufferColorSpace:ui}},[ui]:{primaries:t,whitePoint:r,transfer:pi,toXYZ:va,fromXYZ:ya,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ui}}}),e}();function xa(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Sa(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Ca,wa=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ca===void 0&&(Ca=yi(`canvas`)),Ca.width=e.width,Ca.height=e.height;let t=Ca.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Ca}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=yi(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=xa(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(xa(t[e]/255)*255):t[e]=xa(t[e]);return{data:t,width:e.width,height:e.height}}return K(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Ta=0,Ea=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ta++}),this.uuid=aa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(eo(r[t].image)):e.push(eo(r[t]))}else e=eo(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function eo(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?wa.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(K(`Texture: Unable to serialize Texture.`),{})}var to=0,no=new Y,ro=class e extends ea{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ht,i=ht,a=bt,o=St,s=fn,c=Ct,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:to++}),this.uuid=aa(),this.name=``,this.source=new Ea(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new pa(0,0),this.repeat=new pa(1,1),this.center=new pa(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new X,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(no).x}get height(){return this.source.getSize(no).y}get depth(){return this.source.getSize(no).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){K(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?K(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mt:e.x-=Math.floor(e.x);break;case ht:e.x=e.x<0?0:1;break;case gt:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case mt:e.y-=Math.floor(e.y);break;case ht:e.y=e.y<0?0:1;break;case gt:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ro.DEFAULT_IMAGE=null,ro.DEFAULT_MAPPING=300,ro.DEFAULT_ANISOTROPY=1;var io=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=J(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=J(this.x,e.x,t.x),this.y=J(this.y,e.y,t.y),this.z=J(this.z,e.z,t.z),this.w=J(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=J(this.x,e,t),this.y=J(this.y,e,t),this.z=J(this.z,e,t),this.w=J(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(J(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ao=class extends ea{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new io(0,0,e,t),this.scissorTest=!1,this.viewport=new io(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ro({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Ea(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},oo=class extends ao{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},so=class extends ro{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=_t,this.minFilter=_t,this.wrapR=ht,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},co=class extends ro{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=_t,this.minFilter=_t,this.wrapR=ht,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},lo=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/uo.setFromMatrixColumn(e,0).length(),i=1/uo.setFromMatrixColumn(e,1).length(),a=1/uo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(po,e,mo)}lookAt(e,t,n){let r=this.elements;return _o.subVectors(e,t),_o.lengthSq()===0&&(_o.z=1),_o.normalize(),ho.crossVectors(n,_o),ho.lengthSq()===0&&(Math.abs(n.z)===1?_o.x+=1e-4:_o.z+=1e-4,_o.normalize(),ho.crossVectors(n,_o)),ho.normalize(),go.crossVectors(_o,ho),r[0]=ho.x,r[4]=go.x,r[8]=_o.x,r[1]=ho.y,r[5]=go.y,r[9]=_o.y,r[2]=ho.z,r[6]=go.z,r[10]=_o.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],N=r[7],P=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*ee+c*te,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*ee+f*te,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*ee+g*te,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*ee+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=uo.set(r[0],r[1],r[2]).length(),o=uo.set(r[4],r[5],r[6]).length(),s=uo.set(r[8],r[9],r[10]).length();i<0&&(a=-a),fo.copy(this);let c=1/a,l=1/o,u=1/s;return fo.elements[0]*=c,fo.elements[1]*=c,fo.elements[2]*=c,fo.elements[4]*=l,fo.elements[5]*=l,fo.elements[6]*=l,fo.elements[8]*=u,fo.elements[9]*=u,fo.elements[10]*=u,t.setFromRotationMatrix(fo),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=gi,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=gi,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},uo=new Y,fo=new lo,po=new Y(0,0,0),mo=new Y(1,1,1),ho=new Y,go=new Y,_o=new Y,vo=new lo,yo=new ma,bo=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(J(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-J(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(J(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-J(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(J(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-J(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:K(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vo,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yo.setFromEuler(this),this.setFromQuaternion(yo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bo.DEFAULT_ORDER=`XYZ`;var xo=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},So=0,Co=new Y,wo=new ma,To=new lo,Eo=new Y,es=new Y,ts=new Y,ns=new ma,rs=new Y(1,0,0),is=new Y(0,1,0),as=new Y(0,0,1),os={type:`added`},ss={type:`removed`},cs={type:`childadded`,child:null},ls={type:`childremoved`,child:null},us=!0,ds=!0,fs=class e extends ea{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:So++}),this.uuid=aa(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new Y,n=new bo,r=new ma,i=new Y(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new lo},normalMatrix:{value:new X}}),this.matrix=new lo,this.matrixWorld=new lo,this.matrixAutoUpdate=us,this.matrixWorldAutoUpdate=ds,this.matrixWorldNeedsUpdate=!1,this.layers=new xo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wo.setFromAxisAngle(e,t),this.quaternion.multiply(wo),this}rotateOnWorldAxis(e,t){return wo.setFromAxisAngle(e,t),this.quaternion.premultiply(wo),this}rotateX(e){return this.rotateOnAxis(rs,e)}rotateY(e){return this.rotateOnAxis(is,e)}rotateZ(e){return this.rotateOnAxis(as,e)}translateOnAxis(e,t){return Co.copy(e).applyQuaternion(this.quaternion),this.position.add(Co.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rs,e)}translateY(e){return this.translateOnAxis(is,e)}translateZ(e){return this.translateOnAxis(as,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(To.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Eo.copy(e):Eo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?To.lookAt(es,Eo,this.up):To.lookAt(Eo,es,this.up),this.quaternion.setFromRotationMatrix(To),r&&(To.extractRotation(r.matrixWorld),wo.setFromRotationMatrix(To),this.quaternion.premultiply(wo.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(q(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(os),cs.child=e,this.dispatchEvent(cs),cs.child=null):q(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ss),ls.child=e,this.dispatchEvent(ls),ls.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),To.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),To.multiply(e.parent.matrixWorld)),e.applyMatrix4(To),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(os),cs.child=e,this.dispatchEvent(cs),cs.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,e,ts),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,ns,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wi(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),us}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wi(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),us=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wi(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ds}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wi(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ds=e}};fs.DEFAULT_UP=new Y(0,1,0);var ps=class extends fs{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ms={type:`move`},hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ps,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ps,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ps,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ms)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ps;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gs={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},_s={h:0,s:0,l:0},vs={h:0,s:0,l:0};function ys(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var bs=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ui){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ba.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ba.workingColorSpace){return this.r=e,this.g=t,this.b=n,ba.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ba.workingColorSpace){if(e=oa(e,1),t=J(t,0,1),n=J(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ys(i,r,e+1/3),this.g=ys(i,r,e),this.b=ys(i,r,e-1/3)}return ba.colorSpaceToWorking(this,r),this}setStyle(e,t=ui){function n(t){t!==void 0&&parseFloat(t)<1&&K(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:K(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);K(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ui){let n=gs[e.toLowerCase()];return n===void 0?K(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xa(e.r),this.g=xa(e.g),this.b=xa(e.b),this}copyLinearToSRGB(e){return this.r=Sa(e.r),this.g=Sa(e.g),this.b=Sa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ui){return ba.workingToColorSpace(xs.copy(this),e),Math.round(J(xs.r*255,0,255))*65536+Math.round(J(xs.g*255,0,255))*256+Math.round(J(xs.b*255,0,255))}getHexString(e=ui){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ba.workingColorSpace){ba.workingToColorSpace(xs.copy(this),t);let n=xs.r,r=xs.g,i=xs.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ba.workingColorSpace){return ba.workingToColorSpace(xs.copy(this),t),e.r=xs.r,e.g=xs.g,e.b=xs.b,e}getStyle(e=ui){ba.workingToColorSpace(xs.copy(this),e);let t=xs.r,n=xs.g,r=xs.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(_s),this.setHSL(_s.h+e,_s.s+t,_s.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_s),e.getHSL(vs),_s.s===0&&(_s.h=vs.h),vs.s===0&&(vs.h=_s.h);let n=sa(_s.h,vs.h,t),r=sa(_s.s,vs.s,t),i=sa(_s.l,vs.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xs=new bs;bs.NAMES=gs;var Ss=class extends fs{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bo,this.environmentIntensity=1,this.environmentRotation=new bo,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Cs=new Y,ws=new Y,Ts=new Y,Es=new Y,ec=new Y,tc=new Y,nc=new Y,rc=new Y,ic=new Y,ac=new Y,oc=new io,sc=new io,cc=new io,lc=class e{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Cs.subVectors(e,t),r.cross(Cs);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Cs.subVectors(r,t),ws.subVectors(n,t),Ts.subVectors(e,t);let a=Cs.dot(Cs),o=Cs.dot(ws),s=Cs.dot(Ts),c=ws.dot(ws),l=ws.dot(Ts),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Es)!==null&&Es.x>=0&&Es.y>=0&&Es.x+Es.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Es)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Es.x),s.addScaledVector(a,Es.y),s.addScaledVector(o,Es.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return oc.setScalar(0),sc.setScalar(0),cc.setScalar(0),oc.fromBufferAttribute(e,t),sc.fromBufferAttribute(e,n),cc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(oc,i.x),a.addScaledVector(sc,i.y),a.addScaledVector(cc,i.z),a}static isFrontFacing(e,t,n,r){return Cs.subVectors(n,t),ws.subVectors(e,t),Cs.cross(ws).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cs.subVectors(this.c,this.b),ws.subVectors(this.a,this.b),Cs.cross(ws).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ec.subVectors(r,n),tc.subVectors(i,n),rc.subVectors(e,n);let s=ec.dot(rc),c=tc.dot(rc);if(s<=0&&c<=0)return t.copy(n);ic.subVectors(e,r);let l=ec.dot(ic),u=tc.dot(ic);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ec,a);ac.subVectors(e,i);let f=ec.dot(ac),p=tc.dot(ac);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(tc,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return nc.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(nc,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ec,a).addScaledVector(tc,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},uc=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fc.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fc.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fc.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,fc):fc.fromBufferAttribute(r,t),fc.applyMatrix4(e.matrixWorld),this.expandByPoint(fc);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),pc.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),pc.copy(e.boundingBox)),pc.applyMatrix4(e.matrixWorld),this.union(pc)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,fc),fc.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(bc),xc.subVectors(this.max,bc),mc.subVectors(e.a,bc),hc.subVectors(e.b,bc),gc.subVectors(e.c,bc),!Tc(wc,mc,hc,gc,xc)))return!1;_c.subVectors(hc,mc),vc.subVectors(gc,hc),yc.subVectors(mc,gc);let t=[0,-_c.z,_c.y,0,-vc.z,vc.y,0,-yc.z,yc.y,_c.z,0,-_c.x,vc.z,0,-vc.x,yc.z,0,-yc.x,-_c.y,_c.x,0,-vc.y,vc.x,0,-yc.y,yc.x,0];return Tc(t,mc,hc,gc,xc)?(Sc.crossVectors(_c,vc),t=[Sc.x,Sc.y,Sc.z],Tc(t,mc,hc,gc,xc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fc).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fc).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(dc[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),dc[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),dc[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),dc[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),dc[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),dc[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),dc[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),dc[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(dc)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},dc=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],fc=new Y,pc=new uc,mc=new Y,hc=new Y,gc=new Y,_c=new Y,vc=new Y,yc=new Y,bc=new Y,xc=new Y,Sc=new Y,Cc=new Y,wc=[1,0,0,0,1,0,0,0,1];function Tc(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Cc.fromArray(e,a);let o=i.x*Math.abs(Cc.x)+i.y*Math.abs(Cc.y)+i.z*Math.abs(Cc.z),s=t.dot(Cc),c=n.dot(Cc),l=r.dot(Cc);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ec=new Y,el=new pa,tl=0,nl=class extends ea{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tl++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=hi,this.updateRanges=[],this.gpuType=nn,this.version=0,this._normalizationScale=e===void 0?void 0:la(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)el.fromBufferAttribute(this,t),el.applyMatrix3(e),this.setXY(t,el.x,el.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ec.fromBufferAttribute(this,t),Ec.applyMatrix3(e),this.setXYZ(t,Ec.x,Ec.y,Ec.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ec.fromBufferAttribute(this,t),Ec.applyMatrix4(e),this.setXYZ(t,Ec.x,Ec.y,Ec.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ec.fromBufferAttribute(this,t),Ec.applyNormalMatrix(e),this.setXYZ(t,Ec.x,Ec.y,Ec.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ec.fromBufferAttribute(this,t),Ec.transformDirection(e),this.setXYZ(t,Ec.x,Ec.y,Ec.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?ua(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?da(e,this.array):Math.round(e*t)}},rl=class extends nl{constructor(e,t,n){super(new Uint16Array(e),t,n)}},il=class extends nl{constructor(e,t,n){super(new Uint32Array(e),t,n)}},al=class extends nl{constructor(e,t,n){super(new Float32Array(e),t,n)}},ol=new uc,sl=new Y,cl=new Y,ll=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ol.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;sl.subVectors(e,this.center);let t=sl.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(sl,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(sl.copy(e.center).add(cl)),this.expandByPoint(sl.copy(e.center).sub(cl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ul=0,dl=new lo,fl=new fs,pl=new Y,ml=new uc,hl=new uc,gl=new Y,_l=new Y,vl=new Y,yl=class e extends ea{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ul++}),this.uuid=aa(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(_i(e)?il:rl)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new X().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return dl.makeRotationFromQuaternion(e),this.applyMatrix4(dl),this}rotateX(e){return dl.makeRotationX(e),this.applyMatrix4(dl),this}rotateY(e){return dl.makeRotationY(e),this.applyMatrix4(dl),this}rotateZ(e){return dl.makeRotationZ(e),this.applyMatrix4(dl),this}translate(e,t,n){return dl.makeTranslation(e,t,n),this.applyMatrix4(dl),this}scale(e,t,n){return dl.makeScale(e,t,n),this.applyMatrix4(dl),this}lookAt(e){return fl.lookAt(e),fl.updateMatrix(),this.applyMatrix4(fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(pl).negate(),this.translate(pl.x,pl.y,pl.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new al(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&K(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new uc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)q(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ml.setFromBufferAttribute(n),this.morphTargetsRelative?(_l.addVectors(this.boundingBox.min,ml.min),vl.addVectors(this.boundingBox.max,ml.max),this.boundingBox.expandByPoint(_l),this.boundingBox.expandByPoint(vl)):(this.boundingBox.expandByPoint(ml.min),this.boundingBox.expandByPoint(ml.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&q(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ll);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)q(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new Y,1/0);else if(e){let n=this.boundingSphere.center;if(ml.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];hl.setFromBufferAttribute(n),this.morphTargetsRelative?(_l.addVectors(ml.min,hl.min),vl.addVectors(ml.max,hl.max),ml.expandByPoint(_l),ml.expandByPoint(vl)):(ml.expandByPoint(hl.min),ml.expandByPoint(hl.max))}ml.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)gl.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(gl));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)gl.fromBufferAttribute(a,t),o&&(pl.fromBufferAttribute(e,t),gl.add(pl)),r=Math.max(r,n.distanceToSquared(gl))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&q(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){q(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new nl(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new Y,s[e]=new Y;let l=new Y,u=new Y,d=new Y,f=new pa,p=new pa,m=new pa,h=new Y,g=new Y;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new Y,b=new Y,x=new Y,S=new Y;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new nl(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new Y,i=new Y,a=new Y,o=new Y,s=new Y,c=new Y,l=new Y,u=new Y;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gl.fromBufferAttribute(e,t),gl.normalize(),e.setXYZ(t,gl.x,gl.y,gl.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new nl(a,r,i)}if(this.index===null)return K(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},bl=new Y,xl=new Y,Sl=new X,Cl=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=bl.subVectors(n,t).cross(xl.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(bl),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Sl.getNormalMatrix(e),r=this.coplanarPoint(bl).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},wl=0,Tl=class extends ea{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wl++}),this.uuid=aa(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bs(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mi,this.stencilZFail=mi,this.stencilZPass=mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){K(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?K(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new bs().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Cl().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new pa().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new pa().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},El=new Y,eu=new Y,tu=new Y,nu=new Y,ru=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,El)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=El.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(El.copy(this.origin).addScaledVector(this.direction,t),El.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){eu.copy(e).add(t).multiplyScalar(.5),tu.copy(t).sub(e).normalize(),nu.copy(this.origin).sub(eu);let i=e.distanceTo(t)*.5,a=-this.direction.dot(tu),o=nu.dot(this.direction),s=-nu.dot(tu),c=nu.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(eu).addScaledVector(tu,d),f}intersectSphere(e,t){if(e.radius<0)return null;El.subVectors(e.center,this.origin);let n=El.dot(this.direction),r=El.dot(El)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,El)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let N=S/w,P=C/w,te=1/w,F=T-N*D,ne=E-P*D,re=O-N*A,I=k-P*A,L=j-N*M,R=ee-P*M,z=L*I-R*re,B=F*R-ne*L,ie=re*ne-I*F;if(r){if(z<0||B<0||ie<0)return null}else if((z<0||B<0||ie<0)&&(z>0||B>0||ie>0))return null;let ae=z+B+ie;if(ae===0)return null;let oe=te*(z*D+B*A+ie*M);return(ae>0?oe<0:oe>0)?null:this.at(oe/ae,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},iu=class extends Tl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new bs(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bo,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},au=new lo,ou=new ru,su=new ll,cu=new Y,lu=new Y,uu=new Y,du=new Y,fu=new Y,pu=new Y,mu=new Y,hu=new pa,gu=new pa,_u=new pa,vu=new io,yu=new io,bu=new Y,xu=new Y,Su=class extends fs{constructor(e=new yl,t=new iu){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){yu.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(vu.fromBufferAttribute(a[e],t),o?yu.addScaledVector(vu,r):yu.addScaledVector(vu.sub(n),r))}n.add(yu)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),su.copy(n.boundingSphere),su.applyMatrix4(i),ou.copy(e.ray).recast(e.near),su.containsPoint(ou.origin)===!1&&(ou.intersectSphere(su,cu)===null||ou.origin.distanceToSquared(cu)>(e.far-e.near)**2)||(au.copy(i).invert(),ou.copy(e.ray).applyMatrix4(au),(n.boundingBox===null||ou.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ou)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=wu(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=wu(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=wu(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=wu(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Cu(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;xu.copy(s),xu.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(xu);return c<n.near||c>n.far?null:{distance:c,point:xu.clone(),object:e}}function wu(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,lu),e.getVertexAttribute(`position`,c,uu),e.getVertexAttribute(`position`,l,du);let u=Cu(e,t,n,r,lu,uu,du,bu);if(u){let t=new Y;lc.getBarycoord(bu,lu,uu,du,t),i&&(e.getVertexAttribute(`uv`,s,hu),e.getVertexAttribute(`uv`,c,gu),e.getVertexAttribute(`uv`,l,_u),u.uv=new pa().addScaledVector(hu,t.x).addScaledVector(gu,t.y).addScaledVector(_u,t.z)),a&&(e.getVertexAttribute(`uv1`,s,hu),e.getVertexAttribute(`uv1`,c,gu),e.getVertexAttribute(`uv1`,l,_u),u.uv1=new pa().addScaledVector(hu,t.x).addScaledVector(gu,t.y).addScaledVector(_u,t.z)),o&&(e.getVertexAttribute(`normal`,s,fu),e.getVertexAttribute(`normal`,c,pu),e.getVertexAttribute(`normal`,l,mu),u.normal=new Y().addScaledVector(fu,t.x).addScaledVector(pu,t.y).addScaledVector(mu,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new Y,materialIndex:0};lc.getNormal(lu,uu,du,n.normal),u.face=n,u.barycoord=t}return u}var Tu=class extends ro{constructor(e=null,t=1,n=1,r,i,a,o,s,c=_t,l=_t,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Eu=new ll,ed=new pa(.5,.5),td=new Y,nd=class{constructor(e=new Cl,t=new Cl,n=new Cl,r=new Cl,i=new Cl,a=new Cl){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gi,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Eu.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Eu.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Eu)}intersectsSprite(e){return Eu.center.set(0,0,0),Eu.radius=.7071067811865476+ed.distanceTo(e.center),Eu.applyMatrix4(e.matrixWorld),this.intersectsSphere(Eu)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(td.x=r.normal.x>0?e.max.x:e.min.x,td.y=r.normal.y>0?e.max.y:e.min.y,td.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(td)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rd=new lo,id=class e{constructor(){this.coordinateSystem=gi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];rd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new nd),n[e].setFromProjectionMatrix(rd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new nd),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ad=class extends ro{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},od=class extends ro{constructor(e,t,n=tn,r,i,a,o=_t,s=_t,c,l=pn,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ea(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},sd=class extends od{constructor(e,t=tn,n=301,r,i,a=_t,o=_t,s,c=pn){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},cd=class extends ro{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ld=class e extends yl{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new al(c,3)),this.setAttribute(`normal`,new al(l,3)),this.setAttribute(`uv`,new al(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new Y;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ud=class e extends yl{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new al(p,3)),this.setAttribute(`normal`,new al(m,3)),this.setAttribute(`uv`,new al(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function dd(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(pd(i))i.isRenderTargetTexture?(K(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(pd(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function fd(e){let t={};for(let n=0;n<e.length;n++){let r=dd(e[n]);for(let e in r)t[e]=r[e]}return t}function pd(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function md(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function hd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ba.workingColorSpace}var gd={clone:dd,merge:fd},_d=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yd=class extends Tl{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_d,this.fragmentShader=vd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=dd(e.uniforms),this.uniformsGroups=md(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new bs().setHex(r.value);break;case`v2`:this.uniforms[n].value=new pa().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new Y().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new io().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new X().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new lo().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},bd=class extends yd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},xd=class extends Tl{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new bs(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bs(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new pa(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bo,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Sd=class extends Tl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=li,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Cd=class extends Tl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wd(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Td(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Ed=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ef=class extends Ed{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oi,endingEnd:oi}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case si:i=e,o=2*t-n;break;case ci:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case si:a=e,s=2*n-t;break;case ci:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},tf=class extends Ed{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},nf=class extends Ed{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},rf=class extends Ed{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=sf(n,t,g,y,r);i[p]=af(x,o,_,b,m)}return i}};function af(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function of(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function sf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=af(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=of(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var cf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=wd(t,this.TimeBufferType),this.values=wd(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wd(e.times,Array),values:wd(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Td(e.settings)&&(n.settings={inTangents:wd(e.settings.inTangents,Array),outTangents:wd(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new nf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new tf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ef(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new rf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ni:t=this.InterpolantFactoryMethodDiscrete;break;case ri:t=this.InterpolantFactoryMethodLinear;break;case ii:t=this.InterpolantFactoryMethodSmooth;break;case ai:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return K(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ni;case this.InterpolantFactoryMethodLinear:return ri;case this.InterpolantFactoryMethodSmooth:return ii;case this.InterpolantFactoryMethodBezier:return ai}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Td(this.settings)&&(lf(this.settings.inTangents,e),lf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Td(this.settings)&&(uf(this.settings.inTangents,e),uf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(q(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(q(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){q(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){q(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&vi(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){q(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ii,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Td(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function lf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function uf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}cf.prototype.ValueTypeName=``,cf.prototype.TimeBufferType=Float32Array,cf.prototype.ValueBufferType=Float32Array,cf.prototype.DefaultInterpolation=ri;var df=class extends cf{constructor(e,t,n){super(e,t,n)}};df.prototype.ValueTypeName=`bool`,df.prototype.ValueBufferType=Array,df.prototype.DefaultInterpolation=ni,df.prototype.InterpolantFactoryMethodLinear=void 0,df.prototype.InterpolantFactoryMethodSmooth=void 0;var ff=class extends cf{constructor(e,t,n,r){super(e,t,n,r)}};ff.prototype.ValueTypeName=`color`;var pf=class extends cf{constructor(e,t,n,r){super(e,t,n,r)}};pf.prototype.ValueTypeName=`number`;var mf=class extends Ed{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ma.slerpFlat(i,0,a,c-o,a,c,s);return i}},hf=class extends cf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new mf(this.times,this.values,this.getValueSize(),e)}};hf.prototype.ValueTypeName=`quaternion`,hf.prototype.InterpolantFactoryMethodSmooth=void 0;var gf=class extends cf{constructor(e,t,n){super(e,t,n)}};gf.prototype.ValueTypeName=`string`,gf.prototype.ValueBufferType=Array,gf.prototype.DefaultInterpolation=ni,gf.prototype.InterpolantFactoryMethodLinear=void 0,gf.prototype.InterpolantFactoryMethodSmooth=void 0;var _f=class extends cf{constructor(e,t,n,r){super(e,t,n,r)}};_f.prototype.ValueTypeName=`vector`;var vf={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(yf(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!yf(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function yf(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var bf=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},xf=class{constructor(e){this.manager=e===void 0?bf:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};xf.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Sf=new WeakMap,Cf=class extends xf{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=vf.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Sf.get(a);e===void 0&&(e=[],Sf.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=yi(`img`);function s(){l(),t&&t(this);let n=Sf.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Sf.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),vf.remove(`image:${e}`);let n=Sf.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Sf.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),vf.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},wf=class extends xf{constructor(e){super(e)}load(e,t,n,r){let i=new ro,a=new Cf(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Tf=class extends fs{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new bs(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ef=class extends Tf{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(fs.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bs(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ep=new lo,tp=new Y,np=new Y,rp=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pa(512,512),this.mapType=Ct,this.map=null,this.mapPass=null,this.matrix=new lo,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nd,this._frameExtents=new pa(1,1),this._viewportCount=1,this._viewports=[new io(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;tp.setFromMatrixPosition(e.matrixWorld),t.position.copy(tp),np.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(np),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ep.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ep,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ep)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ip=new Y,ap=new ma,op=new Y,sp=class extends fs{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new lo,this.projectionMatrix=new lo,this.projectionMatrixInverse=new lo,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ip,ap,op),op.x===1&&op.y===1&&op.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ip,ap,op.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ip,ap,op),op.x===1&&op.y===1&&op.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ip,ap,op.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},cp=new Y,lp=new pa,up=new pa,dp=class extends sp{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ia*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ra*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ia*2*Math.atan(Math.tan(ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){cp.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(cp.x,cp.y).multiplyScalar(-e/cp.z),cp.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cp.x,cp.y).multiplyScalar(-e/cp.z)}getViewSize(e,t){return this.getViewBounds(e,lp,up),t.subVectors(up,lp)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ra*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},fp=class extends sp{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},pp=class extends rp{constructor(){super(new fp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mp=class extends Tf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(fs.DEFAULT_UP),this.updateMatrix(),this.target=new fs,this.shadow=new pp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},hp=-90,gp=1,_p=class extends fs{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new dp(hp,gp,e,t);r.layers=this.layers,this.add(r);let i=new dp(hp,gp,e,t);i.layers=this.layers,this.add(i);let a=new dp(hp,gp,e,t);a.layers=this.layers,this.add(a);let o=new dp(hp,gp,e,t);o.layers=this.layers,this.add(o);let s=new dp(hp,gp,e,t);s.layers=this.layers,this.add(s);let c=new dp(hp,gp,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},vp=class extends dp{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},yp=RegExp(`[\\[\\]\\.:\\/]`,`g`),bp=`[^\\[\\]\\.:\\/]`,xp=`((?:WC+[\\/:])*)`.replace(`WC`,bp),Sp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,bp),Cp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,bp),wp=RegExp(`^`+xp+`([^\\[\\]:\\/]+)?`+Sp+Cp+`$`),Tp=[`material`,`materials`,`bones`,`map`],Ep=[`__proto__`,`constructor`,`prototype`],em=class{constructor(e,t,n){let r=n||tm.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},tm=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(yp,``)}static parseTrackName(e){let t=wp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Tp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){K(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(Ep.includes(r)||Ep.includes(n.objectIndex)||Ep.includes(i)||Ep.includes(a)){q(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){q(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){q(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){q(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){q(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){q(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){q(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){q(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){q(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){q(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){q(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){q(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tm.Composite=em,tm.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},tm.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},tm.prototype.GetterByBindingType=[tm.prototype._getValue_direct,tm.prototype._getValue_array,tm.prototype._getValue_arrayElement,tm.prototype._getValue_toArray],tm.prototype.SetterByBindingTypeAndVersioning=[[tm.prototype._setValue_direct,tm.prototype._setValue_direct_setNeedsUpdate,tm.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tm.prototype._setValue_array,tm.prototype._setValue_array_setNeedsUpdate,tm.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tm.prototype._setValue_arrayElement,tm.prototype._setValue_arrayElement_setNeedsUpdate,tm.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tm.prototype._setValue_fromArray,tm.prototype._setValue_fromArray_setNeedsUpdate,tm.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function nm(e,t,n,r){let i=rm(r);switch(n){case un:return e*t;case hn:case gn:return e*t/i.components*i.byteLength;case _n:case vn:return e*t*2/i.components*i.byteLength;case dn:return e*t*3/i.components*i.byteLength;case fn:case yn:return e*t*4/i.components*i.byteLength;case bn:case xn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Sn:case Cn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Tn:case er:return Math.max(e,16)*Math.max(t,8)/4;case wn:case En:return Math.max(e,8)*Math.max(t,8)/2;case tr:case nr:case ir:case ar:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case rr:case or:case sr:case cr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case lr:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ur:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case dr:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case fr:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case pr:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case mr:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case hr:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case gr:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case _r:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case vr:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case yr:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case br:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case xr:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Sr:case Cr:case wr:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Tr:case Er:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ei:case ti:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function rm(e){switch(e){case Ct:case wt:return{byteLength:1,components:1};case Et:case Tt:case rn:return{byteLength:2,components:1};case an:case on:return{byteLength:2,components:4};case tn:case en:case nn:return{byteLength:4,components:1};case cn:case ln:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?K(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function im(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function am(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var Z={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},om=class extends oo{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ad(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ld(5,5,5),i=new yd({name:`CubemapFromEquirect`,uniforms:dd(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Su(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=bt),new _p(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},sm=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new _p(1,10,null),this._boxMesh=new Su(new ld(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=dm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=um(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=um(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function cm(e,t,n){return new om(e,{minFilter:St,generateMipmaps:t,type:rn,colorSpace:di,depthBuffer:n})}function lm(e,t,n){return new yd({name:e,uniforms:t,vertexShader:Z.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function um(e){return lm(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function dm(e){return lm(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var fm=256,pm=256,mm=512,hm=class{constructor(e){this._cubeMapGenerator=new sm(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(ca(6/i),16),fm),o=Math.min(2*a,pm),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=cm(a,!1,!1),n.texture.minFilter=bt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=gm());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(ca(n),pm),mm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=cm(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function gm(){return lm(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Q={common:{diffuse:{value:new bs(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new X},alphaMap:{value:null},alphaMapTransform:{value:new X},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new X}},envmap:{envMap:{value:null},envMapRotation:{value:new X},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new X}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new X}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new X},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new X},normalScale:{value:new pa(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new X},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new X}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new X}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new X}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bs(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new bs(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new X},alphaTest:{value:0},uvTransform:{value:new X}},sprite:{diffuse:{value:new bs(0xffffff)},opacity:{value:1},center:{value:new pa(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new X},alphaMap:{value:null},alphaMapTransform:{value:new X},alphaTest:{value:0}}},_m={basic:{uniforms:fd([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:Z.meshbasic_vert,fragmentShader:Z.meshbasic_frag},lambert:{uniforms:fd([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new bs(0)},envMapIntensity:{value:1}}]),vertexShader:Z.meshlambert_vert,fragmentShader:Z.meshlambert_frag},phong:{uniforms:fd([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new bs(0)},specular:{value:new bs(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Z.meshphong_vert,fragmentShader:Z.meshphong_frag},standard:{uniforms:fd([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new bs(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag},toon:{uniforms:fd([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new bs(0)}}]),vertexShader:Z.meshtoon_vert,fragmentShader:Z.meshtoon_frag},matcap:{uniforms:fd([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:Z.meshmatcap_vert,fragmentShader:Z.meshmatcap_frag},points:{uniforms:fd([Q.points,Q.fog]),vertexShader:Z.points_vert,fragmentShader:Z.points_frag},dashed:{uniforms:fd([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Z.linedashed_vert,fragmentShader:Z.linedashed_frag},depth:{uniforms:fd([Q.common,Q.displacementmap]),vertexShader:Z.depth_vert,fragmentShader:Z.depth_frag},normal:{uniforms:fd([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:Z.meshnormal_vert,fragmentShader:Z.meshnormal_frag},sprite:{uniforms:fd([Q.sprite,Q.fog]),vertexShader:Z.sprite_vert,fragmentShader:Z.sprite_frag},background:{uniforms:{uvTransform:{value:new X},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Z.background_vert,fragmentShader:Z.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new X}},vertexShader:Z.backgroundCube_vert,fragmentShader:Z.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Z.cube_vert,fragmentShader:Z.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Z.equirect_vert,fragmentShader:Z.equirect_frag},distance:{uniforms:fd([Q.common,Q.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Z.distance_vert,fragmentShader:Z.distance_frag},shadow:{uniforms:fd([Q.lights,Q.fog,{color:{value:new bs(0)},opacity:{value:1}}]),vertexShader:Z.shadow_vert,fragmentShader:Z.shadow_frag}};_m.physical={uniforms:fd([_m.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new X},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new X},clearcoatNormalScale:{value:new pa(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new X},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new X},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new X},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new X},sheen:{value:0},sheenColor:{value:new bs(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new X},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new X},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new X},transmissionSamplerSize:{value:new pa},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new X},attenuationDistance:{value:0},attenuationColor:{value:new bs(0)},specularColor:{value:new bs(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new X},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new X},anisotropyVector:{value:new pa},anisotropyMap:{value:null},anisotropyMapTransform:{value:new X}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag};var vm={r:0,b:0,g:0},ym=new lo,bm=new X;bm.set(-1,0,0,0,1,0,0,0,1);function xm(e,t,n,r,i,a){let o=new bs(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new hm(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(vm,hd(e)),n.buffers.color.setClear(vm.r,vm.g,vm.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Su(new ld(1,1,1),new yd({name:`BackgroundCubeMaterial`,uniforms:dd(_m.backgroundCube.uniforms),vertexShader:_m.backgroundCube.vertexShader,fragmentShader:_m.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ym.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(bm),l.material.toneMapped=ba.getTransfer(i.colorSpace)!==pi,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Su(new ud(2,2),new yd({name:`BackgroundMaterial`,uniforms:dd(_m.background.uniforms),vertexShader:_m.background.vertexShader,fragmentShader:_m.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ba.getTransfer(i.colorSpace)!==pi,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function Sm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function Cm(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function wm(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(K(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&K(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&K(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Tm(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Cl,s=new X,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Em=256,eh=3,th=20,nh=256,rh=16,ih=3,ah=new Y,oh=new bs,sh=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sm(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ah}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(oh));let h=new _p(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Em,ca(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Em:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=cm(e,!1,!1),n=Math.log2(e)-eh;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=cm(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ch(),this._integrationMaterial=lh());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/rh);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-ih)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(nh*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=uh());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function ch(){return lm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nh}u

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
	`)}function lh(){return lm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rh}},`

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
	`)}function uh(){return lm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${th}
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
	`)}function dh(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new om(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new sh(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new sh(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function fh(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&wi(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ph(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?il:rl)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function mh(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function hh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:q(`WebGLInfo: Unknown draw mode:`,r)}}}}function gh(e,t,n){let r=new WeakMap,i=new io;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new so(h,p,m,u);g.type=nn,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new pa(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function _h(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var vh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function yh(e,t,n,r,i,a){let o=new oo(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new yl;u.setAttribute(`position`,new al([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new al([0,2,0,0,2,0],2));let d=new bd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Su(u,d),p=new fp(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new oo(t,n,{type:rn,depthBuffer:!1,stencilBuffer:!1}),c=new oo(t,n,{type:rn,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new od(t,n),a===!0&&(l.format=mn,l.type=sn)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ba.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=vh[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var bh=new ro,xh=new od(1,1),Sh=new sd(1),Ch=new so,wh=new co,Th=new ad,Eh=[],eg=[],tg=new Float32Array(16),ng=new Float32Array(9),rg=new Float32Array(4);function ig(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Eh[i];if(a===void 0&&(a=new Float32Array(i),Eh[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function ag(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function og(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function sg(e,t){let n=eg[t];n===void 0&&(n=new Int32Array(t),eg[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function cg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function lg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ag(n,t))return;e.uniform2fv(this.addr,t),og(n,t)}}function ug(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ag(n,t))return;e.uniform3fv(this.addr,t),og(n,t)}}function dg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ag(n,t))return;e.uniform4fv(this.addr,t),og(n,t)}}function fg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ag(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),og(n,t)}else{if(ag(n,r))return;rg.set(r),e.uniformMatrix2fv(this.addr,!1,rg),og(n,r)}}function pg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ag(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),og(n,t)}else{if(ag(n,r))return;ng.set(r),e.uniformMatrix3fv(this.addr,!1,ng),og(n,r)}}function mg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(ag(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),og(n,t)}else{if(ag(n,r))return;tg.set(r),e.uniformMatrix4fv(this.addr,!1,tg),og(n,r)}}function hg(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function gg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ag(n,t))return;e.uniform2iv(this.addr,t),og(n,t)}}function _g(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ag(n,t))return;e.uniform3iv(this.addr,t),og(n,t)}}function vg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ag(n,t))return;e.uniform4iv(this.addr,t),og(n,t)}}function yg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function bg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ag(n,t))return;e.uniform2uiv(this.addr,t),og(n,t)}}function xg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ag(n,t))return;e.uniform3uiv(this.addr,t),og(n,t)}}function Sg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ag(n,t))return;e.uniform4uiv(this.addr,t),og(n,t)}}function Cg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function wg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?Cg(xh):bh,n.setTexture2D(t||a,i)}function Tg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||wh,i)}function Eg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?Cg(Sh):Th,n.setTextureCube(t||a,i)}function e_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Ch,i)}function t_(e){switch(e){case 5126:return cg;case 35664:return lg;case 35665:return ug;case 35666:return dg;case 35674:return fg;case 35675:return pg;case 35676:return mg;case 5124:case 35670:return hg;case 35667:case 35671:return gg;case 35668:case 35672:return _g;case 35669:case 35673:return vg;case 5125:return yg;case 36294:return bg;case 36295:return xg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Tg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return e_}}function n_(e,t){e.uniform1fv(this.addr,t)}function r_(e,t){let n=ig(t,this.size,2);e.uniform2fv(this.addr,n)}function i_(e,t){let n=ig(t,this.size,3);e.uniform3fv(this.addr,n)}function a_(e,t){let n=ig(t,this.size,4);e.uniform4fv(this.addr,n)}function o_(e,t){let n=ig(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function s_(e,t){let n=ig(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function c_(e,t){let n=ig(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function l_(e,t){e.uniform1iv(this.addr,t)}function u_(e,t){e.uniform2iv(this.addr,t)}function d_(e,t){e.uniform3iv(this.addr,t)}function f_(e,t){e.uniform4iv(this.addr,t)}function p_(e,t){e.uniform1uiv(this.addr,t)}function m_(e,t){e.uniform2uiv(this.addr,t)}function h_(e,t){e.uniform3uiv(this.addr,t)}function g_(e,t){e.uniform4uiv(this.addr,t)}function __(e,t,n){let r=this.cache,i=t.length,a=sg(n,i),o;ag(r,a)||(e.uniform1iv(this.addr,a),og(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?Cg(xh):bh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function v_(e,t,n){let r=this.cache,i=t.length,a=sg(n,i);ag(r,a)||(e.uniform1iv(this.addr,a),og(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||wh,a[e])}function y_(e,t,n){let r=this.cache,i=t.length,a=sg(n,i),o;ag(r,a)||(e.uniform1iv(this.addr,a),og(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?Cg(Sh):Th;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function b_(e,t,n){let r=this.cache,i=t.length,a=sg(n,i);ag(r,a)||(e.uniform1iv(this.addr,a),og(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Ch,a[e])}function x_(e){switch(e){case 5126:return n_;case 35664:return r_;case 35665:return i_;case 35666:return a_;case 35674:return o_;case 35675:return s_;case 35676:return c_;case 5124:case 35670:return l_;case 35667:case 35671:return u_;case 35668:case 35672:return d_;case 35669:case 35673:return f_;case 5125:return p_;case 36294:return m_;case 36295:return h_;case 36296:return g_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return b_}}var S_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=t_(t.type)}},C_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=x_(t.type)}},w_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},T_=/(\w+)(\])?(\[|\.)?/g;function E_(e,t){e.seq.push(t),e.map[t.id]=t}function e1(e,t,n){let r=e.name,i=r.length;for(T_.lastIndex=0;;){let a=T_.exec(r),o=T_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){E_(n,l===void 0?new S_(s,e,t):new C_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new w_(s),E_(n,e)),n=e}}}var t1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);e1(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function n1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var r1=37297,i1=0;function a1(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var o1=new X;function s1(e){ba._getMatrix(o1,ba.workingColorSpace,e);let t=`mat3( ${o1.elements.map(e=>e.toFixed(4))} )`;switch(ba.getTransfer(e)){case fi:return[t,`LinearTransferOETF`];case pi:return[t,`sRGBTransferOETF`];default:return K(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function c1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+a1(e.getShaderSource(t),r)}return i}var l1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},u1=new Y;function d1(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function f1(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function p1(e){return e!==``}function m1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function h1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var g1=/^[ \t]*#include +<([\w\d./]+)>/gm;function _1(e){return e.replace(g1,v1)}function v1(e,t){let n=Z[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return _1(n)}var y1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function b1(e){return e.replace(y1,x1)}function x1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function S1(e){let t=`precision ${e.precision} float;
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
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var C1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},w1={302:`ENVMAP_MODE_REFRACTION`},T1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function E1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return C1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:w1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:T1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(p1).join(`
`),p=d1(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(p1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(p1).join(`
`)).length>0&&(g+=`
`)):(h=[S1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(p1).join(`
`),g=[S1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Z.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=l1[t];return n===void 0?(K(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Z.colorspace_pars_fragment,function(e,t){let n=s1(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ba.getLuminanceCoefficients(u1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${u1.x.toFixed(4)}, ${u1.y.toFixed(4)}, ${u1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(p1).join(`
`)),o=_1(o),o=m1(o,n),o=h1(o,n),s=_1(s),s=m1(s,n),s=h1(s,n),o=b1(o),s=b1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=n1(i,i.VERTEX_SHADER,v),x=n1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=c1(i,b,`vertex`),n=c1(i,x,`fragment`);q(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):K(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new t1(i,m),w=f1(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,r1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=i1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var e0=0,t0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new n0(e),t.set(e,n)),n}},n0=class{constructor(e){this.id=e0++,this.code=e,this.usedTimes=0}};function r0(e,t,n,r,i,a){let o=new xo,s=new t0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&K(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=_m[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,P=!!i.map,te=!!i.matcap,F=!!x,ne=F&&x.isPMREMTexture===!0,re=!!i.aoMap,I=!!i.lightMap,L=!!i.bumpMap&&i.wireframe===!1,R=!!i.normalMap,z=!!i.displacementMap,B=!!i.emissiveMap,ie=!!i.metalnessMap,ae=!!i.roughnessMap,oe=i.anisotropy>0,se=i.clearcoat>0,ce=i.diffuseRoughness>0,le=i.dispersion>0,ue=i.retroreflectivity>0,de=i.iridescence>0,fe=i.sheen>0,pe=i.transmission>0,me=oe&&!!i.anisotropyMap,he=se&&!!i.clearcoatMap,ge=se&&!!i.clearcoatNormalMap,_e=se&&!!i.clearcoatRoughnessMap,V=ce&&!!i.diffuseRoughnessMap,ve=de&&!!i.iridescenceMap,ye=de&&!!i.iridescenceThicknessMap,be=fe&&!!i.sheenColorMap,H=fe&&!!i.sheenRoughnessMap,xe=!!i.specularMap,U=!!i.specularColorMap,W=!!i.specularIntensityMap,Se=pe&&!!i.transmissionMap,Ce=pe&&!!i.thicknessMap,we=!!i.gradientMap,Te=!!i.alphaMap,Ee=i.alphaTest>0,et=!!i.alphaHash,tt=!!i.extensions,nt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(nt=e.toneMapping);let G=ne?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,rt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ba.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:te,envMap:F,envMapMode:F&&x.mapping,envMapPMREM:ne,envMapMaxLod:ne?G.length-1:null,envMapSize:ne?G[0].width:null,aoMap:re,lightMap:I,bumpMap:L,normalMap:R,displacementMap:z,emissiveMap:B,normalMapObjectSpace:R&&i.normalMapType===1,normalMapTangentSpace:R&&i.normalMapType===0,packedNormalMap:R&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ie,roughnessMap:ae,anisotropy:oe,anisotropyMap:me,clearcoat:se,clearcoatMap:he,clearcoatNormalMap:ge,clearcoatRoughnessMap:_e,diffuseRoughness:ce,diffuseRoughnessMap:V,dispersion:le,retroreflection:ue,iridescence:de,iridescenceMap:ve,iridescenceThicknessMap:ye,sheen:fe,sheenColorMap:be,sheenRoughnessMap:H,specularMap:xe,specularColorMap:U,specularIntensityMap:W,transmission:pe,transmissionMap:Se,thicknessMap:Ce,gradientMap:we,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Te,alphaTest:Ee,alphaHash:et,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:I&&p(i.lightMap.channel),bumpMapUv:L&&p(i.bumpMap.channel),normalMapUv:R&&p(i.normalMap.channel),displacementMapUv:z&&p(i.displacementMap.channel),emissiveMapUv:B&&p(i.emissiveMap.channel),metalnessMapUv:ie&&p(i.metalnessMap.channel),roughnessMapUv:ae&&p(i.roughnessMap.channel),anisotropyMapUv:me&&p(i.anisotropyMap.channel),clearcoatMapUv:he&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ge&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:V&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ve&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:be&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:H&&p(i.sheenRoughnessMap.channel),specularMapUv:xe&&p(i.specularMap.channel),specularColorMapUv:U&&p(i.specularColorMap.channel),specularIntensityMapUv:W&&p(i.specularIntensityMap.channel),transmissionMapUv:Se&&p(i.transmissionMap.channel),thicknessMapUv:Ce&&p(i.thicknessMap.channel),alphaMapUv:Te&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(R||oe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||Te),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&R===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:nt,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&ba.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:B&&i.emissiveMap.isVideoTexture===!0&&ba.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:tt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(tt&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return rt.vertexUv1s=c.has(1),rt.vertexUv2s=c.has(2),rt.vertexUv3s=c.has(3),c.clear(),rt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=_m[t];n=gd.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new E1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function i0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function a0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function o0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function s0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||a0),r.length>1&&r.sort(t||o0),i.length>1&&i.sort(t||o0)}}}function c0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new s0,e.set(t,[i])):n>=r.length?(i=new s0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function l0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new Y,color:new bs};break;case`SpotLight`:n={position:new Y,direction:new Y,color:new bs,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new Y,color:new bs,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new Y,skyColor:new bs,groundColor:new bs};break;case`RectAreaLight`:n={color:new bs,position:new Y,halfWidth:new Y,halfHeight:new Y}}return e[t.id]=n,n}}}function u0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pa};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pa,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var d0=0;function f0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function p0(e){let t=new l0,n=u0(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new Y,a=new lo,o=new lo;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(f0);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=d0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function m0(e){let t=new p0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function h0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new m0(e),t.set(n,[a])):r>=i.length?(a=new m0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var g0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_0=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,v0=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],y0=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],b0=new lo,x0=new Y,S0=new Y;function C0(e,t,n){let r=new nd,i=new pa,a=new pa,o=new io,s=new Sd,c=new Cd,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new yd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pa},radius:{value:4}},vertexShader:g0,fragmentShader:_0}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new yl;m.setAttribute(`position`,new nl(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Su(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(K(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){K(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){K(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new oo(i.x,i.y,{format:_n,type:rn,minFilter:bt,magFilter:bt,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new od(i.x,i.y,nn),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=pn,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=_t,d.map.depthTexture.magFilter=_t}else l.isPointLight?(d.map=new om(i.x),d.map.depthTexture=new sd(i.x,tn)):(d.map=new oo(i.x,i.y),d.map.depthTexture=new od(i.x,i.y,tn)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=pn,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=bt,d.map.depthTexture.magFilter=bt):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=_t,d.map.depthTexture.magFilter=_t);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),x0.setFromMatrixPosition(l.matrixWorld),e.position.copy(x0),S0.copy(e.position),S0.add(v0[t]),e.up.copy(y0[t]),e.lookAt(S0),e.updateMatrixWorld(),n.makeTranslation(-x0.x,-x0.y,-x0.z),b0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(b0,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new oo(i.x,i.y,{format:_n,type:rn}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function w0(e,t){let n=new function(){let t=!1,n=new io,r=null,i=new io(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?L(e.DEPTH_TEST):R(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Ei[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?L(e.STENCIL_TEST):R(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new bs(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,N={},P=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),F=new io().fromArray(P),ne=new io().fromArray(te);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let I={};I[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),I[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),I[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),I[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),L(e.DEPTH_TEST),r.setFunc(3),ae(!1),oe(1),L(e.CULL_FACE),ie(0);function L(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function R(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let z={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};z[103]=e.MIN,z[104]=e.MAX;let B={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ie(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(R(e.BLEND),p=!1);else if(p===!1&&(L(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:q(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:q(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:q(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:q(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(z[n],z[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(B[r],B[i],B[o],B[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ae(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function oe(t){t===0?R(e.CULL_FACE):(L(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function se(t,n,i){t?(L(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):R(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:L,disable:R,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ie,setMaterial:function(t,a){t.side===2?R(e.CULL_FACE):L(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ae(o),t.blending===1&&t.transparent===!1?ie(0):ie(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?L(e.SAMPLE_ALPHA_TO_COVERAGE):R(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ae,setCullFace:oe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:se,setScissorTest:function(t){t?L(e.SCISSOR_TEST):R(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||I[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){q(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){q(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){q(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){q(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){q(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){q(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){q(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){q(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){q(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){q(`WebGLState:`,e)}},scissor:function(t){F.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),F.copy(t))},viewport:function(t){ne.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ne.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new bs(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,F.set(0,0,e.canvas.width,e.canvas.height),ne.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function T0(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pa,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):yi(`canvas`)}function v(e,t,n){let r=1,i=me(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),K(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&K(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];K(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||K(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?fi:ba.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,K(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),M(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let N=0;function P(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function te(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)K(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)K(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ie(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function F(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ae(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ne={[mt]:e.REPEAT,[ht]:e.CLAMP_TO_EDGE,[gt]:e.MIRRORED_REPEAT},re={[_t]:e.NEAREST,[vt]:e.NEAREST_MIPMAP_NEAREST,[yt]:e.NEAREST_MIPMAP_LINEAR,[bt]:e.LINEAR,[xt]:e.LINEAR_MIPMAP_NEAREST,[St]:e.LINEAR_MIPMAP_LINEAR},I={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function L(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&wi(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=_t,s=s!==1003&&s!==1006&&a.mipmaps.length>0?vt:_t),e.texParameteri(n,e.TEXTURE_WRAP_S,ne[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ne[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ne[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,re[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,re[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,I[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function R(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=P(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function z(e,t,n){return Math.floor(Math.floor(e/n)/t)}function B(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=z(n.start,r.width,4),c=z(t.start,r.width,4);n.start<=i+1&&a===c&&z(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ie(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=R(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ba.getPrimaries(ba.workingColorSpace),r=o.colorSpace===``?null:ba.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=pe(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);L(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===mn,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&B(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=nm(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else K(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?K(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=nm(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=me(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=me(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ae(t,o,s){if(o.image.length!==6)return;let c=R(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ba.getPrimaries(ba.workingColorSpace),r=o.colorSpace===``?null:ba.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=pe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(L(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===mn,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?K(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=me(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function oe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,de(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function se(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;fe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,de(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);fe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,de(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,de(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ce(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?F(i.depthTexture,0):te(i.depthTexture,0);let u=c.__webglTexture,d=de(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)fe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function le(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ce(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ce(i.__webglFramebuffer[0],t,0):ce(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),se(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),se(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ue=[];function de(e){return Math.min(i.maxSamples,e.samples)}function fe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function pe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ba.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&K(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):q(`WebGLTextures: Unsupported texture color space:`,n)),t}function me(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=N;return e>=i.maxTextures&&K(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),N+=1,e},this.resetTextureUnits=function(){N=0},this.getTextureUnits=function(){return N},this.setTextureUnits=function(e){N=e},this.setTexture2D=te,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ie(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ie(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=F,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&oe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&le(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&fe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=de(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),se(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),L(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)oe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else oe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),L(c,a),oe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),L(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)oe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else oe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&le(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(fe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ue.length=0,ue.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ue.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ue))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=le,this.setupFrameBufferTexture=oe,this.useMultisampledRTT=fe,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function E0(e,t){return{convert:function(n,r=``){let i,a=ba.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var ev=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tv=`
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

}`,nv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new cd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yd({vertexShader:ev,fragmentShader:tv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Su(new ud(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rv=class extends ea{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new nv,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new pa,C=null,w=null,T=new dp;T.viewport=new io;let E=new dp;E.viewport=new io;let D=[T,E],O=new vp,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new hs,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new hs,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new hs,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,F.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&K(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&K(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?mn:pn,a=_.stencil?sn:tn);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new oo(d.textureWidth,d.textureHeight,{format:fn,type:Ct,depthTexture:new od(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new oo(f.framebufferWidth,f.framebufferHeight,{format:fn,type:Ct,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),F.setContext(r),F.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function N(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;N(O,i);for(let e=0;e<a.length;e++)N(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),P(e,O,i)};function P(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ia*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let te=null,F=new im;F.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new dp,o.layers.enable(n),o.viewport=new io,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new cd,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}te&&te(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){te=e},this.dispose=function(){}}},iv=new lo,av=new X;av.set(-1,0,0,0,1,0,0,0,1);function ov(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(iv.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(av),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,hd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function sv(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?K(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):K(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var cv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),lv=null;function uv(){return lv===null&&(lv=new Tu(cv,16,16,_n,rn),lv.name=`DFG_LUT`,lv.minFilter=bt,lv.magFilter=bt,lv.wrapS=ht,lv.wrapT=ht,lv.generateMipmaps=!1,lv.needsUpdate=!0),lv}var dv=class{constructor(e={}){let{canvas:t=bi(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ct}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([yn,vn,gn]),g=new Set([Ct,tn,Et,sn,an,on]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=ui;let j=0,ee=0,M=null,N=-1,P=null,te=new io,F=new io,ne=null,re=new bs(0),I=0,L=t.width,R=t.height,z=1,B=null,ie=null,ae=new io(0,0,L,R),oe=new io(0,0,L,R),se=!1,ce=new nd,le=new id,ue=!1,de=!1,fe=new lo,pe=new Y,me=new io,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function _e(){return M===null?z:1}let V=n;function ve(e,n){return t.getContext(e,n)}let ye,be,H,xe,U,W,Se,Ce,we,Te,Ee,et,tt,nt,G,rt,it,at,ot,st,ct,lt,ut;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,pt,!1),t.addEventListener(`webglcontextrestored`,mt,!1),t.addEventListener(`webglcontextcreationerror`,ht,!1),V===null){let t=`webgl2`;if((V=ve(t,e))===null)throw ve(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}dt()}catch(e){throw t.removeEventListener(`webglcontextlost`,pt,!1),t.removeEventListener(`webglcontextrestored`,mt,!1),t.removeEventListener(`webglcontextcreationerror`,ht,!1),q(`WebGLRenderer: `+e.message),e}function dt(){ye=new fh(V),ye.init(),ct=new E0(V,ye),be=new wm(V,ye,e,ct),H=new w0(V,ye),be.reversedDepthBuffer&&d&&H.buffers.depth.setReversed(!0),O=V.createFramebuffer(),k=V.createFramebuffer(),A=V.createFramebuffer(),xe=new hh(V),U=new i0,W=new T0(V,ye,H,U,be,ct,xe),Se=new dh(T),Ce=new am(V),lt=new Sm(V,Ce),we=new ph(V,Ce,xe,lt),Te=new _h(V,we,Ce,lt,xe),at=new gh(V,be,W),G=new Tm(U),Ee=new r0(T,Se,ye,be,lt,G),et=new ov(T,U),tt=new c0,nt=new h0(ye),it=new xm(T,Se,H,Te,p,s),rt=new C0(T,Te,be),ut=new sv(V,xe,be,H),ot=new Cm(V,ye,xe),st=new mh(V,ye,xe),xe.programs=Ee.programs,T.capabilities=be,T.extensions=ye,T.properties=U,T.renderLists=tt,T.shadowMap=rt,T.state=H,T.info=xe}m!==1009&&(w=new yh(m,t.width,t.height,o,r,i));let ft=new rv(T,V);this.xr=ft,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let e=ye.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ye.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(e){e!==void 0&&e!==z&&(z=e,this.setSize(L,R,!1))},this.getSize=function(e){return e.set(L,R)},this.setSize=function(e,n,r=!0){ft.isPresenting?K(`WebGLRenderer: Can't change size while VR device is presenting.`):(L=e,R=n,t.width=Math.floor(e*z),t.height=Math.floor(n*z),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(L*z,R*z).floor()},this.setDrawingBufferSize=function(e,n,r){L=e,R=n,z=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)q(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){K(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(te)},this.getViewport=function(e){return e.copy(ae)},this.setViewport=function(e,t,n,r){e.isVector4?ae.set(e.x,e.y,e.z,e.w):ae.set(e,t,n,r),H.viewport(te.copy(ae).multiplyScalar(_e()).round())},this.getScissor=function(e){return e.copy(oe)},this.setScissor=function(e,t,n,r){e.isVector4?oe.set(e.x,e.y,e.z,e.w):oe.set(e,t,n,r),H.scissor(F.copy(oe).multiplyScalar(_e()).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(e){H.setScissorTest(se=e)},this.setOpaqueSort=function(e){B=e},this.setTransparentSort=function(e){ie=e},this.getClearColor=function(e){return e.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor(...arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=it.getClearColor(),r=it.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,V.clearBufferuiv(V.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,V.clearBufferiv(V.COLOR,0,v))}else r|=V.COLOR_BUFFER_BIT}t&&(r|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&V.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,pt,!1),t.removeEventListener(`webglcontextrestored`,mt,!1),t.removeEventListener(`webglcontextcreationerror`,ht,!1),w!==null&&w.dispose(),it.dispose(),tt.dispose(),nt.dispose(),W.dispose(),U.dispose(),Se.dispose(),Te.dispose(),we.dispose(),lt.dispose(),ut.dispose(),Ee.dispose(),ft.dispose(),ft.removeEventListener(`sessionstart`,yt),ft.removeEventListener(`sessionend`,bt),xt.stop()};function pt(e){e.preventDefault(),Si(`WebGLRenderer: Context Lost.`),E=!0}function mt(){Si(`WebGLRenderer: Context Restored.`),E=!1;let e=xe.autoReset,t=rt.enabled,n=rt.autoUpdate,r=rt.needsUpdate,i=rt.type;dt(),xe.autoReset=e,rt.enabled=t,rt.autoUpdate=n,rt.needsUpdate=r,rt.type=i}function ht(e){q(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function gt(e){let t=e.target;t.removeEventListener(`dispose`,gt),function(e){(function(e){let t=U.get(e).programs;t!==void 0&&(t.forEach(function(e){Ee.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Ee.releaseShaderCache(e)})(e),U.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=he);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=mn(e,t,n,r,i);H.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=we.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;lt.setup(i,r,s,n,c);let h,g=ot;if(c!==null&&(h=Ce.get(c),(g=st).setIndex(h)),i.isMesh)r.wireframe===!0?(H.setLineWidth(r.wireframeLinewidth*_e()),g.setMode(V.LINES)):g.setMode(V.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),H.setLineWidth(e*_e()),i.isLineSegments?g.setMode(V.LINES):i.isLineLoop?g.setMode(V.LINE_LOOP):g.setMode(V.LINE_STRIP)}else i.isPoints?g.setMode(V.POINTS):i.isSprite&&g.setMode(V.TRIANGLES);if(i.isBatchedMesh){if(ye.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ce.get(c).bytesPerElement:1,o=U.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(V,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function _t(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ue===!0&&G.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,un(e,t,r),e.side=0,e.needsUpdate=!0,un(e,t,r),e.side=2):un(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=nt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),de=this.localClippingEnabled,(ue=G.init(this.clippingPlanes,de))===!0&&G.setGlobalState(this.clippingPlanes,t),D!==null&&rt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];_t(o,n,t,e),r.add(o)}else _t(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=U.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ye.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let vt=null;function yt(){xt.stop()}function bt(){xt.start()}let xt=new im;xt.setAnimationLoop(function(e){vt&&vt(e)}),typeof self<`u`&&xt.setContext(self),this.setAnimationLoop=function(e){vt=e,ft.setAnimationLoop(e),e===null?xt.stop():xt.start()},ft.addEventListener(`sessionstart`,yt),ft.addEventListener(`sessionend`,bt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){q(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=ft.enabled===!0&&ft.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(t),t=ft.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=nt.get(e,C.length),x.init(t),x.state.textureUnits=W.getTextureUnits(),C.push(x),fe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?le.setFromArrayCamera(t):ce.setFromProjectionMatrix(fe,gi,t.reversedDepth),de=this.localClippingEnabled,ue=G.init(this.clippingPlanes,de),b=tt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&wt(e,t,-1/0,T.sortObjects)}wt(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(B,ie),(ge=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1)&&it.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ue===!0&&G.beginShadows();let i=x.state.shadowsArray;if(rt.render(i,e,t),ue===!0&&G.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)en(n,r,e,i[t]);ge&&it.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Tt(b,e,n,n.viewport)}}else r.length>0&&en(n,r,e,t),ge&&it.render(e),Tt(b,e,t)}M!==null&&ee===0&&(W.updateMultisampleRenderTarget(M),W.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),lt.resetDefaultState(),N=-1,P=null,C.pop(),C.length>0?(x=C[C.length-1],W.setTextureUnits(x.state.textureUnits),ue===!0&&G.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function wt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?le:ce;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&me.setFromMatrixPosition(e.matrixWorld).applyMatrix4(fe);let i=Te.update(e),a=e.material;a.visible&&b.push(e,i,a,n,me.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?le:ce;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Te.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),me.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),me.copy(e.boundingSphere.center)),me.applyMatrix4(e.matrixWorld).applyMatrix4(fe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,me.z,s,t)}}else a.visible&&b.push(e,i,a,n,me.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)wt(i[e],t,n,r)}function Tt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ue===!0&&G.setGlobalState(T.clippingPlanes,n),r&&H.viewport(te.copy(r)),i.length>0&&nn(i,t,n),a.length>0&&nn(a,t,n),o.length>0&&nn(o,t,n),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function en(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=ye.has(`EXT_color_buffer_half_float`)||ye.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new oo(1,1,{generateMipmaps:!0,type:e?rn:Ct,minFilter:St,samples:Math.max(4,be.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ba.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||te;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(re),(I=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),ge&&it.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ue===!0&&G.setGlobalState(T.clippingPlanes,r),nn(e,n,r),W.updateMultisampleRenderTarget(a),W.updateRenderTargetMipmap(a),ye.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,cn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(W.updateMultisampleRenderTarget(a),W.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(re,I),d!==void 0&&(r.viewport=d),T.toneMapping=u}function nn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&cn(o,t,n,s,l,c)}}function cn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function ln(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function un(e,t,n){t.isScene!==!0&&(t=he);let r=U.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Ee.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Ee.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Se.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,gt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return pn(e,s),d}else s.uniforms=Ee.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Ee.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=G.uniform),pn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ln(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function dn(e,t,n,r,i){let a=U.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=un(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function fn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=t1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function pn(e,t){let n=U.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function mn(e,t,n,r,i){t.isScene!==!0&&(t=he),W.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:ba.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Se.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=U.get(r),b=x.state.lights;if(ue===!0&&(de===!0||e!==P)){let t=e===P&&r.id===N;G.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==G.numPlanes||v.numIntersection!==G.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===ln(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?dn(r,t,i,s,h):un(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(H.useProgram(w.program)&&(k=O=E=!0),r.id!==N&&(N=r.id,O=!0),E||P!==e){H.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(V,`projectionMatrix`,e.projectionMatrix),A.setValue(V,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(V,pe.setFromMatrixPosition(e.matrixWorld)),be.logarithmicDepthBuffer&&A.setValue(V,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(V,`isOrthographic`,e.isOrthographicCamera===!0),P!==e&&(P=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(V,`sunShadowMap`,b.state.sunShadowMap,W),b.state.directionalShadowMap.length>0&&A.setValue(V,`directionalShadowMap`,b.state.directionalShadowMap,W),b.state.spotShadowMap.length>0&&A.setValue(V,`spotShadowMap`,b.state.spotShadowMap,W),b.state.pointShadowMap.length>0&&A.setValue(V,`pointShadowMap`,b.state.pointShadowMap,W)),i.isSkinnedMesh){A.setOptional(V,i,`bindMatrix`),A.setOptional(V,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(V,`boneTexture`,e.boneTexture,W))}i.isBatchedMesh&&(A.setOptional(V,i,`batchingTexture`),A.setValue(V,`batchingTexture`,i._matricesTexture,W),A.setOptional(V,i,`batchingIdTexture`),A.setValue(V,`batchingIdTexture`,i._indirectTexture,W),A.setOptional(V,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(V,`batchingColorTexture`,i._colorsTexture,W));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&at.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(V,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=uv()),O){if(A.setValue(V,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&hn(j,k),a&&r.fog===!0&&et.refreshFogUniforms(j,a),et.refreshMaterialUniforms(j,r,z,R,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}t1.upload(V,fn(v),j,W)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(t1.upload(V,fn(v),j,W),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(V,`center`,i.center),A.setValue(V,`modelViewMatrix`,i.modelViewMatrix),A.setValue(V,`normalMatrix`,i.normalMatrix),A.setValue(V,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ut.update(n,w),ut.bind(n,w)}}return w}function hn(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=U.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),U.get(e.texture).__webglTexture=t,U.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=U.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=U.get(e);if(o.__useDefaultFramebuffer!==void 0){H.bindFramebuffer(V.FRAMEBUFFER,o.__webglFramebuffer),te.copy(e.viewport),F.copy(e.scissor),ne=e.scissorTest,H.viewport(te),H.scissor(F),H.setScissorTest(ne),N=-1;return}if(o.__webglFramebuffer===void 0)W.setupRenderTarget(e);else if(o.__hasExternalTextures)W.rebindTextures(e,U.get(e.texture).__webglTexture,U.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&U.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);W.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=U.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&W.useMultisampledRTT(e)===!1?U.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,te.copy(e.viewport),F.copy(e.scissor),ne=e.scissorTest}else te.copy(ae).multiplyScalar(z).round(),F.copy(oe).multiplyScalar(z).round(),ne=se;if(n!==0&&(r=O),H.bindFramebuffer(V.FRAMEBUFFER,r)&&H.drawBuffers(e,r),H.viewport(te),H.scissor(F),H.setScissorTest(ne),i){let r=U.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=U.get(e.textures[t]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=U.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,t.__webglTexture,n)}N=-1};function _n(e){let t=U.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=be.textureFormatReadable(e.format),t.__typeReadable=be.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){q(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=H.getBoundFramebuffer(V.READ_FRAMEBUFFER);H.bindFramebuffer(V.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let u=_n(o);if(u.__formatReadable===!1){q(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){q(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&V.readPixels(t,n,r,i,ct.convert(c),ct.convert(l),a)}finally{H.bindFramebuffer(V.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=U.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=H.getBoundFramebuffer(V.READ_FRAMEBUFFER);H.bindFramebuffer(V.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let f=_n(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,p),V.bufferData(V.PIXEL_PACK_BUFFER,a.byteLength,V.STREAM_READ),V.readPixels(t,n,r,i,ct.convert(u),ct.convert(d),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),H.bindFramebuffer(V.READ_FRAMEBUFFER,o);let m=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Ti(V,m,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,p),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,a),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(p),V.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;W.setTexture2D(e,0),H.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,n,0,0,o,s,i,a),H.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ct.convert(t.format),_=ct.convert(t.type),v;t.isData3DTexture?(W.setTexture3D(t,0),v=V.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(W.setTexture2DArray(t,0),v=V.TEXTURE_2D_ARRAY):(W.setTexture2D(t,0),v=V.TEXTURE_2D),H.activeTexture(V.TEXTURE0),H.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,t.flipY),H.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),H.pixelStorei(V.UNPACK_ALIGNMENT,t.unpackAlignment);let y=H.getParameter(V.UNPACK_ROW_LENGTH),b=H.getParameter(V.UNPACK_IMAGE_HEIGHT),x=H.getParameter(V.UNPACK_SKIP_PIXELS),S=H.getParameter(V.UNPACK_SKIP_ROWS),C=H.getParameter(V.UNPACK_SKIP_IMAGES);H.pixelStorei(V.UNPACK_ROW_LENGTH,h.width),H.pixelStorei(V.UNPACK_IMAGE_HEIGHT,h.height),H.pixelStorei(V.UNPACK_SKIP_PIXELS,l),H.pixelStorei(V.UNPACK_SKIP_ROWS,u),H.pixelStorei(V.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=U.get(e),r=U.get(t),h=U.get(n.__renderTarget),g=U.get(r.__renderTarget);H.bindFramebuffer(V.READ_FRAMEBUFFER,h.__webglFramebuffer),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,U.get(e).__webglTexture,i,d+n),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,U.get(t).__webglTexture,a,m+n)),V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.DEPTH_BUFFER_BIT,V.NEAREST);H.bindFramebuffer(V.READ_FRAMEBUFFER,null),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||U.has(e)){let n=U.get(e),r=U.get(t);H.bindFramebuffer(V.READ_FRAMEBUFFER,k),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,n.__webglTexture,i),T?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,r.__webglTexture,a),i===0?T?V.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):V.copyTexSubImage2D(v,a,f,p,l,u,o,s):V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.COLOR_BUFFER_BIT,V.NEAREST);H.bindFramebuffer(V.READ_FRAMEBUFFER,null),H.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?V.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h);H.pixelStorei(V.UNPACK_ROW_LENGTH,y),H.pixelStorei(V.UNPACK_IMAGE_HEIGHT,b),H.pixelStorei(V.UNPACK_SKIP_PIXELS,x),H.pixelStorei(V.UNPACK_SKIP_ROWS,S),H.pixelStorei(V.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&V.generateMipmap(v),H.unbindTexture()},this.initRenderTarget=function(e){U.get(e).__webglFramebuffer===void 0&&W.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?W.setTextureCube(e,0):e.isData3DTexture?W.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?W.setTexture2DArray(e,0):W.setTexture2D(e,0),H.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,H.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ba._getDrawingBufferColorSpace(e),t.unpackColorSpace=ba._getUnpackColorSpace()}},fv=[{vertices:[298,131,0,278,227,0,302,194,0,266,283,0,302,269,0,242,339,0,295,361,0,220,365,0,177,411,0,227,443,0,143,431,0,73,506,0,99,455,0,-53,513,0,-2,474,0,-121,496,0,-70,457,0,-169,474,0,-106,421,0,-169,424,0,-104,378,0,-172,363,0,-121,344,0,-162,324,0,-133,295,0,-152,177,0,-162,145,0,-46,63,0,48,17,0,116,-17,0,150,39,0,179,60,0,182,126,0,220,150,0,240,184,0,232,106,0,259,182,0,172,247,106,63,339,158,-60,373,121,82,160,148,138,70,87,-39,140,144,-70,240,168,-5,259,185,198,336,77,29,73,108,172,247,-83,63,339,-123,-60,373,-94,82,160,-115,138,70,-68,-39,140,-112,-70,240,-131,-5,259,-144,198,336,-60,29,73,-84],triangles:[34,36,1,45,7,8,32,33,37,31,32,41,41,30,31,10,8,9,5,6,7,7,45,5,3,5,45,45,37,3,1,3,37,34,1,37,37,33,34,16,39,14,38,14,39,39,44,38,44,42,40,46,40,42,42,27,46,28,46,27,22,24,43,20,18,19,22,20,21,24,22,23,43,24,25,39,16,18,18,20,39,20,22,39,22,43,39,44,39,43,42,44,43,43,25,42,25,26,42,27,42,26,12,10,11,14,38,12,10,12,38,8,10,38,45,8,38,37,45,38,38,44,37,44,40,37,32,37,40,41,32,40,40,46,41,46,28,41,30,41,28,29,30,28,1,36,0,1,2,3,5,3,4,13,14,12,16,14,15,17,18,16,36,34,35,8,7,55,47,33,32,51,32,31,31,30,51,5,55,7,55,5,3,3,47,55,47,3,1,47,1,34,34,33,47,14,49,16,49,14,48,48,54,49,50,52,54,52,50,56,56,27,52,27,56,28,53,24,22,25,24,53,18,16,49,49,20,18,49,22,20,49,53,22,53,49,54,53,54,52,52,25,53,52,26,25,26,52,27,12,48,14,48,12,10,48,10,8,48,8,55,48,55,47,47,54,48,47,50,54,50,47,32,50,32,51,51,56,50,51,28,56,28,51,30],uv:[.014298,.590331,.05562,.689504,.006033,.655413,.080413,.747355,.006033,.732893,.13,.805207,.020496,.827934,.175455,.832066,.264298,.879587,.160992,.912645,.334545,.900248,.479174,.977727,.425455,.925041,.739504,.984959,.634132,.944669,.88,.967397,.774628,.927107,.979174,.944669,.849008,.889917,.979174,.893017,.844876,.845496,.985372,.83,.88,.810372,.964711,.789711,.904793,.759752,.94405,.637851,.964711,.604793,.725041,.520083,.530826,.472562,.390331,.437438,.320083,.495289,.260165,.516983,.253967,.585165,.175455,.609959,.134132,.645083,.150661,.564504,.094876,.643017,.274628,.710165,.499835,.805207,.753967,.840331,.460579,.620289,.344876,.527314,.710579,.599628,.774628,.702934,.640331,.722562,.220909,.802107,.570083,.530413,.274628,.710165,.499835,.805207,.753967,.840331,.460579,.620289,.344876,.527314,.710579,.599628,.774628,.702934,.640331,.722562,.220909,.802107,.570083,.530413],eye:[77,169,155]},{vertices:[226,160,0,228,248,0,193,318,0,120,356,0,90,413,0,-8,479,0,-231,552,0,-101,438,0,-65,386,0,-158,432,0,-267,457,0,-267,394,0,-201,326,0,-125,299,0,-267,258,0,-267,220,0,-152,256,0,-256,103,0,-158,190,0,-139,141,0,-90,101,0,-76,54,0,109,-38,0,160,103,65,139,264,99,30,332,133,57,180,156,-44,144,134,-106,185,180,-84,256,157,68,49,91,-98,343,94,0,427,60,160,103,-51,139,264,-77,30,332,-104,57,180,-122,-44,144,-105,-106,185,-140,-84,256,-122,68,49,-71,-98,343,-73,0,427,-47],triangles:[3,24,2,1,2,24,0,1,24,23,0,24,0,23,22,25,32,8,30,26,27,27,21,30,5,32,4,32,25,4,3,4,25,24,3,25,25,26,24,23,24,26,26,30,23,22,23,30,30,21,22,29,31,13,13,16,29,16,28,29,28,19,20,10,11,9,12,9,11,9,12,31,13,31,12,14,15,16,28,16,18,19,28,18,6,7,5,32,5,7,8,32,7,25,8,31,31,29,25,26,25,29,27,26,29,29,28,27,28,20,27,21,27,20,9,31,8,16,13,14,17,18,16,2,34,3,34,2,1,34,1,0,34,0,33,22,33,0,8,42,35,37,36,40,40,21,37,4,42,5,4,35,42,35,4,3,35,3,34,34,36,35,36,34,33,33,40,36,40,33,22,22,21,40,13,41,39,39,16,13,39,38,16,20,19,38,41,12,9,12,41,13,18,16,38,18,38,19,7,5,42,7,42,8,41,8,35,35,39,41,39,35,36,39,36,37,37,38,39,37,20,38,20,37,21,8,41,9],uv:[.02114,.637059,.020221,.717941,.036305,.782279,.069853,.817206,.08364,.869596,.128676,.930257,.231158,.997353,.171415,.892574,.154871,.844779,.19761,.887059,.247702,.910037,.247702,.852132,.217371,.789632,.182445,.764816,.247702,.727132,.247702,.692206,.194853,.725294,.242647,.584669,.19761,.664632,.188879,.619596,.16636,.582831,.159926,.539632,.074908,.455074,.051471,.584669,.061121,.732647,.111213,.795147,.098805,.655441,.145221,.622353,.173713,.660037,.163603,.725294,.09375,.535037,.170037,.805257,.125,.882463,.051471,.584669,.061121,.732647,.111213,.795147,.098805,.655441,.145221,.622353,.173713,.660037,.163603,.725294,.09375,.535037,.170037,.805257,.125,.882463],eye:[63,160,166]},{vertices:[295,207,0,298,301,0,230,353,0,191,470,0,91,499,0,32,544,0,-16,544,0,-36,522,0,-107,531,0,-188,509,0,-198,470,0,-266,444,0,-298,373,0,-298,165,0,-211,162,0,-139,91,0,-71,78,0,-10,19,0,81,3,0,246,-19,0,262,87,0,237,107,0,240,162,0,262,272,75,39,373,202,-78,444,177,-243,301,158,-16,256,155,-29,126,188,110,126,123,191,178,77,-87,204,212,58,65,133,262,272,-58,39,373,-158,-78,444,-138,-243,301,-123,-16,256,-121,-29,126,-147,110,126,-96,191,178,-60,-87,204,-165,58,65,-104],triangles:[0,1,23,23,1,2,0,23,22,21,19,20,3,4,24,32,18,29,3,24,2,24,30,2,23,2,30,22,23,30,21,22,30,30,29,21,29,18,21,19,21,18,28,27,31,31,16,28,17,28,16,9,10,8,11,12,26,12,13,26,14,26,13,11,26,10,25,7,8,8,10,25,10,26,25,27,25,26,31,27,26,26,14,31,14,15,31,16,31,15,6,7,5,4,5,7,24,4,7,7,25,24,25,27,24,30,24,27,29,30,27,27,28,29,32,29,28,28,17,32,18,32,17,33,1,0,2,1,33,22,33,0,34,4,3,39,18,42,2,34,3,2,40,34,40,2,33,40,33,22,40,22,21,21,39,40,21,18,39,41,37,38,38,16,41,16,38,17,36,12,11,36,13,12,13,36,14,10,36,11,8,7,35,35,10,8,35,36,10,36,35,37,36,37,41,41,14,36,41,15,14,15,41,16,7,4,34,34,35,7,34,37,35,37,34,40,37,40,39,39,38,37,38,39,42,42,17,38,17,42,18],uv:[.267438,.674722,.266281,.747253,.292515,.787377,.307562,.877654,.346142,.900031,.368904,.934753,.387423,.934753,.395139,.917778,.422531,.924722,.453781,.907747,.457639,.877654,.483873,.857593,.496219,.802809,.496219,.642315,.462654,.64,.434877,.585216,.408642,.575185,.385108,.52966,.35,.517315,.286343,.50034,.28017,.58213,.289815,.597562,.288657,.64,.28017,.724877,.366204,.802809,.411343,.857593,.475,.747253,.387423,.712531,.392438,.612222,.338812,.612222,.307562,.652346,.414815,.672407,.358873,.565154,.28017,.724877,.366204,.802809,.411343,.857593,.475,.747253,.387423,.712531,.392438,.612222,.338812,.612222,.307562,.652346,.414815,.672407,.358873,.565154],eye:[100,237,151]},{vertices:[244,86,0,223,246,0,134,422,0,165,325,0,39,417,0,-141,532,0,-68,414,0,-105,398,0,-249,448,0,-249,396,0,-131,307,0,-228,288,0,-155,267,0,-233,176,0,-144,220,0,-165,141,0,-76,84,0,16,18,0,123,-39,0,134,45,0,173,113,0,152,136,0,170,194,75,73,309,129,0,377,104,-68,304,165,79,178,144,10,147,156,-52,202,166,102,55,93,-131,259,98,170,194,-58,73,309,-101,0,377,-81,-68,304,-129,79,178,-112,10,147,-122,-52,202,-129,102,55,-73,-131,259,-76],triangles:[2,3,1,3,22,1,0,1,22,18,19,29,29,26,27,27,17,29,18,29,17,22,3,23,23,26,22,21,22,26,26,29,21,20,21,29,29,19,20,6,25,24,25,6,7,7,10,25,10,30,25,28,25,30,8,9,7,10,7,9,11,12,10,30,10,12,12,14,30,28,30,14,14,15,28,16,28,15,5,6,4,6,24,4,23,4,24,24,25,23,25,28,23,26,23,28,27,26,28,28,16,27,17,27,16,4,23,3,14,12,13,22,21,0,1,31,3,31,1,0,38,19,18,36,35,38,38,17,36,17,38,18,32,3,31,31,35,32,35,31,21,21,38,35,38,21,20,20,19,38,33,34,6,7,6,34,34,10,7,34,39,10,39,34,37,12,10,39,39,14,12,14,39,37,37,15,14,15,37,16,4,33,6,33,4,32,32,34,33,32,37,34,37,32,35,37,35,36,36,16,37,16,36,17,3,32,4,0,21,31],uv:[.512338,.559561,.522357,.712233,.564819,.880172,.550029,.787615,.610143,.875401,.696021,.985134,.661193,.872538,.678845,.857271,.747548,.904981,.747548,.855363,.69125,.770439,.737529,.752309,.7027,.732271,.739914,.645439,.697452,.687424,.707471,.612042,.66501,.557653,.621116,.494676,.570067,.440286,.564819,.520439,.546212,.585324,.556231,.607271,.547643,.662615,.593922,.772347,.62875,.837233,.661193,.767576,.591059,.647347,.623979,.617767,.653559,.670248,.580086,.529981,.69125,.724637,.547643,.662615,.593922,.772347,.62875,.837233,.661193,.767576,.591059,.647347,.623979,.617767,.653559,.670248,.580086,.529981,.69125,.724637],eye:[73,183,156]},{vertices:[249,240,0,292,298,0,295,410,0,207,565,0,268,410,0,222,347,0,198,380,0,170,502,0,164,389,0,125,499,0,116,413,0,88,590,0,67,587,0,52,474,0,-46,477,0,-94,559,0,-85,480,0,-158,474,0,-216,535,0,-204,587,0,-231,587,0,-249,544,0,-249,340,0,-155,334,0,-249,268,0,-249,185,0,-164,249,0,-246,103,0,-134,158,0,-164,88,0,-67,119,0,27,27,0,131,-30,0,155,122,0,204,116,0,185,182,0,231,192,0,198,295,0,240,316,0,161,246,79,94,377,114,36,246,144,-79,353,182,-176,423,144,52,143,143,-49,195,166,-106,249,145,109,52,78,94,474,73,258,359,33,161,246,-62,94,377,-89,36,246,-112,-79,353,-142,-176,423,-112,52,143,-112,-49,195,-129,-106,249,-113,109,52,-61,94,474,-57,258,359,-26],triangles:[2,4,49,1,2,49,49,38,1,38,0,1,6,37,5,4,2,3,38,49,5,5,37,38,10,40,8,7,8,6,37,6,8,8,40,37,40,39,37,39,35,36,35,33,34,44,41,45,15,16,14,16,42,14,13,14,42,42,46,41,45,41,46,46,28,45,28,30,45,44,45,30,31,44,30,18,20,21,20,18,19,43,17,18,18,21,43,21,22,43,23,43,22,26,23,24,24,25,26,17,43,16,42,16,43,43,23,42,46,42,23,23,26,46,28,46,26,30,28,29,48,12,13,10,48,13,40,10,13,13,42,40,42,41,40,39,40,41,41,44,39,35,39,44,33,35,44,47,33,44,44,31,47,32,47,31,49,4,5,9,10,8,11,12,48,48,10,11,28,26,27,33,47,32,37,39,36,60,4,2,60,2,1,1,38,60,5,60,38,8,51,10,37,51,8,37,50,51,36,35,50,56,52,55,14,53,16,53,14,13,52,57,53,57,52,56,56,28,57,56,30,28,30,56,55,30,55,31,18,17,54,54,21,18,54,22,21,22,54,23,16,54,17,54,16,53,53,23,54,23,53,57,57,26,23,26,57,28,13,12,59,13,59,10,13,10,51,51,53,13,51,52,53,52,51,50,50,55,52,55,50,35,55,35,33,55,33,58,58,31,55,31,58,32,5,4,60,59,12,11,11,10,59,32,58,33,36,50,37],uv:[.792615,.709868,.774934,.757566,.773701,.849671,.809885,.977138,.784803,.849671,.803717,.797862,.813586,.825,.825099,.925329,.827566,.832401,.843602,.922862,.847303,.852138,.858816,.997697,.867451,.99523,.873618,.902303,.913914,.90477,.933651,.972204,.929951,.907237,.959967,.902303,.983816,.952467,.978882,.99523,.989984,.99523,.997385,.959868,.997385,.792105,.958734,.787171,.997385,.732895,.997385,.664638,.962434,.71727,.996151,.597204,.950099,.642434,.962434,.584868,.922549,.610362,.883898,.534704,.841135,.487829,.831266,.612829,.811118,.607895,.818931,.662171,.800016,.670395,.813586,.755099,.796316,.772368,.828799,.714803,.856349,.822533,.880197,.714803,.927484,.802796,.967368,.860362,.873618,.630099,.915148,.672862,.938586,.71727,.850181,.555263,.856349,.902303,.788914,.80773,.828799,.714803,.856349,.822533,.880197,.714803,.927484,.802796,.967368,.860362,.873618,.630099,.915148,.672862,.938586,.71727,.850181,.555263,.856349,.902303,.788914,.80773],eye:[49,234,162]},{vertices:[280,58,0,269,187,0,237,257,0,272,225,0,187,327,0,91,388,0,3,394,0,-91,362,0,-152,298,0,-190,199,0,-149,105,0,-88,73,0,-29,-76,0,-44,44,0,38,18,0,131,-20,0,152,-12,0,166,58,0,181,88,0,172,102,0,184,137,0,175,166,0,196,193,0,181,263,0,228,210,0,248,111,0,251,196,0,166,274,74,91,231,114,-6,315,148,-53,175,151,-126,166,135,70,126,133,123,61,85,-23,73,103,-111,272,117,166,274,-58,91,231,-89,-6,315,-115,-53,175,-118,-126,166,-105,70,126,-104,123,61,-66,-23,73,-80,-111,272,-91],triangles:[4,2,3,20,21,19,19,17,18,27,23,4,2,4,23,24,2,23,6,29,5,28,5,29,34,14,32,33,32,14,8,9,35,31,35,9,9,10,31,8,35,7,35,31,30,11,30,31,31,10,11,29,6,7,7,35,29,35,30,29,28,29,30,32,28,30,34,32,30,30,11,34,11,13,34,14,34,13,13,11,12,27,4,5,5,28,27,23,27,28,22,23,28,21,22,28,28,32,21,19,21,32,32,33,19,17,19,33,16,17,33,15,16,33,33,14,15,2,24,26,26,1,2,26,24,25,1,26,0,4,23,36,5,38,6,38,5,37,41,14,43,14,41,42,44,9,8,9,44,40,40,10,9,7,44,8,39,40,44,40,39,11,11,10,40,7,6,38,38,44,7,38,39,44,39,38,37,39,37,41,39,41,43,43,11,39,43,13,11,13,43,14,5,4,36,36,37,5,37,36,23,37,23,22,37,22,21,21,41,37,41,21,19,19,42,41,42,19,17,42,17,16,42,16,15,15,14,42],uv:[.016849,.644658,.023128,.755103,.041393,.815034,.021416,.787637,.069932,.874966,.124726,.927192,.174954,.932329,.228607,.904932,.263425,.850137,.285114,.765377,.261712,.684897,.226895,.6575,.193219,.529932,.201781,.632671,.154977,.610411,.101895,.577877,.089909,.584726,.081918,.644658,.073356,.670342,.078493,.682329,.071644,.712295,.076781,.737123,.064795,.76024,.073356,.820171,.04653,.774795,.035114,.690034,.033402,.762808,.081918,.829589,.124726,.792774,.180091,.864692,.206918,.744829,.248584,.737123,.136712,.702877,.106461,.647226,.189795,.6575,.240023,.827877,.081918,.829589,.124726,.792774,.180091,.864692,.206918,.744829,.248584,.737123,.136712,.702877,.106461,.647226,.189795,.6575,.240023,.827877],eye:[67,225,132]},{vertices:[242,263,0,201,315,0,173,381,0,86,439,0,17,453,0,-52,446,0,-163,391,0,-208,332,0,-225,239,0,-197,173,0,-114,135,0,-86,42,0,10,24,0,118,-24,0,201,-7,0,225,42,0,221,125,0,239,173,0,218,208,0,145,308,103,3,356,141,-131,249,166,66,225,164,-31,149,158,156,183,99,118,55,124,-86,284,159,145,308,-80,3,356,-110,-131,249,-129,66,225,-128,-31,149,-123,156,183,-77,118,55,-97,-86,284,-124],triangles:[1,18,0,3,19,2,25,13,14,2,19,1,18,1,19,19,24,18,17,18,24,16,17,24,24,25,16,15,16,25,25,14,15,5,26,20,5,20,4,20,26,22,26,23,22,7,8,21,8,9,21,10,21,9,26,5,6,6,7,26,7,21,26,23,26,21,21,10,23,10,11,23,12,23,11,4,20,3,19,3,20,20,22,19,24,19,22,25,24,22,22,23,25,23,12,25,13,25,12,2,27,3,14,13,33,1,27,2,27,1,18,18,32,27,32,18,17,32,17,16,16,33,32,33,16,15,15,14,33,28,34,5,4,28,5,30,34,28,30,31,34,29,8,7,29,9,8,9,29,10,6,5,34,34,7,6,34,29,7,29,34,31,31,10,29,31,11,10,11,31,12,3,28,4,28,3,27,27,30,28,30,27,32,30,32,33,33,31,30,33,12,31,12,33,13],uv:[.39343,.790029,.413179,.827601,.426667,.875289,.468574,.917197,.501811,.927312,.535048,.922254,.588516,.882514,.610193,.839884,.618382,.772688,.604894,.725,.564913,.697543,.551426,.630347,.505183,.617341,.45316,.582659,.413179,.594942,.401618,.630347,.403545,.690318,.394875,.725,.40499,.750289,.440154,.822543,.508555,.857225,.573102,.779913,.478208,.762572,.524933,.707659,.434855,.732225,.45316,.63974,.551426,.805202,.440154,.822543,.508555,.857225,.573102,.779913,.478208,.762572,.524933,.707659,.434855,.732225,.45316,.63974,.551426,.805202],eye:[69,294,148]},{vertices:[275,115,0,256,230,0,230,284,0,185,343,0,247,312,0,163,382,0,84,357,0,3,385,0,-73,374,0,-112,441,0,-205,447,0,-244,410,0,-244,320,0,-188,281,0,-225,188,0,-214,84,0,-177,62,0,-228,-34,0,-129,56,0,-90,87,0,-42,39,0,48,14,0,129,-17,0,152,-3,0,166,65,0,180,126,0,171,149,0,200,171,0,191,233,0,219,211,0,211,104,0,239,171,0,214,25,0,253,98,0,244,208,0,126,278,115,90,205,128,6,250,161,-110,222,156,-152,371,86,-96,157,151,45,121,140,129,51,69,-17,90,117,202,275,74,126,278,-90,90,205,-100,6,250,-126,-110,222,-122,-152,371,-67,-96,157,-118,45,121,-109,129,51,-54,-17,90,-91,202,275,-58],triangles:[0,1,34,2,44,1,34,1,29,29,31,34,27,28,26,23,24,42,42,22,23,25,26,42,42,24,25,5,3,4,44,2,3,3,35,44,35,28,44,1,44,28,29,1,28,37,41,36,40,19,43,20,43,19,37,6,7,7,8,37,41,37,40,40,43,41,21,41,43,43,20,21,39,13,38,39,9,10,10,11,39,11,12,39,13,39,12,38,13,14,18,16,17,9,39,8,39,38,8,37,8,38,40,37,38,38,14,40,14,15,40,15,16,40,16,18,40,19,40,18,3,5,6,35,3,6,6,37,35,37,36,35,28,35,36,26,28,36,36,41,26,42,26,41,41,21,42,22,42,21,31,29,30,33,31,32,34,31,33,1,54,2,52,24,23,23,22,52,52,26,25,25,24,52,3,2,54,54,45,3,54,28,45,28,54,1,46,51,47,53,19,50,19,53,20,7,6,47,47,8,7,50,47,51,51,53,50,53,51,21,21,20,53,48,13,49,10,9,49,49,11,10,49,12,11,12,49,13,14,13,48,8,49,9,8,48,49,48,8,47,48,47,50,50,14,48,50,15,14,50,16,15,50,18,16,18,50,19,6,3,45,45,47,6,45,46,47,46,45,28,46,28,26,26,51,46,51,26,52,52,21,51,21,52,22],uv:[.688559,.699813,.699828,.802126,.715249,.850169,.74194,.90266,.705166,.87508,.754988,.937358,.801845,.915116,.849887,.940027,.894964,.93024,.918096,.989849,.973256,.995187,.996388,.962269,.996388,.882198,.963173,.8475,.985119,.76476,.978594,.672233,.956649,.65266,.986898,.567251,.928179,.647322,.905047,.674902,.876578,.632198,.823197,.609956,.775154,.582375,.761512,.594831,.753209,.655329,.744905,.7096,.750243,.730062,.733043,.749635,.738381,.804795,.721773,.785222,.726518,.690027,.709911,.749635,.724739,.619742,.701607,.684689,.706945,.782553,.776934,.844831,.798286,.779884,.848108,.81992,.91691,.795009,.941821,.927571,.908606,.73718,.824976,.705151,.775154,.642874,.86175,.677571,.731856,.842162,.776934,.844831,.798286,.779884,.848108,.81992,.91691,.795009,.941821,.927571,.908606,.73718,.824976,.705151,.775154,.642874,.86175,.677571,.731856,.842162],eye:[73,211,148]}],pv={5:{tail:[[0xc30e28,[-55,-569,-381,-52,-569,-382,-50,-569,-384,-49,-569,-388,-50,-569,-392,-52,-569,-394,-55,-569,-395,-58,-569,-394,-60,-569,-392,-61,-569,-388,-60,-569,-384,-58,-569,-382,-26,-439,-267,0,-439,-273,20,-439,-290,27,-439,-313,20,-439,-336,0,-439,-353,-26,-439,-359,-52,-439,-353,-72,-439,-336,-79,-439,-313,-72,-439,-290,-52,-439,-273,0,-193,-206,39,-193,-217,68,-193,-248,78,-193,-289,68,-193,-330,39,-193,-361,0,-193,-372,-39,-193,-361,-68,-193,-330,-78,-193,-289,-68,-193,-248,-39,-193,-217,0,0,-120,46,0,-135,80,0,-175,92,0,-230,80,0,-285,46,0,-325,0,0,-340,-46,0,-325,-80,0,-285,-92,0,-230,-80,0,-175,-46,0,-135,0,85,-48,50,85,-63,87,85,-104,101,85,-160,87,85,-216,50,85,-257,0,85,-272,-50,85,-257,-87,85,-216,-101,85,-160,-87,85,-104,-50,85,-63,0,144,-11,41,144,-23,71,144,-54,82,144,-98,71,144,-142,41,144,-173,0,144,-185,-41,144,-173,-71,144,-142,-82,144,-98,-71,144,-54,-41,144,-23,0,157,-50,19,157,-55,33,157,-67,38,157,-84,33,157,-101,19,157,-113,0,157,-118,-19,157,-113,-33,157,-101,-38,157,-84,-33,157,-67,-19,157,-55],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,48,47,48,59,36,37,49,36,49,48,37,38,50,37,50,49,38,39,51,38,51,50,39,40,52,39,52,51,40,41,53,40,53,52,41,42,54,41,54,53,42,43,55,42,55,54,43,44,56,43,56,55,44,45,57,44,57,56,45,46,58,45,58,57,46,47,59,46,59,58,59,48,60,59,60,71,48,49,61,48,61,60,49,50,62,49,62,61,50,51,63,50,63,62,51,52,64,51,64,63,52,53,65,52,65,64,53,54,66,53,66,65,54,55,67,54,67,66,55,56,68,55,68,67,56,57,69,56,69,68,57,58,70,57,70,69,58,59,71,58,71,70,71,60,72,71,72,83,60,61,73,60,73,72,61,62,74,61,74,73,62,63,75,62,75,74,63,64,76,63,76,75,64,65,77,64,77,76,65,66,78,65,78,77,66,67,79,66,79,78,67,68,80,67,80,79,68,69,81,68,81,80,69,70,82,69,82,81,70,71,83,70,83,82,83,72,73,73,74,75,75,76,77,77,78,79,79,80,81,81,82,83,83,73,75,75,77,79,79,81,83,75,79,83]],[0xc30e28,[0,27,19,0,137,-5,-45,19,2,-63,126,-28,-63,0,-38,-89,99,-85,-45,-19,-78,-63,72,-142,0,-27,-95,0,61,-165,45,-19,-78,63,72,-142,63,0,-38,89,99,-85,45,19,2,63,126,-28],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]],[0xff4343,[-62,69,-138,-72,-205,-257,-38,71,-148,-64,-204,-260,-27,79,-171,-61,-201,-267,-37,87,-194,-64,-199,-274,-62,91,-204,-72,-197,-277,-86,89,-194,-80,-198,-274,-97,81,-171,-83,-201,-267,-87,73,-148,-80,-203,-260],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]],[0xff4343,[-48,-160,-270,-57,-463,-363,-22,-159,-280,-56,-463,-363,-11,-154,-306,-56,-463,-364,-22,-149,-332,-56,-463,-365,-48,-146,-342,-57,-463,-365,-74,-147,-332,-58,-463,-365,-85,-152,-306,-58,-463,-364,-74,-157,-280,-58,-463,-363],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]],[0xffbf27,[19,28,56,34,48,32,39,56,0,34,48,-32,19,28,-56,31,11,56,54,18,32,63,21,0,54,18,-32,31,11,-56,31,-11,56,54,-18,32,63,-21,0,54,-18,-32,31,-11,-56,19,-28,56,34,-48,32,39,-56,0,34,-48,-32,19,-28,-56,0,-35,56,0,-60,32,0,-69,0,0,-60,-32,0,-35,-56,-19,-28,56,-34,-48,32,-39,-56,0,-34,-48,-32,-19,-28,-56,0,0,65,-31,-11,56,-54,-18,32,-63,-21,0,-54,-18,-32,-31,-11,-56,0,0,-65,-31,11,56,-54,18,32,-63,21,0,-54,18,-32,-31,11,-56,-19,28,56,-34,48,32,-39,56,0,-34,48,-32,-19,28,-56,0,35,56,0,60,32,0,69,0,0,60,-32,0,35,-56],[51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48]]],torso:[[0xffc39c,[0,674,142,96,674,123,166,674,71,192,674,0,166,674,-71,96,674,-123,0,674,-142,-96,674,-123,-166,674,-71,-192,674,0,-166,674,71,-96,674,123,0,760,130,92,760,113,160,760,65,185,760,0,160,760,-65,92,760,-113,0,760,-130,-92,760,-113,-160,760,-65,-185,760,0,-160,760,65,-92,760,113,0,836,109,62,836,94,107,836,54,124,836,0,107,836,-54,62,836,-94,0,836,-109,-62,836,-94,-107,836,-54,-124,836,0,-107,836,54,-62,836,94,0,938,122,50,938,109,87,938,73,100,938,24,87,938,-25,50,938,-61,0,938,-74,-50,938,-61,-87,938,-25,-100,938,24,-87,938,73,-50,938,109,0,1012,132,55,1012,118,95,1012,80,110,1012,29,95,1012,-22,55,1012,-60,0,1012,-74,-55,1012,-60,-95,1012,-22,-110,1012,29,-95,1012,80,-55,1012,118],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,48,47,48,59,36,37,49,36,49,48,37,38,50,37,50,49,38,39,51,38,51,50,39,40,52,39,52,51,40,41,53,40,53,52,41,42,54,41,54,53,42,43,55,42,55,54,43,44,56,43,56,55,44,45,57,44,57,56,45,46,58,45,58,57,46,47,59,46,59,58,59,48,49,49,50,51,51,52,53,53,54,55,55,56,57,57,58,59,59,49,51,51,53,55,55,57,59,51,55,59]],[0xf6f5ec,[0,-97,197,154,-97,171,267,-97,98,308,-97,0,267,-97,-98,154,-97,-171,0,-97,-197,-154,-97,-171,-267,-97,-98,-308,-97,0,-267,-97,98,-154,-97,171,0,-27,193,147,-27,167,255,-27,96,294,-27,0,255,-27,-96,147,-27,-167,0,-27,-193,-147,-27,-167,-255,-27,-96,-294,-27,0,-255,-27,96,-147,-27,167,0,124,151,106,124,131,183,124,76,211,124,0,183,124,-76,106,124,-131,0,124,-151,-106,124,-131,-183,124,-76,-211,124,0,-183,124,76,-106,124,131,0,211,147,96,211,127,165,211,74,191,211,0,165,211,-74,96,211,-127,0,211,-147,-96,211,-127,-165,211,-74,-191,211,0,-165,211,74,-96,211,127,0,247,158,106,247,137,183,247,79,211,247,0,183,247,-79,106,247,-137,0,247,-158,-106,247,-137,-183,247,-79,-211,247,0,-183,247,79,-106,247,137,0,277,153,100,277,133,173,277,76,200,277,0,173,277,-76,100,277,-133,0,277,-153,-100,277,-133,-173,277,-76,-200,277,0,-173,277,76,-100,277,133,0,409,177,128,409,153,221,409,88,255,409,0,221,409,-88,128,409,-153,0,409,-177,-128,409,-153,-221,409,-88,-255,409,0,-221,409,88,-128,409,153,0,541,218,151,541,189,262,541,109,302,541,0,262,541,-109,151,541,-189,0,541,-218,-151,541,-189,-262,541,-109,-302,541,0,-262,541,109,-151,541,189,0,616,211,161,616,183,279,616,106,322,616,0,279,616,-106,161,616,-183,0,616,-211,-161,616,-183,-279,616,-106,-322,616,0,-279,616,106,-161,616,183,0,714,161,164,714,139,283,714,80,327,714,0,283,714,-80,164,714,-139,0,714,-161,-164,714,-139,-283,714,-80,-327,714,0,-283,714,80,-164,714,139,0,777,129,112,777,112,194,777,64,224,777,0,194,777,-64,112,777,-112,0,777,-129,-112,777,-112,-194,777,-64,-224,777,0,-194,777,64,-112,777,112,0,822,114,66,822,99,114,822,57,132,822,0,114,822,-57,66,822,-99,0,822,-114,-66,822,-99,-114,822,-57,-132,822,0,-114,822,57,-66,822,99],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,48,47,48,59,36,37,49,36,49,48,37,38,50,37,50,49,38,39,51,38,51,50,39,40,52,39,52,51,40,41,53,40,53,52,41,42,54,41,54,53,42,43,55,42,55,54,43,44,56,43,56,55,44,45,57,44,57,56,45,46,58,45,58,57,46,47,59,46,59,58,59,48,60,59,60,71,48,49,61,48,61,60,49,50,62,49,62,61,50,51,63,50,63,62,51,52,64,51,64,63,52,53,65,52,65,64,53,54,66,53,66,65,54,55,67,54,67,66,55,56,68,55,68,67,56,57,69,56,69,68,57,58,70,57,70,69,58,59,71,58,71,70,71,60,72,71,72,83,60,61,73,60,73,72,61,62,74,61,74,73,62,63,75,62,75,74,63,64,76,63,76,75,64,65,77,64,77,76,65,66,78,65,78,77,66,67,79,66,79,78,67,68,80,67,80,79,68,69,81,68,81,80,69,70,82,69,82,81,70,71,83,70,83,82,83,72,84,83,84,95,72,73,85,72,85,84,73,74,86,73,86,85,74,75,87,74,87,86,75,76,88,75,88,87,76,77,89,76,89,88,77,78,90,77,90,89,78,79,91,78,91,90,79,80,92,79,92,91,80,81,93,80,93,92,81,82,94,81,94,93,82,83,95,82,95,94,95,84,96,95,96,107,84,85,97,84,97,96,85,86,98,85,98,97,86,87,99,86,99,98,87,88,100,87,100,99,88,89,101,88,101,100,89,90,102,89,102,101,90,91,103,90,103,102,91,92,104,91,104,103,92,93,105,92,105,104,93,94,106,93,106,105,94,95,107,94,107,106,107,96,108,107,108,119,96,97,109,96,109,108,97,98,110,97,110,109,98,99,111,98,111,110,99,100,112,99,112,111,100,101,113,100,113,112,101,102,114,101,114,113,102,103,115,102,115,114,103,104,116,103,116,115,104,105,117,104,117,116,105,106,118,105,118,117,106,107,119,106,119,118,119,108,120,119,120,131,108,109,121,108,121,120,109,110,122,109,122,121,110,111,123,110,123,122,111,112,124,111,124,123,112,113,125,112,125,124,113,114,126,113,126,125,114,115,127,114,127,126,115,116,128,115,128,127,116,117,129,116,129,128,117,118,130,117,130,129,118,119,131,118,131,130,131,120,132,131,132,143,120,121,133,120,133,132,121,122,134,121,134,133,122,123,135,122,135,134,123,124,136,123,136,135,124,125,137,124,137,136,125,126,138,125,138,137,126,127,139,126,139,138,127,128,140,127,140,139,128,129,141,128,141,140,129,130,142,129,142,141,130,131,143,130,143,142,143,132,133,133,134,135,135,136,137,137,138,139,139,140,141,141,142,143,143,133,135,135,137,139,139,141,143,135,139,143]],[1052443,[-4,485,205,4,485,205,4,485,214,-4,485,214,-70,614,213,70,614,213,70,614,222,-70,614,222,-115,728,157,115,728,157,115,728,166,-115,728,166,-121,818,110,121,818,110,121,818,119,-121,818,119],[0,1,2,0,2,3,3,7,4,3,4,0,0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,7,11,8,7,8,4,4,8,9,4,9,5,5,9,10,5,10,6,6,10,11,6,11,7,11,15,12,11,12,8,8,12,13,8,13,9,9,13,14,9,14,10,10,14,15,10,15,11,12,15,14,12,14,13]],[0xffc39c,[-4,645,211,4,645,211,4,645,220,-4,645,220,-59,731,166,59,731,166,59,731,175,-59,731,175,-93,815,121,93,815,121,93,815,130,-93,815,130],[0,1,2,0,2,3,3,7,4,3,4,0,0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,7,11,8,7,8,4,4,8,9,4,9,5,5,9,10,5,10,6,6,10,11,6,11,7,8,11,10,8,10,9]],[1052443,[4,417,187,72,417,187,72,417,196,4,417,196,-57,527,225,11,527,225,11,527,234,-57,527,234,-98,618,223,-30,618,223,-30,618,232,-98,618,232,-145,730,166,-77,730,166,-77,730,175,-145,730,175,-159,822,114,-91,822,114,-91,822,123,-159,822,123],[0,1,2,0,2,3,3,7,4,3,4,0,0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,7,11,8,7,8,4,4,8,9,4,9,5,5,9,10,5,10,6,6,10,11,6,11,7,11,15,12,11,12,8,8,12,13,8,13,9,9,13,14,9,14,10,10,14,15,10,15,11,15,19,16,15,16,12,12,16,17,12,17,13,13,17,18,13,18,14,14,18,19,14,19,15,16,19,18,16,18,17]],[5331061,[10,417,191,20,417,191,20,417,200,10,417,200,-51,527,229,-41,527,229,-41,527,238,-51,527,238,-92,618,227,-82,618,227,-82,618,236,-92,618,236,-139,730,170,-129,730,170,-129,730,179,-139,730,179,-153,822,118,-143,822,118,-143,822,127,-153,822,127],[0,1,2,0,2,3,3,7,4,3,4,0,0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,7,11,8,7,8,4,4,8,9,4,9,5,5,9,10,5,10,6,6,10,11,6,11,7,11,15,12,11,12,8,8,12,13,8,13,9,9,13,14,9,14,10,10,14,15,10,15,11,15,19,16,15,16,12,12,16,17,12,17,13,13,17,18,13,18,14,14,18,19,14,19,15,16,19,18,16,18,17]],[0xb7bdce,[-96,167,136,-88,167,136,-88,167,145,-96,167,145,-209,331,87,-173,331,87,-173,331,96,-209,331,96,-275,516,69,-271,516,69,-271,516,78,-275,516,78],[0,1,2,0,2,3,3,7,4,3,4,0,0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,7,11,8,7,8,4,4,8,9,4,9,5,5,9,10,5,10,6,6,10,11,6,11,7,8,11,10,8,10,9]],[0xb7bdce,[-50,254,160,-187,307,82,-52,246,157,-188,305,81,-50,242,150,-187,304,79,-46,244,143,-186,305,77,-42,250,140,-185,307,76,-40,258,143,-184,309,77,-42,262,150,-185,310,79,-46,260,157,-186,309,81],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[1052443,[-11,527,219,57,527,219,57,527,228,-11,527,228,30,618,217,98,618,217,98,618,226,30,618,226,77,730,160,145,730,160,145,730,169,77,730,169,91,822,108,159,822,108,159,822,117,91,822,117],[0,1,2,0,2,3,3,7,4,3,4,0,0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,7,11,8,7,8,4,4,8,9,4,9,5,5,9,10,5,10,6,6,10,11,6,11,7,11,15,12,11,12,8,8,12,13,8,13,9,9,13,14,9,14,10,10,14,15,10,15,11,12,15,14,12,14,13]],[5331061,[41,527,229,51,527,229,51,527,238,41,527,238,82,618,227,92,618,227,92,618,236,82,618,236,129,730,170,139,730,170,139,730,179,129,730,179,143,822,118,153,822,118,153,822,127,143,822,127],[0,1,2,0,2,3,3,7,4,3,4,0,0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,7,11,8,7,8,4,4,8,9,4,9,5,5,9,10,5,10,6,6,10,11,6,11,7,11,15,12,11,12,8,8,12,13,8,13,9,9,13,14,9,14,10,10,14,15,10,15,11,12,15,14,12,14,13]],[0xb7bdce,[88,167,136,96,167,136,96,167,145,88,167,145,173,331,87,209,331,87,209,331,96,173,331,96,271,516,69,275,516,69,275,516,78,271,516,78],[0,1,2,0,2,3,3,7,4,3,4,0,0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,7,11,8,7,8,4,4,8,9,4,9,5,5,9,10,5,10,6,6,10,11,6,11,7,8,11,10,8,10,9]],[0xb7bdce,[50,254,160,187,307,82,46,260,157,186,309,81,42,262,150,185,310,79,40,258,143,184,309,77,42,250,140,185,307,76,46,244,143,186,305,77,50,242,150,187,304,79,52,246,157,188,305,81],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xc0c5d5,[152,130,99,178,130,99,178,130,108,152,130,108,97,287,137,123,287,137,123,287,146,97,287,146,31,418,178,45,418,178,45,418,187,31,418,187],[0,1,2,0,2,3,3,7,4,3,4,0,0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,7,11,8,7,8,4,4,8,9,4,9,5,5,9,10,5,10,6,6,10,11,6,11,7,8,11,10,8,10,9]]],hip:[[1712178,[0,-145,105,81,-145,91,140,-145,52,162,-145,0,140,-145,-52,81,-145,-91,0,-145,-105,-81,-145,-91,-140,-145,-52,-162,-145,0,-140,-145,52,-81,-145,91,0,-85,161,122,-85,139,211,-85,80,244,-85,0,211,-85,-80,122,-85,-139,0,-85,-161,-122,-85,-139,-211,-85,-80,-244,-85,0,-211,-85,80,-122,-85,139,0,-20,183,134,-20,158,233,-20,92,269,-20,0,233,-20,-92,134,-20,-158,0,-20,-183,-134,-20,-158,-233,-20,-92,-269,-20,0,-233,-20,92,-134,-20,158,0,99,155,106,99,134,184,99,78,213,99,0,184,99,-78,106,99,-134,0,99,-155,-106,99,-134,-184,99,-78,-213,99,0,-184,99,78,-106,99,134],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,37,37,38,39,39,40,41,41,42,43,43,44,45,45,46,47,47,37,39,39,41,43,43,45,47,39,43,47]],[0xfe2029,[0,24,210,138,24,182,240,24,105,277,24,0,240,24,-105,138,24,-182,0,24,-210,-138,24,-182,-240,24,-105,-277,24,0,-240,24,105,-138,24,182,0,69,201,130,69,174,226,69,100,261,69,0,226,69,-100,130,69,-174,0,69,-201,-130,69,-174,-226,69,-100,-261,69,0,-226,69,100,-130,69,174,0,84,209,134,84,181,231,84,104,267,84,0,231,84,-104,134,84,-181,0,84,-209,-134,84,-181,-231,84,-104,-267,84,0,-231,84,104,-134,84,181,0,151,187,123,151,162,213,151,94,246,151,0,213,151,-94,123,151,-162,0,151,-187,-123,151,-162,-213,151,-94,-246,151,0,-213,151,94,-123,151,162],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,37,37,38,39,39,40,41,41,42,43,43,44,45,45,46,47,47,37,39,39,41,43,43,45,47,39,43,47]],[0xa40d23,[0,62,209,134,62,181,231,62,104,267,62,0,231,62,-104,134,62,-181,0,62,-209,-134,62,-181,-231,62,-104,-267,62,0,-231,62,104,-134,62,181,0,79,210,134,79,182,233,79,105,269,79,0,233,79,-105,134,79,-182,0,79,-210,-134,79,-182,-233,79,-105,-269,79,0,-233,79,105,-134,79,182],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,13,15,15,17,19,19,21,23,15,19,23]],[0xfe2029,[9,110,261,15,131,240,18,139,211,15,131,182,9,110,161,26,104,261,45,120,240,52,126,211,45,120,182,26,104,161,33,89,261,57,94,240,66,96,211,57,94,182,33,89,161,28,71,261,48,63,240,56,60,211,48,63,182,28,71,161,12,58,261,20,40,240,23,33,211,20,40,182,12,58,161,-9,54,261,-15,33,240,-18,25,211,-15,33,182,-9,54,161,0,82,269,-26,60,261,-45,44,240,-52,38,211,-45,44,182,-26,60,161,0,82,153,-33,75,261,-57,70,240,-66,68,211,-57,70,182,-33,75,161,-28,93,261,-48,101,240,-56,104,211,-48,101,182,-28,93,161,-12,106,261,-20,124,240,-23,131,211,-20,124,182,-12,106,161],[36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47]],[0xfe2029,[-163,-211,237,-91,-211,237,-91,-211,246,-163,-211,246,-119,-24,248,-45,-24,248,-45,-24,257,-119,-24,257,-60,78,216,6,78,216,6,78,225,-60,78,225],[0,1,2,0,2,3,3,7,4,3,4,0,0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,7,11,8,7,8,4,4,8,9,4,9,5,5,9,10,5,10,6,6,10,11,6,11,7,8,11,10,8,10,9]],[0xa40d23,[-126,-195,255,-159,-195,255,-126,-201,253,-159,-201,253,-126,-203,247,-159,-203,247,-126,-201,241,-159,-201,241,-126,-195,239,-159,-195,239,-126,-189,241,-159,-189,241,-126,-187,247,-159,-187,247,-126,-189,253,-159,-189,253],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]],[0xfe2029,[91,-142,237,163,-142,237,163,-142,246,91,-142,246,45,-24,248,119,-24,248,119,-24,257,45,-24,257,-6,78,216,60,78,216,60,78,225,-6,78,225],[0,1,2,0,2,3,3,7,4,3,4,0,0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,7,11,8,7,8,4,4,8,9,4,9,5,5,9,10,5,10,6,6,10,11,6,11,7,8,11,10,8,10,9]],[0xa40d23,[126,-126,255,159,-126,255,126,-120,253,159,-120,253,126,-118,247,159,-118,247,126,-120,241,159,-120,241,126,-126,239,159,-126,239,126,-132,241,159,-132,241,126,-134,247,159,-134,247,126,-132,253,159,-132,253],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]]],arm:[[0xf6f5ec,[0,-478,117,60,-478,101,103,-478,58,119,-478,0,103,-478,-58,60,-478,-101,0,-478,-117,-60,-478,-101,-103,-478,-58,-119,-478,0,-103,-478,58,-60,-478,101,0,-438,137,66,-438,119,114,-438,68,132,-438,0,114,-438,-68,66,-438,-119,0,-438,-137,-66,-438,-119,-114,-438,-68,-132,-438,0,-114,-438,68,-66,-438,119,0,-389,119,57,-389,103,99,-389,60,114,-389,0,99,-389,-60,57,-389,-103,0,-389,-119,-57,-389,-103,-99,-389,-60,-114,-389,0,-99,-389,60,-57,-389,103,0,-365,138,71,-365,120,123,-365,69,142,-365,0,123,-365,-69,71,-365,-120,0,-365,-138,-71,-365,-120,-123,-365,-69,-142,-365,0,-123,-365,69,-71,-365,120,0,-321,128,64,-321,111,112,-321,64,129,-321,0,112,-321,-64,64,-321,-111,0,-321,-128,-64,-321,-111,-112,-321,-64,-129,-321,0,-112,-321,64,-64,-321,111,0,-298,146,74,-298,126,127,-298,73,147,-298,0,127,-298,-73,74,-298,-126,0,-298,-146,-74,-298,-126,-127,-298,-73,-147,-298,0,-127,-298,73,-74,-298,126,0,-136,130,70,-136,113,120,-136,65,139,-136,0,120,-136,-65,70,-136,-113,0,-136,-130,-70,-136,-113,-120,-136,-65,-139,-136,0,-120,-136,65,-70,-136,113,0,-28,152,76,-28,132,133,-28,76,153,-28,0,133,-28,-76,76,-28,-132,0,-28,-152,-76,-28,-132,-133,-28,-76,-153,-28,0,-133,-28,76,-76,-28,132,0,64,130,67,64,113,116,64,65,134,64,0,116,64,-65,67,64,-113,0,64,-130,-67,64,-113,-116,64,-65,-134,64,0,-116,64,65,-67,64,113,0,123,84,37,123,73,64,123,42,74,123,0,64,123,-42,37,123,-73,0,123,-84,-37,123,-73,-64,123,-42,-74,123,0,-64,123,42,-37,123,73,0,138,40,18,138,35,30,138,20,35,138,0,30,138,-20,18,138,-35,0,138,-40,-18,138,-35,-30,138,-20,-35,138,0,-30,138,20,-18,138,35],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,48,47,48,59,36,37,49,36,49,48,37,38,50,37,50,49,38,39,51,38,51,50,39,40,52,39,52,51,40,41,53,40,53,52,41,42,54,41,54,53,42,43,55,42,55,54,43,44,56,43,56,55,44,45,57,44,57,56,45,46,58,45,58,57,46,47,59,46,59,58,59,48,60,59,60,71,48,49,61,48,61,60,49,50,62,49,62,61,50,51,63,50,63,62,51,52,64,51,64,63,52,53,65,52,65,64,53,54,66,53,66,65,54,55,67,54,67,66,55,56,68,55,68,67,56,57,69,56,69,68,57,58,70,57,70,69,58,59,71,58,71,70,71,60,72,71,72,83,60,61,73,60,73,72,61,62,74,61,74,73,62,63,75,62,75,74,63,64,76,63,76,75,64,65,77,64,77,76,65,66,78,65,78,77,66,67,79,66,79,78,67,68,80,67,80,79,68,69,81,68,81,80,69,70,82,69,82,81,70,71,83,70,83,82,83,72,84,83,84,95,72,73,85,72,85,84,73,74,86,73,86,85,74,75,87,74,87,86,75,76,88,75,88,87,76,77,89,76,89,88,77,78,90,77,90,89,78,79,91,78,91,90,79,80,92,79,92,91,80,81,93,80,93,92,81,82,94,81,94,93,82,83,95,82,95,94,95,84,96,95,96,107,84,85,97,84,97,96,85,86,98,85,98,97,86,87,99,86,99,98,87,88,100,87,100,99,88,89,101,88,101,100,89,90,102,89,102,101,90,91,103,90,103,102,91,92,104,91,104,103,92,93,105,92,105,104,93,94,106,93,106,105,94,95,107,94,107,106,107,96,108,107,108,119,96,97,109,96,109,108,97,98,110,97,110,109,98,99,111,98,111,110,99,100,112,99,112,111,100,101,113,100,113,112,101,102,114,101,114,113,102,103,115,102,115,114,103,104,116,103,116,115,104,105,117,104,117,116,105,106,118,105,118,117,106,107,119,106,119,118,119,108,120,119,120,131,108,109,121,108,121,120,109,110,122,109,122,121,110,111,123,110,123,122,111,112,124,111,124,123,112,113,125,112,125,124,113,114,126,113,126,125,114,115,127,114,127,126,115,116,128,115,128,127,116,117,129,116,129,128,117,118,130,117,130,129,118,119,131,118,131,130,131,120,121,121,122,123,123,124,125,125,126,127,127,128,129,129,130,131,131,121,123,123,125,127,127,129,131,123,127,131]],[1052443,[0,-411,143,72,-411,124,124,-411,72,143,-411,0,124,-411,-72,72,-411,-124,0,-411,-143,-72,-411,-124,-124,-411,-72,-143,-411,0,-124,-411,72,-72,-411,124,0,-383,145,72,-383,126,126,-383,72,145,-383,0,126,-383,-72,72,-383,-126,0,-383,-145,-72,-383,-126,-126,-383,-72,-145,-383,0,-126,-383,72,-72,-383,126],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,13,15,15,17,19,19,21,23,15,19,23]],[1052443,[0,-370,143,72,-370,124,124,-370,72,143,-370,0,124,-370,-72,72,-370,-124,0,-370,-143,-72,-370,-124,-124,-370,-72,-143,-370,0,-124,-370,72,-72,-370,124,0,-342,145,72,-342,126,126,-342,72,145,-342,0,126,-342,-72,72,-342,-126,0,-342,-145,-72,-342,-126,-126,-342,-72,-145,-342,0,-126,-342,72,-72,-342,126],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,13,15,15,17,19,19,21,23,15,19,23]],[0xfe2029,[0,-389,147,74,-389,127,127,-389,74,147,-389,0,127,-389,-74,74,-389,-127,0,-389,-147,-74,-389,-127,-127,-389,-74,-147,-389,0,-127,-389,74,-74,-389,127,0,-370,148,74,-370,128,128,-370,74,148,-370,0,128,-370,-74,74,-370,-128,0,-370,-148,-74,-370,-128,-128,-370,-74,-148,-370,0,-128,-370,74,-74,-370,128],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,13,15,15,17,19,19,21,23,15,19,23]],[0xb7bdce,[-112,-62,96,-32,-296,155,-109,-61,94,-22,-294,150,-107,-61,91,-17,-294,140,-108,-62,88,-20,-297,130,-112,-64,86,-30,-302,125,-115,-65,88,-40,-304,130,-117,-65,91,-45,-304,140,-116,-64,94,-42,-301,150],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xb7bdce,[112,-62,96,32,-296,155,116,-64,94,42,-301,150,117,-65,91,45,-304,140,115,-65,88,40,-304,130,112,-64,86,30,-302,125,108,-62,88,20,-297,130,107,-61,91,17,-294,140,109,-61,94,22,-294,150],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[1052443,[19,-77,149,33,-58,142,38,-51,133,33,-58,124,19,-77,117,30,-93,149,53,-86,142,61,-83,133,53,-86,124,30,-93,117,30,-113,149,53,-120,142,61,-123,133,53,-120,124,30,-113,117,19,-129,149,33,-148,142,38,-155,133,33,-148,124,19,-129,117,0,-135,149,0,-158,142,0,-167,133,0,-158,124,0,-135,117,-19,-129,149,-33,-148,142,-38,-155,133,-33,-148,124,-19,-129,117,0,-103,151,-30,-113,149,-53,-120,142,-61,-123,133,-53,-120,124,-30,-113,117,0,-103,115,-30,-93,149,-53,-86,142,-61,-83,133,-53,-86,124,-30,-93,117,-19,-77,149,-33,-58,142,-38,-51,133,-33,-58,124,-19,-77,117,0,-71,149,0,-48,142,0,-39,133,0,-48,124,0,-71,117],[51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48]],[0xfe2029,[14,-84,158,24,-69,154,28,-64,147,24,-69,140,14,-84,136,23,-96,158,40,-90,154,46,-88,147,40,-90,140,23,-96,136,23,-110,158,40,-116,154,46,-118,147,40,-116,140,23,-110,136,14,-122,158,24,-137,154,28,-142,147,24,-137,140,14,-122,136,0,-127,158,0,-145,154,0,-151,147,0,-145,140,0,-127,136,-14,-122,158,-24,-137,154,-28,-142,147,-24,-137,140,-14,-122,136,0,-103,160,-23,-110,158,-40,-116,154,-46,-118,147,-40,-116,140,-23,-110,136,0,-103,134,-23,-96,158,-40,-90,154,-46,-88,147,-40,-90,140,-23,-96,136,-14,-84,158,-24,-69,154,-28,-64,147,-24,-69,140,-14,-84,136,0,-79,158,0,-61,154,0,-55,147,0,-61,140,0,-79,136],[51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48]],[0xf6f5ec,[-30,-122,167,30,-84,167,-33,-117,164,27,-79,164,-35,-114,158,25,-76,158,-33,-117,152,27,-79,152,-30,-122,149,30,-84,149,-27,-127,152,33,-89,152,-25,-130,158,35,-92,158,-27,-127,164,33,-89,164],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]]],forearm:[[0xffc39c,[0,-425,70,34,-425,61,59,-425,35,68,-425,0,59,-425,-35,34,-425,-61,0,-425,-70,-34,-425,-61,-59,-425,-35,-68,-425,0,-59,-425,35,-34,-425,61,0,-301,76,38,-301,66,65,-301,38,75,-301,0,65,-301,-38,38,-301,-66,0,-301,-76,-38,-301,-66,-65,-301,-38,-75,-301,0,-65,-301,38,-38,-301,66,0,-138,99,52,-138,86,90,-138,50,104,-138,0,90,-138,-50,52,-138,-86,0,-138,-99,-52,-138,-86,-90,-138,-50,-104,-138,0,-90,-138,50,-52,-138,86,0,-53,99,50,-53,86,86,-53,50,99,-53,0,86,-53,-50,50,-53,-86,0,-53,-99,-50,-53,-86,-86,-53,-50,-99,-53,0,-86,-53,50,-50,-53,86,0,65,66,35,65,57,61,65,33,70,65,0,61,65,-33,35,65,-57,0,65,-66,-35,65,-57,-61,65,-33,-70,65,0,-61,65,33,-35,65,57],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,48,47,48,59,36,37,49,36,49,48,37,38,50,37,50,49,38,39,51,38,51,50,39,40,52,39,52,51,40,41,53,40,53,52,41,42,54,41,54,53,42,43,55,42,55,54,43,44,56,43,56,55,44,45,57,44,57,56,45,46,58,45,58,57,46,47,59,46,59,58,59,48,49,49,50,51,51,52,53,53,54,55,55,56,57,57,58,59,59,49,51,51,53,55,55,57,59,51,55,59]],[1052443,[0,-478,94,50,-478,81,86,-478,47,99,-478,0,86,-478,-47,50,-478,-81,0,-478,-94,-50,-478,-81,-86,-478,-47,-99,-478,0,-86,-478,47,-50,-478,81,0,-346,98,47,-346,85,81,-346,49,94,-346,0,81,-346,-49,47,-346,-85,0,-346,-98,-47,-346,-85,-81,-346,-49,-94,-346,0,-81,-346,49,-47,-346,85,0,-209,111,58,-209,96,100,-209,56,115,-209,0,100,-209,-56,58,-209,-96,0,-209,-111,-58,-209,-96,-100,-209,-56,-115,-209,0,-100,-209,56,-58,-209,96],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,25,25,26,27,27,28,29,29,30,31,31,32,33,33,34,35,35,25,27,27,29,31,31,33,35,27,31,35]],[0xfe2029,[0,-373,101,51,-373,88,88,-373,51,101,-373,0,88,-373,-51,51,-373,-88,0,-373,-101,-51,-373,-88,-88,-373,-51,-101,-373,0,-88,-373,51,-51,-373,88,0,-352,104,52,-352,90,90,-352,52,104,-352,0,90,-352,-52,52,-352,-90,0,-352,-104,-52,-352,-90,-90,-352,-52,-104,-352,0,-90,-352,52,-52,-352,90],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,13,15,15,17,19,19,21,23,15,19,23]],[0xfe2029,[0,-332,107,53,-332,93,93,-332,53,107,-332,0,93,-332,-53,53,-332,-93,0,-332,-107,-53,-332,-93,-93,-332,-53,-107,-332,0,-93,-332,53,-53,-332,93,0,-311,110,55,-311,95,95,-311,55,110,-311,0,95,-311,-55,55,-311,-95,0,-311,-110,-55,-311,-95,-95,-311,-55,-110,-311,0,-95,-311,55,-55,-311,95],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,13,15,15,17,19,19,21,23,15,19,23]],[0xfe2029,[0,-240,120,60,-240,104,104,-240,60,120,-240,0,104,-240,-60,60,-240,-104,0,-240,-120,-60,-240,-104,-104,-240,-60,-120,-240,0,-104,-240,60,-60,-240,104,0,-219,123,61,-219,106,106,-219,61,123,-219,0,106,-219,-61,61,-219,-106,0,-219,-123,-61,-219,-106,-106,-219,-61,-123,-219,0,-106,-219,61,-61,-219,106],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,13,15,15,17,19,19,21,23,15,19,23]],[1052443,[29,-454,92,51,-419,53,59,-406,0,51,-419,-53,29,-454,-92,48,-484,92,82,-470,53,95,-465,0,82,-470,-53,48,-484,-92,48,-520,92,82,-534,53,95,-539,0,82,-534,-53,48,-520,-92,29,-550,92,51,-585,53,59,-598,0,51,-585,-53,29,-550,-92,0,-562,92,0,-605,53,0,-621,0,0,-605,-53,0,-562,-92,-29,-550,92,-51,-585,53,-59,-598,0,-51,-585,-53,-29,-550,-92,0,-502,106,-48,-520,92,-82,-534,53,-95,-539,0,-82,-534,-53,-48,-520,-92,0,-502,-106,-48,-484,92,-82,-470,53,-95,-465,0,-82,-470,-53,-48,-484,-92,-29,-454,92,-51,-419,53,-59,-406,0,-51,-419,-53,-29,-454,-92,0,-442,92,0,-399,53,0,-383,0,0,-399,-53,0,-442,-92],[50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,36,51,4,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,19,18,23,19,23,24,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,22,21,26,22,26,27,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47,36,46,51]],[0xfe2029,[-56,-571,-43,43,-566,-43,-57,-551,-51,42,-546,-51,-57,-542,-72,42,-537,-72,-57,-551,-93,42,-546,-93,-56,-571,-101,43,-566,-101,-55,-591,-93,44,-586,-93,-55,-600,-72,44,-595,-72,-55,-591,-51,44,-586,-51],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xfe2029,[-56,-571,5,43,-566,5,-57,-551,-3,42,-546,-3,-57,-542,-24,42,-537,-24,-57,-551,-45,42,-546,-45,-56,-571,-53,43,-566,-53,-55,-591,-45,44,-586,-45,-55,-600,-24,44,-595,-24,-55,-591,-3,44,-586,-3],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xfe2029,[-56,-571,53,43,-566,53,-57,-551,45,42,-546,45,-57,-542,24,42,-537,24,-57,-551,3,42,-546,3,-56,-571,-5,43,-566,-5,-55,-591,3,44,-586,3,-55,-600,24,44,-595,24,-55,-591,45,44,-586,45],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]],[0xfe2029,[-56,-571,101,43,-566,101,-57,-551,93,42,-546,93,-57,-542,72,42,-537,72,-57,-551,51,42,-546,51,-56,-571,43,43,-566,43,-55,-591,51,44,-586,51,-55,-600,72,44,-595,72,-55,-591,93,44,-586,93],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]],[0xfe2029,[97,-478,65,115,-460,44,121,-453,15,115,-460,-14,97,-478,-35,100,-499,65,120,-496,44,127,-495,15,120,-496,-14,100,-499,-35,93,-521,65,107,-535,44,113,-540,15,107,-535,-14,93,-521,-35,78,-536,65,81,-561,44,83,-570,15,81,-561,-14,78,-536,-35,61,-538,65,52,-564,44,49,-574,15,52,-564,-14,61,-538,-35,49,-526,65,31,-544,44,25,-551,15,31,-544,-14,49,-526,-35,73,-502,73,46,-505,65,26,-508,44,19,-509,15,26,-508,-14,46,-505,-35,73,-502,-43,53,-483,65,39,-469,44,33,-464,15,39,-469,-14,53,-483,-35,68,-468,65,65,-443,44,63,-434,15,65,-443,-14,68,-468,-35,85,-466,65,94,-440,44,97,-430,15,94,-440,-14,85,-466,-35],[36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47]]],thigh:[[1712178,[0,-632,66,32,-632,57,55,-632,33,63,-632,0,55,-632,-33,32,-632,-57,0,-632,-66,-32,-632,-57,-55,-632,-33,-63,-632,0,-55,-632,33,-32,-632,57,0,-537,104,52,-537,90,89,-537,52,103,-537,0,89,-537,-52,52,-537,-90,0,-537,-104,-52,-537,-90,-89,-537,-52,-103,-537,0,-89,-537,52,-52,-537,90,0,-456,101,51,-456,87,88,-456,50,102,-456,0,88,-456,-50,51,-456,-87,0,-456,-101,-51,-456,-87,-88,-456,-50,-102,-456,0,-88,-456,50,-51,-456,87,0,-322,135,70,-322,117,120,-322,68,139,-322,0,120,-322,-68,70,-322,-117,0,-322,-135,-70,-322,-117,-120,-322,-68,-139,-322,0,-120,-322,68,-70,-322,117,0,-205,156,77,-205,135,133,-205,78,154,-205,0,133,-205,-78,77,-205,-135,0,-205,-156,-77,-205,-135,-133,-205,-78,-154,-205,0,-133,-205,78,-77,-205,135,0,-102,155,78,-102,134,136,-102,78,157,-102,0,136,-102,-78,78,-102,-134,0,-102,-155,-78,-102,-134,-136,-102,-78,-157,-102,0,-136,-102,78,-78,-102,134,0,0,136,72,0,118,124,0,68,143,0,0,124,0,-68,72,0,-118,0,0,-136,-72,0,-118,-124,0,-68,-143,0,0,-124,0,68,-72,0,118,0,79,82,44,79,71,75,79,41,87,79,0,75,79,-41,44,79,-71,0,79,-82,-44,79,-71,-75,79,-41,-87,79,0,-75,79,41,-44,79,71],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,48,47,48,59,36,37,49,36,49,48,37,38,50,37,50,49,38,39,51,38,51,50,39,40,52,39,52,51,40,41,53,40,53,52,41,42,54,41,54,53,42,43,55,42,55,54,43,44,56,43,56,55,44,45,57,44,57,56,45,46,58,45,58,57,46,47,59,46,59,58,59,48,60,59,60,71,48,49,61,48,61,60,49,50,62,49,62,61,50,51,63,50,63,62,51,52,64,51,64,63,52,53,65,52,65,64,53,54,66,53,66,65,54,55,67,54,67,66,55,56,68,55,68,67,56,57,69,56,69,68,57,58,70,57,70,69,58,59,71,58,71,70,71,60,72,71,72,83,60,61,73,60,73,72,61,62,74,61,74,73,62,63,75,62,75,74,63,64,76,63,76,75,64,65,77,64,77,76,65,66,78,65,78,77,66,67,79,66,79,78,67,68,80,67,80,79,68,69,81,68,81,80,69,70,82,69,82,81,70,71,83,70,83,82,83,72,84,83,84,95,72,73,85,72,85,84,73,74,86,73,86,85,74,75,87,74,87,86,75,76,88,75,88,87,76,77,89,76,89,88,77,78,90,77,90,89,78,79,91,78,91,90,79,80,92,79,92,91,80,81,93,80,93,92,81,82,94,81,94,93,82,83,95,82,95,94,95,84,85,85,86,87,87,88,89,89,90,91,91,92,93,93,94,95,95,85,87,87,89,91,91,93,95,87,91,95]],[0xfe2029,[0,-267,157,78,-267,136,135,-267,78,156,-267,0,135,-267,-78,78,-267,-136,0,-267,-157,-78,-267,-136,-135,-267,-78,-156,-267,0,-135,-267,78,-78,-267,136,0,-244,160,80,-244,139,138,-244,80,159,-244,0,138,-244,-80,80,-244,-139,0,-244,-160,-80,-244,-139,-138,-244,-80,-159,-244,0,-138,-244,80,-80,-244,139],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,13,15,15,17,19,19,21,23,15,19,23]],[0xfe2029,[0,-221,157,78,-221,136,135,-221,78,156,-221,0,135,-221,-78,78,-221,-136,0,-221,-157,-78,-221,-136,-135,-221,-78,-156,-221,0,-135,-221,78,-78,-221,136,0,-198,160,80,-198,139,138,-198,80,159,-198,0,138,-198,-80,80,-198,-139,0,-198,-160,-80,-198,-139,-138,-198,-80,-159,-198,0,-138,-198,80,-80,-198,139],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,13,15,15,17,19,19,21,23,15,19,23]],[1052443,[-25,-541,104,25,-541,104,25,-541,113,-25,-541,113,-37,-332,134,37,-332,134,37,-332,143,-37,-332,143,-30,-202,151,30,-202,151,30,-202,160,-30,-202,160,-21,-70,150,21,-70,150,21,-70,159,-21,-70,159],[0,1,2,0,2,3,3,7,4,3,4,0,0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,7,11,8,7,8,4,4,8,9,4,9,5,5,9,10,5,10,6,6,10,11,6,11,7,11,15,12,11,12,8,8,12,13,8,13,9,9,13,14,9,14,10,10,14,15,10,15,11,12,15,14,12,14,13]]],shin:[[1712178,[0,-563,71,37,-563,61,64,-563,36,74,-563,0,64,-563,-36,37,-563,-61,0,-563,-71,-37,-563,-61,-64,-563,-36,-74,-563,0,-64,-563,36,-37,-563,61,-8,-371,86,32,-371,74,62,-371,43,73,-371,0,62,-371,-43,32,-371,-74,-8,-371,-86,-48,-371,-74,-78,-371,-43,-89,-371,0,-78,-371,43,-48,-371,74,-19,-209,113,38,-209,98,79,-209,56,94,-209,0,79,-209,-56,38,-209,-98,-19,-209,-113,-76,-209,-98,-117,-209,-56,-132,-209,0,-117,-209,56,-76,-209,98,-11,-122,115,49,-122,100,93,-122,58,109,-122,0,93,-122,-58,49,-122,-100,-11,-122,-115,-71,-122,-100,-115,-122,-58,-131,-122,0,-115,-122,58,-71,-122,100,0,-54,99,52,-54,86,91,-54,50,105,-54,0,91,-54,-50,52,-54,-86,0,-54,-99,-52,-54,-86,-91,-54,-50,-105,-54,0,-91,-54,50,-52,-54,86,0,12,104,52,12,90,89,12,52,103,12,0,89,12,-52,52,12,-90,0,12,-104,-52,12,-90,-89,12,-52,-103,12,0,-89,12,52,-52,12,90,0,80,64,32,80,55,55,80,32,63,80,0,55,80,-32,32,80,-55,0,80,-64,-32,80,-55,-55,80,-32,-63,80,0,-55,80,32,-32,80,55],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,48,47,48,59,36,37,49,36,49,48,37,38,50,37,50,49,38,39,51,38,51,50,39,40,52,39,52,51,40,41,53,40,53,52,41,42,54,41,54,53,42,43,55,42,55,54,43,44,56,43,56,55,44,45,57,44,57,56,45,46,58,45,58,57,46,47,59,46,59,58,59,48,60,59,60,71,48,49,61,48,61,60,49,50,62,49,62,61,50,51,63,50,63,62,51,52,64,51,64,63,52,53,65,52,65,64,53,54,66,53,66,65,54,55,67,54,67,66,55,56,68,55,68,67,56,57,69,56,69,68,57,58,70,57,70,69,58,59,71,58,71,70,71,60,72,71,72,83,60,61,73,60,73,72,61,62,74,61,74,73,62,63,75,62,75,74,63,64,76,63,76,75,64,65,77,64,77,76,65,66,78,65,78,77,66,67,79,66,79,78,67,68,80,67,80,79,68,69,81,68,81,80,69,70,82,69,82,81,70,71,83,70,83,82,83,72,73,73,74,75,75,76,77,77,78,79,79,80,81,81,82,83,83,73,75,75,77,79,79,81,83,75,79,83]],[0xfe2029,[0,-553,93,48,-553,81,84,-553,46,97,-553,0,84,-553,-46,48,-553,-81,0,-553,-93,-48,-553,-81,-84,-553,-46,-97,-553,0,-84,-553,46,-48,-553,81,0,-387,97,46,-387,84,80,-387,48,92,-387,0,80,-387,-48,46,-387,-84,0,-387,-97,-46,-387,-84,-80,-387,-48,-92,-387,0,-80,-387,48,-46,-387,84,-10,-279,117,46,-279,101,86,-279,58,101,-279,0,86,-279,-58,46,-279,-101,-10,-279,-117,-66,-279,-101,-106,-279,-58,-121,-279,0,-106,-279,58,-66,-279,101,-17,-202,121,49,-202,105,97,-202,60,115,-202,0,97,-202,-60,49,-202,-105,-17,-202,-121,-83,-202,-105,-131,-202,-60,-149,-202,0,-131,-202,60,-83,-202,105],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,37,37,38,39,39,40,41,41,42,43,43,44,45,45,46,47,47,37,39,39,41,43,43,45,47,39,43,47]],[0xf6f5ec,[-8,-470,103,44,-470,89,81,-470,52,95,-470,0,81,-470,-52,44,-470,-89,-8,-470,-103,-60,-470,-89,-97,-470,-52,-111,-470,0,-97,-470,52,-60,-470,89,-8,-451,107,46,-451,93,85,-451,54,99,-451,0,85,-451,-54,46,-451,-93,-8,-451,-107,-62,-451,-93,-101,-451,-54,-115,-451,0,-101,-451,54,-62,-451,93],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,13,15,15,17,19,19,21,23,15,19,23]],[0xf6f5ec,[-8,-290,121,52,-290,105,97,-290,60,113,-290,0,97,-290,-60,52,-290,-105,-8,-290,-121,-68,-290,-105,-113,-290,-60,-129,-290,0,-113,-290,60,-68,-290,105,-8,-271,125,54,-271,108,100,-271,62,117,-271,0,100,-271,-62,54,-271,-108,-8,-271,-125,-70,-271,-108,-116,-271,-62,-133,-271,0,-116,-271,62,-70,-271,108],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,13,15,15,17,19,19,21,23,15,19,23]],[0xf6f5ec,[-8,-246,129,56,-246,112,104,-246,64,121,-246,0,104,-246,-64,56,-246,-112,-8,-246,-129,-72,-246,-112,-120,-246,-64,-137,-246,0,-120,-246,64,-72,-246,112,-8,-227,133,58,-227,115,107,-227,66,125,-227,0,107,-227,-66,58,-227,-115,-8,-227,-133,-74,-227,-115,-123,-227,-66,-141,-227,0,-123,-227,66,-74,-227,115],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,13,15,15,17,19,19,21,23,15,19,23]],[1052443,[76,-56,96,93,-18,65,99,-4,22,93,-18,-21,76,-56,-52,90,-88,96,118,-74,65,128,-68,22,118,-74,-21,90,-88,-52,90,-128,96,118,-142,65,128,-148,22,118,-142,-21,90,-128,-52,76,-160,96,93,-198,65,99,-212,22,93,-198,-21,76,-160,-52,52,-172,96,52,-219,65,52,-236,22,52,-219,-21,52,-172,-52,28,-160,96,11,-198,65,5,-212,22,11,-198,-21,28,-160,-52,52,-108,108,14,-128,96,-14,-142,65,-24,-148,22,-14,-142,-21,14,-128,-52,52,-108,-64,14,-88,96,-14,-74,65,-24,-68,22,-14,-74,-21,14,-88,-52,28,-56,96,11,-18,65,5,-4,22,11,-18,-21,28,-56,-52,52,-44,96,52,3,65,52,20,22,52,3,-21,52,-44,-52],[51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48]],[0xfe2029,[98,-55,99,113,-23,70,118,-12,31,113,-23,-8,98,-55,-37,110,-82,99,134,-70,70,143,-66,31,134,-70,-8,110,-82,-37,110,-116,99,134,-128,70,143,-132,31,134,-128,-8,110,-116,-37,98,-143,99,113,-175,70,118,-186,31,113,-175,-8,98,-143,-37,78,-153,99,78,-193,70,78,-207,31,78,-193,-8,78,-153,-37,58,-143,99,43,-175,70,38,-186,31,43,-175,-8,58,-143,-37,78,-99,110,46,-116,99,22,-128,70,13,-132,31,22,-128,-8,46,-116,-37,78,-99,-48,46,-82,99,22,-70,70,13,-66,31,22,-70,-8,46,-82,-37,58,-55,99,43,-23,70,38,-12,31,43,-23,-8,58,-55,-37,78,-45,99,78,-5,70,78,9,31,78,-5,-8,78,-45,-37],[50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,36,51,4,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,19,18,23,19,23,24,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,22,21,26,22,26,27,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47,36,46,51]]],shoe:[[1052443,[76,-144,102,154,-144,94,220,-144,72,264,-144,39,280,-144,0,264,-144,-39,220,-144,-72,154,-144,-94,76,-144,-102,-2,-144,-94,-68,-144,-72,-112,-144,-39,-128,-144,0,-112,-144,39,-68,-144,72,-2,-144,94,76,-132,119,162,-132,110,235,-132,84,284,-132,46,301,-132,0,284,-132,-46,235,-132,-84,162,-132,-110,76,-132,-119,-10,-132,-110,-83,-132,-84,-132,-132,-46,-149,-132,0,-132,-132,46,-83,-132,84,-10,-132,110,76,-99,119,162,-99,110,236,-99,84,285,-99,46,302,-99,0,285,-99,-46,236,-99,-84,162,-99,-110,76,-99,-119,-10,-99,-110,-84,-99,-84,-133,-99,-46,-150,-99,0,-133,-99,46,-84,-99,84,-10,-99,110],[1,0,15,15,14,13,13,12,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,15,13,13,11,9,9,7,5,5,3,1,1,13,9,9,5,1,15,0,16,15,16,31,0,1,17,0,17,16,1,2,18,1,18,17,2,3,19,2,19,18,3,4,20,3,20,19,4,5,21,4,21,20,5,6,22,5,22,21,6,7,23,6,23,22,7,8,24,7,24,23,8,9,25,8,25,24,9,10,26,9,26,25,10,11,27,10,27,26,11,12,28,11,28,27,12,13,29,12,29,28,13,14,30,13,30,29,14,15,31,14,31,30,31,16,32,31,32,47,16,17,33,16,33,32,17,18,34,17,34,33,18,19,35,18,35,34,19,20,36,19,36,35,20,21,37,20,37,36,21,22,38,21,38,37,22,23,39,22,39,38,23,24,40,23,40,39,24,25,41,24,41,40,25,26,42,25,42,41,26,27,43,26,43,42,27,28,44,27,44,43,28,29,45,28,45,44,29,30,46,29,46,45,30,31,47,30,47,46,47,32,33,33,34,35,35,36,37,37,38,39,39,40,41,41,42,43,43,44,45,45,46,47,47,33,35,35,37,39,39,41,43,43,45,47,47,35,39,39,43,47]],[0xfe2029,[77,-114,123,165,-114,114,240,-114,87,290,-114,47,308,-114,0,290,-114,-47,240,-114,-87,165,-114,-114,77,-114,-123,-11,-114,-114,-86,-114,-87,-136,-114,-47,-154,-114,0,-136,-114,47,-86,-114,87,-11,-114,114,77,-84,121,165,-84,112,239,-84,86,289,-84,46,306,-84,0,289,-84,-46,239,-84,-86,165,-84,-112,77,-84,-121,-11,-84,-112,-85,-84,-86,-135,-84,-46,-152,-84,0,-135,-84,46,-85,-84,86,-11,-84,112],[1,0,15,15,14,13,13,12,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,15,13,13,11,9,9,7,5,5,3,1,1,13,9,9,5,1,15,0,16,15,16,31,0,1,17,0,17,16,1,2,18,1,18,17,2,3,19,2,19,18,3,4,20,3,20,19,4,5,21,4,21,20,5,6,22,5,22,21,6,7,23,6,23,22,7,8,24,7,24,23,8,9,25,8,25,24,9,10,26,9,26,25,10,11,27,10,27,26,11,12,28,11,28,27,12,13,29,12,29,28,13,14,30,13,30,29,14,15,31,14,31,30,31,16,17,17,18,19,19,20,21,21,22,23,23,24,25,25,26,27,27,28,29,29,30,31,31,17,19,19,21,23,23,25,27,27,29,31,31,19,23,23,27,31]],[0xf6f5ec,[75,-90,116,184,-90,100,264,-90,58,293,-90,0,264,-90,-58,184,-90,-100,75,-90,-116,-34,-90,-100,-114,-90,-58,-143,-90,0,-114,-90,58,-34,-90,100,74,-47,115,180,-47,100,258,-47,58,286,-47,0,258,-47,-58,180,-47,-100,74,-47,-115,-32,-47,-100,-110,-47,-58,-138,-47,0,-110,-47,58,-32,-47,100,55,-15,109,146,-15,94,213,-15,54,238,-15,0,213,-15,-54,146,-15,-94,55,-15,-109,-36,-15,-94,-103,-15,-54,-128,-15,0,-103,-15,54,-36,-15,94,14,28,106,80,28,92,127,28,53,145,28,0,127,28,-53,80,28,-92,14,28,-106,-52,28,-92,-99,28,-53,-117,28,0,-99,28,53,-52,28,92,0,78,98,50,78,85,86,78,49,99,78,0,86,78,-49,50,78,-85,0,78,-98,-50,78,-85,-86,78,-49,-99,78,0,-86,78,49,-50,78,85,0,92,101,50,92,87,87,92,50,100,92,0,87,92,-50,50,92,-87,0,92,-101,-50,92,-87,-87,92,-50,-100,92,0,-87,92,50,-50,92,87],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,48,47,48,59,36,37,49,36,49,48,37,38,50,37,50,49,38,39,51,38,51,50,39,40,52,39,52,51,40,41,53,40,53,52,41,42,54,41,54,53,42,43,55,42,55,54,43,44,56,43,56,55,44,45,57,44,57,56,45,46,58,45,58,57,46,47,59,46,59,58,59,48,60,59,60,71,48,49,61,48,61,60,49,50,62,49,62,61,50,51,63,50,63,62,51,52,64,51,64,63,52,53,65,52,65,64,53,54,66,53,66,65,54,55,67,54,67,66,55,56,68,55,68,67,56,57,69,56,69,68,57,58,70,57,70,69,58,59,71,58,71,70,71,60,61,61,62,63,63,64,65,65,66,67,67,68,69,69,70,71,71,61,63,63,65,67,67,69,71,63,67,71]],[0xfe2029,[-88,-75,-68,93,8,-90,-92,-67,-72,88,18,-95,-94,-64,-81,84,22,-106,-94,-68,-90,85,17,-117,-90,-77,-94,89,6,-122,-86,-85,-90,94,-4,-117,-84,-88,-81,98,-8,-106,-84,-84,-72,97,-3,-95],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xfe2029,[88,8,-91,183,-70,-90,95,16,-95,186,-66,-92,99,19,-106,187,-65,-97,96,15,-117,186,-66,-102,90,6,-121,183,-70,-104,83,-2,-117,180,-74,-102,79,-5,-106,179,-75,-97,82,-1,-95,180,-74,-92],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xfe2029,[-90,-77,94,89,6,122,-94,-68,90,85,17,117,-94,-64,81,84,22,106,-92,-67,72,88,18,95,-88,-75,68,93,8,90,-84,-84,72,97,-3,95,-84,-88,81,98,-8,106,-86,-85,90,94,-4,117],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]],[0xfe2029,[90,6,121,183,-70,104,96,15,117,186,-66,102,99,19,106,187,-65,97,95,16,95,186,-66,92,88,8,91,183,-70,90,82,-1,95,180,-74,92,79,-5,106,179,-75,97,83,-2,117,180,-74,102],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]],[1052443,[79,50,-67,91,43,69,85,55,-67,97,48,69,93,54,-68,105,47,68,98,48,-69,110,41,67,97,40,-69,109,33,67,91,35,-69,103,28,67,83,36,-68,95,29,68,78,42,-67,90,35,69],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[1052443,[108,36,-67,120,29,69,114,41,-67,126,34,69,122,40,-68,134,33,68,127,34,-69,139,27,67,126,26,-69,138,19,67,120,21,-69,132,14,67,112,22,-68,124,15,68,107,28,-67,119,21,69],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[1052443,[137,22,-67,149,15,69,143,27,-67,155,20,69,151,26,-68,163,19,68,156,20,-69,168,13,67,155,12,-69,167,5,67,149,7,-69,161,0,67,141,8,-68,153,1,68,136,14,-67,148,7,69],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[1052443,[166,8,-67,178,1,69,172,13,-67,184,6,69,180,12,-68,192,5,68,185,6,-69,197,-1,67,184,-2,-69,196,-9,67,178,-7,-69,190,-14,67,170,-6,-68,182,-13,68,165,0,-67,177,-7,69],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]]]},6:{torso:[[9983027,[0,674,142,96,674,123,166,674,71,192,674,0,166,674,-71,96,674,-123,0,674,-142,-96,674,-123,-166,674,-71,-192,674,0,-166,674,71,-96,674,123,0,760,130,92,760,113,160,760,65,185,760,0,160,760,-65,92,760,-113,0,760,-130,-92,760,-113,-160,760,-65,-185,760,0,-160,760,65,-92,760,113,0,836,109,62,836,94,107,836,54,124,836,0,107,836,-54,62,836,-94,0,836,-109,-62,836,-94,-107,836,-54,-124,836,0,-107,836,54,-62,836,94,0,938,122,50,938,109,87,938,73,100,938,24,87,938,-25,50,938,-61,0,938,-74,-50,938,-61,-87,938,-25,-100,938,24,-87,938,73,-50,938,109,0,1012,132,55,1012,118,95,1012,80,110,1012,29,95,1012,-22,55,1012,-60,0,1012,-74,-55,1012,-60,-95,1012,-22,-110,1012,29,-95,1012,80,-55,1012,118],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,48,47,48,59,36,37,49,36,49,48,37,38,50,37,50,49,38,39,51,38,51,50,39,40,52,39,52,51,40,41,53,40,53,52,41,42,54,41,54,53,42,43,55,42,55,54,43,44,56,43,56,55,44,45,57,44,57,56,45,46,58,45,58,57,46,47,59,46,59,58,59,48,49,49,50,51,51,52,53,53,54,55,55,56,57,57,58,59,59,49,51,51,53,55,55,57,59,51,55,59]],[1332713,[0,-45,153,110,-45,133,190,-45,76,219,-45,0,190,-45,-76,110,-45,-133,0,-45,-153,-110,-45,-133,-190,-45,-76,-219,-45,0,-190,-45,76,-110,-45,133,0,144,158,110,144,137,191,144,79,221,144,0,191,144,-79,110,144,-137,0,144,-158,-110,144,-137,-191,144,-79,-221,144,0,-191,144,79,-110,144,137,0,218,151,102,218,131,176,218,76,203,218,0,176,218,-76,102,218,-131,0,218,-151,-102,218,-131,-176,218,-76,-203,218,0,-176,218,76,-102,218,131,0,328,165,112,328,143,194,328,82,224,328,0,194,328,-82,112,328,-143,0,328,-165,-112,328,-143,-194,328,-82,-224,328,0,-194,328,82,-112,328,143,0,477,201,154,477,174,266,477,100,307,477,0,266,477,-100,154,477,-174,0,477,-201,-154,477,-174,-266,477,-100,-307,477,0,-266,477,100,-154,477,174,0,588,211,169,588,183,293,588,106,338,588,0,293,588,-106,169,588,-183,0,588,-211,-169,588,-183,-293,588,-106,-338,588,0,-293,588,106,-169,588,183,0,675,184,166,675,159,288,675,92,333,675,0,288,675,-92,166,675,-159,0,675,-184,-166,675,-159,-288,675,-92,-333,675,0,-288,675,92,-166,675,159,0,764,136,126,764,118,219,764,68,253,764,0,219,764,-68,126,764,-118,0,764,-136,-126,764,-118,-219,764,-68,-253,764,0,-219,764,68,-126,764,118,0,814,109,81,814,94,140,814,54,162,814,0,140,814,-54,81,814,-94,0,814,-109,-81,814,-94,-140,814,-54,-162,814,0,-140,814,54,-81,814,94],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,48,47,48,59,36,37,49,36,49,48,37,38,50,37,50,49,38,39,51,38,51,50,39,40,52,39,52,51,40,41,53,40,53,52,41,42,54,41,54,53,42,43,55,42,55,54,43,44,56,43,56,55,44,45,57,44,57,56,45,46,58,45,58,57,46,47,59,46,59,58,59,48,60,59,60,71,48,49,61,48,61,60,49,50,62,49,62,61,50,51,63,50,63,62,51,52,64,51,64,63,52,53,65,52,65,64,53,54,66,53,66,65,54,55,67,54,67,66,55,56,68,55,68,67,56,57,69,56,69,68,57,58,70,57,70,69,58,59,71,58,71,70,71,60,72,71,72,83,60,61,73,60,73,72,61,62,74,61,74,73,62,63,75,62,75,74,63,64,76,63,76,75,64,65,77,64,77,76,65,66,78,65,78,77,66,67,79,66,79,78,67,68,80,67,80,79,68,69,81,68,81,80,69,70,82,69,82,81,70,71,83,70,83,82,83,72,84,83,84,95,72,73,85,72,85,84,73,74,86,73,86,85,74,75,87,74,87,86,75,76,88,75,88,87,76,77,89,76,89,88,77,78,90,77,90,89,78,79,91,78,91,90,79,80,92,79,92,91,80,81,93,80,93,92,81,82,94,81,94,93,82,83,95,82,95,94,95,84,96,95,96,107,84,85,97,84,97,96,85,86,98,85,98,97,86,87,99,86,99,98,87,88,100,87,100,99,88,89,101,88,101,100,89,90,102,89,102,101,90,91,103,90,103,102,91,92,104,91,104,103,92,93,105,92,105,104,93,94,106,93,106,105,94,95,107,94,107,106,107,96,97,97,98,99,99,100,101,101,102,103,103,104,105,105,106,107,107,97,99,99,101,103,103,105,107,99,103,107]],[9983027,[-27,558,212,27,558,212,27,558,221,-27,558,221,-101,599,211,101,599,211,101,599,220,-101,599,220,-144,686,186,144,686,186,144,686,195,-144,686,195,-151,758,144,151,758,144,151,758,153,-151,758,153,-127,805,115,127,805,115,127,805,124,-127,805,124],[0,1,2,0,2,3,3,7,4,3,4,0,0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,7,11,8,7,8,4,4,8,9,4,9,5,5,9,10,5,10,6,6,10,11,6,11,7,11,15,12,11,12,8,8,12,13,8,13,9,9,13,14,9,14,10,10,14,15,10,15,11,15,19,16,15,16,12,12,16,17,12,17,13,13,17,18,13,18,14,14,18,19,14,19,15,16,19,18,16,18,17]],[9983027,[-163,699,103,-379,665,143,-152,627,73,-363,565,101,-147,597,0,-357,524,0,-152,627,-73,-363,565,-101,-163,699,-103,-379,665,-143,-174,771,-73,-395,765,-101,-179,801,0,-401,806,0,-174,771,73,-395,765,101],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]],[0xf6f5ec,[-30,546,214,12,546,214,12,546,223,-30,546,223,-97,555,215,-27,555,215,-27,555,224,-97,555,224,-129,599,213,-93,599,213,-93,599,222,-129,599,222,-164,686,189,-134,686,189,-134,686,198,-164,686,198,-177,758,147,-145,758,147,-145,758,156,-177,758,156,-153,807,120,-121,807,120,-121,807,129,-153,807,129],[0,1,2,0,2,3,3,7,4,3,4,0,0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,7,11,8,7,8,4,4,8,9,4,9,5,5,9,10,5,10,6,6,10,11,6,11,7,11,15,12,11,12,8,8,12,13,8,13,9,9,13,14,9,14,10,10,14,15,10,15,11,15,19,16,15,16,12,12,16,17,12,17,13,13,17,18,13,18,14,14,18,19,14,19,15,19,23,20,19,20,16,16,20,21,16,21,17,17,21,22,17,22,18,18,22,23,18,23,19,20,23,22,20,22,21]],[1060232,[-190,131,110,-132,131,110,-132,131,119,-190,131,119,-172,227,101,-126,227,101,-126,227,110,-172,227,110,-230,375,107,-178,375,107,-178,375,116,-230,375,116,-298,531,114,-244,531,114,-244,531,123,-298,531,123,-318,676,97,-254,676,97,-254,676,106,-318,676,106],[0,1,2,0,2,3,3,7,4,3,4,0,0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,7,11,8,7,8,4,4,8,9,4,9,5,5,9,10,5,10,6,6,10,11,6,11,7,11,15,12,11,12,8,8,12,13,8,13,9,9,13,14,9,14,10,10,14,15,10,15,11,15,19,16,15,16,12,12,16,17,12,17,13,13,17,18,13,18,14,14,18,19,14,19,15,16,19,18,16,18,17]],[0xf6f5ec,[-210,783,90,-269,673,134,-203,777,87,-262,667,131,-201,773,79,-260,663,123,-206,773,71,-265,663,115,-214,775,68,-273,665,112,-221,781,71,-280,671,115,-223,785,79,-282,675,123,-218,785,87,-277,675,131],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xf6f5ec,[-271,665,134,-295,472,65,-263,665,131,-287,472,62,-259,668,123,-283,475,54,-262,671,115,-286,478,46,-271,673,112,-295,480,43,-279,673,115,-303,480,46,-283,670,123,-307,477,54,-280,667,131,-304,474,62],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]],[0xf6f5ec,[-171,152,121,-264,488,136,-176,150,119,-273,485,132,-179,150,113,-277,484,122,-176,151,107,-274,486,112,-171,152,105,-264,488,108,-166,154,107,-255,491,112,-163,154,113,-251,492,122,-166,153,119,-254,490,132],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[9983027,[163,699,103,379,665,143,174,771,73,395,765,101,179,801,0,401,806,0,174,771,-73,395,765,-101,163,699,-103,379,665,-143,152,627,-73,363,565,-101,147,597,0,357,524,0,152,627,73,363,565,101],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]],[0xf6f5ec,[-12,546,214,30,546,214,30,546,223,-12,546,223,27,555,215,97,555,215,97,555,224,27,555,224,93,599,213,129,599,213,129,599,222,93,599,222,134,686,189,164,686,189,164,686,198,134,686,198,145,758,147,177,758,147,177,758,156,145,758,156,121,807,120,153,807,120,153,807,129,121,807,129],[0,1,2,0,2,3,3,7,4,3,4,0,0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,7,11,8,7,8,4,4,8,9,4,9,5,5,9,10,5,10,6,6,10,11,6,11,7,11,15,12,11,12,8,8,12,13,8,13,9,9,13,14,9,14,10,10,14,15,10,15,11,15,19,16,15,16,12,12,16,17,12,17,13,13,17,18,13,18,14,14,18,19,14,19,15,19,23,20,19,20,16,16,20,21,16,21,17,17,21,22,17,22,18,18,22,23,18,23,19,20,23,22,20,22,21]],[1060232,[132,131,110,190,131,110,190,131,119,132,131,119,126,227,101,172,227,101,172,227,110,126,227,110,178,375,107,230,375,107,230,375,116,178,375,116,244,531,114,298,531,114,298,531,123,244,531,123,254,676,97,318,676,97,318,676,106,254,676,106],[0,1,2,0,2,3,3,7,4,3,4,0,0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,7,11,8,7,8,4,4,8,9,4,9,5,5,9,10,5,10,6,6,10,11,6,11,7,11,15,12,11,12,8,8,12,13,8,13,9,9,13,14,9,14,10,10,14,15,10,15,11,15,19,16,15,16,12,12,16,17,12,17,13,13,17,18,13,18,14,14,18,19,14,19,15,16,19,18,16,18,17]],[0xf6f5ec,[210,783,90,269,673,134,218,785,87,277,675,131,223,785,79,282,675,123,221,781,71,280,671,115,214,775,68,273,665,112,206,773,71,265,663,115,201,773,79,260,663,123,203,777,87,262,667,131],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xf6f5ec,[271,665,134,295,472,65,280,667,131,304,474,62,283,670,123,307,477,54,279,673,115,303,480,46,271,673,112,295,480,43,262,671,115,286,478,46,259,668,123,283,475,54,263,665,131,287,472,62],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]],[0xf6f5ec,[171,152,121,264,488,136,166,153,119,254,490,132,163,154,113,251,492,122,166,154,107,255,491,112,171,152,105,264,488,108,176,151,107,274,486,112,179,150,113,277,484,122,176,150,119,273,485,132],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[1060232,[-136,172,132,87,204,157,-137,182,128,87,207,156,-136,186,118,87,208,153,-134,182,108,88,207,150,-132,172,104,89,204,149,-131,162,108,89,201,150,-132,158,118,89,200,153,-134,162,128,88,201,156],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[1060232,[-136,207,132,87,239,157,-137,217,128,87,242,156,-136,221,118,87,243,153,-134,217,108,88,242,150,-132,207,104,89,239,149,-131,197,108,89,236,150,-132,193,118,89,235,153,-134,197,128,88,236,156],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]]],hip:[[1332713,[0,-145,105,81,-145,91,140,-145,52,162,-145,0,140,-145,-52,81,-145,-91,0,-145,-105,-81,-145,-91,-140,-145,-52,-162,-145,0,-140,-145,52,-81,-145,91,0,-85,161,122,-85,139,211,-85,80,244,-85,0,211,-85,-80,122,-85,-139,0,-85,-161,-122,-85,-139,-211,-85,-80,-244,-85,0,-211,-85,80,-122,-85,139,0,-20,183,134,-20,158,233,-20,92,269,-20,0,233,-20,-92,134,-20,-158,0,-20,-183,-134,-20,-158,-233,-20,-92,-269,-20,0,-233,-20,92,-134,-20,158,0,99,155,106,99,134,184,99,78,213,99,0,184,99,-78,106,99,-134,0,99,-155,-106,99,-134,-184,99,-78,-213,99,0,-184,99,78,-106,99,134],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,37,37,38,39,39,40,41,41,42,43,43,44,45,45,46,47,47,37,39,39,41,43,43,45,47,39,43,47]],[0xf6f5ec,[0,13,196,130,13,170,226,13,98,261,13,0,226,13,-98,130,13,-170,0,13,-196,-130,13,-170,-226,13,-98,-261,13,0,-226,13,98,-130,13,170,0,130,183,120,130,158,208,130,92,240,130,0,208,130,-92,120,130,-158,0,130,-183,-120,130,-158,-208,130,-92,-240,130,0,-208,130,92,-120,130,158],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,13,15,15,17,19,19,21,23,15,19,23]],[1060232,[0,24,198,130,24,171,224,24,99,259,24,0,224,24,-99,130,24,-171,0,24,-198,-130,24,-171,-224,24,-99,-259,24,0,-224,24,99,-130,24,171,0,43,196,128,43,169,222,43,98,256,43,0,222,43,-98,128,43,-169,0,43,-196,-128,43,-169,-222,43,-98,-256,43,0,-222,43,98,-128,43,169],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,13,15,15,17,19,19,21,23,15,19,23]],[1060232,[0,101,190,123,101,164,214,101,95,247,101,0,214,101,-95,123,101,-164,0,101,-190,-123,101,-164,-214,101,-95,-247,101,0,-214,101,95,-123,101,164,0,120,188,122,120,163,211,120,94,244,120,0,211,120,-94,122,120,-163,0,120,-188,-122,120,-163,-211,120,-94,-244,120,0,-211,120,94,-122,120,163],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,13,15,15,17,19,19,21,23,15,19,23]],[1060232,[-77,24,198,77,24,198,77,24,207,-77,24,207,-73,120,191,73,120,191,73,120,200,-73,120,200],[0,1,2,0,2,3,3,7,4,3,4,0,0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,4,7,6,4,6,5]],[0xffbf27,[-3,37,207,3,37,207,3,37,216,-3,37,216,-50,72,205,50,72,205,50,72,214,-50,72,214,-3,109,201,3,109,201,3,109,210,-3,109,210],[0,1,2,0,2,3,3,7,4,3,4,0,0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,7,11,8,7,8,4,4,8,9,4,9,5,5,9,10,5,10,6,6,10,11,6,11,7,8,11,10,8,10,9]]],arm:[[9983027,[0,-519,69,30,-519,60,53,-519,34,61,-519,0,53,-519,-34,30,-519,-60,0,-519,-69,-30,-519,-60,-53,-519,-34,-61,-519,0,-53,-519,34,-30,-519,60,0,-420,93,47,-420,81,81,-420,46,94,-420,0,81,-420,-46,47,-420,-81,0,-420,-93,-47,-420,-81,-81,-420,-46,-94,-420,0,-81,-420,46,-47,-420,81,0,-352,107,52,-352,93,90,-352,54,104,-352,0,90,-352,-54,52,-352,-93,0,-352,-107,-52,-352,-93,-90,-352,-54,-104,-352,0,-90,-352,54,-52,-352,93,0,-271,125,68,-271,108,118,-271,62,136,-271,0,118,-271,-62,68,-271,-108,0,-271,-125,-68,-271,-108,-118,-271,-62,-136,-271,0,-118,-271,62,-68,-271,108,0,-93,126,68,-93,109,117,-93,63,135,-93,0,117,-93,-63,68,-93,-109,0,-93,-126,-68,-93,-109,-117,-93,-63,-135,-93,0,-117,-93,63,-68,-93,109,0,8,149,74,8,129,127,8,74,147,8,0,127,8,-74,74,8,-129,0,8,-149,-74,8,-129,-127,8,-74,-147,8,0,-127,8,74,-74,8,129,0,90,109,56,90,94,98,90,54,113,90,0,98,90,-54,56,90,-94,0,90,-109,-56,90,-94,-98,90,-54,-113,90,0,-98,90,54,-56,90,94,0,136,51,28,136,44,49,136,26,57,136,0,49,136,-26,28,136,-44,0,136,-51,-28,136,-44,-49,136,-26,-57,136,0,-49,136,26,-28,136,44],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,48,47,48,59,36,37,49,36,49,48,37,38,50,37,50,49,38,39,51,38,51,50,39,40,52,39,52,51,40,41,53,40,53,52,41,42,54,41,54,53,42,43,55,42,55,54,43,44,56,43,56,55,44,45,57,44,57,56,45,46,58,45,58,57,46,47,59,46,59,58,59,48,60,59,60,71,48,49,61,48,61,60,49,50,62,49,62,61,50,51,63,50,63,62,51,52,64,51,64,63,52,53,65,52,65,64,53,54,66,53,66,65,54,55,67,54,67,66,55,56,68,55,68,67,56,57,69,56,69,68,57,58,70,57,70,69,58,59,71,58,71,70,71,60,72,71,72,83,60,61,73,60,73,72,61,62,74,61,74,73,62,63,75,62,75,74,63,64,76,63,76,75,64,65,77,64,77,76,65,66,78,65,78,77,66,67,79,66,79,78,67,68,80,67,80,79,68,69,81,68,81,80,69,70,82,69,82,81,70,71,83,70,83,82,83,72,84,83,84,95,72,73,85,72,85,84,73,74,86,73,86,85,74,75,87,74,87,86,75,76,88,75,88,87,76,77,89,76,89,88,77,78,90,77,90,89,78,79,91,78,91,90,79,80,92,79,92,91,80,81,93,80,93,92,81,82,94,81,94,93,82,83,95,82,95,94,95,84,85,85,86,87,87,88,89,89,90,91,91,92,93,93,94,95,95,85,87,87,89,91,91,93,95,87,91,95]],[9983027,[49,50,138,85,99,80,98,117,0,85,99,-80,49,50,-138,79,9,138,138,27,80,159,34,0,138,27,-80,79,9,-138,79,-43,138,138,-61,80,159,-68,0,138,-61,-80,79,-43,-138,49,-84,138,85,-133,80,98,-151,0,85,-133,-80,49,-84,-138,0,-100,138,0,-161,80,0,-183,0,0,-161,-80,0,-100,-138,-49,-84,138,-85,-133,80,-98,-151,0,-85,-133,-80,-49,-84,-138,0,-17,159,-79,-43,138,-138,-61,80,-159,-68,0,-138,-61,-80,-79,-43,-138,0,-17,-159,-79,9,138,-138,27,80,-159,34,0,-138,27,-80,-79,9,-138,-49,50,138,-85,99,80,-98,117,0,-85,99,-80,-49,50,-138,0,66,138,0,127,80,0,149,0,0,127,-80,0,66,-138],[51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48]],[9983027,[87,-182,110,117,-136,68,128,-119,11,117,-136,-46,87,-182,-88,101,-226,110,142,-212,68,156,-207,11,142,-212,-46,101,-226,-88,95,-277,110,130,-301,68,143,-310,11,130,-301,-46,95,-277,-88,69,-316,110,86,-368,68,93,-387,11,86,-368,-46,69,-316,-88,35,-328,110,27,-388,68,24,-411,11,27,-388,-46,35,-328,-88,5,-308,110,-25,-354,68,-36,-371,11,-25,-354,-46,5,-308,-88,46,-245,125,-9,-264,110,-50,-278,68,-64,-283,11,-50,-278,-46,-9,-264,-88,46,-245,-103,-3,-213,110,-38,-189,68,-51,-180,11,-38,-189,-46,-3,-213,-88,23,-174,110,6,-122,68,-1,-103,11,6,-122,-46,23,-174,-88,57,-162,110,65,-102,68,68,-79,11,65,-102,-46,57,-162,-88],[50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,36,51,4,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,19,18,23,19,23,24,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,22,21,26,22,26,27,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47,36,46,51]],[9983027,[-45,-111,102,-32,-55,58,-27,-35,-2,-32,-55,-62,-45,-111,-106,-22,-154,102,7,-130,58,17,-121,-2,7,-130,-62,-22,-154,-106,-15,-210,102,19,-226,58,32,-232,-2,19,-226,-62,-15,-210,-106,-26,-257,102,1,-308,58,11,-327,-2,1,-308,-62,-26,-257,-106,-50,-278,102,-42,-344,58,-38,-368,-2,-42,-344,-62,-50,-278,-106,-79,-265,102,-92,-321,58,-97,-341,-2,-92,-321,-62,-79,-265,-106,-62,-188,118,-102,-222,102,-131,-246,58,-141,-255,-2,-131,-246,-62,-102,-222,-106,-62,-188,-122,-109,-166,102,-143,-150,58,-156,-144,-2,-143,-150,-62,-109,-166,-106,-98,-119,102,-125,-68,58,-135,-49,-2,-125,-68,-62,-98,-119,-106,-74,-98,102,-82,-32,58,-86,-8,-2,-82,-32,-62,-74,-98,-106],[36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47]]],forearm:[[9983027,[0,-428,76,39,-428,66,68,-428,38,78,-428,0,68,-428,-38,39,-428,-66,0,-428,-76,-39,-428,-66,-68,-428,-38,-78,-428,0,-68,-428,38,-39,-428,66,0,-285,95,44,-285,82,77,-285,48,89,-285,0,77,-285,-48,44,-285,-82,0,-285,-95,-44,-285,-82,-77,-285,-48,-89,-285,0,-77,-285,48,-44,-285,82,0,-166,121,58,-166,105,101,-166,60,117,-166,0,101,-166,-60,58,-166,-105,0,-166,-121,-58,-166,-105,-101,-166,-60,-117,-166,0,-101,-166,60,-58,-166,105,0,-92,123,63,-92,107,109,-92,62,126,-92,0,109,-92,-62,63,-92,-107,0,-92,-123,-63,-92,-107,-109,-92,-62,-126,-92,0,-109,-92,62,-63,-92,107,0,-32,108,55,-32,94,95,-32,54,110,-32,0,95,-32,-54,55,-32,-94,0,-32,-108,-55,-32,-94,-95,-32,-54,-110,-32,0,-95,-32,54,-55,-32,94,0,56,78,42,56,68,73,56,39,84,56,0,73,56,-39,42,56,-68,0,56,-78,-42,56,-68,-73,56,-39,-84,56,0,-73,56,39,-42,56,68,0,87,46,20,87,40,35,87,23,40,87,0,35,87,-23,20,87,-40,0,87,-46,-20,87,-40,-35,87,-23,-40,87,0,-35,87,23,-20,87,40],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,48,47,48,59,36,37,49,36,49,48,37,38,50,37,50,49,38,39,51,38,51,50,39,40,52,39,52,51,40,41,53,40,53,52,41,42,54,41,54,53,42,43,55,42,55,54,43,44,56,43,56,55,44,45,57,44,57,56,45,46,58,45,58,57,46,47,59,46,59,58,59,48,60,59,60,71,48,49,61,48,61,60,49,50,62,49,62,61,50,51,63,50,63,62,51,52,64,51,64,63,52,53,65,52,65,64,53,54,66,53,66,65,54,55,67,54,67,66,55,56,68,55,68,67,56,57,69,56,69,68,57,58,70,57,70,69,58,59,71,58,71,70,71,60,72,71,72,83,60,61,73,60,73,72,61,62,74,61,74,73,62,63,75,62,75,74,63,64,76,63,76,75,64,65,77,64,77,76,65,66,78,65,78,77,66,67,79,66,79,78,67,68,80,67,80,79,68,69,81,68,81,80,69,70,82,69,82,81,70,71,83,70,83,82,83,72,73,73,74,75,75,76,77,77,78,79,79,80,81,81,82,83,83,73,75,75,77,79,79,81,83,75,79,83]],[0xf6f5ec,[0,-344,126,64,-344,109,112,-344,63,129,-344,0,112,-344,-63,64,-344,-109,0,-344,-126,-64,-344,-109,-112,-344,-63,-129,-344,0,-112,-344,63,-64,-344,109,0,-255,113,58,-255,98,100,-255,56,116,-255,0,100,-255,-56,58,-255,-98,0,-255,-113,-58,-255,-98,-100,-255,-56,-116,-255,0,-100,-255,56,-58,-255,98],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,13,15,15,17,19,19,21,23,15,19,23]],[1052443,[0,-439,142,73,-439,123,126,-439,71,146,-439,0,126,-439,-71,73,-439,-123,0,-439,-142,-73,-439,-123,-126,-439,-71,-146,-439,0,-126,-439,71,-73,-439,123,0,-386,153,76,-386,133,132,-386,76,152,-386,0,132,-386,-76,76,-386,-133,0,-386,-153,-76,-386,-133,-132,-386,-76,-152,-386,0,-132,-386,76,-76,-386,133,0,-305,145,72,-305,126,126,-305,72,145,-305,0,126,-305,-72,72,-305,-126,0,-305,-145,-72,-305,-126,-126,-305,-72,-145,-305,0,-126,-305,72,-72,-305,126],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,25,25,26,27,27,28,29,29,30,31,31,32,33,33,34,35,35,25,27,27,29,31,31,33,35,27,31,35]],[0xffbf27,[0,-412,155,78,-412,134,134,-412,78,155,-412,0,134,-412,-78,78,-412,-134,0,-412,-155,-78,-412,-134,-134,-412,-78,-155,-412,0,-134,-412,78,-78,-412,134,0,-327,149,76,-327,129,131,-327,74,151,-327,0,131,-327,-74,76,-327,-129,0,-327,-149,-76,-327,-129,-131,-327,-74,-151,-327,0,-131,-327,74,-76,-327,129],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,13,15,15,17,19,19,21,23,15,19,23]],[1052443,[-59,-405,155,59,-405,155,59,-405,164,-59,-405,164,-59,-334,150,59,-334,150,59,-334,159,-59,-334,159],[0,1,2,0,2,3,3,7,4,3,4,0,0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,4,7,6,4,6,5]],[0xffbf27,[11,-356,169,20,-350,166,23,-348,161,20,-350,156,11,-356,153,16,-364,169,28,-364,166,32,-364,161,28,-364,156,16,-364,153,11,-372,169,20,-378,166,23,-380,161,20,-378,156,11,-372,153,0,-376,169,0,-384,166,0,-387,161,0,-384,156,0,-376,153,0,-364,170,-11,-372,169,-20,-378,166,-23,-380,161,-20,-378,156,-11,-372,153,0,-364,152,-16,-364,169,-28,-364,166,-32,-364,161,-28,-364,156,-16,-364,153,-11,-356,169,-20,-350,166,-23,-348,161,-20,-350,156,-11,-356,153,0,-352,169,0,-344,166,0,-341,161,0,-344,156,0,-352,153],[38,37,0,38,0,1,41,40,3,41,3,4,39,38,1,39,1,2,37,20,0,26,41,4,40,39,2,40,2,3,4,3,8,4,8,9,2,1,6,2,6,7,0,20,5,26,4,9,3,2,7,3,7,8,1,0,5,1,5,6,9,8,13,9,13,14,7,6,11,7,11,12,5,20,10,26,9,14,8,7,12,8,12,13,6,5,10,6,10,11,12,11,16,12,16,17,10,20,15,26,14,19,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,15,20,21,26,19,25,18,17,23,18,23,24,16,15,21,16,21,22,19,18,24,19,24,25,17,16,22,17,22,23,26,25,31,24,23,29,24,29,30,22,21,27,22,27,28,25,24,30,25,30,31,23,22,28,23,28,29,21,20,27,26,31,36,30,29,34,30,34,35,28,27,32,28,32,33,31,30,35,31,35,36,29,28,33,29,33,34,27,20,32,26,36,41,35,34,39,35,39,40,33,32,37,33,37,38,36,35,40,36,40,41,34,33,38,34,38,39,32,20,37]],[0xffbf27,[-43,-370,0,10,-457,148,28,-396,86,34,-374,0,28,-396,-86,10,-457,-148,-14,-539,-171,44,-475,148,86,-428,86,102,-411,0,86,-428,-86,44,-475,-148,66,-506,148,125,-482,86,147,-473,0,125,-482,-86,66,-506,-148,73,-543,148,136,-547,86,160,-548,0,136,-547,-86,73,-543,-148,62,-580,148,118,-610,86,138,-621,0,118,-610,-86,62,-580,-148,36,-609,148,73,-659,86,86,-678,0,73,-659,-86,36,-609,-148,0,-623,148,11,-685,86,15,-708,0,11,-685,-86,0,-623,-148,-38,-621,148,-56,-682,86,-62,-704,0,-56,-682,-86,-38,-621,-148,-14,-539,171,-72,-603,148,-114,-650,86,-130,-667,0,-114,-650,-86,-72,-603,-148,-94,-572,148,-153,-596,86,-175,-605,0,-153,-596,-86,-94,-572,-148,-101,-535,148,-164,-531,86,-188,-530,0,-164,-531,-86,-101,-535,-148,-90,-498,148,-146,-468,86,-166,-457,0,-146,-468,-86,-90,-498,-148,-64,-469,148,-101,-419,86,-114,-400,0,-101,-419,-86,-64,-469,-148,-28,-455,148,-39,-393,86,-39,-393,-86,-28,-455,-148],[71,70,4,71,4,5,0,69,2,0,2,3,68,42,1,6,71,5,70,0,3,70,3,4,69,68,1,69,1,2,1,42,7,6,5,11,4,3,9,4,9,10,2,1,7,2,7,8,5,4,10,5,10,11,3,2,8,3,8,9,6,11,16,10,9,14,10,14,15,8,7,12,8,12,13,11,10,15,11,15,16,9,8,13,9,13,14,7,42,12,6,16,21,15,14,19,15,19,20,13,12,17,13,17,18,16,15,20,16,20,21,14,13,18,14,18,19,12,42,17,6,21,26,20,19,24,20,24,25,18,17,22,18,22,23,21,20,25,21,25,26,19,18,23,19,23,24,17,42,22,25,24,29,25,29,30,23,22,27,23,27,28,26,25,30,26,30,31,24,23,28,24,28,29,22,42,27,6,26,31,28,27,32,28,32,33,31,30,35,31,35,36,29,28,33,29,33,34,27,42,32,6,31,36,30,29,34,30,34,35,36,35,40,36,40,41,34,33,38,34,38,39,32,42,37,6,36,41,35,34,39,35,39,40,33,32,37,33,37,38,41,40,46,41,46,47,39,38,44,39,44,45,37,42,43,6,41,47,40,39,45,40,45,46,38,37,43,38,43,44,47,46,51,47,51,52,45,44,49,45,49,50,43,42,48,6,47,52,46,45,50,46,50,51,44,43,48,44,48,49,52,51,56,52,56,57,50,49,54,50,54,55,48,42,53,6,52,57,51,50,55,51,55,56,49,48,53,49,53,54,55,54,59,55,59,60,53,42,58,6,57,62,56,55,60,56,60,61,54,53,58,54,58,59,57,56,61,57,61,62,58,42,63,6,62,67,61,60,65,61,65,66,59,58,63,59,63,64,62,61,66,62,66,67,60,59,64,60,64,65,6,67,71,66,65,0,66,0,70,64,63,68,64,68,69,67,66,70,67,70,71,65,64,69,65,69,0,63,42,68]],[0xcb7310,[126,-499,128,141,-468,74,146,-457,0,141,-468,-74,126,-499,-128,138,-525,128,163,-513,74,172,-509,0,163,-513,-74,138,-525,-128,138,-557,128,163,-569,74,172,-573,0,163,-569,-74,138,-557,-128,126,-583,128,141,-614,74,146,-625,0,141,-614,-74,126,-583,-128,105,-593,128,105,-631,74,105,-645,0,105,-631,-74,105,-593,-128,84,-583,128,69,-614,74,64,-625,0,69,-614,-74,84,-583,-128,105,-541,148,72,-557,128,47,-569,74,38,-573,0,47,-569,-74,72,-557,-128,105,-541,-148,72,-525,128,47,-513,74,38,-509,0,47,-513,-74,72,-525,-128,84,-499,128,69,-468,74,64,-457,0,69,-468,-74,84,-499,-128,105,-489,128,105,-451,74,105,-437,0,105,-451,-74,105,-489,-128],[51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48]],[0xffbf27,[168,-441,109,194,-416,80,204,-407,39,194,-416,-2,168,-441,-31,173,-472,109,202,-468,80,213,-467,39,202,-468,-2,173,-472,-31,162,-504,109,184,-524,80,192,-531,39,184,-524,-2,162,-504,-31,141,-525,109,146,-561,80,148,-574,39,146,-561,-2,141,-525,-31,116,-528,109,103,-566,80,99,-579,39,103,-566,-2,116,-528,-31,98,-511,109,72,-536,80,62,-545,39,72,-536,-2,98,-511,-31,133,-476,120,93,-480,109,64,-484,80,53,-485,39,64,-484,-2,93,-480,-31,133,-476,-42,104,-448,109,82,-428,80,74,-421,39,82,-428,-2,104,-448,-31,125,-427,109,120,-391,80,118,-378,39,120,-391,-2,125,-427,-31,150,-424,109,163,-386,80,167,-373,39,163,-386,-2,150,-424,-31],[48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50]],[0xf6f5ec,[-97,-439,115,68,-438,138,-97,-432,112,68,-431,135,-96,-429,105,69,-428,128,-95,-432,98,70,-431,121,-95,-439,95,70,-438,118,-95,-446,98,70,-445,121,-96,-449,105,69,-448,128,-97,-446,112,68,-445,135],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]]],thigh:[[9983027,[0,-628,62,28,-628,54,49,-628,31,57,-628,0,49,-628,-31,28,-628,-54,0,-628,-62,-28,-628,-54,-49,-628,-31,-57,-628,0,-49,-628,31,-28,-628,54,0,-543,99,50,-543,86,87,-543,50,101,-543,0,87,-543,-50,50,-543,-86,0,-543,-99,-50,-543,-86,-87,-543,-50,-101,-543,0,-87,-543,50,-50,-543,86,0,-483,98,52,-483,85,91,-483,49,105,-483,0,91,-483,-49,52,-483,-85,0,-483,-98,-52,-483,-85,-91,-483,-49,-105,-483,0,-91,-483,49,-52,-483,85,0,-313,133,71,-313,115,123,-313,66,142,-313,0,123,-313,-66,71,-313,-115,0,-313,-133,-71,-313,-115,-123,-313,-66,-142,-313,0,-123,-313,66,-71,-313,115,0,-40,151,78,-40,131,135,-40,76,156,-40,0,135,-40,-76,78,-40,-131,0,-40,-151,-78,-40,-131,-135,-40,-76,-156,-40,0,-135,-40,76,-78,-40,131],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,48,47,48,59,36,37,49,36,49,48,37,38,50,37,50,49,38,39,51,38,51,50,39,40,52,39,52,51,40,41,53,40,53,52,41,42,54,41,54,53,42,43,55,42,55,54,43,44,56,43,56,55,44,45,57,44,57,56,45,46,58,45,58,57,46,47,59,46,59,58,59,48,49,49,50,51,51,52,53,53,54,55,55,56,57,57,58,59,59,49,51,51,53,55,55,57,59,51,55,59]],[1332713,[0,-427,170,87,-427,147,151,-427,85,174,-427,0,151,-427,-85,87,-427,-147,0,-427,-170,-87,-427,-147,-151,-427,-85,-174,-427,0,-151,-427,85,-87,-427,147,0,-367,170,88,-367,147,153,-367,85,177,-367,0,153,-367,-85,88,-367,-147,0,-367,-170,-88,-367,-147,-153,-367,-85,-177,-367,0,-153,-367,85,-88,-367,147,0,-199,162,83,-199,140,144,-199,81,166,-199,0,144,-199,-81,83,-199,-140,0,-199,-162,-83,-199,-140,-144,-199,-81,-166,-199,0,-144,-199,81,-83,-199,140,0,-61,157,80,-61,136,139,-61,78,161,-61,0,139,-61,-78,80,-61,-136,0,-61,-157,-80,-61,-136,-139,-61,-78,-161,-61,0,-139,-61,78,-80,-61,136,0,56,124,66,56,107,113,56,62,131,56,0,113,56,-62,66,56,-107,0,56,-124,-66,56,-107,-113,56,-62,-131,56,0,-113,56,62,-66,56,107],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,48,47,48,59,36,37,49,36,49,48,37,38,50,37,50,49,38,39,51,38,51,50,39,40,52,39,52,51,40,41,53,40,53,52,41,42,54,41,54,53,42,43,55,42,55,54,43,44,56,43,56,55,44,45,57,44,57,56,45,46,58,45,58,57,46,47,59,46,59,58,59,48,49,49,50,51,51,52,53,53,54,55,55,56,57,57,58,59,59,49,51,51,53,55,55,57,59,51,55,59]],[0xf6f5ec,[0,-437,178,91,-437,154,158,-437,89,182,-437,0,158,-437,-89,91,-437,-154,0,-437,-178,-91,-437,-154,-158,-437,-89,-182,-437,0,-158,-437,89,-91,-437,154,0,-400,175,92,-400,152,158,-400,88,183,-400,0,158,-400,-88,92,-400,-152,0,-400,-175,-92,-400,-152,-158,-400,-88,-183,-400,0,-158,-400,88,-92,-400,152],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,13,15,15,17,19,19,21,23,15,19,23]],[0xffbf27,[0,-411,179,92,-411,155,160,-411,90,185,-411,0,160,-411,-90,92,-411,-155,0,-411,-179,-92,-411,-155,-160,-411,-90,-185,-411,0,-160,-411,90,-92,-411,155,0,-397,178,92,-397,154,160,-397,89,185,-397,0,160,-397,-89,92,-397,-154,0,-397,-178,-92,-397,-154,-160,-397,-89,-185,-397,0,-160,-397,89,-92,-397,154],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,13,15,15,17,19,19,21,23,15,19,23]],[1060232,[-68,-398,171,68,-398,171,68,-398,180,-68,-398,180,-49,-202,160,49,-202,160,49,-202,169,-49,-202,169,-42,-14,149,42,-14,149,42,-14,158,-42,-14,158],[0,1,2,0,2,3,3,7,4,3,4,0,0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,7,11,8,7,8,4,4,8,9,4,9,5,5,9,10,5,10,6,6,10,11,6,11,7,8,11,10,8,10,9]],[0xf6f5ec,[-22,-399,176,22,-399,176,22,-399,185,-22,-399,185,-19,-202,166,19,-202,166,19,-202,175,-19,-202,175,-15,-14,156,15,-14,156,15,-14,165,-15,-14,165],[0,1,2,0,2,3,3,7,4,3,4,0,0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,7,11,8,7,8,4,4,8,9,4,9,5,5,9,10,5,10,6,6,10,11,6,11,7,8,11,10,8,10,9]],[9983027,[70,-514,87,85,-487,56,91,-477,13,85,-487,-30,70,-514,-61,83,-537,87,107,-527,56,117,-523,13,107,-527,-30,83,-537,-61,83,-565,87,107,-575,56,117,-579,13,107,-575,-30,83,-565,-61,70,-588,87,85,-615,56,91,-625,13,85,-615,-30,70,-588,-61,49,-596,87,49,-630,56,49,-642,13,49,-630,-30,49,-596,-61,28,-588,87,13,-615,56,7,-625,13,13,-615,-30,28,-588,-61,49,-551,99,15,-565,87,-9,-575,56,-19,-579,13,-9,-575,-30,15,-565,-61,49,-551,-73,15,-537,87,-9,-527,56,-19,-523,13,-9,-527,-30,15,-537,-61,28,-514,87,13,-487,56,7,-477,13,13,-487,-30,28,-514,-61,49,-506,87,49,-472,56,49,-460,13,49,-472,-30,49,-506,-61],[48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50]]],shin:[[9983027,[0,-563,71,37,-563,61,64,-563,36,74,-563,0,64,-563,-36,37,-563,-61,0,-563,-71,-37,-563,-61,-64,-563,-36,-74,-563,0,-64,-563,36,-37,-563,61,-8,-371,86,32,-371,74,62,-371,43,73,-371,0,62,-371,-43,32,-371,-74,-8,-371,-86,-48,-371,-74,-78,-371,-43,-89,-371,0,-78,-371,43,-48,-371,74,-19,-209,113,38,-209,98,79,-209,56,94,-209,0,79,-209,-56,38,-209,-98,-19,-209,-113,-76,-209,-98,-117,-209,-56,-132,-209,0,-117,-209,56,-76,-209,98,-11,-122,115,49,-122,100,93,-122,58,109,-122,0,93,-122,-58,49,-122,-100,-11,-122,-115,-71,-122,-100,-115,-122,-58,-131,-122,0,-115,-122,58,-71,-122,100,0,-54,99,52,-54,86,91,-54,50,105,-54,0,91,-54,-50,52,-54,-86,0,-54,-99,-52,-54,-86,-91,-54,-50,-105,-54,0,-91,-54,50,-52,-54,86,0,12,104,52,12,90,89,12,52,103,12,0,89,12,-52,52,12,-90,0,12,-104,-52,12,-90,-89,12,-52,-103,12,0,-89,12,52,-52,12,90,0,80,64,32,80,55,55,80,32,63,80,0,55,80,-32,32,80,-55,0,80,-64,-32,80,-55,-55,80,-32,-63,80,0,-55,80,32,-32,80,55],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,48,47,48,59,36,37,49,36,49,48,37,38,50,37,50,49,38,39,51,38,51,50,39,40,52,39,52,51,40,41,53,40,53,52,41,42,54,41,54,53,42,43,55,42,55,54,43,44,56,43,56,55,44,45,57,44,57,56,45,46,58,45,58,57,46,47,59,46,59,58,59,48,60,59,60,71,48,49,61,48,61,60,49,50,62,49,62,61,50,51,63,50,63,62,51,52,64,51,64,63,52,53,65,52,65,64,53,54,66,53,66,65,54,55,67,54,67,66,55,56,68,55,68,67,56,57,69,56,69,68,57,58,70,57,70,69,58,59,71,58,71,70,71,60,72,71,72,83,60,61,73,60,73,72,61,62,74,61,74,73,62,63,75,62,75,74,63,64,76,63,76,75,64,65,77,64,77,76,65,66,78,65,78,77,66,67,79,66,79,78,67,68,80,67,80,79,68,69,81,68,81,80,69,70,82,69,82,81,70,71,83,70,83,82,83,72,73,73,74,75,75,76,77,77,78,79,79,80,81,81,82,83,83,73,75,75,77,79,79,81,83,75,79,83]],[0xf6f5ec,[0,-553,93,48,-553,81,84,-553,46,97,-553,0,84,-553,-46,48,-553,-81,0,-553,-93,-48,-553,-81,-84,-553,-46,-97,-553,0,-84,-553,46,-48,-553,81,0,-387,97,46,-387,84,80,-387,48,92,-387,0,80,-387,-48,46,-387,-84,0,-387,-97,-46,-387,-84,-80,-387,-48,-92,-387,0,-80,-387,48,-46,-387,84,-10,-279,117,46,-279,101,86,-279,58,101,-279,0,86,-279,-58,46,-279,-101,-10,-279,-117,-66,-279,-101,-106,-279,-58,-121,-279,0,-106,-279,58,-66,-279,101,-17,-202,121,49,-202,105,97,-202,60,115,-202,0,97,-202,-60,49,-202,-105,-17,-202,-121,-83,-202,-105,-131,-202,-60,-149,-202,0,-131,-202,60,-83,-202,105],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,37,37,38,39,39,40,41,41,42,43,43,44,45,45,46,47,47,37,39,39,41,43,43,45,47,39,43,47]],[1060232,[-8,-470,103,44,-470,89,81,-470,52,95,-470,0,81,-470,-52,44,-470,-89,-8,-470,-103,-60,-470,-89,-97,-470,-52,-111,-470,0,-97,-470,52,-60,-470,89,-8,-451,107,46,-451,93,85,-451,54,99,-451,0,85,-451,-54,46,-451,-93,-8,-451,-107,-62,-451,-93,-101,-451,-54,-115,-451,0,-101,-451,54,-62,-451,93],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,13,15,15,17,19,19,21,23,15,19,23]],[1060232,[-8,-290,121,52,-290,105,97,-290,60,113,-290,0,97,-290,-60,52,-290,-105,-8,-290,-121,-68,-290,-105,-113,-290,-60,-129,-290,0,-113,-290,60,-68,-290,105,-8,-271,125,54,-271,108,100,-271,62,117,-271,0,100,-271,-62,54,-271,-108,-8,-271,-125,-70,-271,-108,-116,-271,-62,-133,-271,0,-116,-271,62,-70,-271,108],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,13,15,15,17,19,19,21,23,15,19,23]],[1060232,[-8,-246,129,56,-246,112,104,-246,64,121,-246,0,104,-246,-64,56,-246,-112,-8,-246,-129,-72,-246,-112,-120,-246,-64,-137,-246,0,-120,-246,64,-72,-246,112,-8,-227,133,58,-227,115,107,-227,66,125,-227,0,107,-227,-66,58,-227,-115,-8,-227,-133,-74,-227,-115,-123,-227,-66,-141,-227,0,-123,-227,66,-74,-227,115],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,13,15,15,17,19,19,21,23,15,19,23]]],shoe:[[1052443,[76,-144,102,154,-144,94,220,-144,72,264,-144,39,280,-144,0,264,-144,-39,220,-144,-72,154,-144,-94,76,-144,-102,-2,-144,-94,-68,-144,-72,-112,-144,-39,-128,-144,0,-112,-144,39,-68,-144,72,-2,-144,94,76,-132,119,162,-132,110,235,-132,84,284,-132,46,301,-132,0,284,-132,-46,235,-132,-84,162,-132,-110,76,-132,-119,-10,-132,-110,-83,-132,-84,-132,-132,-46,-149,-132,0,-132,-132,46,-83,-132,84,-10,-132,110,76,-99,119,162,-99,110,236,-99,84,285,-99,46,302,-99,0,285,-99,-46,236,-99,-84,162,-99,-110,76,-99,-119,-10,-99,-110,-84,-99,-84,-133,-99,-46,-150,-99,0,-133,-99,46,-84,-99,84,-10,-99,110],[1,0,15,15,14,13,13,12,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,15,13,13,11,9,9,7,5,5,3,1,1,13,9,9,5,1,15,0,16,15,16,31,0,1,17,0,17,16,1,2,18,1,18,17,2,3,19,2,19,18,3,4,20,3,20,19,4,5,21,4,21,20,5,6,22,5,22,21,6,7,23,6,23,22,7,8,24,7,24,23,8,9,25,8,25,24,9,10,26,9,26,25,10,11,27,10,27,26,11,12,28,11,28,27,12,13,29,12,29,28,13,14,30,13,30,29,14,15,31,14,31,30,31,16,32,31,32,47,16,17,33,16,33,32,17,18,34,17,34,33,18,19,35,18,35,34,19,20,36,19,36,35,20,21,37,20,37,36,21,22,38,21,38,37,22,23,39,22,39,38,23,24,40,23,40,39,24,25,41,24,41,40,25,26,42,25,42,41,26,27,43,26,43,42,27,28,44,27,44,43,28,29,45,28,45,44,29,30,46,29,46,45,30,31,47,30,47,46,47,32,33,33,34,35,35,36,37,37,38,39,39,40,41,41,42,43,43,44,45,45,46,47,47,33,35,35,37,39,39,41,43,43,45,47,47,35,39,39,43,47]],[0xf6f5ec,[77,-114,123,165,-114,114,240,-114,87,290,-114,47,308,-114,0,290,-114,-47,240,-114,-87,165,-114,-114,77,-114,-123,-11,-114,-114,-86,-114,-87,-136,-114,-47,-154,-114,0,-136,-114,47,-86,-114,87,-11,-114,114,77,-84,121,165,-84,112,239,-84,86,289,-84,46,306,-84,0,289,-84,-46,239,-84,-86,165,-84,-112,77,-84,-121,-11,-84,-112,-85,-84,-86,-135,-84,-46,-152,-84,0,-135,-84,46,-85,-84,86,-11,-84,112],[1,0,15,15,14,13,13,12,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,15,13,13,11,9,9,7,5,5,3,1,1,13,9,9,5,1,15,0,16,15,16,31,0,1,17,0,17,16,1,2,18,1,18,17,2,3,19,2,19,18,3,4,20,3,20,19,4,5,21,4,21,20,5,6,22,5,22,21,6,7,23,6,23,22,7,8,24,7,24,23,8,9,25,8,25,24,9,10,26,9,26,25,10,11,27,10,27,26,11,12,28,11,28,27,12,13,29,12,29,28,13,14,30,13,30,29,14,15,31,14,31,30,31,16,17,17,18,19,19,20,21,21,22,23,23,24,25,25,26,27,27,28,29,29,30,31,31,17,19,19,21,23,23,25,27,27,29,31,31,19,23,23,27,31]],[1060232,[75,-90,116,184,-90,100,264,-90,58,293,-90,0,264,-90,-58,184,-90,-100,75,-90,-116,-34,-90,-100,-114,-90,-58,-143,-90,0,-114,-90,58,-34,-90,100,74,-47,115,180,-47,100,258,-47,58,286,-47,0,258,-47,-58,180,-47,-100,74,-47,-115,-32,-47,-100,-110,-47,-58,-138,-47,0,-110,-47,58,-32,-47,100,55,-15,109,146,-15,94,213,-15,54,238,-15,0,213,-15,-54,146,-15,-94,55,-15,-109,-36,-15,-94,-103,-15,-54,-128,-15,0,-103,-15,54,-36,-15,94,14,28,106,80,28,92,127,28,53,145,28,0,127,28,-53,80,28,-92,14,28,-106,-52,28,-92,-99,28,-53,-117,28,0,-99,28,53,-52,28,92,0,78,98,50,78,85,86,78,49,99,78,0,86,78,-49,50,78,-85,0,78,-98,-50,78,-85,-86,78,-49,-99,78,0,-86,78,49,-50,78,85,0,153,101,50,153,87,87,153,50,100,153,0,87,153,-50,50,153,-87,0,153,-101,-50,153,-87,-87,153,-50,-100,153,0,-87,153,50,-50,153,87],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,48,47,48,59,36,37,49,36,49,48,37,38,50,37,50,49,38,39,51,38,51,50,39,40,52,39,52,51,40,41,53,40,53,52,41,42,54,41,54,53,42,43,55,42,55,54,43,44,56,43,56,55,44,45,57,44,57,56,45,46,58,45,58,57,46,47,59,46,59,58,59,48,60,59,60,71,48,49,61,48,61,60,49,50,62,49,62,61,50,51,63,50,63,62,51,52,64,51,64,63,52,53,65,52,65,64,53,54,66,53,66,65,54,55,67,54,67,66,55,56,68,55,68,67,56,57,69,56,69,68,57,58,70,57,70,69,58,59,71,58,71,70,71,60,61,61,62,63,63,64,65,65,66,67,67,68,69,69,70,71,71,61,63,63,65,67,67,69,71,63,67,71]],[0xffbf27,[-88,-75,-68,93,8,-90,-92,-67,-72,88,18,-95,-94,-64,-81,84,22,-106,-94,-68,-90,85,17,-117,-90,-77,-94,89,6,-122,-86,-85,-90,94,-4,-117,-84,-88,-81,98,-8,-106,-84,-84,-72,97,-3,-95],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xffbf27,[88,8,-91,183,-70,-90,95,16,-95,186,-66,-92,99,19,-106,187,-65,-97,96,15,-117,186,-66,-102,90,6,-121,183,-70,-104,83,-2,-117,180,-74,-102,79,-5,-106,179,-75,-97,82,-1,-95,180,-74,-92],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xffbf27,[-90,-77,94,89,6,122,-94,-68,90,85,17,117,-94,-64,81,84,22,106,-92,-67,72,88,18,95,-88,-75,68,93,8,90,-84,-84,72,97,-3,95,-84,-88,81,98,-8,106,-86,-85,90,94,-4,117],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]],[0xffbf27,[90,6,121,183,-70,104,96,15,117,186,-66,102,99,19,106,187,-65,97,95,16,95,186,-66,92,88,8,91,183,-70,90,82,-1,95,180,-74,92,79,-5,106,179,-75,97,83,-2,117,180,-74,102],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]],[0xffbf27,[0,108,106,53,108,92,92,108,53,106,108,0,92,108,-53,53,108,-92,0,108,-106,-53,108,-92,-92,108,-53,-106,108,0,-92,108,53,-53,108,92,0,137,109,54,137,94,94,137,54,109,137,0,94,137,-54,54,137,-94,0,137,-109,-54,137,-94,-94,137,-54,-109,137,0,-94,137,54,-54,137,94],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,13,15,15,17,19,19,21,23,15,19,23]],[0xf6f5ec,[79,50,-67,91,43,69,85,55,-67,97,48,69,93,54,-68,105,47,68,98,48,-69,110,41,67,97,40,-69,109,33,67,91,35,-69,103,28,67,83,36,-68,95,29,68,78,42,-67,90,35,69],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xf6f5ec,[108,36,-67,120,29,69,114,41,-67,126,34,69,122,40,-68,134,33,68,127,34,-69,139,27,67,126,26,-69,138,19,67,120,21,-69,132,14,67,112,22,-68,124,15,68,107,28,-67,119,21,69],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xf6f5ec,[137,22,-67,149,15,69,143,27,-67,155,20,69,151,26,-68,163,19,68,156,20,-69,168,13,67,155,12,-69,167,5,67,149,7,-69,161,0,67,141,8,-68,153,1,68,136,14,-67,148,7,69],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xf6f5ec,[166,8,-67,178,1,69,172,13,-67,184,6,69,180,12,-68,192,5,68,185,6,-69,197,-1,67,184,-2,-69,196,-9,67,178,-7,-69,190,-14,67,170,-6,-68,182,-13,68,165,0,-67,177,-7,69],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]]]},7:{torso:[[0xda8850,[0,674,142,96,674,123,166,674,71,192,674,0,166,674,-71,96,674,-123,0,674,-142,-96,674,-123,-166,674,-71,-192,674,0,-166,674,71,-96,674,123,0,760,130,92,760,113,160,760,65,185,760,0,160,760,-65,92,760,-113,0,760,-130,-92,760,-113,-160,760,-65,-185,760,0,-160,760,65,-92,760,113,0,836,109,62,836,94,107,836,54,124,836,0,107,836,-54,62,836,-94,0,836,-109,-62,836,-94,-107,836,-54,-124,836,0,-107,836,54,-62,836,94,0,938,122,50,938,109,87,938,73,100,938,24,87,938,-25,50,938,-61,0,938,-74,-50,938,-61,-87,938,-25,-100,938,24,-87,938,73,-50,938,109,0,1012,132,55,1012,118,95,1012,80,110,1012,29,95,1012,-22,55,1012,-60,0,1012,-74,-55,1012,-60,-95,1012,-22,-110,1012,29,-95,1012,80,-55,1012,118],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,48,47,48,59,36,37,49,36,49,48,37,38,50,37,50,49,38,39,51,38,51,50,39,40,52,39,52,51,40,41,53,40,53,52,41,42,54,41,54,53,42,43,55,42,55,54,43,44,56,43,56,55,44,45,57,44,57,56,45,46,58,45,58,57,46,47,59,46,59,58,59,48,49,49,50,51,51,52,53,53,54,55,55,56,57,57,58,59,59,49,51,51,53,55,55,57,59,51,55,59]],[43672,[0,-160,203,155,-160,176,268,-160,102,310,-160,0,268,-160,-102,155,-160,-176,0,-160,-203,-155,-160,-176,-268,-160,-102,-310,-160,0,-268,-160,102,-155,-160,176,0,-70,199,149,-70,172,258,-70,100,298,-70,0,258,-70,-100,149,-70,-172,0,-70,-199,-149,-70,-172,-258,-70,-100,-298,-70,0,-258,-70,100,-149,-70,172,0,120,172,118,120,149,205,120,86,237,120,0,205,120,-86,118,120,-149,0,120,-172,-118,120,-149,-205,120,-86,-237,120,0,-205,120,86,-118,120,149,0,194,159,112,194,138,193,194,80,223,194,0,193,194,-80,112,194,-138,0,194,-159,-112,194,-138,-193,194,-80,-223,194,0,-193,194,80,-112,194,138,0,244,169,124,244,146,216,244,84,249,244,0,216,244,-84,124,244,-146,0,244,-169,-124,244,-146,-216,244,-84,-249,244,0,-216,244,84,-124,244,146,0,274,165,119,274,143,206,274,82,238,274,0,206,274,-82,119,274,-143,0,274,-165,-119,274,-143,-206,274,-82,-238,274,0,-206,274,82,-119,274,143,0,404,184,137,404,159,237,404,92,274,404,0,237,404,-92,137,404,-159,0,404,-184,-137,404,-159,-237,404,-92,-274,404,0,-237,404,92,-137,404,159,0,572,211,166,572,183,287,572,106,331,572,0,287,572,-106,166,572,-183,0,572,-211,-166,572,-183,-287,572,-106,-331,572,0,-287,572,106,-166,572,183,0,683,184,172,683,159,298,683,92,344,683,0,298,683,-92,172,683,-159,0,683,-184,-172,683,-159,-298,683,-92,-344,683,0,-298,683,92,-172,683,159,0,761,153,130,761,133,225,761,76,260,761,0,225,761,-76,130,761,-133,0,761,-153,-130,761,-133,-225,761,-76,-260,761,0,-225,761,76,-130,761,133,0,818,125,74,818,108,127,818,62,147,818,0,127,818,-62,74,818,-108,0,818,-125,-74,818,-108,-127,818,-62,-147,818,0,-127,818,62,-74,818,108],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,48,47,48,59,36,37,49,36,49,48,37,38,50,37,50,49,38,39,51,38,51,50,39,40,52,39,52,51,40,41,53,40,53,52,41,42,54,41,54,53,42,43,55,42,55,54,43,44,56,43,56,55,44,45,57,44,57,56,45,46,58,45,58,57,46,47,59,46,59,58,59,48,60,59,60,71,48,49,61,48,61,60,49,50,62,49,62,61,50,51,63,50,63,62,51,52,64,51,64,63,52,53,65,52,65,64,53,54,66,53,66,65,54,55,67,54,67,66,55,56,68,55,68,67,56,57,69,56,69,68,57,58,70,57,70,69,58,59,71,58,71,70,71,60,72,71,72,83,60,61,73,60,73,72,61,62,74,61,74,73,62,63,75,62,75,74,63,64,76,63,76,75,64,65,77,64,77,76,65,66,78,65,78,77,66,67,79,66,79,78,67,68,80,67,80,79,68,69,81,68,81,80,69,70,82,69,82,81,70,71,83,70,83,82,83,72,84,83,84,95,72,73,85,72,85,84,73,74,86,73,86,85,74,75,87,74,87,86,75,76,88,75,88,87,76,77,89,76,89,88,77,78,90,77,90,89,78,79,91,78,91,90,79,80,92,79,92,91,80,81,93,80,93,92,81,82,94,81,94,93,82,83,95,82,95,94,95,84,96,95,96,107,84,85,97,84,97,96,85,86,98,85,98,97,86,87,99,86,99,98,87,88,100,87,100,99,88,89,101,88,101,100,89,90,102,89,102,101,90,91,103,90,103,102,91,92,104,91,104,103,92,93,105,92,105,104,93,94,106,93,106,105,94,95,107,94,107,106,107,96,108,107,108,119,96,97,109,96,109,108,97,98,110,97,110,109,98,99,111,98,111,110,99,100,112,99,112,111,100,101,113,100,113,112,101,102,114,101,114,113,102,103,115,102,115,114,103,104,116,103,116,115,104,105,117,104,117,116,105,106,118,105,118,117,106,107,119,106,119,118,119,108,120,119,120,131,108,109,121,108,121,120,109,110,122,109,122,121,110,111,123,110,123,122,111,112,124,111,124,123,112,113,125,112,125,124,113,114,126,113,126,125,114,115,127,114,127,126,115,116,128,115,128,127,116,117,129,116,129,128,117,118,130,117,130,129,118,119,131,118,131,130,131,120,121,121,122,123,123,124,125,125,126,127,127,128,129,129,130,131,131,121,123,123,125,127,127,129,131,123,127,131]],[542807,[0,746,148,88,746,128,152,746,74,175,746,0,152,746,-74,88,746,-128,0,746,-148,-88,746,-128,-152,746,-74,-175,746,0,-152,746,74,-88,746,128,0,803,148,80,803,128,139,803,74,161,803,0,139,803,-74,80,803,-128,0,803,-148,-80,803,-128,-139,803,-74,-161,803,0,-139,803,74,-80,803,128,0,882,131,76,882,113,132,882,66,152,882,0,132,882,-66,76,882,-113,0,882,-131,-76,882,-113,-132,882,-66,-152,882,0,-132,882,66,-76,882,113],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,25,25,26,27,27,28,29,29,30,31,31,32,33,33,34,35,35,25,27,27,29,31,31,33,35,27,31,35]],[0xffbf27,[0,862,142,80,862,123,139,862,71,160,862,0,139,862,-71,80,862,-123,0,862,-142,-80,862,-123,-139,862,-71,-160,862,0,-139,862,71,-80,862,123,0,885,141,79,885,122,137,885,70,158,885,0,137,885,-70,79,885,-122,0,885,-141,-79,885,-122,-137,885,-70,-158,885,0,-137,885,70,-79,885,122],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,13,15,15,17,19,19,21,23,15,19,23]],[542807,[-29,148,174,29,148,174,29,148,183,-29,148,183,-24,409,185,24,409,185,24,409,194,-24,409,194,-26,572,212,26,572,212,26,572,221,-26,572,221,-23,685,186,23,685,186,23,685,195,-23,685,195,-22,764,157,22,764,157,22,764,166,-22,764,166,-25,882,138,25,882,138,25,882,147,-25,882,147],[0,1,2,0,2,3,3,7,4,3,4,0,0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,7,11,8,7,8,4,4,8,9,4,9,5,5,9,10,5,10,6,6,10,11,6,11,7,11,15,12,11,12,8,8,12,13,8,13,9,9,13,14,9,14,10,10,14,15,10,15,11,15,19,16,15,16,12,12,16,17,12,17,13,13,17,18,13,18,14,14,18,19,14,19,15,19,23,20,19,20,16,16,20,21,16,21,17,17,21,22,17,22,18,18,22,23,18,23,19,20,23,22,20,22,21]],[0xffbf27,[-124,799,97,-298,731,98,-121,791,93,-295,723,94,-120,788,85,-294,720,86,-121,791,77,-295,723,78,-124,799,73,-298,731,74,-127,807,77,-301,739,78,-128,810,85,-302,742,86,-127,807,93,-301,739,94],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[542807,[-169,192,118,-153,192,118,-153,192,127,-169,192,127,-243,350,107,-189,350,107,-189,350,116,-243,350,116,-303,653,93,-291,653,93,-291,653,102,-303,653,102],[0,1,2,0,2,3,3,7,4,3,4,0,0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,7,11,8,7,8,4,4,8,9,4,9,5,5,9,10,5,10,6,6,10,11,6,11,7,8,11,10,8,10,9]],[0xffbf27,[-1,336,202,-96,336,191,-1,329,199,-95,328,187,0,326,192,-94,324,179,1,329,185,-93,328,171,1,336,182,-92,336,167,1,343,185,-93,344,171,0,346,192,-94,348,179,-1,343,199,-95,344,187],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xffbf27,[-87,346,196,-87,352,190,-87,355,181,-87,352,172,-87,346,166,-79,341,196,-74,344,190,-71,346,181,-74,344,172,-79,341,166,-79,331,196,-74,328,190,-71,326,181,-74,328,172,-79,331,166,-87,326,196,-87,320,190,-87,317,181,-87,320,172,-87,326,166,-87,336,198,-95,331,196,-100,328,190,-103,326,181,-100,328,172,-95,331,166,-95,341,196,-100,344,190,-103,346,181,-100,344,172,-95,341,166,-87,336,164],[4,3,8,4,8,9,2,1,6,2,6,7,0,20,5,31,4,9,3,2,7,3,7,8,1,0,5,1,5,6,5,20,10,31,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,31,14,19,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,20,15,31,19,25,18,17,23,18,23,24,16,15,21,16,21,22,19,18,24,19,24,25,17,16,22,17,22,23,15,20,21,31,25,30,24,23,28,24,28,29,22,21,26,22,26,27,25,24,29,25,29,30,23,22,27,23,27,28,21,20,26,29,28,2,29,2,3,27,26,0,27,0,1,30,29,3,30,3,4,28,27,1,28,1,2,26,20,0,31,30,4]],[0xffbf27,[-1,451,221,-96,451,210,-1,444,218,-95,443,206,0,441,211,-94,439,198,1,444,204,-93,443,190,1,451,201,-92,451,186,1,458,204,-93,459,190,0,461,211,-94,463,198,-1,458,218,-95,459,206],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xffbf27,[-87,460,215,-87,467,208,-87,470,200,-87,467,192,-87,460,185,-79,456,215,-74,459,208,-71,460,200,-74,459,192,-79,456,185,-79,446,215,-74,443,208,-71,442,200,-74,443,192,-79,446,185,-87,442,215,-87,435,208,-87,432,200,-87,435,192,-87,442,185,-87,451,217,-95,446,215,-100,443,208,-103,442,200,-100,443,192,-95,446,185,-95,456,215,-100,459,208,-103,460,200,-100,459,192,-95,456,185,-87,451,183],[31,4,9,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,20,5,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,5,20,10,31,9,14,8,7,12,8,12,13,14,13,18,14,18,19,12,11,16,12,16,17,10,20,15,31,14,19,13,12,17,13,17,18,11,10,15,11,15,16,19,18,24,19,24,25,17,16,22,17,22,23,15,20,21,31,19,25,18,17,23,18,23,24,16,15,21,16,21,22,25,24,29,25,29,30,23,22,27,23,27,28,21,20,26,31,25,30,24,23,28,24,28,29,22,21,26,22,26,27,30,29,3,30,3,4,28,27,1,28,1,2,26,20,0,31,30,4,29,28,2,29,2,3,27,26,0,27,0,1]],[0xffbf27,[-1,566,237,-96,566,226,-1,559,234,-95,558,222,0,556,227,-94,554,214,1,559,220,-93,558,206,1,566,217,-92,566,202,1,573,220,-93,574,206,0,576,227,-94,578,214,-1,573,234,-95,574,222],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xffbf27,[-87,576,231,-87,582,224,-87,585,216,-87,582,208,-87,576,201,-79,571,231,-74,574,224,-71,576,216,-74,574,208,-79,571,201,-79,561,231,-74,558,224,-71,556,216,-74,558,208,-79,561,201,-87,556,231,-87,550,224,-87,547,216,-87,550,208,-87,556,201,-87,566,233,-95,561,231,-100,558,224,-103,556,216,-100,558,208,-95,561,201,-95,571,231,-100,574,224,-103,576,216,-100,574,208,-95,571,201,-87,566,199],[4,3,8,4,8,9,2,1,6,2,6,7,0,20,5,31,4,9,3,2,7,3,7,8,1,0,5,1,5,6,7,6,11,7,11,12,5,20,10,31,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,10,20,15,31,14,19,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,31,19,25,18,17,23,18,23,24,16,15,21,16,21,22,19,18,24,19,24,25,17,16,22,17,22,23,15,20,21,31,25,30,24,23,28,24,28,29,22,21,26,22,26,27,25,24,29,25,29,30,23,22,27,23,27,28,21,20,26,31,30,4,29,28,2,29,2,3,27,26,0,27,0,1,30,29,3,30,3,4,28,27,1,28,1,2,26,20,0]],[0xffbf27,[-1,681,211,-96,681,200,-1,674,208,-95,673,196,0,671,201,-94,669,188,1,674,194,-93,673,180,1,681,191,-92,681,176,1,688,194,-93,689,180,0,691,201,-94,693,188,-1,688,208,-95,689,196],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xffbf27,[-87,690,205,-87,697,198,-87,700,190,-87,697,182,-87,690,175,-79,686,205,-74,689,198,-71,690,190,-74,689,182,-79,686,175,-79,676,205,-74,673,198,-71,672,190,-74,673,182,-79,676,175,-87,672,205,-87,665,198,-87,662,190,-87,665,182,-87,672,175,-87,681,207,-95,676,205,-100,673,198,-103,672,190,-100,673,182,-95,676,175,-95,686,205,-100,689,198,-103,690,190,-100,689,182,-95,686,175,-87,681,173],[31,4,9,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,20,5,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,5,20,10,31,9,14,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,20,15,31,14,19,13,12,17,13,17,18,19,18,24,19,24,25,17,16,22,17,22,23,15,20,21,31,19,25,18,17,23,18,23,24,16,15,21,16,21,22,25,24,29,25,29,30,23,22,27,23,27,28,21,20,26,31,25,30,24,23,28,24,28,29,22,21,26,22,26,27,30,29,3,30,3,4,28,27,1,28,1,2,26,20,0,31,30,4,29,28,2,29,2,3,27,26,0,27,0,1]],[0xffbf27,[124,799,97,298,731,98,127,807,93,301,739,94,128,810,85,302,742,86,127,807,77,301,739,78,124,799,73,298,731,74,121,791,77,295,723,78,120,788,85,294,720,86,121,791,93,295,723,94],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[542807,[153,192,118,169,192,118,169,192,127,153,192,127,189,350,107,243,350,107,243,350,116,189,350,116,291,653,93,303,653,93,303,653,102,291,653,102],[0,1,2,0,2,3,3,7,4,3,4,0,0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,7,11,8,7,8,4,4,8,9,4,9,5,5,9,10,5,10,6,6,10,11,6,11,7,8,11,10,8,10,9]],[0xffbf27,[1,336,202,96,336,191,1,343,199,95,344,187,0,346,192,94,348,179,-1,343,185,93,344,171,-1,336,182,92,336,167,-1,329,185,93,328,171,0,326,192,94,324,179,1,329,199,95,328,187],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xffbf27,[87,346,196,87,352,190,87,355,181,87,352,172,87,346,166,95,341,196,100,344,190,103,346,181,100,344,172,95,341,166,95,331,196,100,328,190,103,326,181,100,328,172,95,331,166,87,326,196,87,320,190,87,317,181,87,320,172,87,326,166,87,336,198,79,331,196,74,328,190,71,326,181,74,328,172,79,331,166,79,341,196,74,344,190,71,346,181,74,344,172,79,341,166,87,336,164],[4,3,8,4,8,9,2,1,6,2,6,7,0,20,5,31,4,9,3,2,7,3,7,8,1,0,5,1,5,6,9,8,13,9,13,14,7,6,11,7,11,12,5,20,10,31,9,14,8,7,12,8,12,13,6,5,10,6,10,11,12,11,16,12,16,17,10,20,15,31,14,19,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,15,20,21,31,19,25,18,17,23,18,23,24,16,15,21,16,21,22,19,18,24,19,24,25,17,16,22,17,22,23,31,25,30,24,23,28,24,28,29,22,21,26,22,26,27,25,24,29,25,29,30,23,22,27,23,27,28,21,20,26,31,30,4,29,28,2,29,2,3,27,26,0,27,0,1,30,29,3,30,3,4,28,27,1,28,1,2,26,20,0]],[0xffbf27,[1,451,221,96,451,210,1,458,218,95,459,206,0,461,211,94,463,198,-1,458,204,93,459,190,-1,451,201,92,451,186,-1,444,204,93,443,190,0,441,211,94,439,198,1,444,218,95,443,206],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xffbf27,[87,460,215,87,467,208,87,470,200,87,467,192,87,460,185,95,456,215,100,459,208,103,460,200,100,459,192,95,456,185,95,446,215,100,443,208,103,442,200,100,443,192,95,446,185,87,442,215,87,435,208,87,432,200,87,435,192,87,442,185,87,451,217,79,446,215,74,443,208,71,442,200,74,443,192,79,446,185,79,456,215,74,459,208,71,460,200,74,459,192,79,456,185,87,451,183],[0,20,5,31,4,9,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,31,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,5,20,10,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,20,15,31,14,19,16,15,21,16,21,22,19,18,24,19,24,25,17,16,22,17,22,23,15,20,21,31,19,25,18,17,23,18,23,24,25,24,29,25,29,30,23,22,27,23,27,28,21,20,26,31,25,30,24,23,28,24,28,29,22,21,26,22,26,27,30,29,3,30,3,4,28,27,1,28,1,2,26,20,0,31,30,4,29,28,2,29,2,3,27,26,0,27,0,1]],[0xffbf27,[1,566,237,96,566,226,1,573,234,95,574,222,0,576,227,94,578,214,-1,573,220,93,574,206,-1,566,217,92,566,202,-1,559,220,93,558,206,0,556,227,94,554,214,1,559,234,95,558,222],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xffbf27,[87,576,231,87,582,224,87,585,216,87,582,208,87,576,201,95,571,231,100,574,224,103,576,216,100,574,208,95,571,201,95,561,231,100,558,224,103,556,216,100,558,208,95,561,201,87,556,231,87,550,224,87,547,216,87,550,208,87,556,201,87,566,233,79,561,231,74,558,224,71,556,216,74,558,208,79,561,201,79,571,231,74,574,224,71,576,216,74,574,208,79,571,201,87,566,199],[1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,20,5,31,4,9,3,2,7,3,7,8,9,8,13,9,13,14,7,6,11,7,11,12,5,20,10,31,9,14,8,7,12,8,12,13,6,5,10,6,10,11,14,13,18,14,18,19,12,11,16,12,16,17,10,20,15,31,14,19,13,12,17,13,17,18,11,10,15,11,15,16,17,16,22,17,22,23,15,20,21,31,19,25,18,17,23,18,23,24,16,15,21,16,21,22,19,18,24,19,24,25,21,20,26,31,25,30,24,23,28,24,28,29,22,21,26,22,26,27,25,24,29,25,29,30,23,22,27,23,27,28,31,30,4,29,28,2,29,2,3,27,26,0,27,0,1,30,29,3,30,3,4,28,27,1,28,1,2,26,20,0]],[0xffbf27,[1,681,211,96,681,200,1,688,208,95,689,196,0,691,201,94,693,188,-1,688,194,93,689,180,-1,681,191,92,681,176,-1,674,194,93,673,180,0,671,201,94,669,188,1,674,208,95,673,196],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xffbf27,[87,690,205,87,697,198,87,700,190,87,697,182,87,690,175,95,686,205,100,689,198,103,690,190,100,689,182,95,686,175,95,676,205,100,673,198,103,672,190,100,673,182,95,676,175,87,672,205,87,665,198,87,662,190,87,665,182,87,672,175,87,681,207,79,676,205,74,673,198,71,672,190,74,673,182,79,676,175,79,686,205,74,689,198,71,690,190,74,689,182,79,686,175,87,681,173],[31,4,9,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,20,5,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,5,20,10,31,9,14,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,20,15,31,14,19,13,12,17,13,17,18,19,18,24,19,24,25,17,16,22,17,22,23,15,20,21,31,19,25,18,17,23,18,23,24,16,15,21,16,21,22,25,24,29,25,29,30,23,22,27,23,27,28,21,20,26,31,25,30,24,23,28,24,28,29,22,21,26,22,26,27,30,29,3,30,3,4,28,27,1,28,1,2,26,20,0,31,30,4,29,28,2,29,2,3,27,26,0,27,0,1]],[0xffbf27,[0,346,211,0,353,204,0,356,193,0,353,182,0,346,175,9,341,211,15,345,204,17,346,193,15,345,182,9,341,175,9,331,211,15,327,204,17,326,193,15,327,182,9,331,175,0,326,211,0,319,204,0,316,193,0,319,182,0,326,175,0,336,214,-9,331,211,-15,327,204,-17,326,193,-15,327,182,-9,331,175,-9,341,211,-15,345,204,-17,346,193,-15,345,182,-9,341,175,0,336,172],[4,3,8,4,8,9,2,1,6,2,6,7,0,20,5,31,4,9,3,2,7,3,7,8,1,0,5,1,5,6,5,20,10,31,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,31,14,19,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,20,15,31,19,25,18,17,23,18,23,24,16,15,21,16,21,22,19,18,24,19,24,25,17,16,22,17,22,23,15,20,21,31,25,30,24,23,28,24,28,29,22,21,26,22,26,27,25,24,29,25,29,30,23,22,27,23,27,28,21,20,26,29,28,2,29,2,3,27,26,0,27,0,1,30,29,3,30,3,4,28,27,1,28,1,2,26,20,0,31,30,4]],[0xffbf27,[0,461,230,0,468,222,0,471,212,0,468,202,0,461,194,9,456,230,15,460,222,17,461,212,15,460,202,9,456,194,9,446,230,15,442,222,17,441,212,15,442,202,9,446,194,0,441,230,0,434,222,0,431,212,0,434,202,0,441,194,0,451,233,-9,446,230,-15,442,222,-17,441,212,-15,442,202,-9,446,194,-9,456,230,-15,460,222,-17,461,212,-15,460,202,-9,456,194,0,451,191],[4,3,8,4,8,9,2,1,6,2,6,7,0,20,5,31,4,9,3,2,7,3,7,8,1,0,5,1,5,6,9,8,13,9,13,14,7,6,11,7,11,12,5,20,10,31,9,14,8,7,12,8,12,13,6,5,10,6,10,11,12,11,16,12,16,17,10,20,15,31,14,19,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,15,20,21,31,19,25,18,17,23,18,23,24,16,15,21,16,21,22,19,18,24,19,24,25,17,16,22,17,22,23,31,25,30,24,23,28,24,28,29,22,21,26,22,26,27,25,24,29,25,29,30,23,22,27,23,27,28,21,20,26,31,30,4,29,28,2,29,2,3,27,26,0,27,0,1,30,29,3,30,3,4,28,27,1,28,1,2,26,20,0]],[0xffbf27,[0,576,246,0,583,238,0,586,228,0,583,218,0,576,210,9,571,246,15,575,238,17,576,228,15,575,218,9,571,210,9,561,246,15,557,238,17,556,228,15,557,218,9,561,210,0,556,246,0,549,238,0,546,228,0,549,218,0,556,210,0,566,249,-9,561,246,-15,557,238,-17,556,228,-15,557,218,-9,561,210,-9,571,246,-15,575,238,-17,576,228,-15,575,218,-9,571,210,0,566,207],[31,4,9,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,20,5,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,5,20,10,31,9,14,8,7,12,8,12,13,14,13,18,14,18,19,12,11,16,12,16,17,10,20,15,31,14,19,13,12,17,13,17,18,11,10,15,11,15,16,19,18,24,19,24,25,17,16,22,17,22,23,15,20,21,31,19,25,18,17,23,18,23,24,16,15,21,16,21,22,25,24,29,25,29,30,23,22,27,23,27,28,21,20,26,31,25,30,24,23,28,24,28,29,22,21,26,22,26,27,30,29,3,30,3,4,28,27,1,28,1,2,26,20,0,31,30,4,29,28,2,29,2,3,27,26,0,27,0,1]],[0xffbf27,[0,691,220,0,698,212,0,701,202,0,698,192,0,691,184,9,686,220,15,690,212,17,691,202,15,690,192,9,686,184,9,676,220,15,672,212,17,671,202,15,672,192,9,676,184,0,671,220,0,664,212,0,661,202,0,664,192,0,671,184,0,681,223,-9,676,220,-15,672,212,-17,671,202,-15,672,192,-9,676,184,-9,686,220,-15,690,212,-17,691,202,-15,690,192,-9,686,184,0,681,181],[4,3,8,4,8,9,2,1,6,2,6,7,0,20,5,31,4,9,3,2,7,3,7,8,1,0,5,1,5,6,31,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,5,20,10,31,14,19,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,20,15,31,19,25,18,17,23,18,23,24,16,15,21,16,21,22,19,18,24,19,24,25,17,16,22,17,22,23,15,20,21,24,23,28,24,28,29,22,21,26,22,26,27,25,24,29,25,29,30,23,22,27,23,27,28,21,20,26,31,25,30,27,26,0,27,0,1,30,29,3,30,3,4,28,27,1,28,1,2,26,20,0,31,30,4,29,28,2,29,2,3]],[0xffbf27,[0,-164,209,158,-164,181,273,-164,104,315,-164,0,273,-164,-104,158,-164,-181,0,-164,-209,-158,-164,-181,-273,-164,-104,-315,-164,0,-273,-164,104,-158,-164,181,0,-143,208,156,-143,180,271,-143,104,313,-143,0,271,-143,-104,156,-143,-180,0,-143,-208,-156,-143,-180,-271,-143,-104,-313,-143,0,-271,-143,104,-156,-143,180],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,13,15,15,17,19,19,21,23,15,19,23]]],hip:[[1712178,[0,-145,105,81,-145,91,140,-145,52,162,-145,0,140,-145,-52,81,-145,-91,0,-145,-105,-81,-145,-91,-140,-145,-52,-162,-145,0,-140,-145,52,-81,-145,91,0,-85,161,122,-85,139,211,-85,80,244,-85,0,211,-85,-80,122,-85,-139,0,-85,-161,-122,-85,-139,-211,-85,-80,-244,-85,0,-211,-85,80,-122,-85,139,0,-20,183,134,-20,158,233,-20,92,269,-20,0,233,-20,-92,134,-20,-158,0,-20,-183,-134,-20,-158,-233,-20,-92,-269,-20,0,-233,-20,92,-134,-20,158,0,99,155,106,99,134,184,99,78,213,99,0,184,99,-78,106,99,-134,0,99,-155,-106,99,-134,-184,99,-78,-213,99,0,-184,99,78,-106,99,134],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,37,37,38,39,39,40,41,41,42,43,43,44,45,45,46,47,47,37,39,39,41,43,43,45,47,39,43,47]],[0xffbf27,[0,24,210,138,24,182,240,24,105,277,24,0,240,24,-105,138,24,-182,0,24,-210,-138,24,-182,-240,24,-105,-277,24,0,-240,24,105,-138,24,182,0,69,201,130,69,174,226,69,100,261,69,0,226,69,-100,130,69,-174,0,69,-201,-130,69,-174,-226,69,-100,-261,69,0,-226,69,100,-130,69,174,0,84,209,134,84,181,231,84,104,267,84,0,231,84,-104,134,84,-181,0,84,-209,-134,84,-181,-231,84,-104,-267,84,0,-231,84,104,-134,84,181,0,151,187,123,151,162,213,151,94,246,151,0,213,151,-94,123,151,-162,0,151,-187,-123,151,-162,-213,151,-94,-246,151,0,-213,151,94,-123,151,162],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,37,37,38,39,39,40,41,41,42,43,43,44,45,45,46,47,47,37,39,39,41,43,43,45,47,39,43,47]],[0xc37412,[0,62,209,134,62,181,231,62,104,267,62,0,231,62,-104,134,62,-181,0,62,-209,-134,62,-181,-231,62,-104,-267,62,0,-231,62,104,-134,62,181,0,79,210,134,79,182,233,79,105,269,79,0,233,79,-105,134,79,-182,0,79,-210,-134,79,-182,-233,79,-105,-269,79,0,-233,79,105,-134,79,182],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,13,15,15,17,19,19,21,23,15,19,23]],[0xffbf27,[9,110,261,15,131,240,18,139,211,15,131,182,9,110,161,26,104,261,45,120,240,52,126,211,45,120,182,26,104,161,33,89,261,57,94,240,66,96,211,57,94,182,33,89,161,28,71,261,48,63,240,56,60,211,48,63,182,28,71,161,12,58,261,20,40,240,23,33,211,20,40,182,12,58,161,-9,54,261,-15,33,240,-18,25,211,-15,33,182,-9,54,161,0,82,269,-26,60,261,-45,44,240,-52,38,211,-45,44,182,-26,60,161,0,82,153,-33,75,261,-57,70,240,-66,68,211,-57,70,182,-33,75,161,-28,93,261,-48,101,240,-56,104,211,-48,101,182,-28,93,161,-12,106,261,-20,124,240,-23,131,211,-20,124,182,-12,106,161],[51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48]],[0xffbf27,[-163,-211,237,-91,-211,237,-91,-211,246,-163,-211,246,-119,-24,248,-45,-24,248,-45,-24,257,-119,-24,257,-60,78,216,6,78,216,6,78,225,-60,78,225],[0,1,2,0,2,3,3,7,4,3,4,0,0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,7,11,8,7,8,4,4,8,9,4,9,5,5,9,10,5,10,6,6,10,11,6,11,7,8,11,10,8,10,9]],[0xc37412,[-126,-195,255,-159,-195,255,-126,-201,253,-159,-201,253,-126,-203,247,-159,-203,247,-126,-201,241,-159,-201,241,-126,-195,239,-159,-195,239,-126,-189,241,-159,-189,241,-126,-187,247,-159,-187,247,-126,-189,253,-159,-189,253],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]],[0xffbf27,[91,-142,237,163,-142,237,163,-142,246,91,-142,246,45,-24,248,119,-24,248,119,-24,257,45,-24,257,-6,78,216,60,78,216,60,78,225,-6,78,225],[0,1,2,0,2,3,3,7,4,3,4,0,0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,7,11,8,7,8,4,4,8,9,4,9,5,5,9,10,5,10,6,6,10,11,6,11,7,8,11,10,8,10,9]],[0xc37412,[126,-126,255,159,-126,255,126,-120,253,159,-120,253,126,-118,247,159,-118,247,126,-120,241,159,-120,241,126,-126,239,159,-126,239,126,-132,241,159,-132,241,126,-134,247,159,-134,247,126,-132,253,159,-132,253],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]]],arm:[[43672,[0,-478,117,60,-478,101,103,-478,58,119,-478,0,103,-478,-58,60,-478,-101,0,-478,-117,-60,-478,-101,-103,-478,-58,-119,-478,0,-103,-478,58,-60,-478,101,0,-438,137,66,-438,119,114,-438,68,132,-438,0,114,-438,-68,66,-438,-119,0,-438,-137,-66,-438,-119,-114,-438,-68,-132,-438,0,-114,-438,68,-66,-438,119,0,-389,119,57,-389,103,99,-389,60,114,-389,0,99,-389,-60,57,-389,-103,0,-389,-119,-57,-389,-103,-99,-389,-60,-114,-389,0,-99,-389,60,-57,-389,103,0,-365,138,71,-365,120,123,-365,69,142,-365,0,123,-365,-69,71,-365,-120,0,-365,-138,-71,-365,-120,-123,-365,-69,-142,-365,0,-123,-365,69,-71,-365,120,0,-321,128,64,-321,111,112,-321,64,129,-321,0,112,-321,-64,64,-321,-111,0,-321,-128,-64,-321,-111,-112,-321,-64,-129,-321,0,-112,-321,64,-64,-321,111,0,-298,146,74,-298,126,127,-298,73,147,-298,0,127,-298,-73,74,-298,-126,0,-298,-146,-74,-298,-126,-127,-298,-73,-147,-298,0,-127,-298,73,-74,-298,126,0,-136,130,70,-136,113,120,-136,65,139,-136,0,120,-136,-65,70,-136,-113,0,-136,-130,-70,-136,-113,-120,-136,-65,-139,-136,0,-120,-136,65,-70,-136,113,0,-28,152,76,-28,132,133,-28,76,153,-28,0,133,-28,-76,76,-28,-132,0,-28,-152,-76,-28,-132,-133,-28,-76,-153,-28,0,-133,-28,76,-76,-28,132,0,64,130,67,64,113,116,64,65,134,64,0,116,64,-65,67,64,-113,0,64,-130,-67,64,-113,-116,64,-65,-134,64,0,-116,64,65,-67,64,113,0,123,84,37,123,73,64,123,42,74,123,0,64,123,-42,37,123,-73,0,123,-84,-37,123,-73,-64,123,-42,-74,123,0,-64,123,42,-37,123,73,0,138,40,18,138,35,30,138,20,35,138,0,30,138,-20,18,138,-35,0,138,-40,-18,138,-35,-30,138,-20,-35,138,0,-30,138,20,-18,138,35],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,48,47,48,59,36,37,49,36,49,48,37,38,50,37,50,49,38,39,51,38,51,50,39,40,52,39,52,51,40,41,53,40,53,52,41,42,54,41,54,53,42,43,55,42,55,54,43,44,56,43,56,55,44,45,57,44,57,56,45,46,58,45,58,57,46,47,59,46,59,58,59,48,60,59,60,71,48,49,61,48,61,60,49,50,62,49,62,61,50,51,63,50,63,62,51,52,64,51,64,63,52,53,65,52,65,64,53,54,66,53,66,65,54,55,67,54,67,66,55,56,68,55,68,67,56,57,69,56,69,68,57,58,70,57,70,69,58,59,71,58,71,70,71,60,72,71,72,83,60,61,73,60,73,72,61,62,74,61,74,73,62,63,75,62,75,74,63,64,76,63,76,75,64,65,77,64,77,76,65,66,78,65,78,77,66,67,79,66,79,78,67,68,80,67,80,79,68,69,81,68,81,80,69,70,82,69,82,81,70,71,83,70,83,82,83,72,84,83,84,95,72,73,85,72,85,84,73,74,86,73,86,85,74,75,87,74,87,86,75,76,88,75,88,87,76,77,89,76,89,88,77,78,90,77,90,89,78,79,91,78,91,90,79,80,92,79,92,91,80,81,93,80,93,92,81,82,94,81,94,93,82,83,95,82,95,94,95,84,96,95,96,107,84,85,97,84,97,96,85,86,98,85,98,97,86,87,99,86,99,98,87,88,100,87,100,99,88,89,101,88,101,100,89,90,102,89,102,101,90,91,103,90,103,102,91,92,104,91,104,103,92,93,105,92,105,104,93,94,106,93,106,105,94,95,107,94,107,106,107,96,108,107,108,119,96,97,109,96,109,108,97,98,110,97,110,109,98,99,111,98,111,110,99,100,112,99,112,111,100,101,113,100,113,112,101,102,114,101,114,113,102,103,115,102,115,114,103,104,116,103,116,115,104,105,117,104,117,116,105,106,118,105,118,117,106,107,119,106,119,118,119,108,120,119,120,131,108,109,121,108,121,120,109,110,122,109,122,121,110,111,123,110,123,122,111,112,124,111,124,123,112,113,125,112,125,124,113,114,126,113,126,125,114,115,127,114,127,126,115,116,128,115,128,127,116,117,129,116,129,128,117,118,130,117,130,129,118,119,131,118,131,130,131,120,121,121,122,123,123,124,125,125,126,127,127,128,129,129,130,131,131,121,123,123,125,127,127,129,131,123,127,131]],[542807,[0,-411,143,72,-411,124,124,-411,72,143,-411,0,124,-411,-72,72,-411,-124,0,-411,-143,-72,-411,-124,-124,-411,-72,-143,-411,0,-124,-411,72,-72,-411,124,0,-383,145,72,-383,126,126,-383,72,145,-383,0,126,-383,-72,72,-383,-126,0,-383,-145,-72,-383,-126,-126,-383,-72,-145,-383,0,-126,-383,72,-72,-383,126],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,13,15,15,17,19,19,21,23,15,19,23]],[542807,[0,-370,143,72,-370,124,124,-370,72,143,-370,0,124,-370,-72,72,-370,-124,0,-370,-143,-72,-370,-124,-124,-370,-72,-143,-370,0,-124,-370,72,-72,-370,124,0,-342,145,72,-342,126,126,-342,72,145,-342,0,126,-342,-72,72,-342,-126,0,-342,-145,-72,-342,-126,-126,-342,-72,-145,-342,0,-126,-342,72,-72,-342,126],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,13,15,15,17,19,19,21,23,15,19,23]],[0xffbf27,[0,-389,147,74,-389,127,127,-389,74,147,-389,0,127,-389,-74,74,-389,-127,0,-389,-147,-74,-389,-127,-127,-389,-74,-147,-389,0,-127,-389,74,-74,-389,127,0,-370,148,74,-370,128,128,-370,74,148,-370,0,128,-370,-74,74,-370,-128,0,-370,-148,-74,-370,-128,-128,-370,-74,-148,-370,0,-128,-370,74,-74,-370,128],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,13,15,15,17,19,19,21,23,15,19,23]],[542807,[-112,-62,96,-32,-296,155,-109,-61,94,-22,-294,150,-107,-61,91,-17,-294,140,-108,-62,88,-20,-297,130,-112,-64,86,-30,-302,125,-115,-65,88,-40,-304,130,-117,-65,91,-45,-304,140,-116,-64,94,-42,-301,150],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[542807,[112,-62,96,32,-296,155,116,-64,94,42,-301,150,117,-65,91,45,-304,140,115,-65,88,40,-304,130,112,-64,86,30,-302,125,108,-62,88,20,-297,130,107,-61,91,17,-294,140,109,-61,94,22,-294,150],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xffbf27,[0,-153,145,74,-153,126,129,-153,72,149,-153,0,129,-153,-72,74,-153,-126,0,-153,-145,-74,-153,-126,-129,-153,-72,-149,-153,0,-129,-153,72,-74,-153,126,0,-136,147,75,-136,127,130,-136,74,150,-136,0,130,-136,-74,75,-136,-127,0,-136,-147,-75,-136,-127,-130,-136,-74,-150,-136,0,-130,-136,74,-75,-136,127],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,13,15,15,17,19,19,21,23,15,19,23]]],forearm:[[43672,[0,-304,110,52,-304,95,89,-304,55,103,-304,0,89,-304,-55,52,-304,-95,0,-304,-110,-52,-304,-95,-89,-304,-55,-103,-304,0,-89,-304,55,-52,-304,95,0,-235,137,73,-235,119,126,-235,68,146,-235,0,126,-235,-68,73,-235,-119,0,-235,-137,-73,-235,-119,-126,-235,-68,-146,-235,0,-126,-235,68,-73,-235,119,0,-190,134,66,-190,116,113,-190,67,131,-190,0,113,-190,-67,66,-190,-116,0,-190,-134,-66,-190,-116,-113,-190,-67,-131,-190,0,-113,-190,67,-66,-190,116,0,-153,152,77,-153,132,133,-153,76,154,-153,0,133,-153,-76,77,-153,-132,0,-153,-152,-77,-153,-132,-133,-153,-76,-154,-153,0,-133,-153,76,-77,-153,132,0,-56,136,72,-56,118,124,-56,68,143,-56,0,124,-56,-68,72,-56,-118,0,-56,-136,-72,-56,-118,-124,-56,-68,-143,-56,0,-124,-56,68,-72,-56,118,0,32,121,59,32,105,102,32,60,118,32,0,102,32,-60,59,32,-105,0,32,-121,-59,32,-105,-102,32,-60,-118,32,0,-102,32,60,-59,32,105,0,69,85,44,69,74,75,69,42,87,69,0,75,69,-42,44,69,-74,0,69,-85,-44,69,-74,-75,69,-42,-87,69,0,-75,69,42,-44,69,74],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,48,47,48,59,36,37,49,36,49,48,37,38,50,37,50,49,38,39,51,38,51,50,39,40,52,39,52,51,40,41,53,40,53,52,41,42,54,41,54,53,42,43,55,42,55,54,43,44,56,43,56,55,44,45,57,44,57,56,45,46,58,45,58,57,46,47,59,46,59,58,59,48,60,59,60,71,48,49,61,48,61,60,49,50,62,49,62,61,50,51,63,50,63,62,51,52,64,51,64,63,52,53,65,52,65,64,53,54,66,53,66,65,54,55,67,54,67,66,55,56,68,55,68,67,56,57,69,56,69,68,57,58,70,57,70,69,58,59,71,58,71,70,71,60,72,71,72,83,60,61,73,60,73,72,61,62,74,61,74,73,62,63,75,62,75,74,63,64,76,63,76,75,64,65,77,64,77,76,65,66,78,65,78,77,66,67,79,66,79,78,67,68,80,67,80,79,68,69,81,68,81,80,69,70,82,69,82,81,70,71,83,70,83,82,83,72,73,73,74,75,75,76,77,77,78,79,79,80,81,81,82,83,83,73,75,75,77,79,79,81,83,75,79,83]],[542807,[0,-412,90,42,-412,78,73,-412,45,84,-412,0,73,-412,-45,42,-412,-78,0,-412,-90,-42,-412,-78,-73,-412,-45,-84,-412,0,-73,-412,45,-42,-412,78,0,-343,99,48,-343,86,84,-343,50,97,-343,0,84,-343,-50,48,-343,-86,0,-343,-99,-48,-343,-86,-84,-343,-50,-97,-343,0,-84,-343,50,-48,-343,86,0,-242,145,72,-242,126,125,-242,72,144,-242,0,125,-242,-72,72,-242,-126,0,-242,-145,-72,-242,-126,-125,-242,-72,-144,-242,0,-125,-242,72,-72,-242,126],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,25,25,26,27,27,28,29,29,30,31,31,32,33,33,34,35,35,25,27,27,29,31,31,33,35,27,31,35]],[0xffbf27,[0,-415,94,47,-415,81,81,-415,47,94,-415,0,81,-415,-47,47,-415,-81,0,-415,-94,-47,-415,-81,-81,-415,-47,-94,-415,0,-81,-415,47,-47,-415,81,0,-394,102,51,-394,88,88,-394,51,102,-394,0,88,-394,-51,51,-394,-88,0,-394,-102,-51,-394,-88,-88,-394,-51,-102,-394,0,-88,-394,51,-51,-394,88],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,13,15,15,17,19,19,21,23,15,19,23]],[0xffbf27,[0,-362,106,53,-362,92,92,-362,53,106,-362,0,92,-362,-53,53,-362,-92,0,-362,-106,-53,-362,-92,-92,-362,-53,-106,-362,0,-92,-362,53,-53,-362,92,0,-341,114,57,-341,99,99,-341,57,114,-341,0,99,-341,-57,57,-341,-99,0,-341,-114,-57,-341,-99,-99,-341,-57,-114,-341,0,-99,-341,57,-57,-341,99],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,13,15,15,17,19,19,21,23,15,19,23]],[0xffbf27,[0,-268,140,70,-268,121,121,-268,70,140,-268,0,121,-268,-70,70,-268,-121,0,-268,-140,-70,-268,-121,-121,-268,-70,-140,-268,0,-121,-268,70,-70,-268,121,0,-247,148,74,-247,128,128,-247,74,148,-247,0,128,-247,-74,74,-247,-128,0,-247,-148,-74,-247,-128,-128,-247,-74,-148,-247,0,-128,-247,74,-74,-247,128],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,13,15,15,17,19,19,21,23,15,19,23]],[0xda8850,[17,-426,77,30,-399,44,35,-389,0,30,-399,-44,17,-426,-77,28,-449,77,49,-438,44,56,-435,0,49,-438,-44,28,-449,-77,28,-477,77,49,-488,44,56,-491,0,49,-488,-44,28,-477,-77,17,-500,77,30,-527,44,35,-537,0,30,-527,-44,17,-500,-77,0,-509,77,0,-543,44,0,-555,0,0,-543,-44,0,-509,-77,-17,-500,77,-30,-527,44,-35,-537,0,-30,-527,-44,-17,-500,-77,0,-463,89,-28,-477,77,-49,-488,44,-56,-491,0,-49,-488,-44,-28,-477,-77,0,-463,-89,-28,-449,77,-49,-438,44,-56,-435,0,-49,-438,-44,-28,-449,-77,-17,-426,77,-30,-399,44,-35,-389,0,-30,-399,-44,-17,-426,-77,0,-417,77,0,-383,44,0,-371,0,0,-383,-44,0,-417,-77],[49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51]],[0xda8850,[0,-490,-34,18,-609,-51,18,-487,-41,30,-607,-56,25,-484,-59,35,-605,-68,17,-484,-76,30,-605,-80,0,-486,-83,18,-607,-85,-18,-489,-76,6,-609,-80,-25,-492,-59,1,-611,-68,-17,-492,-41,6,-611,-56],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]],[0xda8850,[0,-489,5,18,-625,-6,18,-486,-2,30,-624,-11,25,-485,-20,35,-623,-23,17,-485,-37,30,-623,-35,0,-487,-44,18,-625,-40,-18,-490,-37,6,-626,-35,-25,-491,-20,1,-627,-23,-17,-491,-2,6,-627,-11],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]],[0xda8850,[0,-487,44,18,-608,40,17,-485,37,30,-606,35,25,-484,19,35,-605,23,18,-486,2,30,-607,11,0,-489,-5,18,-608,6,-17,-491,2,6,-610,11,-25,-492,19,1,-611,23,-18,-490,37,6,-609,35],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xda8850,[0,-486,83,18,-590,85,17,-483,76,30,-588,80,25,-484,58,35,-588,68,18,-487,41,30,-590,56,0,-490,34,18,-592,51,-17,-493,41,6,-594,56,-25,-492,58,1,-594,68,-18,-489,76,6,-592,80],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xda8850,[47,-439,94,45,-415,82,44,-406,66,45,-415,50,47,-439,38,62,-454,94,69,-441,82,72,-436,66,69,-441,50,62,-454,38,72,-476,94,87,-479,82,92,-480,66,87,-479,50,72,-476,38,74,-496,94,90,-514,82,97,-521,66,90,-514,50,74,-496,38,67,-507,94,79,-533,82,84,-543,66,79,-533,50,67,-507,38,55,-505,94,57,-529,82,58,-538,66,57,-529,50,55,-505,38,51,-472,98,40,-490,94,33,-503,82,30,-508,66,33,-503,50,40,-490,38,51,-472,34,30,-468,94,15,-465,82,10,-464,66,15,-465,50,30,-468,38,28,-448,94,12,-430,82,5,-423,66,12,-430,50,28,-448,38,35,-437,94,23,-411,82,18,-401,66,23,-411,50,35,-437,38],[49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51]]],thigh:[[1712178,[0,-628,86,42,-628,74,72,-628,43,83,-628,0,72,-628,-43,42,-628,-74,0,-628,-86,-42,-628,-74,-72,-628,-43,-83,-628,0,-72,-628,43,-42,-628,74,0,-537,136,70,-537,118,122,-537,68,141,-537,0,122,-537,-68,70,-537,-118,0,-537,-136,-70,-537,-118,-122,-537,-68,-141,-537,0,-122,-537,68,-70,-537,118,0,-490,128,63,-490,111,109,-490,64,126,-490,0,109,-490,-64,63,-490,-111,0,-490,-128,-63,-490,-111,-109,-490,-64,-126,-490,0,-109,-490,64,-63,-490,111,0,-444,156,80,-444,135,139,-444,78,161,-444,0,139,-444,-78,80,-444,-135,0,-444,-156,-80,-444,-135,-139,-444,-78,-161,-444,0,-139,-444,78,-80,-444,135,0,-404,148,76,-404,128,131,-404,74,151,-404,0,131,-404,-74,76,-404,-128,0,-404,-148,-76,-404,-128,-131,-404,-74,-151,-404,0,-131,-404,74,-76,-404,128,0,-332,176,88,-332,152,152,-332,88,175,-332,0,152,-332,-88,88,-332,-152,0,-332,-176,-88,-332,-152,-152,-332,-88,-175,-332,0,-152,-332,88,-88,-332,152,0,-226,181,94,-226,157,164,-226,90,189,-226,0,164,-226,-90,94,-226,-157,0,-226,-181,-94,-226,-157,-164,-226,-90,-189,-226,0,-164,-226,90,-94,-226,157,0,-85,176,92,-85,152,159,-85,88,184,-85,0,159,-85,-88,92,-85,-152,0,-85,-176,-92,-85,-152,-159,-85,-88,-184,-85,0,-159,-85,88,-92,-85,152,0,55,132,68,55,114,118,55,66,136,55,0,118,55,-66,68,55,-114,0,55,-132,-68,55,-114,-118,55,-66,-136,55,0,-118,55,66,-68,55,114],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,48,47,48,59,36,37,49,36,49,48,37,38,50,37,50,49,38,39,51,38,51,50,39,40,52,39,52,51,40,41,53,40,53,52,41,42,54,41,54,53,42,43,55,42,55,54,43,44,56,43,56,55,44,45,57,44,57,56,45,46,58,45,58,57,46,47,59,46,59,58,59,48,60,59,60,71,48,49,61,48,61,60,49,50,62,49,62,61,50,51,63,50,63,62,51,52,64,51,64,63,52,53,65,52,65,64,53,54,66,53,66,65,54,55,67,54,67,66,55,56,68,55,68,67,56,57,69,56,69,68,57,58,70,57,70,69,58,59,71,58,71,70,71,60,72,71,72,83,60,61,73,60,73,72,61,62,74,61,74,73,62,63,75,62,75,74,63,64,76,63,76,75,64,65,77,64,77,76,65,66,78,65,78,77,66,67,79,66,79,78,67,68,80,67,80,79,68,69,81,68,81,80,69,70,82,69,82,81,70,71,83,70,83,82,83,72,84,83,84,95,72,73,85,72,85,84,73,74,86,73,86,85,74,75,87,74,87,86,75,76,88,75,88,87,76,77,89,76,89,88,77,78,90,77,90,89,78,79,91,78,91,90,79,80,92,79,92,91,80,81,93,80,93,92,81,82,94,81,94,93,82,83,95,82,95,94,95,84,96,95,96,107,84,85,97,84,97,96,85,86,98,85,98,97,86,87,99,86,99,98,87,88,100,87,100,99,88,89,101,88,101,100,89,90,102,89,102,101,90,91,103,90,103,102,91,92,104,91,104,103,92,93,105,92,105,104,93,94,106,93,106,105,94,95,107,94,107,106,107,96,97,97,98,99,99,100,101,101,102,103,103,104,105,105,106,107,107,97,99,99,101,103,103,105,107,99,103,107]],[542807,[-13,-494,126,13,-494,126,13,-494,135,-13,-494,135,-64,-325,173,64,-325,173,64,-325,182,-64,-325,182,-39,-158,179,39,-158,179,39,-158,188,-39,-158,188,-24,-23,161,24,-23,161,24,-23,170,-24,-23,170],[0,1,2,0,2,3,3,7,4,3,4,0,0,4,5,0,5,1,1,5,6,1,6,2,2,6,7,2,7,3,7,11,8,7,8,4,4,8,9,4,9,5,5,9,10,5,10,6,6,10,11,6,11,7,11,15,12,11,12,8,8,12,13,8,13,9,9,13,14,9,14,10,10,14,15,10,15,11,12,15,14,12,14,13]],[0xffbf27,[0,-413,162,0,-135,192,-6,-413,160,-6,-135,190,-8,-412,154,-8,-134,184,-6,-411,148,-6,-133,178,0,-411,146,0,-133,176,6,-411,148,6,-133,178,8,-412,154,8,-134,184,6,-413,160,6,-135,190],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]]],shin:[[1712178,[0,-450,85,43,-450,74,74,-450,42,86,-450,0,74,-450,-42,43,-450,-74,0,-450,-85,-43,-450,-74,-74,-450,-42,-86,-450,0,-74,-450,42,-43,-450,74,0,-316,102,52,-316,88,90,-316,51,104,-316,0,90,-316,-51,52,-316,-88,0,-316,-102,-52,-316,-88,-90,-316,-51,-104,-316,0,-90,-316,51,-52,-316,88,0,-270,156,76,-270,135,131,-270,78,151,-270,0,131,-270,-78,76,-270,-135,0,-270,-156,-76,-270,-135,-131,-270,-78,-151,-270,0,-131,-270,78,-76,-270,135,0,-231,127,66,-231,110,113,-231,64,131,-231,0,113,-231,-64,66,-231,-110,0,-231,-127,-66,-231,-110,-113,-231,-64,-131,-231,0,-113,-231,64,-66,-231,110,0,-194,159,80,-194,138,139,-194,80,161,-194,0,139,-194,-80,80,-194,-138,0,-194,-159,-80,-194,-138,-139,-194,-80,-161,-194,0,-139,-194,80,-80,-194,138,0,-125,157,80,-125,136,139,-125,78,160,-125,0,139,-125,-78,80,-125,-136,0,-125,-157,-80,-125,-136,-139,-125,-78,-160,-125,0,-139,-125,78,-80,-125,136,0,10,131,68,10,113,119,10,66,137,10,0,119,10,-66,68,10,-113,0,10,-131,-68,10,-113,-119,10,-66,-137,10,0,-119,10,66,-68,10,113,0,87,83,42,87,72,73,87,42,84,87,0,73,87,-42,42,87,-72,0,87,-83,-42,87,-72,-73,87,-42,-84,87,0,-73,87,42,-42,87,72],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,48,47,48,59,36,37,49,36,49,48,37,38,50,37,50,49,38,39,51,38,51,50,39,40,52,39,52,51,40,41,53,40,53,52,41,42,54,41,54,53,42,43,55,42,55,54,43,44,56,43,56,55,44,45,57,44,57,56,45,46,58,45,58,57,46,47,59,46,59,58,59,48,60,59,60,71,48,49,61,48,61,60,49,50,62,49,62,61,50,51,63,50,63,62,51,52,64,51,64,63,52,53,65,52,65,64,53,54,66,53,66,65,54,55,67,54,67,66,55,56,68,55,68,67,56,57,69,56,69,68,57,58,70,57,70,69,58,59,71,58,71,70,71,60,72,71,72,83,60,61,73,60,73,72,61,62,74,61,74,73,62,63,75,62,75,74,63,64,76,63,76,75,64,65,77,64,77,76,65,66,78,65,78,77,66,67,79,66,79,78,67,68,80,67,80,79,68,69,81,68,81,80,69,70,82,69,82,81,70,71,83,70,83,82,83,72,84,83,84,95,72,73,85,72,85,84,73,74,86,73,86,85,74,75,87,74,87,86,75,76,88,75,88,87,76,77,89,76,89,88,77,78,90,77,90,89,78,79,91,78,91,90,79,80,92,79,92,91,80,81,93,80,93,92,81,82,94,81,94,93,82,83,95,82,95,94,95,84,85,85,86,87,87,88,89,89,90,91,91,92,93,93,94,95,95,85,87,87,89,91,91,93,95,87,91,95]],[542807,[0,-559,87,42,-559,75,73,-559,44,84,-559,0,73,-559,-44,42,-559,-75,0,-559,-87,-42,-559,-75,-73,-559,-44,-84,-559,0,-73,-559,44,-42,-559,75,0,-449,95,50,-449,82,86,-449,48,99,-449,0,86,-449,-48,50,-449,-82,0,-449,-95,-50,-449,-82,-86,-449,-48,-99,-449,0,-86,-449,48,-50,-449,82,0,-310,125,64,-310,108,111,-310,62,128,-310,0,111,-310,-62,64,-310,-108,0,-310,-125,-64,-310,-108,-111,-310,-62,-128,-310,0,-111,-310,62,-64,-310,108],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,25,25,26,27,27,28,29,29,30,31,31,32,33,33,34,35,35,25,27,27,29,31,31,33,35,27,31,35]],[0xffbf27,[0,-527,95,48,-527,82,82,-527,48,95,-527,0,82,-527,-48,48,-527,-82,0,-527,-95,-48,-527,-82,-82,-527,-48,-95,-527,0,-82,-527,48,-48,-527,82,0,-508,98,49,-508,85,85,-508,49,98,-508,0,85,-508,-49,49,-508,-85,0,-508,-98,-49,-508,-85,-85,-508,-49,-98,-508,0,-85,-508,49,-49,-508,85],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,13,15,15,17,19,19,21,23,15,19,23]],[0xffbf27,[0,-357,125,62,-357,108,108,-357,62,125,-357,0,108,-357,-62,62,-357,-108,0,-357,-125,-62,-357,-108,-108,-357,-62,-125,-357,0,-108,-357,62,-62,-357,108,0,-338,128,64,-338,111,111,-338,64,128,-338,0,111,-338,-64,64,-338,-111,0,-338,-128,-64,-338,-111,-111,-338,-64,-128,-338,0,-111,-338,64,-64,-338,111],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,13,15,15,17,19,19,21,23,15,19,23]],[0xffbf27,[0,-322,132,66,-322,114,114,-322,66,132,-322,0,114,-322,-66,66,-322,-114,0,-322,-132,-66,-322,-114,-114,-322,-66,-132,-322,0,-114,-322,66,-66,-322,114,0,-303,135,68,-303,117,117,-303,68,135,-303,0,117,-303,-68,68,-303,-117,0,-303,-135,-68,-303,-117,-117,-303,-68,-135,-303,0,-117,-303,68,-68,-303,117],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,13,13,14,15,15,16,17,17,18,19,19,20,21,21,22,23,23,13,15,15,17,19,19,21,23,15,19,23]]],shoe:[[1052443,[76,-144,102,154,-144,94,220,-144,72,264,-144,39,280,-144,0,264,-144,-39,220,-144,-72,154,-144,-94,76,-144,-102,-2,-144,-94,-68,-144,-72,-112,-144,-39,-128,-144,0,-112,-144,39,-68,-144,72,-2,-144,94,76,-132,119,162,-132,110,235,-132,84,284,-132,46,301,-132,0,284,-132,-46,235,-132,-84,162,-132,-110,76,-132,-119,-10,-132,-110,-83,-132,-84,-132,-132,-46,-149,-132,0,-132,-132,46,-83,-132,84,-10,-132,110,76,-99,119,162,-99,110,236,-99,84,285,-99,46,302,-99,0,285,-99,-46,236,-99,-84,162,-99,-110,76,-99,-119,-10,-99,-110,-84,-99,-84,-133,-99,-46,-150,-99,0,-133,-99,46,-84,-99,84,-10,-99,110],[1,0,15,15,14,13,13,12,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,15,13,13,11,9,9,7,5,5,3,1,1,13,9,9,5,1,15,0,16,15,16,31,0,1,17,0,17,16,1,2,18,1,18,17,2,3,19,2,19,18,3,4,20,3,20,19,4,5,21,4,21,20,5,6,22,5,22,21,6,7,23,6,23,22,7,8,24,7,24,23,8,9,25,8,25,24,9,10,26,9,26,25,10,11,27,10,27,26,11,12,28,11,28,27,12,13,29,12,29,28,13,14,30,13,30,29,14,15,31,14,31,30,31,16,32,31,32,47,16,17,33,16,33,32,17,18,34,17,34,33,18,19,35,18,35,34,19,20,36,19,36,35,20,21,37,20,37,36,21,22,38,21,38,37,22,23,39,22,39,38,23,24,40,23,40,39,24,25,41,24,41,40,25,26,42,25,42,41,26,27,43,26,43,42,27,28,44,27,44,43,28,29,45,28,45,44,29,30,46,29,46,45,30,31,47,30,47,46,47,32,33,33,34,35,35,36,37,37,38,39,39,40,41,41,42,43,43,44,45,45,46,47,47,33,35,35,37,39,39,41,43,43,45,47,47,35,39,39,43,47]],[0xf6f5ec,[77,-114,123,165,-114,114,240,-114,87,290,-114,47,308,-114,0,290,-114,-47,240,-114,-87,165,-114,-114,77,-114,-123,-11,-114,-114,-86,-114,-87,-136,-114,-47,-154,-114,0,-136,-114,47,-86,-114,87,-11,-114,114,77,-84,121,165,-84,112,239,-84,86,289,-84,46,306,-84,0,289,-84,-46,239,-84,-86,165,-84,-112,77,-84,-121,-11,-84,-112,-85,-84,-86,-135,-84,-46,-152,-84,0,-135,-84,46,-85,-84,86,-11,-84,112],[1,0,15,15,14,13,13,12,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,15,13,13,11,9,9,7,5,5,3,1,1,13,9,9,5,1,15,0,16,15,16,31,0,1,17,0,17,16,1,2,18,1,18,17,2,3,19,2,19,18,3,4,20,3,20,19,4,5,21,4,21,20,5,6,22,5,22,21,6,7,23,6,23,22,7,8,24,7,24,23,8,9,25,8,25,24,9,10,26,9,26,25,10,11,27,10,27,26,11,12,28,11,28,27,12,13,29,12,29,28,13,14,30,13,30,29,14,15,31,14,31,30,31,16,17,17,18,19,19,20,21,21,22,23,23,24,25,25,26,27,27,28,29,29,30,31,31,17,19,19,21,23,23,25,27,27,29,31,31,19,23,23,27,31]],[1052443,[75,-90,116,184,-90,100,264,-90,58,293,-90,0,264,-90,-58,184,-90,-100,75,-90,-116,-34,-90,-100,-114,-90,-58,-143,-90,0,-114,-90,58,-34,-90,100,74,-47,115,180,-47,100,258,-47,58,286,-47,0,258,-47,-58,180,-47,-100,74,-47,-115,-32,-47,-100,-110,-47,-58,-138,-47,0,-110,-47,58,-32,-47,100,55,-15,109,146,-15,94,213,-15,54,238,-15,0,213,-15,-54,146,-15,-94,55,-15,-109,-36,-15,-94,-103,-15,-54,-128,-15,0,-103,-15,54,-36,-15,94,14,28,106,80,28,92,127,28,53,145,28,0,127,28,-53,80,28,-92,14,28,-106,-52,28,-92,-99,28,-53,-117,28,0,-99,28,53,-52,28,92,0,78,98,50,78,85,86,78,49,99,78,0,86,78,-49,50,78,-85,0,78,-98,-50,78,-85,-86,78,-49,-99,78,0,-86,78,49,-50,78,85,0,92,101,50,92,87,87,92,50,100,92,0,87,92,-50,50,92,-87,0,92,-101,-50,92,-87,-87,92,-50,-100,92,0,-87,92,50,-50,92,87],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,48,47,48,59,36,37,49,36,49,48,37,38,50,37,50,49,38,39,51,38,51,50,39,40,52,39,52,51,40,41,53,40,53,52,41,42,54,41,54,53,42,43,55,42,55,54,43,44,56,43,56,55,44,45,57,44,57,56,45,46,58,45,58,57,46,47,59,46,59,58,59,48,60,59,60,71,48,49,61,48,61,60,49,50,62,49,62,61,50,51,63,50,63,62,51,52,64,51,64,63,52,53,65,52,65,64,53,54,66,53,66,65,54,55,67,54,67,66,55,56,68,55,68,67,56,57,69,56,69,68,57,58,70,57,70,69,58,59,71,58,71,70,71,60,61,61,62,63,63,64,65,65,66,67,67,68,69,69,70,71,71,61,63,63,65,67,67,69,71,63,67,71]],[0xffbf27,[-88,-75,-68,93,8,-90,-92,-67,-72,88,18,-95,-94,-64,-81,84,22,-106,-94,-68,-90,85,17,-117,-90,-77,-94,89,6,-122,-86,-85,-90,94,-4,-117,-84,-88,-81,98,-8,-106,-84,-84,-72,97,-3,-95],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xffbf27,[88,8,-91,183,-70,-90,95,16,-95,186,-66,-92,99,19,-106,187,-65,-97,96,15,-117,186,-66,-102,90,6,-121,183,-70,-104,83,-2,-117,180,-74,-102,79,-5,-106,179,-75,-97,82,-1,-95,180,-74,-92],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xffbf27,[-90,-77,94,89,6,122,-94,-68,90,85,17,117,-94,-64,81,84,22,106,-92,-67,72,88,18,95,-88,-75,68,93,8,90,-84,-84,72,97,-3,95,-84,-88,81,98,-8,106,-86,-85,90,94,-4,117],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]],[0xffbf27,[90,6,121,183,-70,104,96,15,117,186,-66,102,99,19,106,187,-65,97,95,16,95,186,-66,92,88,8,91,183,-70,90,82,-1,95,180,-74,92,79,-5,106,179,-75,97,83,-2,117,180,-74,102],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]]]}},mv=new Map,hv=(e,t,n)=>new Y(e,t,n),gv=e=>Math.min(1,Math.max(0,e)),_v=e=>(e=gv(e))*e*(3-2*e),{sin:vv,cos:yv,PI:bv}=Math;function xv(e,t){let n=new ps;e.add(n);let r=[{pos:[],rgb:[]},{pos:[],rgb:[]}];function i(e,t,n=[0,0,0],i=[0,0,0],a=.23){let{pos:o,rgb:s}=r[+(typeof e==`string`)],c=new bs(e),l=new bo(...i,`YXZ`),u=hv(...n);function d(e,t,n){for(let r of[e,t,n])o.push(r.x,r.y,r.z),s.push(c.r,c.g,c.b)}let f=1-2*a,p=[[-f,-1],[f,-1],[1,-f],[1,f],[f,1],[-f,1],[-1,f],[-1,-f]],m;t.forEach(([e,n,r,i=0,a=0],o)=>{let s=p.map(([t,o])=>hv(i+t*n/2,e,a+o*r/2).applyEuler(l).add(u));if(m)for(let e=0;e<8;e++){let t=(e+1)%8;d(m[e],s[e],s[t]),d(m[e],s[t],m[t])}for(let e=2;e<8;e++)o||d(s[0],s[e-1],s[e]),o===t.length-1&&d(s[0],s[e],s[e-1]);m=s})}return{shell:i,plate:function(e,t,n,r,a,o,s,c=0,l=0,u=0,d=.18){i(e,[[-o/2,a,s],[o/2,a,s]],[t,n,r],[c,l,u],d)},panel:function(e,t,n,i,a=0,o=!1){let{pos:s,rgb:c}=r[+(typeof e==`string`)],l=new bs(e),u=n.map(([e,n,r=i])=>(o?hv(-t*r,n,e):hv(e,n,t*r)).multiplyScalar(.001)),d=u.reduce((e,t)=>e.add(t),hv()).divideScalar(u.length);d[o?`x`:`z`]+=(o?-1:1)*a*t*.001;let f=0;for(let e=0;e<n.length;e++){let[t,r]=n[e],[i,a]=n[(e+1)%n.length];f+=t*a-i*r}t*f<0&&u.reverse(),u.forEach((e,t)=>{for(let n of[d,e,u[(t+1)%u.length]])s.push(n.x,n.y,n.z),c.push(l.r,l.g,l.b)})},finish:function(){return r.forEach(({pos:e,rgb:r},i)=>{if(!e.length)return;let a=new yl;a.setAttribute(`position`,new al(e,3)),a.setAttribute(`color`,new al(r,3)),a.computeVertexNormals(),n.add(new Su(a,t[i]))}),n}}}var Sv=1118754,Cv=2435134,wv=6514561,Tv=0xb1bdcf,Ev=[[0xf2f7ff,3424606,0xffc107,`#39faff`],[0xf8156f,3609646,0xff619c,`#ff55c2`],[0xff6a09,6500390,0xffcf38,`#ffbf35`],[9888545,2176044,0xb1ee1e,`#aaff18`],[0xfff3d7,5319058,0xffb947,`#c478ff`],[0xffffff,2171702,0xd01931,`#ff364a`],[1332713,1060232,0xffbf27,`#ffbb33`],[43672,542807,0xffbf27,`#46ffcb`]];function ey(e){let t=[new xd({vertexColors:!0,metalness:.19,roughness:.55}),new iu({vertexColors:!0,toneMapped:!1})],[n,r,i,a]=Ev[e],o=e===0,s=e===1,c=e===2,l=e===3,u=e===4,d=e===5,f=e===6,p=e===7,m=pv[e],h=[1,.82,1.35,.87,1.07,.85,1.16,.92][e],g=new ps,_=new ps;g.add(_);let v=(e=_)=>xv(e,t),y=(e,t,n,r)=>{let i=new ps;return e.add(i),i.position.set(t,n,r),i};function b(e,n=h){let r=new ps,i=[],a=[];for(let[t,n,r]of m[e]){let e=new bs(t);for(let t of r){let r=t*3;i.push(n[r]/1e3,n[r+1]/1e3,n[r+2]/1e3),a.push(e.r,e.g,e.b)}}let o=new yl;return o.setAttribute(`position`,new al(i,3)),o.setAttribute(`color`,new al(a,3)),o.computeVertexNormals(),r.add(new Su(o,t[0])),r.scale.set(n,1,n),_.add(r),r}function x(e){if(m){let e=b(`arm`),t=b(`forearm`);return{arm:e,forearm:t,mark:y(t,0,f?-.692:-.607,0)}}let t=v(),d=v(),p=c?1.49:s?.82:l?.84:o?1.09:1;t.shell(Sv,[[-.467,.181,.191],[-.282,.245,.219],[-.031,.233,.218],[.084,.15,.151]]),t.plate(wv,0,-.308,0,.227,.067,.225),t.shell(s?Sv:n,[[-.195,.291,.305],[-.085,.357,.38],[.098,.33,.353],[.172,.205,.218]]),t.plate(i,0,-.13,0,.346,.039,.36),t.plate(Cv,0,.013,e*.183,.188,.113,.044),t.plate(a,0,.013,e*.209,.117,.029,.012);for(let e of[-1,1]){let o=(n,r,i,a=0)=>t.panel(n,e,i,r,a);if(o(Sv,199,[[-165,-69],[-157,72],[-92,139],[94,132],[154,21],[103,-94],[-74,-106]],20),o(s?Cv:n,219,[[-155,-55],[-146,56],[-87,124],[80,117],[135,23],[87,-77],[-68,-91]],15),c){o(i,237,[[-146,-31],[-131,48],[123,77],[98,-6]]);for(let e=-1;e<=1;e++){let t=e*74;o(Sv,241,[[t-47,-11],[t-1,62],[t+34,66],[t-11,-7]])}}else u?(o(i,236,[[-133,48],[15,-13],[114,32],[74,-17],[9,-48],[-109,1]]),o(r,239,[[-46,33],[0,82],[48,32],[0,-19]]),o(a,243,[[-20,32],[0,58],[21,32],[0,8]])):(o(Sv,238,[[-121,92],[-21,77],[73,-62],[14,-75]]),o(s?n:r,239,[[-75,107],[6,97],[111,-21],[79,-53]]),o(a,242,[[-46,23],[-21,21],[30,-47],[4,-52]]));for(let n of[-109,80])t.plate(wv,n/1e3,n<0?-.038:.072,e*.242,.029,.027,.015);t.plate(r,0,-.237,.101*e,.183,.072,.045),t.plate(i,0,-.236,.126*e,.099,.022,.011)}if(c)for(let n=-1;n<=1;n++)t.plate(Sv,n*.072,-.13,e*.181,.035,.042,.008,0,0,.4);(u||l)&&t.shell(n,[[-.077,.204,.167],[.107,.29,.171],[.342,.013,.021,-.123,e*.228]],[0,0,e*.082]);let{plate:h,shell:g}=d;h(wv,0,0,0,.196,.185,.247,bv/2,0,0,.287),h(Sv,0,0,e*.108,.143,.134,.09,bv/2,0,0,.287),g(r,[[-.454,.217,.231],[-.163,.27,.275],[-.044,.201,.178]]),g(n,[[-.39,.241,.239],[-.178,.32,.33],[-.055,.251,.29]]),h(Cv,0,-.229,e*.141,.145,.25,.061,0,0,.08),h(a,0,-.217,e*.176,.034,.179,.013,0,0,.08),h(i,0,-.35,0,.274,.033,.276);for(let e of[-1,1]){let t=(t,n,r,i=0)=>d.panel(t,e,r,n,i);t(Sv,181,[[-116,-332],[-153,-174],[-98,-77],[106,-88],[137,-204],[79,-332]],14),t(n,199,[[-97,-326],[-132,-175],[-88,-92],[91,-99],[114,-211],[66,-318]],12),t(Cv,214,[[-74,-273],[-91,-156],[-57,-122],[49,-119],[66,-235],[9,-306]]),t(a,219,[[-39,-245],[-56,-146],[-11,-143],[14,-253],[4,-282]]),t(Tv,219,[[13,-156],[31,-147],[49,-219],[27,-231]]),t(Sv,174,[[-79,-407],[-121,-388],[-97,-371],[109,-368],[89,-407]]),t(Cv,151,[[-156,-546],[-128,-434],[67,-424],[123,-522],[86,-592],[-104,-599]]),t(n,162,[[-145,-531],[-117,-453],[29,-433],[93,-501],[49,-561],[-82,-571]],15),t(Sv,181,[[-101,-463],[-65,-465],[-7,-557],[-37,-559]]);for(let t=0;t<3;t++)h(c?i:Tv,-.085+.077*t,-.6,e*.137,.061,.076,.037,0,0,-.067);h(r,0,0,e*.161,.118,.035,.025,0,0,.67),h(i,0,0,e*.177,.049,.049,.021,0,0,.67)}l&&g(Tv,[[-.858,.005,.007,.136,e*.126],[-.361,.176,.065,0,e*.206],[-.119,.097,.05,0,e*.196]]),l&&d.panel(a,e,[[127,-842,130],[85,-354,238],[52,-383,232]],236),h(Sv,0,-.504,0,.249,.215,.247),h(n,-.042,-.508,0,.197,.175,.257);for(let e=0;e<4;e++)h(Cv,0,-.596,(e-1.5)*.063,.187,.092,.053),h(c?i:wv,-.082,-.594,(e-1.5)*.063,.069,.085,.052);h(r,.116,-.492,-e*.07,.09,.146,.133,0,0,.364),u&&(h(i,0,-.633,0,.242,.054,.234,0,0,0,.293),h(r,0,-.658,0,.198,.031,.194,0,0,0,.293),h(a,0,-.675,0,.14,.028,.135,0,0,0,.293),h(`#ffffff`,0,-.691,0,.071,.014,.07,0,0,0,.293));let _=t.finish(),x=d.finish();return _.scale.set(p,1,p),x.scale.set(p,1,p),{arm:_,forearm:x,mark:y(x,0,u?-.696:-.635,0)}}function S(e){if(m){let e=b(`thigh`),t=b(`shin`),n=b(`shoe`);return{thigh:e,shin:t,shoe:n,mark:y(n,.3,0,0)}}let t=v(),c=v(),u=v();t.shell(Sv,[[-.574,.214,.207],[-.245,.295,.279],[-.032,.307,.305],[.079,.203,.213]]),t.plate(r,0,-.222,0,.296,.262,.299),t.plate(o?Cv:n,.017,-.223,e*.117,.235,.334,.135,0,0,.077),t.plate(i,.012,-.316,e*.189,.186,.045,.012),t.plate(wv,0,-.423,0,.271,.048,.25);for(let e of[-1,1])t.panel(Sv,e,[[-126,-139],[-24,-96],[99,-137],[91,-328],[28,-367],[-81,-327]],192),t.panel(o?r:n,e,[[-103,-154],[-18,-111],[81,-149],[69,-316],[21,-346],[-70,-317]],198,16),t.panel(Cv,e,[[-82,-152],[13,-188],[29,-304],[-34,-272]],216),t.panel(i,e,[[-58,-174],[-15,-195],[-9,-224],[-51,-204]],218),t.panel(i,e,[[-48,-222],[-8,-244],[-4,-268],[-46,-247]],218);c.plate(Cv,0,0,0,.242,.226,.3,bv/2,0,0,.29),c.plate(n,.097,-.006,0,.16,.224,.255,0,0,.14),c.plate(Sv,0,0,e*.155,.183,.18,.024,bv/2,0,0,.29),c.plate(a,0,0,e*.173,.089,.089,.017,bv/2,0,0,.29),c.shell(r,[[-.58,.184,.201],[-.221,.305,.316,-.038],[-.087,.22,.247]]),c.shell(o?Cv:n,[[-.493,.129,.176,.042],[-.236,.178,.274,.059],[-.108,.116,.232,.091]]),c.plate(a,.076,-.273,e*.12,.038,.186,.027,0,0,-.078),c.plate(wv,0,-.484,0,.242,.059,.224);for(let e of[-1,1]){c.panel(Sv,e,[[-143,-108],[81,-112],[96,-281],[13,-447],[-67,-426],[-179,-229]],164),c.panel(o?r:n,e,[[-127,-122],[66,-139],[74,-278],[-12,-411],[-56,-388],[-157,-223]],177,18),c.panel(Cv,e,[[-87,-152],[48,-173],[47,-269],[0,-326],[-46,-283]],199),c.panel(a,e,[[-6,-195],[19,-207],[16,-272],[-11,-304]],204),c.plate(wv,0,0,.17*e,.135,.136,.024,0,0,.785,.277),c.plate(Sv,0,0,.184*e,.101,.106,.021,0,0,.785,.277),c.plate(a,0,0,.196*e,.052,.053,.016,0,0,.785,.277),u.plate(wv,-.063,.015,.133*e,.151,.052,.026,0,0,-.32),u.plate(r,.105,.013,.122*e,.074,.113,.02,0,0,-.41),u.plate(a,-.107,-.055,.139*e,.075,.021,.019);for(let t=0;t<4;t++)u.plate(Sv,.04+.061*t,-.108,.129*e,.021,.042,.016,0,0,-.31)}(s||l)&&c.shell(n,[[-.372,.131,.134,-.099],[-.202,.143,.153,-.175],[.016,.004,.004,-.399]]),u.shell(Sv,[[-.144,.434,.239,.079],[-.061,.451,.25,.073],[.031,.356,.227,.024],[.098,.204,.225]]),u.plate(i,.079,-.106,0,.447,.036,.25),u.plate(n,.194,-.046,0,.235,.108,.26,0,0,-.182),u.plate(Cv,-.09,-.017,0,.106,.158,.251);let d=t.finish(),f=c.finish(),p=u.finish();for(let e of[d,f,p])e.scale.set(h,1,h);return{thigh:d,shin:f,shoe:p,mark:y(p,.32,0,0)}}let C=function(){if(m)return b(`torso`);let{plate:e,shell:t,finish:d}=v();t(Sv,[[-.034,.323,.317],[.264,.31,.25],[.594,.594,.441],[.74,.494,.323],[.838,.252,.218]]),e(Cv,0,.88,0,.209,.274,.226);for(let t=0;t<3;t++)e(wv,0,.85+.042*t,0,.224,.019,.232);for(let t=0;t<3;t++)e(t===1?r:Cv,0,.147+t*.108,.063,.354+t*.053,.094,.252,.085),e(wv,0,.172+t*.108,-.157,.166,.075,.096),e(Sv,0,.114+t*.108,.148,.374+t*.047,.021,.103),e(o?wv:n,0,.152+t*.108,.191,.238+t*.046,.047,.032,0,0,.053);t(o?r:n,[[.383,.365,.362],[.563,.654,.485],[.705,.719,.427],[.772,.53,.344]]);for(let l of[-1,1]){if(e(o?Sv:r,l*.166,.596,.185,.277,.158,.105,.052,l*.209,l*.27),e(a,l*.153,.616,.245,.206,.023,.018,0,l*.209,l*.275),e(i,l*.227,.749,-.032,.089,.056,.362,0,-l*.232),e(Cv,l*.13,.501,-.223,.18,.393,.151,-.155),c){e(wv,l*.202,.722,-.326,.109,.481,.115,-.177),e(Sv,l*.202,.938,-.367,.12,.071,.12,-.177);for(let t=0;t<3;t++)e(Sv,l*.202,.792+.033*t,-.343,.124,.016,.126,-.177);e(i,l*.207,.497,.208,.172,.074,.074,0,l*.177,l*.25);for(let t=-1;t<2;t++)e(Sv,l*(.21+.051*t),.5+.011*t,.247,.029,.067,.012,0,l*.177,-l*.37)}(u||s)&&t(n,[[-.06,.068,.118],[.143,.127,.213,l*.041,-.051],[.395,.011,.026,l*.224,-.302]],[l*.239,.69,-.206])}if(e(Sv,0,.545,.242,.159,.167,.052,0,0,.785),e(a,0,.548,.271,.091,.092,.018,0,0,.785),e(`#ffffff`,0,.548,.285,.043,.044,.012,0,0,.785),o||l?(t(o?i:r,[[.698,.337,.327],[.796,.457,.426,0,.012],[.901,.428,.381,0,-.011]],void 0,[.174,0,.084]),e(o?0xe68a03:n,0,.809,.012,.43,.053,.428,-.126,0,-.095),e(o?i:Sv,0,.849,.025,.465,.106,.444,-.205,0,.137),e(o?0xffd00d:r,0,.784,.043,.458,.082,.443,.197,0,-.207)):e(r,0,.784,0,.422,.134,.362),u&&(e(i,0,.811,0,.46,.038,.374),e(r,0,.558,.239,.236,.243,.065,0,0,.785),e(i,0,.558,.277,.186,.189,.021,0,0,.785),e(a,0,.558,.293,.139,.14,.021,0,0,.785),e(`#ffffff`,0,.558,.312,.061,.061,.015,0,0,.785)),u)for(let r of[-1,1])t(n,[[.678,.16,.36,r*.19,-.053],[.82,.081,.32,r*.26,-.129],[.986,.04,.104,r*.33,-.255]]),t(i,[[.678,.165,.036,r*.19,.129],[.82,.088,.035,r*.26,.033],[.99,.044,.022,r*.33,-.196]]),e(i,r*.29,.673,.174,.163,.067,.163,bv/2,0,0,.293),e(a,r*.29,.673,.214,.1,.039,.1,bv/2,0,0,.293);if(l){e(Sv,-.19,.77,-.412,.11,.925,.102,-.57,0,-.19),e(Tv,-.207,.816,-.446,.32,.048,.238,-.57,0,-.19);for(let t=0;t<6;t++)e(t===5?i:r,-.172+t*.009,.856+t*.058,-.47-t*.037,.123,.032,.128,-.57,0,-.19)}if(o)for(let e=0;e<3;e++)t(e===1?0xea8700:0xffcc0c,[[.693,.525,.448],[.75,.57,.483],[.79,.512,.45]],[0,e*.054,.01],[.1,0,e%2?.21:-.18]);if(c)for(let t of[-1,1]){e(n,t*.24,.732,-.265,.258,.315,.22,-.15);for(let n=0;n<3;n++)e(Sv,t*.37,.668+n*.057,-.264,.024,.028,.173,-.15)}let f=d();return f.scale.set(h,1,h),f}(),w=function(){let n=o?`./jax-portrait.png`:m?`./humans.png`:`./roster.png`;if(!mv.has(n)){let e=new wf().load(n);e.colorSpace=ui,e.anisotropy=4,mv.set(n,e)}let{vertices:r,triangles:i,uv:a}=fv[e],s=new yl;s.setIndex(i),s.setAttribute(`position`,new al(r.map(e=>e/1e3),3)),s.setAttribute(`uv`,new al(a,2)),s.computeVertexNormals();let c=new iu({map:mv.get(n),toneMapped:!1});c.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`diffuseColor *= texture2D(map,vMapUv,-0.8);`)},t.push(c);let l=new Su(s,c);return _.add(l),l}();w.scale.setScalar(1.07);let T=d?b(`tail`,1):null;T&&(w.add(T),T.position.set(-.071,.301,-.032),T.rotation.y=1.14);let E=y(w,...fv[e].eye.map(e=>e/1e3)),D=[x(-1),x(1)],O=[S(-1),S(1)],k=v();k.shell(Sv,[[-.138,.28,.221],[.034,.507,.351],[.131,.447,.317]]),k.plate(r,0,.071,0,.523,.088,.366),k.plate(i,0,.069,.187,.158,.085,.031);let A=m?b(`hip`):k.finish();A.scale.set(h,1,h);let j=[];if(u)for(let e=0;e<7;e++){let t=v(),n=.22+e*.048;for(let e=-2;e<=2;e++){let r=e*.081;t.shell([2691646,6559872,3739742,9579195,5247078][e+2],[[-.246,n*.37,.07,-n*(e/3+.16),r],[.018,n*.34,.077,-n*e/3,r+.01]])}t.plate(i,-n*.79,-.11,.18,.033,.271,.026,0,0,-.21),j.push(t.finish())}let ee=[];if(o||l||s)for(let e=0;e<6;e++){let t=v(),r=o?i:l?Sv:n;t.shell(r,[[-.156,(o?.218:.122)-e*.019,.04],[.009,(o?.237:.141)-e*.019,.04]],[0,0,0],[0,0,-bv/2]),l&&t.plate(n,-.072,-.043+e*.008,.023,.16,.024,.011),o&&t.plate(0xd77f00,-.072,-.071+e*.009,.022,.146,.037,.011,0,0,-.061),ee.push(t.finish())}let M=hv(),N=hv(),P=hv(),te=hv(),F=hv();function ne(e,t,n){e.position.copy(t),F.subVectors(n,t).normalize(),e.rotation.set(-Math.asin(F.z),0,Math.atan2(F.x,-F.y),`ZXY`)}function re(e,t,n,r,i,a){let o=a?.552:.433;M.subVectors(r,n);let s=Math.min(M.length()/2,o-1e-4);M.normalize(),a?N.set(-M.y,M.x,i*.12):N.set(M.y,-Math.max(.25,M.x),i*.39),N.addScaledVector(M,-M.dot(N)).normalize();let c=Math.sqrt(o*o-s*s);if(P.copy(n).addScaledVector(M,s),a&&P.y+N.y*c<.16){let e=F.crossVectors(M,N).normalize();e.z*i<0&&e.negate();let t=Math.acos(gv((P.y-.16)/Math.max(.001,-N.y*c)));N.multiplyScalar(yv(t)).addScaledVector(e,vv(t))}P.addScaledVector(N,c),te.copy(n).addScaledVector(M,2*s),ne(e,n,P),ne(t,P,te)}let I=hv(),L=hv(),R=hv(),z=hv(),B=hv(),ie=hv(),ae=[I,L,R,z],oe=ae.map(()=>hv()),se=``,ce=0,le=0,ue=.77,de=0,fe=0,pe=1.16,me=0,he=0,ge=y(_,0,0,0),_e=y(_,0,0,0);return{root:g,pose:function(t,n,r=1/60){let i=t.state||`idle`,a=gv(t.progress||0),g=!se;i!==se&&(ce=0),se=i,ce+=r;let _=n*[4.7,5.8,3.7,5.1,3.4,6.3,7.4,3.6][e]+e*1.42,v=vv(_)*[.029,.046,.017,.023,.014,.052,.031,.024][e],y=[1.108,1.109,1.035,.975,1.125,1.118,1.075,.991][e]+v,b=.035*yv(_*.5),x=.79+.054*vv(_),S=[-.105,-.08,-.189,-.36,-.01,.02,-.224,-.065][e]+v*.45,E=-.05,k=1.14,M=0,N=0,P=[.48,.43,.54,.62,.41,.53,.44,.67][e],F=.33*h+.03,ne=0;if(I.set(.703,y+.644+v,-F*.81),L.set(.217,y+.706,.04+F),R.set(P,.144,-.17),z.set(-P,.144,.19),d?(x-=.37,I.set(.81,y+.56,-F),L.set(.29,y+.42,F),R.y+=.07+v,M=-.3):f?(b+=.046*yv(_),I.set(.72,y+.705,-F*.63),L.set(.48,y+.735,F*.77)):p?(x-=.31,I.set(.96,y+.61+v,-F*.6),L.set(-.17,y+.163,F)):l?(I.set(.77,y+.326,-F),L.set(-.21,y+.106,F)):u?(I.set(.785,y+.54,-F),L.set(-.219,y-.036,F)):c?(L.set(.157,y+.393,F),I.set(.81,y+.503,-F)):s&&(I.set(.69,y+.769,-F),L.set(.34,y+.57,F),R.y+=.091,M=-.32),i===`walk`){le+=r*Math.min(15,Math.max(7,Math.abs(t.vx||0)*3.75))*(t.face||1)*(Math.sign(t.vx)||1);let e=vv(le),n=yv(le);R.x+=e*.231,z.x-=e*.231,R.y+=Math.max(0,n)*.206,z.y+=Math.max(0,-n)*.206,M-=Math.max(0,n)*.34,N-=Math.max(0,-n)*.34,y-=.053*Math.abs(e),x-=e*.24,S-=.12*Math.sign((t.vx||0)*t.face),I.x-=e*.136,L.x+=e*.149}if(i===`jump`||t.airborne){let e=gv(.5-(t.vy||0)/16);R.set(.419,.766-.396*e,-.14),z.set(-.56,.32+.205*e,.14),M=-.128,N=-.82,S+=.09-.17*e,L.x-=.215}if((i===`crouch`||i===`block`&&t.low)&&(y=.605,b=-.145,S=-.411,x=.87,I.set(.65,1.121,-F),L.set(.268,1.298,F),z.set(-.775,.21,.173),N=-.663),i===`block`&&(t.low||(b=-.125,y=.954,S=-.232),x=1.206,I.set(.506,y+.875,-.136),L.set(.454,y+.829,.191),E=-.19),i===`dash`&&(S=-.696,y=.761,R.set(.698,.194,-.143),z.set(-.795,.265,.19),N=-.75,I.set(.735,1.252,-F),L.set(-.447,1.01,F)),i===`charge`&&(y=.906+.012*vv(n*14),S=-.221,x=.361,E=-.23,R.x=.667,z.x=-.619,I.set(.576,1.187+.04*vv(_),-.191),L.set(-.417,1.161+.04*vv(_),.281)),i===`hit`){let e=1-_v(a);if(b=-.139*e,S=.429*e,E=.38*e,x=.583,I.set(.611,1.238,-F),L.set(-.732,1.153,F),R.y+=e*.186,t.airborne||t.launched){let e=gv(t.vy/9),n=gv(-t.vy/12),r=t.airborne?1:1-_v(a*2);S+=r*(.31+.53*e-.96*n),E+=r*(.26+.49*e-.85*n),x+=.37*r,I.lerp(B.set(.47,1.32-.54*e+.44*n,-F),r),L.lerp(B.set(-.92,1.58-.71*e+.54*n,F),r),R.lerp(B.set(.648,.46+.34*n,-.21),r),z.lerp(B.set(-.119-.44*n,.192+.46*n,.2),r),M=-.536*r,N=-1.071*r}}if(i===`ko`){let e=_v(ce/.54);y=1.05-.793*e+.056*Math.sin(bv*e),b=-.261*e,S=1.52*e,x=1.278,E=1.469*e,I.set(-.688,.298,-.44),L.set(-.689,.298,.459),R.set(.836,.171,-.146),z.set(.719,.177,.218),M=1.157*e,N=.868*e}if(i===`win`){let e=_v(ce/.486);x=.234,k=.456,E=.123,y=1.131,S=.031,I.set(.568,1.074,-.183),L.set(-.369-.204*vv(bv*e),1.065+1.537*e,F)}function V(e,t){let n=_v((a-e*.36)/(e*.64));return[n*(1-_v((a-t)/(1-t))),_v(a/(e*.4))*(1-n)]}let ve=[`punch`,`airjab`,`airkick`,`spike`,`kick`,`heavy`,`laser`,`rocket`,`uppercut`,`sweep`,`dropkick`].includes(i);if(i===`punch`){let[e,t]=V(.27,.45);x+=.04*e+.25*t,S+=(-.072-S)*e,I.lerp(B.set(.476,1.701,-.275),t).lerp(B.set(1.23,1.666,-.16),e),L.x+=.117*e}if(i===`airjab`){let[e,n]=V(.235,.472);ne=+(t.jabs===2);let r=ne?L:I,i=ne?I:L,a=ne?1:-1,o=t.jabs===3?.248:t.jabs===2?-.148:.048;b+=.059*e-.12*n,x+=ne?1.68*e-.264*n:.41*n-.22*e,S+=.18*n-.221*e,E+=o*e*.39,r.lerp(B.set(.061,1.407,a*F),n).lerp(B.set(1.113,1.631+o,a*.121),e),i.lerp(B.set(.132,1.654,-a*F),e),R.set(.503,.849-.166*a*e,-.175),z.set(-.672,.493+.184*a*e,.217),M=-.49,N=-.91}if(i===`airkick`){let[e,t]=V(.262,.472);b+=.268*e,y+=.116*t,x+=.981*e-.48*t,S+=.745*e-.32*t,R.lerp(B.set(.22,1.153,-.188),t).lerp(B.set(1.032,1.412,-.153),e),z.lerp(B.set(-.682,.492,.212),e),I.lerp(B.set(.247,1.827,-F),e),L.lerp(B.set(-1.082,1.114,F),e),M=.293*e-.955*t,N=-.782}if(i===`spike`){let[e,t]=V(.291,.519),n=_v((a-.181)/.195);if(b+=.108*e-.135*t,E-=.303*e,z.lerp(B.set(-.79,.374,.205),e),N=-.983,d)S+=1.05*e,x+=1.1*e,R.lerp(B.set(.64,2.16,-.16),t).lerp(B.set(1.41,1.54-.93*n,-.16),e),z.lerp(B.set(.52,.46,.22),t).lerp(B.set(.91,1.1,.17),e),M=.23*e,N=.46*e,I.lerp(B.set(-.15,1.54,-F),e),L.lerp(B.set(-1.22,1.36,F),e);else if(s){let r=_v((a-.104)/.135)*(1-_v((a-.34)/.293));S+=.727*e+.241*t,x+=.72*e,R.lerp(B.set(.212,1.917,-.143),t).lerp(B.set(1.462,1.78-1.291*n,-.151),r),I.lerp(B.set(.017,1.963,-F),e),L.lerp(B.set(-.933,1.265,F),e),M=.844*r-n*.859}else ne=1,R.lerp(B.set(.445,.877,-.167),e),M=-.347,f?(x+=1.66*e-.48*t,S+=.47*t-.81*e,L.lerp(B.set(-.63,2.42,.23),t).lerp(B.set(1.51,1.42-.65*n,.08),e),I.lerp(B.set(.69,1.73,-.29),e)):p?(x+=1.64*e,S-=.88*e,I.lerp(B.set(-.71,2.12,-F),e),L.lerp(B.set(.04,1.96,F),t).lerp(B.set(1.47,.81,.065),e),R.lerp(B.set(-.61,.11,-.24),e)):c?(x+=.68*e,S+=.38*t-.798*e,y-=.201*e,I.lerp(B.set(-.037,2.549,-.382),t).lerp(B.set(1.394,.874,-.303),e),L.lerp(B.set(-.037,2.549,.382),t).lerp(B.set(1.394,.874,.303),e)):u?(x+=1.502*e,S+=.095*t-.097*e,I.lerp(B.set(-.831,1.793,-F),e),L.lerp(B.set(.371,1.731,F),t).lerp(B.set(1.407,1.329,.086),e),R.y+=.133*e):l?(x+=1.716*e-.68*t,S-=.405*e,I.lerp(B.set(-.691,1.757,-F),e),L.lerp(B.set(-.527,2.32,F),t).lerp(B.set(1.58,1.711-1.303*n,.121),e),R.lerp(B.set(-.411,.242,-.15),e)):(x+=1.55*e-.55*t,S-=.616*e-.242*t,I.lerp(B.set(.042,1.375,-F),e),L.lerp(B.set(-.337,2.514,F),t).lerp(B.set(1.328,.83,.137),e))}if(i===`heavy`&&d){let[e,t]=V(.339,.554);x+=2.3*e+1.38*t,S+=.5*e,b+=.136*e,I.lerp(B.set(-1,1.72,-F),e),L.lerp(B.set(.29,1.67,F),e),R.lerp(B.set(-.371,.931,-F),t).lerp(B.set(1.54,1.87,-.42+.78*_v((a-.28)/.32)),e),M=.61*e,z.x+=.27*e}if(i===`rocket`||i===`heavy`&&!s&&!d){let[e,t]=V(.364,.606);ne=1,x-=.541*t-1.78*e,b+=.093*e-.185*t,y-=.195*t+.103*e,S+=.224*t-.236*e,I.lerp(B.set(.21,1.434,-F),e),L.lerp(B.set(-.521,1.48,F),t).lerp(B.set(1.55,1.548,.12),e),i===`heavy`&&f?(y-=.22*e,L.lerp(B.set(1.18,1.032,.51-.57*_v((a-.28)/.29)),e),I.lerp(B.set(.49,1.8,-.21),e),x+=.36*e):i===`heavy`&&p?(x-=1.07*e,I.lerp(B.set(.12,1.34,-.23),t).lerp(B.set(1.3,1.25,-.19),e),L.lerp(B.set(1.36,1.68,.19),e),S-=.17*e):i===`heavy`&&c?(I.lerp(B.set(.413,2.55,-.157),t),L.lerp(B.set(.322,2.65,.141),t),I.lerp(B.set(1.411,1.151,-.171),e),L.lerp(B.set(1.408,1.122,.17),e),x-=1.11*e):i===`heavy`&&l?L.y+=t*.881+e*(.337-_v((a-.374)/.193)*.631):i===`heavy`&&u&&(I.lerp(B.set(-.334,2.264,-.286),e),S+=.18*e),R.x+=.271*e,z.y+=.153*e,N-=.79*e}if(i===`uppercut`){let[e,t]=V(.303,.534);ne=1,y-=.482*t,x+=1.515*e,S-=.42*t+.198*e,L.lerp(B.set(.051,.641,F),t).lerp(B.set(.915,2.697,.167),e),I.lerp(B.set(.23,1.44,-F),e),z.y+=.316*e,N=-.774*e}if(i===`kick`||i===`heavy`&&s){let e=i===`heavy`,[t,n]=V(e?.369:.312,.508);b+=.184*t,x+=.48*t,S+=.531*t;let r=e?2.232-_v((a-.351)/.207)*1.208:1.476;R.lerp(B.set(.248,e?1.72:.968,-.178),n).lerp(B.set(1.493,r,-.153),t),M+=.544*t-.541*n,z.x+=.254*t,L.lerp(B.set(-.934,1.541,F),t),I.lerp(B.set(.253,1.975,-F),t)}if(i===`sweep`){let[e,t]=V(.31,.501);y-=.61*(e+t),b+=.123*e,x-=.52*e,S+=.46*e,R.lerp(B.set(1.382,.199,-.121),e),z.lerp(B.set(-.926,.17,.174),e),L.lerp(B.set(-.66,.219,F),e),I.lerp(B.set(.417,.918,-F),e)}if(i===`dropkick`){let[e,t]=V(.36,.658);b+=.253*e,y-=.358*t+.521*e,S+=1.212*e,R.lerp(B.set(.28,.681,-.169),t).lerp(B.set(1.544,.756,-.143),e),z.lerp(B.set(-.052,.679,.179),t).lerp(B.set(1.416,.358,.157),e),I.lerp(B.set(-.794,1.449,-F),e),L.lerp(B.set(-.896,.61,F),e),M=.61*e,N=.621*e}if(i===`laser`){let[e,t]=V(.322,.67);b-=.145*e,y+=(.99-y)*e,E+=.254*t,k+=.221*e,S+=.386*t-.051*e,I.lerp(B.set(-.021,1.282,-F),e),L.lerp(B.set(-.644,1.303,F),e)}let ye=g?1:1-Math.exp(-r*(i===`airjab`?87:ve?59:i===`hit`?46:24));ie.lerp(B.set(b,y,0),ye),de+=(S-de)*ye,ue+=(x-ue)*ye,fe+=(E-fe)*ye,pe+=(k-pe)*ye,me+=(M-me)*ye,he+=(N-he)*ye;for(let e=0;e<4;e++)oe[e].lerp(ae[e],ye);for(let e=0;e<2;e++){let t=oe[e+2],n=e?he:me;t.y=Math.max(t.y,.144*yv(n)+Math.max(-.3*vv(n),.146*vv(n))*h)}C.position.copy(ie),C.rotation.set(0,ue,de,`ZYX`),A.position.copy(ie),A.rotation.set(0,.66+ue*.206,de*.405,`ZYX`),w.position.set(0,m?.894:c?.835:o?.934:.89,.041).applyQuaternion(C.quaternion).add(ie),w.rotation.set(0,(pe-1.14)*.42,fe-(m?.17:0),`ZYX`),T&&(T.rotation.x=.17*vv(_)+.29*gv(Math.abs(t.vx||0)/5)-fe*.42);for(let e=0;e<2;e++){let t=e*2-1,{arm:n,forearm:r}=D[e],{thigh:i,shin:a,shoe:o}=O[e];B.set(-t*.374*h,.669,0).applyQuaternion(C.quaternion).add(ie),re(n,r,B,oe[e],t,!1),B.set(-t*.149*h,0,0).applyQuaternion(A.quaternion).add(ie),re(i,a,B,oe[e+2],t,!0),o.position.copy(te),o.rotation.set(0,-t*.153,e?he:me,`ZYX`)}B.set(0,.838,-.179).applyQuaternion(C.quaternion).add(ie);let be=Math.min(1,Math.abs(t.vx||0)/4);if(j.length){let e=B.clone();e.z-=.26,j.forEach((t,r)=>{t.position.copy(e),t.rotation.z=-.22-.062*r-be*.42+.092*vv(n*4-r*.73),i===`ko`&&(t.rotation.z-=_v(ce/.4)*.91),e.x+=.17*vv(t.rotation.z)-.025,e.y-=.17*yv(t.rotation.z)})}for(let e=0;e<ee.length;e++){let t=ee[e];t.position.copy(B),t.rotation.z=.229+.057*e+.243*vv(n*6.4-e*.793)-be*.534,i===`ko`&&(t.rotation.z*=1-_v(ce/.4)),B.x-=.142*yv(t.rotation.z),B.y-=.142*vv(t.rotation.z)}for(let[e,t]of[[ge,D[ne].mark],[_e,O[0].mark]])e.position.copy(t.position).multiply(t.parent.scale).applyQuaternion(t.parent.quaternion).add(t.parent.position)},eye:E,fist:ge,foot:_e,dispose:function(){g.traverse(e=>e.geometry?.dispose()),t.forEach(e=>e.dispose())}}}function ty(e){let t=new oo(1,1,{samples:2,depthTexture:new od(1,1)}),n=new pa,r=new yd({uniforms:{art:{value:t.texture},depthMap:{value:t.depthTexture},stepUV:{value:n}},depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 tex;
     void main(){tex=uv; gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 tex;
     uniform sampler2D art;
     uniform sampler2D depthMap;
     uniform vec2 stepUV;
     void main(){
       vec4 base=texture2D(art,tex);
       vec2 dx=vec2(stepUV.x,0.);
       vec2 dy=vec2(0.,stepUV.y);
       float closeZ=min(min(texture2D(depthMap,tex+dx).x,texture2D(depthMap,tex-dx).x),
                        min(texture2D(depthMap,tex+dy).x,texture2D(depthMap,tex-dy).x));
       float delta=texture2D(depthMap,tex).x-closeZ;
       float outline=smoothstep(.0012,.0038,delta);
       float alpha=max(base.a,outline*.96);
       vec3 paint=base.rgb/max(base.a,.001);
       vec3 ink=vec3(.0025,.002,.009);
       gl_FragColor=vec4(mix(paint,ink,outline*.98),alpha);
       #include <colorspace_fragment>
       gl_FragColor.rgb*=alpha;
     }`}),i=new Su(new ud(2,2),r);i.frustumCulled=!1;let a=new sp;return(r,o,s,c)=>{if(t.width!==s||t.height!==c){t.setSize(s,c);let e=Math.max(1,c*.0021);n.set(e/s,e/c)}e.setRenderTarget(t),e.render(r,o),e.setRenderTarget(null),e.render(i,a)}}var ny=document.querySelector(`#fx`),ry=document.querySelector(`#models`),iy=document.querySelector(`#back`),$=ny.getContext(`2d`),ay=new Ss,oy=new fp(-5,5,5,-1,.1,60);oy.position.z=15,ay.add(new Ef(0xfafaff,0xa99bc8,1.75));for(let[e,t,n,r,i]of[[0xfff6e5,2.35,2,4,5],[5037311,4,4,1,-3],[0xff348e,4,-4,2,-3]]){let a=new mp(e,t);a.position.set(n,r,i),ay.add(a)}var sy,cy,ly=[],uy=0,dy=0,fy=0,py=0,my=[],hy=[],gy=0,_y=10,vy,yy=new Y,by=Array.from({length:105},()=>[Math.random(),Math.random(),Math.random()]),xy=(e,t,n)=>Math.max(t,Math.min(n,e));function Sy(){let e=Math.min(window.devicePixelRatio||1,1.6);uy=ny.width=Math.round(ry.clientWidth*e),dy=ny.height=Math.round(ry.clientHeight*e),sy?.setSize(uy,dy,!1)}window.addEventListener(`resize`,Sy),Sy();function Cy(e){sy||(sy=new dv({canvas:ry,alpha:!0,antialias:!1,powerPreference:`high-performance`}),cy=ty(sy)),Sy();for(let e of ly)ay.remove(e.root),e.dispose();ly=e.map(e=>{let t=ey(e);return t.root.traverse(({material:e})=>{e?.isMeshStandardMaterial&&(e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
        float key = dot(normal, normalize(vec3(0.28,0.82,0.62)));
        float tone = .15 + .39 * smoothstep(-.06,.02,key) + .36 * smoothstep(.49,.54,key);
        vec3 paint = diffuseColor.rgb;
        vec3 cel = paint * tone * mix(vec3(.56,.61,.98),vec3(1.12,1.,.98),smoothstep(-.01,.59,key));
        float rim=pow(1.-abs(normal.z),2.);
        vec3 neon=mix(vec3(1.,.015,.26), vec3(.0,.73,1.), smoothstep(-.2,.2,normal.x));
        outgoingLight = mix(outgoingLight,cel,.87) + rim*neon*.32;
        outgoingLight += vec3(.4,.36,.4)*smoothstep(.982,.999,dot(normal,normalize(vec3(.14,.49,1.))));
        #include <opaque_fragment>
      `)})}),ay.add(t.root),t}),gy=py=0,_y=Math.max(8.2,uy/dy*5.65),my=[],hy=[]}function wy(e,t){if(e.type!==`hit`&&e.type!==`block`)return;let n=[`uppercut`,`spike`,`heavy`,`airkick`,`rocket`,`dropkick`].includes(e.move);!t&&e.type===`hit`&&(py=n?.075:.032),hy.push({...e,age:0,size:n?.72:.42});for(let n=0;n<(t?6:23);n++){let t=Math.random()*Math.PI*2,r=1+Math.random()*7;my.push({x:e.x,y:e.y,vx:Math.cos(t)*r,vy:Math.sin(t)*r,life:.13+Math.random()*.2,color:e.type===`block`?`#5cffff`:n%2?`#ffca19`:`#fff5c1`})}}function Ty(e,t,n,r,i,a){$.strokeStyle=i,$.lineWidth=a,$.beginPath(),$.moveTo(e,t),$.lineTo(n,r),$.stroke()}function Ey(e,t,n,r){let i=$.createRadialGradient(e,t,0,e,t,n);i.addColorStop(0,r),i.addColorStop(1,r+`00`),$.fillStyle=i,$.fillRect(e-n,t-n,2*n,2*n)}function e2(e){return e.getWorldPosition(yy),[yy.x,yy.y]}function t2(e,t,n,r,i,a,o){if($.save(),$.translate(t,n),$.scale(r,1),$.globalAlpha=o?.64:.95,i&&$.rotate(e===4?-.45:-1.25),$.strokeStyle=a,$.lineWidth=.029,e===0)for(let e of[-1,1]){$.beginPath(),$.moveTo(.08,0);for(let t=1;t<9;t++)$.lineTo(-.145*t,e*(.13+Math.sin(t*2.2+fy*16)*.083));$.stroke()}else if(e===1||e===3){e===1&&!i&&$.rotate(-1.1),e===3&&$.rotate(-.6);for(let t=0;t<(e===1?1:3);t++)$.translate(0,t?.102:-.082),$.beginPath(),$.moveTo(.27,-.04),$.quadraticCurveTo(-.42,.45,-1.42,.02),$.quadraticCurveTo(-.55,.64,.27,-.04),$.fillStyle=a,$.fill(),$.strokeStyle=`#ffefff`,$.lineWidth=.012,$.stroke()}else if(e===2)for(let e of[-1,0,1]){let t=e*.127;Ty(0,t,-1,t,a,.079),Ty(-.75,t,-1,t,`#fff8bc`,.045)}else for(let e=0;e<3;e++)$.beginPath(),$.ellipse(.18-e*.16,0,.13,.31+e*.119,0,0,Math.PI*2),$.stroke();Ey(0,0,.44,a),$.restore()}function n2(e,t){let n=e.age/.22,r=e.type===`block`,i=r||e.perfect?`#6dffff`:`#ffba2a`,a=e.size*(.46+n);if($.save(),$.translate(e.x,e.y),$.globalAlpha=(1-n)*(t?.64:.96),(r||e.move===`spike`)&&($.beginPath(),$.ellipse(0,0,a*(r?.48:1.15),a,0,0,2*Math.PI),$.lineWidth=.059*(1-n),$.strokeStyle=i,$.stroke()),!r){$.rotate(.44*e.combo);for(let e=0;e<8;e++){$.rotate(Math.PI/4);let t=a*(e%2?.62:1);$.beginPath(),$.moveTo(t*.12,.056),$.lineTo(t,0),$.lineTo(t*.12,-.056),$.fillStyle=e%2?i:`#fff5cc`,$.fill()}}$.restore()}function r2(e,t,n){let r=ge[e.id],{state:i,face:a,progress:o}=e,[s,c]=e2(t.eye);if(e.id<5&&Ey(s,c,n?.09:.135,r),e.id===0&&Ty(s-.13*a,c+.023,s+.16*a,c-.013,`#89fbff99`,.009),i===`charge`||i===`laser`&&o<.33){let t=i===`laser`,a=t?s:e.x,o=t?c:e.y+1.17;$.globalAlpha=n?.24:.58,Ey(a,o,t?.65:1.48,r);for(let e=0;e<17;e++){let n=e*2.4+fy,i=(t?.57:1.55)*(1-(fy*1.35+e*.27)%1);Ty(a+Math.cos(n)*i,o+Math.sin(n)*i,a+Math.cos(n)*(i+.14),o+Math.sin(n)*(i+.14),r,.019)}$.globalAlpha=1}if(i===`laser`&&e.active){let e=s+a*16;$.globalAlpha=n?.45:.88;for(let[t,n]of[[.46,r+`33`],[.25,r+`aa`],[.15,r],[.065,`#ffffff`]])Ty(s,c,e,c,n,t);Ey(s,c,.48,r),$.globalAlpha=1}if(e.active&&i!==`laser`||i===`dash`){let o=i===`rocket`||i===`dropkick`,[s,c]=i===`dash`?[e.x,e.y+1.2]:e2([`sweep`,`kick`,`airkick`,`dropkick`].includes(i)||[`heavy`,`spike`].includes(i)&&(e.id===1||e.id===5)?t.foot:t.fist);if(i===`heavy`||i===`spike`)return t2([0,1,2,3,4,1,2,4][e.id],s,c,a,i===`spike`,r,n);$.save(),$.translate(s,c),i===`uppercut`&&$.rotate(a*1.27);let l=o?2.45:.72;$.globalAlpha=n?.3:.8;for(let e=0;e<7;e++){let t=(e-3)*.07,n=l*(1-Math.abs(t)*2);Ty(0,t*.5,-a*n,t,r+(e%2?`96`:`46`),o?.09:.045)}Ey(0,0,o?.65:.26,r),$.restore()}}function i2(e,t,n,r,i){if(!uy||!dy)return;if(fy+=t,$.clearRect(0,0,uy,dy),!n&&(!e||document.querySelector(`#game`).dataset.place===`arena`)){$.lineWidth=1;for(let[e,t,n]of by){let r=(t+fy*(.48+n*.36))%1*dy,i=e*(uy+.21*dy)-r*.21;Ty(i,r,i-3*n,r+15*n,`#bde7ff38`,1)}}if(!e)return;let a=e.fighters.map((t,n)=>{let a=r[n];return e.hitstop||a.fighter!==t?t:{...t,x:fa.lerp(a.x,t.x,i),y:fa.lerp(a.y,t.y,i),progress:a.state===t.state?fa.lerp(a.progress,t.progress,i):t.progress}}),[o,s]=a,c=uy/dy,l=Math.abs(o.x-s.x),u=Math.max(o.y+Math.max(0,o.vy)*.1,s.y+Math.max(0,s.vy)*.1),d=Math.max(6.4,(4.48+u*1.27)*c,l+2.7),f=1-Math.exp(-t*(d>_y?11:6));_y=Math.max(l+2.1,_y+(d-_y)*f);let p=Math.max(0,7.35-_y/2);gy+=(xy((o.x+s.x)/2,-p,p)-gy)*f,gy=xy(gy,Math.max(o.x,s.x)+.88-_y/2,Math.min(o.x,s.x)-.88+_y/2),py*=Math.exp(-t*24);let m=n?0:py*Math.sin(fy*164),h=n?0:py*Math.cos(fy*135),g=uy/_y;vy=dy*.824,oy.left=gy-_y/2+m,oy.right=oy.left+_y,oy.top=vy/g+h,oy.bottom=oy.top-dy/g,oy.updateProjectionMatrix(),iy.style.transform=`scale(1.055) translateX(`+-gy*.68+`%)`,$.save(),$.translate(-oy.left*g,oy.top*g),$.scale(g,-g);for(let[n,r]of a.entries()){let i=ly[n];i.root.position.set(r.x,r.y,n*.025),i.root.scale.x=r.face,i.pose(r,fy,e.hitstop?i.frozen?0:Math.max(t,.022):t),i.frozen=e.hitstop>0;let a=document.querySelector(`#shadow`+n);a&&(a.style.left=(r.x-oy.left)*100/_y+`%`,a.style.width=g*1.97/uy*100+`%`,a.style.opacity=.94-r.y*.21)}cy(ay,oy,uy,dy),a.forEach((e,t)=>r2(e,ly[t],n));for(let e of hy)n2(e,n),e.age+=t;hy=hy.filter(e=>e.age<.22);for(let e of my)e.x+=t*e.vx,e.y+=t*e.vy,e.vy-=t*12,e.life-=t,$.globalAlpha=xy(e.life*6,0,1),Ty(e.x,e.y,e.x-.035*e.vx,e.y-.035*e.vy,e.color,.025);my=my.filter(e=>e.life>0),$.restore()}var a2=e=>document.querySelector(e),o2=e=>n(e).outerHTML,s2=a2(`#game`),c2=a2(`#ui`),l2={music:30,fx:75,mute:!1,low:!0,chapter:0,diff:1,mastered:0};try{Object.assign(l2,JSON.parse(localStorage.getItem(`robo-fighter-v1`)))}catch{}l2.route===void 0&&(l2.route=0,l2.legacy=l2.chapter||0);var u2=()=>{try{localStorage.setItem(`robo-fighter-v1`,JSON.stringify(l2))}catch{_4(`Progress is only saved for this session`)}},d2={god:!1,infinite:!1,dummy:!1,freezeTime:!1,all:!1,stats:!1},f2=()=>Object.values(d2).some(Boolean),p2=`keyboard`,m2=`home`,h2=`arcade`,g2=0,_2=1,v2=0,y2,b2=[0,0],x2=0,S2=0,C2=!1,w2=!1,T2=!1,E2=[],e4=0,t4=[],n4=0,r4=``,i4,a4=0,o4=()=>h2===`story`&&v2===xe-1?3:2,s4,c4=0,l4=[],u4=()=>h2===`training`||h2===`tutorial`,d4=()=>({time:0,count:0,damage:0,label:``,perfect:!1}),f4=()=>p2!==`keyboard`,p4=(e,t,n)=>f4()?p2===`ps`?n:t:e,m4=e=>`<kbd>${e}</kbd>`,h4=e=>`<div class="photo p${e}" aria-hidden="true"></div>`,g4=(e,t)=>`<span>${m4(e)} ${t}</span>`;function _4(e){clearTimeout(i4),a2(`#toast`).textContent=e,i4=setTimeout(()=>a2(`#toast`).textContent=``,2500)}function v4(){let e=a2(`#hints`);e&&(e.innerHTML=g4(p4(`↑ ↓ ← →`,`D-pad`,`D-pad`),`Navigate`)+g4(p4(`Enter`,`A`,`×`),`Select`)+(m2===`home`?``:g4(p4(`Esc`,`B`,`○`),`Back`)));let t=a2(`#guide`);t&&(t.innerHTML=[[p4(`J`,`X`,`□`),`Punch`],[p4(`K`,`A`,`×`),`Kick`],[p4(`L`,`Y`,`△`),`Signature`],[p4(`Space`,`B`,`○`),`Guard`],[p4(`U`,`LT`,`L2`),`Charge`],[p4(`I`,`RT`,`R2`),`Super`]].map(e=>g4(...e)).join(``))}function y4(){return`<div class="tools"><button data-do="sound" title="${l2.mute?`Enable`:`Mute`} audio" aria-label="Toggle audio">${o2(l2.mute?_:g)}</button><button data-do="full" title="Fullscreen" aria-label="Toggle fullscreen">${o2(document.fullscreenElement?d:u)}</button></div>`}function b4(e,t=0,n=!0){n&&t4.push([m2,e4]),m2=e,e4=t,u3()}function x4(e=n4){s4=null,t4=[],y2=null,r4=``,b4(`home`,e,!1)}function S4(){if(m2===`fight`)return C4();if([`result`,`ending`,`complete`].includes(m2))return x4();t4.length&&(pt(`tick`),b4(...t4.pop(),!1))}function C4(){m2===`fight`&&!S2&&b4(`pause`)}function w4(){t4=[],b4(`fight`,0,!1)}function T4(e,t=!1){if(!E2.length)return;let n=e4;if(e4=(e+E2.length)%E2.length,E2.forEach((e,t)=>{e.classList.toggle(`chosen`,t===e4),e.tabIndex=t===e4?0:-1}),n!==e4&&!t&&pt(`tick`),m2===`pilot`||m2===`enemy`){let e=Number(E2[e4].dataset.id),t=m2===`pilot`&&!E4(e);a2(`#pickinfo`).innerHTML=`<b style="color:${ge[e]}">${he[e]}</b><div>${t?`Clear story chapter `+U[e]+` to unlock`:_e[e]+` &nbsp; // &nbsp; `+V[e]+` &nbsp; + &nbsp; `+ve[e]}<p>${ye[e]}</p></div>${o2(t?l:a)}`}}function E4(e){return U[e]<=l2.route||e<=4&&e<=l2.legacy||d2.all}function e3(e,t,n=``,r=null){return`<button data-nav data-do="${e}" class="row">${r?o2(r):``}<span>${t}</span>${n?`<b>${n}</b>`:o2(a)}</button>`}var t3=(e,t,n,r=``)=>`<section class="panel ${r}"><small>${e}</small><h1>${t}</h1>${n}</section>`;function n3(){return`<section class="main-menu"><h1><img src="./title.svg" alt="Robo Fighter"></h1>
 <div class="tag"><i></i><span lang="ja">ロボファイター</span><i></i></div>
 <nav>${e3(`arcade`,`Arcade`,``,m)}${e3(`story`,`Story Mode`,``,i)}${e3(`training`,`Training`,``,o)}${e3(`tutorial`,`Tutorial`,``,c)}${e3(`controls`,`Controls`,``,s)}${e3(`settings`,`Settings`,``,p)}</nav></section>`}function r3(){let e=m2===`enemy`;return t3(`${h2} &nbsp; / &nbsp; ${e?`02 — CPU`:`01 — P1`}`,e?`Choose opponent`:`Select fighter`,`<div class="roster">${he.map((t,n)=>{let r=!e&&!E4(n);return`<button data-nav data-do="pick" data-id="${n}" class="card ${r?`locked`:``}" style="--accent:${ge[n]}">${h4(n)}${r?o2(l):``}<span>${t}</span></button>`}).join(``)}</div><div id="pickinfo"></div>`,`wide`)}function i3(){let[e,t]=H[v2],n=v2===xe,[,,r,i,a]=H[v2];return`<section class="scene"><div class="storyart">${h4(i)}</div><article>
 <small>Story mode &nbsp; / &nbsp; ${n?`Epilogue`:`Chapter `+(v2+1)+` of `+xe+` / `+{tower:`The Spire`,subway:`Line 9`,arena:`Signal Roof`}[a]}</small><h1>${e}</h1>
 <p>${t}</p>${n?`<p class="yellow">All eight fighters unlocked.</p>`:`<p class="versus">${he[r]} &nbsp; <em>VS</em> &nbsp; ${he[i]}</p>`}
 ${e3(n?`home`:`challenge`,n?`Main menu`:`Challenge `+he[i])}
 ${v2&&l2.route===xe&&!n?e3(`restartStory`,`Restart story`):``}</article></section>`}function a3(){return t3(`Input guide`,`Controls`,`<div class="guidegrid"><table>
 <thead><tr><th>Action</th><th>Keyboard</th><th>Xbox</th><th>PS5</th></tr></thead>
 <tbody>${Se.map(e=>`<tr>`+e.map(e=>`<td>`+e+`</td>`).join(``)+`</tr>`).join(``)}</tbody></table>
 <article><h2>Link attacks</h2><p>Punch → Kick → Signature. Press down + kick to sweep. Guard just before impact for a perfect block.</p>
 <h2>Air combos</h2><p>Down + Punch → tap Punch up to three times → Kick or Signature. Time each tap to the hit for bonus damage.</p>
 <h2>Super moves</h2><p>Fight or hold Charge. At 100%, use Super on the ground.</p>
 <div>Super <b>Optic laser</b></div><div>Forward + Super <b>Rocket punch</b></div><div>Down + Super <b>Meteor dropkick</b></div>
 </article></div>${e3(`back`,`Back`)}`,`wide controls`)}var o3={fx:`Sound effects`,music:`Music`,low:`Reduced effects`,mute:`Mute audio`,god:`Invincible`,infinite:`Infinite meter`,freezeTime:`Freeze timer`,dummy:`Idle CPU`,all:`Unlock roster`,stats:`Live frame data`};function s3(){let e=m2===`lab`,t=e?d2:{fx:l2.fx,music:l2.music,mute:l2.mute,low:l2.low};return t3(e?`Developer tools`:`System`,e?`Test menu`:`Settings`,Object.entries(t).map(([e,t])=>e3(e,o3[e],typeof t==`number`?`‹ &nbsp; ${t}% &nbsp; ›`:t?`ON`:`OFF`)).join(``)+(e?`<p>Session only. Combat assists disable story progress for that attempt.</p>`:`<p>Reduced effects softens beams and sparks and disables shake and rain.</p>`)+e3(`back`,`Back`),`options`)}function c3(){return`<div class="hud">${[g2,_2].map((e,t)=>`<div class="hp side${t}">
 <div class="faceplate">${h4(e)}</div>
 <div class="name"><small>${t?`CPU`:`P1`}</small> ${he[e]} <div class="rounds">${u4()?``:Array.from({length:o4()},(e,n)=>`<i class="${b2[t]>n?`lit`:``}"></i>`).join(``)}</div></div>
 <div class="health"><i></i></div><div class="meter"><i></i><span></span></div><div class="combo"></div></div>`).join(``)}
 <div class="clock"><b></b><small>${u4()?h2:`Round `+(b2[0]+b2[1]+1)}</small></div></div>
 <button class="pausebtn" data-do="pause" aria-label="Pause">${o2(f)}</button>
 <div id="call"></div><div id="announcement"></div><div id="guide"></div><output></output><div id="coach"></div><div id="link"></div>`}function l3(){switch(m2){case`home`:return n3();case`pilot`:case`enemy`:return r3();case`story`:case`ending`:return i3();case`difficulty`:return t3(`${he[g2]} &nbsp; vs &nbsp; ${he[_2]}`,`CPU difficulty`,be.map((e,t)=>e3(`diff`+t,e,`▰`.repeat(t+1))).join(``));case`controls`:return a3();case`lessons`:return t3(`Tutorial &nbsp; / &nbsp; Jax vs Rift`,`Combat school`,we.map((e,t)=>e3(`lesson`+t,`0`+(t+1)+`　`+e.title,l2.mastered&1<<t?`✓`:`›`)).join(``),`lessonmenu`);case`complete`:return t3(`Tutorial`,`Practice complete`,e3(`lessons`,`Choose lesson`)+e3(`training`,`Free training`)+e3(`home`,`Main menu`));case`lab`:case`settings`:return s3();case`warning`:return t3(`Before you play`,`Photosensitivity`,`<p>${o2(h)} This game contains bright beams, rapid motion and impact effects that may trigger seizures in people with photosensitive epilepsy.</p>
 ${e3(`low`,`Reduced effects`,l2.low?`ON`:`OFF`)}${e3(`launch`,`Start fight`)}`,`warning`);case`fight`:return c3();case`pause`:return t3(h2,`Paused`,e3(`resume`,`Resume`)+e3(`retry`,s4?`Restart lesson`:`Restart match`)+(s4?e3(`lessons`,`Choose lesson`):``)+e3(`controls`,`Controls`)+e3(`settings`,`Settings`)+e3(`home`,`Main menu`));case`result`:{let e=b2[0]>b2[1],t=h2===`story`,n=t&&e&&!T2;return t3(h2+` &nbsp; / &nbsp; `+b2.join(` — `),e?`Victory`:`Defeat`,(n?`<p>`+H[v2][5]+`</p>`+(U[_2]===v2+1?`<small>`+he[_2]+` unlocked</small>`:``):``)+(t&&T2?`<p>Practice run. Turn off combat assists and retry for story progress.</p>`:``)+(n?e3(`next`,v2===xe-1?`Epilogue`:`Next chapter`):e3(`retry`,t?`Retry`:`Rematch`))+(t?``:e3(`change`,`Change fighters`))+e3(`home`,`Main menu`))}}}function u3(){s2.dataset.page=m2,s2.dataset.mode=h2,s2.className=(y2?`arena `:``)+(m2===`home`?`home`:m2===`fight`?`fight`:`overlay`),a2(`#back`).style.transform=``,c2.innerHTML=l3()+(m2===`fight`?``:y4()+`<footer><div id="hints"></div><aside>${f2()?`TEST MODE  //  `+(d2.all?`ALL FIGHTERS`:`ACTIVE`):`V.0.3.0  &nbsp; // &nbsp; PROTOTYPE`}</aside></footer>`+(m2===`home`?``:`<button class="back" data-do="back">${o2(r)} ${[`result`,`ending`,`complete`].includes(m2)?`Menu`:`Back`}</button>`)),E2=Array.from(c2.querySelectorAll(`[data-nav]`)),T4(e4,!0),v4(),u2(),dt(l2,m2===`fight`),m2===`fight`&&(S3(),h3.flush())}function d3(e){h2=e,s4=null,t4=[],y2=null,n4=[`arcade`,`story`,`training`,`tutorial`].indexOf(e),m2=`home`,e4=n4,e===`tutorial`?(g2=0,_2=1,b4(`lessons`,c4)):e===`story`?(v2=l2.route%xe,g2=0,_2=H[v2][3],b4(`story`)):b4(`pilot`,E4(g2)?g2:0)}function f3(){w2=!0,b2=[0,0],T2=!1,p3()}function p3(){try{Cy([g2,_2])}catch(e){console.error(e),_4(`Enable WebGL 2 in your browser to enter the arena.`);return}if(h2===`tutorial`)return s2.dataset.place=`arena`,g3();l4=[d4(),d4()],s2.dataset.place=h2===`story`?H[v2][4]:h2===`tutorial`?`arena`:[`arena`,`subway`,`tower`][_2%3],y2=new me(g2,_2,l2.diff,h2===`story`?v2:void 0),x2=h2===`training`?0:1.65,S2=a4=0,C2=!1,w4()}function m3(e,t=1){if(pt(`select`),e===`lessons`)return d3(`tutorial`);if(e.startsWith(`lesson`))return c4=Number(e.slice(6)),w2?f3():b4(`warning`,1);if(e===`demo`)return g3(!s4.demo);if(e===`reset`)return g3();if(e in o3){let n=e in d2?d2:l2;n[e]=typeof n[e]==`boolean`?!n[e]:(n[e]+t*5+105)%105,u3()}else{if(e.startsWith(`diff`))return l2.diff=Number(e.at(-1)),u2(),w2?f3():b4(`warning`,1);switch(e){case`full`:(document.fullscreenElement?document.exitFullscreen():s2.requestFullscreen?.())?.catch(()=>_4(`Fullscreen unavailable`));break;case`sound`:l2.mute=!l2.mute,dt(l2,m2===`fight`),u2(),a2(`.tools`).outerHTML=y4();break;case`arcade`:case`story`:case`training`:case`tutorial`:d3(e);break;case`pick`:{let e=Number(E2[e4].dataset.id);if(m2===`pilot`){if(!E4(e))return _4(`Unlock `+he[e]+` in Story Mode`);g2=e,b4(`enemy`,e===1?2:1)}else _2=e,h2===`training`?w2?f3():b4(`warning`,1):b4(`difficulty`,l2.diff);break}case`challenge`:return g2=H[v2][2],_2=H[v2][3],w2?f3():b4(`warning`,1);case`next`:y2=null,v2++,t4=[[`home`,1]],b4(v2===xe?`ending`:`story`,0,!1);break;case`restartStory`:v2=0,b4(`story`,0,!1);break;case`back`:S4();break;case`retry`:case`launch`:f3();break;case`pause`:C4();break;case`resume`:w4();break;case`home`:x4();break;case`change`:d3(h2);break;case`settings`:case`controls`:b4(e)}}}var h3=function(e,t,n,r){let i=new Set,a=new Set,o={},s=``,c={},l=`keyboard`,u=-1;function d(e){l!==e&&(l=e,t(e))}function f(t){c[t]=!0,n(),e(t)}function p(){i.clear(),o={},c={},a.clear()}return window.addEventListener(`blur`,()=>{p(),r()}),window.addEventListener(`keydown`,e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;let t=tt[e.code];t&&(e.preventDefault(),e.repeat||(d(`keyboard`),i.add(e.code),f(t)))}),window.addEventListener(`keyup`,e=>i.delete(e.code)),window.addEventListener(`pointerdown`,n),window.addEventListener(`gamepaddisconnected`,e=>{e.gamepad.index===u&&(u=-1,p(),d(`keyboard`),r())}),{poll:()=>{let e=Array.from(navigator.getGamepads?.()||[]).filter(Boolean),t=e.find(e=>e.index===u)||e[0];if(!t){o={};return}u=t.index;let n=nt(t);s!==t.id&&(o={},s=t.id);for(let e in n)n[e]||a.delete(e),n[e]&&!o[e]&&(d(/054c|sony|wireless controller|dualsense|playstation/i.test(t.id)&&!/xbox/i.test(t.id)?`ps`:`xbox`),c[e]=!0,(e===`kick`||e===`block`)&&document.querySelector(`#game`).dataset.page!==`fight`&&a.add(e),f(e===`kick`?`padOk`:e===`block`?`padBack`:e));o=n},clear:p,flush:()=>{c={}},read(){let e={...o,...c};for(let t of a)delete e[t];for(let t of i)e[tt[t]]=!0;return c={},e}}}(function(e){if(e===`lab`){m2===`lab`?S4():(m2===`home`||m2===`pause`)&&b4(`lab`);return}if(m2===`fight`){[`pause`,`back`].includes(e)&&C4(),s4&&(e===`demo`||e===`reset`)?m3(e):h2===`training`&&e===`reset`&&p3();return}if(e===`padBack`||e===`back`||e===`pause`&&m2===`pause`)return S4();if([`ok`,`padOk`,`pause`].includes(e))return m3(E2[e4].dataset.do);let t={left:`L`,right:`R`,up:`U`,down:`D`}[e];if(!t)return;if((m2===`home`||m2===`pause`)&&(r4=(r4+t).slice(-8))===`UUDDLRLR`){r4=``,b4(`lab`);return}let n=e===`up`||e===`left`?-1:1,r=E2[e4].dataset.do;(e===`left`||e===`right`)&&r in o3?m3(r,n):T4(e4+n*((m2===`pilot`||m2===`enemy`)&&(e===`up`||e===`down`)?4:1))},e=>{p2=e,v4()},function(){if(window.AudioContext){if(!G){G=new AudioContext,rt=G.createGain(),at=G.createGain(),rt.connect(G.destination),at.connect(G.destination),it=G.createBuffer(1,G.sampleRate,G.sampleRate);let e=it.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;dt(ct,lt)}G.state===`suspended`&&G.resume().catch(()=>{})}},C4);document.addEventListener(`visibilitychange`,()=>{document.hidden&&C4()}),document.addEventListener(`fullscreenchange`,()=>{a2(`.tools`)&&(a2(`.tools`).outerHTML=y4())}),c2.addEventListener(`pointermove`,e=>{let t=e.target.closest(`[data-nav]`);t&&E2[e4]!==t&&T4(E2.indexOf(t))}),c2.addEventListener(`click`,e=>{let t=e.target.closest(`button`);t&&(t.hasAttribute(`data-nav`)&&T4(E2.indexOf(t),!0),m3(t.dataset.do))});function g3(e=!1){s4=new et(c4,e),l4=[d4(),d4()],y2=s4.duel,x2=S2=a4=0,C2=!1,w4()}var _3=()=>({punch:p4(`J`,`X`,`□`),kick:p4(`K`,`A`,`×`),heavy:p4(`L`,`Y`,`△`),block:p4(`Space`,`B`,`○`),charge:p4(`U`,`LT`,`L2`),super:p4(`I`,`RT`,`R2`)});function v3(){let e=a2(`#coach`),{demo:t,index:n,spec:r,progress:i,hint:a,outcome:o}=s4,s=_3(),c=[p2,n,i,a,t,o].join(`|`);if(e.dataset.state!==c){e.dataset.state=c,e.dataset.status=o;let l=r.route.map((e,t)=>{let n=(e===`uppercut`?`↓ + `:``)+s[Ee(e)];return`<kbd class="${t<i?`done`:t===i?`current`:``}">${n}</kbd>`}).join(`<span>›</span>`);e.innerHTML=`<div class="lessonid"><small>${t?`Demo`:`Lesson`} 0${n+1} / 0${we.length}</small>${r.title}</div>
    <section><div class="steps">${n===0?m4(`→`)+`<span>›</span>`:``}${l}
      ${r.defend?`<div class="timing"><i></i></div>`:``}</div>
      <p>${a}</p></section>
    <div class="coachtools">
      <button data-do="demo">${m4(p4(`T`,`View`,`Create`))}${t?`Try it`:`Demo`}</button>
      <button data-do="reset">${m4(p4(`R`,`LS`,`L3`))}Reset</button>
    </div>`}r.defend&&(e.querySelector(`.timing i`).style.left=Math.min(100,s4.tick/73*100)+`%`)}function y3(e){let t=a2(`#link`);if(!e.juggle&&(e.state!==`airjab`||e.landed)||s4?.outcome){t.firstChild&&t.replaceChildren();return}let n=_3(),r=e.state===`uppercut`?16:12,i=e.jabs<3?m4(n.punch)+` Jab`:m4(n.kick)+` Kick`,a=s4?e.jabs<3?m4(n.punch)+` Jab`:m4(n.heavy)+` Finish`:`${i} <span>or</span> ${m4(n.heavy)} Finish`;t.dataset.text===a&&t.firstChild||(t.dataset.text=a,t.innerHTML=`<div>${a}</div><i></i>`),t.lastElementChild.style.width=100*e.juggle/r+`%`}function b3(e){if(e.type===`block`&&e.perfect&&(l4[1-e.side]={...d4(),time:56,label:`Perfect guard`,perfect:!0}),e.type!==`hit`)return;let t=y2.fighters[e.side].id,n={uppercut:`Launch`,airjab:`Air rush`,airkick:`Air kick`,heavy:V[t],spike:ve[t],sweep:`Sweep`,...Ce},r=l4[e.side];r.damage=e.damage+(e.combo===1?0:r.damage),r.label=n[e.move]||`Combo`,r.count=e.combo,r.time=55,r.perfect=e.perfect}function x3(e,t){let n=l4[t],r=n.time&&(n.count>1||n.label!==`Combo`)?`${n.count>1?`<strong>`+n.count+` <em>Hits</em></strong>`:``}<b>${n.label}</b>${n.count>1?`<small>`+n.damage+` DMG`+(n.perfect?`　✦ Perfect`:``)+`</small>`:``}`:``;e.dataset.value!==r&&(e.dataset.value=r,e.innerHTML=r,e.classList.toggle(`timed`,n.perfect))}function S3(){let[e,t]=y2.fighters;a2(`.clock b`).textContent=u4()||d2.freezeTime?`∞`:Math.ceil(y2.time),s4&&v3(),y3(e),y2.fighters.forEach((e,t)=>{let n=a2(`.side`+t);n.querySelector(`.health i`).style.width=e.hp+`%`,n.querySelector(`.meter i`).style.width=e.meter+`%`,n.querySelector(`.meter`).classList.toggle(`max`,e.meter>=100),n.querySelector(`.meter span`).textContent=e.meter>=100?`SUPER READY`:`ENERGY `+Math.floor(e.meter)+`%`,x3(n.querySelector(`.combo`),t)}),a2(`#announcement`).textContent=x2>0?x2>.6?`Round `+(b2[0]+b2[1]+1):`Fight!`:S2?y2.winner===-1?`Draw`:y2.time===0?`Time up`:`K.O.`:``,!s4&&(d2.stats||h2===`training`)&&(a2(`output`).textContent=`P1  ${e.state}  F${e.frame}  ${e.active?`ACTIVE`:``}   //   GAP ${Math.abs(e.x-t.x).toFixed(2)}   //   CPU  ${t.hp} HP`),a4<=0&&(a2(`#call`).textContent=``)}function C3(){for(let e of l4)e.time>0&&e.time--;if(x2>0){x2>.6&&x2-1/60<=.6&&pt(`fight`),x2-=1/60,h3.flush();return}if(S2){if(y2.step({}),++S2<102)return;if(h2===`training`||(y2.winner!==-1&&b2[y2.winner]++,Math.max(...b2)<o4()))return p3();h2===`story`&&y2.winner===0&&!T2&&(l2.route=Math.max(l2.route,v2+1),u2()),b4(`result`,0,!1);return}let e=h3.read(),[t]=y2.fighters;h2===`story`&&(d2.god||d2.infinite||d2.freezeTime||d2.dummy)&&(T2=!0);let n=s4&&!s4.outcome&&!s4.demo,r=s4?s4.step(e):y2.step(e,h2===`training`?{...d2,freezeTime:!0,dummy:!0}:d2);a4-=1/60;for(let e of r)b3(e),pt(e.type,e.move,e.perfect,e.combo),wy(e,l2.low),e.type===`super`&&(a2(`#call`).textContent=(e.side?`CPU  //  `:``)+Ce[e.move],a4=1);if(!C2&&t.meter>=100&&(pt(`select`),a2(`#call`).textContent=p4(`I`,`RT`,`R2`)+`  //  Super ready`,a4=1),C2=t.meter>=100,s4){if(s4.outcome&&s4.wait===0)return s4.demo||s4.outcome===`retry`?g3():++c4===we.length?(c4=0,y2=s4=null,b4(`complete`,0,!1)):g3();n&&s4.outcome===`pass`&&(l2.mastered|=1<<c4,u2(),pt(`pass`))}else y2.winner!==null&&(S2=1)}var w3=performance.now(),T3=0,E3=[{},{}];function e6(e){let t=Math.min(.1,(e-w3)/1e3);if(w3=e,h3.poll(),ft(),m2===`fight`){for(T3+=t*(s4?.speed??1);T3>=1/60&&m2===`fight`;)T3-=1/60,y2.fighters.forEach((e,t)=>{let n=E3[t];n.fighter=e,n.x=e.x,n.y=e.y,n.progress=e.progress,n.state=e.state}),C3();m2===`fight`&&S3()}(m2===`fight`||m2===`home`)&&i2(y2,t*(s4?.speed??1),l2.low,E3,T3*60),requestAnimationFrame(e6)}u3(),requestAnimationFrame(e6);