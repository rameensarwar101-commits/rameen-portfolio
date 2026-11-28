/* Portfolio animations: typing, reveal on scroll, counters, cursor, tilt, parallax. */
document.documentElement.classList.add("js");
(function(){
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
/* split name into letters */
var i=0;$$("#nm .ln").forEach(function(l){var t=l.textContent;l.textContent="";t.split("").forEach(function(ch){var s=document.createElement("span");s.className="ch";s.style.setProperty("--i",i++);s.textContent=ch;l.appendChild(s)})});
/* typed roles */
var roles=["web developer.","Laravel and MySQL builder.","Bootstrap layout designer.","fast learner."],ri=0,ci=0,del=false,ty=$("#ty");
function type(){var w=roles[ri];ty.textContent=w.slice(0,ci);
if(!del&&ci<w.length){ci++;setTimeout(type,70)}else if(!del){del=true;setTimeout(type,1500)}else if(ci>0){ci--;setTimeout(type,35)}else{del=false;ri=(ri+1)%roles.length;setTimeout(type,300)}}
if(rm){ty.textContent=roles[0]}else{setTimeout(type,1500)}
/* marquee */
var sk=["HTML5","CSS3","Bootstrap 5","JavaScript","PHP","Laravel","MySQL","Git","GitHub","Composer","Vercel","VS Code"];
$("#mq").innerHTML=sk.concat(sk).map(function(s){return"<span>"+s+"</span>"}).join("");
/* progress + nav */
var bar=$("#bar"),nav=$("#nav"),mb=$("#mb");
function tg(o){nav.classList.toggle("open",o);mb.setAttribute("aria-expanded",o)}
mb.addEventListener("click",function(){tg(!nav.classList.contains("open"))});
$$("nav ul a").forEach(function(a){a.addEventListener("click",function(){tg(false)})});
function sc(){var h=document.documentElement,m=h.scrollHeight-innerHeight;bar.style.transform="scaleX("+(m>0?scrollY/m:0)+")";nav.classList.toggle("sc",scrollY>30)}
addEventListener("scroll",sc,{passive:true});sc();
/* reveal + counters */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;e.target.classList.add("in");io.unobserve(e.target);
$$("[data-n]",e.target).forEach(count);if(e.target.hasAttribute("data-n"))count(e.target)})},{threshold:.15});
$$(".rv,.pr div").forEach(function(el){io.observe(el)});
function count(el){var n=+el.dataset.n,t0=null;if(rm){el.textContent=n;return}
function f(t){t0=t0||t;var p=Math.min((t-t0)/1200,1);el.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
/* active nav link */
var links=$$("nav ul a"),so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+e.target.id)})}})},{rootMargin:"-45% 0px -50% 0px"});
$$("section[id]").forEach(function(s){so.observe(s)});
/* hero parallax */
var art=$("#art");
if(!rm){addEventListener("mousemove",function(e){var x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;$$("[data-d]",art).forEach(function(el){var d=+el.dataset.d;el.style.transform="translate("+x*d+"px,"+y*d+"px)"})})}
/* cursor */
var cur=$("#cur"),cx=0,cy=0,tx=0,ty2=0;
if(!rm&&matchMedia("(hover:hover)").matches){addEventListener("mousemove",function(e){tx=e.clientX;ty2=e.clientY;cur.style.opacity=1});
(function loop(){cx+=(tx-cx)*.18;cy+=(ty2-cy)*.18;cur.style.transform="translate("+(cx-cur.offsetWidth/2)+"px,"+(cy-cur.offsetHeight/2)+"px)";requestAnimationFrame(loop)})();
$$("a,.btn,.sk,.st").forEach(function(a){a.addEventListener("mouseenter",function(){cur.classList.add("big")});a.addEventListener("mouseleave",function(){cur.classList.remove("big")})})}
/* tilt on mockups */
if(!rm){$$(".vis").forEach(function(v){var m=$(".mk",v);v.addEventListener("mousemove",function(e){var r=v.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;m.style.transform="rotateY("+x*18+"deg) rotateX("+(-y*18)+"deg)"});v.addEventListener("mouseleave",function(){m.style.transform=""})})}
/* parking slots */
var pk=$("#pk"),taken=[0,2,3,5,6,9,11,12,15,18],sel=13,cells=[];
for(var k=0;k<20;k++){var d=document.createElement("div");d.className="sl"+(taken.indexOf(k)>-1?" t":"");pk.appendChild(d);cells.push(d)}
cells[sel].className="sl s";
if(!rm){setInterval(function(){var k=Math.floor(Math.random()*20);if(k===sel)return;cells[k].classList.toggle("t")},900)}
/* calendar */
var cal=$("#cal"),hl={4:"h1",11:"h2",12:"h2",19:"h3",26:"h1"};
for(var j=0;j<35;j++){var c=document.createElement("i");if(hl[j])c.className=hl[j];cal.appendChild(c)}
})();
