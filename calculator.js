// Battery or Bill rebate calculator.
// Cheaper Home Batteries Program: discount paid in STCs.
// STC price assumption: AUD $37 per certificate (recent market range $37 to $39, clearing house $40).
// Size tiers from 1 May 2026: first 14 kWh at 100% of factor, 14 to 28 kWh at 60%, 28 to 50 kWh at 15%, above 50 kWh nil.
(function(){
  var slider=document.getElementById('kwh');
  if(!slider) return;
  function effKwh(k){ if(k<=14) return k; if(k<=28) return 14+(k-14)*0.6; return 14+14*0.6+(Math.min(k,50)-28)*0.15; }
  function fmt(n){ return 'AUD $'+Math.round(n).toLocaleString('en-AU'); }
  function calc(){
    var k=parseFloat(slider.value);
    document.getElementById('kwhVal').textContent=(k%1===0?k:k.toFixed(1))+' kWh';
    var e=effKwh(k), now=e*6.8*37, later=e*5.7*37;
    document.getElementById('outNow').textContent=fmt(now);
    document.getElementById('outLater').textContent=fmt(later);
    document.getElementById('outDiff').textContent=fmt(now-later);
  }
  slider.addEventListener('input',calc); calc();
})();
