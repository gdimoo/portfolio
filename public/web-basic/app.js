
function run(id){document.getElementById('f'+id).srcdoc=document.getElementById('c'+id).value;}
function resetCode(id){var t=document.getElementById('c'+id);t.value=t.defaultValue;run(id);}
document.querySelectorAll('.play').forEach(function(p){run(p.dataset.id);});
function updateProgress(){
  var all=document.querySelectorAll('.task input[type=checkbox]');
  var el=document.getElementById('progress');
  if(!el||!all.length)return;
  var done=[].filter.call(all,function(c){return c.checked}).length;
  el.textContent=done+' / '+all.length;
  var bar=document.getElementById('progressbar');
  if(bar)bar.style.width=(done/all.length*100)+'%';
}
document.querySelectorAll('.task input[type=checkbox]').forEach(function(c,i){
  var k=location.pathname+'#'+i;c.checked=localStorage.getItem(k)==='1';
  c.addEventListener('change',function(){localStorage.setItem(k,c.checked?'1':'0');updateProgress();});
});
updateProgress();
// lesson done marks on sidebar / cards
document.querySelectorAll('[data-lesson]').forEach(function(el){
  var n=el.dataset.lesson;
  if(localStorage.getItem('done-'+n)==='1')el.classList.add('is-done');
});
var mk=document.getElementById('markdone');
if(mk){var n=mk.dataset.lesson;
  function sync(){var d=localStorage.getItem('done-'+n)==='1';mk.textContent=d?'✓ เรียนบทนี้จบแล้ว (กดเพื่อยกเลิก)':'ทำเครื่องหมายว่าเรียนบทนี้จบแล้ว';
    mk.className=mk.className.replace(/bg-\S+/g,'').replace(/text-\S+/g,'')+(d?' bg-emerald-600 text-white':' bg-white text-emerald-700');}
  mk.addEventListener('click',function(){localStorage.setItem('done-'+n,localStorage.getItem('done-'+n)==='1'?'0':'1');sync();});
  sync();}
