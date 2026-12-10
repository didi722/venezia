/* Venezia · prospetti ricostruttivi
   Disegni schematici dei prospetti (ovest, nord, sud) che cambiano con l'anno.
   Servono dove non esiste (o non è libera) una fotografia: prima del 1496, e per i fianchi.
   Coordinate in metri: x lungo il prospetto, y = 46 − quota. Schemi, non rilievi.            */
(function () {
  'use strict';
  const Z = z => +(46 - z).toFixed(2);
function dome(cx,base,r,top,raised){const yb=Z(base),yt=Z(top);
 if(!raised)return `<path class="dm lo" d="M${cx-r} ${yb} A${r} ${(r*.62).toFixed(2)} 0 0 1 ${cx+r} ${yb} Z"/>`;
 const h=yb-yt;return `<path class="dm" d="M${cx-r} ${yb} C${cx-r*1.07} ${yb-h*.55} ${cx-r*.52} ${yt+h*.12} ${cx} ${yt} C${cx+r*.52} ${yt+h*.12} ${cx+r*1.07} ${yb-h*.55} ${cx+r} ${yb} Z"/><path class="dm" d="M${cx-.6} ${yt+.3} h1.2 v-1.3 h-1.2 Z"/><path class="dm" d="M${cx-.62} ${yt-1} Q${cx} ${yt-2.2} ${cx+.62} ${yt-1} Z"/><path class="ln" d="M${cx} ${yt-1.9} v-1.7 M${cx-.45} ${yt-3} h.9"/>`}
function fig1(x,z,h,cls='st'){const w=h*.34;return `<path class="${cls}" d="M${x-w/2} ${Z(z)} L${x-w*.32} ${Z(z+h*.78)} L${x+w*.32} ${Z(z+h*.78)} L${x+w/2} ${Z(z)} Z"/><circle class="${cls}" cx="${x}" cy="${Z(z+h*.88)}" r="${(h*.12).toFixed(2)}"/>`}
function ogee(c,r,spring,tipZ){const x0=c-r-.25,x1=c+r+.25,yb=Z(spring),yt=Z(tipZ),k=r*.9;return `M${x0} ${yb} C${x0} ${yb-k} ${c-r*.16} ${yt+2.2} ${c} ${yt} C${c+r*.16} ${yt+2.2} ${x1} ${yb-k} ${x1} ${yb} Z`}
function arch(c,r,z0,spring){return `M${c-r} ${Z(z0)} V${Z(spring)} A${r} ${r} 0 0 1 ${c+r} ${Z(spring)} V${Z(z0)} Z`}
function horses(){let s='';for(const [x,d] of [[21.7,1],[23.4,1],[25.6,-1],[27.3,-1]]){s+=`<g transform="translate(${x} ${Z(16.7)}) scale(${d} 1)"><path class="au" d="M-1 -.2 L-1 -1.5 Q-.9 -1.9 -.4 -1.9 L.55 -1.9 L.9 -2.9 L1.25 -2.75 L1 -1.6 Q1 -1.2 .8 -1 L.8 -.2 L.55 -.2 L.55 -1 L-.7 -1 L-.7 -.2 Z" style="stroke:var(--wall);stroke-width:.06"/></g>`}return s}
function lion(){return `<g transform="translate(24.5 ${Z(26.9)})"><path class="au" d="M-1.6 .7 Q-1.7 -.3 -.6 -.5 L.8 -.5 Q1.2 -1.3 1.75 -.9 Q1.9 -.3 1.2 0 L1.1 .7 Z M-.4 -.5 L-1.3 -2.1 L.5 -.9 Z"/><rect class="st" x=".05" y=".1" width=".75" height=".55"/></g>`}

function drawFO(y){
 if(y<1063)return `<text class="msg" x="24.5" y="22">La facciata attuale non esiste ancora:</text><text class="msg" x="24.5" y="25">della chiesa del IX secolo non conosciamo l’aspetto.</text>`;
 const raised=y>=1220,late=y>=1231,gold=y>=1400,win=y>=1420;
 let s=dome(24.5,raised?29.5:24,6.2,raised?43:0,raised)+dome(5.75,raised?28:23,4.3,raised?37.3:0,raised)+dome(43.25,raised?28:23,4.3,raised?37.3:0,raised)+dome(24.5,raised?29:24,5.4,raised?39:0,raised);
 if(!late){
  s+=`<rect class="bk" x="10.75" y="${Z(24)}" width="27.5" height="24"/>`;
  for(const [c,hw,sp] of [[14,3,7.5],[24.5,4.4,9],[35,3,7.5]]){s+=`<path class="rc" d="${arch(c,hw,0,sp)}"/><rect class="br" x="${c-1.4}" y="${Z(5.2)}" width="2.8" height="5.2"/>`}
  for(const [c,r] of [[14,2.4],[24.5,3.4],[35,2.4]])s+=`<path class="rc" d="${arch(c,r,15,18.5)}"/>`;
  return s+`<text class="msg" x="24.5" y="2.6">Facciata in mattoni dell’XI secolo (schema)</text>`;
 }
 const B=[[5.75,3],[14,3.5],[24.5,5.3],[35,3.5],[43.25,3]];
 s+=`<rect class="mb" x="0" y="${Z(29)}" width="49" height="29"/>`;
 if(gold){B.forEach(([c,hw],i)=>{const r=i===2?5:hw-.3,tip=20.5+r+(i===2?5.5:4.2);s+=`<path class="mb" d="${ogee(c,r,20.5,tip)}"/>`;if(i===2)s+=`<path class="sky" d="${ogee(c,r-.5,21,tip-.9)}"/>`+[[22.1,24.4],[26.9,24.4],[23.3,20.6],[25.7,20.6],[24.5,17.6]].map(([a,b])=>`<circle class="au" cx="${a}" cy="${b}" r=".16"/>`).join('')+lion()});
  for(const [x,cor] of [[9.625],[18.35],[30.65],[39.375],[.95,1],[48.05,1]]){s+=`<rect class="mb" x="${x-.8}" y="${Z(29.4)}" width="1.6" height="12.8"/><path class="mb" d="M${x-.8} ${Z(29.4)} L${x} ${Z(34)} L${x+.8} ${Z(29.4)} Z"/><rect class="dk" x="${x-.45}" y="${Z(27.4)}" width=".9" height="3.8"/>`+fig1(x,23.8,3.2,cor?'au':'st')}
  B.forEach(([c,hw],i)=>{const r=i===2?5:hw-.3,tip=20.5+r+(i===2?5.5:4.2);s+=fig1(c,tip-.2,i===2?3.2:2.4)});
 } else s+=`<path class="cn" d="M0 ${Z(29)} H49"/>`;
 B.forEach(([c,hw],i)=>{const r=i===2?5:hw-.3;s+=`<path class="rc" d="${arch(c,r,16.8,20.5)}"/>`;if(i===2)s+=win?`<path class="gl" d="${arch(c,r-.6,17.2,20.5)}"/><path class="ln" d="M${c} ${Z(17.2)} V${Z(25)} M${c-2.2} ${Z(17.2)} V${Z(24)} M${c+2.2} ${Z(17.2)} V${Z(24)} M${c-4.4} ${Z(20.5)} H${c+4.4}"/>`:`<path class="au" style="opacity:.55" d="${arch(c,r-.6,17.2,20.5)}"/>`});
 s+=`<rect class="mb2" x="0" y="${Z(16.8)}" width="49" height="1.2"/>`+Array.from({length:49},(_,i)=>`<path class="ln" d="M${i+.5} ${Z(15.7)} V${Z(16.7)}"/>`).join('');
 if((y>=1254&&y<1797)||y>=1815)s+=horses();
 B.forEach(([c,hw],i)=>{const sp=i===2?9.5:7.5;s+=`<path class="rc" d="${arch(c,hw,0,sp)}"/>`;
  for(const dx of [hw-.35,hw-.85])for(const sg of [-1,1])s+=`<path class="ln" d="M${c+sg*dx} ${Z(.3)} V${Z(3.8)} M${c+sg*dx} ${Z(4.2)} V${Z(sp-.3)}"/>`;
  s+=`<path class="dk" style="opacity:.4" d="M${c-hw+1.2} ${Z(sp)} A${hw-1.2} ${hw-1.2} 0 0 1 ${c+hw-1.2} ${Z(sp)} Z"/>`;
  if(i===4&&y>=1504)s+=`<rect class="mb2" x="${c-1.6}" y="${Z(6.8)}" width="3.2" height="6.8"/><path class="gl" d="${arch(c,1,2.5,5)}"/>`;
  else if(i!==2)s+=`<rect class="br" x="${c-1.5}" y="${Z(5.6)}" width="3" height="5.6"/>`;
 });
 s+=`<rect class="br" x="22.4" y="${Z(7.4)}" width="4.2" height="7.4"/>`;
 for(const pc of [1.375,9.625,18.35,30.65,39.375,47.625])s+=`<rect class="mb2" x="${pc-.65}" y="33.6" width="1.3" height="2.6"/>`+fig1(pc,10.6,1.9);
 return s;
}
function drawFN(y){
 if(y<1063)return `<text class="msg" x="40" y="24">Il fianco nord attuale non esiste ancora.</text>`;
 const raised=y>=1220,atrio=y>=1231,gold=y>=1400;
 let s=dome(36.5,raised?28:23,6.2,raised?43:0,raised)+dome(17.5,raised?27:22,5,raised?37.5:0,raised)+dome(56,raised?28:23,5.4,raised?39:0,raised)+dome(36.5,raised?25:21,4.4,raised?36:0,raised);
 s+=`<rect class="ctx" x="-1" y="${Z(16)}" width="11" height="16"/>`;
 if(y>=1486)s+=`<rect class="mb2" x="3.5" y="${Z(12)}" width="12" height="12"/>`;
 s+=`<rect class="${atrio?'mb':'bk'}" x="22.75" y="${Z(24)}" width="27.5" height="24"/><path class="${atrio?'mb':'bk'}" d="M22.75 ${Z(24)} Q36.5 ${Z(30.5)} 50.25 ${Z(24)} Z"/><path class="rc" d="${arch(36.5,4.5,0,9)}"/><path class="gl" d="${arch(36.5,3,15,19)}"/>`;
 if(y>=1875)s+=`<rect class="mb2" x="33.6" y="${Z(3.4)}" width="5.8" height="2.9"/><rect class="dk" x="33.3" y="${Z(.6)}" width="6.4" height=".6"/>`;
 if(y>=1348)s+=`<rect class="mb" x="9.75" y="${Z(13)}" width="13" height="13"/><path class="cn" d="M9.75 ${Z(13)} H22.75"/><path class="gl" d="${arch(16.25,1.4,5,8)}"/>`;
 if(atrio){s+=`<rect class="mb" x="50.25" y="${Z(24)}" width="28.25" height="24"/>`;
  const A=[[53.3,2.4],[59,2.4],[64.35,2.4],[70.6,3.2]];
  for(const [c,r] of A){s+=`<path class="rc" d="${arch(c,r,0,7)}"/><path class="rc" d="${arch(c,r,14.5,18)}"/>`;if(gold)s+=`<path class="mb" d="${ogee(c,r,18,18+r+3.4)}"/><path class="rc" d="${arch(c,r,14.5,18)}"/>`+fig1(c,18+r+3.2,2.2)}
  s+=`<rect class="br" x="57.6" y="${Z(4.8)}" width="2.8" height="4.8"/><path class="st" d="M56.6 ${Z(7)} A2.4 2.4 0 0 1 61.4 ${Z(7)} Z"/>`;
  if(y>=1350)s+=`<path class="gl" d="M63.05 ${Z(3)} V${Z(6)} M64.35 ${Z(3)} V${Z(6.4)} M65.65 ${Z(3)} V${Z(6)}" style="stroke:var(--glass);stroke-width:.9;fill:none"/>`;
  s+=`<rect class="mb2" x="74.25" y="${Z(29)}" width="4.25" height="29"/>`;
  if(!gold)s+=`<path class="cn" d="M50.25 ${Z(24)} H78.5"/>`;
 } else s+=`<rect class="bk" x="50.25" y="${Z(18)}" width="24" height="18"/>`;
 if(y>=1722)for(const x of [22.5,27.5])s+=`<path class="pk" d="M${x-1.2} 46 V${Z(.9)} Q${x-1.2} ${Z(1.9)} ${x+.3} ${Z(1.9)} Q${x+1.3} ${Z(1.9)} ${x+1.3} ${Z(1)} V46 Z"/>`;
 return s;
}
function drawFS(y){
 if(y<1063)return `<text class="msg" x="40" y="24">Il fianco sud attuale non esiste ancora.</text>`;
 const raised=y>=1220,atrio=y>=1231,gold=y>=1400;
 let s=dome(42,raised?28:23,6.2,raised?43:0,raised)+dome(61,raised?27:22,5,raised?37.5:0,raised)+dome(22.5,raised?28:23,5.4,raised?39:0,raised)+dome(42,raised?25:21,4.4,raised?36:0,raised);
 if(y>=1340){s+=`<rect class="mb" x="44.5" y="${Z(24)}" width="36" height="24" style="fill:light-dark(#efdcd2,#3a2f2d)"/>`;for(let x=46;x<80;x+=3.6)s+=`<path class="rc" d="${arch(x+1.2,1.2,0,5.6)}"/>`;for(let x=45.4;x<80;x+=1.8)s+=`<path class="rc" d="${arch(x+.6,.55,7.6,10.4)}"/>`;for(let x=47;x<80;x+=4.6)s+=`<rect class="gl" x="${x}" y="${Z(19.5)}" width="1.6" height="3.6"/>`}
 else s+=`<rect class="ctx" x="44.5" y="${Z(16)}" width="36" height="16" style="stroke:var(--mute);stroke-width:.1"/><text class="msg" x="62" y="${Z(8)}" style="font-size:1.7px">castrum ducale</text>`;
 if(y>=1438)s+=`<rect class="mb" x="41.6" y="${Z(18)}" width="3.6" height="18"/><path class="mb" d="M41.6 ${Z(18)} L43.4 ${Z(26)} L45.2 ${Z(18)} Z"/><rect class="br" x="42.5" y="${Z(6)}" width="1.8" height="6"/>`;
 if(y>=1200){s+=`<rect class="${atrio?'mb':'bk'}" x="28.25" y="${Z(15)}" width="12.5" height="15"/>`;if(atrio)for(const [x,z] of [[30,9],[33.2,9],[36.4,9],[30,4.5],[36.4,4.5]])s+=`<rect class="mb2" x="${x}" y="${Z(z+2.4)}" width="2.2" height="2.4"/>`}
 if(atrio){s+=`<rect class="mb" x="0" y="${Z(29)}" width="28.25" height="29"/>`;
  const zenOpen=y<1504;s+=`<path class="${zenOpen?'dk':'rc'}" d="${arch(7.2,3.4,0,7)}"/>`;if(!zenOpen)s+=`<path class="gl" d="${arch(7.2,1,3,5.4)}"/>`;
  for(const c of [15.5,23.5])s+=`<path class="${y<1328?'dk':'rc'}" d="${arch(c,3.2,0,7)}"/>`+(y>=1328?`<path class="gl" d="${arch(c,1,4,6.5)}"/>`:'');
  if(y>=1328)s+=`<rect class="br" x="17.7" y="${Z(4.2)}" width="1.6" height="4.2"/>`;
  for(const c of [7.2,15.5,23.5]){s+=gold?`<path class="mb" d="${ogee(c,3,18,24.5)}"/>`:'';s+=`<path class="rc" d="${arch(c,3,15.5,18)}"/>`+(gold?fig1(c,24.3,2.3):'')}
  if(!gold)s+=`<path class="cn" d="M0 ${Z(29)} H28.25"/>`;
  s+=`<rect class="mb2" x="0" y="${Z(15.6)}" width="28.25" height="1"/>`;
 } else s+=`<rect class="bk" x="11.5" y="${Z(18)}" width="16.75" height="18"/>`;
 if(y>=1250)for(const x of [16,21])s+=`<rect class="st" x="${x-.7}" y="${Z(8.5)}" width="1.4" height="8.5"/>`;
 if(y>=1231)s+=`<g>`+[0,1,2,3].map(i=>`<path class="pk" style="fill:#7d2f3a" d="M${27.55+i*.38} ${Z(1.2)} v-1.2 h.3 v1.2 Z"/>`).join('')+`</g>`;
 if(y>=1260)s+=`<rect class="pk" style="fill:#7d2f3a" x=".4" y="${Z(1.1)}" width="1.2" height="1.1"/>`;
 if(y>=1250&&atrio)s+=`<circle class="pk" style="fill:#7d2f3a" cx="1" cy="${Z(16.5)}" r=".55"/>`;
 return s;
}
  window.Venezia = window.Venezia || {};
  window.Venezia.Elev = {
    VB: { fo: '-2 0 53 47', fs: '-1 0 81 47', fn: '-1 0 81 47' },
    draw(layer, y) {
      const s = layer === 'fo' ? drawFO(y) : layer === 'fn' ? drawFN(y) : drawFS(y);
      return `<rect x="-5" y="46" width="90" height="2" style="fill:var(--ctx)"/>` + s;
    }
  };
})();
