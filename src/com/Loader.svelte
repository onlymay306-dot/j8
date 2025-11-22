<script>
  import { swan } from  '../te/var'
 import {loader} from '../te/loader.js'
  import {gsap} from 'gsap'
  import{onMount} from 'svelte'


    // onMount(loader);

onMount(()=>{
gsap.to(".lp",{delay:5,height:0,});
  gsap.to(".boi",{delay:5,width:0});
  gsap.to("#logo",{delay:4,opacity:0});

  // gsap.fromTo(".boi",{backgroundColor:"black"},{backgroundColor:"black",duration:2});

})

</script>
<div class="lp">
<div class="boi">
  <svg viewBox="0 0 40 40">
    <g transform="translate(5 5)">
      <path  id="logo"  d={swan}/>
    </g>
  </svg>
</div>
<!-- <div class="counter">0</div> -->
</div>
<style>
 .lp{
    position: fixed;
    width: 100%;
    height: 100%;
    /* opacity: 0.6; */
    background-color: var(--filler);
    /* background-color: rgb(72, 255, 0); */
    /* border:2px solid red; */
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 10000;
    color:transparent;
    font-size: 20vw;
    /* flex-direction: column; */
    /* opacity:0 ; */
    /* animation:dash 3.5s ease-in 0s  ; */

  }
  .counter{

    margin: 5vmin;
    font-family: gio;
    font-style: italic;
    /* justify-self: center; */
    -webkit-text-stroke-width: 2px;
    -webkit-text-stroke-color: transparent;


 
    animation:dash 3s ease-in 0.9s  ;
  }
  @keyframes dash {
  0% {    -webkit-text-stroke-color: var(--fill);
  }

  99% {    -webkit-text-stroke-color: var(--fill)
  }

  100% {color: transparent;
    -webkit-text-stroke-color: transparent;
  }
}
/* .boi{
  position: relative;
  background-color: rgba(145, 0, 92, 0);
  top: 0;
 width: 12vmin;
 height: 12vmin;
} */
/* #swan{
  z-index: 100000;
    stroke-width: 1;
   stroke-linecap:"round";
   stroke-linejoin:"round";
   stroke-dasharray:130;
  stroke-dashoffset: 160;
  }
#swan{  animation: dashy  7s cubic-bezier(0.47, 0, 0.745, 1) 0s 1 ;

  } */

  #logo{
    stroke-width: 1;
   stroke-linecap:"round";
   stroke-linejoin:"round";
   stroke-dasharray:130;
  stroke-dashoffset: 160;
  animation: dashy  4s cubic-bezier(0.01, 0.69, 0.97, 1) 0s 1 ;

  }
  @keyframes dashy{
0% {stroke-dashoffset: 130;fill: transparent;stroke: var(--fill);}
5% {stroke-dashoffset: 130;fill: transparent;stroke: var(--fill);}

80%{fill: transparent; stroke: var(--fill);}
  99% {stroke-dashoffset: 0;fill: var(--fill);stroke-width: 0.5;stroke: var(--fill);}
  100% {stroke-dashoffset: 0;fill: var(--fill);stroke-width: 0;}

}
  #logo {  fill: var(--fill);}
  .boi{width: 15vmin; aspect-ratio: 1/1;}
  svg{width: 15vmin;background-color: transparent;}
</style>