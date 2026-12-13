(function(){
  var lb=document.getElementById("lb"),op=document.getElementById("qris-open"),x=document.getElementById("lb-x");
  if(!lb||!op)return;
  function open(){lb.hidden=false;document.body.classList.add("lb-open");if(x)x.focus()}
  function close(){lb.hidden=true;document.body.classList.remove("lb-open");op.focus()}
  op.addEventListener("click",open);
  if(x)x.addEventListener("click",close);
  lb.addEventListener("click",function(e){if(e.target===lb)close()});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!lb.hidden)close()});
})();

