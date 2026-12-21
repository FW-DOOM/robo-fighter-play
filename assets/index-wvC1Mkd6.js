(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`},t=([e,n,r])=>{let i=document.createElementNS(`http://www.w3.org/2000/svg`,e);return Object.keys(n).forEach(e=>{i.setAttribute(e,String(n[e]))}),r?.length&&r.forEach(e=>{let n=t(e);i.appendChild(n)}),i},n=(n,r={})=>t([`svg`,{...e,...r},n]),r=[[`path`,{d:`m12 19-7-7 7-7`}],[`path`,{d:`M19 12H5`}]],i=[[`path`,{d:`M12 5v16`}],[`path`,{d:`M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z`}]],a=[[`path`,{d:`m6 17 5-5-5-5`}],[`path`,{d:`m13 17 5-5-5-5`}]],o=[[`path`,{d:`M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z`}],[`path`,{d:`m2.5 21.5 1.4-1.4`}],[`path`,{d:`m20.1 3.9 1.4-1.4`}],[`path`,{d:`M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z`}],[`path`,{d:`m9.6 14.4 4.8-4.8`}]],s=[[`line`,{x1:`6`,x2:`10`,y1:`11`,y2:`11`}],[`line`,{x1:`8`,x2:`8`,y1:`9`,y2:`13`}],[`line`,{x1:`15`,x2:`15.01`,y1:`12`,y2:`12`}],[`line`,{x1:`18`,x2:`18.01`,y1:`10`,y2:`10`}],[`path`,{d:`M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258q-.01-.075-.017-.151A4 4 0 0 0 17.32 5`}]],c=[[`path`,{d:`M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z`}],[`path`,{d:`M22 10v6`}],[`path`,{d:`M6 12.5V16a6 3 0 0 0 12 0v-3.5`}]],l=[[`circle`,{cx:`12`,cy:`16`,r:`1`}],[`rect`,{x:`3`,y:`10`,width:`18`,height:`12`,rx:`2`}],[`path`,{d:`M7 10V7a5 5 0 0 1 10 0v3`}]],u=[[`path`,{d:`M8 3H5a2 2 0 0 0-2 2v3`}],[`path`,{d:`M21 8V5a2 2 0 0 0-2-2h-3`}],[`path`,{d:`M3 16v3a2 2 0 0 0 2 2h3`}],[`path`,{d:`M16 21h3a2 2 0 0 0 2-2v-3`}]],d=[[`path`,{d:`M8 3v3a2 2 0 0 1-2 2H3`}],[`path`,{d:`M21 8h-3a2 2 0 0 1-2-2V3`}],[`path`,{d:`M3 16h3a2 2 0 0 1 2 2v3`}],[`path`,{d:`M16 21v-3a2 2 0 0 1 2-2h3`}]],f=[[`rect`,{x:`14`,y:`3`,width:`5`,height:`18`,rx:`1`}],[`rect`,{x:`5`,y:`3`,width:`5`,height:`18`,rx:`1`}]],p=[[`path`,{d:`M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915`}],[`circle`,{cx:`12`,cy:`12`,r:`3`}]],m=[[`path`,{d:`m13 19 6-6`}],[`path`,{d:`M14.5 17.5 3.586 6.586A2 2 0 0 1 3 5.172V3h2.172a2 2 0 0 1 1.414.586L17.5 14.5`}],[`path`,{d:`m14.828 6.172 2.586-2.586A2 2 0 0 1 18.828 3H21v2.172a2 2 0 0 1-.586 1.414l-2.586 2.586`}],[`path`,{d:`m16 16 4 4`}],[`path`,{d:`m19 21 2-2`}],[`path`,{d:`m5 14 4 4`}],[`path`,{d:`m5 21-2-2`}],[`path`,{d:`M7.5 16.5 4 20`}]],h=[[`path`,{d:`m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3`}],[`path`,{d:`M12 9v4`}],[`path`,{d:`M12 17h.01`}]],g=[[`path`,{d:`M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z`}],[`path`,{d:`M16 9a5 5 0 0 1 0 6`}],[`path`,{d:`M19.364 18.364a9 9 0 0 0 0-12.728`}]],_=[[`path`,{d:`M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z`}],[`path`,{d:`m16.5 14.5 5-5`}],[`path`,{d:`m16.5 9.5 5 5`}]],v=[4.6,5.15,3.6,5.4,4.2,5,4.38,4.75],[y,b,x,S,C,w,T,E]=v.keys(),D=6,O=.4,k=27,A={punch:`airjab`,kick:`airkick`,heavy:`spike`},j=e=>e===`airjab`||e===`airkick`||e===`spike`,M={uppercut:16,airjab:12},N=(e,t,n)=>Math.max(t,Math.min(n,e)),P=e=>Number(!!e.right)-Number(!!e.left);function F(e,t,n,r,i,a,o,s,c,l,u,d=`mid`){return{frames:e,start:t,end:n,damage:r,reach:i,bottom:a,top:o,travel:s,stun:c,push:l,rank:u,guard:d}}var I={punch:F(18,5,8,7,1.2,1.32,1.97,.16,16,.19,1),kick:F(26,8,13,10,1.6,.82,1.78,.28,22,.33,2),uppercut:F(35,11,18,14,1.22,.64,2.65,.68,30,.23,3),airjab:F(18,5,8,6,1.34,1.05,2.18,0,26,.13,3),airkick:F(29,8,13,13,1.63,.65,2.13,0,21,2.35,3),spike:F(34,11,17,17,1.49,.34,2.24,0,26,.56,3),sweep:F(32,10,16,12,1.52,.08,.52,.48,18,.68,2,`low`),laser:F(55,18,36,31,14,2,2.1,0,28,1.85,4),rocket:F(49,18,29,38,1.5,.78,2.18,4.5,30,2.75,4),dropkick:F(53,19,34,34,1.58,.64,1.44,4.85,30,2.15,4,`high`)},ee=[F(35,13,19,17,1.43,1.02,2.04,.85,22,.89,3),F(34,13,18,16,1.55,.83,2.53,.56,21,.82,3,`high`),F(42,16,23,22,1.4,.62,2.45,.5,24,1.28,3,`high`),F(31,12,17,15,1.42,.82,1.95,1.34,21,.75,3),F(37,14,20,18,1.54,1.12,2.04,.68,23,1.65,3),F(33,12,18,17,1.82,1.06,2.34,.58,22,1.16,3,`high`),F(28,10,15,19,1.15,.84,1.53,.59,20,.38,3),F(36,14,20,18,1.52,.93,2.04,.75,24,1.47,3)],te=[{damage:17,vy:-17,push:.42,recovery:34},{damage:16,vy:-8,push:1.68,recovery:28},{damage:21,vy:-19,push:.74,recovery:34,bounce:5.3},{damage:15,vy:-13,push:.92,recovery:23},{damage:18,vy:-5,push:3.25,recovery:34},{damage:17,vy:-10,push:2.02,recovery:26},{damage:20,vy:-16,push:.35,recovery:30},{damage:18,vy:-15,push:1.59,recovery:29}],L={[b]:{airkick:{...I.airkick,damage:18}},[w]:{kick:{...I.kick,damage:13,reach:1.81},sweep:{...I.sweep,damage:14,reach:1.77}},[T]:{punch:{...I.punch,damage:10},airjab:{...I.airjab,damage:7}}},R=(e,t)=>t===`heavy`?ee[e]:L[e]?.[t]??I[t];function z(e,t){return{id:e,face:t,x:-2.3*t,y:0,vx:0,vy:0,push:0,hp:100,meter:20,combo:0,juggle:0,jabs:0,timed:!1,launched:!1,relaunchLock:!1,bounce:0,guardWindow:0,guardCooldown:0,state:`idle`,frame:0,duration:0,progress:0,active:!1,airborne:!1,low:!1,lock:0,connected:!1,landed:!1,previous:{},buffer:null}}function B(e,t,n=0){e.state=t,e.duration=n,e.progress=e.frame=0,e.active=e.low=e.connected=e.landed=!1,e.juggle=0,j(t)||(e.jabs=0),e.timed=e.launched=!1,e.bounce=0}function V(e,t){let n=n=>t[n]&&!e.previous[n],r;if(n(`block`)&&!e.guardCooldown&&(e.guardWindow=e.id===E?8:5,e.guardCooldown=20),n(`super`)?r=t.down?`dropkick`:P(t)===e.face?`rocket`:`laser`:n(`heavy`)?r=`heavy`:n(`kick`)?r=t.down&&!e.airborne&&!e.juggle?`sweep`:`kick`:n(`punch`)?r=t.down&&!e.airborne&&!e.juggle?`uppercut`:`punch`:n(`dash`)?r=`dash`:n(`up`)&&(r=`jump`),r){let n=e.juggle>0&&e.juggle>M[e.state]-6;e.buffer={action:r,dir:P(t),life:11,timed:n}}e.previous={...t}}function ne(e,t,n,r){e.push({type:r,side:n,move:t.state,x:t.x,y:t.y+1.45})}function re(e,t,n){let{timed:r}=e.buffer,i=I[n],a=60/(i.start+1),o=n===`spike`?.32:-.08,s=(t.x-e.x)*e.face;e.vx=e.face*N((s-1.12)*a,0,9),e.vy=N(t.vy+(t.y-e.y+o)*a,-6,13),B(e,n,i.frames),n===`airjab`&&++e.jabs,e.timed=r,e.buffer=null}function ie(e,t,n,r,i){let a=R(e.id,e.state),{action:o,dir:s}=e.buffer??{},c=R(e.id,o);if(!(e.lock>0||e.state===`hit`||e.state===`dash`)){if(e.juggle&&A[o])o===`punch`&&e.jabs>=3?e.buffer=null:re(e,t,A[o]);else if(!j(e.state)&&(!a||e.landed&&c&&c.rank>a.rank)){if(c&&(c.rank!==4||e.meter>=100&&!e.airborne))B(e,o,c.frames),c.rank===4&&(e.meter=0,ne(i,e,n,`super`)),e.buffer=null;else if(!a){if(!e.airborne&&o===`dash`)B(e,`dash`,12),e.dashDir=s||e.face,e.buffer=null,ne(i,e,n,`dash`);else if(!e.airborne&&o===`jump`)B(e,`jump`),e.vy=10.8,e.vx=s*v[e.id],e.buffer=null,ne(i,e,n,`jump`);else{let t=e.airborne?`jump`:r.block?`block`:r.charge&&e.meter<100?`charge`:r.down?`crouch`:P(r)?`walk`:`idle`;t!==e.state&&(B(e,t),t===`charge`&&ne(i,e,n,`charge`)),e.low=t===`crouch`||t===`block`&&!!r.down}}}}}function ae(e,t,n,r,i){++e.frame,!e.airborne&&e.state!==`hit`&&(e.relaunchLock=!1),e.lock&&--e.lock,e.duration&&e.frame>=e.duration&&!e.juggle&&(e.state===`hit`&&(t.combo=0),B(e,`idle`)),!R(e.id,e.state)&&e.state!==`dash`&&e.state!==`hit`&&(e.face=Math.sign(t.x-e.x)||e.face),ie(e,t,n,r,i),e.juggle&&--e.juggle,e.buffer&&--e.buffer.life===0&&(e.buffer=null);let a=R(e.id,e.state);if((!e.airborne&&e.state!==`jump`||a?.rank===4)&&(e.vx=0),a){e.active=e.frame>=a.start&&e.frame<=a.end,e.frame===a.start&&ne(i,e,n,`swing`);let t=Math.floor(a.start*.6);e.frame>=t&&e.frame<=a.end&&(!e.airborne||a.rank===4)&&(e.vx=60*e.face*a.travel/(a.end-t+1)),e.state===`uppercut`&&e.frame===a.start-2&&(e.vy=5.1),e.state===`dropkick`&&e.frame===10&&(e.vy=6.4),e.low=e.state===`sweep`&&e.frame<=a.end}else e.state===`dash`?e.vx=e.dashDir*(11-e.frame*.58)*(e.id===S?1.35:1):e.state===`walk`?e.vx=P(r)*v[e.id]:e.state===`charge`?e.meter=Math.min(100,e.meter+(e.id===y?1:.75)):e.state===`jump`&&(e.vx+=(P(r)*v[e.id]-e.vx)*.1);if(e.x=N(e.x+(e.vx+e.push)/60,-6,D),e.push*=.84,e.y=Math.max(0,e.y+e.vy/60),!e.y&&e.bounce&&(e.vy=e.bounce,e.bounce=0),e.airborne=e.y>0||e.vy>0,e.vy=e.airborne?e.vy-k/60:0,e.progress=e.duration?Math.min(1,e.frame/(e.duration-1)):e.state===`jump`?N((10.8-e.vy)/21.6,0,1):e.state===`charge`?e.meter/100:0,e.state===`spike`&&e.duration<a.frames){let t=Math.max(0,e.frame-a.end)/(e.duration-1-a.end);e.progress=(Math.min(e.frame,a.end)+t*(a.frames-1-a.end))/(a.frames-1)}}function oe(e,t){if(Math.abs(e.y-t.y)>1.45)return;let[n,r]=e.x<=t.x?[e,t]:[t,e],i=1.02;r.x-n.x>=i||(n.x=N((n.x+r.x-i)/2,-6,4.98),r.x=n.x+i)}function se(e,t,n){if(!e.active||e.connected||t.launched&&!j(e.state)||e.state===`uppercut`&&t.relaunchLock)return null;let r=R(e.id,e.state),i=(t.x-e.x)*e.face,a=t.y+(t.low?1.52:2.4);if(i<0||i>r.reach+O||e.y+r.top<t.y||e.y+r.bottom>a)return null;let o=e.airborne&&r.rank<4&&e.state!==`uppercut`?`high`:r.guard,s=t.state===`block`&&(o===`mid`||o===`low`===t.low),c=s?t.guardWindow>0:e.timed,l=e.id===b&&e.airborne&&[`punch`,`kick`,`heavy`].includes(e.state),u=e.state===`spike`?te[e.id].damage:r.damage+(l?4:0),d=s?c?0:Math.floor(u*(t.id===x?.06:.12)):Math.round(u*Math.max(.65,1-e.combo*.1))+Number(c);return{type:s?`block`:`hit`,side:n,move:e.state,damage:d,perfect:c,combo:s?0:e.combo+1,x:t.x-e.face*.32,y:N(e.y+(r.bottom+r.top)/2,t.y,a)}}function ce(e,t,n){if(t.launched=!0,t.relaunchLock=!0,e.vx=0,e.juggle=M[n]||0,n===`uppercut`||n===`airjab`){let r=Math.sqrt(54*Math.max(0,2.34-t.y));t.vy=n===`uppercut`?r:r*.84,e.vy=n===`uppercut`?6.8:Math.min(t.vy,7.3)}else if(n===`airkick`)e.vy=2,t.vy=-4;else{let n=te[e.id];e.duration=n.recovery,e.vy=e.id===S?-11:e.id===E?-9:-2,t.vy=n.vy,t.push=e.face*n.push*9.6,t.bounce=n.bounce||0}}function le(e,t,n,r,i){let a=R(e.id,n.move),o=n.type===`block`;r&&(n.damage=0),i||(e.connected=!0,e.landed=!o,e.combo=n.combo),t.combo=0,t.hp=Math.max(0,t.hp-n.damage);let s=j(n.move)?4+(n.perfect?3:0):8+4*a.rank;a.rank<4&&(e.meter=Math.min(100,e.meter+(o?4:s)));let c=n.perfect?t.id===E?20:12:3;return t.meter=Math.min(100,t.meter+(o?c:n.damage)),t.push=e.face*a.push*(o?e.id===C?13:6:9.6),t.id===x&&(t.push*=.66),o?t.lock=n.perfect?t.push=t.guardWindow=0:Math.floor(a.stun*.6):(B(t,`hit`,a.stun),t.lock=t.vx=0,!i&&(n.move===`uppercut`||j(n.move))?ce(e,t,n.move):a.rank===4&&(t.vy=5)),n.move===`airjab`?4:o?3:[0,4,5,7,10][a.rank]}function ue(e,t,n,r,i){return e<1?t+(n-t)*e:e<2?n+(r-n)*(e-1):r+(i-r)*(e-2)}function de(e,t,n,r){if(n.juggle&&t>=2)return n.juggle>e.followAt?{}:n.jabs<e.followCount?{punch:!0}:Math.random()<.5?{kick:!0}:{heavy:!0};if(e.counter&&n.lock<=1){e.counter=!1,e.hold={},e.wait=12;let t=Math.abs(n.x-r.x);return t<1.72?{punch:!0}:t<2.2?{kick:!0}:{heavy:!0}}if(--e.wait>0)return e.hold;let i=Math.abs(r.x-n.x),a=r.x>n.x?{right:!0}:{left:!0},o=r.x>n.x?{left:!0}:{right:!0},s=ue(t,34,19,12,8);e.wait=Math.round(s*(1+Math.random()*.5)),e.hold={};let c=t=>e.hold=t,l=R(r.id,r.state);if(l&&!r.connected&&i<l.reach+l.travel+.6&&Math.random()<ue(t,.12,.34,.56,.79))return r.state===`laser`&&t>=2?c({down:!0}):c({block:!0,down:l.guard===`low`&&t>0});if(n.state===`hit`||n.lock)return{};if(n.landed&&t>=1&&Math.random()<t*.34){if(n.state===`punch`)return{kick:!0};if(n.state===`kick`)return t>=2&&Math.random()<.4?{down:!0,punch:!0}:{heavy:!0}}if(R(n.id,n.state)&&!n.landed||Math.random()<ue(t,.32,.17,.09,.04))return{};if(n.meter>=100&&!n.airborne&&Math.random()<.7)return i>5||Math.random()<.32?{super:!0}:Math.random()<.5?{super:!0,down:!0}:{super:!0,...a};if(i>2.2)return i>4&&n.meter<100&&Math.random()<(n.id===y?.33:.14)?c({charge:!0}):i>3&&Math.random()<(n.id===b?.27:.09)?c({up:!0,...a}):t>0&&i>3.4&&Math.random()<(n.id===S?.48:.18)?{dash:!0,...a}:c(a);if(r.airborne&&t>=1)return{punch:!0,down:!0};if(r.state===`block`&&!r.low&&t>0)return{kick:!0,down:!0};if(t>=2&&i<1.72&&Math.random()<.16)return{punch:!0,down:!0};if(Math.random()<.36){if(n.id===T)return i>1.7?c(a):{punch:!0};if(n.id===w)return Math.random()<.6?{kick:!0}:{heavy:!0};if(n.id===E&&l)return c({block:!0,down:l.guard===`low`});if(n.id===b&&n.airborne)return{kick:!0};if([x,C,S].includes(n.id))return{heavy:!0}}return t>0&&Math.random()<.09?c(o):i<1.72&&Math.random()<.48?{punch:!0}:Math.random()<.49?{kick:!0,down:Math.random()<.23}:{heavy:!0}}function fe(e,t,n,r){if(n.side===1){if(r.juggle&&t>=2){n.move===`uppercut`&&(e.followCount=Math.floor(t-1+Math.random()*2)),e.followAt=r.juggle-Math.round(7-4*(t-2)),e.wait=0,e.hold={};return}Math.random()<ue(t,.95,.58,.23,0)&&(e.wait=Math.round(ue(t,76,52,35,0)),e.hold=r.face>0?{left:!0}:{right:!0})}else if(e.repeats=n.move===e.last?Math.min(3,e.repeats+1):0,e.last=n.move,n.type===`block`)e.counter=Math.random()<ue(t,.1,.64,.85,1);else{e.counter=!1;let r=ue(t,.06,.23,.45,.68)+e.repeats*ue(t,.02,.22,.27,.32);Math.random()<r&&(e.hold={block:!0,down:n.move===`sweep`},e.wait=42)}}var pe=class{constructor(e,t,n=1,r=void 0){this.fighters=[z(e,1),z(t,-1)],this.difficulty=N(r===void 0?n:r*3/11,0,3),this.brain={wait:0,hold:{}},this.winner=null,this.time=75,this.ticks=this.hitstop=0}step(e={},t={}){let[n,r]=this.fighters,i=[];if(this.winner!==null){for(let e of this.fighters)e.progress=Math.min(1,++e.frame/45),e.y=Math.max(0,e.y-.12),e.airborne=e.y>0;return i}if(V(n,e),t.cpuInput&&V(r,t.cpuInput),t.infinite&&(n.meter=100),t.dummy&&!t.cpuInput&&(r.buffer=null,this.brain.wait=0,this.brain.counter=!1),this.hitstop>0)return--this.hitstop,i;let a=t.cpuInput??(t.dummy?{}:de(this.brain,this.difficulty,r,n));t.cpuInput||V(r,a),ae(n,r,0,e,i),ae(r,n,1,a,i),oe(n,r);let o=[se(n,r,0),se(r,n,1)];for(let e of o){if(!e)continue;let n=e.side,r=this.fighters[n],a=le(r,this.fighters[1-n],e,n===1&&t.god,o[1-n]);!t.dummy&&!t.cpuInput&&fe(this.brain,this.difficulty,e,r),this.hitstop=Math.max(this.hitstop,a),i.push(e)}for(let e of this.fighters)e.guardWindow&&--e.guardWindow,e.guardCooldown&&--e.guardCooldown;return t.infinite&&(n.meter=100),t.freezeTime||(this.time=Math.max(0,75-++this.ticks/60)),n.hp&&r.hp&&this.time||(this.winner=n.hp===r.hp?-1:n.hp>r.hp?0:1,this.hitstop=0,this.fighters.forEach((e,t)=>B(e,this.winner===t?`win`:`ko`)),i.push({type:!n.hp||!r.hp?`ko`:`time`,side:this.winner,move:``,x:0,y:0})),i}},me=[`Jax`,`Rift`,`Bastion`,`Viper`,`Crown`,`Mira`,`Knox`,`Sora`],he=[`#45edff`,`#ff438b`,`#ff9529`,`#b3ff35`,`#d292ff`,`#ff394f`,`#4b92ff`,`#00ffce`],ge=[`Cyborg brawler`,`Arc kickboxer`,`Heavy boxer`,`Blade runner`,`Royal sentinel`,`Taekwondo`,`Pressure boxer`,`Counter kung fu`],H=[`Piston cross`,`Axe kick`,`Hammer fist`,`Blade slash`,`Repulsor palm`,`Wheel kick`,`Body hook`,`Twin palms`],_e=[`Thunder drive`,`Comet heel`,`Pile driver`,`Falling fang`,`Royal decree`,`Scissor drop`,`Haymaker`,`Diving palm`],ve=[`Charge faster. Close the gap with a piston cross and drive your rival straight down.`,`Jumping strikes hit harder. Cut through a low guard with an overhead axe kick.`,`Resist knockback and chip damage. Your hammer blow bounces rivals off the ground.`,`Dash farther. Chase a blade slash with a quick diving strike.`,`Push through a guard and send your opponent flying with a repulsor palm.`,`Keep rivals at the tip of your longer kicks. Sweep low or spin into an overhead heel.`,`Get close for heavy punches. Your air jabs also deal extra damage.`,`Time a perfect guard for extra energy. Counter with a double palm strike.`],ye=[`Easy`,`Normal`,`Hard`,`Extreme`],U=[[`Last train`,`At midnight the lights go out. A train hangs over the river with forty passengers aboard. Jax has a battery in his courier bag and a delivery address on the other side. Mira plants a heel against the door. “That battery belongs to the train.”`,0,5,`subway`,`The train starts moving before Jax even opens the bag. Something inside it is drawing power from his eye.`],[`Stolen face`,`The station cameras show Jax stealing the battery six hours ago. He was asleep then. Rift, the city’s patrol android, follows the same footage to the roof. “Put your hands where I can see them.”`,0,1,`arena`,`Rift plays the recording backward. The thief casts no shadow. Someone is feeding the patrol a forgery.`],[`The bell`,`Mira takes the bag to her old boxing gym under the tracks. Knox has barricaded the platform. A voice on his radio has been promising to turn the lights back on if he brings in the courier.`,5,6,`subway`,`Knox hands over the radio. The voice is his own, down to the whistle through his chipped tooth.`],[`Gate nine`,`Rift traces the broadcast to a maintenance line below Gate Nine. Bastion has welded the gate shut. Jax can hear a familiar tapping on the far side. Three short knocks. His sister’s signal.`,0,2,`subway`,`Behind the gate sits an empty chair. A recorder plays those three knocks over and over.`],[`A borrowed voice`,`Knox tracks the recorder to Sora, the engineer who taught the city to speak. Sora backs toward the transmitter. “If you break this, the people trapped in the network go with it.” Knox raises his gloves.`,6,7,`arena`,`Sora drops the transmitter. Hundreds of voices spill out, each asking someone different for help.`],[`Cut the wire`,`A blade severs the transmitter cable. Viper catches the loose end and starts erasing names. Mira sees her brother’s name next in line. She has to force the blade away from the socket.`,5,3,`arena`,`The list survives. Jax’s sister Iona is awake inside the tower. She left a route to the top in the train schedule.`],[`No witnesses`,`Rift opens the sealed train for the team. Her patrol orders change mid-sentence. “No witnesses.” Her hands rise against her will. Sora steps between her and the passengers.`,7,1,`subway`,`Sora frees Rift by cutting her radio. Her first independent decision is to steal the train.`],[`The decoy`,`Crown’s crest lights up on the roof of the moving train. A white machine demands the bag. Jax recognizes the three knocks coming from its chest. He aims for the gold hinges.`,0,4,`arena`,`The shell splits open. Inside is a tiny speaker and a map of every apartment still connected to Crown.`],[`Holding the line`,`The train reaches the tower. A second gate unit drops onto the platform behind it. Knox stays with the passengers. “I can give you two rounds. Make them count.”`,6,2,`subway`,`The gates lock behind Knox. The tower starts counting down to a citywide memory wipe.`],[`The architect`,`At the reactor Sora reaches for the battery. He built Crown to preserve the voices of people the city lost. He will defend that archive even if it costs everyone outside their memories.`,0,7,`tower`,`Sora lets go. Iona speaks through the battery. “I was never trapped. I’ve been keeping the door open.”`],[`A clean cut`,`Viper unfolds from the reactor housing. One blade points at Iona’s cable, the other at the emergency switch. Rift knows the patrol’s orders by heart. This time she chooses her own target.`,1,3,`tower`,`Rift pins both blades. Iona opens a return channel through Jax’s eye. One last machine stands between the voices and home.`],[`Return address`,`Crown offers Jax a perfect copy of his sister if he leaves the battery in the throne. A voice in his ear laughs. “Ask him what I used to call you.” Crown answers with silence.`,0,4,`tower`,`Jax drives the battery into the return socket. Every speaker in the city draws a breath.`],[`Morning service`,`“Late again, little spark.” Iona steps off the first train at dawn, blinking in the daylight. Knox rings the station bell. Mira hands Jax a fresh delivery slip. This time the address is their apartment.`,0,0,`subway`,``]],be=U.length-1,W=[0,0,4,6,12,0,3,5],xe={left:[`KeyA`,`ArrowLeft`],right:[`KeyD`,`ArrowRight`],up:[`KeyW`,`ArrowUp`],down:[`KeyS`,`ArrowDown`],punch:[`KeyJ`],kick:[`KeyK`],heavy:[`KeyL`],block:[`Space`],charge:[`KeyU`],super:[`KeyI`],dash:[`ShiftLeft`,`ShiftRight`],ok:[`Enter`,`NumpadEnter`],back:[`Escape`,`Backspace`],pause:[`KeyP`],lab:[`Backquote`],demo:[`KeyT`],reset:[`KeyR`]},Se=[[`Move / jump / crouch`,`W A S D  /  Arrows`,`D-pad / Stick`,`D-pad / Stick`],[`Punch`,`J`,`X`,`□`],[`Kick`,`K`,`A`,`×`],[`Signature`,`L`,`Y`,`△`],[`Guard · hold`,`Space`,`B`,`○`],[`Dash`,`Shift`,`LB`,`L1`],[`Charge · hold`,`U`,`LT`,`L2`],[`Super`,`I`,`RT`,`R2`],[`Pause`,`Esc`,`Menu`,`Options`]],Ce={laser:`Optic laser`,rocket:`Rocket punch`,dropkick:`Meteor dropkick`},we=[{title:`Close the gap`,route:[`punch`],hint:`Walk right until you are close, then land a punch.`,distance:4.6},{title:`Guard`,route:[`block`],hint:`Hold guard to stop Rift’s kick. Guard low against sweeps.`,defend:!0},{title:`Ground chain`,route:[`punch`,`kick`,`heavy`],hint:`Press the next button as each strike lands. A missed hit breaks the chain.`,speed:.8},{title:`Launch & chase`,route:[`uppercut`,`airjab`],hint:`Hold down and punch. Release both, then tap punch again on impact to follow Rift up.`,speed:.65},{title:`Air rush`,route:[`uppercut`,`airjab`,`airjab`,`airjab`,`spike`],hint:`Launch, tap three separate punches, then use your signature to slam Rift down.`,speed:.8},{title:`Optic laser`,route:[`charge`,`laser`],hint:`Hold charge to 100%, release, then press Super without a direction.`,distance:4.6},{title:`Perfect guard`,route:[`perfect`],hint:`Wait for the kick. Start guarding just before it lands to take zero damage.`,defend:!0,speed:.6},{title:`Seven-hit trial`,route:[`punch`,`kick`,`uppercut`,`airjab`,`airjab`,`airjab`,`spike`],hint:`Full speed. Link punch and kick into the uppercut, then finish the air rush.`}],Te={uppercut:`punch`,airjab:`punch`,spike:`heavy`,laser:`super`,perfect:`block`},Ee=e=>Te[e]||e,et=class{constructor(e,t=!1){this.index=e,this.spec=we[e],this.demo=t,this.duel=new pe(0,1,0),this.tick=0,this.progress=0,this.cue=``,this.outcome=``,this.wait=0,this.nextInput=t?26:0;let n=this.spec.distance||1.48;this.duel.fighters[0].x=-n/2,this.duel.fighters[1].x=n/2}get speed(){return this.outcome?1:this.index===6&&this.tick>=62&&this.tick<74?.23:this.demo?.56:this.spec.speed||1}get expected(){return this.spec.route[this.progress]}get hint(){return this.cue?this.cue:this.demo?`Watch the highlighted inputs. You will get the same setup next.`:this.spec.defend&&this.tick>=52&&this.tick<=68?this.expected===`perfect`?`Wait for the marker to reach gold…`:`Hold guard now.`:this.expected===`perfect`&&this.tick>=69?`Guard now!`:this.expected===`spike`?`Signature now! A kick also ends an air combo in a match.`:this.expected===`airjab`?`Tap punch again. Early taps after contact deal extra damage.`:this.expected===`uppercut`&&this.progress?`Press down and punch together to launch.`:this.expected===`laser`?`Meter full. Release charge and fire your super.`:this.spec.hint}demoInput(){return this.tick<this.nextInput?{}:this.index===0&&this.tick<68?{right:!0}:this.spec.defend?{block:this.tick>=(this.index===6?70:54)}:(this.nextInput=this.tick+50,this.expected===`charge`&&(this.nextInput=this.tick),{[Ee(this.expected)]:!0,down:this.expected===`uppercut`})}finish(e,t){this.outcome=e?`pass`:`retry`,this.cue=t,this.wait=e?62:69}step(e){if(this.outcome)return this.wait--,this.duel.step({},{cpuInput:{},freezeTime:!0}),[];this.tick++;let[t,n]=this.duel.fighters,r=this.spec.defend&&this.tick===65?{kick:!0}:{},i=this.duel.step(this.demo?this.demoInput():e,{cpuInput:r,freezeTime:!0});this.expected===`charge`&&t.meter===100&&(this.progress++,this.nextInput=this.tick+15);for(let e of i)[`hit`,`block`].includes(e.type)&&(this.spec.defend?e.side===1&&e.type===`block`?this.expected===`perfect`&&!e.perfect?this.finish(!1,`A little early. Release guard and wait for the kick.`):this.progress++:this.finish(!1,`Stay in place and guard just before the kick lands.`):e.side===0&&e.move===this.expected&&(this.index===5||e.combo===this.progress+1)?(this.progress++,this.nextInput=this.tick+5):this.finish(!1,`Follow the highlighted sequence. Try again.`));return this.expected||this.finish(!0,this.demo?`Your turn. Repeat the sequence.`:this.index===we.length-1?`Seven hits! Trial cleared.`:`Lesson complete.`),this.outcome||(this.spec.defend&&this.tick>94?this.finish(!1,`Stand your ground. Wait for the kick and guard.`):this.progress&&this.index!==5&&(!t.combo||[`airjab`,`spike`].includes(this.expected)&&!t.juggle&&t.landed)?this.finish(!1,`The link expired. Tap the next input as the hit connects.`):this.index!==0&&this.index!==5&&Math.abs(n.x-t.x)>2.5&&!t.combo?this.finish(!1,`Stay close for this exercise.`):this.index===0?this.cue=Math.abs(n.x-t.x)<1.6?`In range. Tap punch now.`:t.state===`punch`?`Move closer before you punch.`:``:this.index===5&&this.progress&&t.meter<100&&t.state!==`laser`?this.finish(!1,`Release all directions before pressing Super.`):this.duel.winner!==null&&this.finish(!1,`Resetting the drill.`)),i}},tt=Object.fromEntries(Object.entries(xe).flatMap(([e,t])=>t.map(t=>[t,e]))),nt=e=>{let t=t=>!!e.buttons[t]?.pressed||e.buttons[t]?.value>.5,[n,r]=e.axes;return{left:t(14)||n<-.45,right:t(15)||n>.45,up:t(12)||r<-.5,down:t(13)||r>.55,punch:t(2),kick:t(0),heavy:t(3),block:t(1),dash:t(4),charge:t(6),super:t(7)||t(5),pause:t(9),demo:t(8),reset:t(10)}},G,rt,it,at,ot=0,st=0,ct,lt=!1;function ut(e,t,n,r,i=`sine`,a=rt,o=G.currentTime){let s=i===`noise`?G.createBufferSource():G.createOscillator();i===`noise`?s.buffer=it:(s.type=i,s.frequency.setValueAtTime(e,o),s.frequency.exponentialRampToValueAtTime(t,o+n));let c=G.createGain();c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(r,o+.007),c.gain.exponentialRampToValueAtTime(1e-4,o+n),s.connect(c).connect(a),s.start(o),s.stop(o+n+.01)}function dt(e,t){ct=e,lt=t,G&&(rt.gain.setTargetAtTime(e.mute?0:e.fx/100,G.currentTime,.02),at.gain.setTargetAtTime(e.mute?0:e.music/100,G.currentTime,.025))}function ft(){if(!G||ct.mute||!ct.music||document.hidden)return;let e=G.currentTime;for(ot<e&&(ot=e);ot<e+.09;){let e=st++%64,t=[55,43.65,65.41,49][e>>4],n=e%16;e%4==0&&ut(130,35,.28,.28,`sine`,at,ot),e%8==4&&ut(0,0,.16,.085,`noise`,at,ot),e%4==2&&ut(0,0,.065,.04,`noise`,at,ot),[0,3,6,8,11,14].includes(n)&&(ut(t,t,.32,.22,`triangle`,at,ot),ut(t*2,t*2,.17,.037,`sawtooth`,at,ot));let r=t*[4,6,8,12,6,9,8,6][(e>>1)%8];e%(lt?2:4)==0&&ut(r,r,.35,.063,`triangle`,at,ot),ot+=lt?.12:.15625}}function pt(e,t,n=!1,r=1){if(G&&!ct.mute&&ct.fx)switch(n&&ut(820,1560,.24,.105,`triangle`),e){case`pass`:for(let[e,t]of[440,660,880].entries())ut(t,t,.38,.16,`triangle`,rt,G.currentTime+e*.08);break;case`select`:ut(530,1060,.13,.15,`triangle`);break;case`tick`:ut(640,450,.06,.085);break;case`charge`:ut(78,600,1.7,.09,`sawtooth`);break;case`super`:ut(120,1230,.32,.23,`triangle`);break;case`swing`:t===`laser`?ut(1400,60,.52,.16,`sawtooth`):ut(0,0,.11,.074,`noise`);break;case`hit`:if(t===`airjab`){ut(240+r*42,63,.12,.4),ut(0,0,.073,.22,`noise`),ut(390+r*100,200,.105,.12,`triangle`);break}t===`uppercut`&&ut(170,956,.26,.18,`triangle`),t===`spike`&&(ut(170,25,.55,.58),ut(0,0,.29,.16,`noise`)),ut(195,29,.31,.55),ut(0,0,.17,.26,`noise`),ut(760,82,.18,.12,`square`);break;case`block`:ut(560,280,.25,.21,`triangle`),ut(0,0,.08,.13,`noise`);break;case`jump`:case`dash`:ut(100,290,.17,.08,`triangle`);break;case`ko`:case`time`:ut(280,30,1.1,.32,`sawtooth`);break;case`fight`:ut(440,880,.4,.17,`square`)}}var mt=1e3,ht=1001,gt=1002,_t=1003,vt=1004,yt=1005,bt=1006,xt=1007,St=1008,Ct=1009,wt=1010,Tt=1011,Et=1012,en=1013,tn=1014,nn=1015,rn=1016,an=1017,on=1018,sn=1020,cn=35902,ln=35899,un=1021,dn=1022,fn=1023,pn=1026,mn=1027,hn=1028,gn=1029,_n=1030,vn=1031,yn=1033,bn=33776,xn=33777,Sn=33778,Cn=33779,wn=35840,Tn=35841,En=35842,er=35843,tr=36196,nr=37492,rr=37496,ir=37488,ar=37489,or=37490,sr=37491,cr=37808,lr=37809,ur=37810,dr=37811,fr=37812,pr=37813,mr=37814,hr=37815,gr=37816,_r=37817,vr=37818,yr=37819,br=37820,xr=37821,Sr=36492,Cr=36494,wr=36495,Tr=36283,Er=36284,ei=36285,ti=36286,ni=2300,ri=2301,ii=2302,ai=2303,oi=2400,si=2401,ci=2402,li=3200,ui=`srgb`,di=`srgb-linear`,fi=`linear`,pi=`srgb`,mi=7680,hi=35044,gi=2e3;function _i(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function vi(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function yi(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function bi(){let e=yi(`canvas`);return e.style.display=`block`,e}var xi={};function Si(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ci(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function K(...e){e=Ci(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function q(...e){e=Ci(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function wi(...e){let t=e.join(` `);t in xi||(xi[t]=!0,K(...e))}function Ti(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Ei={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ea=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ta=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),na=1234567,ra=Math.PI/180,ia=180/Math.PI;function aa(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ta[e&255]+ta[e>>8&255]+ta[e>>16&255]+ta[e>>24&255]+`-`+ta[t&255]+ta[t>>8&255]+`-`+ta[t>>16&15|64]+ta[t>>24&255]+`-`+ta[n&63|128]+ta[n>>8&255]+`-`+ta[n>>16&255]+ta[n>>24&255]+ta[r&255]+ta[r>>8&255]+ta[r>>16&255]+ta[r>>24&255]).toLowerCase()}function oa(e,t,n){return Math.max(t,Math.min(n,e))}function sa(e,t){return(e%t+t)%t}function ca(e,t,n){return(1-n)*e+n*t}function la(e){return 2**Math.floor(Math.log2(e))}function ua(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function da(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ua(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function fa(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ua(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var pa={DEG2RAD:ra,RAD2DEG:ia,generateUUID:aa,clamp:oa,euclideanModulo:sa,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:ca,damp:function(e,t,n,r){return ca(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(sa(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(na=e);let t=na+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*ra},radToDeg:function(e){return e*ia},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:la,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:K(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:fa,denormalize:da},ma=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=oa(this.x,e.x,t.x),this.y=oa(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=oa(this.x,e,t),this.y=oa(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oa(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(oa(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ha=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:K(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(oa(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_a.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_a.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=oa(this.x,e.x,t.x),this.y=oa(this.y,e.y,t.y),this.z=oa(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=oa(this.x,e,t),this.y=oa(this.y,e,t),this.z=oa(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oa(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ga.copy(this).projectOnVector(e),this.sub(ga)}reflect(e){return this.sub(ga.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(oa(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ga=new J,_a=new ha,Y=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return wi(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(va.makeScale(e,t)),this}rotate(e){return wi(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(va.makeRotation(-e)),this}translate(e,t){return wi(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(va.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},va=new Y,ya=new Y().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ba=new Y().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),xa=function(){let e={enabled:!0,workingColorSpace:di,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Sa(e.r),e.g=Sa(e.g),e.b=Sa(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Ca(e.r),e.g=Ca(e.g),e.b=Ca(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?fi:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[di]:{primaries:t,whitePoint:r,transfer:fi,toXYZ:ya,fromXYZ:ba,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ui},outputColorSpaceConfig:{drawingBufferColorSpace:ui}},[ui]:{primaries:t,whitePoint:r,transfer:pi,toXYZ:ya,fromXYZ:ba,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ui}}}),e}();function Sa(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Ca(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var wa,Ta=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{wa===void 0&&(wa=yi(`canvas`)),wa.width=e.width,wa.height=e.height;let t=wa.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=wa}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=yi(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Sa(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Sa(t[e]/255)*255):t[e]=Sa(t[e]);return{data:t,width:e.width,height:e.height}}return K(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Ea=0,eo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ea++}),this.uuid=aa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(to(r[t].image)):e.push(to(r[t]))}else e=to(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function to(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Ta.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(K(`Texture: Unable to serialize Texture.`),{})}var no=0,ro=new J,io=class e extends ea{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ht,i=ht,a=bt,o=St,s=fn,c=Ct,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:no++}),this.uuid=aa(),this.name=``,this.source=new eo(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new ma(0,0),this.repeat=new ma(1,1),this.center=new ma(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Y,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ro).x}get height(){return this.source.getSize(ro).y}get depth(){return this.source.getSize(ro).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){K(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?K(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mt:e.x-=Math.floor(e.x);break;case ht:e.x=e.x<0?0:1;break;case gt:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case mt:e.y-=Math.floor(e.y);break;case ht:e.y=e.y<0?0:1;break;case gt:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};io.DEFAULT_IMAGE=null,io.DEFAULT_MAPPING=300,io.DEFAULT_ANISOTROPY=1;var ao=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=oa(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=oa(this.x,e.x,t.x),this.y=oa(this.y,e.y,t.y),this.z=oa(this.z,e.z,t.z),this.w=oa(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=oa(this.x,e,t),this.y=oa(this.y,e,t),this.z=oa(this.z,e,t),this.w=oa(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(oa(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oo=class extends ea{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ao(0,0,e,t),this.scissorTest=!1,this.viewport=new ao(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new io({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new eo(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},so=class extends oo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},co=class extends io{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=_t,this.minFilter=_t,this.wrapR=ht,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},lo=class extends io{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=_t,this.minFilter=_t,this.wrapR=ht,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},uo=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/fo.setFromMatrixColumn(e,0).length(),i=1/fo.setFromMatrixColumn(e,1).length(),a=1/fo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mo,e,ho)}lookAt(e,t,n){let r=this.elements;return vo.subVectors(e,t),vo.lengthSq()===0&&(vo.z=1),vo.normalize(),go.crossVectors(n,vo),go.lengthSq()===0&&(Math.abs(n.z)===1?vo.x+=1e-4:vo.z+=1e-4,vo.normalize(),go.crossVectors(n,vo)),go.normalize(),_o.crossVectors(vo,go),r[0]=go.x,r[4]=_o.x,r[8]=vo.x,r[1]=go.y,r[5]=_o.y,r[9]=vo.y,r[2]=go.z,r[6]=_o.z,r[10]=vo.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=fo.set(r[0],r[1],r[2]).length(),o=fo.set(r[4],r[5],r[6]).length(),s=fo.set(r[8],r[9],r[10]).length();i<0&&(a=-a),po.copy(this);let c=1/a,l=1/o,u=1/s;return po.elements[0]*=c,po.elements[1]*=c,po.elements[2]*=c,po.elements[4]*=l,po.elements[5]*=l,po.elements[6]*=l,po.elements[8]*=u,po.elements[9]*=u,po.elements[10]*=u,t.setFromRotationMatrix(po),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=gi,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=gi,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},fo=new J,po=new uo,mo=new J(0,0,0),ho=new J(1,1,1),go=new J,_o=new J,vo=new J,yo=new uo,bo=new ha,xo=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(oa(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-oa(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(oa(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-oa(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(oa(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-oa(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:K(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yo,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bo.setFromEuler(this),this.setFromQuaternion(bo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xo.DEFAULT_ORDER=`XYZ`;var So=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Co=0,wo=new J,To=new ha,Eo=new uo,es=new J,ts=new J,ns=new J,rs=new ha,is=new J(1,0,0),as=new J(0,1,0),os=new J(0,0,1),ss={type:`added`},cs={type:`removed`},ls={type:`childadded`,child:null},us={type:`childremoved`,child:null},ds=!0,fs=!0,ps=class e extends ea{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Co++}),this.uuid=aa(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new J,n=new xo,r=new ha,i=new J(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new uo},normalMatrix:{value:new Y}}),this.matrix=new uo,this.matrixWorld=new uo,this.matrixAutoUpdate=ds,this.matrixWorldAutoUpdate=fs,this.matrixWorldNeedsUpdate=!1,this.layers=new So,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return To.setFromAxisAngle(e,t),this.quaternion.multiply(To),this}rotateOnWorldAxis(e,t){return To.setFromAxisAngle(e,t),this.quaternion.premultiply(To),this}rotateX(e){return this.rotateOnAxis(is,e)}rotateY(e){return this.rotateOnAxis(as,e)}rotateZ(e){return this.rotateOnAxis(os,e)}translateOnAxis(e,t){return wo.copy(e).applyQuaternion(this.quaternion),this.position.add(wo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(is,e)}translateY(e){return this.translateOnAxis(as,e)}translateZ(e){return this.translateOnAxis(os,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Eo.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?es.copy(e):es.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Eo.lookAt(ts,es,this.up):Eo.lookAt(es,ts,this.up),this.quaternion.setFromRotationMatrix(Eo),r&&(Eo.extractRotation(r.matrixWorld),To.setFromRotationMatrix(Eo),this.quaternion.premultiply(To.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(q(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ss),ls.child=e,this.dispatchEvent(ls),ls.child=null):q(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cs),us.child=e,this.dispatchEvent(us),us.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Eo.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Eo.multiply(e.parent.matrixWorld)),e.applyMatrix4(Eo),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ss),ls.child=e,this.dispatchEvent(ls),ls.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,e,ns),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,rs,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return wi(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ds}static set DEFAULT_MATRIX_AUTO_UPDATE(e){wi(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),ds=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return wi(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),fs}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){wi(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),fs=e}};ps.DEFAULT_UP=new J(0,1,0);var ms=class extends ps{constructor(){super(),this.isGroup=!0,this.type=`Group`}},hs={type:`move`},gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ms,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ms,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ms,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hs)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ms;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},_s={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},vs={h:0,s:0,l:0},ys={h:0,s:0,l:0};function bs(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var xs=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ui){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xa.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=xa.workingColorSpace){return this.r=e,this.g=t,this.b=n,xa.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=xa.workingColorSpace){if(e=sa(e,1),t=oa(t,0,1),n=oa(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=bs(i,r,e+1/3),this.g=bs(i,r,e),this.b=bs(i,r,e-1/3)}return xa.colorSpaceToWorking(this,r),this}setStyle(e,t=ui){function n(t){t!==void 0&&parseFloat(t)<1&&K(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:K(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);K(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ui){let n=_s[e.toLowerCase()];return n===void 0?K(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sa(e.r),this.g=Sa(e.g),this.b=Sa(e.b),this}copyLinearToSRGB(e){return this.r=Ca(e.r),this.g=Ca(e.g),this.b=Ca(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ui){return xa.workingToColorSpace(Ss.copy(this),e),Math.round(oa(Ss.r*255,0,255))*65536+Math.round(oa(Ss.g*255,0,255))*256+Math.round(oa(Ss.b*255,0,255))}getHexString(e=ui){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xa.workingColorSpace){xa.workingToColorSpace(Ss.copy(this),t);let n=Ss.r,r=Ss.g,i=Ss.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=xa.workingColorSpace){return xa.workingToColorSpace(Ss.copy(this),t),e.r=Ss.r,e.g=Ss.g,e.b=Ss.b,e}getStyle(e=ui){xa.workingToColorSpace(Ss.copy(this),e);let t=Ss.r,n=Ss.g,r=Ss.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(vs),this.setHSL(vs.h+e,vs.s+t,vs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vs),e.getHSL(ys),vs.s===0&&(vs.h=ys.h),ys.s===0&&(ys.h=vs.h);let n=ca(vs.h,ys.h,t),r=ca(vs.s,ys.s,t),i=ca(vs.l,ys.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ss=new xs;xs.NAMES=_s;var Cs=class extends ps{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xo,this.environmentIntensity=1,this.environmentRotation=new xo,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ws=new J,Ts=new J,Es=new J,ec=new J,tc=new J,nc=new J,rc=new J,ic=new J,ac=new J,oc=new J,sc=new ao,cc=new ao,lc=new ao,uc=class e{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ws.subVectors(e,t),r.cross(ws);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ws.subVectors(r,t),Ts.subVectors(n,t),Es.subVectors(e,t);let a=ws.dot(ws),o=ws.dot(Ts),s=ws.dot(Es),c=Ts.dot(Ts),l=Ts.dot(Es),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ec)!==null&&ec.x>=0&&ec.y>=0&&ec.x+ec.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ec)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ec.x),s.addScaledVector(a,ec.y),s.addScaledVector(o,ec.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return sc.setScalar(0),cc.setScalar(0),lc.setScalar(0),sc.fromBufferAttribute(e,t),cc.fromBufferAttribute(e,n),lc.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(sc,i.x),a.addScaledVector(cc,i.y),a.addScaledVector(lc,i.z),a}static isFrontFacing(e,t,n,r){return ws.subVectors(n,t),Ts.subVectors(e,t),ws.cross(Ts).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ws.subVectors(this.c,this.b),Ts.subVectors(this.a,this.b),ws.cross(Ts).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;tc.subVectors(r,n),nc.subVectors(i,n),ic.subVectors(e,n);let s=tc.dot(ic),c=nc.dot(ic);if(s<=0&&c<=0)return t.copy(n);ac.subVectors(e,r);let l=tc.dot(ac),u=nc.dot(ac);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(tc,a);oc.subVectors(e,i);let f=tc.dot(oc),p=nc.dot(oc);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(nc,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return rc.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(rc,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(tc,a).addScaledVector(nc,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},dc=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pc.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pc.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pc.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,pc):pc.fromBufferAttribute(r,t),pc.applyMatrix4(e.matrixWorld),this.expandByPoint(pc);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),mc.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),mc.copy(e.boundingBox)),mc.applyMatrix4(e.matrixWorld),this.union(mc)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,pc),pc.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(xc),Sc.subVectors(this.max,xc),hc.subVectors(e.a,xc),gc.subVectors(e.b,xc),_c.subVectors(e.c,xc),!Ec(Tc,hc,gc,_c,Sc)))return!1;vc.subVectors(gc,hc),yc.subVectors(_c,gc),bc.subVectors(hc,_c);let t=[0,-vc.z,vc.y,0,-yc.z,yc.y,0,-bc.z,bc.y,vc.z,0,-vc.x,yc.z,0,-yc.x,bc.z,0,-bc.x,-vc.y,vc.x,0,-yc.y,yc.x,0,-bc.y,bc.x,0];return Ec(t,hc,gc,_c,Sc)?(Cc.crossVectors(vc,yc),t=[Cc.x,Cc.y,Cc.z],Ec(t,hc,gc,_c,Sc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pc).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pc).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(fc[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fc[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fc[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fc[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fc[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fc[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fc[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fc[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fc)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fc=[new J,new J,new J,new J,new J,new J,new J,new J],pc=new J,mc=new dc,hc=new J,gc=new J,_c=new J,vc=new J,yc=new J,bc=new J,xc=new J,Sc=new J,Cc=new J,wc=new J,Tc=[1,0,0,0,1,0,0,0,1];function Ec(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){wc.fromArray(e,a);let o=i.x*Math.abs(wc.x)+i.y*Math.abs(wc.y)+i.z*Math.abs(wc.z),s=t.dot(wc),c=n.dot(wc),l=r.dot(wc);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var el=new J,tl=new ma,nl=0,rl=class extends ea{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nl++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=hi,this.updateRanges=[],this.gpuType=nn,this.version=0,this._normalizationScale=e===void 0?void 0:ua(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)tl.fromBufferAttribute(this,t),tl.applyMatrix3(e),this.setXY(t,tl.x,tl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)el.fromBufferAttribute(this,t),el.applyMatrix3(e),this.setXYZ(t,el.x,el.y,el.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)el.fromBufferAttribute(this,t),el.applyMatrix4(e),this.setXYZ(t,el.x,el.y,el.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)el.fromBufferAttribute(this,t),el.applyNormalMatrix(e),this.setXYZ(t,el.x,el.y,el.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)el.fromBufferAttribute(this,t),el.transformDirection(e),this.setXYZ(t,el.x,el.y,el.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?da(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?fa(e,this.array):Math.round(e*t)}},il=class extends rl{constructor(e,t,n){super(new Uint16Array(e),t,n)}},al=class extends rl{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ol=class extends rl{constructor(e,t,n){super(new Float32Array(e),t,n)}},sl=new dc,cl=new J,ll=new J,ul=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?sl.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;cl.subVectors(e,this.center);let t=cl.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(cl,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ll.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(cl.copy(e.center).add(ll)),this.expandByPoint(cl.copy(e.center).sub(ll))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},dl=0,fl=new uo,pl=new ps,ml=new J,hl=new dc,gl=new dc,_l=new J,vl=new J,yl=new J,bl=class e extends ea{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dl++}),this.uuid=aa(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(_i(e)?al:il)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Y().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fl.makeRotationFromQuaternion(e),this.applyMatrix4(fl),this}rotateX(e){return fl.makeRotationX(e),this.applyMatrix4(fl),this}rotateY(e){return fl.makeRotationY(e),this.applyMatrix4(fl),this}rotateZ(e){return fl.makeRotationZ(e),this.applyMatrix4(fl),this}translate(e,t,n){return fl.makeTranslation(e,t,n),this.applyMatrix4(fl),this}scale(e,t,n){return fl.makeScale(e,t,n),this.applyMatrix4(fl),this}lookAt(e){return pl.lookAt(e),pl.updateMatrix(),this.applyMatrix4(pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ml).negate(),this.translate(ml.x,ml.y,ml.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ol(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&K(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)q(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];hl.setFromBufferAttribute(n),this.morphTargetsRelative?(vl.addVectors(this.boundingBox.min,hl.min),yl.addVectors(this.boundingBox.max,hl.max),this.boundingBox.expandByPoint(vl),this.boundingBox.expandByPoint(yl)):(this.boundingBox.expandByPoint(hl.min),this.boundingBox.expandByPoint(hl.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&q(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ul);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)q(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new J,1/0);else if(e){let n=this.boundingSphere.center;if(hl.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];gl.setFromBufferAttribute(n),this.morphTargetsRelative?(vl.addVectors(hl.min,gl.min),yl.addVectors(hl.max,gl.max),hl.expandByPoint(vl),hl.expandByPoint(yl)):(hl.expandByPoint(gl.min),hl.expandByPoint(gl.max))}hl.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)_l.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(_l));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)_l.fromBufferAttribute(a,t),o&&(ml.fromBufferAttribute(e,t),_l.add(ml)),r=Math.max(r,n.distanceToSquared(_l))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&q(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){q(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new rl(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new J,s[e]=new J;let l=new J,u=new J,d=new J,f=new ma,p=new ma,m=new ma,h=new J,g=new J;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new J,b=new J,x=new J,S=new J;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new rl(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new J,i=new J,a=new J,o=new J,s=new J,c=new J,l=new J,u=new J;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_l.fromBufferAttribute(e,t),_l.normalize(),e.setXYZ(t,_l.x,_l.y,_l.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new rl(a,r,i)}if(this.index===null)return K(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},xl=new J,Sl=new J,Cl=new Y,wl=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=xl.subVectors(n,t).cross(Sl.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(xl),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cl.getNormalMatrix(e),r=this.coplanarPoint(xl).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Tl=0,El=class extends ea{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tl++}),this.uuid=aa(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xs(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mi,this.stencilZFail=mi,this.stencilZPass=mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){K(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?K(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new xs().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new wl().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new ma().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ma().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},eu=new J,tu=new J,nu=new J,ru=new J,iu=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,eu)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=eu.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(eu.copy(this.origin).addScaledVector(this.direction,t),eu.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){tu.copy(e).add(t).multiplyScalar(.5),nu.copy(t).sub(e).normalize(),ru.copy(this.origin).sub(tu);let i=e.distanceTo(t)*.5,a=-this.direction.dot(nu),o=ru.dot(this.direction),s=-ru.dot(nu),c=ru.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(tu).addScaledVector(nu,d),f}intersectSphere(e,t){if(e.radius<0)return null;eu.subVectors(e.center,this.origin);let n=eu.dot(this.direction),r=eu.dot(eu)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,eu)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,ee=T-P*D,te=E-F*D,L=O-P*A,R=k-F*A,z=j-P*N,B=M-F*N,V=z*R-B*L,ne=ee*B-te*z,re=L*te-R*ee;if(r){if(V<0||ne<0||re<0)return null}else if((V<0||ne<0||re<0)&&(V>0||ne>0||re>0))return null;let ie=V+ne+re;if(ie===0)return null;let ae=I*(V*D+ne*A+re*N);return(ie>0?ae<0:ae>0)?null:this.at(ae/ie,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},au=class extends El{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new xs(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xo,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ou=new uo,su=new iu,cu=new ul,lu=new J,uu=new J,du=new J,fu=new J,pu=new J,mu=new J,hu=new J,gu=new ma,_u=new ma,vu=new ma,yu=new ao,bu=new ao,xu=new J,Su=new J,Cu=class extends ps{constructor(e=new bl,t=new au){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){bu.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(yu.fromBufferAttribute(a[e],t),o?bu.addScaledVector(yu,r):bu.addScaledVector(yu.sub(n),r))}n.add(bu)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cu.copy(n.boundingSphere),cu.applyMatrix4(i),su.copy(e.ray).recast(e.near),cu.containsPoint(su.origin)===!1&&(su.intersectSphere(cu,lu)===null||su.origin.distanceToSquared(lu)>(e.far-e.near)**2)||(ou.copy(i).invert(),su.copy(e.ray).applyMatrix4(ou),(n.boundingBox===null||su.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,su)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Tu(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Tu(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Tu(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Tu(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function wu(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;Su.copy(s),Su.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(Su);return c<n.near||c>n.far?null:{distance:c,point:Su.clone(),object:e}}function Tu(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,uu),e.getVertexAttribute(`position`,c,du),e.getVertexAttribute(`position`,l,fu);let u=wu(e,t,n,r,uu,du,fu,xu);if(u){let t=new J;uc.getBarycoord(xu,uu,du,fu,t),i&&(e.getVertexAttribute(`uv`,s,gu),e.getVertexAttribute(`uv`,c,_u),e.getVertexAttribute(`uv`,l,vu),u.uv=new ma().addScaledVector(gu,t.x).addScaledVector(_u,t.y).addScaledVector(vu,t.z)),a&&(e.getVertexAttribute(`uv1`,s,gu),e.getVertexAttribute(`uv1`,c,_u),e.getVertexAttribute(`uv1`,l,vu),u.uv1=new ma().addScaledVector(gu,t.x).addScaledVector(_u,t.y).addScaledVector(vu,t.z)),o&&(e.getVertexAttribute(`normal`,s,pu),e.getVertexAttribute(`normal`,c,mu),e.getVertexAttribute(`normal`,l,hu),u.normal=new J().addScaledVector(pu,t.x).addScaledVector(mu,t.y).addScaledVector(hu,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new J,materialIndex:0};uc.getNormal(uu,du,fu,n.normal),u.face=n,u.barycoord=t}return u}var Eu=class extends io{constructor(e=null,t=1,n=1,r,i,a,o,s,c=_t,l=_t,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ed=new ul,td=new ma(.5,.5),nd=new J,rd=class{constructor(e=new wl,t=new wl,n=new wl,r=new wl,i=new wl,a=new wl){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gi,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ed.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ed.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ed)}intersectsSprite(e){return ed.center.set(0,0,0),ed.radius=.7071067811865476+td.distanceTo(e.center),ed.applyMatrix4(e.matrixWorld),this.intersectsSphere(ed)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(nd.x=r.normal.x>0?e.max.x:e.min.x,nd.y=r.normal.y>0?e.max.y:e.min.y,nd.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(nd)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},id=new uo,ad=class e{constructor(){this.coordinateSystem=gi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];id.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new rd),n[e].setFromProjectionMatrix(id,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new rd),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},od=class extends io{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},sd=class extends io{constructor(e,t,n=tn,r,i,a,o=_t,s=_t,c,l=pn,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new eo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},cd=class extends sd{constructor(e,t=tn,n=301,r,i,a=_t,o=_t,s,c=pn){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ld=class extends io{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ud=class e extends bl{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ol(c,3)),this.setAttribute(`normal`,new ol(l,3)),this.setAttribute(`uv`,new ol(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new J;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},dd=class e extends bl{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ol(p,3)),this.setAttribute(`normal`,new ol(m,3)),this.setAttribute(`uv`,new ol(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function fd(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(md(i))i.isRenderTargetTexture?(K(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(md(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function pd(e){let t={};for(let n=0;n<e.length;n++){let r=fd(e[n]);for(let e in r)t[e]=r[e]}return t}function md(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function hd(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function gd(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xa.workingColorSpace}var _d={clone:fd,merge:pd},vd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,yd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bd=class extends El{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vd,this.fragmentShader=yd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fd(e.uniforms),this.uniformsGroups=hd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new xs().setHex(r.value);break;case`v2`:this.uniforms[n].value=new ma().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new J().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ao().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Y().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new uo().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},xd=class extends bd{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Sd=class extends El{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new xs(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xs(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ma(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xo,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cd=class extends El{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=li,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wd=class extends El{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Td(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function Ed(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ef=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},tf=class extends ef{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:oi,endingEnd:oi}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case si:i=e,o=2*t-n;break;case ci:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case si:a=e,s=2*n-t;break;case ci:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},nf=class extends ef{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},rf=class extends ef{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},af=class extends ef{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=cf(n,t,g,y,r);i[p]=of(x,o,_,b,m)}return i}};function of(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function sf(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function cf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=of(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=sf(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var lf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Td(t,this.TimeBufferType),this.values=Td(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Td(e.times,Array),values:Td(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),Ed(e.settings)&&(n.settings={inTangents:Td(e.settings.inTangents,Array),outTangents:Td(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new rf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new nf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new tf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new af(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ni:t=this.InterpolantFactoryMethodDiscrete;break;case ri:t=this.InterpolantFactoryMethodLinear;break;case ii:t=this.InterpolantFactoryMethodSmooth;break;case ai:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return K(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ni;case this.InterpolantFactoryMethodLinear:return ri;case this.InterpolantFactoryMethodSmooth:return ii;case this.InterpolantFactoryMethodBezier:return ai}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;Ed(this.settings)&&(uf(this.settings.inTangents,e),uf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;Ed(this.settings)&&(df(this.settings.inTangents,e),df(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(q(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(q(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){q(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){q(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&vi(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){q(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ii,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Ed(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function uf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function df(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}lf.prototype.ValueTypeName=``,lf.prototype.TimeBufferType=Float32Array,lf.prototype.ValueBufferType=Float32Array,lf.prototype.DefaultInterpolation=ri;var ff=class extends lf{constructor(e,t,n){super(e,t,n)}};ff.prototype.ValueTypeName=`bool`,ff.prototype.ValueBufferType=Array,ff.prototype.DefaultInterpolation=ni,ff.prototype.InterpolantFactoryMethodLinear=void 0,ff.prototype.InterpolantFactoryMethodSmooth=void 0;var pf=class extends lf{constructor(e,t,n,r){super(e,t,n,r)}};pf.prototype.ValueTypeName=`color`;var mf=class extends lf{constructor(e,t,n,r){super(e,t,n,r)}};mf.prototype.ValueTypeName=`number`;var hf=class extends ef{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ha.slerpFlat(i,0,a,c-o,a,c,s);return i}},gf=class extends lf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new hf(this.times,this.values,this.getValueSize(),e)}};gf.prototype.ValueTypeName=`quaternion`,gf.prototype.InterpolantFactoryMethodSmooth=void 0;var _f=class extends lf{constructor(e,t,n){super(e,t,n)}};_f.prototype.ValueTypeName=`string`,_f.prototype.ValueBufferType=Array,_f.prototype.DefaultInterpolation=ni,_f.prototype.InterpolantFactoryMethodLinear=void 0,_f.prototype.InterpolantFactoryMethodSmooth=void 0;var vf=class extends lf{constructor(e,t,n,r){super(e,t,n,r)}};vf.prototype.ValueTypeName=`vector`;var yf=class extends ps{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new xs(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},bf=class extends yf{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(ps.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xs(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},xf=new uo,Sf=new J,Cf=new J,wf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ma(512,512),this.mapType=Ct,this.map=null,this.mapPass=null,this.matrix=new uo,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rd,this._frameExtents=new ma(1,1),this._viewportCount=1,this._viewports=[new ao(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Sf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sf),Cf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){xf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(xf,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(xf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Tf=new J,Ef=new ha,ep=new J,tp=class extends ps{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new uo,this.projectionMatrix=new uo,this.projectionMatrixInverse=new uo,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Tf,Ef,ep),ep.x===1&&ep.y===1&&ep.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tf,Ef,ep.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Tf,Ef,ep),ep.x===1&&ep.y===1&&ep.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tf,Ef,ep.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},np=new J,rp=new ma,ip=new ma,ap=class extends tp{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ia*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ra*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ia*2*Math.atan(Math.tan(ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){np.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(np.x,np.y).multiplyScalar(-e/np.z),np.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(np.x,np.y).multiplyScalar(-e/np.z)}getViewSize(e,t){return this.getViewBounds(e,rp,ip),t.subVectors(ip,rp)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ra*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},op=class extends tp{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},sp=class extends wf{constructor(){super(new op(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},cp=class extends yf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(ps.DEFAULT_UP),this.updateMatrix(),this.target=new ps,this.shadow=new sp}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},lp=-90,up=1,dp=class extends ps{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ap(lp,up,e,t);r.layers=this.layers,this.add(r);let i=new ap(lp,up,e,t);i.layers=this.layers,this.add(i);let a=new ap(lp,up,e,t);a.layers=this.layers,this.add(a);let o=new ap(lp,up,e,t);o.layers=this.layers,this.add(o);let s=new ap(lp,up,e,t);s.layers=this.layers,this.add(s);let c=new ap(lp,up,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},fp=class extends ap{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},pp=RegExp(`[\\[\\]\\.:\\/]`,`g`),mp=`[^\\[\\]\\.:\\/]`,hp=`((?:WC+[\\/:])*)`.replace(`WC`,mp),gp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,mp),_p=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,mp),vp=RegExp(`^`+hp+`([^\\[\\]:\\/]+)?`+gp+_p+`$`),yp=[`material`,`materials`,`bones`,`map`],bp=[`__proto__`,`constructor`,`prototype`],xp=class{constructor(e,t,n){let r=n||Sp.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Sp=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(pp,``)}static parseTrackName(e){let t=vp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);yp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){K(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(bp.includes(r)||bp.includes(n.objectIndex)||bp.includes(i)||bp.includes(a)){q(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){q(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){q(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){q(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){q(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){q(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){q(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){q(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){q(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){q(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){q(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){q(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Sp.Composite=xp,Sp.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Sp.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Sp.prototype.GetterByBindingType=[Sp.prototype._getValue_direct,Sp.prototype._getValue_array,Sp.prototype._getValue_arrayElement,Sp.prototype._getValue_toArray],Sp.prototype.SetterByBindingTypeAndVersioning=[[Sp.prototype._setValue_direct,Sp.prototype._setValue_direct_setNeedsUpdate,Sp.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Sp.prototype._setValue_array,Sp.prototype._setValue_array_setNeedsUpdate,Sp.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Sp.prototype._setValue_arrayElement,Sp.prototype._setValue_arrayElement_setNeedsUpdate,Sp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Sp.prototype._setValue_fromArray,Sp.prototype._setValue_fromArray_setNeedsUpdate,Sp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function Cp(e,t,n,r){let i=wp(r);switch(n){case un:return e*t;case hn:case gn:return e*t/i.components*i.byteLength;case _n:case vn:return e*t*2/i.components*i.byteLength;case dn:return e*t*3/i.components*i.byteLength;case fn:case yn:return e*t*4/i.components*i.byteLength;case bn:case xn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Sn:case Cn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Tn:case er:return Math.max(e,16)*Math.max(t,8)/4;case wn:case En:return Math.max(e,8)*Math.max(t,8)/2;case tr:case nr:case ir:case ar:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case rr:case or:case sr:case cr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case lr:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ur:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case dr:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case fr:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case pr:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case mr:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case hr:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case gr:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case _r:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case vr:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case yr:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case br:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case xr:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Sr:case Cr:case wr:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Tr:case Er:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ei:case ti:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function wp(e){switch(e){case Ct:case wt:return{byteLength:1,components:1};case Et:case Tt:case rn:return{byteLength:2,components:1};case an:case on:return{byteLength:2,components:4};case tn:case en:case nn:return{byteLength:4,components:1};case cn:case ln:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?K(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function Tp(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ep(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var X={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},em=class extends so{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new od(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ud(5,5,5),i=new bd({name:`CubemapFromEquirect`,uniforms:fd(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Cu(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=bt),new dp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},tm=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new dp(1,10,null),this._boxMesh=new Cu(new ud(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=am(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=im(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=am(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=im(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function nm(e,t,n){return new em(e,{minFilter:St,generateMipmaps:t,type:rn,colorSpace:di,depthBuffer:n})}function rm(e,t,n){return new bd({name:e,uniforms:t,vertexShader:X.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function im(e){return rm(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function am(e){return rm(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var om=256,sm=256,cm=512,lm=class{constructor(e){this._cubeMapGenerator=new tm(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(la(6/i),16),om),o=Math.min(2*a,sm),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=nm(a,!1,!1),n.texture.minFilter=bt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=um());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(la(n),sm),cm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nm(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function um(){return rm(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Z={common:{diffuse:{value:new xs(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Y}},envmap:{envMap:{value:null},envMapRotation:{value:new Y},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Y}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Y}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Y},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Y},normalScale:{value:new ma(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Y},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Y}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Y}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Y}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xs(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new xs(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0},uvTransform:{value:new Y}},sprite:{diffuse:{value:new xs(0xffffff)},opacity:{value:1},center:{value:new ma(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}}},dm={basic:{uniforms:pd([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:pd([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new xs(0)},envMapIntensity:{value:1}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:pd([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new xs(0)},specular:{value:new xs(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:pd([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new xs(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:pd([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new xs(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:pd([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:pd([Z.points,Z.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:pd([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:pd([Z.common,Z.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:pd([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:pd([Z.sprite,Z.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new Y},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Y}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distance:{uniforms:pd([Z.common,Z.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distance_vert,fragmentShader:X.distance_frag},shadow:{uniforms:pd([Z.lights,Z.fog,{color:{value:new xs(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};dm.physical={uniforms:pd([dm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Y},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Y},clearcoatNormalScale:{value:new ma(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Y},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Y},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Y},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Y},sheen:{value:0},sheenColor:{value:new xs(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Y},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Y},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Y},transmissionSamplerSize:{value:new ma},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Y},attenuationDistance:{value:0},attenuationColor:{value:new xs(0)},specularColor:{value:new xs(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Y},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Y},anisotropyVector:{value:new ma},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Y}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var fm={r:0,b:0,g:0},pm=new uo,mm=new Y;mm.set(-1,0,0,0,1,0,0,0,1);function hm(e,t,n,r,i,a){let o=new xs(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new lm(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(fm,gd(e)),n.buffers.color.setClear(fm.r,fm.g,fm.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Cu(new ud(1,1,1),new bd({name:`BackgroundCubeMaterial`,uniforms:fd(dm.backgroundCube.uniforms),vertexShader:dm.backgroundCube.vertexShader,fragmentShader:dm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(pm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(mm),l.material.toneMapped=xa.getTransfer(i.colorSpace)!==pi,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Cu(new dd(2,2),new bd({name:`BackgroundMaterial`,uniforms:fd(dm.background.uniforms),vertexShader:dm.background.vertexShader,fragmentShader:dm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=xa.getTransfer(i.colorSpace)!==pi,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function gm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function _m(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function vm(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(K(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&K(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&K(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function ym(e){let t=this,n=null,r=0,i=!1,a=!1,o=new wl,s=new Y,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var bm=256,xm=3,Sm=20,Cm=256,wm=16,Tm=3,Em=new J,eh=new xs,th=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tm(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Em}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(eh));let h=new dp(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(bm,la(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?bm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=nm(e,!1,!1),n=Math.log2(e)-xm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nm(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=nh(),this._integrationMaterial=rh());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/wm);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Tm)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Cm*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ih());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function nh(){return rm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Cm}u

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
	`)}function rh(){return rm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wm}},`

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
	`)}function ih(){return rm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Sm}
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
	`)}function ah(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new em(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new th(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new th(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function oh(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&wi(`WebGLRenderer: `+e+` extension not supported.`),t}}}function sh(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?al:il)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function ch(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function lh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:q(`WebGLInfo: Unknown draw mode:`,r)}}}}function uh(e,t,n){let r=new WeakMap,i=new ao;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new co(h,p,m,u);g.type=nn,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new ma(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function dh(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var fh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ph(e,t,n,r,i,a){let o=new so(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new bl;u.setAttribute(`position`,new ol([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ol([0,2,0,0,2,0],2));let d=new xd({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Cu(u,d),p=new op(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new so(t,n,{type:rn,depthBuffer:!1,stencilBuffer:!1}),c=new so(t,n,{type:rn,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new sd(t,n),a===!0&&(l.format=mn,l.type=sn)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},xa.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=fh[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var mh=new io,hh=new sd(1,1),gh=new cd(1),_h=new co,vh=new lo,yh=new od,bh=[],xh=[],Sh=new Float32Array(16),Ch=new Float32Array(9),wh=new Float32Array(4);function Th(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=bh[i];if(a===void 0&&(a=new Float32Array(i),bh[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Eh(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function eg(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function tg(e,t){let n=xh[t];n===void 0&&(n=new Int32Array(t),xh[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function ng(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function rg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Eh(n,t))return;e.uniform2fv(this.addr,t),eg(n,t)}}function ig(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Eh(n,t))return;e.uniform3fv(this.addr,t),eg(n,t)}}function ag(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Eh(n,t))return;e.uniform4fv(this.addr,t),eg(n,t)}}function og(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Eh(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),eg(n,t)}else{if(Eh(n,r))return;wh.set(r),e.uniformMatrix2fv(this.addr,!1,wh),eg(n,r)}}function sg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Eh(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),eg(n,t)}else{if(Eh(n,r))return;Ch.set(r),e.uniformMatrix3fv(this.addr,!1,Ch),eg(n,r)}}function cg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Eh(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),eg(n,t)}else{if(Eh(n,r))return;Sh.set(r),e.uniformMatrix4fv(this.addr,!1,Sh),eg(n,r)}}function lg(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ug(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Eh(n,t))return;e.uniform2iv(this.addr,t),eg(n,t)}}function dg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Eh(n,t))return;e.uniform3iv(this.addr,t),eg(n,t)}}function fg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Eh(n,t))return;e.uniform4iv(this.addr,t),eg(n,t)}}function pg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function mg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Eh(n,t))return;e.uniform2uiv(this.addr,t),eg(n,t)}}function hg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Eh(n,t))return;e.uniform3uiv(this.addr,t),eg(n,t)}}function gg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Eh(n,t))return;e.uniform4uiv(this.addr,t),eg(n,t)}}function _g(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function vg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?_g(hh):mh,n.setTexture2D(t||a,i)}function yg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||vh,i)}function bg(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?_g(gh):yh,n.setTextureCube(t||a,i)}function xg(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||_h,i)}function Sg(e){switch(e){case 5126:return ng;case 35664:return rg;case 35665:return ig;case 35666:return ag;case 35674:return og;case 35675:return sg;case 35676:return cg;case 5124:case 35670:return lg;case 35667:case 35671:return ug;case 35668:case 35672:return dg;case 35669:case 35673:return fg;case 5125:return pg;case 36294:return mg;case 36295:return hg;case 36296:return gg;case 35678:case 36198:case 36298:case 36306:case 35682:return vg;case 35679:case 36299:case 36307:return yg;case 35680:case 36300:case 36308:case 36293:return bg;case 36289:case 36303:case 36311:case 36292:return xg}}function Cg(e,t){e.uniform1fv(this.addr,t)}function wg(e,t){let n=Th(t,this.size,2);e.uniform2fv(this.addr,n)}function Tg(e,t){let n=Th(t,this.size,3);e.uniform3fv(this.addr,n)}function Eg(e,t){let n=Th(t,this.size,4);e.uniform4fv(this.addr,n)}function e_(e,t){let n=Th(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function t_(e,t){let n=Th(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function n_(e,t){let n=Th(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function r_(e,t){e.uniform1iv(this.addr,t)}function i_(e,t){e.uniform2iv(this.addr,t)}function a_(e,t){e.uniform3iv(this.addr,t)}function o_(e,t){e.uniform4iv(this.addr,t)}function s_(e,t){e.uniform1uiv(this.addr,t)}function c_(e,t){e.uniform2uiv(this.addr,t)}function l_(e,t){e.uniform3uiv(this.addr,t)}function u_(e,t){e.uniform4uiv(this.addr,t)}function d_(e,t,n){let r=this.cache,i=t.length,a=tg(n,i),o;Eh(r,a)||(e.uniform1iv(this.addr,a),eg(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?_g(hh):mh;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function f_(e,t,n){let r=this.cache,i=t.length,a=tg(n,i);Eh(r,a)||(e.uniform1iv(this.addr,a),eg(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||vh,a[e])}function p_(e,t,n){let r=this.cache,i=t.length,a=tg(n,i),o;Eh(r,a)||(e.uniform1iv(this.addr,a),eg(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?_g(gh):yh;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function m_(e,t,n){let r=this.cache,i=t.length,a=tg(n,i);Eh(r,a)||(e.uniform1iv(this.addr,a),eg(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||_h,a[e])}function h_(e){switch(e){case 5126:return Cg;case 35664:return wg;case 35665:return Tg;case 35666:return Eg;case 35674:return e_;case 35675:return t_;case 35676:return n_;case 5124:case 35670:return r_;case 35667:case 35671:return i_;case 35668:case 35672:return a_;case 35669:case 35673:return o_;case 5125:return s_;case 36294:return c_;case 36295:return l_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}var g_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Sg(t.type)}},__=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=h_(t.type)}},v_=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},y_=/(\w+)(\])?(\[|\.)?/g;function b_(e,t){e.seq.push(t),e.map[t.id]=t}function x_(e,t,n){let r=e.name,i=r.length;for(y_.lastIndex=0;;){let a=y_.exec(r),o=y_.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){b_(n,l===void 0?new g_(s,e,t):new __(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new v_(s),b_(n,e)),n=e}}}var S_=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);x_(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function C_(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var w_=37297,T_=0;function E_(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var e1=new Y;function t1(e){xa._getMatrix(e1,xa.workingColorSpace,e);let t=`mat3( ${e1.elements.map(e=>e.toFixed(4))} )`;switch(xa.getTransfer(e)){case fi:return[t,`LinearTransferOETF`];case pi:return[t,`sRGBTransferOETF`];default:return K(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function n1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+E_(e.getShaderSource(t),r)}return i}var r1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},i1=new J;function a1(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function o1(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function s1(e){return e!==``}function c1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function l1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var u1=/^[ \t]*#include +<([\w\d./]+)>/gm;function d1(e){return e.replace(u1,f1)}function f1(e,t){let n=X[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return d1(n)}var p1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function m1(e){return e.replace(p1,h1)}function h1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function g1(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var _1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},v1={302:`ENVMAP_MODE_REFRACTION`},y1={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function b1(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return _1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:v1[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:y1[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(s1).join(`
`),p=a1(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(s1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(s1).join(`
`)).length>0&&(g+=`
`)):(h=[g1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(s1).join(`
`),g=[g1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:X.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=r1[t];return n===void 0?(K(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,X.colorspace_pars_fragment,function(e,t){let n=t1(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(xa.getLuminanceCoefficients(i1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${i1.x.toFixed(4)}, ${i1.y.toFixed(4)}, ${i1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(s1).join(`
`)),o=d1(o),o=c1(o,n),o=l1(o,n),s=d1(s),s=c1(s,n),s=l1(s,n),o=m1(o),s=m1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=C_(i,i.VERTEX_SHADER,v),x=C_(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=n1(i,b,`vertex`),n=n1(i,x,`fragment`);q(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):K(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new S_(i,m),w=o1(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,w_)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=T_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var x1=0,S1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new C1(e),t.set(e,n)),n}},C1=class{constructor(e){this.id=x1++,this.code=e,this.usedTimes=0}};function w1(e,t,n,r,i,a){let o=new So,s=new S1,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&K(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=dm[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,I=!!i.matcap,ee=!!x,te=ee&&x.isPMREMTexture===!0,L=!!i.aoMap,R=!!i.lightMap,z=!!i.bumpMap&&i.wireframe===!1,B=!!i.normalMap,V=!!i.displacementMap,ne=!!i.emissiveMap,re=!!i.metalnessMap,ie=!!i.roughnessMap,ae=i.anisotropy>0,oe=i.clearcoat>0,se=i.diffuseRoughness>0,ce=i.dispersion>0,le=i.retroreflectivity>0,ue=i.iridescence>0,de=i.sheen>0,fe=i.transmission>0,pe=ae&&!!i.anisotropyMap,me=oe&&!!i.clearcoatMap,he=oe&&!!i.clearcoatNormalMap,ge=oe&&!!i.clearcoatRoughnessMap,H=se&&!!i.diffuseRoughnessMap,_e=ue&&!!i.iridescenceMap,ve=ue&&!!i.iridescenceThicknessMap,ye=de&&!!i.sheenColorMap,U=de&&!!i.sheenRoughnessMap,be=!!i.specularMap,W=!!i.specularColorMap,xe=!!i.specularIntensityMap,Se=fe&&!!i.transmissionMap,Ce=fe&&!!i.thicknessMap,we=!!i.gradientMap,Te=!!i.alphaMap,Ee=i.alphaTest>0,et=!!i.alphaHash,tt=!!i.extensions,nt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(nt=e.toneMapping);let G=te?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,rt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:xa.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:I,envMap:ee,envMapMode:ee&&x.mapping,envMapPMREM:te,envMapMaxLod:te?G.length-1:null,envMapSize:te?G[0].width:null,aoMap:L,lightMap:R,bumpMap:z,normalMap:B,displacementMap:V,emissiveMap:ne,normalMapObjectSpace:B&&i.normalMapType===1,normalMapTangentSpace:B&&i.normalMapType===0,packedNormalMap:B&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:re,roughnessMap:ie,anisotropy:ae,anisotropyMap:pe,clearcoat:oe,clearcoatMap:me,clearcoatNormalMap:he,clearcoatRoughnessMap:ge,diffuseRoughness:se,diffuseRoughnessMap:H,dispersion:ce,retroreflection:le,iridescence:ue,iridescenceMap:_e,iridescenceThicknessMap:ve,sheen:de,sheenColorMap:ye,sheenRoughnessMap:U,specularMap:be,specularColorMap:W,specularIntensityMap:xe,transmission:fe,transmissionMap:Se,thicknessMap:Ce,gradientMap:we,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Te,alphaTest:Ee,alphaHash:et,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:L&&p(i.aoMap.channel),lightMapUv:R&&p(i.lightMap.channel),bumpMapUv:z&&p(i.bumpMap.channel),normalMapUv:B&&p(i.normalMap.channel),displacementMapUv:V&&p(i.displacementMap.channel),emissiveMapUv:ne&&p(i.emissiveMap.channel),metalnessMapUv:re&&p(i.metalnessMap.channel),roughnessMapUv:ie&&p(i.roughnessMap.channel),anisotropyMapUv:pe&&p(i.anisotropyMap.channel),clearcoatMapUv:me&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:he&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:H&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:_e&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:U&&p(i.sheenRoughnessMap.channel),specularMapUv:be&&p(i.specularMap.channel),specularColorMapUv:W&&p(i.specularColorMap.channel),specularIntensityMapUv:xe&&p(i.specularIntensityMap.channel),transmissionMapUv:Se&&p(i.transmissionMap.channel),thicknessMapUv:Ce&&p(i.thicknessMap.channel),alphaMapUv:Te&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(B||ae),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||Te),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&B===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:nt,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&xa.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ne&&i.emissiveMap.isVideoTexture===!0&&xa.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:tt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(tt&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return rt.vertexUv1s=c.has(1),rt.vertexUv2s=c.has(2),rt.vertexUv3s=c.has(3),c.clear(),rt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=dm[t];n=_d.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new b1(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function T1(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function E1(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function e0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function t0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||E1),r.length>1&&r.sort(t||e0),i.length>1&&i.sort(t||e0)}}}function n0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new t0,e.set(t,[i])):n>=r.length?(i=new t0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function r0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new J,color:new xs};break;case`SpotLight`:n={position:new J,direction:new J,color:new xs,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new J,color:new xs,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new J,skyColor:new xs,groundColor:new xs};break;case`RectAreaLight`:n={color:new xs,position:new J,halfWidth:new J,halfHeight:new J}}return e[t.id]=n,n}}}function i0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ma};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ma,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var a0=0;function o0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function s0(e){let t=new r0,n=i0(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new J,a=new uo,o=new uo;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(o0);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=a0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function c0(e){let t=new s0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function l0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new c0(e),t.set(n,[a])):r>=i.length?(a=new c0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var u0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,d0=`uniform sampler2D shadow_pass;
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
}`,f0=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],p0=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],m0=new uo,h0=new J,g0=new J;function _0(e,t,n){let r=new rd,i=new ma,a=new ma,o=new ao,s=new Cd,c=new wd,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new bd({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ma},radius:{value:4}},vertexShader:u0,fragmentShader:d0}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new bl;m.setAttribute(`position`,new rl(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Cu(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(K(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){K(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){K(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new so(i.x,i.y,{format:_n,type:rn,minFilter:bt,magFilter:bt,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new sd(i.x,i.y,nn),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=pn,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=_t,d.map.depthTexture.magFilter=_t}else l.isPointLight?(d.map=new em(i.x),d.map.depthTexture=new cd(i.x,tn)):(d.map=new so(i.x,i.y),d.map.depthTexture=new sd(i.x,i.y,tn)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=pn,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=bt,d.map.depthTexture.magFilter=bt):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=_t,d.map.depthTexture.magFilter=_t);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),h0.setFromMatrixPosition(l.matrixWorld),e.position.copy(h0),g0.copy(e.position),g0.add(f0[t]),e.up.copy(p0[t]),e.lookAt(g0),e.updateMatrixWorld(),n.makeTranslation(-h0.x,-h0.y,-h0.z),m0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(m0,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new so(i.x,i.y,{format:_n,type:rn}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function v0(e,t){let n=new function(){let t=!1,n=new ao,r=null,i=new ao(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?z(e.DEPTH_TEST):B(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Ei[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?z(e.STENCIL_TEST):B(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new xs(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),ee=new ao().fromArray(F),te=new ao().fromArray(I);function L(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let R={};R[e.TEXTURE_2D]=L(e.TEXTURE_2D,e.TEXTURE_2D,1),R[e.TEXTURE_CUBE_MAP]=L(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),R[e.TEXTURE_2D_ARRAY]=L(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),R[e.TEXTURE_3D]=L(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),z(e.DEPTH_TEST),r.setFunc(3),ie(!1),ae(1),z(e.CULL_FACE),re(0);function z(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function B(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let V={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};V[103]=e.MIN,V[104]=e.MAX;let ne={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function re(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(B(e.BLEND),p=!1);else if(p===!1&&(z(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:q(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:q(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:q(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:q(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(V[n],V[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ne[r],ne[i],ne[o],ne[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ie(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ae(t){t===0?B(e.CULL_FACE):(z(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function oe(t,n,i){t?(z(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):B(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:z,disable:B,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:re,setMaterial:function(t,a){t.side===2?B(e.CULL_FACE):z(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ie(o),t.blending===1&&t.transparent===!1?re(0):re(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),oe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?z(e.SAMPLE_ALPHA_TO_COVERAGE):B(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ie,setCullFace:ae,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:oe,setScissorTest:function(t){t?z(e.SCISSOR_TEST):B(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||R[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){q(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){q(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){q(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){q(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){q(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){q(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){q(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){q(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){q(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){q(`WebGLState:`,e)}},scissor:function(t){ee.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ee.copy(t))},viewport:function(t){te.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),te.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new xs(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee.set(0,0,e.canvas.width,e.canvas.height),te.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function y0(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ma,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):yi(`canvas`)}function v(e,t,n){let r=1,i=pe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),K(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&K(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];K(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||K(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?fi:xa.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,K(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function F(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function I(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)K(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)K(`WebGLRenderer: Texture marked for update but image is incomplete`);else{re(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ee(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ie(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let te={[mt]:e.REPEAT,[ht]:e.CLAMP_TO_EDGE,[gt]:e.MIRRORED_REPEAT},L={[_t]:e.NEAREST,[vt]:e.NEAREST_MIPMAP_NEAREST,[yt]:e.NEAREST_MIPMAP_LINEAR,[bt]:e.LINEAR,[xt]:e.LINEAR_MIPMAP_NEAREST,[St]:e.LINEAR_MIPMAP_LINEAR},R={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function z(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&wi(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=_t,s=s!==1003&&s!==1006&&a.mipmaps.length>0?vt:_t),e.texParameteri(n,e.TEXTURE_WRAP_S,te[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,te[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,te[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,L[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,L[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,R[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function B(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=F(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function V(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ne(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=V(n.start,r.width,4),c=V(t.start,r.width,4);n.start<=i+1&&a===c&&V(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function re(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=B(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=xa.getPrimaries(xa.workingColorSpace),r=o.colorSpace===``?null:xa.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=fe(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);z(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===mn,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&ne(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=Cp(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else K(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?K(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=Cp(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=pe(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=pe(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ie(t,o,s){if(o.image.length!==6)return;let c=B(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=xa.getPrimaries(xa.workingColorSpace),r=o.colorSpace===``?null:xa.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=fe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(z(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===mn,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?K(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=pe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ae(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),de(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ue(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function oe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;de(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ue(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);de(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ue(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function se(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ee(i.depthTexture,0):I(i.depthTexture,0);let u=c.__webglTexture,d=ue(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)de(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)de(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ce(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)se(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?se(i.__webglFramebuffer[0],t,0):se(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),oe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),oe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let le=[];function ue(e){return Math.min(i.maxSamples,e.samples)}function de(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function fe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(xa.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&K(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):q(`WebGLTextures: Unsupported texture color space:`,n)),t}function pe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&K(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=I,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?re(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?re(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ee,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ae(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ce(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&de(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ue(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),oe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),z(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ae(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ae(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),z(c,a),ae(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),z(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ae(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ae(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ce(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(de(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(le.length=0,le.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&le.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,le))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=de,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function b0(e,t){return{convert:function(n,r=``){let i,a=xa.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var x0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,S0=`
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

}`,C0=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ld(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bd({vertexShader:x0,fragmentShader:S0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Cu(new dd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},w0=class extends ea{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new C0,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new ma,C=null,w=null,T=new ap;T.viewport=new ao;let E=new ap;E.viewport=new ao;let D=[T,E],O=new fp,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new gs,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new gs,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new gs,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ee.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&K(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&K(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?mn:pn,a=_.stencil?sn:tn);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new so(d.textureWidth,d.textureHeight,{format:fn,type:Ct,depthTexture:new sd(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new so(f.framebufferWidth,f.framebufferHeight,{format:fn,type:Ct,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ee.setContext(r),ee.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),F(e,O,i)};function F(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ia*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let I=null,ee=new Tp;ee.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new ap,o.layers.enable(n),o.viewport=new ao,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ld,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}I&&I(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){I=e},this.dispose=function(){}}},T0=new uo,E0=new Y;E0.set(-1,0,0,0,1,0,0,0,1);function ev(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(T0.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(E0),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,gd(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function tv(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?K(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):K(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var nv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rv=null;function iv(){return rv===null&&(rv=new Eu(nv,16,16,_n,rn),rv.name=`DFG_LUT`,rv.minFilter=bt,rv.magFilter=bt,rv.wrapS=ht,rv.wrapT=ht,rv.generateMipmaps=!1,rv.needsUpdate=!0),rv}var av=class{constructor(e={}){let{canvas:t=bi(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ct}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([yn,vn,gn]),g=new Set([Ct,tn,Et,sn,an,on]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=ui;let j=0,M=0,N=null,P=-1,F=null,I=new ao,ee=new ao,te=null,L=new xs(0),R=0,z=t.width,B=t.height,V=1,ne=null,re=null,ie=new ao(0,0,z,B),ae=new ao(0,0,z,B),oe=!1,se=new rd,ce=new ad,le=!1,ue=!1,de=new uo,fe=new J,pe=new ao,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function ge(){return N===null?V:1}let H=n;function _e(e,n){return t.getContext(e,n)}let ve,ye,U,be,W,xe,Se,Ce,we,Te,Ee,et,tt,nt,G,rt,it,at,ot,st,ct,lt,ut;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,pt,!1),t.addEventListener(`webglcontextrestored`,mt,!1),t.addEventListener(`webglcontextcreationerror`,ht,!1),H===null){let t=`webgl2`;if((H=_e(t,e))===null)throw _e(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}dt()}catch(e){throw t.removeEventListener(`webglcontextlost`,pt,!1),t.removeEventListener(`webglcontextrestored`,mt,!1),t.removeEventListener(`webglcontextcreationerror`,ht,!1),q(`WebGLRenderer: `+e.message),e}function dt(){ve=new oh(H),ve.init(),ct=new b0(H,ve),ye=new vm(H,ve,e,ct),U=new v0(H,ve),ye.reversedDepthBuffer&&d&&U.buffers.depth.setReversed(!0),O=H.createFramebuffer(),k=H.createFramebuffer(),A=H.createFramebuffer(),be=new lh(H),W=new T1,xe=new y0(H,ve,U,W,ye,ct,be),Se=new ah(T),Ce=new Ep(H),lt=new gm(H,Ce),we=new sh(H,Ce,be,lt),Te=new dh(H,we,Ce,lt,be),at=new uh(H,ye,xe),G=new ym(W),Ee=new w1(T,Se,ve,ye,lt,G),et=new ev(T,W),tt=new n0,nt=new l0(ve),it=new hm(T,Se,U,Te,p,s),rt=new _0(T,Te,ye),ut=new tv(H,be,ye,U),ot=new _m(H,ve,be),st=new ch(H,ve,be),be.programs=Ee.programs,T.capabilities=ye,T.extensions=ve,T.properties=W,T.renderLists=tt,T.shadowMap=rt,T.state=U,T.info=be}m!==1009&&(w=new ph(m,t.width,t.height,o,r,i));let ft=new w0(T,H);this.xr=ft,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let e=ve.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ve.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(e){e!==void 0&&e!==V&&(V=e,this.setSize(z,B,!1))},this.getSize=function(e){return e.set(z,B)},this.setSize=function(e,n,r=!0){ft.isPresenting?K(`WebGLRenderer: Can't change size while VR device is presenting.`):(z=e,B=n,t.width=Math.floor(e*V),t.height=Math.floor(n*V),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(z*V,B*V).floor()},this.setDrawingBufferSize=function(e,n,r){z=e,B=n,V=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)q(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){K(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(I)},this.getViewport=function(e){return e.copy(ie)},this.setViewport=function(e,t,n,r){e.isVector4?ie.set(e.x,e.y,e.z,e.w):ie.set(e,t,n,r),U.viewport(I.copy(ie).multiplyScalar(ge()).round())},this.getScissor=function(e){return e.copy(ae)},this.setScissor=function(e,t,n,r){e.isVector4?ae.set(e.x,e.y,e.z,e.w):ae.set(e,t,n,r),U.scissor(ee.copy(ae).multiplyScalar(ge()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(e){U.setScissorTest(oe=e)},this.setOpaqueSort=function(e){ne=e},this.setTransparentSort=function(e){re=e},this.getClearColor=function(e){return e.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor(...arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=it.getClearColor(),r=it.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,H.clearBufferuiv(H.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,H.clearBufferiv(H.COLOR,0,v))}else r|=H.COLOR_BUFFER_BIT}t&&(r|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&H.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,pt,!1),t.removeEventListener(`webglcontextrestored`,mt,!1),t.removeEventListener(`webglcontextcreationerror`,ht,!1),w!==null&&w.dispose(),it.dispose(),tt.dispose(),nt.dispose(),xe.dispose(),W.dispose(),Se.dispose(),Te.dispose(),we.dispose(),lt.dispose(),ut.dispose(),Ee.dispose(),ft.dispose(),ft.removeEventListener(`sessionstart`,yt),ft.removeEventListener(`sessionend`,bt),xt.stop()};function pt(e){e.preventDefault(),Si(`WebGLRenderer: Context Lost.`),E=!0}function mt(){Si(`WebGLRenderer: Context Restored.`),E=!1;let e=be.autoReset,t=rt.enabled,n=rt.autoUpdate,r=rt.needsUpdate,i=rt.type;dt(),be.autoReset=e,rt.enabled=t,rt.autoUpdate=n,rt.needsUpdate=r,rt.type=i}function ht(e){q(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function gt(e){let t=e.target;t.removeEventListener(`dispose`,gt),function(e){(function(e){let t=W.get(e).programs;t!==void 0&&(t.forEach(function(e){Ee.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&Ee.releaseShaderCache(e)})(e),W.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=me);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=mn(e,t,n,r,i);U.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=we.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;lt.setup(i,r,s,n,c);let h,g=ot;if(c!==null&&(h=Ce.get(c),(g=st).setIndex(h)),i.isMesh)r.wireframe===!0?(U.setLineWidth(r.wireframeLinewidth*ge()),g.setMode(H.LINES)):g.setMode(H.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),U.setLineWidth(e*ge()),i.isLineSegments?g.setMode(H.LINES):i.isLineLoop?g.setMode(H.LINE_LOOP):g.setMode(H.LINE_STRIP)}else i.isPoints?g.setMode(H.POINTS):i.isSprite&&g.setMode(H.TRIANGLES);if(i.isBatchedMesh){if(ve.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ce.get(c).bytesPerElement:1,o=W.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(H,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function _t(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),le===!0&&G.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,un(e,t,r),e.side=0,e.needsUpdate=!0,un(e,t,r),e.side=2):un(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=nt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),ue=this.localClippingEnabled,(le=G.init(this.clippingPlanes,ue))===!0&&G.setGlobalState(this.clippingPlanes,t),D!==null&&rt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];_t(o,n,t,e),r.add(o)}else _t(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=W.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ve.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let vt=null;function yt(){xt.stop()}function bt(){xt.start()}let xt=new Tp;xt.setAnimationLoop(function(e){vt&&vt(e)}),typeof self<`u`&&xt.setContext(self),this.setAnimationLoop=function(e){vt=e,ft.setAnimationLoop(e),e===null?xt.stop():xt.start()},ft.addEventListener(`sessionstart`,yt),ft.addEventListener(`sessionend`,bt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){q(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=ft.enabled===!0&&ft.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(t),t=ft.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=nt.get(e,C.length),x.init(t),x.state.textureUnits=xe.getTextureUnits(),C.push(x),de.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ce.setFromArrayCamera(t):se.setFromProjectionMatrix(de,gi,t.reversedDepth),ue=this.localClippingEnabled,le=G.init(this.clippingPlanes,ue),b=tt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&wt(e,t,-1/0,T.sortObjects)}wt(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ne,re),(he=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1)&&it.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),le===!0&&G.beginShadows();let i=x.state.shadowsArray;if(rt.render(i,e,t),le===!0&&G.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)en(n,r,e,i[t]);he&&it.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Tt(b,e,n,n.viewport)}}else r.length>0&&en(n,r,e,t),he&&it.render(e),Tt(b,e,t)}N!==null&&M===0&&(xe.updateMultisampleRenderTarget(N),xe.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),lt.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],xe.setTextureUnits(x.state.textureUnits),le===!0&&G.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function wt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ce:se;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&pe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(de);let i=Te.update(e),a=e.material;a.visible&&b.push(e,i,a,n,pe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ce:se;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Te.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),pe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),pe.copy(e.boundingSphere.center)),pe.applyMatrix4(e.matrixWorld).applyMatrix4(de)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,pe.z,s,t)}}else a.visible&&b.push(e,i,a,n,pe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)wt(i[e],t,n,r)}function Tt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),le===!0&&G.setGlobalState(T.clippingPlanes,n),r&&U.viewport(I.copy(r)),i.length>0&&nn(i,t,n),a.length>0&&nn(a,t,n),o.length>0&&nn(o,t,n),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function en(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=ve.has(`EXT_color_buffer_half_float`)||ve.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new so(1,1,{generateMipmaps:!0,type:e?rn:Ct,minFilter:St,samples:Math.max(4,ye.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xa.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||I;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(L),(R=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),he&&it.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),le===!0&&G.setGlobalState(T.clippingPlanes,r),nn(e,n,r),xe.updateMultisampleRenderTarget(a),xe.updateRenderTargetMipmap(a),ve.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,cn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(xe.updateMultisampleRenderTarget(a),xe.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(L,R),d!==void 0&&(r.viewport=d),T.toneMapping=u}function nn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&cn(o,t,n,s,l,c)}}function cn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function ln(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function un(e,t,n){t.isScene!==!0&&(t=me);let r=W.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=Ee.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=Ee.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Se.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,gt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return pn(e,s),d}else s.uniforms=Ee.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=Ee.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=G.uniform),pn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ln(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function dn(e,t,n,r,i){let a=W.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=un(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function fn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=S_.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function pn(e,t){let n=W.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function mn(e,t,n,r,i){t.isScene!==!0&&(t=me),xe.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:xa.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Se.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=W.get(r),b=x.state.lights;if(le===!0&&(ue===!0||e!==F)){let t=e===F&&r.id===P;G.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==G.numPlanes||v.numIntersection!==G.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===ln(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?dn(r,t,i,s,h):un(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(U.useProgram(w.program)&&(k=O=E=!0),r.id!==P&&(P=r.id,O=!0),E||F!==e){U.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(H,`projectionMatrix`,e.projectionMatrix),A.setValue(H,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(H,fe.setFromMatrixPosition(e.matrixWorld)),ye.logarithmicDepthBuffer&&A.setValue(H,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(H,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(H,`sunShadowMap`,b.state.sunShadowMap,xe),b.state.directionalShadowMap.length>0&&A.setValue(H,`directionalShadowMap`,b.state.directionalShadowMap,xe),b.state.spotShadowMap.length>0&&A.setValue(H,`spotShadowMap`,b.state.spotShadowMap,xe),b.state.pointShadowMap.length>0&&A.setValue(H,`pointShadowMap`,b.state.pointShadowMap,xe)),i.isSkinnedMesh){A.setOptional(H,i,`bindMatrix`),A.setOptional(H,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(H,`boneTexture`,e.boneTexture,xe))}i.isBatchedMesh&&(A.setOptional(H,i,`batchingTexture`),A.setValue(H,`batchingTexture`,i._matricesTexture,xe),A.setOptional(H,i,`batchingIdTexture`),A.setValue(H,`batchingIdTexture`,i._indirectTexture,xe),A.setOptional(H,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(H,`batchingColorTexture`,i._colorsTexture,xe));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&at.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(H,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=iv()),O){if(A.setValue(H,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&hn(j,k),a&&r.fog===!0&&et.refreshFogUniforms(j,a),et.refreshMaterialUniforms(j,r,V,B,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}S_.upload(H,fn(v),j,xe)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(S_.upload(H,fn(v),j,xe),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(H,`center`,i.center),A.setValue(H,`modelViewMatrix`,i.modelViewMatrix),A.setValue(H,`normalMatrix`,i.normalMatrix),A.setValue(H,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ut.update(n,w),ut.bind(n,w)}}return w}function hn(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=W.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),W.get(e.texture).__webglTexture=t,W.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=W.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=W.get(e);if(o.__useDefaultFramebuffer!==void 0){U.bindFramebuffer(H.FRAMEBUFFER,o.__webglFramebuffer),I.copy(e.viewport),ee.copy(e.scissor),te=e.scissorTest,U.viewport(I),U.scissor(ee),U.setScissorTest(te),P=-1;return}if(o.__webglFramebuffer===void 0)xe.setupRenderTarget(e);else if(o.__hasExternalTextures)xe.rebindTextures(e,W.get(e.texture).__webglTexture,W.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&W.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);xe.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=W.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&xe.useMultisampledRTT(e)===!1?W.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,I.copy(e.viewport),ee.copy(e.scissor),te=e.scissorTest}else I.copy(ie).multiplyScalar(V).round(),ee.copy(ae).multiplyScalar(V).round(),te=oe;if(n!==0&&(r=O),U.bindFramebuffer(H.FRAMEBUFFER,r)&&U.drawBuffers(e,r),U.viewport(I),U.scissor(ee),U.setScissorTest(te),i){let r=W.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=W.get(e.textures[t]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=W.get(e.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,t.__webglTexture,n)}P=-1};function _n(e){let t=W.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ye.textureFormatReadable(e.format),t.__typeReadable=ye.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){q(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=W.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=U.getBoundFramebuffer(H.READ_FRAMEBUFFER);U.bindFramebuffer(H.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let u=_n(o);if(u.__formatReadable===!1){q(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){q(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&H.readPixels(t,n,r,i,ct.convert(c),ct.convert(l),a)}finally{U.bindFramebuffer(H.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=W.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=U.getBoundFramebuffer(H.READ_FRAMEBUFFER);U.bindFramebuffer(H.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+s);let f=_n(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,p),H.bufferData(H.PIXEL_PACK_BUFFER,a.byteLength,H.STREAM_READ),H.readPixels(t,n,r,i,ct.convert(u),ct.convert(d),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),U.bindFramebuffer(H.READ_FRAMEBUFFER,o);let m=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Ti(H,m,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,p),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,a),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(p),H.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;xe.setTexture2D(e,0),U.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,n,0,0,o,s,i,a),U.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=ct.convert(t.format),_=ct.convert(t.type),v;t.isData3DTexture?(xe.setTexture3D(t,0),v=H.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(xe.setTexture2DArray(t,0),v=H.TEXTURE_2D_ARRAY):(xe.setTexture2D(t,0),v=H.TEXTURE_2D),U.activeTexture(H.TEXTURE0),U.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,t.flipY),U.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),U.pixelStorei(H.UNPACK_ALIGNMENT,t.unpackAlignment);let y=U.getParameter(H.UNPACK_ROW_LENGTH),b=U.getParameter(H.UNPACK_IMAGE_HEIGHT),x=U.getParameter(H.UNPACK_SKIP_PIXELS),S=U.getParameter(H.UNPACK_SKIP_ROWS),C=U.getParameter(H.UNPACK_SKIP_IMAGES);U.pixelStorei(H.UNPACK_ROW_LENGTH,h.width),U.pixelStorei(H.UNPACK_IMAGE_HEIGHT,h.height),U.pixelStorei(H.UNPACK_SKIP_PIXELS,l),U.pixelStorei(H.UNPACK_SKIP_ROWS,u),U.pixelStorei(H.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=W.get(e),r=W.get(t),h=W.get(n.__renderTarget),g=W.get(r.__renderTarget);U.bindFramebuffer(H.READ_FRAMEBUFFER,h.__webglFramebuffer),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,W.get(e).__webglTexture,i,d+n),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,W.get(t).__webglTexture,a,m+n)),H.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,H.DEPTH_BUFFER_BIT,H.NEAREST);U.bindFramebuffer(H.READ_FRAMEBUFFER,null),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||W.has(e)){let n=W.get(e),r=W.get(t);U.bindFramebuffer(H.READ_FRAMEBUFFER,k),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,n.__webglTexture,i),T?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,r.__webglTexture,a),i===0?T?H.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):H.copyTexSubImage2D(v,a,f,p,l,u,o,s):H.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,H.COLOR_BUFFER_BIT,H.NEAREST);U.bindFramebuffer(H.READ_FRAMEBUFFER,null),U.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?H.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):H.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):H.texSubImage2D(H.TEXTURE_2D,a,f,p,o,s,g,_,h);U.pixelStorei(H.UNPACK_ROW_LENGTH,y),U.pixelStorei(H.UNPACK_IMAGE_HEIGHT,b),U.pixelStorei(H.UNPACK_SKIP_PIXELS,x),U.pixelStorei(H.UNPACK_SKIP_ROWS,S),U.pixelStorei(H.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&H.generateMipmap(v),U.unbindTexture()},this.initRenderTarget=function(e){W.get(e).__webglFramebuffer===void 0&&xe.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?xe.setTextureCube(e,0):e.isData3DTexture?xe.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?xe.setTexture2DArray(e,0):xe.setTexture2D(e,0),U.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,U.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xa._getDrawingBufferColorSpace(e),t.unpackColorSpace=xa._getUnpackColorSpace()}},ov={5:{head:[[0xffc39c,[0,0,125,21,0,121,38,0,108,50,0,89,54,0,66,50,0,43,38,0,24,21,0,11,0,0,7,-21,0,11,-38,0,24,-50,0,43,-54,0,66,-50,0,89,-38,0,108,-21,0,121,0,51,146,47,51,137,86,51,112,113,51,74,122,51,29,113,51,-16,86,51,-54,47,51,-79,0,51,-88,-47,51,-79,-86,51,-54,-113,51,-16,-122,51,29,-113,51,74,-86,51,112,-47,51,137,0,127,157,59,127,145,108,127,111,141,127,60,153,127,0,141,127,-60,108,127,-111,59,127,-145,0,127,-157,-59,127,-145,-108,127,-111,-141,127,-60,-153,127,0,-141,127,60,-108,127,111,-59,127,145,0,222,157,57,222,145,106,222,111,139,222,60,150,222,0,139,222,-60,106,222,-111,57,222,-145,0,222,-157,-57,222,-145,-106,222,-111,-139,222,-60,-150,222,0,-139,222,60,-106,222,111,-57,222,145,0,285,105,39,285,96,73,285,70,95,285,32,103,285,-13,95,285,-58,73,285,-96,39,285,-122,0,285,-131,-39,285,-122,-73,285,-96,-95,285,-58,-103,285,-13,-95,285,32,-73,285,70,-39,285,96,0,314,34,18,314,30,34,314,20,44,314,4,48,314,-15,44,314,-34,34,314,-50,18,314,-60,0,314,-64,-18,314,-60,-34,314,-50,-44,314,-34,-48,314,-15,-44,314,4,-34,314,20,-18,314,30],[1,0,15,15,14,13,13,12,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,15,13,13,11,9,9,7,5,5,3,1,1,13,9,9,5,1,15,0,16,15,16,31,0,1,17,0,17,16,1,2,18,1,18,17,2,3,19,2,19,18,3,4,20,3,20,19,4,5,21,4,21,20,5,6,22,5,22,21,6,7,23,6,23,22,7,8,24,7,24,23,8,9,25,8,25,24,9,10,26,9,26,25,10,11,27,10,27,26,11,12,28,11,28,27,12,13,29,12,29,28,13,14,30,13,30,29,14,15,31,14,31,30,31,16,32,31,32,47,16,17,33,16,33,32,17,18,34,17,34,33,18,19,35,18,35,34,19,20,36,19,36,35,20,21,37,20,37,36,21,22,38,21,38,37,22,23,39,22,39,38,23,24,40,23,40,39,24,25,41,24,41,40,25,26,42,25,42,41,26,27,43,26,43,42,27,28,44,27,44,43,28,29,45,28,45,44,29,30,46,29,46,45,30,31,47,30,47,46,47,32,48,47,48,63,32,33,49,32,49,48,33,34,50,33,50,49,34,35,51,34,51,50,35,36,52,35,52,51,36,37,53,36,53,52,37,38,54,37,54,53,38,39,55,38,55,54,39,40,56,39,56,55,40,41,57,40,57,56,41,42,58,41,58,57,42,43,59,42,59,58,43,44,60,43,60,59,44,45,61,44,61,60,45,46,62,45,62,61,46,47,63,46,63,62,63,48,64,63,64,79,48,49,65,48,65,64,49,50,66,49,66,65,50,51,67,50,67,66,51,52,68,51,68,67,52,53,69,52,69,68,53,54,70,53,70,69,54,55,71,54,71,70,55,56,72,55,72,71,56,57,73,56,73,72,57,58,74,57,74,73,58,59,75,58,75,74,59,60,76,59,76,75,60,61,77,60,77,76,61,62,78,61,78,77,62,63,79,62,79,78,79,64,80,79,80,95,64,65,81,64,81,80,65,66,82,65,82,81,66,67,83,66,83,82,67,68,84,67,84,83,68,69,85,68,85,84,69,70,86,69,86,85,70,71,87,70,87,86,71,72,88,71,88,87,72,73,89,72,89,88,73,74,90,73,90,89,74,75,91,74,91,90,75,76,92,75,92,91,76,77,93,76,93,92,77,78,94,77,94,93,78,79,95,78,95,94,95,80,81,81,82,83,83,84,85,85,86,87,87,88,89,89,90,91,91,92,93,93,94,95,95,81,83,83,85,87,87,89,91,91,93,95,95,83,87,87,91,95]],[0xffc39c,[8,120,183,13,129,170,15,132,151,13,129,132,8,120,119,12,112,183,21,115,170,25,117,151,21,115,132,12,112,119,12,102,183,21,99,170,25,97,151,21,99,132,12,102,119,8,94,183,13,85,170,15,82,151,13,85,132,8,94,119,0,92,183,0,80,170,0,76,151,0,80,132,0,92,119,-8,94,183,-13,85,170,-15,82,151,-13,85,132,-8,94,119,0,107,188,-12,102,183,-21,99,170,-25,97,151,-21,99,132,-12,102,119,0,107,114,-12,112,183,-21,115,170,-25,117,151,-21,115,132,-12,112,119,-8,120,183,-13,129,170,-15,132,151,-13,129,132,-8,120,119,0,122,183,0,134,170,0,138,151,0,134,132,0,122,119],[51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48]],[0xaf423a,[15,61,150,25,63,148,29,64,144,25,63,140,15,61,138,24,59,150,41,60,148,48,60,144,41,60,140,24,59,138,24,57,150,41,56,148,48,56,144,41,56,140,24,57,138,15,55,150,25,53,148,29,52,144,25,53,140,15,55,138,0,54,150,0,52,148,0,51,144,0,52,140,0,54,138,-15,55,150,-25,53,148,-29,52,144,-25,53,140,-15,55,138,0,58,151,-24,57,150,-41,56,148,-48,56,144,-41,56,140,-24,57,138,0,58,137,-24,59,150,-41,60,148,-48,60,144,-41,60,140,-24,59,138,-15,61,150,-25,63,148,-29,64,144,-25,63,140,-15,61,138,0,62,150,0,64,148,0,65,144,0,64,140,0,62,138],[36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47]],[0xffc39c,[-134,140,11,-128,153,0,-126,158,-15,-128,153,-30,-134,140,-41,-129,128,11,-119,133,0,-115,135,-15,-119,133,-30,-129,128,-41,-129,114,11,-119,109,0,-115,107,-15,-119,109,-30,-129,114,-41,-134,102,11,-128,89,0,-126,84,-15,-128,89,-30,-134,102,-41,-143,98,11,-143,81,0,-143,75,-15,-143,81,-30,-143,98,-41,-152,102,11,-158,89,0,-160,84,-15,-158,89,-30,-152,102,-41,-143,121,15,-157,114,11,-167,109,0,-171,107,-15,-167,109,-30,-157,114,-41,-143,121,-45,-157,128,11,-167,133,0,-171,135,-15,-167,133,-30,-157,128,-41,-152,140,11,-158,153,0,-160,158,-15,-158,153,-30,-152,140,-41,-143,144,11,-143,161,0,-143,167,-15,-143,161,-30,-143,144,-41],[36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47]],[0xaf423a,[-149,135,8,-145,143,0,-143,146,-10,-145,143,-20,-149,135,-28,-145,128,8,-139,131,0,-136,132,-10,-139,131,-20,-145,128,-28,-145,120,8,-139,117,0,-136,116,-10,-139,117,-20,-145,120,-28,-149,113,8,-145,105,0,-143,102,-10,-145,105,-20,-149,113,-28,-155,110,8,-155,101,0,-155,97,-10,-155,101,-20,-155,110,-28,-161,113,8,-165,105,0,-167,102,-10,-165,105,-20,-161,113,-28,-155,124,11,-165,120,8,-171,117,0,-174,116,-10,-171,117,-20,-165,120,-28,-155,124,-31,-165,128,8,-171,131,0,-174,132,-10,-171,131,-20,-165,128,-28,-161,135,8,-165,143,0,-167,146,-10,-165,143,-20,-161,135,-28,-155,138,8,-155,147,0,-155,151,-10,-155,147,-20,-155,138,-28],[36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47]],[0xfe2029,[-166,106,0,-166,78,2,-159,106,-3,-159,78,-1,-156,105,-10,-156,77,-8,-159,104,-17,-159,76,-15,-166,104,-20,-166,76,-18,-173,104,-17,-173,76,-15,-176,105,-10,-176,77,-8,-173,106,-3,-173,78,-1],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[1052443,[-50,157,153,-38,162,147,-34,164,139,-38,162,131,-50,157,125,-42,150,153,-25,149,147,-19,149,139,-25,149,131,-42,150,125,-44,143,153,-28,137,147,-22,135,139,-28,137,131,-44,143,125,-54,139,153,-45,130,147,-41,127,139,-45,130,131,-54,139,125,-68,140,153,-70,131,147,-70,128,139,-70,131,131,-68,140,125,-82,145,153,-94,140,147,-98,138,139,-94,140,131,-82,145,125,-66,151,155,-90,152,153,-107,153,147,-113,153,139,-107,153,131,-90,152,125,-66,151,123,-88,159,153,-104,165,147,-110,167,139,-104,165,131,-88,159,125,-78,163,153,-87,172,147,-91,175,139,-87,172,131,-78,163,125,-64,162,153,-62,171,147,-62,174,139,-62,171,131,-64,162,125],[51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48]],[0xf6f5ec,[-53,154,156,-43,157,150,-39,158,142,-43,157,134,-53,154,128,-46,149,156,-31,148,150,-26,147,142,-31,148,134,-46,149,128,-47,144,156,-33,139,150,-28,138,142,-33,139,134,-47,144,128,-55,141,156,-47,135,150,-44,133,142,-47,135,134,-55,141,128,-68,142,156,-69,136,150,-69,134,142,-69,136,134,-68,142,128,-79,146,156,-89,143,150,-93,142,142,-89,143,134,-79,146,128,-66,150,158,-86,151,156,-101,152,150,-106,153,142,-101,152,134,-86,151,128,-66,150,126,-85,156,156,-99,161,150,-104,162,142,-99,161,134,-85,156,128,-77,159,156,-85,165,150,-88,167,142,-85,165,134,-77,159,128,-64,158,156,-63,164,150,-63,166,142,-63,164,134,-64,158,128],[50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,36,51,4,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,19,18,23,19,23,24,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,22,21,26,22,26,27,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47,36,46,51]],[1052443,[-52,155,167,-49,159,161,-47,160,153,-49,159,145,-52,155,139,-50,151,167,-46,152,161,-44,152,153,-46,152,145,-50,151,139,-51,147,167,-47,144,161,-46,143,153,-47,144,145,-51,147,139,-54,143,167,-52,138,161,-52,137,153,-52,138,145,-54,143,139,-58,143,167,-59,137,161,-60,135,153,-59,137,145,-58,143,139,-62,145,167,-65,141,161,-67,140,153,-65,141,145,-62,145,139,-57,150,169,-64,149,167,-68,148,161,-70,148,153,-68,148,145,-64,149,139,-57,150,137,-63,153,167,-67,156,161,-68,157,153,-67,156,145,-63,153,139,-60,157,167,-62,162,161,-62,163,153,-62,162,145,-60,157,139,-56,157,167,-55,163,161,-54,165,153,-55,163,145,-56,157,139],[36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47]],[0xc30e28,[-24,167,175,-117,197,123,-26,157,171,-118,191,121,-23,153,163,-116,188,116,-18,155,155,-113,190,111,-14,163,151,-111,195,109,-12,173,155,-110,201,111,-15,177,163,-112,204,116,-20,175,171,-115,202,121],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xffc39c,[152,140,11,158,153,0,160,158,-15,158,153,-30,152,140,-41,157,128,11,167,133,0,171,135,-15,167,133,-30,157,128,-41,157,114,11,167,109,0,171,107,-15,167,109,-30,157,114,-41,152,102,11,158,89,0,160,84,-15,158,89,-30,152,102,-41,143,98,11,143,81,0,143,75,-15,143,81,-30,143,98,-41,134,102,11,128,89,0,126,84,-15,128,89,-30,134,102,-41,143,121,15,129,114,11,119,109,0,115,107,-15,119,109,-30,129,114,-41,143,121,-45,129,128,11,119,133,0,115,135,-15,119,133,-30,129,128,-41,134,140,11,128,153,0,126,158,-15,128,153,-30,134,140,-41,143,144,11,143,161,0,143,167,-15,143,161,-30,143,144,-41],[51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,18,17,22,18,22,23,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,21,20,25,21,25,26,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48]],[0xaf423a,[161,135,8,165,143,0,167,146,-10,165,143,-20,161,135,-28,165,128,8,171,131,0,174,132,-10,171,131,-20,165,128,-28,165,120,8,171,117,0,174,116,-10,171,117,-20,165,120,-28,161,113,8,165,105,0,167,102,-10,165,105,-20,161,113,-28,155,110,8,155,101,0,155,97,-10,155,101,-20,155,110,-28,149,113,8,145,105,0,143,102,-10,145,105,-20,149,113,-28,155,124,11,145,120,8,139,117,0,136,116,-10,139,117,-20,145,120,-28,155,124,-31,145,128,8,139,131,0,136,132,-10,139,131,-20,145,128,-28,149,135,8,145,143,0,143,146,-10,145,143,-20,149,135,-28,155,138,8,155,147,0,155,151,-10,155,147,-20,155,138,-28],[51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48]],[0xfe2029,[166,106,0,166,78,2,173,106,-3,173,78,-1,176,105,-10,176,77,-8,173,104,-17,173,76,-15,166,104,-20,166,76,-18,159,104,-17,159,76,-15,156,105,-10,156,77,-8,159,106,-3,159,78,-1],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[1052443,[78,163,153,87,172,147,91,175,139,87,172,131,78,163,125,88,159,153,104,165,147,110,167,139,104,165,131,88,159,125,90,152,153,107,153,147,113,153,139,107,153,131,90,152,125,82,145,153,94,140,147,98,138,139,94,140,131,82,145,125,68,140,153,70,131,147,70,128,139,70,131,131,68,140,125,54,139,153,45,130,147,41,127,139,45,130,131,54,139,125,66,151,155,44,143,153,28,137,147,22,135,139,28,137,131,44,143,125,66,151,123,42,150,153,25,149,147,19,149,139,25,149,131,42,150,125,50,157,153,38,162,147,34,164,139,38,162,131,50,157,125,64,162,153,62,171,147,62,174,139,62,171,131,64,162,125],[36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47]],[0xf6f5ec,[77,159,156,85,165,150,88,167,142,85,165,134,77,159,128,85,156,156,99,161,150,104,162,142,99,161,134,85,156,128,86,151,156,101,152,150,106,153,142,101,152,134,86,151,128,79,146,156,89,143,150,93,142,142,89,143,134,79,146,128,68,142,156,69,136,150,69,134,142,69,136,134,68,142,128,55,141,156,47,135,150,44,133,142,47,135,134,55,141,128,66,150,158,47,144,156,33,139,150,28,138,142,33,139,134,47,144,128,66,150,126,46,149,156,31,148,150,26,147,142,31,148,134,46,149,128,53,154,156,43,157,150,39,158,142,43,157,134,53,154,128,64,158,156,63,164,150,63,166,142,63,164,134,64,158,128],[36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47]],[1052443,[60,157,167,62,162,161,62,163,153,62,162,145,60,157,139,63,153,167,67,156,161,68,157,153,67,156,145,63,153,139,64,149,167,68,148,161,70,148,153,68,148,145,64,149,139,62,145,167,65,141,161,67,140,153,65,141,145,62,145,139,58,143,167,59,137,161,60,135,153,59,137,145,58,143,139,54,143,167,52,138,161,52,137,153,52,138,145,54,143,139,57,150,169,51,147,167,47,144,161,46,143,153,47,144,145,51,147,139,57,150,137,50,151,167,46,152,161,44,152,153,46,152,145,50,151,139,52,155,167,49,159,161,47,160,153,49,159,145,52,155,139,56,157,167,55,163,161,54,165,153,55,163,145,56,157,139],[49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51]],[0xc30e28,[24,167,175,117,197,123,20,175,171,115,202,121,15,177,163,112,204,116,12,173,155,110,201,111,14,163,151,111,195,109,18,155,155,113,190,111,23,153,163,116,188,116,26,157,171,118,191,121],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xc30e28,[50,270,105,87,308,40,101,322,-49,87,308,-138,50,270,-203,81,238,105,141,252,40,163,258,-49,141,252,-138,81,238,-203,81,198,105,141,184,40,163,178,-49,141,184,-138,81,198,-203,50,166,105,87,128,40,101,114,-49,87,128,-138,50,166,-203,0,154,105,0,107,40,0,90,-49,0,107,-138,0,154,-203,-50,166,105,-87,128,40,-101,114,-49,-87,128,-138,-50,166,-203,0,218,129,-81,198,105,-141,184,40,-163,178,-49,-141,184,-138,-81,198,-203,0,218,-227,-81,238,105,-141,252,40,-163,258,-49,-141,252,-138,-81,238,-203,-50,270,105,-87,308,40,-101,322,-49,-87,308,-138,-50,270,-203,0,282,105,0,329,40,0,346,-49,0,329,-138,0,282,-203],[51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48]],[0xc30e28,[-96,241,125,-85,265,79,-80,274,16,-85,265,-47,-96,241,-93,-86,220,125,-68,229,79,-61,233,16,-68,229,-47,-86,220,-93,-86,194,125,-68,185,79,-61,181,16,-68,185,-47,-86,194,-93,-96,173,125,-85,149,79,-80,140,16,-85,149,-47,-96,173,-93,-112,166,125,-112,135,79,-112,124,16,-112,135,-47,-112,166,-93,-128,173,125,-139,149,79,-144,140,16,-139,149,-47,-128,173,-93,-112,207,142,-138,194,125,-156,185,79,-163,181,16,-156,185,-47,-138,194,-93,-112,207,-110,-138,220,125,-156,229,79,-163,233,16,-156,229,-47,-138,220,-93,-128,241,125,-139,265,79,-144,274,16,-139,265,-47,-128,241,-93,-112,248,125,-112,279,79,-112,290,16,-112,279,-47,-112,248,-93],[50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,36,51,4,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,19,18,23,19,23,24,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,22,21,26,22,26,27,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47,36,46,51]],[0xc30e28,[-103,270,117,-133,92,99,-71,263,103,-130,91,98,-59,256,71,-129,90,95,-73,254,39,-130,90,92,-105,258,25,-133,90,91,-137,265,39,-136,91,92,-149,272,71,-137,92,95,-135,274,103,-136,92,98],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xc30e28,[-56,308,128,-157,220,106,-35,281,113,-153,215,103,-29,267,79,-152,212,97,-42,275,45,-154,214,91,-66,300,30,-159,218,88,-87,327,45,-163,223,91,-93,341,79,-164,226,97,-80,333,113,-162,224,103],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xff4343,[-91,307,95,-157,212,95,-81,299,90,-155,211,94,-78,295,78,-155,210,92,-83,297,66,-155,211,90,-93,303,61,-157,212,89,-103,311,66,-159,213,90,-106,315,78,-159,214,92,-101,313,90,-159,213,94],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xc30e28,[128,241,125,139,265,79,144,274,16,139,265,-47,128,241,-93,138,220,125,156,229,79,163,233,16,156,229,-47,138,220,-93,138,194,125,156,185,79,163,181,16,156,185,-47,138,194,-93,128,173,125,139,149,79,144,140,16,139,149,-47,128,173,-93,112,166,125,112,135,79,112,124,16,112,135,-47,112,166,-93,96,173,125,85,149,79,80,140,16,85,149,-47,96,173,-93,112,207,142,86,194,125,68,185,79,61,181,16,68,185,-47,86,194,-93,112,207,-110,86,220,125,68,229,79,61,233,16,68,229,-47,86,220,-93,96,241,125,85,265,79,80,274,16,85,265,-47,96,241,-93,112,248,125,112,279,79,112,290,16,112,279,-47,112,248,-93],[51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48]],[0xc30e28,[103,270,117,133,92,99,135,274,103,136,92,98,149,272,71,137,92,95,137,265,39,136,91,92,105,258,25,133,90,91,73,254,39,130,90,92,59,256,71,129,90,95,71,263,103,130,91,98],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xc30e28,[56,308,128,157,220,106,80,333,113,162,224,103,93,341,79,164,226,97,87,327,45,163,223,91,66,300,30,159,218,88,42,275,45,154,214,91,29,267,79,152,212,97,35,281,113,153,215,103],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xff4343,[91,307,95,157,212,95,101,313,90,159,213,94,106,315,78,159,214,92,103,311,66,159,213,90,93,303,61,157,212,89,83,297,66,155,211,90,78,295,78,155,210,92,81,299,90,155,211,94],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xc30e28,[-19,274,173,115,172,136,10,308,155,116,173,135,26,319,111,116,174,134,20,301,67,116,173,133,-5,264,49,115,172,132,-34,230,67,114,171,133,-50,219,111,114,170,134,-44,237,155,114,171,135],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xff4343,[-104,307,83,75,206,154,-89,325,74,76,207,153,-74,329,53,77,208,151,-70,315,32,78,206,149,-78,291,23,77,204,148,-93,273,32,76,203,149,-108,269,53,75,202,151,-112,283,74,74,204,153],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xffbf27,[20,337,-111,35,356,-134,41,363,-167,35,356,-200,20,337,-223,33,320,-111,57,328,-134,66,330,-167,57,328,-200,33,320,-223,33,300,-111,57,292,-134,66,290,-167,57,292,-200,33,300,-223,20,283,-111,35,264,-134,41,257,-167,35,264,-200,20,283,-223,0,277,-111,0,253,-134,0,244,-167,0,253,-200,0,277,-223,-20,283,-111,-35,264,-134,-41,257,-167,-35,264,-200,-20,283,-223,0,310,-102,-33,300,-111,-57,292,-134,-66,290,-167,-57,292,-200,-33,300,-223,0,310,-232,-33,320,-111,-57,328,-134,-66,330,-167,-57,328,-200,-33,320,-223,-20,337,-111,-35,356,-134,-41,363,-167,-35,356,-200,-20,337,-223,0,343,-111,0,367,-134,0,376,-167,0,367,-200,0,343,-223],[36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47]]],tail:[[0xc30e28,[-55,-569,-381,-52,-569,-382,-50,-569,-384,-49,-569,-388,-50,-569,-392,-52,-569,-394,-55,-569,-395,-58,-569,-394,-60,-569,-392,-61,-569,-388,-60,-569,-384,-58,-569,-382,-26,-439,-267,0,-439,-273,20,-439,-290,27,-439,-313,20,-439,-336,0,-439,-353,-26,-439,-359,-52,-439,-353,-72,-439,-336,-79,-439,-313,-72,-439,-290,-52,-439,-273,0,-193,-206,39,-193,-217,68,-193,-248,78,-193,-289,68,-193,-330,39,-193,-361,0,-193,-372,-39,-193,-361,-68,-193,-330,-78,-193,-289,-68,-193,-248,-39,-193,-217,0,0,-120,46,0,-135,80,0,-175,92,0,-230,80,0,-285,46,0,-325,0,0,-340,-46,0,-325,-80,0,-285,-92,0,-230,-80,0,-175,-46,0,-135,0,85,-48,50,85,-63,87,85,-104,101,85,-160,87,85,-216,50,85,-257,0,85,-272,-50,85,-257,-87,85,-216,-101,85,-160,-87,85,-104,-50,85,-63,0,144,-11,41,144,-23,71,144,-54,82,144,-98,71,144,-142,41,144,-173,0,144,-185,-41,144,-173,-71,144,-142,-82,144,-98,-71,144,-54,-41,144,-23,0,157,-50,19,157,-55,33,157,-67,38,157,-84,33,157,-101,19,157,-113,0,157,-118,-19,157,-113,-33,157,-101,-38,157,-84,-33,157,-67,-19,157,-55],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,48,47,48,59,36,37,49,36,49,48,37,38,50,37,50,49,38,39,51,38,51,50,39,40,52,39,52,51,40,41,53,40,53,52,41,42,54,41,54,53,42,43,55,42,55,54,43,44,56,43,56,55,44,45,57,44,57,56,45,46,58,45,58,57,46,47,59,46,59,58,59,48,60,59,60,71,48,49,61,48,61,60,49,50,62,49,62,61,50,51,63,50,63,62,51,52,64,51,64,63,52,53,65,52,65,64,53,54,66,53,66,65,54,55,67,54,67,66,55,56,68,55,68,67,56,57,69,56,69,68,57,58,70,57,70,69,58,59,71,58,71,70,71,60,72,71,72,83,60,61,73,60,73,72,61,62,74,61,74,73,62,63,75,62,75,74,63,64,76,63,76,75,64,65,77,64,77,76,65,66,78,65,78,77,66,67,79,66,79,78,67,68,80,67,80,79,68,69,81,68,81,80,69,70,82,69,82,81,70,71,83,70,83,82,83,72,73,73,74,75,75,76,77,77,78,79,79,80,81,81,82,83,83,73,75,75,77,79,79,81,83,75,79,83]],[0xc30e28,[0,27,19,0,137,-5,-45,19,2,-63,126,-28,-63,0,-38,-89,99,-85,-45,-19,-78,-63,72,-142,0,-27,-95,0,61,-165,45,-19,-78,63,72,-142,63,0,-38,89,99,-85,45,19,2,63,126,-28],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]],[0xff4343,[-62,69,-138,-72,-205,-257,-38,71,-148,-64,-204,-260,-27,79,-171,-61,-201,-267,-37,87,-194,-64,-199,-274,-62,91,-204,-72,-197,-277,-86,89,-194,-80,-198,-274,-97,81,-171,-83,-201,-267,-87,73,-148,-80,-203,-260],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]],[0xff4343,[-48,-160,-270,-57,-463,-363,-22,-159,-280,-56,-463,-363,-11,-154,-306,-56,-463,-364,-22,-149,-332,-56,-463,-365,-48,-146,-342,-57,-463,-365,-74,-147,-332,-58,-463,-365,-85,-152,-306,-58,-463,-364,-74,-157,-280,-58,-463,-363],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]]],torso:[[0xffc39c,[0,722,117,0,990,124,-83,726,83,-68,993,96,-118,735,0,-96,1e3,29,-83,744,-83,-68,1007,-38,0,748,-117,0,1010,-66,83,744,-83,68,1007,-38,118,735,0,96,1e3,29,83,726,83,68,993,96],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xf6f5ec,[0,-41,184,122,-41,159,212,-41,92,245,-41,0,212,-41,-92,122,-41,-159,0,-41,-184,-122,-41,-159,-212,-41,-92,-245,-41,0,-212,-41,92,-122,-41,159,0,128,164,107,128,142,185,128,82,214,128,0,185,128,-82,107,128,-142,0,128,-164,-107,128,-142,-185,128,-82,-214,128,0,-185,128,82,-107,128,142,0,267,152,110,267,132,190,267,76,219,267,0,190,267,-76,110,267,-132,0,267,-152,-110,267,-132,-190,267,-76,-219,267,0,-190,267,76,-110,267,132,0,445,181,138,445,157,238,445,90,275,445,0,238,445,-90,138,445,-157,0,445,-181,-138,445,-157,-238,445,-90,-275,445,0,-238,445,90,-138,445,157,0,567,213,167,567,184,289,567,106,334,567,0,289,567,-106,167,567,-184,0,567,-213,-167,567,-184,-289,567,-106,-334,567,0,-289,567,106,-167,567,184,0,687,174,172,687,151,297,687,87,343,687,0,297,687,-87,172,687,-151,0,687,-174,-172,687,-151,-297,687,-87,-343,687,0,-297,687,87,-172,687,151,0,771,129,114,771,112,197,771,64,227,771,0,197,771,-64,114,771,-112,0,771,-129,-114,771,-112,-197,771,-64,-227,771,0,-197,771,64,-114,771,112,0,822,106,62,822,92,108,822,53,125,822,0,108,822,-53,62,822,-92,0,822,-106,-62,822,-92,-108,822,-53,-125,822,0,-108,822,53,-62,822,92],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,48,47,48,59,36,37,49,36,49,48,37,38,50,37,50,49,38,39,51,38,51,50,39,40,52,39,52,51,40,41,53,40,53,52,41,42,54,41,54,53,42,43,55,42,55,54,43,44,56,43,56,55,44,45,57,44,57,56,45,46,58,45,58,57,46,47,59,46,59,58,59,48,60,59,60,71,48,49,61,48,61,60,49,50,62,49,62,61,50,51,63,50,63,62,51,52,64,51,64,63,52,53,65,52,65,64,53,54,66,53,66,65,54,55,67,54,67,66,55,56,68,55,68,67,56,57,69,56,69,68,57,58,70,57,70,69,58,59,71,58,71,70,71,60,72,71,72,83,60,61,73,60,73,72,61,62,74,61,74,73,62,63,75,62,75,74,63,64,76,63,76,75,64,65,77,64,77,76,65,66,78,65,78,77,66,67,79,66,79,78,67,68,80,67,80,79,68,69,81,68,81,80,69,70,82,69,82,81,70,71,83,70,83,82,83,72,84,83,84,95,72,73,85,72,85,84,73,74,86,73,86,85,74,75,87,74,87,86,75,76,88,75,88,87,76,77,89,76,89,88,77,78,90,77,90,89,78,79,91,78,91,90,79,80,92,79,92,91,80,81,93,80,93,92,81,82,94,81,94,93,82,83,95,82,95,94,95,84,85,85,86,87,87,88,89,89,90,91,91,92,93,93,94,95,95,85,87,87,89,91,91,93,95,87,91,95]],[1052443,[-119,827,119,20,470,210,-95,833,109,38,475,202,-82,831,84,47,474,184,-90,821,59,42,466,166,-113,809,49,24,458,158,-137,803,59,6,453,166,-150,805,84,-3,454,184,-142,815,109,2,462,202],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xd0d6e2,[-94,812,115,39,469,208,-82,815,111,51,472,204,-76,814,99,57,471,192,-80,810,87,53,467,180,-90,804,83,43,461,176,-102,801,87,31,458,180,-108,802,99,25,459,192,-104,806,111,29,463,204],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[1712178,[-164,236,120,-263,441,76,-184,225,110,-275,435,70,-192,218,87,-279,431,57,-182,219,64,-273,432,44,-160,228,54,-261,437,38,-140,239,64,-249,443,44,-132,246,87,-245,447,57,-142,245,110,-251,446,70],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]],[1052443,[119,827,119,-20,470,210,142,815,109,-2,462,202,150,805,84,3,454,184,137,803,59,-6,453,166,113,809,49,-24,458,158,90,821,59,-42,466,166,82,831,84,-47,474,184,95,833,109,-38,475,202],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xd0d6e2,[94,812,115,-39,469,208,104,806,111,-29,463,204,108,802,99,-25,459,192,102,801,87,-31,458,180,90,804,83,-43,461,176,80,810,87,-53,467,180,76,814,99,-57,471,192,82,815,111,-51,472,204],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[1712178,[164,236,120,263,441,76,142,245,110,251,446,70,132,246,87,245,447,57,140,239,64,249,443,44,160,228,54,261,437,38,182,219,64,273,432,44,192,218,87,279,431,57,184,225,110,275,435,70],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]]],hip:[[1712178,[0,-141,114,80,-141,99,139,-141,57,160,-141,0,139,-141,-57,80,-141,-99,0,-141,-114,-80,-141,-99,-139,-141,-57,-160,-141,0,-139,-141,57,-80,-141,99,0,-47,172,138,-47,149,239,-47,86,276,-47,0,239,-47,-86,138,-47,-149,0,-47,-172,-138,-47,-149,-239,-47,-86,-276,-47,0,-239,-47,86,-138,-47,149,0,101,168,106,101,145,184,101,84,213,101,0,184,101,-84,106,101,-145,0,101,-168,-106,101,-145,-184,101,-84,-213,101,0,-184,101,84,-106,101,145],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,25,25,26,27,27,28,29,29,30,31,31,32,33,33,34,35,35,25,27,27,29,31,31,33,35,27,31,35]],[0xfe2029,[0,22,237,0,132,228,-103,22,214,-99,132,205,-185,22,148,-178,132,142,-231,22,53,-222,132,51,-231,22,-53,-222,132,-51,-185,22,-148,-178,132,-142,-103,22,-214,-99,132,-205,0,22,-237,0,132,-228,103,22,-214,99,132,-205,185,22,-148,178,132,-142,231,22,-53,222,132,-51,231,22,53,222,132,51,185,22,148,178,132,142,103,22,214,99,132,205],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,20,21,23,20,23,22,22,23,25,22,25,24,5,3,1,1,27,25,25,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,25,25,21,17,17,13,9,9,5,25,25,17,9,24,25,27,24,27,26,26,27,1,26,1,0,26,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,24,26,26,2,6,6,10,14,14,18,22,22,26,6,6,14,22]],[1712178,[0,65,240,0,83,238,-104,65,216,-103,83,214,-188,65,150,-186,83,148,-234,65,53,-232,83,53,-234,65,-53,-232,83,-53,-188,65,-150,-186,83,-148,-104,65,-216,-103,83,-214,0,65,-240,0,83,-238,104,65,-216,103,83,-214,188,65,-150,186,83,-148,234,65,-53,232,83,-53,234,65,53,232,83,53,188,65,150,186,83,148,104,65,216,103,83,214],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,12,14,15,12,15,13,14,16,17,14,17,15,16,18,19,16,19,17,18,20,21,18,21,19,20,22,23,20,23,21,22,24,25,22,25,23,1,3,5,5,7,9,9,11,13,13,15,17,17,19,21,21,23,25,25,27,1,1,5,9,9,13,17,17,21,25,25,1,9,9,17,25,24,26,27,24,27,25,26,0,1,26,1,27,2,0,26,26,24,22,22,20,18,18,16,14,14,12,10,10,8,6,6,4,2,2,26,22,22,18,14,14,10,6,6,2,22,22,14,6]],[0xfe2029,[20,74,281,35,89,258,40,94,228,35,89,198,20,74,175,32,61,281,56,67,258,65,69,228,56,67,198,32,61,175,32,45,281,56,39,258,65,37,228,56,39,198,32,45,175,20,32,281,35,17,258,40,12,228,35,17,198,20,32,175,0,27,281,0,9,258,0,2,228,0,9,198,0,27,175,-20,32,281,-35,17,258,-40,12,228,-35,17,198,-20,32,175,0,53,289,-32,45,281,-56,39,258,-65,37,228,-56,39,198,-32,45,175,0,53,167,-32,61,281,-56,67,258,-65,69,228,-56,67,198,-32,61,175,-20,74,281,-35,89,258,-40,94,228,-35,89,198,-20,74,175,0,78,281,0,97,258,0,104,228,0,97,198,0,78,175],[36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47]],[0xfe2029,[-2,45,261,-124,-210,222,27,34,239,-103,-219,205,18,42,203,-109,-212,179,-16,59,203,-135,-200,179,-28,60,239,-144,-199,205],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,1,3,5,5,7,9,5,9,1,6,8,9,6,9,7,8,0,1,8,1,9,2,0,8,8,6,4,8,4,2]],[0xfe2029,[2,45,261,124,-210,222,28,60,239,144,-199,205,16,59,203,135,-200,179,-18,42,203,109,-212,179,-27,34,239,103,-219,205],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,1,3,5,5,7,9,5,9,1,6,8,9,6,9,7,8,0,1,8,1,9,2,0,8,8,6,4,8,4,2]]],arm:[[0xf6f5ec,[0,-521,81,40,-521,70,70,-521,40,81,-521,0,70,-521,-40,40,-521,-70,0,-521,-81,-40,-521,-70,-70,-521,-40,-81,-521,0,-70,-521,40,-40,-521,70,0,-430,107,52,-430,93,89,-430,54,103,-430,0,89,-430,-54,52,-430,-93,0,-430,-107,-52,-430,-93,-89,-430,-54,-103,-430,0,-89,-430,54,-52,-430,93,0,-315,117,60,-315,101,105,-315,58,121,-315,0,105,-315,-58,60,-315,-101,0,-315,-117,-60,-315,-101,-105,-315,-58,-121,-315,0,-105,-315,58,-60,-315,101,0,-237,149,76,-237,129,132,-237,74,152,-237,0,132,-237,-74,76,-237,-129,0,-237,-149,-76,-237,-129,-132,-237,-74,-152,-237,0,-132,-237,74,-76,-237,129,0,-146,145,80,-146,126,138,-146,72,159,-146,0,138,-146,-72,80,-146,-126,0,-146,-145,-80,-146,-126,-138,-146,-72,-159,-146,0,-138,-146,72,-80,-146,126,0,1,158,77,1,137,133,1,79,154,1,0,133,1,-79,77,1,-137,0,1,-158,-77,1,-137,-133,1,-79,-154,1,0,-133,1,79,-77,1,137,0,109,108,48,109,94,84,109,54,97,109,0,84,109,-54,48,109,-94,0,109,-108,-48,109,-94,-84,109,-54,-97,109,0,-84,109,54,-48,109,94,0,145,40,20,145,35,36,145,20,41,145,0,36,145,-20,20,145,-35,0,145,-40,-20,145,-35,-36,145,-20,-41,145,0,-36,145,20,-20,145,35],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,48,47,48,59,36,37,49,36,49,48,37,38,50,37,50,49,38,39,51,38,51,50,39,40,52,39,52,51,40,41,53,40,53,52,41,42,54,41,54,53,42,43,55,42,55,54,43,44,56,43,56,55,44,45,57,44,57,56,45,46,58,45,58,57,46,47,59,46,59,58,59,48,60,59,60,71,48,49,61,48,61,60,49,50,62,49,62,61,50,51,63,50,63,62,51,52,64,51,64,63,52,53,65,52,65,64,53,54,66,53,66,65,54,55,67,54,67,66,55,56,68,55,68,67,56,57,69,56,69,68,57,58,70,57,70,69,58,59,71,58,71,70,71,60,72,71,72,83,60,61,73,60,73,72,61,62,74,61,74,73,62,63,75,62,75,74,63,64,76,63,76,75,64,65,77,64,77,76,65,66,78,65,78,77,66,67,79,66,79,78,67,68,80,67,80,79,68,69,81,68,81,80,69,70,82,69,82,81,70,71,83,70,83,82,83,72,84,83,84,95,72,73,85,72,85,84,73,74,86,73,86,85,74,75,87,74,87,86,75,76,88,75,88,87,76,77,89,76,89,88,77,78,90,77,90,89,78,79,91,78,91,90,79,80,92,79,92,91,80,81,93,80,93,92,81,82,94,81,94,93,82,83,95,82,95,94,95,84,85,85,86,87,87,88,89,89,90,91,91,92,93,93,94,95,95,85,87,87,89,91,91,93,95,87,91,95]],[1712178,[0,-408,129,0,-387,135,-64,-408,112,-67,-387,117,-112,-408,64,-117,-387,68,-129,-408,0,-135,-387,0,-112,-408,-64,-117,-387,-67,-64,-408,-112,-68,-387,-117,0,-408,-129,0,-387,-135,64,-408,-112,67,-387,-117,112,-408,-64,117,-387,-68,129,-408,0,135,-387,0,112,-408,64,117,-387,67,64,-408,112,68,-387,117],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]],[0xfe2029,[0,-372,129,0,-351,135,-64,-372,112,-67,-351,117,-112,-372,64,-117,-351,68,-129,-372,0,-135,-351,0,-112,-372,-64,-117,-351,-67,-64,-372,-112,-68,-351,-117,0,-372,-129,0,-351,-135,64,-372,-112,67,-351,-117,112,-372,-64,117,-351,-68,129,-372,0,135,-351,0,112,-372,64,117,-351,67,64,-372,112,68,-351,117],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]],[1712178,[0,-344,129,0,-323,135,-64,-344,112,-67,-323,117,-112,-344,64,-117,-323,68,-129,-344,0,-135,-323,0,-112,-344,-64,-117,-323,-67,-64,-344,-112,-68,-323,-117,0,-344,-129,0,-323,-135,64,-344,-112,67,-323,-117,112,-344,-64,117,-323,-68,129,-344,0,135,-323,0,112,-344,64,117,-323,67,64,-344,112,68,-323,117],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]],[0xfe2029,[0,-75,-136,0,-275,-120,11,-75,-140,11,-275,-124,15,-76,-151,15,-276,-135,11,-77,-162,11,-277,-146,0,-77,-166,0,-277,-150,-11,-77,-162,-11,-277,-146,-15,-76,-151,-15,-276,-135,-11,-75,-140,-11,-275,-124],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]]],forearm:[[0xffc39c,[0,-452,75,36,-452,65,63,-452,38,73,-452,0,63,-452,-38,36,-452,-65,0,-452,-75,-36,-452,-65,-63,-452,-38,-73,-452,0,-63,-452,38,-36,-452,65,0,-350,89,44,-350,77,75,-350,44,87,-350,0,75,-350,-44,44,-350,-77,0,-350,-89,-44,-350,-77,-75,-350,-44,-87,-350,0,-75,-350,44,-44,-350,77,0,-145,124,64,-145,107,111,-145,62,128,-145,0,111,-145,-62,64,-145,-107,0,-145,-124,-64,-145,-107,-111,-145,-62,-128,-145,0,-111,-145,62,-64,-145,107,0,-58,126,60,-58,109,105,-58,63,121,-58,0,105,-58,-63,60,-58,-109,0,-58,-126,-60,-58,-109,-105,-58,-63,-121,-58,0,-105,-58,63,-60,-58,109,0,54,81,42,54,70,73,54,40,84,54,0,73,54,-40,42,54,-70,0,54,-81,-42,54,-70,-73,54,-40,-84,54,0,-73,54,40,-42,54,70,0,88,39,22,88,34,37,88,20,43,88,0,37,88,-20,22,88,-34,0,88,-39,-22,88,-34,-37,88,-20,-43,88,0,-37,88,20,-22,88,34],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,48,47,48,59,36,37,49,36,49,48,37,38,50,37,50,49,38,39,51,38,51,50,39,40,52,39,52,51,40,41,53,40,53,52,41,42,54,41,54,53,42,43,55,42,55,54,43,44,56,43,56,55,44,45,57,44,57,56,45,46,58,45,58,57,46,47,59,46,59,58,59,48,60,59,60,71,48,49,61,48,61,60,49,50,62,49,62,61,50,51,63,50,63,62,51,52,64,51,64,63,52,53,65,52,65,64,53,54,66,53,66,65,54,55,67,54,67,66,55,56,68,55,68,67,56,57,69,56,69,68,57,58,70,57,70,69,58,59,71,58,71,70,71,60,61,61,62,63,63,64,65,65,66,67,67,68,69,69,70,71,71,61,63,63,65,67,67,69,71,63,67,71]],[1712178,[0,-403,94,0,-188,129,-47,-403,81,-64,-188,112,-81,-403,47,-112,-188,64,-94,-403,0,-129,-188,0,-81,-403,-47,-112,-188,-64,-47,-403,-81,-64,-188,-112,0,-403,-94,0,-188,-129,47,-403,-81,64,-188,-112,81,-403,-47,112,-188,-64,94,-403,0,129,-188,0,81,-403,47,112,-188,64,47,-403,81,64,-188,112],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]],[0xfe2029,[0,-376,99,0,-357,103,-50,-376,86,-52,-357,89,-86,-376,50,-89,-357,52,-99,-376,0,-103,-357,0,-86,-376,-50,-89,-357,-52,-50,-376,-86,-52,-357,-89,0,-376,-99,0,-357,-103,50,-376,-86,52,-357,-89,86,-376,-50,89,-357,-52,99,-376,0,103,-357,0,86,-376,50,89,-357,52,50,-376,86,52,-357,89],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]],[0xfe2029,[0,-323,108,0,-304,112,-54,-323,93,-56,-304,97,-93,-323,54,-97,-304,56,-108,-323,0,-112,-304,0,-93,-323,-54,-97,-304,-56,-54,-323,-93,-56,-304,-97,0,-323,-108,0,-304,-112,54,-323,-93,56,-304,-97,93,-323,-54,97,-304,-56,108,-323,0,112,-304,0,93,-323,54,97,-304,56,54,-323,93,56,-304,97],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]],[0xfe2029,[0,-271,116,0,-252,120,-58,-271,100,-60,-252,104,-100,-271,58,-104,-252,60,-116,-271,0,-120,-252,0,-100,-271,-58,-104,-252,-60,-58,-271,-100,-60,-252,-104,0,-271,-116,0,-252,-120,58,-271,-100,60,-252,-104,100,-271,-58,104,-252,-60,116,-271,0,120,-252,0,100,-271,58,104,-252,60,58,-271,100,60,-252,104],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]],[0xfe2029,[0,-223,124,0,-204,128,-62,-223,107,-64,-204,110,-107,-223,62,-110,-204,64,-124,-223,0,-128,-204,0,-107,-223,-62,-110,-204,-64,-62,-223,-107,-64,-204,-110,0,-223,-124,0,-204,-128,62,-223,-107,64,-204,-110,107,-223,-62,110,-204,-64,124,-223,0,128,-204,0,107,-223,62,110,-204,64,62,-223,107,64,-204,110],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]],[1712178,[33,-443,94,57,-404,54,66,-389,0,57,-404,-54,33,-443,-94,53,-476,94,92,-461,54,107,-455,0,92,-461,-54,53,-476,-94,53,-516,94,92,-531,54,107,-537,0,92,-531,-54,53,-516,-94,33,-549,94,57,-588,54,66,-603,0,57,-588,-54,33,-549,-94,0,-562,94,0,-610,54,0,-628,0,0,-610,-54,0,-562,-94,-33,-549,94,-57,-588,54,-66,-603,0,-57,-588,-54,-33,-549,-94,0,-496,108,-53,-516,94,-92,-531,54,-107,-537,0,-92,-531,-54,-53,-516,-94,0,-496,-108,-53,-476,94,-92,-461,54,-107,-455,0,-92,-461,-54,-53,-476,-94,-33,-443,94,-57,-404,54,-66,-389,0,-57,-404,-54,-33,-443,-94,0,-430,94,0,-382,54,0,-364,0,0,-382,-54,0,-430,-94],[36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47]],[0xfe2029,[-54,-579,-47,54,-579,-46,-54,-558,-55,54,-558,-55,-54,-549,-77,54,-549,-76,-54,-558,-98,54,-558,-98,-54,-579,-106,54,-579,-106,-54,-600,-98,54,-600,-98,-54,-609,-77,54,-609,-76,-54,-600,-55,54,-600,-55],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xfe2029,[-54,-579,4,54,-579,5,-54,-558,-4,54,-558,-4,-54,-549,-26,54,-549,-25,-54,-558,-47,54,-558,-47,-54,-579,-56,54,-579,-55,-54,-600,-47,54,-600,-47,-54,-609,-26,54,-609,-25,-54,-600,-4,54,-600,-4],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xfe2029,[-54,-579,55,54,-579,56,-54,-558,47,54,-558,47,-54,-549,25,54,-549,26,-54,-558,4,54,-558,4,-54,-579,-5,54,-579,-4,-54,-600,4,54,-600,4,-54,-609,25,54,-609,26,-54,-600,47,54,-600,47],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]],[0xfe2029,[-54,-579,106,54,-579,106,-54,-558,98,54,-558,98,-54,-549,76,54,-549,77,-54,-558,55,54,-558,55,-54,-579,46,54,-579,47,-54,-600,55,54,-600,55,-54,-609,76,54,-609,77,-54,-600,98,54,-600,98],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]],[0xfe2029,[97,-454,48,110,-428,28,114,-419,0,110,-428,-28,97,-454,-48,108,-476,48,128,-466,28,135,-462,0,128,-466,-28,108,-476,-48,108,-502,48,128,-512,28,135,-516,0,128,-512,-28,108,-502,-48,97,-524,48,110,-550,28,114,-559,0,110,-550,-28,97,-524,-48,80,-532,48,80,-564,28,80,-576,0,80,-564,-28,80,-532,-48,63,-524,48,50,-550,28,46,-559,0,50,-550,-28,63,-524,-48,80,-489,56,52,-502,48,32,-512,28,25,-516,0,32,-512,-28,52,-502,-48,80,-489,-56,52,-476,48,32,-466,28,25,-462,0,32,-466,-28,52,-476,-48,63,-454,48,50,-428,28,46,-419,0,50,-428,-28,63,-454,-48,80,-446,48,80,-414,28,80,-402,0,80,-414,-28,80,-446,-48],[49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51]]],thigh:[[1712178,[0,-635,87,44,-635,75,77,-635,44,89,-635,0,77,-635,-44,44,-635,-75,0,-635,-87,-44,-635,-75,-77,-635,-44,-89,-635,0,-77,-635,44,-44,-635,75,0,-523,116,58,-523,100,100,-523,58,115,-523,0,100,-523,-58,58,-523,-100,0,-523,-116,-58,-523,-100,-100,-523,-58,-115,-523,0,-100,-523,58,-58,-523,100,0,-304,148,74,-304,128,129,-304,74,149,-304,0,129,-304,-74,74,-304,-128,0,-304,-148,-74,-304,-128,-129,-304,-74,-149,-304,0,-129,-304,74,-74,-304,128,0,-51,161,82,-51,139,141,-51,80,163,-51,0,141,-51,-80,82,-51,-139,0,-51,-161,-82,-51,-139,-141,-51,-80,-163,-51,0,-141,-51,80,-82,-51,139,0,61,118,60,61,102,105,61,59,121,61,0,105,61,-59,60,61,-102,0,61,-118,-60,61,-102,-105,61,-59,-121,61,0,-105,61,59,-60,61,102],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,48,47,48,59,36,37,49,36,49,48,37,38,50,37,50,49,38,39,51,38,51,50,39,40,52,39,52,51,40,41,53,40,53,52,41,42,54,41,54,53,42,43,55,42,55,54,43,44,56,43,56,55,44,45,57,44,57,56,45,46,58,45,58,57,46,47,59,46,59,58,59,48,49,49,50,51,51,52,53,53,54,55,55,56,57,57,58,59,59,49,51,51,53,55,55,57,59,51,55,59]],[0xfe2029,[0,-260,159,0,-225,163,-79,-260,138,-81,-225,141,-138,-260,80,-141,-225,82,-159,-260,0,-163,-225,0,-138,-260,-79,-141,-225,-81,-80,-260,-138,-82,-225,-141,0,-260,-159,0,-225,-163,79,-260,-138,81,-225,-141,138,-260,-80,141,-225,-82,159,-260,0,163,-225,0,138,-260,79,141,-225,81,80,-260,138,82,-225,141],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]],[0xfe2029,[0,-201,159,0,-166,163,-79,-201,138,-81,-166,141,-138,-201,80,-141,-166,82,-159,-201,0,-163,-166,0,-138,-201,-79,-141,-166,-81,-80,-201,-138,-82,-166,-141,0,-201,-159,0,-166,-163,79,-201,-138,81,-166,-141,138,-201,-80,141,-166,-82,159,-201,0,163,-166,0,138,-201,79,141,-166,81,80,-201,138,82,-166,141],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]]],shin:[[1712178,[0,-571,87,42,-571,75,72,-571,44,83,-571,0,72,-571,-44,42,-571,-75,0,-571,-87,-42,-571,-75,-72,-571,-44,-83,-571,0,-72,-571,44,-42,-571,75,0,-357,106,47,-357,92,81,-357,53,94,-357,0,81,-357,-53,47,-357,-92,0,-357,-106,-47,-357,-92,-81,-357,-53,-94,-357,0,-81,-357,53,-47,-357,92,0,-202,123,60,-202,107,103,-202,62,119,-202,0,103,-202,-62,60,-202,-107,0,-202,-123,-60,-202,-107,-103,-202,-62,-119,-202,0,-103,-202,62,-60,-202,107,0,-117,118,55,-117,102,95,-117,59,110,-117,0,95,-117,-59,55,-117,-102,0,-117,-118,-55,-117,-102,-95,-117,-59,-110,-117,0,-95,-117,59,-55,-117,102,0,4,106,56,4,92,96,4,53,111,4,0,96,4,-53,56,4,-92,0,4,-106,-56,4,-92,-96,4,-53,-111,4,0,-96,4,53,-56,4,92,0,85,76,34,85,66,59,85,38,68,85,0,59,85,-38,34,85,-66,0,85,-76,-34,85,-66,-59,85,-38,-68,85,0,-59,85,38,-34,85,66],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,48,47,48,59,36,37,49,36,49,48,37,38,50,37,50,49,38,39,51,38,51,50,39,40,52,39,52,51,40,41,53,40,53,52,41,42,54,41,54,53,42,43,55,42,55,54,43,44,56,43,56,55,44,45,57,44,57,56,45,46,58,45,58,57,46,47,59,46,59,58,59,48,60,59,60,71,48,49,61,48,61,60,49,50,62,49,62,61,50,51,63,50,63,62,51,52,64,51,64,63,52,53,65,52,65,64,53,54,66,53,66,65,54,55,67,54,67,66,55,56,68,55,68,67,56,57,69,56,69,68,57,58,70,57,70,69,58,59,71,58,71,70,71,60,61,61,62,63,63,64,65,65,66,67,67,68,69,69,70,71,71,61,63,63,65,67,67,69,71,63,67,71]],[0xfe2029,[0,-542,95,0,-232,128,-47,-542,82,-64,-232,111,-82,-542,48,-111,-232,64,-95,-542,0,-128,-232,0,-82,-542,-47,-111,-232,-64,-48,-542,-82,-64,-232,-111,0,-542,-95,0,-232,-128,47,-542,-82,64,-232,-111,82,-542,-48,111,-232,-64,95,-542,0,128,-232,0,82,-542,47,111,-232,64,48,-542,82,64,-232,111],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]],[0xf6f5ec,[0,-266,135,0,-243,138,-67,-266,117,-69,-243,120,-117,-266,68,-120,-243,69,-135,-266,0,-138,-243,0,-117,-266,-67,-120,-243,-69,-68,-266,-117,-69,-243,-120,0,-266,-135,0,-243,-138,67,-266,-117,69,-243,-120,117,-266,-68,120,-243,-69,135,-266,0,138,-243,0,117,-266,67,120,-243,69,68,-266,117,69,-243,120],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]],[0xf6f5ec,[0,-314,130,0,-291,133,-65,-314,112,-66,-291,115,-112,-314,65,-115,-291,66,-130,-314,0,-133,-291,0,-112,-314,-65,-115,-291,-66,-65,-314,-112,-66,-291,-115,0,-314,-130,0,-291,-133,65,-314,-112,66,-291,-115,112,-314,-65,115,-291,-66,130,-314,0,133,-291,0,112,-314,65,115,-291,66,65,-314,112,66,-291,115],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]],[0xf6f5ec,[0,-465,113,0,-442,116,-56,-465,98,-58,-442,100,-98,-465,56,-100,-442,58,-113,-465,0,-116,-442,0,-98,-465,-56,-100,-442,-58,-56,-465,-98,-58,-442,-100,0,-465,-113,0,-442,-116,56,-465,-98,58,-442,-100,98,-465,-56,100,-442,-58,113,-465,0,116,-442,0,98,-465,56,100,-442,58,56,-465,98,58,-442,100],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]]],shoe:[[1052443,[144,-68,110,194,-52,64,213,-46,0,194,-52,-64,144,-68,-110,186,-82,110,268,-76,64,298,-74,0,268,-76,-64,186,-82,-110,186,-100,110,268,-106,64,298,-108,0,268,-106,-64,186,-100,-110,144,-114,110,194,-130,64,213,-136,0,194,-130,-64,144,-114,-110,75,-119,110,75,-139,64,75,-147,0,75,-139,-64,75,-119,-110,6,-114,110,-44,-130,64,-63,-136,0,-44,-130,-64,6,-114,-110,75,-91,127,-36,-100,110,-118,-106,64,-148,-108,0,-118,-106,-64,-36,-100,-110,75,-91,-127,-36,-82,110,-118,-76,64,-148,-74,0,-118,-76,-64,-36,-82,-110,6,-68,110,-44,-52,64,-63,-46,0,-44,-52,-64,6,-68,-110,75,-63,110,75,-43,64,75,-35,0,75,-43,-64,75,-63,-110],[36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47]],[0xf6f5ec,[134,-22,103,181,0,60,198,8,0,181,0,-60,134,-22,-103,174,-41,103,250,-32,60,277,-29,0,250,-32,-60,174,-41,-103,174,-63,103,250,-72,60,277,-75,0,250,-72,-60,174,-63,-103,134,-82,103,181,-104,60,198,-112,0,181,-104,-60,134,-82,-103,70,-89,103,70,-116,60,70,-126,0,70,-116,-60,70,-89,-103,6,-82,103,-41,-104,60,-58,-112,0,-41,-104,-60,6,-82,-103,70,-52,119,-34,-63,103,-110,-72,60,-137,-75,0,-110,-72,-60,-34,-63,-103,70,-52,-119,-34,-41,103,-110,-32,60,-137,-29,0,-110,-32,-60,-34,-41,-103,6,-22,103,-41,0,60,-58,8,0,-41,0,-60,6,-22,-103,70,-15,103,70,12,60,70,22,0,70,12,-60,70,-15,-103],[36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47]],[0xfe2029,[36,47,94,61,77,54,70,89,0,61,77,-54,36,47,-94,57,22,94,98,33,54,113,38,0,98,33,-54,57,22,-94,57,-10,94,98,-21,54,113,-26,0,98,-21,-54,57,-10,-94,36,-35,94,61,-65,54,70,-77,0,61,-65,-54,36,-35,-94,1,-45,94,1,-82,54,1,-96,0,1,-82,-54,1,-45,-94,-34,-35,94,-59,-65,54,-68,-77,0,-59,-65,-54,-34,-35,-94,1,6,108,-55,-10,94,-96,-21,54,-111,-26,0,-96,-21,-54,-55,-10,-94,1,6,-108,-55,22,94,-96,33,54,-111,38,0,-96,33,-54,-55,22,-94,-34,47,94,-59,77,54,-68,89,0,-59,77,-54,-34,47,-94,1,57,94,1,94,54,1,108,0,1,94,-54,1,57,-94],[49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51]],[1052443,[51,-11,-96,51,-11,96,44,-8,-96,44,-8,96,41,-1,-96,41,-1,96,44,6,-96,44,6,96,51,9,-96,51,9,96,58,6,-96,58,6,96,61,-1,-96,61,-1,96,58,-8,-96,58,-8,96],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[1052443,[89,-14,-96,89,-14,96,82,-11,-96,82,-11,96,79,-4,-96,79,-4,96,82,3,-96,82,3,96,89,6,-96,89,6,96,96,3,-96,96,3,96,99,-4,-96,99,-4,96,96,-11,-96,96,-11,96],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[1052443,[127,-17,-96,127,-17,96,120,-14,-96,120,-14,96,117,-7,-96,117,-7,96,120,0,-96,120,0,96,127,3,-96,127,3,96,134,0,-96,134,0,96,137,-7,-96,137,-7,96,134,-14,-96,134,-14,96],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]]]},6:{head:[[9983027,[0,0,125,21,0,121,38,0,108,50,0,89,54,0,66,50,0,43,38,0,24,21,0,11,0,0,7,-21,0,11,-38,0,24,-50,0,43,-54,0,66,-50,0,89,-38,0,108,-21,0,121,0,51,146,47,51,137,86,51,112,113,51,74,122,51,29,113,51,-16,86,51,-54,47,51,-79,0,51,-88,-47,51,-79,-86,51,-54,-113,51,-16,-122,51,29,-113,51,74,-86,51,112,-47,51,137,0,127,157,59,127,145,108,127,111,141,127,60,153,127,0,141,127,-60,108,127,-111,59,127,-145,0,127,-157,-59,127,-145,-108,127,-111,-141,127,-60,-153,127,0,-141,127,60,-108,127,111,-59,127,145,0,222,157,57,222,145,106,222,111,139,222,60,150,222,0,139,222,-60,106,222,-111,57,222,-145,0,222,-157,-57,222,-145,-106,222,-111,-139,222,-60,-150,222,0,-139,222,60,-106,222,111,-57,222,145,0,285,105,39,285,96,73,285,70,95,285,32,103,285,-13,95,285,-58,73,285,-96,39,285,-122,0,285,-131,-39,285,-122,-73,285,-96,-95,285,-58,-103,285,-13,-95,285,32,-73,285,70,-39,285,96,0,314,34,18,314,30,34,314,20,44,314,4,48,314,-15,44,314,-34,34,314,-50,18,314,-60,0,314,-64,-18,314,-60,-34,314,-50,-44,314,-34,-48,314,-15,-44,314,4,-34,314,20,-18,314,30],[1,0,15,15,14,13,13,12,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,15,13,13,11,9,9,7,5,5,3,1,1,13,9,9,5,1,15,0,16,15,16,31,0,1,17,0,17,16,1,2,18,1,18,17,2,3,19,2,19,18,3,4,20,3,20,19,4,5,21,4,21,20,5,6,22,5,22,21,6,7,23,6,23,22,7,8,24,7,24,23,8,9,25,8,25,24,9,10,26,9,26,25,10,11,27,10,27,26,11,12,28,11,28,27,12,13,29,12,29,28,13,14,30,13,30,29,14,15,31,14,31,30,31,16,32,31,32,47,16,17,33,16,33,32,17,18,34,17,34,33,18,19,35,18,35,34,19,20,36,19,36,35,20,21,37,20,37,36,21,22,38,21,38,37,22,23,39,22,39,38,23,24,40,23,40,39,24,25,41,24,41,40,25,26,42,25,42,41,26,27,43,26,43,42,27,28,44,27,44,43,28,29,45,28,45,44,29,30,46,29,46,45,30,31,47,30,47,46,47,32,48,47,48,63,32,33,49,32,49,48,33,34,50,33,50,49,34,35,51,34,51,50,35,36,52,35,52,51,36,37,53,36,53,52,37,38,54,37,54,53,38,39,55,38,55,54,39,40,56,39,56,55,40,41,57,40,57,56,41,42,58,41,58,57,42,43,59,42,59,58,43,44,60,43,60,59,44,45,61,44,61,60,45,46,62,45,62,61,46,47,63,46,63,62,63,48,64,63,64,79,48,49,65,48,65,64,49,50,66,49,66,65,50,51,67,50,67,66,51,52,68,51,68,67,52,53,69,52,69,68,53,54,70,53,70,69,54,55,71,54,71,70,55,56,72,55,72,71,56,57,73,56,73,72,57,58,74,57,74,73,58,59,75,58,75,74,59,60,76,59,76,75,60,61,77,60,77,76,61,62,78,61,78,77,62,63,79,62,79,78,79,64,80,79,80,95,64,65,81,64,81,80,65,66,82,65,82,81,66,67,83,66,83,82,67,68,84,67,84,83,68,69,85,68,85,84,69,70,86,69,86,85,70,71,87,70,87,86,71,72,88,71,88,87,72,73,89,72,89,88,73,74,90,73,90,89,74,75,91,74,91,90,75,76,92,75,92,91,76,77,93,76,93,92,77,78,94,77,94,93,78,79,95,78,95,94,95,80,81,81,82,83,83,84,85,85,86,87,87,88,89,89,90,91,91,92,93,93,94,95,95,81,83,83,85,87,87,89,91,91,93,95,95,83,87,87,91,95]],[9983027,[8,120,183,13,129,170,15,132,151,13,129,132,8,120,119,12,112,183,21,115,170,25,117,151,21,115,132,12,112,119,12,102,183,21,99,170,25,97,151,21,99,132,12,102,119,8,94,183,13,85,170,15,82,151,13,85,132,8,94,119,0,92,183,0,80,170,0,76,151,0,80,132,0,92,119,-8,94,183,-13,85,170,-15,82,151,-13,85,132,-8,94,119,0,107,188,-12,102,183,-21,99,170,-25,97,151,-21,99,132,-12,102,119,0,107,114,-12,112,183,-21,115,170,-25,117,151,-21,115,132,-12,112,119,-8,120,183,-13,129,170,-15,132,151,-13,129,132,-8,120,119,0,122,183,0,134,170,0,138,151,0,134,132,0,122,119],[49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51]],[4530457,[15,61,150,25,63,148,29,64,144,25,63,140,15,61,138,24,59,150,41,60,148,48,60,144,41,60,140,24,59,138,24,57,150,41,56,148,48,56,144,41,56,140,24,57,138,15,55,150,25,53,148,29,52,144,25,53,140,15,55,138,0,54,150,0,52,148,0,51,144,0,52,140,0,54,138,-15,55,150,-25,53,148,-29,52,144,-25,53,140,-15,55,138,0,58,151,-24,57,150,-41,56,148,-48,56,144,-41,56,140,-24,57,138,0,58,137,-24,59,150,-41,60,148,-48,60,144,-41,60,140,-24,59,138,-15,61,150,-25,63,148,-29,64,144,-25,63,140,-15,61,138,0,62,150,0,64,148,0,65,144,0,64,140,0,62,138],[51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,18,17,22,18,22,23,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,21,20,25,21,25,26,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48]],[9983027,[-134,140,11,-128,153,0,-126,158,-15,-128,153,-30,-134,140,-41,-129,128,11,-119,133,0,-115,135,-15,-119,133,-30,-129,128,-41,-129,114,11,-119,109,0,-115,107,-15,-119,109,-30,-129,114,-41,-134,102,11,-128,89,0,-126,84,-15,-128,89,-30,-134,102,-41,-143,98,11,-143,81,0,-143,75,-15,-143,81,-30,-143,98,-41,-152,102,11,-158,89,0,-160,84,-15,-158,89,-30,-152,102,-41,-143,121,15,-157,114,11,-167,109,0,-171,107,-15,-167,109,-30,-157,114,-41,-143,121,-45,-157,128,11,-167,133,0,-171,135,-15,-167,133,-30,-157,128,-41,-152,140,11,-158,153,0,-160,158,-15,-158,153,-30,-152,140,-41,-143,144,11,-143,161,0,-143,167,-15,-143,161,-30,-143,144,-41],[51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48]],[4530457,[-149,135,8,-145,143,0,-143,146,-10,-145,143,-20,-149,135,-28,-145,128,8,-139,131,0,-136,132,-10,-139,131,-20,-145,128,-28,-145,120,8,-139,117,0,-136,116,-10,-139,117,-20,-145,120,-28,-149,113,8,-145,105,0,-143,102,-10,-145,105,-20,-149,113,-28,-155,110,8,-155,101,0,-155,97,-10,-155,101,-20,-155,110,-28,-161,113,8,-165,105,0,-167,102,-10,-165,105,-20,-161,113,-28,-155,124,11,-165,120,8,-171,117,0,-174,116,-10,-171,117,-20,-165,120,-28,-155,124,-31,-165,128,8,-171,131,0,-174,132,-10,-171,131,-20,-165,128,-28,-161,135,8,-165,143,0,-167,146,-10,-165,143,-20,-161,135,-28,-155,138,8,-155,147,0,-155,151,-10,-155,147,-20,-155,138,-28],[48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50]],[0xffbf27,[-166,106,0,-166,78,2,-159,106,-3,-159,78,-1,-156,105,-10,-156,77,-8,-159,104,-17,-159,76,-15,-166,104,-20,-166,76,-18,-173,104,-17,-173,76,-15,-176,105,-10,-176,77,-8,-173,106,-3,-173,78,-1],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[1052443,[-50,157,153,-38,162,147,-34,164,139,-38,162,131,-50,157,125,-42,150,153,-25,149,147,-19,149,139,-25,149,131,-42,150,125,-44,143,153,-28,137,147,-22,135,139,-28,137,131,-44,143,125,-54,139,153,-45,130,147,-41,127,139,-45,130,131,-54,139,125,-68,140,153,-70,131,147,-70,128,139,-70,131,131,-68,140,125,-82,145,153,-94,140,147,-98,138,139,-94,140,131,-82,145,125,-66,151,155,-90,152,153,-107,153,147,-113,153,139,-107,153,131,-90,152,125,-66,151,123,-88,159,153,-104,165,147,-110,167,139,-104,165,131,-88,159,125,-78,163,153,-87,172,147,-91,175,139,-87,172,131,-78,163,125,-64,162,153,-62,171,147,-62,174,139,-62,171,131,-64,162,125],[47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49]],[0xf6f5ec,[-53,154,156,-43,157,150,-39,158,142,-43,157,134,-53,154,128,-46,149,156,-31,148,150,-26,147,142,-31,148,134,-46,149,128,-47,144,156,-33,139,150,-28,138,142,-33,139,134,-47,144,128,-55,141,156,-47,135,150,-44,133,142,-47,135,134,-55,141,128,-68,142,156,-69,136,150,-69,134,142,-69,136,134,-68,142,128,-79,146,156,-89,143,150,-93,142,142,-89,143,134,-79,146,128,-66,150,158,-86,151,156,-101,152,150,-106,153,142,-101,152,134,-86,151,128,-66,150,126,-85,156,156,-99,161,150,-104,162,142,-99,161,134,-85,156,128,-77,159,156,-85,165,150,-88,167,142,-85,165,134,-77,159,128,-64,158,156,-63,164,150,-63,166,142,-63,164,134,-64,158,128],[49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51]],[1052443,[-52,155,167,-49,159,161,-47,160,153,-49,159,145,-52,155,139,-50,151,167,-46,152,161,-44,152,153,-46,152,145,-50,151,139,-51,147,167,-47,144,161,-46,143,153,-47,144,145,-51,147,139,-54,143,167,-52,138,161,-52,137,153,-52,138,145,-54,143,139,-58,143,167,-59,137,161,-60,135,153,-59,137,145,-58,143,139,-62,145,167,-65,141,161,-67,140,153,-65,141,145,-62,145,139,-57,150,169,-64,149,167,-68,148,161,-70,148,153,-68,148,145,-64,149,139,-57,150,137,-63,153,167,-67,156,161,-68,157,153,-67,156,145,-63,153,139,-60,157,167,-62,162,161,-62,163,153,-62,162,145,-60,157,139,-56,157,167,-55,163,161,-54,165,153,-55,163,145,-56,157,139],[51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48]],[1052443,[-24,167,175,-117,197,123,-26,157,171,-118,191,121,-23,153,163,-116,188,116,-18,155,155,-113,190,111,-14,163,151,-111,195,109,-12,173,155,-110,201,111,-15,177,163,-112,204,116,-20,175,171,-115,202,121],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[9983027,[152,140,11,158,153,0,160,158,-15,158,153,-30,152,140,-41,157,128,11,167,133,0,171,135,-15,167,133,-30,157,128,-41,157,114,11,167,109,0,171,107,-15,167,109,-30,157,114,-41,152,102,11,158,89,0,160,84,-15,158,89,-30,152,102,-41,143,98,11,143,81,0,143,75,-15,143,81,-30,143,98,-41,134,102,11,128,89,0,126,84,-15,128,89,-30,134,102,-41,143,121,15,129,114,11,119,109,0,115,107,-15,119,109,-30,129,114,-41,143,121,-45,129,128,11,119,133,0,115,135,-15,119,133,-30,129,128,-41,134,140,11,128,153,0,126,158,-15,128,153,-30,134,140,-41,143,144,11,143,161,0,143,167,-15,143,161,-30,143,144,-41],[36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47]],[4530457,[161,135,8,165,143,0,167,146,-10,165,143,-20,161,135,-28,165,128,8,171,131,0,174,132,-10,171,131,-20,165,128,-28,165,120,8,171,117,0,174,116,-10,171,117,-20,165,120,-28,161,113,8,165,105,0,167,102,-10,165,105,-20,161,113,-28,155,110,8,155,101,0,155,97,-10,155,101,-20,155,110,-28,149,113,8,145,105,0,143,102,-10,145,105,-20,149,113,-28,155,124,11,145,120,8,139,117,0,136,116,-10,139,117,-20,145,120,-28,155,124,-31,145,128,8,139,131,0,136,132,-10,139,131,-20,145,128,-28,149,135,8,145,143,0,143,146,-10,145,143,-20,149,135,-28,155,138,8,155,147,0,155,151,-10,155,147,-20,155,138,-28],[36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47]],[0xffbf27,[166,106,0,166,78,2,173,106,-3,173,78,-1,176,105,-10,176,77,-8,173,104,-17,173,76,-15,166,104,-20,166,76,-18,159,104,-17,159,76,-15,156,105,-10,156,77,-8,159,106,-3,159,78,-1],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[1052443,[78,163,153,87,172,147,91,175,139,87,172,131,78,163,125,88,159,153,104,165,147,110,167,139,104,165,131,88,159,125,90,152,153,107,153,147,113,153,139,107,153,131,90,152,125,82,145,153,94,140,147,98,138,139,94,140,131,82,145,125,68,140,153,70,131,147,70,128,139,70,131,131,68,140,125,54,139,153,45,130,147,41,127,139,45,130,131,54,139,125,66,151,155,44,143,153,28,137,147,22,135,139,28,137,131,44,143,125,66,151,123,42,150,153,25,149,147,19,149,139,25,149,131,42,150,125,50,157,153,38,162,147,34,164,139,38,162,131,50,157,125,64,162,153,62,171,147,62,174,139,62,171,131,64,162,125],[51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48]],[0xf6f5ec,[77,159,156,85,165,150,88,167,142,85,165,134,77,159,128,85,156,156,99,161,150,104,162,142,99,161,134,85,156,128,86,151,156,101,152,150,106,153,142,101,152,134,86,151,128,79,146,156,89,143,150,93,142,142,89,143,134,79,146,128,68,142,156,69,136,150,69,134,142,69,136,134,68,142,128,55,141,156,47,135,150,44,133,142,47,135,134,55,141,128,66,150,158,47,144,156,33,139,150,28,138,142,33,139,134,47,144,128,66,150,126,46,149,156,31,148,150,26,147,142,31,148,134,46,149,128,53,154,156,43,157,150,39,158,142,43,157,134,53,154,128,64,158,156,63,164,150,63,166,142,63,164,134,64,158,128],[51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48]],[1052443,[60,157,167,62,162,161,62,163,153,62,162,145,60,157,139,63,153,167,67,156,161,68,157,153,67,156,145,63,153,139,64,149,167,68,148,161,70,148,153,68,148,145,64,149,139,62,145,167,65,141,161,67,140,153,65,141,145,62,145,139,58,143,167,59,137,161,60,135,153,59,137,145,58,143,139,54,143,167,52,138,161,52,137,153,52,138,145,54,143,139,57,150,169,51,147,167,47,144,161,46,143,153,47,144,145,51,147,139,57,150,137,50,151,167,46,152,161,44,152,153,46,152,145,50,151,139,52,155,167,49,159,161,47,160,153,49,159,145,52,155,139,56,157,167,55,163,161,54,165,153,55,163,145,56,157,139],[36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47]],[1052443,[24,167,175,117,197,123,20,175,171,115,202,121,15,177,163,112,204,116,12,173,155,110,201,111,14,163,151,111,195,109,18,155,155,113,190,111,23,153,163,116,188,116,26,157,171,118,191,121],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[1052443,[0,-11,134,38,-11,125,65,-11,99,75,-11,64,65,-11,29,38,-11,3,0,-11,-6,-38,-11,3,-65,-11,29,-75,-11,64,-65,-11,99,-38,-11,125,0,16,141,52,16,129,90,16,97,104,16,53,90,16,9,52,16,-23,0,16,-35,-52,16,-23,-90,16,9,-104,16,53,-90,16,97,-52,16,129,0,46,146,64,46,133,112,46,96,129,46,47,112,46,-2,64,46,-39,0,46,-52,-64,46,-39,-112,46,-2,-129,46,47,-112,46,96,-64,46,133],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,25,25,26,27,27,28,29,29,30,31,31,32,33,33,34,35,35,25,27,27,29,31,31,33,35,27,31,35]],[1052443,[-93,41,113,-137,133,41,-124,20,98,-150,124,35,-132,1,64,-153,117,21,-112,-4,30,-145,115,7,-77,7,15,-131,119,1,-46,28,30,-118,128,7,-38,47,64,-115,135,21,-58,52,98,-123,137,35],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]],[1052443,[-71,57,146,-3,72,165,-71,65,143,-4,82,161,-70,69,135,-3,86,152,-68,66,127,0,82,143,-65,59,124,3,74,139,-65,51,127,4,64,143,-66,47,135,3,60,152,-68,50,143,0,64,161],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[1052443,[93,41,113,137,133,41,58,52,98,123,137,35,38,47,64,115,135,21,46,28,30,118,128,7,77,7,15,131,119,1,112,-4,30,145,115,7,132,1,64,153,117,21,124,20,98,150,124,35],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]],[1052443,[71,57,146,3,72,165,68,50,143,0,64,161,66,47,135,-3,60,152,65,51,127,-4,64,143,65,59,124,-3,74,139,68,66,127,0,82,143,70,69,135,3,86,152,71,65,143,4,82,161],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]]],torso:[[9983027,[0,722,117,0,990,124,-83,726,83,-68,993,96,-118,735,0,-96,1e3,29,-83,744,-83,-68,1007,-38,0,748,-117,0,1010,-66,83,744,-83,68,1007,-38,118,735,0,96,1e3,29,83,726,83,68,993,96],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[1332713,[0,-41,184,122,-41,159,212,-41,92,245,-41,0,212,-41,-92,122,-41,-159,0,-41,-184,-122,-41,-159,-212,-41,-92,-245,-41,0,-212,-41,92,-122,-41,159,0,128,164,107,128,142,185,128,82,214,128,0,185,128,-82,107,128,-142,0,128,-164,-107,128,-142,-185,128,-82,-214,128,0,-185,128,82,-107,128,142,0,267,152,110,267,132,190,267,76,219,267,0,190,267,-76,110,267,-132,0,267,-152,-110,267,-132,-190,267,-76,-219,267,0,-190,267,76,-110,267,132,0,445,181,138,445,157,238,445,90,275,445,0,238,445,-90,138,445,-157,0,445,-181,-138,445,-157,-238,445,-90,-275,445,0,-238,445,90,-138,445,157,0,567,213,167,567,184,289,567,106,334,567,0,289,567,-106,167,567,-184,0,567,-213,-167,567,-184,-289,567,-106,-334,567,0,-289,567,106,-167,567,184,0,687,174,172,687,151,297,687,87,343,687,0,297,687,-87,172,687,-151,0,687,-174,-172,687,-151,-297,687,-87,-343,687,0,-297,687,87,-172,687,151,0,771,129,114,771,112,197,771,64,227,771,0,197,771,-64,114,771,-112,0,771,-129,-114,771,-112,-197,771,-64,-227,771,0,-197,771,64,-114,771,112,0,822,106,62,822,92,108,822,53,125,822,0,108,822,-53,62,822,-92,0,822,-106,-62,822,-92,-108,822,-53,-125,822,0,-108,822,53,-62,822,92],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,48,47,48,59,36,37,49,36,49,48,37,38,50,37,50,49,38,39,51,38,51,50,39,40,52,39,52,51,40,41,53,40,53,52,41,42,54,41,54,53,42,43,55,42,55,54,43,44,56,43,56,55,44,45,57,44,57,56,45,46,58,45,58,57,46,47,59,46,59,58,59,48,60,59,60,71,48,49,61,48,61,60,49,50,62,49,62,61,50,51,63,50,63,62,51,52,64,51,64,63,52,53,65,52,65,64,53,54,66,53,66,65,54,55,67,54,67,66,55,56,68,55,68,67,56,57,69,56,69,68,57,58,70,57,70,69,58,59,71,58,71,70,71,60,72,71,72,83,60,61,73,60,73,72,61,62,74,61,74,73,62,63,75,62,75,74,63,64,76,63,76,75,64,65,77,64,77,76,65,66,78,65,78,77,66,67,79,66,79,78,67,68,80,67,80,79,68,69,81,68,81,80,69,70,82,69,82,81,70,71,83,70,83,82,83,72,84,83,84,95,72,73,85,72,85,84,73,74,86,73,86,85,74,75,87,74,87,86,75,76,88,75,88,87,76,77,89,76,89,88,77,78,90,77,90,89,78,79,91,78,91,90,79,80,92,79,92,91,80,81,93,80,93,92,81,82,94,81,94,93,82,83,95,82,95,94,95,84,85,85,86,87,87,88,89,89,90,91,91,92,93,93,94,95,95,85,87,87,89,91,91,93,95,87,91,95]],[9983027,[-154,718,95,-378,672,144,-140,652,67,-358,572,102,-135,625,0,-349,531,0,-140,652,-67,-358,572,-102,-154,718,-95,-378,672,-144,-168,784,-67,-398,772,-102,-173,811,0,-407,813,0,-168,784,67,-398,772,102],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]],[0xffbf27,[-116,790,106,-4,591,217,-104,794,101,8,595,212,-96,792,90,16,593,201,-98,784,79,14,585,190,-108,776,74,4,577,185,-120,772,79,-8,573,190,-128,774,90,-16,575,201,-126,782,101,-14,583,212],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xf6f5ec,[-200,699,144,-67,518,216,-190,704,139,-63,520,214,-183,704,128,-60,520,209,-185,698,117,-61,518,204,-194,689,112,-65,514,202,-204,684,117,-69,512,204,-211,684,128,-72,512,209,-209,690,139,-71,514,214],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[1060232,[-164,236,120,-263,441,76,-184,225,110,-275,435,70,-192,218,87,-279,431,57,-182,219,64,-273,432,44,-160,228,54,-261,437,38,-140,239,64,-249,443,44,-132,246,87,-245,447,57,-142,245,110,-251,446,70],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]],[9983027,[154,718,95,378,672,144,168,784,67,398,772,102,173,811,0,407,813,0,168,784,-67,398,772,-102,154,718,-95,378,672,-144,140,652,-67,358,572,-102,135,625,0,349,531,0,140,652,67,358,572,102],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]],[0xffbf27,[116,790,106,4,591,217,126,782,101,14,583,212,128,774,90,16,575,201,120,772,79,8,573,190,108,776,74,-4,577,185,98,784,79,-14,585,190,96,792,90,-16,593,201,104,794,101,-8,595,212],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xf6f5ec,[200,699,144,67,518,216,209,690,139,71,514,214,211,684,128,72,512,209,204,684,117,69,512,204,194,689,112,65,514,202,185,698,117,61,518,204,183,704,128,60,520,209,190,704,139,63,520,214],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[1060232,[164,236,120,263,441,76,142,245,110,251,446,70,132,246,87,245,447,57,140,239,64,249,443,44,160,228,54,261,437,38,182,219,64,273,432,44,192,218,87,279,431,57,184,225,110,275,435,70],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]]],hip:[[1712178,[0,-141,114,80,-141,99,139,-141,57,160,-141,0,139,-141,-57,80,-141,-99,0,-141,-114,-80,-141,-99,-139,-141,-57,-160,-141,0,-139,-141,57,-80,-141,99,0,-47,172,138,-47,149,239,-47,86,276,-47,0,239,-47,-86,138,-47,-149,0,-47,-172,-138,-47,-149,-239,-47,-86,-276,-47,0,-239,-47,86,-138,-47,149,0,101,168,106,101,145,184,101,84,213,101,0,184,101,-84,106,101,-145,0,101,-168,-106,101,-145,-184,101,-84,-213,101,0,-184,101,84,-106,101,145],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,25,25,26,27,27,28,29,29,30,31,31,32,33,33,34,35,35,25,27,27,29,31,31,33,35,27,31,35]],[0xffbf27,[0,22,237,0,132,228,-103,22,214,-99,132,205,-185,22,148,-178,132,142,-231,22,53,-222,132,51,-231,22,-53,-222,132,-51,-185,22,-148,-178,132,-142,-103,22,-214,-99,132,-205,0,22,-237,0,132,-228,103,22,-214,99,132,-205,185,22,-148,178,132,-142,231,22,-53,222,132,-51,231,22,53,222,132,51,185,22,148,178,132,142,103,22,214,99,132,205],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,20,21,23,20,23,22,22,23,25,22,25,24,5,3,1,1,27,25,25,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,25,25,21,17,17,13,9,9,5,25,25,17,9,24,25,27,24,27,26,26,27,1,26,1,0,26,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,24,26,26,2,6,6,10,14,14,18,22,22,26,6,6,14,22]],[1060232,[0,65,240,0,83,238,-104,65,216,-103,83,214,-188,65,150,-186,83,148,-234,65,53,-232,83,53,-234,65,-53,-232,83,-53,-188,65,-150,-186,83,-148,-104,65,-216,-103,83,-214,0,65,-240,0,83,-238,104,65,-216,103,83,-214,188,65,-150,186,83,-148,234,65,-53,232,83,-53,234,65,53,232,83,53,188,65,150,186,83,148,104,65,216,103,83,214],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,12,14,15,12,15,13,14,16,17,14,17,15,16,18,19,16,19,17,18,20,21,18,21,19,20,22,23,20,23,21,22,24,25,22,25,23,1,3,5,5,7,9,9,11,13,13,15,17,17,19,21,21,23,25,25,27,1,1,5,9,9,13,17,17,21,25,25,1,9,9,17,25,24,26,27,24,27,25,26,0,1,26,1,27,2,0,26,26,24,22,22,20,18,18,16,14,14,12,10,10,8,6,6,4,2,2,26,22,22,18,14,14,10,6,6,2,22,22,14,6]],[0xf6f5ec,[25,104,235,43,118,228,49,122,219,43,118,210,25,104,203,40,93,235,69,98,228,80,100,219,69,98,210,40,93,203,40,79,235,69,74,228,80,72,219,69,74,210,40,79,203,25,68,235,43,54,228,49,50,219,43,54,210,25,68,203,0,64,235,0,47,228,0,41,219,0,47,210,0,64,203,-25,68,235,-43,54,228,-49,50,219,-43,54,210,-25,68,203,0,86,237,-40,79,235,-69,74,228,-80,72,219,-69,74,210,-40,79,203,0,86,201,-40,93,235,-69,98,228,-80,100,219,-69,98,210,-40,93,203,-25,104,235,-43,118,228,-49,122,219,-43,118,210,-25,104,203,0,108,235,0,125,228,0,131,219,0,125,210,0,108,203],[47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49]]],arm:[[9983027,[0,-521,81,40,-521,70,70,-521,40,81,-521,0,70,-521,-40,40,-521,-70,0,-521,-81,-40,-521,-70,-70,-521,-40,-81,-521,0,-70,-521,40,-40,-521,70,0,-430,107,52,-430,93,89,-430,54,103,-430,0,89,-430,-54,52,-430,-93,0,-430,-107,-52,-430,-93,-89,-430,-54,-103,-430,0,-89,-430,54,-52,-430,93,0,-315,117,60,-315,101,105,-315,58,121,-315,0,105,-315,-58,60,-315,-101,0,-315,-117,-60,-315,-101,-105,-315,-58,-121,-315,0,-105,-315,58,-60,-315,101,0,-237,149,76,-237,129,132,-237,74,152,-237,0,132,-237,-74,76,-237,-129,0,-237,-149,-76,-237,-129,-132,-237,-74,-152,-237,0,-132,-237,74,-76,-237,129,0,-146,145,80,-146,126,138,-146,72,159,-146,0,138,-146,-72,80,-146,-126,0,-146,-145,-80,-146,-126,-138,-146,-72,-159,-146,0,-138,-146,72,-80,-146,126,0,1,158,77,1,137,133,1,79,154,1,0,133,1,-79,77,1,-137,0,1,-158,-77,1,-137,-133,1,-79,-154,1,0,-133,1,79,-77,1,137,0,109,108,48,109,94,84,109,54,97,109,0,84,109,-54,48,109,-94,0,109,-108,-48,109,-94,-84,109,-54,-97,109,0,-84,109,54,-48,109,94,0,145,40,20,145,35,36,145,20,41,145,0,36,145,-20,20,145,-35,0,145,-40,-20,145,-35,-36,145,-20,-41,145,0,-36,145,20,-20,145,35],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,48,47,48,59,36,37,49,36,49,48,37,38,50,37,50,49,38,39,51,38,51,50,39,40,52,39,52,51,40,41,53,40,53,52,41,42,54,41,54,53,42,43,55,42,55,54,43,44,56,43,56,55,44,45,57,44,57,56,45,46,58,45,58,57,46,47,59,46,59,58,59,48,60,59,60,71,48,49,61,48,61,60,49,50,62,49,62,61,50,51,63,50,63,62,51,52,64,51,64,63,52,53,65,52,65,64,53,54,66,53,66,65,54,55,67,54,67,66,55,56,68,55,68,67,56,57,69,56,69,68,57,58,70,57,70,69,58,59,71,58,71,70,71,60,72,71,72,83,60,61,73,60,73,72,61,62,74,61,74,73,62,63,75,62,75,74,63,64,76,63,76,75,64,65,77,64,77,76,65,66,78,65,78,77,66,67,79,66,79,78,67,68,80,67,80,79,68,69,81,68,81,80,69,70,82,69,82,81,70,71,83,70,83,82,83,72,84,83,84,95,72,73,85,72,85,84,73,74,86,73,86,85,74,75,87,74,87,86,75,76,88,75,88,87,76,77,89,76,89,88,77,78,90,77,90,89,78,79,91,78,91,90,79,80,92,79,92,91,80,81,93,80,93,92,81,82,94,81,94,93,82,83,95,82,95,94,95,84,85,85,86,87,87,88,89,89,90,91,91,92,93,93,94,95,95,85,87,87,89,91,91,93,95,87,91,95]]],forearm:[[9983027,[0,-452,75,36,-452,65,63,-452,38,73,-452,0,63,-452,-38,36,-452,-65,0,-452,-75,-36,-452,-65,-63,-452,-38,-73,-452,0,-63,-452,38,-36,-452,65,0,-350,89,44,-350,77,75,-350,44,87,-350,0,75,-350,-44,44,-350,-77,0,-350,-89,-44,-350,-77,-75,-350,-44,-87,-350,0,-75,-350,44,-44,-350,77,0,-145,124,64,-145,107,111,-145,62,128,-145,0,111,-145,-62,64,-145,-107,0,-145,-124,-64,-145,-107,-111,-145,-62,-128,-145,0,-111,-145,62,-64,-145,107,0,-58,126,60,-58,109,105,-58,63,121,-58,0,105,-58,-63,60,-58,-109,0,-58,-126,-60,-58,-109,-105,-58,-63,-121,-58,0,-105,-58,63,-60,-58,109,0,54,81,42,54,70,73,54,40,84,54,0,73,54,-40,42,54,-70,0,54,-81,-42,54,-70,-73,54,-40,-84,54,0,-73,54,40,-42,54,70,0,88,39,22,88,34,37,88,20,43,88,0,37,88,-20,22,88,-34,0,88,-39,-22,88,-34,-37,88,-20,-43,88,0,-37,88,20,-22,88,34],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,48,47,48,59,36,37,49,36,49,48,37,38,50,37,50,49,38,39,51,38,51,50,39,40,52,39,52,51,40,41,53,40,53,52,41,42,54,41,54,53,42,43,55,42,55,54,43,44,56,43,56,55,44,45,57,44,57,56,45,46,58,45,58,57,46,47,59,46,59,58,59,48,60,59,60,71,48,49,61,48,61,60,49,50,62,49,62,61,50,51,63,50,63,62,51,52,64,51,64,63,52,53,65,52,65,64,53,54,66,53,66,65,54,55,67,54,67,66,55,56,68,55,68,67,56,57,69,56,69,68,57,58,70,57,70,69,58,59,71,58,71,70,71,60,61,61,62,63,63,64,65,65,66,67,67,68,69,69,70,71,71,61,63,63,65,67,67,69,71,63,67,71]],[1060232,[0,-403,94,0,-188,129,-47,-403,81,-64,-188,112,-81,-403,47,-112,-188,64,-94,-403,0,-129,-188,0,-81,-403,-47,-112,-188,-64,-47,-403,-81,-64,-188,-112,0,-403,-94,0,-188,-129,47,-403,-81,64,-188,-112,81,-403,-47,112,-188,-64,94,-403,0,129,-188,0,81,-403,47,112,-188,64,47,-403,81,64,-188,112],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]],[0xffbf27,[0,-376,99,0,-357,103,-50,-376,86,-52,-357,89,-86,-376,50,-89,-357,52,-99,-376,0,-103,-357,0,-86,-376,-50,-89,-357,-52,-50,-376,-86,-52,-357,-89,0,-376,-99,0,-357,-103,50,-376,-86,52,-357,-89,86,-376,-50,89,-357,-52,99,-376,0,103,-357,0,86,-376,50,89,-357,52,50,-376,86,52,-357,89],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]],[0xffbf27,[0,-323,108,0,-304,112,-54,-323,93,-56,-304,97,-93,-323,54,-97,-304,56,-108,-323,0,-112,-304,0,-93,-323,-54,-97,-304,-56,-54,-323,-93,-56,-304,-97,0,-323,-108,0,-304,-112,54,-323,-93,56,-304,-97,93,-323,-54,97,-304,-56,108,-323,0,112,-304,0,93,-323,54,97,-304,56,54,-323,93,56,-304,97],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]],[0xffbf27,[0,-271,116,0,-252,120,-58,-271,100,-60,-252,104,-100,-271,58,-104,-252,60,-116,-271,0,-120,-252,0,-100,-271,-58,-104,-252,-60,-58,-271,-100,-60,-252,-104,0,-271,-116,0,-252,-120,58,-271,-100,60,-252,-104,100,-271,-58,104,-252,-60,116,-271,0,120,-252,0,100,-271,58,104,-252,60,58,-271,100,60,-252,104],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]],[0xffbf27,[0,-223,124,0,-204,128,-62,-223,107,-64,-204,110,-107,-223,62,-110,-204,64,-124,-223,0,-128,-204,0,-107,-223,-62,-110,-204,-64,-62,-223,-107,-64,-204,-110,0,-223,-124,0,-204,-128,62,-223,-107,64,-204,-110,107,-223,-62,110,-204,-64,124,-223,0,128,-204,0,107,-223,62,110,-204,64,62,-223,107,64,-204,110],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]],[0xffbf27,[0,-419,159,0,-292,144,-79,-419,138,-72,-292,125,-138,-419,80,-125,-292,72,-159,-419,0,-144,-292,0,-138,-419,-79,-125,-292,-72,-80,-419,-138,-72,-292,-125,0,-419,-159,0,-292,-144,79,-419,-138,72,-292,-125,138,-419,-80,125,-292,-72,159,-419,0,144,-292,0,138,-419,79,125,-292,72,80,-419,138,72,-292,125],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]],[0xffbf27,[55,-448,160,96,-393,92,111,-373,0,96,-393,-92,55,-448,-160,89,-494,160,155,-473,92,179,-466,0,155,-473,-92,89,-494,-160,89,-552,160,155,-573,92,179,-580,0,155,-573,-92,89,-552,-160,55,-598,160,96,-653,92,111,-673,0,96,-653,-92,55,-598,-160,0,-616,160,0,-683,92,0,-708,0,0,-683,-92,0,-616,-160,-55,-598,160,-96,-653,92,-111,-673,0,-96,-653,-92,-55,-598,-160,0,-523,185,-89,-552,160,-155,-573,92,-179,-580,0,-155,-573,-92,-89,-552,-160,0,-523,-185,-89,-494,160,-155,-473,92,-179,-466,0,-155,-473,-92,-89,-494,-160,-55,-448,160,-96,-393,92,-111,-373,0,-96,-393,-92,-55,-448,-160,0,-430,160,0,-363,92,0,-338,0,0,-363,-92,0,-430,-160],[36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47]],[0xffbf27,[159,-428,94,179,-394,54,186,-381,0,179,-394,-54,159,-428,-94,176,-457,94,208,-444,54,220,-439,0,208,-444,-54,176,-457,-94,176,-493,94,208,-506,54,220,-511,0,208,-506,-54,176,-493,-94,159,-522,94,179,-556,54,186,-569,0,179,-556,-54,159,-522,-94,131,-533,94,131,-575,54,131,-591,0,131,-575,-54,131,-533,-94,103,-522,94,83,-556,54,76,-569,0,83,-556,-54,103,-522,-94,131,-475,109,86,-493,94,54,-506,54,42,-511,0,54,-506,-54,86,-493,-94,131,-475,-109,86,-457,94,54,-444,54,42,-439,0,54,-444,-54,86,-457,-94,103,-428,94,83,-394,54,76,-381,0,83,-394,-54,103,-428,-94,131,-417,94,131,-375,54,131,-359,0,131,-375,-54,131,-417,-94],[51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,18,17,22,18,22,23,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,21,20,25,21,25,26,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48]],[1052443,[0,-441,164,0,-411,165,-82,-441,142,-82,-411,143,-142,-441,82,-143,-411,83,-164,-441,0,-165,-411,0,-142,-441,-82,-143,-411,-82,-82,-441,-142,-83,-411,-143,0,-441,-164,0,-411,-165,82,-441,-142,82,-411,-143,142,-441,-82,143,-411,-83,164,-441,0,165,-411,0,142,-441,82,143,-411,82,82,-441,142,83,-411,143],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]],[0xf6f5ec,[0,-375,163,0,-343,162,-81,-375,141,-81,-343,140,-141,-375,82,-140,-343,81,-163,-375,0,-162,-343,0,-141,-375,-81,-140,-343,-81,-82,-375,-141,-81,-343,-140,0,-375,-163,0,-343,-162,81,-375,-141,81,-343,-140,141,-375,-82,140,-343,-81,163,-375,0,162,-343,0,141,-375,81,140,-343,81,82,-375,141,81,-343,140],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]]],thigh:[[1712178,[0,-635,87,44,-635,75,77,-635,44,89,-635,0,77,-635,-44,44,-635,-75,0,-635,-87,-44,-635,-75,-77,-635,-44,-89,-635,0,-77,-635,44,-44,-635,75,0,-523,116,58,-523,100,100,-523,58,115,-523,0,100,-523,-58,58,-523,-100,0,-523,-116,-58,-523,-100,-100,-523,-58,-115,-523,0,-100,-523,58,-58,-523,100,0,-304,148,74,-304,128,129,-304,74,149,-304,0,129,-304,-74,74,-304,-128,0,-304,-148,-74,-304,-128,-129,-304,-74,-149,-304,0,-129,-304,74,-74,-304,128,0,-51,161,82,-51,139,141,-51,80,163,-51,0,141,-51,-80,82,-51,-139,0,-51,-161,-82,-51,-139,-141,-51,-80,-163,-51,0,-141,-51,80,-82,-51,139,0,61,118,60,61,102,105,61,59,121,61,0,105,61,-59,60,61,-102,0,61,-118,-60,61,-102,-105,61,-59,-121,61,0,-105,61,59,-60,61,102],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,48,47,48,59,36,37,49,36,49,48,37,38,50,37,50,49,38,39,51,38,51,50,39,40,52,39,52,51,40,41,53,40,53,52,41,42,54,41,54,53,42,43,55,42,55,54,43,44,56,43,56,55,44,45,57,44,57,56,45,46,58,45,58,57,46,47,59,46,59,58,59,48,49,49,50,51,51,52,53,53,54,55,55,56,57,57,58,59,59,49,51,51,53,55,55,57,59,51,55,59]],[1332713,[0,-445,185,90,-445,160,155,-445,92,179,-445,0,155,-445,-92,90,-445,-160,0,-445,-185,-90,-445,-160,-155,-445,-92,-179,-445,0,-155,-445,92,-90,-445,160,0,-353,172,91,-353,149,158,-353,86,182,-353,0,158,-353,-86,91,-353,-149,0,-353,-172,-91,-353,-149,-158,-353,-86,-182,-353,0,-158,-353,86,-91,-353,149,0,-51,169,84,-51,146,145,-51,84,167,-51,0,145,-51,-84,84,-51,-146,0,-51,-169,-84,-51,-146,-145,-51,-84,-167,-51,0,-145,-51,84,-84,-51,146,0,30,128,66,30,111,113,30,64,131,30,0,113,30,-64,66,30,-111,0,30,-128,-66,30,-111,-113,30,-64,-131,30,0,-113,30,64,-66,30,111],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,37,37,38,39,39,40,41,41,42,43,43,44,45,45,46,47,47,37,39,39,41,43,43,45,47,39,43,47]],[0xffbf27,[0,-450,189,0,-417,187,-94,-450,164,-93,-417,162,-164,-450,95,-162,-417,94,-189,-450,0,-187,-417,0,-164,-450,-94,-162,-417,-93,-95,-450,-164,-94,-417,-162,0,-450,-189,0,-417,-187,94,-450,-164,93,-417,-162,164,-450,-95,162,-417,-94,189,-450,0,187,-417,0,164,-450,94,162,-417,93,95,-450,164,94,-417,162],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]],[0xffbf27,[0,-430,200,0,-15,179,-17,-430,193,-17,-15,172,-24,-431,176,-24,-16,155,-17,-432,159,-17,-17,138,0,-432,152,0,-17,131,17,-432,159,17,-17,138,24,-431,176,24,-16,155,17,-430,193,17,-15,172],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]]],shin:[[9983027,[0,-571,87,42,-571,75,72,-571,44,83,-571,0,72,-571,-44,42,-571,-75,0,-571,-87,-42,-571,-75,-72,-571,-44,-83,-571,0,-72,-571,44,-42,-571,75,0,-357,106,47,-357,92,81,-357,53,94,-357,0,81,-357,-53,47,-357,-92,0,-357,-106,-47,-357,-92,-81,-357,-53,-94,-357,0,-81,-357,53,-47,-357,92,0,-202,123,60,-202,107,103,-202,62,119,-202,0,103,-202,-62,60,-202,-107,0,-202,-123,-60,-202,-107,-103,-202,-62,-119,-202,0,-103,-202,62,-60,-202,107,0,-117,118,55,-117,102,95,-117,59,110,-117,0,95,-117,-59,55,-117,-102,0,-117,-118,-55,-117,-102,-95,-117,-59,-110,-117,0,-95,-117,59,-55,-117,102,0,4,106,56,4,92,96,4,53,111,4,0,96,4,-53,56,4,-92,0,4,-106,-56,4,-92,-96,4,-53,-111,4,0,-96,4,53,-56,4,92,0,85,76,34,85,66,59,85,38,68,85,0,59,85,-38,34,85,-66,0,85,-76,-34,85,-66,-59,85,-38,-68,85,0,-59,85,38,-34,85,66],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,48,47,48,59,36,37,49,36,49,48,37,38,50,37,50,49,38,39,51,38,51,50,39,40,52,39,52,51,40,41,53,40,53,52,41,42,54,41,54,53,42,43,55,42,55,54,43,44,56,43,56,55,44,45,57,44,57,56,45,46,58,45,58,57,46,47,59,46,59,58,59,48,60,59,60,71,48,49,61,48,61,60,49,50,62,49,62,61,50,51,63,50,63,62,51,52,64,51,64,63,52,53,65,52,65,64,53,54,66,53,66,65,54,55,67,54,67,66,55,56,68,55,68,67,56,57,69,56,69,68,57,58,70,57,70,69,58,59,71,58,71,70,71,60,61,61,62,63,63,64,65,65,66,67,67,68,69,69,70,71,71,61,63,63,65,67,67,69,71,63,67,71]],[1060232,[0,-542,95,0,-232,128,-47,-542,82,-64,-232,111,-82,-542,48,-111,-232,64,-95,-542,0,-128,-232,0,-82,-542,-47,-111,-232,-64,-48,-542,-82,-64,-232,-111,0,-542,-95,0,-232,-128,47,-542,-82,64,-232,-111,82,-542,-48,111,-232,-64,95,-542,0,128,-232,0,82,-542,47,111,-232,64,48,-542,82,64,-232,111],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]],[0xf6f5ec,[0,-266,135,0,-243,138,-67,-266,117,-69,-243,120,-117,-266,68,-120,-243,69,-135,-266,0,-138,-243,0,-117,-266,-67,-120,-243,-69,-68,-266,-117,-69,-243,-120,0,-266,-135,0,-243,-138,67,-266,-117,69,-243,-120,117,-266,-68,120,-243,-69,135,-266,0,138,-243,0,117,-266,67,120,-243,69,68,-266,117,69,-243,120],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]],[0xf6f5ec,[0,-314,130,0,-291,133,-65,-314,112,-66,-291,115,-112,-314,65,-115,-291,66,-130,-314,0,-133,-291,0,-112,-314,-65,-115,-291,-66,-65,-314,-112,-66,-291,-115,0,-314,-130,0,-291,-133,65,-314,-112,66,-291,-115,112,-314,-65,115,-291,-66,130,-314,0,133,-291,0,112,-314,65,115,-291,66,65,-314,112,66,-291,115],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]],[0xf6f5ec,[0,-465,113,0,-442,116,-56,-465,98,-58,-442,100,-98,-465,56,-100,-442,58,-113,-465,0,-116,-442,0,-98,-465,-56,-100,-442,-58,-56,-465,-98,-58,-442,-100,0,-465,-113,0,-442,-116,56,-465,-98,58,-442,-100,98,-465,-56,100,-442,-58,113,-465,0,116,-442,0,98,-465,56,100,-442,58,56,-465,98,58,-442,100],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]]],shoe:[[1052443,[144,-68,110,194,-52,64,213,-46,0,194,-52,-64,144,-68,-110,186,-82,110,268,-76,64,298,-74,0,268,-76,-64,186,-82,-110,186,-100,110,268,-106,64,298,-108,0,268,-106,-64,186,-100,-110,144,-114,110,194,-130,64,213,-136,0,194,-130,-64,144,-114,-110,75,-119,110,75,-139,64,75,-147,0,75,-139,-64,75,-119,-110,6,-114,110,-44,-130,64,-63,-136,0,-44,-130,-64,6,-114,-110,75,-91,127,-36,-100,110,-118,-106,64,-148,-108,0,-118,-106,-64,-36,-100,-110,75,-91,-127,-36,-82,110,-118,-76,64,-148,-74,0,-118,-76,-64,-36,-82,-110,6,-68,110,-44,-52,64,-63,-46,0,-44,-52,-64,6,-68,-110,75,-63,110,75,-43,64,75,-35,0,75,-43,-64,75,-63,-110],[51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48]],[1060232,[134,-22,103,181,0,60,198,8,0,181,0,-60,134,-22,-103,174,-41,103,250,-32,60,277,-29,0,250,-32,-60,174,-41,-103,174,-63,103,250,-72,60,277,-75,0,250,-72,-60,174,-63,-103,134,-82,103,181,-104,60,198,-112,0,181,-104,-60,134,-82,-103,70,-89,103,70,-116,60,70,-126,0,70,-116,-60,70,-89,-103,6,-82,103,-41,-104,60,-58,-112,0,-41,-104,-60,6,-82,-103,70,-52,119,-34,-63,103,-110,-72,60,-137,-75,0,-110,-72,-60,-34,-63,-103,70,-52,-119,-34,-41,103,-110,-32,60,-137,-29,0,-110,-32,-60,-34,-41,-103,6,-22,103,-41,0,60,-58,8,0,-41,0,-60,6,-22,-103,70,-15,103,70,12,60,70,22,0,70,12,-60,70,-15,-103],[50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,36,51,4,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,19,18,23,19,23,24,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,22,21,26,22,26,27,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47,36,46,51]],[0xffbf27,[36,47,94,61,77,54,70,89,0,61,77,-54,36,47,-94,57,22,94,98,33,54,113,38,0,98,33,-54,57,22,-94,57,-10,94,98,-21,54,113,-26,0,98,-21,-54,57,-10,-94,36,-35,94,61,-65,54,70,-77,0,61,-65,-54,36,-35,-94,1,-45,94,1,-82,54,1,-96,0,1,-82,-54,1,-45,-94,-34,-35,94,-59,-65,54,-68,-77,0,-59,-65,-54,-34,-35,-94,1,6,108,-55,-10,94,-96,-21,54,-111,-26,0,-96,-21,-54,-55,-10,-94,1,6,-108,-55,22,94,-96,33,54,-111,38,0,-96,33,-54,-55,22,-94,-34,47,94,-59,77,54,-68,89,0,-59,77,-54,-34,47,-94,1,57,94,1,94,54,1,108,0,1,94,-54,1,57,-94],[36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47]],[0xf6f5ec,[51,-11,-96,51,-11,96,44,-8,-96,44,-8,96,41,-1,-96,41,-1,96,44,6,-96,44,6,96,51,9,-96,51,9,96,58,6,-96,58,6,96,61,-1,-96,61,-1,96,58,-8,-96,58,-8,96],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xf6f5ec,[89,-14,-96,89,-14,96,82,-11,-96,82,-11,96,79,-4,-96,79,-4,96,82,3,-96,82,3,96,89,6,-96,89,6,96,96,3,-96,96,3,96,99,-4,-96,99,-4,96,96,-11,-96,96,-11,96],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xf6f5ec,[127,-17,-96,127,-17,96,120,-14,-96,120,-14,96,117,-7,-96,117,-7,96,120,0,-96,120,0,96,127,3,-96,127,3,96,134,0,-96,134,0,96,137,-7,-96,137,-7,96,134,-14,-96,134,-14,96],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]]]},7:{head:[[0xda8850,[0,0,125,21,0,121,38,0,108,50,0,89,54,0,66,50,0,43,38,0,24,21,0,11,0,0,7,-21,0,11,-38,0,24,-50,0,43,-54,0,66,-50,0,89,-38,0,108,-21,0,121,0,51,146,47,51,137,86,51,112,113,51,74,122,51,29,113,51,-16,86,51,-54,47,51,-79,0,51,-88,-47,51,-79,-86,51,-54,-113,51,-16,-122,51,29,-113,51,74,-86,51,112,-47,51,137,0,127,157,59,127,145,108,127,111,141,127,60,153,127,0,141,127,-60,108,127,-111,59,127,-145,0,127,-157,-59,127,-145,-108,127,-111,-141,127,-60,-153,127,0,-141,127,60,-108,127,111,-59,127,145,0,222,157,57,222,145,106,222,111,139,222,60,150,222,0,139,222,-60,106,222,-111,57,222,-145,0,222,-157,-57,222,-145,-106,222,-111,-139,222,-60,-150,222,0,-139,222,60,-106,222,111,-57,222,145,0,285,105,39,285,96,73,285,70,95,285,32,103,285,-13,95,285,-58,73,285,-96,39,285,-122,0,285,-131,-39,285,-122,-73,285,-96,-95,285,-58,-103,285,-13,-95,285,32,-73,285,70,-39,285,96,0,314,34,18,314,30,34,314,20,44,314,4,48,314,-15,44,314,-34,34,314,-50,18,314,-60,0,314,-64,-18,314,-60,-34,314,-50,-44,314,-34,-48,314,-15,-44,314,4,-34,314,20,-18,314,30],[1,0,15,15,14,13,13,12,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,15,13,13,11,9,9,7,5,5,3,1,1,13,9,9,5,1,15,0,16,15,16,31,0,1,17,0,17,16,1,2,18,1,18,17,2,3,19,2,19,18,3,4,20,3,20,19,4,5,21,4,21,20,5,6,22,5,22,21,6,7,23,6,23,22,7,8,24,7,24,23,8,9,25,8,25,24,9,10,26,9,26,25,10,11,27,10,27,26,11,12,28,11,28,27,12,13,29,12,29,28,13,14,30,13,30,29,14,15,31,14,31,30,31,16,32,31,32,47,16,17,33,16,33,32,17,18,34,17,34,33,18,19,35,18,35,34,19,20,36,19,36,35,20,21,37,20,37,36,21,22,38,21,38,37,22,23,39,22,39,38,23,24,40,23,40,39,24,25,41,24,41,40,25,26,42,25,42,41,26,27,43,26,43,42,27,28,44,27,44,43,28,29,45,28,45,44,29,30,46,29,46,45,30,31,47,30,47,46,47,32,48,47,48,63,32,33,49,32,49,48,33,34,50,33,50,49,34,35,51,34,51,50,35,36,52,35,52,51,36,37,53,36,53,52,37,38,54,37,54,53,38,39,55,38,55,54,39,40,56,39,56,55,40,41,57,40,57,56,41,42,58,41,58,57,42,43,59,42,59,58,43,44,60,43,60,59,44,45,61,44,61,60,45,46,62,45,62,61,46,47,63,46,63,62,63,48,64,63,64,79,48,49,65,48,65,64,49,50,66,49,66,65,50,51,67,50,67,66,51,52,68,51,68,67,52,53,69,52,69,68,53,54,70,53,70,69,54,55,71,54,71,70,55,56,72,55,72,71,56,57,73,56,73,72,57,58,74,57,74,73,58,59,75,58,75,74,59,60,76,59,76,75,60,61,77,60,77,76,61,62,78,61,78,77,62,63,79,62,79,78,79,64,80,79,80,95,64,65,81,64,81,80,65,66,82,65,82,81,66,67,83,66,83,82,67,68,84,67,84,83,68,69,85,68,85,84,69,70,86,69,86,85,70,71,87,70,87,86,71,72,88,71,88,87,72,73,89,72,89,88,73,74,90,73,90,89,74,75,91,74,91,90,75,76,92,75,92,91,76,77,93,76,93,92,77,78,94,77,94,93,78,79,95,78,95,94,95,80,81,81,82,83,83,84,85,85,86,87,87,88,89,89,90,91,91,92,93,93,94,95,95,81,83,83,85,87,87,89,91,91,93,95,95,83,87,87,91,95]],[0xda8850,[8,120,183,13,129,170,15,132,151,13,129,132,8,120,119,12,112,183,21,115,170,25,117,151,21,115,132,12,112,119,12,102,183,21,99,170,25,97,151,21,99,132,12,102,119,8,94,183,13,85,170,15,82,151,13,85,132,8,94,119,0,92,183,0,80,170,0,76,151,0,80,132,0,92,119,-8,94,183,-13,85,170,-15,82,151,-13,85,132,-8,94,119,0,107,188,-12,102,183,-21,99,170,-25,97,151,-21,99,132,-12,102,119,0,107,114,-12,112,183,-21,115,170,-25,117,151,-21,115,132,-12,112,119,-8,120,183,-13,129,170,-15,132,151,-13,129,132,-8,120,119,0,122,183,0,134,170,0,138,151,0,134,132,0,122,119],[36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47]],[7748137,[15,61,150,25,63,148,29,64,144,25,63,140,15,61,138,24,59,150,41,60,148,48,60,144,41,60,140,24,59,138,24,57,150,41,56,148,48,56,144,41,56,140,24,57,138,15,55,150,25,53,148,29,52,144,25,53,140,15,55,138,0,54,150,0,52,148,0,51,144,0,52,140,0,54,138,-15,55,150,-25,53,148,-29,52,144,-25,53,140,-15,55,138,0,58,151,-24,57,150,-41,56,148,-48,56,144,-41,56,140,-24,57,138,0,58,137,-24,59,150,-41,60,148,-48,60,144,-41,60,140,-24,59,138,-15,61,150,-25,63,148,-29,64,144,-25,63,140,-15,61,138,0,62,150,0,64,148,0,65,144,0,64,140,0,62,138],[47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49]],[0xda8850,[-134,140,11,-128,153,0,-126,158,-15,-128,153,-30,-134,140,-41,-129,128,11,-119,133,0,-115,135,-15,-119,133,-30,-129,128,-41,-129,114,11,-119,109,0,-115,107,-15,-119,109,-30,-129,114,-41,-134,102,11,-128,89,0,-126,84,-15,-128,89,-30,-134,102,-41,-143,98,11,-143,81,0,-143,75,-15,-143,81,-30,-143,98,-41,-152,102,11,-158,89,0,-160,84,-15,-158,89,-30,-152,102,-41,-143,121,15,-157,114,11,-167,109,0,-171,107,-15,-167,109,-30,-157,114,-41,-143,121,-45,-157,128,11,-167,133,0,-171,135,-15,-167,133,-30,-157,128,-41,-152,140,11,-158,153,0,-160,158,-15,-158,153,-30,-152,140,-41,-143,144,11,-143,161,0,-143,167,-15,-143,161,-30,-143,144,-41],[49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51]],[7748137,[-149,135,8,-145,143,0,-143,146,-10,-145,143,-20,-149,135,-28,-145,128,8,-139,131,0,-136,132,-10,-139,131,-20,-145,128,-28,-145,120,8,-139,117,0,-136,116,-10,-139,117,-20,-145,120,-28,-149,113,8,-145,105,0,-143,102,-10,-145,105,-20,-149,113,-28,-155,110,8,-155,101,0,-155,97,-10,-155,101,-20,-155,110,-28,-161,113,8,-165,105,0,-167,102,-10,-165,105,-20,-161,113,-28,-155,124,11,-165,120,8,-171,117,0,-174,116,-10,-171,117,-20,-165,120,-28,-155,124,-31,-165,128,8,-171,131,0,-174,132,-10,-171,131,-20,-165,128,-28,-161,135,8,-165,143,0,-167,146,-10,-165,143,-20,-161,135,-28,-155,138,8,-155,147,0,-155,151,-10,-155,147,-20,-155,138,-28],[51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48]],[0xffbf27,[-166,106,0,-166,78,2,-159,106,-3,-159,78,-1,-156,105,-10,-156,77,-8,-159,104,-17,-159,76,-15,-166,104,-20,-166,76,-18,-173,104,-17,-173,76,-15,-176,105,-10,-176,77,-8,-173,106,-3,-173,78,-1],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[1052443,[-50,157,153,-38,162,147,-34,164,139,-38,162,131,-50,157,125,-42,150,153,-25,149,147,-19,149,139,-25,149,131,-42,150,125,-44,143,153,-28,137,147,-22,135,139,-28,137,131,-44,143,125,-54,139,153,-45,130,147,-41,127,139,-45,130,131,-54,139,125,-68,140,153,-70,131,147,-70,128,139,-70,131,131,-68,140,125,-82,145,153,-94,140,147,-98,138,139,-94,140,131,-82,145,125,-66,151,155,-90,152,153,-107,153,147,-113,153,139,-107,153,131,-90,152,125,-66,151,123,-88,159,153,-104,165,147,-110,167,139,-104,165,131,-88,159,125,-78,163,153,-87,172,147,-91,175,139,-87,172,131,-78,163,125,-64,162,153,-62,171,147,-62,174,139,-62,171,131,-64,162,125],[36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47]],[0xf6f5ec,[-53,154,156,-43,157,150,-39,158,142,-43,157,134,-53,154,128,-46,149,156,-31,148,150,-26,147,142,-31,148,134,-46,149,128,-47,144,156,-33,139,150,-28,138,142,-33,139,134,-47,144,128,-55,141,156,-47,135,150,-44,133,142,-47,135,134,-55,141,128,-68,142,156,-69,136,150,-69,134,142,-69,136,134,-68,142,128,-79,146,156,-89,143,150,-93,142,142,-89,143,134,-79,146,128,-66,150,158,-86,151,156,-101,152,150,-106,153,142,-101,152,134,-86,151,128,-66,150,126,-85,156,156,-99,161,150,-104,162,142,-99,161,134,-85,156,128,-77,159,156,-85,165,150,-88,167,142,-85,165,134,-77,159,128,-64,158,156,-63,164,150,-63,166,142,-63,164,134,-64,158,128],[36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47]],[1052443,[-52,155,167,-49,159,161,-47,160,153,-49,159,145,-52,155,139,-50,151,167,-46,152,161,-44,152,153,-46,152,145,-50,151,139,-51,147,167,-47,144,161,-46,143,153,-47,144,145,-51,147,139,-54,143,167,-52,138,161,-52,137,153,-52,138,145,-54,143,139,-58,143,167,-59,137,161,-60,135,153,-59,137,145,-58,143,139,-62,145,167,-65,141,161,-67,140,153,-65,141,145,-62,145,139,-57,150,169,-64,149,167,-68,148,161,-70,148,153,-68,148,145,-64,149,139,-57,150,137,-63,153,167,-67,156,161,-68,157,153,-67,156,145,-63,153,139,-60,157,167,-62,162,161,-62,163,153,-62,162,145,-60,157,139,-56,157,167,-55,163,161,-54,165,153,-55,163,145,-56,157,139],[47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49]],[1052443,[-24,167,175,-117,197,123,-26,157,171,-118,191,121,-23,153,163,-116,188,116,-18,155,155,-113,190,111,-14,163,151,-111,195,109,-12,173,155,-110,201,111,-15,177,163,-112,204,116,-20,175,171,-115,202,121],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xda8850,[152,140,11,158,153,0,160,158,-15,158,153,-30,152,140,-41,157,128,11,167,133,0,171,135,-15,167,133,-30,157,128,-41,157,114,11,167,109,0,171,107,-15,167,109,-30,157,114,-41,152,102,11,158,89,0,160,84,-15,158,89,-30,152,102,-41,143,98,11,143,81,0,143,75,-15,143,81,-30,143,98,-41,134,102,11,128,89,0,126,84,-15,128,89,-30,134,102,-41,143,121,15,129,114,11,119,109,0,115,107,-15,119,109,-30,129,114,-41,143,121,-45,129,128,11,119,133,0,115,135,-15,119,133,-30,129,128,-41,134,140,11,128,153,0,126,158,-15,128,153,-30,134,140,-41,143,144,11,143,161,0,143,167,-15,143,161,-30,143,144,-41],[51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48]],[7748137,[161,135,8,165,143,0,167,146,-10,165,143,-20,161,135,-28,165,128,8,171,131,0,174,132,-10,171,131,-20,165,128,-28,165,120,8,171,117,0,174,116,-10,171,117,-20,165,120,-28,161,113,8,165,105,0,167,102,-10,165,105,-20,161,113,-28,155,110,8,155,101,0,155,97,-10,155,101,-20,155,110,-28,149,113,8,145,105,0,143,102,-10,145,105,-20,149,113,-28,155,124,11,145,120,8,139,117,0,136,116,-10,139,117,-20,145,120,-28,155,124,-31,145,128,8,139,131,0,136,132,-10,139,131,-20,145,128,-28,149,135,8,145,143,0,143,146,-10,145,143,-20,149,135,-28,155,138,8,155,147,0,155,151,-10,155,147,-20,155,138,-28],[36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47]],[0xffbf27,[166,106,0,166,78,2,173,106,-3,173,78,-1,176,105,-10,176,77,-8,173,104,-17,173,76,-15,166,104,-20,166,76,-18,159,104,-17,159,76,-15,156,105,-10,156,77,-8,159,106,-3,159,78,-1],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[1052443,[78,163,153,87,172,147,91,175,139,87,172,131,78,163,125,88,159,153,104,165,147,110,167,139,104,165,131,88,159,125,90,152,153,107,153,147,113,153,139,107,153,131,90,152,125,82,145,153,94,140,147,98,138,139,94,140,131,82,145,125,68,140,153,70,131,147,70,128,139,70,131,131,68,140,125,54,139,153,45,130,147,41,127,139,45,130,131,54,139,125,66,151,155,44,143,153,28,137,147,22,135,139,28,137,131,44,143,125,66,151,123,42,150,153,25,149,147,19,149,139,25,149,131,42,150,125,50,157,153,38,162,147,34,164,139,38,162,131,50,157,125,64,162,153,62,171,147,62,174,139,62,171,131,64,162,125],[47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49]],[0xf6f5ec,[77,159,156,85,165,150,88,167,142,85,165,134,77,159,128,85,156,156,99,161,150,104,162,142,99,161,134,85,156,128,86,151,156,101,152,150,106,153,142,101,152,134,86,151,128,79,146,156,89,143,150,93,142,142,89,143,134,79,146,128,68,142,156,69,136,150,69,134,142,69,136,134,68,142,128,55,141,156,47,135,150,44,133,142,47,135,134,55,141,128,66,150,158,47,144,156,33,139,150,28,138,142,33,139,134,47,144,128,66,150,126,46,149,156,31,148,150,26,147,142,31,148,134,46,149,128,53,154,156,43,157,150,39,158,142,43,157,134,53,154,128,64,158,156,63,164,150,63,166,142,63,164,134,64,158,128],[51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48]],[1052443,[60,157,167,62,162,161,62,163,153,62,162,145,60,157,139,63,153,167,67,156,161,68,157,153,67,156,145,63,153,139,64,149,167,68,148,161,70,148,153,68,148,145,64,149,139,62,145,167,65,141,161,67,140,153,65,141,145,62,145,139,58,143,167,59,137,161,60,135,153,59,137,145,58,143,139,54,143,167,52,138,161,52,137,153,52,138,145,54,143,139,57,150,169,51,147,167,47,144,161,46,143,153,47,144,145,51,147,139,57,150,137,50,151,167,46,152,161,44,152,153,46,152,145,50,151,139,52,155,167,49,159,161,47,160,153,49,159,145,52,155,139,56,157,167,55,163,161,54,165,153,55,163,145,56,157,139],[51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48]],[1052443,[24,167,175,117,197,123,20,175,171,115,202,121,15,177,163,112,204,116,12,173,155,110,201,111,14,163,151,111,195,109,18,155,155,113,190,111,23,153,163,116,188,116,26,157,171,118,191,121],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[1052443,[50,270,105,87,308,40,101,322,-49,87,308,-138,50,270,-203,81,238,105,141,252,40,163,258,-49,141,252,-138,81,238,-203,81,198,105,141,184,40,163,178,-49,141,184,-138,81,198,-203,50,166,105,87,128,40,101,114,-49,87,128,-138,50,166,-203,0,154,105,0,107,40,0,90,-49,0,107,-138,0,154,-203,-50,166,105,-87,128,40,-101,114,-49,-87,128,-138,-50,166,-203,0,218,129,-81,198,105,-141,184,40,-163,178,-49,-141,184,-138,-81,198,-203,0,218,-227,-81,238,105,-141,252,40,-163,258,-49,-141,252,-138,-81,238,-203,-50,270,105,-87,308,40,-101,322,-49,-87,308,-138,-50,270,-203,0,282,105,0,329,40,0,346,-49,0,329,-138,0,282,-203],[36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47]],[1052443,[-96,241,125,-85,265,79,-80,274,16,-85,265,-47,-96,241,-93,-86,220,125,-68,229,79,-61,233,16,-68,229,-47,-86,220,-93,-86,194,125,-68,185,79,-61,181,16,-68,185,-47,-86,194,-93,-96,173,125,-85,149,79,-80,140,16,-85,149,-47,-96,173,-93,-112,166,125,-112,135,79,-112,124,16,-112,135,-47,-112,166,-93,-128,173,125,-139,149,79,-144,140,16,-139,149,-47,-128,173,-93,-112,207,142,-138,194,125,-156,185,79,-163,181,16,-156,185,-47,-138,194,-93,-112,207,-110,-138,220,125,-156,229,79,-163,233,16,-156,229,-47,-138,220,-93,-128,241,125,-139,265,79,-144,274,16,-139,265,-47,-128,241,-93,-112,248,125,-112,279,79,-112,290,16,-112,279,-47,-112,248,-93],[36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47]],[1052443,[-103,270,117,-133,92,99,-71,263,103,-130,91,98,-59,256,71,-129,90,95,-73,254,39,-130,90,92,-105,258,25,-133,90,91,-137,265,39,-136,91,92,-149,272,71,-137,92,95,-135,274,103,-136,92,98],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[1052443,[-56,308,128,-157,220,106,-35,281,113,-153,215,103,-29,267,79,-152,212,97,-42,275,45,-154,214,91,-66,300,30,-159,218,88,-87,327,45,-163,223,91,-93,341,79,-164,226,97,-80,333,113,-162,224,103],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[2368059,[-91,307,95,-157,212,95,-81,299,90,-155,211,94,-78,295,78,-155,210,92,-83,297,66,-155,211,90,-93,303,61,-157,212,89,-103,311,66,-159,213,90,-106,315,78,-159,214,92,-101,313,90,-159,213,94],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[1052443,[128,241,125,139,265,79,144,274,16,139,265,-47,128,241,-93,138,220,125,156,229,79,163,233,16,156,229,-47,138,220,-93,138,194,125,156,185,79,163,181,16,156,185,-47,138,194,-93,128,173,125,139,149,79,144,140,16,139,149,-47,128,173,-93,112,166,125,112,135,79,112,124,16,112,135,-47,112,166,-93,96,173,125,85,149,79,80,140,16,85,149,-47,96,173,-93,112,207,142,86,194,125,68,185,79,61,181,16,68,185,-47,86,194,-93,112,207,-110,86,220,125,68,229,79,61,233,16,68,229,-47,86,220,-93,96,241,125,85,265,79,80,274,16,85,265,-47,96,241,-93,112,248,125,112,279,79,112,290,16,112,279,-47,112,248,-93],[49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51]],[1052443,[103,270,117,133,92,99,135,274,103,136,92,98,149,272,71,137,92,95,137,265,39,136,91,92,105,258,25,133,90,91,73,254,39,130,90,92,59,256,71,129,90,95,71,263,103,130,91,98],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[1052443,[56,308,128,157,220,106,80,333,113,162,224,103,93,341,79,164,226,97,87,327,45,163,223,91,66,300,30,159,218,88,42,275,45,154,214,91,29,267,79,152,212,97,35,281,113,153,215,103],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[2368059,[91,307,95,157,212,95,101,313,90,159,213,94,106,315,78,159,214,92,103,311,66,159,213,90,93,303,61,157,212,89,83,297,66,155,211,90,78,295,78,155,210,92,81,299,90,155,211,94],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xffbf27,[21,336,-80,36,350,-102,42,355,-133,36,350,-164,21,336,-186,34,324,-80,58,330,-102,68,332,-133,58,330,-164,34,324,-186,34,310,-80,58,304,-102,68,302,-133,58,304,-164,34,310,-186,21,298,-80,36,284,-102,42,279,-133,36,284,-164,21,298,-186,0,294,-80,0,276,-102,0,270,-133,0,276,-164,0,294,-186,-21,298,-80,-36,284,-102,-42,279,-133,-36,284,-164,-21,298,-186,0,317,-72,-34,310,-80,-58,304,-102,-68,302,-133,-58,304,-164,-34,310,-186,0,317,-194,-34,324,-80,-58,330,-102,-68,332,-133,-58,330,-164,-34,324,-186,-21,336,-80,-36,350,-102,-42,355,-133,-36,350,-164,-21,336,-186,0,340,-80,0,358,-102,0,364,-133,0,358,-164,0,340,-186],[49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51]],[1052443,[28,409,-98,48,433,-131,56,442,-176,48,433,-221,28,409,-254,45,389,-98,78,398,-131,90,401,-176,78,398,-221,45,389,-254,45,363,-98,78,354,-131,90,351,-176,78,354,-221,45,363,-254,28,343,-98,48,319,-131,56,310,-176,48,319,-221,28,343,-254,0,335,-98,0,305,-131,0,294,-176,0,305,-221,0,335,-254,-28,343,-98,-48,319,-131,-56,310,-176,-48,319,-221,-28,343,-254,0,376,-86,-45,363,-98,-78,354,-131,-90,351,-176,-78,354,-221,-45,363,-254,0,376,-266,-45,389,-98,-78,398,-131,-90,401,-176,-78,398,-221,-45,389,-254,-28,409,-98,-48,433,-131,-56,442,-176,-48,433,-221,-28,409,-254,0,417,-98,0,447,-131,0,458,-176,0,447,-221,0,417,-254],[51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,18,17,22,18,22,23,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,21,20,25,21,25,26,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48]],[1052443,[-89,307,98,-157,186,187,-61,277,88,-156,185,187,-62,243,64,-156,184,186,-91,224,40,-157,183,185,-131,233,30,-159,184,185,-159,263,40,-160,185,185,-158,297,64,-160,186,186,-129,316,88,-159,187,187],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[2368059,[-130,270,40,-176,197,-226,-100,263,34,-176,197,-226,-76,278,22,-175,197,-226,-72,306,10,-175,198,-226,-90,330,4,-176,199,-226,-120,337,10,-176,199,-226,-144,322,22,-177,199,-226,-148,294,34,-177,198,-226],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[1052443,[-33,303,107,-113,224,187,-15,265,99,-112,223,187,-28,231,78,-113,222,186,-62,219,57,-114,221,185,-99,237,49,-115,222,185,-117,275,57,-116,223,185,-104,309,78,-115,224,186,-70,321,99,-114,225,187],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[2368059,[-79,266,38,-106,197,-226,-49,266,33,-105,197,-226,-29,286,22,-105,198,-226,-30,314,11,-105,198,-226,-53,334,6,-105,199,-226,-83,334,11,-106,199,-226,-103,314,22,-107,198,-226,-102,286,33,-106,198,-226],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]],[1052443,[-3,303,133,-69,186,187,25,274,121,-68,185,187,26,243,93,-68,184,186,-1,228,65,-69,183,185,-41,237,53,-71,184,185,-69,266,65,-72,185,185,-70,297,93,-72,186,186,-43,312,121,-71,187,187],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[2368059,[-27,263,37,-35,197,-226,3,270,33,-35,197,-226,18,295,22,-34,198,-226,9,322,11,-34,199,-226,-17,337,7,-35,199,-226,-47,330,11,-36,199,-226,-62,305,22,-36,198,-226,-53,278,33,-36,197,-226],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]],[1052443,[54,301,125,-25,224,187,72,264,116,-24,223,187,60,231,93,-25,222,186,27,220,70,-26,221,185,-10,239,61,-27,222,185,-28,276,70,-28,223,185,-16,309,93,-27,224,186,17,320,116,-26,225,187],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[2368059,[27,263,37,35,197,-226,53,278,33,36,197,-226,62,305,22,36,198,-226,47,330,11,36,199,-226,17,337,7,35,199,-226,-9,322,11,34,199,-226,-18,295,22,34,198,-226,-3,270,33,35,197,-226],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]],[1052443,[86,306,115,19,186,187,114,276,104,20,185,187,114,243,78,20,184,186,86,226,52,19,183,185,46,234,41,17,184,185,18,264,52,16,185,185,18,297,78,16,186,186,46,314,104,17,187,187],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[2368059,[79,266,38,106,197,-226,102,286,33,106,198,-226,103,314,22,107,198,-226,83,334,11,106,199,-226,53,334,6,105,199,-226,30,314,11,105,198,-226,29,286,22,105,198,-226,49,266,33,105,197,-226],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]],[1052443,[144,304,91,63,224,187,162,266,83,64,223,187,148,231,64,63,222,186,113,218,45,62,221,185,76,236,37,61,222,185,58,274,45,60,223,185,72,309,64,61,224,186,107,322,83,62,225,187],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[2368059,[130,270,40,176,197,-226,148,294,34,177,198,-226,144,322,22,177,199,-226,120,337,10,176,199,-226,90,330,4,176,199,-226,72,306,10,175,198,-226,76,278,22,175,197,-226,100,263,34,176,197,-226],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[1052443,[-61,302,108,-136,115,143,-39,289,98,-135,115,143,-33,278,75,-135,115,142,-45,274,52,-135,115,141,-69,280,42,-136,115,141,-91,293,52,-137,115,141,-97,304,75,-137,115,142,-85,308,98,-137,115,143],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]]],torso:[[0xda8850,[0,722,117,0,990,124,-83,726,83,-68,993,96,-118,735,0,-96,1e3,29,-83,744,-83,-68,1007,-38,0,748,-117,0,1010,-66,83,744,-83,68,1007,-38,118,735,0,96,1e3,29,83,726,83,68,993,96],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[43672,[0,-41,184,122,-41,159,212,-41,92,245,-41,0,212,-41,-92,122,-41,-159,0,-41,-184,-122,-41,-159,-212,-41,-92,-245,-41,0,-212,-41,92,-122,-41,159,0,128,164,107,128,142,185,128,82,214,128,0,185,128,-82,107,128,-142,0,128,-164,-107,128,-142,-185,128,-82,-214,128,0,-185,128,82,-107,128,142,0,267,152,110,267,132,190,267,76,219,267,0,190,267,-76,110,267,-132,0,267,-152,-110,267,-132,-190,267,-76,-219,267,0,-190,267,76,-110,267,132,0,445,181,138,445,157,238,445,90,275,445,0,238,445,-90,138,445,-157,0,445,-181,-138,445,-157,-238,445,-90,-275,445,0,-238,445,90,-138,445,157,0,567,213,167,567,184,289,567,106,334,567,0,289,567,-106,167,567,-184,0,567,-213,-167,567,-184,-289,567,-106,-334,567,0,-289,567,106,-167,567,184,0,687,174,172,687,151,297,687,87,343,687,0,297,687,-87,172,687,-151,0,687,-174,-172,687,-151,-297,687,-87,-343,687,0,-297,687,87,-172,687,151,0,771,129,114,771,112,197,771,64,227,771,0,197,771,-64,114,771,-112,0,771,-129,-114,771,-112,-197,771,-64,-227,771,0,-197,771,64,-114,771,112,0,822,106,62,822,92,108,822,53,125,822,0,108,822,-53,62,822,-92,0,822,-106,-62,822,-92,-108,822,-53,-125,822,0,-108,822,53,-62,822,92],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,48,47,48,59,36,37,49,36,49,48,37,38,50,37,50,49,38,39,51,38,51,50,39,40,52,39,52,51,40,41,53,40,53,52,41,42,54,41,54,53,42,43,55,42,55,54,43,44,56,43,56,55,44,45,57,44,57,56,45,46,58,45,58,57,46,47,59,46,59,58,59,48,60,59,60,71,48,49,61,48,61,60,49,50,62,49,62,61,50,51,63,50,63,62,51,52,64,51,64,63,52,53,65,52,65,64,53,54,66,53,66,65,54,55,67,54,67,66,55,56,68,55,68,67,56,57,69,56,69,68,57,58,70,57,70,69,58,59,71,58,71,70,71,60,72,71,72,83,60,61,73,60,73,72,61,62,74,61,74,73,62,63,75,62,75,74,63,64,76,63,76,75,64,65,77,64,77,76,65,66,78,65,78,77,66,67,79,66,79,78,67,68,80,67,80,79,68,69,81,68,81,80,69,70,82,69,82,81,70,71,83,70,83,82,83,72,84,83,84,95,72,73,85,72,85,84,73,74,86,73,86,85,74,75,87,74,87,86,75,76,88,75,88,87,76,77,89,76,89,88,77,78,90,77,90,89,78,79,91,78,91,90,79,80,92,79,92,91,80,81,93,80,93,92,81,82,94,81,94,93,82,83,95,82,95,94,95,84,85,85,86,87,87,88,89,89,90,91,91,92,93,93,94,95,95,85,87,87,89,91,91,93,95,87,91,95]],[0xffbf27,[-114,808,80,-236,744,49,-108,799,76,-230,735,45,-104,797,66,-226,733,35,-104,801,56,-226,737,25,-108,810,52,-230,746,21,-114,819,56,-236,755,25,-118,821,66,-240,757,35,-118,817,76,-240,753,45],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xffbf27,[-1,373,185,-97,373,171,-1,366,182,-97,366,168,0,363,175,-96,363,161,1,366,168,-95,366,154,1,373,165,-95,373,151,1,380,168,-95,380,154,0,383,175,-96,383,161,-1,380,182,-97,380,168],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xffbf27,[-1,471,210,-97,471,197,-1,464,207,-97,464,194,0,461,200,-96,461,187,1,464,193,-95,464,180,1,471,190,-95,471,177,1,478,193,-95,478,180,0,481,200,-96,481,187,-1,478,207,-97,478,194],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xffbf27,[-1,569,210,-97,569,197,-1,562,207,-97,562,194,0,559,200,-96,559,187,1,562,193,-95,562,180,1,569,190,-95,569,177,1,576,193,-95,576,180,0,579,200,-96,579,187,-1,576,207,-97,576,194],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xffbf27,[-1,667,210,-97,667,197,-1,660,207,-97,660,194,0,657,200,-96,657,187,1,660,193,-95,660,180,1,667,190,-95,667,177,1,674,193,-95,674,180,0,677,200,-96,677,187,-1,674,207,-97,674,194],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[542807,[-164,236,120,-263,441,76,-184,225,110,-275,435,70,-192,218,87,-279,431,57,-182,219,64,-273,432,44,-160,228,54,-261,437,38,-140,239,64,-249,443,44,-132,246,87,-245,447,57,-142,245,110,-251,446,70],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]],[0xffbf27,[114,808,80,236,744,49,118,817,76,240,753,45,118,821,66,240,757,35,114,819,56,236,755,25,108,810,52,230,746,21,104,801,56,226,737,25,104,797,66,226,733,35,108,799,76,230,735,45],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xffbf27,[1,373,185,97,373,171,1,380,182,97,380,168,0,383,175,96,383,161,-1,380,168,95,380,154,-1,373,165,95,373,151,-1,366,168,95,366,154,0,363,175,96,363,161,1,366,182,97,366,168],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xffbf27,[1,471,210,97,471,197,1,478,207,97,478,194,0,481,200,96,481,187,-1,478,193,95,478,180,-1,471,190,95,471,177,-1,464,193,95,464,180,0,461,200,96,461,187,1,464,207,97,464,194],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xffbf27,[1,569,210,97,569,197,1,576,207,97,576,194,0,579,200,96,579,187,-1,576,193,95,576,180,-1,569,190,95,569,177,-1,562,193,95,562,180,0,559,200,96,559,187,1,562,207,97,562,194],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xffbf27,[1,667,210,97,667,197,1,674,207,97,674,194,0,677,200,96,677,187,-1,674,193,95,674,180,-1,667,190,95,667,177,-1,660,193,95,660,180,0,657,200,96,657,187,1,660,207,97,660,194],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[542807,[164,236,120,263,441,76,142,245,110,251,446,70,132,246,87,245,447,57,140,239,64,249,443,44,160,228,54,261,437,38,182,219,64,273,432,44,192,218,87,279,431,57,184,225,110,275,435,70],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]],[542807,[0,756,154,0,888,141,-77,756,133,-70,888,122,-133,756,77,-122,888,70,-154,756,0,-141,888,0,-133,756,-77,-122,888,-70,-77,756,-133,-70,888,-122,0,756,-154,0,888,-141,77,756,-133,70,888,-122,133,756,-77,122,888,-70,154,756,0,141,888,0,133,756,77,122,888,70,77,756,133,70,888,122],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]],[0xffbf27,[0,866,145,0,884,143,-72,866,126,-71,884,124,-126,866,72,-124,884,72,-145,866,0,-143,884,0,-126,866,-72,-124,884,-71,-72,866,-126,-72,884,-124,0,866,-145,0,884,-143,72,866,-126,71,884,-124,126,866,-72,124,884,-72,145,866,0,143,884,0,126,866,72,124,884,71,72,866,126,72,884,124],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]]],hip:[[1712178,[0,-141,114,80,-141,99,139,-141,57,160,-141,0,139,-141,-57,80,-141,-99,0,-141,-114,-80,-141,-99,-139,-141,-57,-160,-141,0,-139,-141,57,-80,-141,99,0,-47,172,138,-47,149,239,-47,86,276,-47,0,239,-47,-86,138,-47,-149,0,-47,-172,-138,-47,-149,-239,-47,-86,-276,-47,0,-239,-47,86,-138,-47,149,0,101,168,106,101,145,184,101,84,213,101,0,184,101,-84,106,101,-145,0,101,-168,-106,101,-145,-184,101,-84,-213,101,0,-184,101,84,-106,101,145],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,25,25,26,27,27,28,29,29,30,31,31,32,33,33,34,35,35,25,27,27,29,31,31,33,35,27,31,35]],[0xffbf27,[0,22,237,0,132,228,-103,22,214,-99,132,205,-185,22,148,-178,132,142,-231,22,53,-222,132,51,-231,22,-53,-222,132,-51,-185,22,-148,-178,132,-142,-103,22,-214,-99,132,-205,0,22,-237,0,132,-228,103,22,-214,99,132,-205,185,22,-148,178,132,-142,231,22,-53,222,132,-51,231,22,53,222,132,51,185,22,148,178,132,142,103,22,214,99,132,205],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,20,21,23,20,23,22,22,23,25,22,25,24,5,3,1,1,27,25,25,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,25,25,21,17,17,13,9,9,5,25,25,17,9,24,25,27,24,27,26,26,27,1,26,1,0,26,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,24,26,26,2,6,6,10,14,14,18,22,22,26,6,6,14,22]],[542807,[0,65,240,0,83,238,-104,65,216,-103,83,214,-188,65,150,-186,83,148,-234,65,53,-232,83,53,-234,65,-53,-232,83,-53,-188,65,-150,-186,83,-148,-104,65,-216,-103,83,-214,0,65,-240,0,83,-238,104,65,-216,103,83,-214,188,65,-150,186,83,-148,234,65,-53,232,83,-53,234,65,53,232,83,53,188,65,150,186,83,148,104,65,216,103,83,214],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,12,14,15,12,15,13,14,16,17,14,17,15,16,18,19,16,19,17,18,20,21,18,21,19,20,22,23,20,23,21,22,24,25,22,25,23,1,3,5,5,7,9,9,11,13,13,15,17,17,19,21,21,23,25,25,27,1,1,5,9,9,13,17,17,21,25,25,1,9,9,17,25,24,26,27,24,27,25,26,0,1,26,1,27,2,0,26,26,24,22,22,20,18,18,16,14,14,12,10,10,8,6,6,4,2,2,26,22,22,18,14,14,10,6,6,2,22,22,14,6]],[0xffbf27,[20,74,281,35,89,258,40,94,228,35,89,198,20,74,175,32,61,281,56,67,258,65,69,228,56,67,198,32,61,175,32,45,281,56,39,258,65,37,228,56,39,198,32,45,175,20,32,281,35,17,258,40,12,228,35,17,198,20,32,175,0,27,281,0,9,258,0,2,228,0,9,198,0,27,175,-20,32,281,-35,17,258,-40,12,228,-35,17,198,-20,32,175,0,53,289,-32,45,281,-56,39,258,-65,37,228,-56,39,198,-32,45,175,0,53,167,-32,61,281,-56,67,258,-65,69,228,-56,67,198,-32,61,175,-20,74,281,-35,89,258,-40,94,228,-35,89,198,-20,74,175,0,78,281,0,97,258,0,104,228,0,97,198,0,78,175],[51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48]],[0xffbf27,[-2,45,261,-124,-210,222,27,34,239,-103,-219,205,18,42,203,-109,-212,179,-16,59,203,-135,-200,179,-28,60,239,-144,-199,205],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,1,3,5,5,7,9,5,9,1,6,8,9,6,9,7,8,0,1,8,1,9,2,0,8,8,6,4,8,4,2]],[0xffbf27,[2,45,261,124,-210,222,28,60,239,144,-199,205,16,59,203,135,-200,179,-18,42,203,109,-212,179,-27,34,239,103,-219,205],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,1,3,5,5,7,9,5,9,1,6,8,9,6,9,7,8,0,1,8,1,9,2,0,8,8,6,4,8,4,2]]],arm:[[43672,[0,-521,81,40,-521,70,70,-521,40,81,-521,0,70,-521,-40,40,-521,-70,0,-521,-81,-40,-521,-70,-70,-521,-40,-81,-521,0,-70,-521,40,-40,-521,70,0,-430,107,52,-430,93,89,-430,54,103,-430,0,89,-430,-54,52,-430,-93,0,-430,-107,-52,-430,-93,-89,-430,-54,-103,-430,0,-89,-430,54,-52,-430,93,0,-315,117,60,-315,101,105,-315,58,121,-315,0,105,-315,-58,60,-315,-101,0,-315,-117,-60,-315,-101,-105,-315,-58,-121,-315,0,-105,-315,58,-60,-315,101,0,-237,149,76,-237,129,132,-237,74,152,-237,0,132,-237,-74,76,-237,-129,0,-237,-149,-76,-237,-129,-132,-237,-74,-152,-237,0,-132,-237,74,-76,-237,129,0,-146,145,80,-146,126,138,-146,72,159,-146,0,138,-146,-72,80,-146,-126,0,-146,-145,-80,-146,-126,-138,-146,-72,-159,-146,0,-138,-146,72,-80,-146,126,0,1,158,77,1,137,133,1,79,154,1,0,133,1,-79,77,1,-137,0,1,-158,-77,1,-137,-133,1,-79,-154,1,0,-133,1,79,-77,1,137,0,109,108,48,109,94,84,109,54,97,109,0,84,109,-54,48,109,-94,0,109,-108,-48,109,-94,-84,109,-54,-97,109,0,-84,109,54,-48,109,94,0,145,40,20,145,35,36,145,20,41,145,0,36,145,-20,20,145,-35,0,145,-40,-20,145,-35,-36,145,-20,-41,145,0,-36,145,20,-20,145,35],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,48,47,48,59,36,37,49,36,49,48,37,38,50,37,50,49,38,39,51,38,51,50,39,40,52,39,52,51,40,41,53,40,53,52,41,42,54,41,54,53,42,43,55,42,55,54,43,44,56,43,56,55,44,45,57,44,57,56,45,46,58,45,58,57,46,47,59,46,59,58,59,48,60,59,60,71,48,49,61,48,61,60,49,50,62,49,62,61,50,51,63,50,63,62,51,52,64,51,64,63,52,53,65,52,65,64,53,54,66,53,66,65,54,55,67,54,67,66,55,56,68,55,68,67,56,57,69,56,69,68,57,58,70,57,70,69,58,59,71,58,71,70,71,60,72,71,72,83,60,61,73,60,73,72,61,62,74,61,74,73,62,63,75,62,75,74,63,64,76,63,76,75,64,65,77,64,77,76,65,66,78,65,78,77,66,67,79,66,79,78,67,68,80,67,80,79,68,69,81,68,81,80,69,70,82,69,82,81,70,71,83,70,83,82,83,72,84,83,84,95,72,73,85,72,85,84,73,74,86,73,86,85,74,75,87,74,87,86,75,76,88,75,88,87,76,77,89,76,89,88,77,78,90,77,90,89,78,79,91,78,91,90,79,80,92,79,92,91,80,81,93,80,93,92,81,82,94,81,94,93,82,83,95,82,95,94,95,84,85,85,86,87,87,88,89,89,90,91,91,92,93,93,94,95,95,85,87,87,89,91,91,93,95,87,91,95]],[542807,[0,-408,129,0,-387,135,-64,-408,112,-67,-387,117,-112,-408,64,-117,-387,68,-129,-408,0,-135,-387,0,-112,-408,-64,-117,-387,-67,-64,-408,-112,-68,-387,-117,0,-408,-129,0,-387,-135,64,-408,-112,67,-387,-117,112,-408,-64,117,-387,-68,129,-408,0,135,-387,0,112,-408,64,117,-387,67,64,-408,112,68,-387,117],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]],[0xffbf27,[0,-372,129,0,-351,135,-64,-372,112,-67,-351,117,-112,-372,64,-117,-351,68,-129,-372,0,-135,-351,0,-112,-372,-64,-117,-351,-67,-64,-372,-112,-68,-351,-117,0,-372,-129,0,-351,-135,64,-372,-112,67,-351,-117,112,-372,-64,117,-351,-68,129,-372,0,135,-351,0,112,-372,64,117,-351,67,64,-372,112,68,-351,117],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]],[542807,[0,-344,129,0,-323,135,-64,-344,112,-67,-323,117,-112,-344,64,-117,-323,68,-129,-344,0,-135,-323,0,-112,-344,-64,-117,-323,-67,-64,-344,-112,-68,-323,-117,0,-344,-129,0,-323,-135,64,-344,-112,67,-323,-117,112,-344,-64,117,-323,-68,129,-344,0,135,-323,0,112,-344,64,117,-323,67,64,-344,112,68,-323,117],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]],[0xffbf27,[0,-75,-136,0,-275,-120,11,-75,-140,11,-275,-124,15,-76,-151,15,-276,-135,11,-77,-162,11,-277,-146,0,-77,-166,0,-277,-150,-11,-77,-162,-11,-277,-146,-15,-76,-151,-15,-276,-135,-11,-75,-140,-11,-275,-124],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]]],forearm:[[43672,[0,-452,75,36,-452,65,63,-452,38,73,-452,0,63,-452,-38,36,-452,-65,0,-452,-75,-36,-452,-65,-63,-452,-38,-73,-452,0,-63,-452,38,-36,-452,65,0,-350,89,44,-350,77,75,-350,44,87,-350,0,75,-350,-44,44,-350,-77,0,-350,-89,-44,-350,-77,-75,-350,-44,-87,-350,0,-75,-350,44,-44,-350,77,0,-145,124,64,-145,107,111,-145,62,128,-145,0,111,-145,-62,64,-145,-107,0,-145,-124,-64,-145,-107,-111,-145,-62,-128,-145,0,-111,-145,62,-64,-145,107,0,-58,126,60,-58,109,105,-58,63,121,-58,0,105,-58,-63,60,-58,-109,0,-58,-126,-60,-58,-109,-105,-58,-63,-121,-58,0,-105,-58,63,-60,-58,109,0,54,81,42,54,70,73,54,40,84,54,0,73,54,-40,42,54,-70,0,54,-81,-42,54,-70,-73,54,-40,-84,54,0,-73,54,40,-42,54,70,0,88,39,22,88,34,37,88,20,43,88,0,37,88,-20,22,88,-34,0,88,-39,-22,88,-34,-37,88,-20,-43,88,0,-37,88,20,-22,88,34],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,48,47,48,59,36,37,49,36,49,48,37,38,50,37,50,49,38,39,51,38,51,50,39,40,52,39,52,51,40,41,53,40,53,52,41,42,54,41,54,53,42,43,55,42,55,54,43,44,56,43,56,55,44,45,57,44,57,56,45,46,58,45,58,57,46,47,59,46,59,58,59,48,60,59,60,71,48,49,61,48,61,60,49,50,62,49,62,61,50,51,63,50,63,62,51,52,64,51,64,63,52,53,65,52,65,64,53,54,66,53,66,65,54,55,67,54,67,66,55,56,68,55,68,67,56,57,69,56,69,68,57,58,70,57,70,69,58,59,71,58,71,70,71,60,61,61,62,63,63,64,65,65,66,67,67,68,69,69,70,71,71,61,63,63,65,67,67,69,71,63,67,71]],[542807,[0,-403,94,0,-188,129,-47,-403,81,-64,-188,112,-81,-403,47,-112,-188,64,-94,-403,0,-129,-188,0,-81,-403,-47,-112,-188,-64,-47,-403,-81,-64,-188,-112,0,-403,-94,0,-188,-129,47,-403,-81,64,-188,-112,81,-403,-47,112,-188,-64,94,-403,0,129,-188,0,81,-403,47,112,-188,64,47,-403,81,64,-188,112],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]],[0xffbf27,[0,-376,99,0,-357,103,-50,-376,86,-52,-357,89,-86,-376,50,-89,-357,52,-99,-376,0,-103,-357,0,-86,-376,-50,-89,-357,-52,-50,-376,-86,-52,-357,-89,0,-376,-99,0,-357,-103,50,-376,-86,52,-357,-89,86,-376,-50,89,-357,-52,99,-376,0,103,-357,0,86,-376,50,89,-357,52,50,-376,86,52,-357,89],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]],[0xffbf27,[0,-323,108,0,-304,112,-54,-323,93,-56,-304,97,-93,-323,54,-97,-304,56,-108,-323,0,-112,-304,0,-93,-323,-54,-97,-304,-56,-54,-323,-93,-56,-304,-97,0,-323,-108,0,-304,-112,54,-323,-93,56,-304,-97,93,-323,-54,97,-304,-56,108,-323,0,112,-304,0,93,-323,54,97,-304,56,54,-323,93,56,-304,97],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]],[0xffbf27,[0,-271,116,0,-252,120,-58,-271,100,-60,-252,104,-100,-271,58,-104,-252,60,-116,-271,0,-120,-252,0,-100,-271,-58,-104,-252,-60,-58,-271,-100,-60,-252,-104,0,-271,-116,0,-252,-120,58,-271,-100,60,-252,-104,100,-271,-58,104,-252,-60,116,-271,0,120,-252,0,100,-271,58,104,-252,60,58,-271,100,60,-252,104],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]],[0xffbf27,[0,-223,124,0,-204,128,-62,-223,107,-64,-204,110,-107,-223,62,-110,-204,64,-124,-223,0,-128,-204,0,-107,-223,-62,-110,-204,-64,-62,-223,-107,-64,-204,-110,0,-223,-124,0,-204,-128,62,-223,-107,64,-204,-110,107,-223,-62,110,-204,-64,124,-223,0,128,-204,0,107,-223,62,110,-204,64,62,-223,107,64,-204,110],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]],[542807,[33,-443,94,57,-404,54,66,-389,0,57,-404,-54,33,-443,-94,53,-476,94,92,-461,54,107,-455,0,92,-461,-54,53,-476,-94,53,-516,94,92,-531,54,107,-537,0,92,-531,-54,53,-516,-94,33,-549,94,57,-588,54,66,-603,0,57,-588,-54,33,-549,-94,0,-562,94,0,-610,54,0,-628,0,0,-610,-54,0,-562,-94,-33,-549,94,-57,-588,54,-66,-603,0,-57,-588,-54,-33,-549,-94,0,-496,108,-53,-516,94,-92,-531,54,-107,-537,0,-92,-531,-54,-53,-516,-94,0,-496,-108,-53,-476,94,-92,-461,54,-107,-455,0,-92,-461,-54,-53,-476,-94,-33,-443,94,-57,-404,54,-66,-389,0,-57,-404,-54,-33,-443,-94,0,-430,94,0,-382,54,0,-364,0,0,-382,-54,0,-430,-94],[48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50]],[0xda8850,[-54,-579,-47,54,-579,-46,-54,-558,-55,54,-558,-55,-54,-549,-77,54,-549,-76,-54,-558,-98,54,-558,-98,-54,-579,-106,54,-579,-106,-54,-600,-98,54,-600,-98,-54,-609,-77,54,-609,-76,-54,-600,-55,54,-600,-55],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xda8850,[-54,-579,4,54,-579,5,-54,-558,-4,54,-558,-4,-54,-549,-26,54,-549,-25,-54,-558,-47,54,-558,-47,-54,-579,-56,54,-579,-55,-54,-600,-47,54,-600,-47,-54,-609,-26,54,-609,-25,-54,-600,-4,54,-600,-4],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xda8850,[-54,-579,55,54,-579,56,-54,-558,47,54,-558,47,-54,-549,25,54,-549,26,-54,-558,4,54,-558,4,-54,-579,-5,54,-579,-4,-54,-600,4,54,-600,4,-54,-609,25,54,-609,26,-54,-600,47,54,-600,47],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]],[0xda8850,[-54,-579,106,54,-579,106,-54,-558,98,54,-558,98,-54,-549,76,54,-549,77,-54,-558,55,54,-558,55,-54,-579,46,54,-579,47,-54,-600,55,54,-600,55,-54,-609,76,54,-609,77,-54,-600,98,54,-600,98],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]],[0xffbf27,[97,-454,48,110,-428,28,114,-419,0,110,-428,-28,97,-454,-48,108,-476,48,128,-466,28,135,-462,0,128,-466,-28,108,-476,-48,108,-502,48,128,-512,28,135,-516,0,128,-512,-28,108,-502,-48,97,-524,48,110,-550,28,114,-559,0,110,-550,-28,97,-524,-48,80,-532,48,80,-564,28,80,-576,0,80,-564,-28,80,-532,-48,63,-524,48,50,-550,28,46,-559,0,50,-550,-28,63,-524,-48,80,-489,56,52,-502,48,32,-512,28,25,-516,0,32,-512,-28,52,-502,-48,80,-489,-56,52,-476,48,32,-466,28,25,-462,0,32,-466,-28,52,-476,-48,63,-454,48,50,-428,28,46,-419,0,50,-428,-28,63,-454,-48,80,-446,48,80,-414,28,80,-402,0,80,-414,-28,80,-446,-48],[48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,36,51,4,50,49,2,50,2,3,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,14,13,18,14,18,19,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,19,18,23,19,23,24,17,16,21,17,21,22,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,36,41,46,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47,36,46,51,45,44,49,45,49,50]]],thigh:[[1712178,[0,-635,87,44,-635,75,77,-635,44,89,-635,0,77,-635,-44,44,-635,-75,0,-635,-87,-44,-635,-75,-77,-635,-44,-89,-635,0,-77,-635,44,-44,-635,75,0,-523,116,58,-523,100,100,-523,58,115,-523,0,100,-523,-58,58,-523,-100,0,-523,-116,-58,-523,-100,-100,-523,-58,-115,-523,0,-100,-523,58,-58,-523,100,0,-304,148,74,-304,128,129,-304,74,149,-304,0,129,-304,-74,74,-304,-128,0,-304,-148,-74,-304,-128,-129,-304,-74,-149,-304,0,-129,-304,74,-74,-304,128,0,-51,161,82,-51,139,141,-51,80,163,-51,0,141,-51,-80,82,-51,-139,0,-51,-161,-82,-51,-139,-141,-51,-80,-163,-51,0,-141,-51,80,-82,-51,139,0,61,118,60,61,102,105,61,59,121,61,0,105,61,-59,60,61,-102,0,61,-118,-60,61,-102,-105,61,-59,-121,61,0,-105,61,59,-60,61,102],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,48,47,48,59,36,37,49,36,49,48,37,38,50,37,50,49,38,39,51,38,51,50,39,40,52,39,52,51,40,41,53,40,53,52,41,42,54,41,54,53,42,43,55,42,55,54,43,44,56,43,56,55,44,45,57,44,57,56,45,46,58,45,58,57,46,47,59,46,59,58,59,48,49,49,50,51,51,52,53,53,54,55,55,56,57,57,58,59,59,49,51,51,53,55,55,57,59,51,55,59]],[542807,[0,-445,185,90,-445,160,155,-445,92,179,-445,0,155,-445,-92,90,-445,-160,0,-445,-185,-90,-445,-160,-155,-445,-92,-179,-445,0,-155,-445,92,-90,-445,160,0,-353,172,91,-353,149,158,-353,86,182,-353,0,158,-353,-86,91,-353,-149,0,-353,-172,-91,-353,-149,-158,-353,-86,-182,-353,0,-158,-353,86,-91,-353,149,0,-51,169,84,-51,146,145,-51,84,167,-51,0,145,-51,-84,84,-51,-146,0,-51,-169,-84,-51,-146,-145,-51,-84,-167,-51,0,-145,-51,84,-84,-51,146,0,30,128,66,30,111,113,30,64,131,30,0,113,30,-64,66,30,-111,0,30,-128,-66,30,-111,-113,30,-64,-131,30,0,-113,30,64,-66,30,111],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,37,37,38,39,39,40,41,41,42,43,43,44,45,45,46,47,47,37,39,39,41,43,43,45,47,39,43,47]],[0xffbf27,[0,-450,189,0,-417,187,-94,-450,164,-93,-417,162,-164,-450,95,-162,-417,94,-189,-450,0,-187,-417,0,-164,-450,-94,-162,-417,-93,-95,-450,-164,-94,-417,-162,0,-450,-189,0,-417,-187,94,-450,-164,93,-417,-162,164,-450,-95,162,-417,-94,189,-450,0,187,-417,0,164,-450,94,162,-417,93,95,-450,164,94,-417,162],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]],[0xffbf27,[0,-430,200,0,-15,179,-17,-430,193,-17,-15,172,-24,-431,176,-24,-16,155,-17,-432,159,-17,-17,138,0,-432,152,0,-17,131,17,-432,159,17,-17,138,24,-431,176,24,-16,155,17,-430,193,17,-15,172],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]]],shin:[[1712178,[0,-571,87,42,-571,75,72,-571,44,83,-571,0,72,-571,-44,42,-571,-75,0,-571,-87,-42,-571,-75,-72,-571,-44,-83,-571,0,-72,-571,44,-42,-571,75,0,-357,106,47,-357,92,81,-357,53,94,-357,0,81,-357,-53,47,-357,-92,0,-357,-106,-47,-357,-92,-81,-357,-53,-94,-357,0,-81,-357,53,-47,-357,92,0,-202,123,60,-202,107,103,-202,62,119,-202,0,103,-202,-62,60,-202,-107,0,-202,-123,-60,-202,-107,-103,-202,-62,-119,-202,0,-103,-202,62,-60,-202,107,0,-117,118,55,-117,102,95,-117,59,110,-117,0,95,-117,-59,55,-117,-102,0,-117,-118,-55,-117,-102,-95,-117,-59,-110,-117,0,-95,-117,59,-55,-117,102,0,4,106,56,4,92,96,4,53,111,4,0,96,4,-53,56,4,-92,0,4,-106,-56,4,-92,-96,4,-53,-111,4,0,-96,4,53,-56,4,92,0,85,76,34,85,66,59,85,38,68,85,0,59,85,-38,34,85,-66,0,85,-76,-34,85,-66,-59,85,-38,-68,85,0,-59,85,38,-34,85,66],[1,0,11,11,10,9,9,8,7,7,6,5,5,4,3,3,2,1,1,11,9,9,7,5,5,3,1,9,5,1,11,0,12,11,12,23,0,1,13,0,13,12,1,2,14,1,14,13,2,3,15,2,15,14,3,4,16,3,16,15,4,5,17,4,17,16,5,6,18,5,18,17,6,7,19,6,19,18,7,8,20,7,20,19,8,9,21,8,21,20,9,10,22,9,22,21,10,11,23,10,23,22,23,12,24,23,24,35,12,13,25,12,25,24,13,14,26,13,26,25,14,15,27,14,27,26,15,16,28,15,28,27,16,17,29,16,29,28,17,18,30,17,30,29,18,19,31,18,31,30,19,20,32,19,32,31,20,21,33,20,33,32,21,22,34,21,34,33,22,23,35,22,35,34,35,24,36,35,36,47,24,25,37,24,37,36,25,26,38,25,38,37,26,27,39,26,39,38,27,28,40,27,40,39,28,29,41,28,41,40,29,30,42,29,42,41,30,31,43,30,43,42,31,32,44,31,44,43,32,33,45,32,45,44,33,34,46,33,46,45,34,35,47,34,47,46,47,36,48,47,48,59,36,37,49,36,49,48,37,38,50,37,50,49,38,39,51,38,51,50,39,40,52,39,52,51,40,41,53,40,53,52,41,42,54,41,54,53,42,43,55,42,55,54,43,44,56,43,56,55,44,45,57,44,57,56,45,46,58,45,58,57,46,47,59,46,59,58,59,48,60,59,60,71,48,49,61,48,61,60,49,50,62,49,62,61,50,51,63,50,63,62,51,52,64,51,64,63,52,53,65,52,65,64,53,54,66,53,66,65,54,55,67,54,67,66,55,56,68,55,68,67,56,57,69,56,69,68,57,58,70,57,70,69,58,59,71,58,71,70,71,60,61,61,62,63,63,64,65,65,66,67,67,68,69,69,70,71,71,61,63,63,65,67,67,69,71,63,67,71]],[542807,[0,-542,95,0,-232,128,-47,-542,82,-64,-232,111,-82,-542,48,-111,-232,64,-95,-542,0,-128,-232,0,-82,-542,-47,-111,-232,-64,-48,-542,-82,-64,-232,-111,0,-542,-95,0,-232,-128,47,-542,-82,64,-232,-111,82,-542,-48,111,-232,-64,95,-542,0,128,-232,0,82,-542,47,111,-232,64,48,-542,82,64,-232,111],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]],[0xffbf27,[0,-266,135,0,-243,138,-67,-266,117,-69,-243,120,-117,-266,68,-120,-243,69,-135,-266,0,-138,-243,0,-117,-266,-67,-120,-243,-69,-68,-266,-117,-69,-243,-120,0,-266,-135,0,-243,-138,67,-266,-117,69,-243,-120,117,-266,-68,120,-243,-69,135,-266,0,138,-243,0,117,-266,67,120,-243,69,68,-266,117,69,-243,120],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]],[0xffbf27,[0,-314,130,0,-291,133,-65,-314,112,-66,-291,115,-112,-314,65,-115,-291,66,-130,-314,0,-133,-291,0,-112,-314,-65,-115,-291,-66,-65,-314,-112,-66,-291,-115,0,-314,-130,0,-291,-133,65,-314,-112,66,-291,-115,112,-314,-65,115,-291,-66,130,-314,0,133,-291,0,112,-314,65,115,-291,66,65,-314,112,66,-291,115],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]],[0xffbf27,[0,-465,113,0,-442,116,-56,-465,98,-58,-442,100,-98,-465,56,-100,-442,58,-113,-465,0,-116,-442,0,-98,-465,-56,-100,-442,-58,-56,-465,-98,-58,-442,-100,0,-465,-113,0,-442,-116,56,-465,-98,58,-442,-100,98,-465,-56,100,-442,-58,113,-465,0,116,-442,0,98,-465,56,100,-442,58,56,-465,98,58,-442,100],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,12,13,15,12,15,14,14,15,17,14,17,16,16,17,19,16,19,18,18,19,21,18,21,20,5,3,1,1,23,21,21,19,17,17,15,13,13,11,9,9,7,5,5,1,21,21,17,13,13,9,5,21,13,5,20,21,23,20,23,22,22,23,1,22,1,0,22,0,2,2,4,6,6,8,10,10,12,14,14,16,18,18,20,22,22,2,6,6,10,14,14,18,22,6,14,22]]],shoe:[[1052443,[144,-68,110,194,-52,64,213,-46,0,194,-52,-64,144,-68,-110,186,-82,110,268,-76,64,298,-74,0,268,-76,-64,186,-82,-110,186,-100,110,268,-106,64,298,-108,0,268,-106,-64,186,-100,-110,144,-114,110,194,-130,64,213,-136,0,194,-130,-64,144,-114,-110,75,-119,110,75,-139,64,75,-147,0,75,-139,-64,75,-119,-110,6,-114,110,-44,-130,64,-63,-136,0,-44,-130,-64,6,-114,-110,75,-91,127,-36,-100,110,-118,-106,64,-148,-108,0,-118,-106,-64,-36,-100,-110,75,-91,-127,-36,-82,110,-118,-76,64,-148,-74,0,-118,-76,-64,-36,-82,-110,6,-68,110,-44,-52,64,-63,-46,0,-44,-52,-64,6,-68,-110,75,-63,110,75,-43,64,75,-35,0,75,-43,-64,75,-63,-110],[50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,36,51,4,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,6,5,10,6,10,11,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,19,18,23,19,23,24,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,24,23,28,24,28,29,22,21,26,22,26,27,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,37,30,42,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47,36,46,51]],[542807,[134,-22,103,181,0,60,198,8,0,181,0,-60,134,-22,-103,174,-41,103,250,-32,60,277,-29,0,250,-32,-60,174,-41,-103,174,-63,103,250,-72,60,277,-75,0,250,-72,-60,174,-63,-103,134,-82,103,181,-104,60,198,-112,0,181,-104,-60,134,-82,-103,70,-89,103,70,-116,60,70,-126,0,70,-116,-60,70,-89,-103,6,-82,103,-41,-104,60,-58,-112,0,-41,-104,-60,6,-82,-103,70,-52,119,-34,-63,103,-110,-72,60,-137,-75,0,-110,-72,-60,-34,-63,-103,70,-52,-119,-34,-41,103,-110,-32,60,-137,-29,0,-110,-32,-60,-34,-41,-103,6,-22,103,-41,0,60,-58,8,0,-41,0,-60,6,-22,-103,70,-15,103,70,12,60,70,22,0,70,12,-60,70,-15,-103],[36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,47,30,0,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,36,4,9,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,8,7,12,8,12,13,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,11,10,15,11,15,16,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,35,34,40,35,40,41,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,39,38,43,39,43,44,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49,42,30,47]],[0xffbf27,[36,47,94,61,77,54,70,89,0,61,77,-54,36,47,-94,57,22,94,98,33,54,113,38,0,98,33,-54,57,22,-94,57,-10,94,98,-21,54,113,-26,0,98,-21,-54,57,-10,-94,36,-35,94,61,-65,54,70,-77,0,61,-65,-54,36,-35,-94,1,-45,94,1,-82,54,1,-96,0,1,-82,-54,1,-45,-94,-34,-35,94,-59,-65,54,-68,-77,0,-59,-65,-54,-34,-35,-94,1,6,108,-55,-10,94,-96,-21,54,-111,-26,0,-96,-21,-54,-55,-10,-94,1,6,-108,-55,22,94,-96,33,54,-111,38,0,-96,33,-54,-55,22,-94,-34,47,94,-59,77,54,-68,89,0,-59,77,-54,-34,47,-94,1,57,94,1,94,54,1,108,0,1,94,-54,1,57,-94],[47,30,0,36,51,4,50,49,2,50,2,3,48,47,0,48,0,1,51,50,3,51,3,4,49,48,1,49,1,2,36,4,9,3,2,7,3,7,8,1,0,5,1,5,6,4,3,8,4,8,9,2,1,6,2,6,7,0,30,5,8,7,12,8,12,13,6,5,10,6,10,11,9,8,13,9,13,14,7,6,11,7,11,12,5,30,10,36,9,14,11,10,15,11,15,16,14,13,18,14,18,19,12,11,16,12,16,17,10,30,15,36,14,19,13,12,17,13,17,18,19,18,23,19,23,24,17,16,21,17,21,22,15,30,20,36,19,24,18,17,22,18,22,23,16,15,20,16,20,21,24,23,28,24,28,29,22,21,26,22,26,27,20,30,25,36,24,29,23,22,27,23,27,28,21,20,25,21,25,26,29,28,34,29,34,35,27,26,32,27,32,33,25,30,31,36,29,35,28,27,33,28,33,34,26,25,31,26,31,32,35,34,40,35,40,41,33,32,38,33,38,39,31,30,37,36,35,41,34,33,39,34,39,40,32,31,37,32,37,38,39,38,43,39,43,44,37,30,42,36,41,46,40,39,44,40,44,45,38,37,42,38,42,43,41,40,45,41,45,46,42,30,47,36,46,51,45,44,49,45,49,50,43,42,47,43,47,48,46,45,50,46,50,51,44,43,48,44,48,49]],[0xf6f5ec,[51,-11,-96,51,-11,96,44,-8,-96,44,-8,96,41,-1,-96,41,-1,96,44,6,-96,44,6,96,51,9,-96,51,9,96,58,6,-96,58,6,96,61,-1,-96,61,-1,96,58,-8,-96,58,-8,96],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xf6f5ec,[89,-14,-96,89,-14,96,82,-11,-96,82,-11,96,79,-4,-96,79,-4,96,82,3,-96,82,3,96,89,6,-96,89,6,96,96,3,-96,96,3,96,99,-4,-96,99,-4,96,96,-11,-96,96,-11,96],[0,1,3,0,3,2,2,3,5,2,5,4,4,5,7,4,7,6,6,7,9,6,9,8,8,9,11,8,11,10,10,11,13,10,13,12,5,3,1,1,15,13,13,11,9,9,7,5,5,1,13,13,9,5,12,13,15,12,15,14,14,15,1,14,1,0,14,0,2,2,4,6,6,8,10,10,12,14,14,2,6,6,10,14]],[0xf6f5ec,[127,-17,-96,127,-17,96,120,-14,-96,120,-14,96,117,-7,-96,117,-7,96,120,0,-96,120,0,96,127,3,-96,127,3,96,134,0,-96,134,0,96,137,-7,-96,137,-7,96,134,-14,-96,134,-14,96],[0,2,3,0,3,1,2,4,5,2,5,3,4,6,7,4,7,5,6,8,9,6,9,7,8,10,11,8,11,9,10,12,13,10,13,11,1,3,5,5,7,9,9,11,13,13,15,1,1,5,9,9,13,1,12,14,15,12,15,13,14,0,1,14,1,15,2,0,14,14,12,10,10,8,6,6,4,2,2,14,10,10,6,2]]]}},sv=(e,t,n)=>new J(e,t,n),cv=e=>Math.min(1,Math.max(0,e)),lv=e=>(e=cv(e))*e*(3-2*e),{sin:uv,cos:dv,PI:fv}=Math;function pv(e,t){let n=new ms;e.add(n);let r=[{pos:[],rgb:[]},{pos:[],rgb:[]}];function i(e,t,n=[0,0,0],i=[0,0,0],a=.23){let{pos:o,rgb:s}=r[+(typeof e==`string`)],c=new xs(e),l=new xo(...i,`YXZ`),u=sv(...n);function d(e,t,n){for(let r of[e,t,n])o.push(r.x,r.y,r.z),s.push(c.r,c.g,c.b)}let f=1-2*a,p=[[-f,-1],[f,-1],[1,-f],[1,f],[f,1],[-f,1],[-1,f],[-1,-f]],m;t.forEach(([e,n,r,i=0,a=0],o)=>{let s=p.map(([t,o])=>sv(i+t*n/2,e,a+o*r/2).applyEuler(l).add(u));if(m)for(let e=0;e<8;e++){let t=(e+1)%8;d(m[e],s[e],s[t]),d(m[e],s[t],m[t])}for(let e=2;e<8;e++)o||d(s[0],s[e-1],s[e]),o===t.length-1&&d(s[0],s[e],s[e-1]);m=s})}return{shell:i,plate:function(e,t,n,r,a,o,s,c=0,l=0,u=0,d=.18){i(e,[[-o/2,a,s],[o/2,a,s]],[t,n,r],[c,l,u],d)},panel:function(e,t,n,i,a=0,o=!1){let{pos:s,rgb:c}=r[+(typeof e==`string`)],l=new xs(e),u=n.map(([e,n,r=i])=>(o?sv(-t*r,n,e):sv(e,n,t*r)).multiplyScalar(.001)),d=u.reduce((e,t)=>e.add(t),sv()).divideScalar(u.length);d[o?`x`:`z`]+=(o?-1:1)*a*t*.001;let f=0;for(let e=0;e<n.length;e++){let[t,r]=n[e],[i,a]=n[(e+1)%n.length];f+=t*a-i*r}t*f<0&&u.reverse(),u.forEach((e,t)=>{for(let n of[d,e,u[(t+1)%u.length]])s.push(n.x,n.y,n.z),c.push(l.r,l.g,l.b)})},finish:function(){return r.forEach(({pos:e,rgb:r},i)=>{if(!e.length)return;let a=new bl;a.setAttribute(`position`,new ol(e,3)),a.setAttribute(`color`,new ol(r,3)),a.computeVertexNormals(),n.add(new Cu(a,t[i]))}),n}}}var Q=1118754,mv=2435134,hv=6514561,gv=0xb1bdcf,_v=[[0xf2f7ff,3424606,0xffc107,`#39faff`],[0xf8156f,3609646,0xff619c,`#ff55c2`],[0xff6a09,6500390,0xffcf38,`#ffbf35`],[9888545,2176044,0xb1ee1e,`#aaff18`],[0xfff3d7,5319058,0xffb947,`#c478ff`],[0xffffff,2171702,0xd01931,`#ff364a`],[1332713,1060232,0xffbf27,`#ffbb33`],[43672,542807,0xffbf27,`#46ffcb`]];function vv(e){let t=[new Sd({vertexColors:!0,metalness:.19,roughness:.55}),new au({vertexColors:!0,toneMapped:!1})],[n,r,i,a]=_v[e],o=e===0,s=e===1,c=e===2,l=e===3,u=e===4,d=e===5,f=e===6,p=e===7,m=ov[e],h=[1,.82,1.35,.87,1.07,.85,1.16,.92][e],g=new ms,_=new ms;g.add(_);let v=(e=_)=>pv(e,t),y=(e,t,n,r)=>{let i=new ms;return e.add(i),i.position.set(t,n,r),i};function b(e,n=h){let r=new ms,i=[],a=[];for(let[t,n,r]of m[e]){let e=new xs(t);for(let t of r){let r=t*3;i.push(n[r]/1e3,n[r+1]/1e3,n[r+2]/1e3),a.push(e.r,e.g,e.b)}}let o=new bl;return o.setAttribute(`position`,new ol(i,3)),o.setAttribute(`color`,new ol(a,3)),o.computeVertexNormals(),r.add(new Cu(o,t[0])),r.scale.set(n,1,n),_.add(r),r}function x(e){if(m){let e=b(`arm`),t=b(`forearm`);return{arm:e,forearm:t,mark:y(t,0,f?-.692:-.607,0)}}let t=v(),d=v(),p=c?1.49:s?.82:l?.84:o?1.09:1;t.shell(Q,[[-.467,.181,.191],[-.282,.245,.219],[-.031,.233,.218],[.084,.15,.151]]),t.plate(hv,0,-.308,0,.227,.067,.225),t.shell(s?Q:n,[[-.195,.291,.305],[-.085,.357,.38],[.098,.33,.353],[.172,.205,.218]]),t.plate(i,0,-.13,0,.346,.039,.36),t.plate(mv,0,.013,e*.183,.188,.113,.044),t.plate(a,0,.013,e*.209,.117,.029,.012);for(let e of[-1,1]){let o=(n,r,i,a=0)=>t.panel(n,e,i,r,a);if(o(Q,199,[[-165,-69],[-157,72],[-92,139],[94,132],[154,21],[103,-94],[-74,-106]],20),o(s?mv:n,219,[[-155,-55],[-146,56],[-87,124],[80,117],[135,23],[87,-77],[-68,-91]],15),c){o(i,237,[[-146,-31],[-131,48],[123,77],[98,-6]]);for(let e=-1;e<=1;e++){let t=e*74;o(Q,241,[[t-47,-11],[t-1,62],[t+34,66],[t-11,-7]])}}else u?(o(i,236,[[-133,48],[15,-13],[114,32],[74,-17],[9,-48],[-109,1]]),o(r,239,[[-46,33],[0,82],[48,32],[0,-19]]),o(a,243,[[-20,32],[0,58],[21,32],[0,8]])):(o(Q,238,[[-121,92],[-21,77],[73,-62],[14,-75]]),o(s?n:r,239,[[-75,107],[6,97],[111,-21],[79,-53]]),o(a,242,[[-46,23],[-21,21],[30,-47],[4,-52]]));for(let n of[-109,80])t.plate(hv,n/1e3,n<0?-.038:.072,e*.242,.029,.027,.015);t.plate(r,0,-.237,.101*e,.183,.072,.045),t.plate(i,0,-.236,.126*e,.099,.022,.011)}if(c)for(let n=-1;n<=1;n++)t.plate(Q,n*.072,-.13,e*.181,.035,.042,.008,0,0,.4);(u||l)&&t.shell(n,[[-.077,.204,.167],[.107,.29,.171],[.342,.013,.021,-.123,e*.228]],[0,0,e*.082]);let{plate:h,shell:g}=d;h(hv,0,0,0,.196,.185,.247,fv/2,0,0,.287),h(Q,0,0,e*.108,.143,.134,.09,fv/2,0,0,.287),g(r,[[-.454,.217,.231],[-.163,.27,.275],[-.044,.201,.178]]),g(n,[[-.39,.241,.239],[-.178,.32,.33],[-.055,.251,.29]]),h(mv,0,-.229,e*.141,.145,.25,.061,0,0,.08),h(a,0,-.217,e*.176,.034,.179,.013,0,0,.08),h(i,0,-.35,0,.274,.033,.276);for(let e of[-1,1]){let t=(t,n,r,i=0)=>d.panel(t,e,r,n,i);t(Q,181,[[-116,-332],[-153,-174],[-98,-77],[106,-88],[137,-204],[79,-332]],14),t(n,199,[[-97,-326],[-132,-175],[-88,-92],[91,-99],[114,-211],[66,-318]],12),t(mv,214,[[-74,-273],[-91,-156],[-57,-122],[49,-119],[66,-235],[9,-306]]),t(a,219,[[-39,-245],[-56,-146],[-11,-143],[14,-253],[4,-282]]),t(gv,219,[[13,-156],[31,-147],[49,-219],[27,-231]]),t(Q,174,[[-79,-407],[-121,-388],[-97,-371],[109,-368],[89,-407]]),t(mv,151,[[-156,-546],[-128,-434],[67,-424],[123,-522],[86,-592],[-104,-599]]),t(n,162,[[-145,-531],[-117,-453],[29,-433],[93,-501],[49,-561],[-82,-571]],15),t(Q,181,[[-101,-463],[-65,-465],[-7,-557],[-37,-559]]);for(let t=0;t<3;t++)h(c?i:gv,-.085+.077*t,-.6,e*.137,.061,.076,.037,0,0,-.067);h(r,0,0,e*.161,.118,.035,.025,0,0,.67),h(i,0,0,e*.177,.049,.049,.021,0,0,.67)}l&&g(gv,[[-.858,.005,.007,.136,e*.126],[-.361,.176,.065,0,e*.206],[-.119,.097,.05,0,e*.196]]),l&&d.panel(a,e,[[127,-842,130],[85,-354,238],[52,-383,232]],236),h(Q,0,-.504,0,.249,.215,.247),h(n,-.042,-.508,0,.197,.175,.257);for(let e=0;e<4;e++)h(mv,0,-.596,(e-1.5)*.063,.187,.092,.053),h(c?i:hv,-.082,-.594,(e-1.5)*.063,.069,.085,.052);h(r,.116,-.492,-e*.07,.09,.146,.133,0,0,.364),u&&(h(i,0,-.633,0,.242,.054,.234,0,0,0,.293),h(r,0,-.658,0,.198,.031,.194,0,0,0,.293),h(a,0,-.675,0,.14,.028,.135,0,0,0,.293),h(`#ffffff`,0,-.691,0,.071,.014,.07,0,0,0,.293));let _=t.finish(),x=d.finish();return _.scale.set(p,1,p),x.scale.set(p,1,p),{arm:_,forearm:x,mark:y(x,0,u?-.696:-.635,0)}}function S(e){if(m){let e=b(`thigh`),t=b(`shin`),n=b(`shoe`);return{thigh:e,shin:t,shoe:n,mark:y(n,.3,0,0)}}let t=v(),c=v(),u=v();t.shell(Q,[[-.574,.214,.207],[-.245,.295,.279],[-.032,.307,.305],[.079,.203,.213]]),t.plate(r,0,-.222,0,.296,.262,.299),t.plate(o?mv:n,.017,-.223,e*.117,.235,.334,.135,0,0,.077),t.plate(i,.012,-.316,e*.189,.186,.045,.012),t.plate(hv,0,-.423,0,.271,.048,.25);for(let e of[-1,1])t.panel(Q,e,[[-126,-139],[-24,-96],[99,-137],[91,-328],[28,-367],[-81,-327]],192),t.panel(o?r:n,e,[[-103,-154],[-18,-111],[81,-149],[69,-316],[21,-346],[-70,-317]],198,16),t.panel(mv,e,[[-82,-152],[13,-188],[29,-304],[-34,-272]],216),t.panel(i,e,[[-58,-174],[-15,-195],[-9,-224],[-51,-204]],218),t.panel(i,e,[[-48,-222],[-8,-244],[-4,-268],[-46,-247]],218);c.plate(mv,0,0,0,.242,.226,.3,fv/2,0,0,.29),c.plate(n,.097,-.006,0,.16,.224,.255,0,0,.14),c.plate(Q,0,0,e*.155,.183,.18,.024,fv/2,0,0,.29),c.plate(a,0,0,e*.173,.089,.089,.017,fv/2,0,0,.29),c.shell(r,[[-.58,.184,.201],[-.221,.305,.316,-.038],[-.087,.22,.247]]),c.shell(o?mv:n,[[-.493,.129,.176,.042],[-.236,.178,.274,.059],[-.108,.116,.232,.091]]),c.plate(a,.076,-.273,e*.12,.038,.186,.027,0,0,-.078),c.plate(hv,0,-.484,0,.242,.059,.224);for(let e of[-1,1]){c.panel(Q,e,[[-143,-108],[81,-112],[96,-281],[13,-447],[-67,-426],[-179,-229]],164),c.panel(o?r:n,e,[[-127,-122],[66,-139],[74,-278],[-12,-411],[-56,-388],[-157,-223]],177,18),c.panel(mv,e,[[-87,-152],[48,-173],[47,-269],[0,-326],[-46,-283]],199),c.panel(a,e,[[-6,-195],[19,-207],[16,-272],[-11,-304]],204),c.plate(hv,0,0,.17*e,.135,.136,.024,0,0,.785,.277),c.plate(Q,0,0,.184*e,.101,.106,.021,0,0,.785,.277),c.plate(a,0,0,.196*e,.052,.053,.016,0,0,.785,.277),u.plate(hv,-.063,.015,.133*e,.151,.052,.026,0,0,-.32),u.plate(r,.105,.013,.122*e,.074,.113,.02,0,0,-.41),u.plate(a,-.107,-.055,.139*e,.075,.021,.019);for(let t=0;t<4;t++)u.plate(Q,.04+.061*t,-.108,.129*e,.021,.042,.016,0,0,-.31)}(s||l)&&c.shell(n,[[-.372,.131,.134,-.099],[-.202,.143,.153,-.175],[.016,.004,.004,-.399]]),u.shell(Q,[[-.144,.434,.239,.079],[-.061,.451,.25,.073],[.031,.356,.227,.024],[.098,.204,.225]]),u.plate(i,.079,-.106,0,.447,.036,.25),u.plate(n,.194,-.046,0,.235,.108,.26,0,0,-.182),u.plate(mv,-.09,-.017,0,.106,.158,.251);let d=t.finish(),f=c.finish(),p=u.finish();for(let e of[d,f,p])e.scale.set(h,1,h);return{thigh:d,shin:f,shoe:p,mark:y(p,.32,0,0)}}let C=function(){if(m)return b(`torso`);let{plate:e,shell:t,finish:d}=v();t(Q,[[-.034,.323,.317],[.264,.31,.25],[.594,.594,.441],[.74,.494,.323],[.838,.252,.218]]),e(mv,0,.88,0,.209,.274,.226);for(let t=0;t<3;t++)e(hv,0,.85+.042*t,0,.224,.019,.232);for(let t=0;t<3;t++)e(t===1?r:mv,0,.147+t*.108,.063,.354+t*.053,.094,.252,.085),e(hv,0,.172+t*.108,-.157,.166,.075,.096),e(Q,0,.114+t*.108,.148,.374+t*.047,.021,.103),e(o?hv:n,0,.152+t*.108,.191,.238+t*.046,.047,.032,0,0,.053);t(o?r:n,[[.383,.365,.362],[.563,.654,.485],[.705,.719,.427],[.772,.53,.344]]);for(let l of[-1,1]){if(e(o?Q:r,l*.166,.596,.185,.277,.158,.105,.052,l*.209,l*.27),e(a,l*.153,.616,.245,.206,.023,.018,0,l*.209,l*.275),e(i,l*.227,.749,-.032,.089,.056,.362,0,-l*.232),e(mv,l*.13,.501,-.223,.18,.393,.151,-.155),c){e(hv,l*.202,.722,-.326,.109,.481,.115,-.177),e(Q,l*.202,.938,-.367,.12,.071,.12,-.177);for(let t=0;t<3;t++)e(Q,l*.202,.792+.033*t,-.343,.124,.016,.126,-.177);e(i,l*.207,.497,.208,.172,.074,.074,0,l*.177,l*.25);for(let t=-1;t<2;t++)e(Q,l*(.21+.051*t),.5+.011*t,.247,.029,.067,.012,0,l*.177,-l*.37)}(u||s)&&t(n,[[-.06,.068,.118],[.143,.127,.213,l*.041,-.051],[.395,.011,.026,l*.224,-.302]],[l*.239,.69,-.206])}e(Q,0,.545,.242,.159,.167,.052,0,0,.785),e(a,0,.548,.271,.091,.092,.018,0,0,.785),e(`#ffffff`,0,.548,.285,.043,.044,.012,0,0,.785),o||l?(t(o?i:r,[[.698,.337,.327],[.796,.457,.426,0,.012],[.901,.428,.381,0,-.011]],void 0,[.174,0,.084]),e(o?0xe68a03:n,0,.809,.012,.43,.053,.428,-.126,0,-.095),e(o?i:Q,0,.849,.025,.465,.106,.444,-.205,0,.137),e(o?0xffd00d:r,0,.784,.043,.458,.082,.443,.197,0,-.207)):e(r,0,.784,0,.422,.134,.362),u&&(e(i,0,.811,0,.46,.038,.374),e(r,0,.558,.239,.236,.243,.065,0,0,.785),e(i,0,.558,.277,.186,.189,.021,0,0,.785),e(a,0,.558,.293,.139,.14,.021,0,0,.785),e(`#ffffff`,0,.558,.312,.061,.061,.015,0,0,.785));let f=d();return f.scale.set(h,1,h),f}(),w=function(){if(m)return b(`head`,1);let{plate:e,shell:t,panel:u,finish:d}=v(),f=(e,t,n,r=0)=>{for(let i of[-1,1])u(e,i,n,t,r,!0)},p=(t,n,r,i,a,o)=>e(t,-n,r,i,a*2,o,a*2,0,0,fv/2,.293);if(o){t(0xe69c71,[[.005,.109,.098,0,.104],[.043,.216,.247,0,.033],[.101,.279,.288,0,.018],[.225,.31,.319],[.293,.25,.24]]),e(4597035,0,.056,.157,.112,.009,.017,0,0,.066),t(0xffb388,[[.088,.045,.028,0,.177],[.101,.048,.057,0,.179],[.164,.029,.013,0,.161]]);for(let t of[-1,1])e(4271666,.074*t,.169,.161,.111,.024,.029,0,t*.23,t*.21),e(t===-1?a:Q,.071*t,.145,.164,.075,.017,.025,0,t*.21,t*.15);t(2434617,[[.045,.189,.094,0,-.088],[.153,.314,.201,0,-.053],[.26,.301,.279]]),f(Q,161,[[-50,110],[32,172],[120,180],[111,123],[14,80]]),f(hv,166,[[-46,116],[18,155],[57,148],[25,120]]),f(Q,153,[[41,114],[78,102],[96,46,120],[66,29,101],[46,47,125]]),f(4608107,158,[[48,103],[69,92],[81,52,133],[53,62]]);for(let e of[-1,1])p(Q,e*.16,.123,-.017,.059,.04),p(gv,e*.181,.123,-.017,.043,.009),p(mv,e*.186,.123,-.017,.035,.014),p(a,e*.196,.123,-.017,.016,.008);let n=(e,t)=>u(e,1,t,173,0,!0);n(Q,[[40,183],[126,188,146],[187,143,37],[157,106,109],[78,108]]),n(29853,[[66,173],[129,166,155],[191,143,42],[142,119,128],[100,132]]),n(a,[[49,168],[135,161,153],[195,139,42],[148,129,127],[98,142]]),n(`#f2ffff`,[[116,149,163],[172,150,108],[177,136,92],[137,137,147]]),t(8555434,[[.185,.304,.314,0,-.008],[.261,.36,.353],[.344,.23,.216,0,-.049]]);for(let e=0;e<12;e++){let n=uv(e*2.4),r=dv(e*2.4);t([0xf7faff,0xe7eaff,0xbfc4e0][e%3],[[.192,.109,.103,n*.113,r*.114],[.291,.122,.186,n*.132,r*.139-.028],[.355+.054*uv(e*4),.071,.14,n*.164,r*.138-.098],[.415+.056*uv(e*3.2+1),.001,.002,n*.234,r*.142-.23]])}f(0xc3cde7,183,[[-250,194],[-85,241],[67,261],[10,184],[-113,167]],15),f(0xfffffc,194,[[-275,234],[-120,266],[94,290],[22,229],[-105,201]],16),f(0xf6f6ff,193,[[10,254],[111,303],[158,253,135],[75,175]],16),f(0xd2d8ec,149,[[110,281],[178,301,87],[202,135,66],[149,201]],10),f(0xffffff,157,[[97,305],[125,347],[231,323,67],[266,250,20],[171,267]],15),t(0xf9faff,[[.124,.009,.01,.028,.215],[.229,.124,.116,0,.156],[.298,.165,.129,-.035,.108]])}else if(t(Q,[[-.006,.107,.122,0,.086],[.066,.236,.267,0,.045],[.173,.313,.35,0,.014],[.247,.289,.304,0,-.018],[.295,.216,.218,0,-.044]]),c){t(n,[[.196,.36,.359],[.273,.371,.369],[.316,.293,.312]],void 0,void 0,.113),t(mv,[[.009,.268,.212,0,.061],[.124,.332,.262,0,.066],[.139,.336,.261,0,.059]]),e(Q,0,.162,.128,.394,.094,.184),f(a,201,[[22,159],[67,183],[184,183],[184,143],[67,143]]),f(a,201,[[184,183],[226,183,125],[226,143,125],[184,143]]),e(a,0,.163,.22,.25,.04,.012),e(`#fff8bf`,0,.163,.227,.25,.018,.008),f(n,201,[[-184,195],[-130,298],[103,302],[214,242,123],[206,209,132],[-9,192]],17),f(i,205,[[38,198],[181,211,169],[218,210,104],[161,195,155]]),f(r,218,[[-100,203],[-86,274],[-66,278],[-71,201]]),f(n,183,[[-120,72],[-124,187],[-79,223],[29,209],[10,106],[-60,72]],18),f(n,183,[[18,46],[50,126],[122,122],[98,29]],10);for(let e=0;e<3;e++)f(Q,197,[[36+16*e,67],[51+16*e,110],[59+16*e,110],[46+16*e,67]]);e(hv,0,.062,.193,.244,.117,.044,-.164);for(let t=-3;t<=3;t++)e(Q,t*.036,.062,.216,.019,.089,.017,-.164);for(let e of[-1,1])p(Q,.202*e,.147,-.079,.046,.021),p(gv,.216*e,.147,-.079,.025,.011),p(mv,.226*e,.25,.027,.015,.013)}else if(s){t(1117730,[[.022,.163,.16,0,.082],[.139,.33,.389],[.228,.325,.373],[.304,.228,.264,0,-.054],[.34,.15,.166,0,-.092]]),f(526363,172,[[11,181],[156,267,117],[208,185,22],[176,41,59],[105,3,55],[11,73]],8),f(3481656,167,[[-183,219],[-109,315],[19,307],[166,241,98],[55,217]],16),f(n,180,[[-68,267],[63,291,144],[207,229,38],[131,247,138],[34,254]]),f(a,190,[[15,251],[131,171],[131,123]]),f(a,190,[[131,171],[203,127,87],[217,103,0],[217,69,0],[203,93,87],[131,123]]),f(`#fff1fd`,193,[[65,201],[131,154],[131,137]]),f(`#fff1fd`,193,[[131,154],[210,116,87],[222,96,0],[222,79,0],[210,99,87],[131,137]]),f(n,173,[[-130,107],[-60,165],[91,50,141],[111,-8,71],[0,20]]),f(n,176,[[-415,448],[-220,392],[10,252],[-96,187]],27),f(9246795,181,[[-368,269],[-143,280],[9,215],[-141,176]],13),f(i,193,[[-315,375],[-220,352],[-115,260]]);for(let e of[-1,1])p(Q,.182*e,.135,-.052,.096,.076),p(n,.221*e,.135,-.052,.078,.014),p(Q,.231*e,.135,-.052,.063,.016),p(mv,.241*e,.135,-.052,.046,.012),p(a,.249*e,.135,-.052,.023,.008)}else if(l){f(mv,172,[[-189,122],[-148,291],[18,333],[198,210,128],[142,105],[-39,67]],15),f(gv,159,[[-42,41],[57,126],[162,85,133],[193,-52,28],[74,-4,112]],12),f(Q,172,[[-41,41],[64,100],[142,58,157],[183,-38,68],[76,18,123]]);for(let e=0;e<3;e++)f(hv,182,[[19+32*e,61-10*e],[45+32*e,92-10*e],[58+32*e,81-10*e],[25+32*e,44-10*e]]);f(527124,189,[[-13,180],[82,207],[237,180,29],[176,61,84],[86,80]]),f(a,213,[[39,168],[136,159],[218,112,87],[133,105],[84,131]]),f(`#f8ffcb`,219,[[83,150],[145,146],[201,116,118],[126,125]]),f(n,198,[[-167,17],[-109,178],[67,214],[18,119]],14),f(Q,202,[[-260,128],[-120,287],[114,235],[296,146,3],[62,182]],15),f(n,209,[[-351,355],[-114,315],[107,240],[-52,211],[-154,242]],18),f(i,206,[[-44,248],[124,255],[312,151,2],[130,181,160]]),f(mv,208,[[-213,404],[27,336],[236,233,62],[149,234,154],[-40,262]],25),f(n,220,[[-233,372],[-128,353],[108,274]]),t(n,[[.155,.029,.044,0,.28],[.26,.096,.202,0,.109],[.434,.005,.015,0,-.216]])}else t(n,[[.156,.35,.322],[.239,.363,.383],[.329,.248,.236,0,-.042]]),f(Q,171,[[-81,186],[87,231],[203,171,59],[151,32,83],[27,54]],8),f(r,186,[[52,165],[149,177,155],[216,113,25],[150,91,147]]),f(a,191,[[53,171],[138,157,169],[216,119,41],[136,109,158]]),f(`#ffeaff`,193,[[93,151],[135,142,179],[197,121,89],[135,122,166]]),f(i,189,[[-144,46],[-59,205],[78,183],[136,48,125],[21,-57,143],[-89,-76]],19),f(n,201,[[-123,32],[-61,192],[37,175],[101,43,169],[6,-39],[-88,-58]],17),f(hv,197,[[113,92],[173,65,124],[184,1,52],[130,-17,114]]),f(i,204,[[-219,107],[-118,245],[164,218,155],[217,174,35],[29,200],[-64,173]],11),f(i,212,[[-94,196],[-136,293],[-178,515],[-63,339],[48,217]],34),f(0xffe995,221,[[-174,485],[-112,367],[3,239],[-74,276]],20),f(i,187,[[34,211],[23,411],[89,294],[166,218,139]],21),t(i,[[.131,.018,.038,0,.189],[.234,.156,.134,0,.166],[.317,.107,.105,0,.146],[.503,.008,.021,0,.026]]),e(r,0,.26,.227,.114,.117,.024,0,0,.785),e(a,0,.26,.244,.078,.082,.023,0,0,.785);return d()}();w.scale.setScalar(c?1.32:f?1.33:1.18);let T=d?b(`tail`,1):null;T&&(w.add(T),T.position.set(0,.31,-.167));let E=y(w,o?-.121:-.091,[.145,.122,.163,.126,.13,.15,.15,.15][e],m?.14:o?.17:.19),D=[x(-1),x(1)],O=[S(-1),S(1)],k=v();k.shell(Q,[[-.138,.28,.221],[.034,.507,.351],[.131,.447,.317]]),k.plate(r,0,.071,0,.523,.088,.366),k.plate(i,0,.069,.187,.158,.085,.031);let A=m?b(`hip`):k.finish();A.scale.set(h,1,h);let j=[];if(o||l||s)for(let e=0;e<6;e++){let t=v(),r=o?i:n;t.shell(r,[[-.156,(o?.218:.122)-e*.019,.04],[.009,(o?.237:.141)-e*.019,.04]],[0,0,0],[0,0,-fv/2]),o&&t.plate(0xd77f00,-.072,-.071+e*.009,.022,.146,.037,.011,0,0,-.061),j.push(t.finish())}let M=sv(),N=sv(),P=sv(),F=sv(),I=sv();function ee(e,t,n){e.position.copy(t),I.subVectors(n,t).normalize(),e.rotation.set(-Math.asin(I.z),0,Math.atan2(I.x,-I.y),`ZXY`)}function te(e,t,n,r,i,a){let o=a?.552:.433;M.subVectors(r,n);let s=Math.min(M.length()/2,o-1e-4);M.normalize(),a?N.set(-M.y,M.x,i*.12):N.set(M.y,-Math.max(.25,M.x),i*.39),N.addScaledVector(M,-M.dot(N)).normalize();let c=Math.sqrt(o*o-s*s);if(P.copy(n).addScaledVector(M,s),a&&P.y+N.y*c<.16){let e=I.crossVectors(M,N).normalize();e.z*i<0&&e.negate();let t=Math.acos(cv((P.y-.16)/Math.max(.001,-N.y*c)));N.multiplyScalar(dv(t)).addScaledVector(e,uv(t))}P.addScaledVector(N,c),F.copy(n).addScaledVector(M,2*s),ee(e,n,P),ee(t,P,F)}let L=sv(),R=sv(),z=sv(),B=sv(),V=sv(),ne=sv(),re=[L,R,z,B],ie=re.map(()=>sv()),ae=``,oe=0,se=0,ce=.77,le=0,ue=0,de=1.16,fe=0,pe=0,me=y(_,0,0,0),he=y(_,0,0,0);return{root:g,pose:function(t,n,r=1/60){let i=t.state||`idle`,a=cv(t.progress||0),o=!ae;i!==ae&&(oe=0),ae=i,oe+=r;let m=n*[4.7,5.8,3.7,5.1,3.4,6.3,7.4,3.6][e]+e*1.42,g=uv(m)*[.029,.046,.017,.023,.014,.052,.031,.024][e],_=[1.108,1.109,1.035,.975,1.125,1.118,1.075,.991][e]+g,v=.035*dv(m*.5),y=.79+.054*uv(m),b=[-.105,-.08,-.189,-.36,-.01,.02,-.224,-.065][e]+g*.45,x=-.05,S=1.14,E=0,k=0,M=[.48,.43,.54,.62,.41,.53,.44,.67][e],N=.33*h+.03,P=0;if(L.set(.703,_+.644+g,-N*.81),R.set(.217,_+.706,.04+N),z.set(M,.144,-.17),B.set(-M,.144,.19),d?(y-=.37,L.set(.81,_+.56,-N),R.set(.29,_+.42,N),z.y+=.07+g,E=-.3):f?(v+=.046*dv(m),L.set(.65,_+.75,-N*.63),R.set(.42,_+.82,N*.77)):p?(y-=.31,L.set(.96,_+.61+g,-N*.6),R.set(-.17,_+.163,N)):l?(L.set(.77,_+.326,-N),R.set(-.21,_+.106,N)):u?(L.set(.785,_+.54,-N),R.set(-.219,_-.036,N)):c?(R.set(.157,_+.393,N),L.set(.81,_+.503,-N)):s&&(L.set(.69,_+.769,-N),R.set(.34,_+.57,N),z.y+=.091,E=-.32),i===`walk`){se+=r*Math.min(15,Math.max(7,Math.abs(t.vx||0)*3.75))*(t.face||1)*(Math.sign(t.vx)||1);let e=uv(se),n=dv(se);z.x+=e*.231,B.x-=e*.231,z.y+=Math.max(0,n)*.206,B.y+=Math.max(0,-n)*.206,E-=Math.max(0,n)*.34,k-=Math.max(0,-n)*.34,_-=.053*Math.abs(e),y-=e*.24,b-=.12*Math.sign((t.vx||0)*t.face),L.x-=e*.136,R.x+=e*.149}if(i===`jump`||t.airborne){let e=cv(.5-(t.vy||0)/16);z.set(.419,.766-.396*e,-.14),B.set(-.56,.32+.205*e,.14),E=-.128,k=-.82,b+=.09-.17*e,R.x-=.215}if((i===`crouch`||i===`block`&&t.low)&&(_=.605,v=-.145,b=-.411,y=.87,L.set(.65,1.121,-N),R.set(.268,1.298,N),B.set(-.775,.21,.173),k=-.663),i===`block`&&(t.low||(v=-.125,_=.954,b=-.232),y=1.206,L.set(.506,_+.875,-.136),R.set(.454,_+.829,.191),x=-.19),i===`dash`&&(b=-.696,_=.761,z.set(.698,.194,-.143),B.set(-.795,.265,.19),k=-.75,L.set(.735,1.252,-N),R.set(-.447,1.01,N)),i===`charge`&&(_=.906+.012*uv(n*14),b=-.221,y=.361,x=-.23,z.x=.667,B.x=-.619,L.set(.576,1.187+.04*uv(m),-.191),R.set(-.417,1.161+.04*uv(m),.281)),i===`hit`){let e=1-lv(a);if(v=-.139*e,b=.429*e,x=.38*e,y=.583,L.set(.611,1.238,-N),R.set(-.732,1.153,N),z.y+=e*.186,t.airborne||t.launched){let e=cv(t.vy/9),n=cv(-t.vy/12),r=t.airborne?1:1-lv(a*2);b+=r*(.31+.53*e-.96*n),x+=r*(.26+.49*e-.85*n),y+=.37*r,L.lerp(V.set(.47,1.32-.54*e+.44*n,-N),r),R.lerp(V.set(-.92,1.58-.71*e+.54*n,N),r),z.lerp(V.set(.648,.46+.34*n,-.21),r),B.lerp(V.set(-.119-.44*n,.192+.46*n,.2),r),E=-.536*r,k=-1.071*r}}if(i===`ko`){let e=lv(oe/.54);_=1.05-.793*e+.056*Math.sin(fv*e),v=-.261*e,b=1.52*e,y=1.278,x=1.469*e,L.set(-.688,.298,-.44),R.set(-.689,.298,.459),z.set(.836,.171,-.146),B.set(.719,.177,.218),E=1.157*e,k=.868*e}if(i===`win`){let e=lv(oe/.486);y=.234,S=.456,x=.123,_=1.131,b=.031,L.set(.568,1.074,-.183),R.set(-.369-.204*uv(fv*e),1.065+1.537*e,N)}function I(e,t){let n=lv((a-e*.36)/(e*.64));return[n*(1-lv((a-t)/(1-t))),lv(a/(e*.4))*(1-n)]}let ee=[`punch`,`airjab`,`airkick`,`spike`,`kick`,`heavy`,`laser`,`rocket`,`uppercut`,`sweep`,`dropkick`].includes(i);if(i===`punch`){let[e,t]=I(.27,.45);y+=.04*e+.25*t,b+=(-.072-b)*e,L.lerp(V.set(.476,1.701,-.275),t).lerp(V.set(1.23,1.666,-.16),e),R.x+=.117*e}if(i===`airjab`){let[e,n]=I(.235,.472);P=+(t.jabs===2);let r=P?R:L,i=P?L:R,a=P?1:-1,o=t.jabs===3?.248:t.jabs===2?-.148:.048;v+=.059*e-.12*n,y+=P?1.68*e-.264*n:.41*n-.22*e,b+=.18*n-.221*e,x+=o*e*.39,r.lerp(V.set(.061,1.407,a*N),n).lerp(V.set(1.113,1.631+o,a*.121),e),i.lerp(V.set(.132,1.654,-a*N),e),z.set(.503,.849-.166*a*e,-.175),B.set(-.672,.493+.184*a*e,.217),E=-.49,k=-.91}if(i===`airkick`){let[e,t]=I(.262,.472);v+=.268*e,_+=.116*t,y+=.981*e-.48*t,b+=.745*e-.32*t,z.lerp(V.set(.22,1.153,-.188),t).lerp(V.set(1.032,1.412,-.153),e),B.lerp(V.set(-.682,.492,.212),e),L.lerp(V.set(.247,1.827,-N),e),R.lerp(V.set(-1.082,1.114,N),e),E=.293*e-.955*t,k=-.782}if(i===`spike`){let[e,t]=I(.291,.519),n=lv((a-.181)/.195);if(v+=.108*e-.135*t,x-=.303*e,B.lerp(V.set(-.79,.374,.205),e),k=-.983,d)b+=1.05*e,y+=1.1*e,z.lerp(V.set(.64,2.16,-.16),t).lerp(V.set(1.41,1.54-.93*n,-.16),e),B.lerp(V.set(.52,.46,.22),t).lerp(V.set(.91,1.1,.17),e),E=.23*e,k=.46*e,L.lerp(V.set(-.15,1.54,-N),e),R.lerp(V.set(-1.22,1.36,N),e);else if(s){let r=lv((a-.104)/.135)*(1-lv((a-.34)/.293));b+=.727*e+.241*t,y+=.72*e,z.lerp(V.set(.212,1.917,-.143),t).lerp(V.set(1.462,1.78-1.291*n,-.151),r),L.lerp(V.set(.017,1.963,-N),e),R.lerp(V.set(-.933,1.265,N),e),E=.844*r-n*.859}else P=1,z.lerp(V.set(.445,.877,-.167),e),E=-.347,f?(y+=1.66*e-.48*t,b+=.47*t-.81*e,R.lerp(V.set(-.63,2.42,.23),t).lerp(V.set(1.51,1.42-.65*n,.08),e),L.lerp(V.set(.69,1.73,-.29),e)):p?(y+=1.64*e,b-=.88*e,L.lerp(V.set(-.71,2.12,-N),e),R.lerp(V.set(.04,1.96,N),t).lerp(V.set(1.47,.81,.065),e),z.lerp(V.set(-.61,.11,-.24),e)):c?(y+=.68*e,b+=.38*t-.798*e,_-=.201*e,L.lerp(V.set(-.037,2.549,-.382),t).lerp(V.set(1.394,.874,-.303),e),R.lerp(V.set(-.037,2.549,.382),t).lerp(V.set(1.394,.874,.303),e)):u?(y+=1.502*e,b+=.095*t-.097*e,L.lerp(V.set(-.831,1.793,-N),e),R.lerp(V.set(.371,1.731,N),t).lerp(V.set(1.407,1.329,.086),e),z.y+=.133*e):l?(y+=1.716*e-.68*t,b-=.405*e,L.lerp(V.set(-.691,1.757,-N),e),R.lerp(V.set(-.527,2.32,N),t).lerp(V.set(1.58,1.711-1.303*n,.121),e),z.lerp(V.set(-.411,.242,-.15),e)):(y+=1.55*e-.55*t,b-=.616*e-.242*t,L.lerp(V.set(.042,1.375,-N),e),R.lerp(V.set(-.337,2.514,N),t).lerp(V.set(1.328,.83,.137),e))}if(i===`heavy`&&d){let[e,t]=I(.339,.554);y+=2.3*e+1.38*t,b+=.5*e,v+=.136*e,L.lerp(V.set(-1,1.72,-N),e),R.lerp(V.set(.29,1.67,N),e),z.lerp(V.set(-.371,.931,-N),t).lerp(V.set(1.54,1.87,-.42+.78*lv((a-.28)/.32)),e),E=.61*e,B.x+=.27*e}if(i===`rocket`||i===`heavy`&&!s&&!d){let[e,t]=I(.364,.606);P=1,y-=.541*t-1.78*e,v+=.093*e-.185*t,_-=.195*t+.103*e,b+=.224*t-.236*e,L.lerp(V.set(.21,1.434,-N),e),R.lerp(V.set(-.521,1.48,N),t).lerp(V.set(1.55,1.548,.12),e),i===`heavy`&&f?(_-=.22*e,R.lerp(V.set(1.18,1.032,.51-.57*lv((a-.28)/.29)),e),L.lerp(V.set(.49,1.8,-.21),e),y+=.36*e):i===`heavy`&&p?(y-=1.07*e,L.lerp(V.set(.12,1.34,-.23),t).lerp(V.set(1.3,1.25,-.19),e),R.lerp(V.set(1.36,1.68,.19),e),b-=.17*e):i===`heavy`&&c?(L.lerp(V.set(.413,2.55,-.157),t),R.lerp(V.set(.322,2.65,.141),t),L.lerp(V.set(1.411,1.151,-.171),e),R.lerp(V.set(1.408,1.122,.17),e),y-=1.11*e):i===`heavy`&&l?R.y+=t*.881+e*(.337-lv((a-.374)/.193)*.631):i===`heavy`&&u&&(L.lerp(V.set(-.334,2.264,-.286),e),b+=.18*e),z.x+=.271*e,B.y+=.153*e,k-=.79*e}if(i===`uppercut`){let[e,t]=I(.303,.534);P=1,_-=.482*t,y+=1.515*e,b-=.42*t+.198*e,R.lerp(V.set(.051,.641,N),t).lerp(V.set(.915,2.697,.167),e),L.lerp(V.set(.23,1.44,-N),e),B.y+=.316*e,k=-.774*e}if(i===`kick`||i===`heavy`&&s){let e=i===`heavy`,[t,n]=I(e?.369:.312,.508);v+=.184*t,y+=.48*t,b+=.531*t;let r=e?2.232-lv((a-.351)/.207)*1.208:1.476;z.lerp(V.set(.248,e?1.72:.968,-.178),n).lerp(V.set(1.493,r,-.153),t),E+=.544*t-.541*n,B.x+=.254*t,R.lerp(V.set(-.934,1.541,N),t),L.lerp(V.set(.253,1.975,-N),t)}if(i===`sweep`){let[e,t]=I(.31,.501);_-=.61*(e+t),v+=.123*e,y-=.52*e,b+=.46*e,z.lerp(V.set(1.382,.199,-.121),e),B.lerp(V.set(-.926,.17,.174),e),R.lerp(V.set(-.66,.219,N),e),L.lerp(V.set(.417,.918,-N),e)}if(i===`dropkick`){let[e,t]=I(.36,.658);v+=.253*e,_-=.358*t+.521*e,b+=1.212*e,z.lerp(V.set(.28,.681,-.169),t).lerp(V.set(1.544,.756,-.143),e),B.lerp(V.set(-.052,.679,.179),t).lerp(V.set(1.416,.358,.157),e),L.lerp(V.set(-.794,1.449,-N),e),R.lerp(V.set(-.896,.61,N),e),E=.61*e,k=.621*e}if(i===`laser`){let[e,t]=I(.322,.67);v-=.145*e,_+=(.99-_)*e,x+=.254*t,S+=.221*e,b+=.386*t-.051*e,L.lerp(V.set(-.021,1.282,-N),e),R.lerp(V.set(-.644,1.303,N),e)}let ge=o?1:1-Math.exp(-r*(i===`airjab`?87:ee?59:i===`hit`?46:24));ne.lerp(V.set(v,_,0),ge),le+=(b-le)*ge,ce+=(y-ce)*ge,ue+=(x-ue)*ge,de+=(S-de)*ge,fe+=(E-fe)*ge,pe+=(k-pe)*ge;for(let e=0;e<4;e++)ie[e].lerp(re[e],ge);for(let e=0;e<2;e++){let t=ie[e+2],n=e?pe:fe;t.y=Math.max(t.y,.144*dv(n)+Math.max(-.3*uv(n),.146*uv(n))*h)}C.position.copy(ne),C.rotation.set(0,ce,le,`ZYX`),A.position.copy(ne),A.rotation.set(0,.66+ce*.206,le*.405,`ZYX`),w.position.set(0,.931,.041).applyQuaternion(C.quaternion).add(ne),w.rotation.set(0,de,ue,`ZYX`),T&&(T.rotation.x=.17*uv(m)+.29*cv(Math.abs(t.vx||0)/5)-ue*.42);for(let e=0;e<2;e++){let t=e*2-1,{arm:n,forearm:r}=D[e],{thigh:i,shin:a,shoe:o}=O[e];V.set(-t*.374*h,.669,0).applyQuaternion(C.quaternion).add(ne),te(n,r,V,ie[e],t,!1),V.set(-t*.149*h,0,0).applyQuaternion(A.quaternion).add(ne),te(i,a,V,ie[e+2],t,!0),o.position.copy(F),o.rotation.set(0,-t*.153,e?pe:fe,`ZYX`)}V.set(0,.838,-.179).applyQuaternion(C.quaternion).add(ne);let H=Math.min(1,Math.abs(t.vx||0)/4);for(let e=0;e<j.length;e++){let t=j[e];t.position.copy(V),t.rotation.z=.229+.057*e+.243*uv(n*6.4-e*.793)-H*.534,i===`ko`&&(t.rotation.z*=1-lv(oe/.4)),V.x-=.142*dv(t.rotation.z),V.y-=.142*uv(t.rotation.z)}for(let[e,t]of[[me,D[P].mark],[he,O[0].mark]])e.position.copy(t.position).multiply(t.parent.scale).applyQuaternion(t.parent.quaternion).add(t.parent.position)},eye:E,fist:me,foot:he,dispose:function(){g.traverse(e=>e.geometry?.dispose()),t.forEach(e=>e.dispose())}}}function yv(e){let t=new so(1,1,{samples:2,depthTexture:new sd(1,1)}),n=new ma,r=new bd({uniforms:{art:{value:t.texture},depthMap:{value:t.depthTexture},stepUV:{value:n}},depthWrite:!1,depthTest:!1,vertexShader:`varying vec2 tex;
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
       gl_FragColor=vec4(mix(paint,ink,outline*.91),alpha);
       #include <colorspace_fragment>
       gl_FragColor.rgb*=alpha;
     }`}),i=new Cu(new dd(2,2),r);i.frustumCulled=!1;let a=new tp;return(r,o,s,c)=>{if(t.width!==s||t.height!==c){t.setSize(s,c);let e=Math.max(1,c*.0021);n.set(e/s,e/c)}e.setRenderTarget(t),e.render(r,o),e.setRenderTarget(null),e.render(i,a)}}var bv=document.querySelector(`#fx`),xv=document.querySelector(`#models`),Sv=document.querySelector(`#back`),$=bv.getContext(`2d`),Cv=new Cs,wv=new op(-5,5,5,-1,.1,60);wv.position.z=15,Cv.add(new bf(0xfafaff,0xa99bc8,1.75));for(let[e,t,n,r,i]of[[0xfff6e5,2.35,2,4,5],[5037311,4,4,1,-3],[0xff348e,4,-4,2,-3]]){let a=new cp(e,t);a.position.set(n,r,i),Cv.add(a)}var Tv,Ev,ey=[],ty=0,ny=0,ry=0,iy=0,ay=[],oy=[],sy=0,cy=10,ly,uy=new J,dy=Array.from({length:105},()=>[Math.random(),Math.random(),Math.random()]),fy=(e,t,n)=>Math.max(t,Math.min(n,e));function py(){let e=Math.min(window.devicePixelRatio||1,1.6);ty=bv.width=Math.round(xv.clientWidth*e),ny=bv.height=Math.round(xv.clientHeight*e),Tv?.setSize(ty,ny,!1)}window.addEventListener(`resize`,py),py();function my(e){Tv||(Tv=new av({canvas:xv,alpha:!0,antialias:!1,powerPreference:`high-performance`}),Ev=yv(Tv)),py();for(let e of ey)Cv.remove(e.root),e.dispose();ey=e.map(e=>{let t=vv(e);return t.root.traverse(({material:e})=>{e?.isMeshStandardMaterial&&(e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
        float key = dot(normal, normalize(vec3(0.28,0.82,0.62)));
        float tone = .36 + .35 * smoothstep(-.06,.02,key) + .36 * smoothstep(.49,.54,key);
        vec3 paint = diffuseColor.rgb;
        vec3 cel = paint * tone * mix(vec3(.56,.61,.98),vec3(1.12,1.,.98),smoothstep(-.01,.59,key));
        float rim=pow(1.-abs(normal.z),2.);
        vec3 neon=mix(vec3(1.,.015,.26), vec3(.0,.73,1.), smoothstep(-.2,.2,normal.x));
        outgoingLight = mix(outgoingLight,cel,.58) + rim*neon*.55;
        outgoingLight += vec3(.4,.36,.4)*smoothstep(.982,.999,dot(normal,normalize(vec3(.14,.49,1.))));
        #include <opaque_fragment>
      `)})}),Cv.add(t.root),t}),sy=iy=0,cy=Math.max(8.2,ty/ny*5.65),ay=[],oy=[]}function hy(e,t){if(e.type!==`hit`&&e.type!==`block`)return;let n=[`uppercut`,`spike`,`heavy`,`airkick`,`rocket`,`dropkick`].includes(e.move);!t&&e.type===`hit`&&(iy=n?.075:.032),oy.push({...e,age:0,size:n?.72:.42});for(let n=0;n<(t?6:23);n++){let t=Math.random()*Math.PI*2,r=1+Math.random()*7;ay.push({x:e.x,y:e.y,vx:Math.cos(t)*r,vy:Math.sin(t)*r,life:.13+Math.random()*.2,color:e.type===`block`?`#5cffff`:n%2?`#ffca19`:`#fff5c1`})}}function gy(e,t,n,r,i,a){$.strokeStyle=i,$.lineWidth=a,$.beginPath(),$.moveTo(e,t),$.lineTo(n,r),$.stroke()}function _y(e,t,n,r){let i=$.createRadialGradient(e,t,0,e,t,n);i.addColorStop(0,r),i.addColorStop(1,r+`00`),$.fillStyle=i,$.fillRect(e-n,t-n,2*n,2*n)}function vy(e){return e.getWorldPosition(uy),[uy.x,uy.y]}function yy(e,t,n,r,i,a,o){if($.save(),$.translate(t,n),$.scale(r,1),$.globalAlpha=o?.64:.95,i&&$.rotate(e===4?-.45:-1.25),$.strokeStyle=a,$.lineWidth=.029,e===0)for(let e of[-1,1]){$.beginPath(),$.moveTo(.08,0);for(let t=1;t<9;t++)$.lineTo(-.145*t,e*(.13+Math.sin(t*2.2+ry*16)*.083));$.stroke()}else if(e===1||e===3){e===1&&!i&&$.rotate(-1.1),e===3&&$.rotate(-.6);for(let t=0;t<(e===1?1:3);t++)$.translate(0,t?.102:-.082),$.beginPath(),$.moveTo(.27,-.04),$.quadraticCurveTo(-.42,.45,-1.42,.02),$.quadraticCurveTo(-.55,.64,.27,-.04),$.fillStyle=a,$.fill(),$.strokeStyle=`#ffefff`,$.lineWidth=.012,$.stroke()}else if(e===2)for(let e of[-1,0,1]){let t=e*.127;gy(0,t,-1,t,a,.079),gy(-.75,t,-1,t,`#fff8bc`,.045)}else for(let e=0;e<3;e++)$.beginPath(),$.ellipse(.18-e*.16,0,.13,.31+e*.119,0,0,Math.PI*2),$.stroke();_y(0,0,.44,a),$.restore()}function by(e,t){let n=e.age/.22,r=e.type===`block`,i=r||e.perfect?`#6dffff`:`#ffba2a`,a=e.size*(.46+n);if($.save(),$.translate(e.x,e.y),$.globalAlpha=(1-n)*(t?.64:.96),(r||e.move===`spike`)&&($.beginPath(),$.ellipse(0,0,a*(r?.48:1.15),a,0,0,2*Math.PI),$.lineWidth=.059*(1-n),$.strokeStyle=i,$.stroke()),!r){$.rotate(.44*e.combo);for(let e=0;e<8;e++){$.rotate(Math.PI/4);let t=a*(e%2?.62:1);$.beginPath(),$.moveTo(t*.12,.056),$.lineTo(t,0),$.lineTo(t*.12,-.056),$.fillStyle=e%2?i:`#fff5cc`,$.fill()}}$.restore()}function xy(e,t,n){let r=he[e.id],{state:i,face:a,progress:o}=e,[s,c]=vy(t.eye);if(e.id<5&&_y(s,c,n?.09:.135,r),e.id===0&&gy(s-.13*a,c+.023,s+.16*a,c-.013,`#89fbff99`,.009),i===`charge`||i===`laser`&&o<.33){let t=i===`laser`,a=t?s:e.x,o=t?c:e.y+1.17;$.globalAlpha=n?.24:.58,_y(a,o,t?.65:1.48,r);for(let e=0;e<17;e++){let n=e*2.4+ry,i=(t?.57:1.55)*(1-(ry*1.35+e*.27)%1);gy(a+Math.cos(n)*i,o+Math.sin(n)*i,a+Math.cos(n)*(i+.14),o+Math.sin(n)*(i+.14),r,.019)}$.globalAlpha=1}if(i===`laser`&&e.active){let e=s+a*16;$.globalAlpha=n?.45:.88;for(let[t,n]of[[.46,r+`33`],[.25,r+`aa`],[.15,r],[.065,`#ffffff`]])gy(s,c,e,c,n,t);_y(s,c,.48,r),$.globalAlpha=1}if(e.active&&i!==`laser`||i===`dash`){let o=i===`rocket`||i===`dropkick`,[s,c]=i===`dash`?[e.x,e.y+1.2]:vy([`sweep`,`kick`,`airkick`,`dropkick`].includes(i)||[`heavy`,`spike`].includes(i)&&(e.id===1||e.id===5)?t.foot:t.fist);if(i===`heavy`||i===`spike`)return yy([0,1,2,3,4,1,2,4][e.id],s,c,a,i===`spike`,r,n);$.save(),$.translate(s,c),i===`uppercut`&&$.rotate(a*1.27);let l=o?2.45:.72;$.globalAlpha=n?.3:.8;for(let e=0;e<7;e++){let t=(e-3)*.07,n=l*(1-Math.abs(t)*2);gy(0,t*.5,-a*n,t,r+(e%2?`96`:`46`),o?.09:.045)}_y(0,0,o?.65:.26,r),$.restore()}}function Sy(e,t,n,r,i){if(!ty||!ny)return;if(ry+=t,$.clearRect(0,0,ty,ny),!n&&(!e||document.querySelector(`#game`).dataset.place===`arena`)){$.lineWidth=1;for(let[e,t,n]of dy){let r=(t+ry*(.48+n*.36))%1*ny,i=e*(ty+.21*ny)-r*.21;gy(i,r,i-3*n,r+15*n,`#bde7ff38`,1)}}if(!e)return;let a=e.fighters.map((t,n)=>{let a=r[n];return e.hitstop||a.fighter!==t?t:{...t,x:pa.lerp(a.x,t.x,i),y:pa.lerp(a.y,t.y,i),progress:a.state===t.state?pa.lerp(a.progress,t.progress,i):t.progress}}),[o,s]=a,c=ty/ny,l=Math.abs(o.x-s.x),u=Math.max(o.y+Math.max(0,o.vy)*.1,s.y+Math.max(0,s.vy)*.1),d=Math.max(6.4,(4.85+u*1.27)*c,l+2.7),f=1-Math.exp(-t*(d>cy?11:6));cy=Math.max(l+2.1,cy+(d-cy)*f);let p=Math.max(0,7.35-cy/2);sy+=(fy((o.x+s.x)/2,-p,p)-sy)*f,sy=fy(sy,Math.max(o.x,s.x)+.88-cy/2,Math.min(o.x,s.x)-.88+cy/2),iy*=Math.exp(-t*24);let m=n?0:iy*Math.sin(ry*164),h=n?0:iy*Math.cos(ry*135),g=ty/cy;ly=ny*.824,wv.left=sy-cy/2+m,wv.right=wv.left+cy,wv.top=ly/g+h,wv.bottom=wv.top-ny/g,wv.updateProjectionMatrix(),Sv.style.transform=`scale(1.055) translateX(`+-sy*.68+`%)`,$.save(),$.translate(-wv.left*g,wv.top*g),$.scale(g,-g);for(let[n,r]of a.entries()){let i=ey[n];i.root.position.set(r.x,r.y,n*.025),i.root.scale.x=r.face,i.pose(r,ry,e.hitstop?i.frozen?0:Math.max(t,.022):t),i.frozen=e.hitstop>0;let a=document.querySelector(`#shadow`+n);a&&(a.style.left=(r.x-wv.left)*100/cy+`%`,a.style.width=g*1.97/ty*100+`%`,a.style.opacity=.94-r.y*.21)}Ev(Cv,wv,ty,ny),a.forEach((e,t)=>xy(e,ey[t],n));for(let e of oy)by(e,n),e.age+=t;oy=oy.filter(e=>e.age<.22);for(let e of ay)e.x+=t*e.vx,e.y+=t*e.vy,e.vy-=t*12,e.life-=t,$.globalAlpha=fy(e.life*6,0,1),gy(e.x,e.y,e.x-.035*e.vx,e.y-.035*e.vy,e.color,.025);ay=ay.filter(e=>e.life>0),$.restore()}var Cy=e=>document.querySelector(e),wy=e=>n(e).outerHTML,Ty=Cy(`#game`),Ey=Cy(`#ui`),e2={music:30,fx:75,mute:!1,low:!0,chapter:0,diff:1,mastered:0};try{Object.assign(e2,JSON.parse(localStorage.getItem(`robo-fighter-v1`)))}catch{}e2.route===void 0&&(e2.route=0,e2.legacy=e2.chapter||0);var t2=()=>{try{localStorage.setItem(`robo-fighter-v1`,JSON.stringify(e2))}catch{c4(`Progress is only saved for this session`)}},n2={god:!1,infinite:!1,dummy:!1,freezeTime:!1,all:!1,stats:!1},r2=()=>Object.values(n2).some(Boolean),i2=`keyboard`,a2=`home`,o2=`arcade`,s2=0,c2=1,l2=0,u2,d2=[0,0],f2=0,p2=0,m2=!1,h2=!1,g2=!1,_2=[],v2=0,y2=[],b2=0,x2=``,S2,C2=0,w2=()=>o2===`story`&&l2===be-1?3:2,T2,E2=0,e4=[],t4=()=>o2===`training`||o2===`tutorial`,n4=()=>({time:0,count:0,damage:0,label:``,perfect:!1}),r4=()=>i2!==`keyboard`,i4=(e,t,n)=>r4()?i2===`ps`?n:t:e,a4=e=>`<kbd>${e}</kbd>`,o4=e=>`<div class="photo p${e}" aria-hidden="true"></div>`,s4=(e,t)=>`<span>${a4(e)} ${t}</span>`;function c4(e){clearTimeout(S2),Cy(`#toast`).textContent=e,S2=setTimeout(()=>Cy(`#toast`).textContent=``,2500)}function l4(){let e=Cy(`#hints`);e&&(e.innerHTML=s4(i4(`↑ ↓ ← →`,`D-pad`,`D-pad`),`Navigate`)+s4(i4(`Enter`,`A`,`×`),`Select`)+(a2===`home`?``:s4(i4(`Esc`,`B`,`○`),`Back`)));let t=Cy(`#guide`);t&&(t.innerHTML=[[i4(`J`,`X`,`□`),`Punch`],[i4(`K`,`A`,`×`),`Kick`],[i4(`L`,`Y`,`△`),`Signature`],[i4(`Space`,`B`,`○`),`Guard`],[i4(`U`,`LT`,`L2`),`Charge`],[i4(`I`,`RT`,`R2`),`Super`]].map(e=>s4(...e)).join(``))}function u4(){return`<div class="tools"><button data-do="sound" title="${e2.mute?`Enable`:`Mute`} audio" aria-label="Toggle audio">${wy(e2.mute?_:g)}</button><button data-do="full" title="Fullscreen" aria-label="Toggle fullscreen">${wy(document.fullscreenElement?d:u)}</button></div>`}function d4(e,t=0,n=!0){n&&y2.push([a2,v2]),a2=e,v2=t,t3()}function f4(e=b2){T2=null,y2=[],u2=null,x2=``,d4(`home`,e,!1)}function p4(){if(a2===`fight`)return m4();if([`result`,`ending`,`complete`].includes(a2))return f4();y2.length&&(pt(`tick`),d4(...y2.pop(),!1))}function m4(){a2===`fight`&&!p2&&d4(`pause`)}function h4(){y2=[],d4(`fight`,0,!1)}function g4(e,t=!1){if(!_2.length)return;let n=v2;if(v2=(e+_2.length)%_2.length,_2.forEach((e,t)=>{e.classList.toggle(`chosen`,t===v2),e.tabIndex=t===v2?0:-1}),n!==v2&&!t&&pt(`tick`),a2===`pilot`||a2===`enemy`){let e=Number(_2[v2].dataset.id),t=a2===`pilot`&&!_4(e);Cy(`#pickinfo`).innerHTML=`<b style="color:${he[e]}">${me[e]}</b><div>${t?`Clear story chapter `+W[e]+` to unlock`:ge[e]+` &nbsp; // &nbsp; `+H[e]+` &nbsp; + &nbsp; `+_e[e]}<p>${ve[e]}</p></div>${wy(t?l:a)}`}}function _4(e){return W[e]<=e2.route||e<=4&&e<=e2.legacy||n2.all}function v4(e,t,n=``,r=null){return`<button data-nav data-do="${e}" class="row">${r?wy(r):``}<span>${t}</span>${n?`<b>${n}</b>`:wy(a)}</button>`}var y4=(e,t,n,r=``)=>`<section class="panel ${r}"><small>${e}</small><h1>${t}</h1>${n}</section>`;function b4(){return`<section class="main-menu"><h1><img src="./title.svg" alt="Robo Fighter"></h1>
 <div class="tag"><i></i><span lang="ja">ロボファイター</span><i></i></div>
 <nav>${v4(`arcade`,`Arcade`,``,m)}${v4(`story`,`Story Mode`,``,i)}${v4(`training`,`Training`,``,o)}${v4(`tutorial`,`Tutorial`,``,c)}${v4(`controls`,`Controls`,``,s)}${v4(`settings`,`Settings`,``,p)}</nav></section>`}function x4(){let e=a2===`enemy`;return y4(`${o2} &nbsp; / &nbsp; ${e?`02 — CPU`:`01 — P1`}`,e?`Choose opponent`:`Select fighter`,`<div class="roster">${me.map((t,n)=>{let r=!e&&!_4(n);return`<button data-nav data-do="pick" data-id="${n}" class="card ${r?`locked`:``}" style="--accent:${he[n]}">${o4(n)}${r?wy(l):``}<span>${t}</span></button>`}).join(``)}</div><div id="pickinfo"></div>`,`wide`)}function S4(){let[e,t]=U[l2],n=l2===be,[,,r,i,a]=U[l2];return`<section class="scene"><div class="storyart">${o4(i)}</div><article>
 <small>Story mode &nbsp; / &nbsp; ${n?`Epilogue`:`Chapter `+(l2+1)+` of `+be+` / `+{tower:`The Spire`,subway:`Line 9`,arena:`Signal Roof`}[a]}</small><h1>${e}</h1>
 <p>${t}</p>${n?`<p class="yellow">All eight fighters unlocked.</p>`:`<p class="versus">${me[r]} &nbsp; <em>VS</em> &nbsp; ${me[i]}</p>`}
 ${v4(n?`home`:`challenge`,n?`Main menu`:`Challenge `+me[i])}
 ${l2&&e2.route===be&&!n?v4(`restartStory`,`Restart story`):``}</article></section>`}function C4(){return y4(`Input guide`,`Controls`,`<div class="guidegrid"><table>
 <thead><tr><th>Action</th><th>Keyboard</th><th>Xbox</th><th>PS5</th></tr></thead>
 <tbody>${Se.map(e=>`<tr>`+e.map(e=>`<td>`+e+`</td>`).join(``)+`</tr>`).join(``)}</tbody></table>
 <article><h2>Link attacks</h2><p>Punch → Kick → Signature. Press down + kick to sweep. Guard just before impact for a perfect block.</p>
 <h2>Air combos</h2><p>Down + Punch → tap Punch up to three times → Kick or Signature. Time each tap to the hit for bonus damage.</p>
 <h2>Super moves</h2><p>Fight or hold Charge. At 100%, use Super on the ground.</p>
 <div>Super <b>Optic laser</b></div><div>Forward + Super <b>Rocket punch</b></div><div>Down + Super <b>Meteor dropkick</b></div>
 </article></div>${v4(`back`,`Back`)}`,`wide controls`)}var w4={fx:`Sound effects`,music:`Music`,low:`Reduced effects`,mute:`Mute audio`,god:`Invincible`,infinite:`Infinite meter`,freezeTime:`Freeze timer`,dummy:`Idle CPU`,all:`Unlock roster`,stats:`Live frame data`};function T4(){let e=a2===`lab`,t=e?n2:{fx:e2.fx,music:e2.music,mute:e2.mute,low:e2.low};return y4(e?`Developer tools`:`System`,e?`Test menu`:`Settings`,Object.entries(t).map(([e,t])=>v4(e,w4[e],typeof t==`number`?`‹ &nbsp; ${t}% &nbsp; ›`:t?`ON`:`OFF`)).join(``)+(e?`<p>Session only. Combat assists disable story progress for that attempt.</p>`:`<p>Reduced effects softens beams and sparks and disables shake and rain.</p>`)+v4(`back`,`Back`),`options`)}function E4(){return`<div class="hud">${[s2,c2].map((e,t)=>`<div class="hp side${t}">
 <div class="faceplate">${o4(e)}</div>
 <div class="name"><small>${t?`CPU`:`P1`}</small> ${me[e]} <div class="rounds">${t4()?``:Array.from({length:w2()},(e,n)=>`<i class="${d2[t]>n?`lit`:``}"></i>`).join(``)}</div></div>
 <div class="health"><i></i></div><div class="meter"><i></i><span></span></div><div class="combo"></div></div>`).join(``)}
 <div class="clock"><b></b><small>${t4()?o2:`Round `+(d2[0]+d2[1]+1)}</small></div></div>
 <button class="pausebtn" data-do="pause" aria-label="Pause">${wy(f)}</button>
 <div id="call"></div><div id="announcement"></div><div id="guide"></div><output></output><div id="coach"></div><div id="link"></div>`}function e3(){switch(a2){case`home`:return b4();case`pilot`:case`enemy`:return x4();case`story`:case`ending`:return S4();case`difficulty`:return y4(`${me[s2]} &nbsp; vs &nbsp; ${me[c2]}`,`CPU difficulty`,ye.map((e,t)=>v4(`diff`+t,e,`▰`.repeat(t+1))).join(``));case`controls`:return C4();case`lessons`:return y4(`Tutorial &nbsp; / &nbsp; Jax vs Rift`,`Combat school`,we.map((e,t)=>v4(`lesson`+t,`0`+(t+1)+`　`+e.title,e2.mastered&1<<t?`✓`:`›`)).join(``),`lessonmenu`);case`complete`:return y4(`Tutorial`,`Practice complete`,v4(`lessons`,`Choose lesson`)+v4(`training`,`Free training`)+v4(`home`,`Main menu`));case`lab`:case`settings`:return T4();case`warning`:return y4(`Before you play`,`Photosensitivity`,`<p>${wy(h)} This game contains bright beams, rapid motion and impact effects that may trigger seizures in people with photosensitive epilepsy.</p>
 ${v4(`low`,`Reduced effects`,e2.low?`ON`:`OFF`)}${v4(`launch`,`Start fight`)}`,`warning`);case`fight`:return E4();case`pause`:return y4(o2,`Paused`,v4(`resume`,`Resume`)+v4(`retry`,T2?`Restart lesson`:`Restart match`)+(T2?v4(`lessons`,`Choose lesson`):``)+v4(`controls`,`Controls`)+v4(`settings`,`Settings`)+v4(`home`,`Main menu`));case`result`:{let e=d2[0]>d2[1],t=o2===`story`,n=t&&e&&!g2;return y4(o2+` &nbsp; / &nbsp; `+d2.join(` — `),e?`Victory`:`Defeat`,(n?`<p>`+U[l2][5]+`</p>`+(W[c2]===l2+1?`<small>`+me[c2]+` unlocked</small>`:``):``)+(t&&g2?`<p>Practice run. Turn off combat assists and retry for story progress.</p>`:``)+(n?v4(`next`,l2===be-1?`Epilogue`:`Next chapter`):v4(`retry`,t?`Retry`:`Rematch`))+(t?``:v4(`change`,`Change fighters`))+v4(`home`,`Main menu`))}}}function t3(){Ty.dataset.page=a2,Ty.dataset.mode=o2,Ty.className=(u2?`arena `:``)+(a2===`home`?`home`:a2===`fight`?`fight`:`overlay`),Cy(`#back`).style.transform=``,Ey.innerHTML=e3()+(a2===`fight`?``:u4()+`<footer><div id="hints"></div><aside>${r2()?`TEST MODE  //  `+(n2.all?`ALL FIGHTERS`:`ACTIVE`):`V.0.3.0  &nbsp; // &nbsp; PROTOTYPE`}</aside></footer>`+(a2===`home`?``:`<button class="back" data-do="back">${wy(r)} ${[`result`,`ending`,`complete`].includes(a2)?`Menu`:`Back`}</button>`)),_2=Array.from(Ey.querySelectorAll(`[data-nav]`)),g4(v2,!0),l4(),t2(),dt(e2,a2===`fight`),a2===`fight`&&(p3(),o3.flush())}function n3(e){o2=e,T2=null,y2=[],u2=null,b2=[`arcade`,`story`,`training`,`tutorial`].indexOf(e),a2=`home`,v2=b2,e===`tutorial`?(s2=0,c2=1,d4(`lessons`,E2)):e===`story`?(l2=e2.route%be,s2=0,c2=U[l2][3],d4(`story`)):d4(`pilot`,_4(s2)?s2:0)}function r3(){h2=!0,d2=[0,0],g2=!1,i3()}function i3(){try{my([s2,c2])}catch(e){console.error(e),c4(`Enable WebGL 2 in your browser to enter the arena.`);return}if(o2===`tutorial`)return Ty.dataset.place=`arena`,s3();e4=[n4(),n4()],Ty.dataset.place=o2===`story`?U[l2][4]:o2===`tutorial`?`arena`:[`arena`,`subway`,`tower`][c2%3],u2=new pe(s2,c2,e2.diff,o2===`story`?l2:void 0),f2=o2===`training`?0:1.65,p2=C2=0,m2=!1,h4()}function a3(e,t=1){if(pt(`select`),e===`lessons`)return n3(`tutorial`);if(e.startsWith(`lesson`))return E2=Number(e.slice(6)),h2?r3():d4(`warning`,1);if(e===`demo`)return s3(!T2.demo);if(e===`reset`)return s3();if(e in w4){let n=e in n2?n2:e2;n[e]=typeof n[e]==`boolean`?!n[e]:(n[e]+t*5+105)%105,t3()}else{if(e.startsWith(`diff`))return e2.diff=Number(e.at(-1)),t2(),h2?r3():d4(`warning`,1);switch(e){case`full`:(document.fullscreenElement?document.exitFullscreen():Ty.requestFullscreen?.())?.catch(()=>c4(`Fullscreen unavailable`));break;case`sound`:e2.mute=!e2.mute,dt(e2,a2===`fight`),t2(),Cy(`.tools`).outerHTML=u4();break;case`arcade`:case`story`:case`training`:case`tutorial`:n3(e);break;case`pick`:{let e=Number(_2[v2].dataset.id);if(a2===`pilot`){if(!_4(e))return c4(`Unlock `+me[e]+` in Story Mode`);s2=e,d4(`enemy`,e===1?2:1)}else c2=e,o2===`training`?h2?r3():d4(`warning`,1):d4(`difficulty`,e2.diff);break}case`challenge`:return s2=U[l2][2],c2=U[l2][3],h2?r3():d4(`warning`,1);case`next`:u2=null,l2++,y2=[[`home`,1]],d4(l2===be?`ending`:`story`,0,!1);break;case`restartStory`:l2=0,d4(`story`,0,!1);break;case`back`:p4();break;case`retry`:case`launch`:r3();break;case`pause`:m4();break;case`resume`:h4();break;case`home`:f4();break;case`change`:n3(o2);break;case`settings`:case`controls`:d4(e)}}}var o3=function(e,t,n,r){let i=new Set,a=new Set,o={},s=``,c={},l=`keyboard`,u=-1;function d(e){l!==e&&(l=e,t(e))}function f(t){c[t]=!0,n(),e(t)}function p(){i.clear(),o={},c={},a.clear()}return window.addEventListener(`blur`,()=>{p(),r()}),window.addEventListener(`keydown`,e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;let t=tt[e.code];t&&(e.preventDefault(),e.repeat||(d(`keyboard`),i.add(e.code),f(t)))}),window.addEventListener(`keyup`,e=>i.delete(e.code)),window.addEventListener(`pointerdown`,n),window.addEventListener(`gamepaddisconnected`,e=>{e.gamepad.index===u&&(u=-1,p(),d(`keyboard`),r())}),{poll:()=>{let e=Array.from(navigator.getGamepads?.()||[]).filter(Boolean),t=e.find(e=>e.index===u)||e[0];if(!t){o={};return}u=t.index;let n=nt(t);s!==t.id&&(o={},s=t.id);for(let e in n)n[e]||a.delete(e),n[e]&&!o[e]&&(d(/054c|sony|wireless controller|dualsense|playstation/i.test(t.id)&&!/xbox/i.test(t.id)?`ps`:`xbox`),c[e]=!0,(e===`kick`||e===`block`)&&document.querySelector(`#game`).dataset.page!==`fight`&&a.add(e),f(e===`kick`?`padOk`:e===`block`?`padBack`:e));o=n},clear:p,flush:()=>{c={}},read(){let e={...o,...c};for(let t of a)delete e[t];for(let t of i)e[tt[t]]=!0;return c={},e}}}(function(e){if(e===`lab`){a2===`lab`?p4():(a2===`home`||a2===`pause`)&&d4(`lab`);return}if(a2===`fight`){[`pause`,`back`].includes(e)&&m4(),T2&&(e===`demo`||e===`reset`)?a3(e):o2===`training`&&e===`reset`&&i3();return}if(e===`padBack`||e===`back`||e===`pause`&&a2===`pause`)return p4();if([`ok`,`padOk`,`pause`].includes(e))return a3(_2[v2].dataset.do);let t={left:`L`,right:`R`,up:`U`,down:`D`}[e];if(!t)return;if((a2===`home`||a2===`pause`)&&(x2=(x2+t).slice(-8))===`UUDDLRLR`){x2=``,d4(`lab`);return}let n=e===`up`||e===`left`?-1:1,r=_2[v2].dataset.do;(e===`left`||e===`right`)&&r in w4?a3(r,n):g4(v2+n*((a2===`pilot`||a2===`enemy`)&&(e===`up`||e===`down`)?4:1))},e=>{i2=e,l4()},function(){if(window.AudioContext){if(!G){G=new AudioContext,rt=G.createGain(),at=G.createGain(),rt.connect(G.destination),at.connect(G.destination),it=G.createBuffer(1,G.sampleRate,G.sampleRate);let e=it.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1;dt(ct,lt)}G.state===`suspended`&&G.resume().catch(()=>{})}},m4);document.addEventListener(`visibilitychange`,()=>{document.hidden&&m4()}),document.addEventListener(`fullscreenchange`,()=>{Cy(`.tools`)&&(Cy(`.tools`).outerHTML=u4())}),Ey.addEventListener(`pointermove`,e=>{let t=e.target.closest(`[data-nav]`);t&&_2[v2]!==t&&g4(_2.indexOf(t))}),Ey.addEventListener(`click`,e=>{let t=e.target.closest(`button`);t&&(t.hasAttribute(`data-nav`)&&g4(_2.indexOf(t),!0),a3(t.dataset.do))});function s3(e=!1){T2=new et(E2,e),e4=[n4(),n4()],u2=T2.duel,f2=p2=C2=0,m2=!1,h4()}var c3=()=>({punch:i4(`J`,`X`,`□`),kick:i4(`K`,`A`,`×`),heavy:i4(`L`,`Y`,`△`),block:i4(`Space`,`B`,`○`),charge:i4(`U`,`LT`,`L2`),super:i4(`I`,`RT`,`R2`)});function l3(){let e=Cy(`#coach`),{demo:t,index:n,spec:r,progress:i,hint:a,outcome:o}=T2,s=c3(),c=[i2,n,i,a,t,o].join(`|`);if(e.dataset.state!==c){e.dataset.state=c,e.dataset.status=o;let l=r.route.map((e,t)=>{let n=(e===`uppercut`?`↓ + `:``)+s[Ee(e)];return`<kbd class="${t<i?`done`:t===i?`current`:``}">${n}</kbd>`}).join(`<span>›</span>`);e.innerHTML=`<div class="lessonid"><small>${t?`Demo`:`Lesson`} 0${n+1} / 0${we.length}</small>${r.title}</div>
    <section><div class="steps">${n===0?a4(`→`)+`<span>›</span>`:``}${l}
      ${r.defend?`<div class="timing"><i></i></div>`:``}</div>
      <p>${a}</p></section>
    <div class="coachtools">
      <button data-do="demo">${a4(i4(`T`,`View`,`Create`))}${t?`Try it`:`Demo`}</button>
      <button data-do="reset">${a4(i4(`R`,`LS`,`L3`))}Reset</button>
    </div>`}r.defend&&(e.querySelector(`.timing i`).style.left=Math.min(100,T2.tick/73*100)+`%`)}function u3(e){let t=Cy(`#link`);if(!e.juggle&&(e.state!==`airjab`||e.landed)||T2?.outcome){t.firstChild&&t.replaceChildren();return}let n=c3(),r=e.state===`uppercut`?16:12,i=e.jabs<3?a4(n.punch)+` Jab`:a4(n.kick)+` Kick`,a=T2?e.jabs<3?a4(n.punch)+` Jab`:a4(n.heavy)+` Finish`:`${i} <span>or</span> ${a4(n.heavy)} Finish`;t.dataset.text===a&&t.firstChild||(t.dataset.text=a,t.innerHTML=`<div>${a}</div><i></i>`),t.lastElementChild.style.width=100*e.juggle/r+`%`}function d3(e){if(e.type===`block`&&e.perfect&&(e4[1-e.side]={...n4(),time:56,label:`Perfect guard`,perfect:!0}),e.type!==`hit`)return;let t=u2.fighters[e.side].id,n={uppercut:`Launch`,airjab:`Air rush`,airkick:`Air kick`,heavy:H[t],spike:_e[t],sweep:`Sweep`,...Ce},r=e4[e.side];r.damage=e.damage+(e.combo===1?0:r.damage),r.label=n[e.move]||`Combo`,r.count=e.combo,r.time=55,r.perfect=e.perfect}function f3(e,t){let n=e4[t],r=n.time&&(n.count>1||n.label!==`Combo`)?`${n.count>1?`<strong>`+n.count+` <em>Hits</em></strong>`:``}<b>${n.label}</b>${n.count>1?`<small>`+n.damage+` DMG`+(n.perfect?`　✦ Perfect`:``)+`</small>`:``}`:``;e.dataset.value!==r&&(e.dataset.value=r,e.innerHTML=r,e.classList.toggle(`timed`,n.perfect))}function p3(){let[e,t]=u2.fighters;Cy(`.clock b`).textContent=t4()||n2.freezeTime?`∞`:Math.ceil(u2.time),T2&&l3(),u3(e),u2.fighters.forEach((e,t)=>{let n=Cy(`.side`+t);n.querySelector(`.health i`).style.width=e.hp+`%`,n.querySelector(`.meter i`).style.width=e.meter+`%`,n.querySelector(`.meter`).classList.toggle(`max`,e.meter>=100),n.querySelector(`.meter span`).textContent=e.meter>=100?`SUPER READY`:`ENERGY `+Math.floor(e.meter)+`%`,f3(n.querySelector(`.combo`),t)}),Cy(`#announcement`).textContent=f2>0?f2>.6?`Round `+(d2[0]+d2[1]+1):`Fight!`:p2?u2.winner===-1?`Draw`:u2.time===0?`Time up`:`K.O.`:``,!T2&&(n2.stats||o2===`training`)&&(Cy(`output`).textContent=`P1  ${e.state}  F${e.frame}  ${e.active?`ACTIVE`:``}   //   GAP ${Math.abs(e.x-t.x).toFixed(2)}   //   CPU  ${t.hp} HP`),C2<=0&&(Cy(`#call`).textContent=``)}function m3(){for(let e of e4)e.time>0&&e.time--;if(f2>0){f2>.6&&f2-1/60<=.6&&pt(`fight`),f2-=1/60,o3.flush();return}if(p2){if(u2.step({}),++p2<102)return;if(o2===`training`||(u2.winner!==-1&&d2[u2.winner]++,Math.max(...d2)<w2()))return i3();o2===`story`&&u2.winner===0&&!g2&&(e2.route=Math.max(e2.route,l2+1),t2()),d4(`result`,0,!1);return}let e=o3.read(),[t]=u2.fighters;o2===`story`&&(n2.god||n2.infinite||n2.freezeTime||n2.dummy)&&(g2=!0);let n=T2&&!T2.outcome&&!T2.demo,r=T2?T2.step(e):u2.step(e,o2===`training`?{...n2,freezeTime:!0,dummy:!0}:n2);C2-=1/60;for(let e of r)d3(e),pt(e.type,e.move,e.perfect,e.combo),hy(e,e2.low),e.type===`super`&&(Cy(`#call`).textContent=(e.side?`CPU  //  `:``)+Ce[e.move],C2=1);if(!m2&&t.meter>=100&&(pt(`select`),Cy(`#call`).textContent=i4(`I`,`RT`,`R2`)+`  //  Super ready`,C2=1),m2=t.meter>=100,T2){if(T2.outcome&&T2.wait===0)return T2.demo||T2.outcome===`retry`?s3():++E2===we.length?(E2=0,u2=T2=null,d4(`complete`,0,!1)):s3();n&&T2.outcome===`pass`&&(e2.mastered|=1<<E2,t2(),pt(`pass`))}else u2.winner!==null&&(p2=1)}var h3=performance.now(),g3=0,_3=[{},{}];function v3(e){let t=Math.min(.1,(e-h3)/1e3);if(h3=e,o3.poll(),ft(),a2===`fight`){for(g3+=t*(T2?.speed??1);g3>=1/60&&a2===`fight`;)g3-=1/60,u2.fighters.forEach((e,t)=>{let n=_3[t];n.fighter=e,n.x=e.x,n.y=e.y,n.progress=e.progress,n.state=e.state}),m3();a2===`fight`&&p3()}(a2===`fight`||a2===`home`)&&Sy(u2,t*(T2?.speed??1),e2.low,_3,g3*60),requestAnimationFrame(v3)}t3(),requestAnimationFrame(v3);