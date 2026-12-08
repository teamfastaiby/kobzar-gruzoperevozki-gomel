(function(){
  "use strict";
  var reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $=function(s,c){return (c||document).querySelector(s)};
  var $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  /* появление */
  var items=$$(".r");
  if(reduce||!("IntersectionObserver" in window)){items.forEach(function(e){e.classList.add("in")});}
  else{
    var io=new IntersectionObserver(function(en){
      en.forEach(function(x){if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target);}});
    },{threshold:.12,rootMargin:"0px 0px -40px 0px"});
    items.forEach(function(e){io.observe(e)});
  }

  /* меню */
  var bg=$(".bg"), mnav=$(".mnav");
  if(bg&&mnav){bg.addEventListener("click",function(){mnav.classList.toggle("on");document.body.style.overflow=mnav.classList.contains("on")?"hidden":"";});}

  /* расписание рейсов: ближайшие четверг (Гомель-Минск) и пятница (Минск-Гомель) */
  var MO=["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];
  function plural(n,a,b,c){var n10=n%10,n100=n%100;if(n10===1&&n100!==11)return a;if(n10>=2&&n10<=4&&(n100<10||n100>=20))return b;return c;}
  function nextDow(target){
    var now=new Date(); var cur=now.getDay(); var diff=(target-cur+7)%7; if(diff===0)diff=7;
    var d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+diff);
    return {date:d,days:diff};
  }
  function fmt(o){
    var d=o.date;
    return {day:d.getDate()+" "+MO[d.getMonth()], rel:"через "+o.days+" "+plural(o.days,"день","дня","дней")};
  }
  var g2m=nextDow(4), m2g=nextDow(5);
  var f1=fmt(g2m), f2=fmt(m2g);
  function set(id,val){var e=$(id); if(e)e.textContent=val;}
  set("#d1",f1.day); set("#r1",f1.rel);
  set("#d2",f2.day); set("#r2",f2.rel);
  set("#d1b",f1.day); set("#r1b",f1.rel);
  set("#d2b",f2.day); set("#r2b",f2.rel);

  /* форма в WhatsApp */
  $$("form[data-wa]").forEach(function(f){
    f.addEventListener("submit",function(e){
      e.preventDefault();
      var g=function(n){var el=f.querySelector("[name="+n+"]");return el?el.value.trim():"";};
      var txt="Заявка с сайта\nИмя: "+g("name")+"\nТелефон: "+g("phone");
      if(g("dir"))txt+="\nНаправление: "+g("dir");
      if(g("what"))txt+="\nЧто везём: "+g("what");
      if(g("msg"))txt+="\nКомментарий: "+g("msg");
      window.open("https://wa.me/"+f.getAttribute("data-wa")+"?text="+encodeURIComponent(txt),"_blank");
      var ok=f.querySelector(".form__ok"); if(ok)ok.classList.add("on");
    });
  });

  /* год */
  $$("[data-year]").forEach(function(e){e.textContent=new Date().getFullYear();});
})();
