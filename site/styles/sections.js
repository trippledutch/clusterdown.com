/* Same section arrows as on clustertriage.com (part of its site.js); keep both equal. */
/* Arrow down and arrow up jump to the next and the previous section of the
   page, and so do the two arrow buttons in the right margin. Keys: not while
   typing, in a form control, in an open dialog or with a modifier key; Page
   Down, space and the mouse scroll as usual. A double click on a button goes
   all the way to the top or the bottom; on the keyboard Home and End do that. */
(function(){var main=document.querySelector('main');if(!main)return;
function list(){var a=[].slice.call(main.querySelectorAll(':scope > section, :scope > article > section, :scope > .section'));if(a.length<3)a=[].slice.call(main.querySelectorAll('h1, h2'));else{[].forEach.call(main.querySelectorAll('[data-stop]'),function(e){a.push(e)});a.sort(function(x,y){return x.compareDocumentPosition(y)&4?-1:1})}var f=document.querySelector('body > footer, footer.site-footer');if(f)a.push(f);return a.filter(function(e){return e.offsetHeight>0})}
function pos(e){var sp=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0,sm=parseFloat(getComputedStyle(e).scrollMarginTop)||0;return Math.max(0,Math.round(e.getBoundingClientRect().top+window.scrollY-sp-sm))}
function max(){return document.documentElement.scrollHeight-window.innerHeight}
var aim=null,aimT=0,aimEl=null,fixT=0;
function busy(){return aim!==null&&Date.now()-aimT<900&&Math.abs(aim-window.scrollY)>8}
function go(top,el){aim=top;aimT=Date.now();aimEl=el;window.scrollTo({top:top,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
clearTimeout(fixT);fixT=setTimeout(function(){if(!aimEl)return;var p=Math.min(pos(aimEl),max());if(Math.abs(p-window.scrollY)>8){aim=p;aimT=Date.now();window.scrollTo({top:p,behavior:'auto'})}},750)}
function edge(down){go(down?max():0,null);if(down)fixT=setTimeout(function(){if(aim!==null&&max()-window.scrollY>8&&Math.abs(aim-window.scrollY)<=8)window.scrollTo({top:max(),behavior:'auto'})},1300)}
function letGo(){clearTimeout(fixT);aim=null;aimEl=null}
window.addEventListener('wheel',letGo,{passive:true});window.addEventListener('touchmove',letGo,{passive:true});
document.addEventListener('keydown',function(e){if(e.key==='Home'||e.key==='End'||e.key==='PageUp'||e.key==='PageDown'||((e.metaKey||e.ctrlKey)&&(e.key==='ArrowUp'||e.key==='ArrowDown')))letGo()},true);
function jump(down){var s=list();if(s.length<3)return false;var y=busy()?aim:window.scrollY,i,p;
if(down){for(i=0;i<s.length;i++){p=Math.min(pos(s[i]),max());if(p>y+8){go(p,s[i]);return true}}return busy()}
if(y<=0)return busy();for(i=s.length-1;i>=0;i--){p=pos(s[i]);if(p<y-8){go(p,s[i]);return true}}go(0,null);return true}
document.addEventListener('keydown',function(e){if(e.key!=='ArrowDown'&&e.key!=='ArrowUp')return;if(e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return;
var t=e.target;if(t&&t.closest&&t.closest('input:not([type=radio]):not([type=checkbox]):not([type=button]):not([type=submit]),textarea,select,[contenteditable],dialog[open],iframe,[role="listbox"],[role="menu"]'))return;if(document.querySelector('dialog[open]'))return;
if(jump(e.key==='ArrowDown')||(t&&t.matches&&t.matches('input[type=radio]')))e.preventDefault()});
if(list().length<3)return;
var nl=(document.documentElement.lang||'').slice(0,2)==='nl',nav=document.createElement('div');nav.className='secnav';
function btn(down){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label',down?(nl?'Volgende sectie':'Next section'):(nl?'Vorige sectie':'Previous section'));b.title=b.getAttribute('aria-label')+(down?(nl?' (dubbelklik: helemaal naar beneden)':' (double-click: bottom of the page)'):(nl?' (dubbelklik: helemaal naar boven)':' (double-click: top of the page)'));
b.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(down?'M12 5v14M6 13l6 6 6-6':'M12 19V5M6 11l6-6 6 6')+'"/></svg>';
var last=0;b.addEventListener('click',function(e){var t=Date.now();if(e.detail>0&&t-last<450){last=0;edge(down)}else{last=e.detail>0?t:0;jump(down)}});nav.appendChild(b);return b}
var up=btn(false),dn=btn(true);document.body.appendChild(nav);
function state(){var y=window.scrollY;up.disabled=y<=4;dn.disabled=y>=max()-4}
window.addEventListener('scroll',state,{passive:true});window.addEventListener('resize',state);state();})();
