<script>
    import { swan,  words } from "../te/var";
  
    let m = Math.floor(Math.random() * 5);
  </script>

<div class="grid">
    <div class="cells">
      <div class="topicons">
        <img class="ttl" src="swan.svg"  alt="person">
      </div>

      <div class="topicons" id="titl">
        </div>

      <div class="topicons">
      </div>

    </div>



    <div class="cells">
      <div class="midpanel">
        <img class="ttl" src="weby.svg"  alt="person">
      </div>
    </div>

    <div class="cells">
      <div class="bottomicons">
        <p></p>
        <p>Waves</p>
        <p>Touch</p>
        <p>Dark clouds</p>
        <p>Desert</p>
      </div>

      <span id="quotes"> {words[m]} </span>

      <div class="bottomicons">
        <p></p>
        <p>Designer</p>
        <p>Engineer</p>
        <p>Archivist</p>
        <p>Nobody</p>
      </div>
    </div>
  </div>


<style>
    :global(body) {
      margin: 0%;
    }
  
    .grid {
      width: 100%;
      height: 100vh;
      display: grid;
      grid: clamp(50px, 12vmin, 120px) auto 12vmin/ 1fr;
      background-color:var(--bg);
      color: var(--fill);
    }
    .grid > * {
      display: flex;
      justify-content: space-between;
      align-items: center;
      overflow: hidden;
    }
    .cells > *,
    .bottomicons p,
    .cells:nth-child(2) {
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .cells:nth-child(3) {
      margin: 0 5vmin;
    }
  
    .topicons {
      position: relative;
      left: clamp(10px, 5vmin, 15px);
          top: clamp(10px, 5vmin, 15px);
      width: clamp(50px, 12vmin, 120px);
     aspect-ratio: 1/1;
      background-color: rgba(255, 255, 255, 0);
    }
  #titl{
    /* background-color: blueviolet; */
    font-family: "Baskerville Light-Italic";
    font-size: 2em;
  }
  
    .midpanel {
      width: 70vmin;
      height: 70vmin;
    }
    .bottomicons p {
      height: 10vmin;
      width: 20vmin;
    }
    /* .midpanel #sign {
      stroke-width: 5;
      stroke-linecap: "round";
      stroke-linejoin: "round";
      stroke-dasharray: 1;
      stroke-dashoffset: 1;
    } */
    img{width: 100%;}
  
    /* .topicons #swan {
      animation: dashy 7s cubic-bezier(0.47, 0, 0.745, 1) 3s;
    } */
    #quotes,
    p {
      font-family: "Baskerville Light-Italic";
      font-size: 0.9em;
    }
    .bottomicons {
      display: block;
    }
  
    /* ANIMATION */
    .bottomicons p {
      transform: translateY(24vmin);
      /* animation: sini 7s cubic-bezier(0.455, 0.03, 0.515, 0.955) 4s 3; */
    }
  
    /* COLORS */
  
  
    @keyframes sini {
      0% {
        transform: translateY(24vmin);
        color: var(--fill);
        opacity: 1;
      }
      25% {
        transform: translateY(-12vmin);
        color: var(--fill);
        opacity: 1;
      }
      50% {
        transform: translateY(-24vmin);
        color: var(--fill);
        opacity: 1;
      }
      75% {
        transform: translateY(12vmin);
        color: var(--fill);
        opacity: 1;
      }
      100% {
        transform: translateY(0vmin);
        color: var(--fill);
        opacity: 1;
      }
      12%,
      37%,
      62%,
      87% {
        color: var(--filler);
        opacity: 0.5;
      }
    }
    @keyframes dash {
      from {
        stroke-dashoffset: 1;
      }
      to {
        stroke-dashoffset: 0;
      }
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
  
      90% {
        fill: transparent;
        stroke: var(--fill);
      }
      95% {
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
  
    span {
      z-index: 10000;
    }
  </style>