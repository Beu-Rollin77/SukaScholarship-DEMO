(function(){
  function render(){
    var open=SS.open().sort(function(a,b){return a.dl-b.dl});
    document.getElementById("sTotal").textContent=open.length;
    document.getElementById("sSoon").textContent=open.filter(function(s){return SS.days(s)<=60}).length;
    document.getElementById("sSaved").textContent=SS.saved.length;
    document.getElementById("list").innerHTML=open.slice(0,3).map(SS.row).join("");
  }
  SS.onChange=render;render();
})();
