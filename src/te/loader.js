export let loader = function(){
    let ce= document.querySelector(".counter");
    let cv=0;
    function updateCounter(){
      if(cv===100){return;}
      cv +=Math.floor(Math.random() * 10 )+1;
      if(cv>100){cv=100}
      ce.textContent=cv.toString();
    let dl= Math.floor(Math.random() * 200)+50;
    setTimeout(updateCounter,dl);
    }
    updateCounter();
  }

  