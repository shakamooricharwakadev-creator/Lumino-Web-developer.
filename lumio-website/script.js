(function(){
 var max=12,n=12;
 var c=document.getElementById('count'),f=document.getElementById('fill'),b=document.getElementById('buy'),m=document.getElementById('msg');
 function draw(){
  c.textContent=n;c.classList.toggle('low',n<=3);
  f.style.width=Math.min(100,n/max*100)+'%';f.style.background=n<=3?'#D9482B':'';
  b.disabled=n===0;b.style.opacity=n===0?.5:1;
  if(n===0)m.textContent='Sold out for everyone. Scan the QR code to add more.';
 }
 b.addEventListener('click',function(){if(n>0){n--;m.textContent='One bought. Every shopper now sees '+n+' left.';draw();}});
 document.getElementById('scan').addEventListener('click',function(){n=Math.min(max,n+5);m.textContent='Stock added. Shoppers see '+n+' left.';draw();});
 draw();
})();
(function(){
 var C=window.LUMIO||{},WA=C.whatsapp,EMAIL=C.email,TG=C.telegram;
 /* Footer contact links come from config.js */
 var call=document.getElementById('lnk-call');
 call.href='tel:+'+C.phone;call.textContent=C.phoneDisplay;
 document.getElementById('lnk-wa').href='https://wa.me/'+WA;
 document.getElementById('lnk-tg').href='https://t.me/'+TG;
 var $=function(i){return document.getElementById(i)};
 var map={Basic:0,Medium:1,Powerful:2};
 document.querySelectorAll('.plan .btn').forEach(function(a){a.addEventListener('click',function(){var t=a.closest('.plan').querySelector('h3').textContent;$('fk').selectedIndex=map[t]||0;});});
 document.querySelector('.gift .btn').addEventListener('click',function(){$('fk').selectedIndex=3;});
 function msg(){
  var n=$('fn').value.trim(),p=$('fp').value.trim();
  if(!n||!p){$('err').textContent='Add your name and mobile number so we can reach you.';return null;}
  $('err').textContent='';
  return 'New Lumio booking\nName: '+n+'\nMobile: '+p+'\nPackage: '+$('fk').value+'\nDetails: '+($('fw').value.trim()||'-');
 }
 $('sendwa').addEventListener('click',function(){var m=msg();if(m)window.open('https://wa.me/'+WA+'?text='+encodeURIComponent(m),'_blank','noopener');});
 $('sendtg').addEventListener('click',function(){var m=msg();if(m)window.open('https://t.me/'+TG+'?text='+encodeURIComponent(m),'_blank','noopener');});
 $('sendem').addEventListener('click',function(){var m=msg();if(m)location.href='mailto:'+EMAIL+'?subject='+encodeURIComponent('New Lumio booking')+'&body='+encodeURIComponent(m);});
})();
