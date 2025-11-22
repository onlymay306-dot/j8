<script>
  import { swan } from "../te/var";
  import { loader } from "../te/loader.js";
  import { gsap } from "gsap";
  import { onMount } from "svelte";

  // onMount(loader);

  onMount(() => {
    gsap.to(".lp", { delay: 5, height: 0 });
    gsap.to(".boi", { delay: 5, width: 0 });
    gsap.to("#logo", { delay: 4, opacity: 0 });
  });
</script>

<div class="lp">
  <div class="boi">
    <svg viewBox="0 0 40 40">
      <g transform="translate(5 5)">
        <path id="logo" d={swan} />
        <!-- <path id="logo" d="m 114.9122,140.96655 -3.29946,9.67083 c 0,0 -10.01215,7.50912 -12.06009,7.39534 -2.047938,-0.11377 -4.892302,1.13775 -5.916271,-0.22755 -1.023969,-1.36529 -7.054016,-16.95239 -3.413233,-19.00033 0,0 -2.616814,-4.55098 -1.251519,-8.87441 1.365292,-4.32343 3.86833,-8.41931 3.86833,-8.41931 0,0 10.353473,-10.58102 19.910533,-4.66475 9.55705,5.91627 9.21573,12.40141 8.87441,17.97636 0,0 -2.38927,2.73059 -3.41324,3.18569 -1.02397,0.4551 -3.07191,1.93416 -3.29946,2.95813 z" /> -->

      </g>
    </svg>
  </div>
  <!-- <div class="counter">0</div> -->
</div>

<style>
  .lp {
    position: fixed;
    width: 100%;
    height: 100%;
    z-index: 10000;

    display: flex;
    justify-content: center;
    align-items: center;

    background-color: var(--bg);
   opacity: 1;
   background-image: radial-gradient(#0000003b 0.5px, ghostwhite 0.1px);
    background-size: 5px 5px;

  }
  .boi {

    aspect-ratio: 1/1;
    width: 15vmin;
  }

  #logo {
    stroke-width: 1;
    stroke-linecap: "round";
    stroke-linejoin: "round";
    stroke-dasharray: 130;
    stroke-dashoffset: 160;
    fill: var(--fill);
    animation: dashy 4s cubic-bezier(0.01, 0.69, 0.97, 1) 0s 1;
  
  }
  @keyframes dashy {
    0% {
      stroke-dashoffset: 130;
      fill: transparent;
      stroke: var(--fill);
    }
    5% {
      stroke-dashoffset: 130;
      fill: transparent;
      stroke: var(--fill);
    }

    80% {
      fill: transparent;
      stroke: var(--fill);
    }
    99% {
      stroke-dashoffset: 0;
      fill: var(--fill);
      stroke-width: 0.5;
      stroke: var(--fill);
    }
    100% {
      stroke-dashoffset: 0;
      fill: var(--fill);
      stroke-width: 0;
    }
  }
</style>
