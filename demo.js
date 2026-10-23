(function(){
  var area=document.getElementById('area'),areaOut=document.getElementById('areaOut'),
      height=document.getElementById('height'),people=document.getElementById('people'),
      peopleWrap=document.getElementById('peopleWrap'),
      num=document.getElementById('resNum'),unit=document.getElementById('resUnit'),
      text=document.getElementById('resText'),link=document.getElementById('resLink'),
      tabs=document.querySelectorAll('.calc-tabs button'),mode='ac';
  var sizes=[7,9,12,18,24,30];
  function calc(){
    var a=+area.value,h=parseFloat(height.value)||2.7;
    areaOut.textContent=a;
    if(mode==='ac'){
      var kbtu=a*h*0.035*3.412;
      var s=sizes.find(function(x){return x>=kbtu})||36;
      num.textContent=s;unit.textContent='kBTU';text.textContent='мощность кондиционера';
      link.textContent='Показать кондиционеры на '+s+' kBTU';
    }else{
      var p=parseInt(people.value)||1;
      var v=Math.max(p*30,a*h);
      v=Math.ceil(v/10)*10;
      num.textContent=v;unit.textContent='м³/ч';text.textContent='приток свежего воздуха';
      link.textContent='Показать подходящие бризеры';
    }
  }
  tabs.forEach(function(t){t.addEventListener('click',function(){
    tabs.forEach(function(x){x.setAttribute('aria-selected','false')});
    t.setAttribute('aria-selected','true');mode=t.dataset.mode;
    peopleWrap.hidden=mode!=='br';calc();
  })});
  [area,height,people].forEach(function(el){el.addEventListener('input',calc)});
  calc();
})();
