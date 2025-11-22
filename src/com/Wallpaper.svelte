<script>
  import { swan, sign, words } from "../te/var";

  let m = Math.floor(Math.random() * 5);
</script>

<body>
  <div class="grid">
    <div class="cells">
      <div class="topicons">
        <svg viewBox="0 0 40 40">
          <g transform="translate(13 13)">
            <path id="swan" d={swan} />
          </g>
        </svg>
      </div>

      <div class="topicons">
        <svg viewBox="0 0 40 40">
          <g transform="translate(0 13)"> </g>
        </svg>
      </div>
    </div>

    <div class="cells">
      <div class="midpanel">
        <img class="ttl" src="weby.svg"  alt="person">
        <!-- <svg viewBox="0 0 700 700">
          <g transform="translate(100 180)">
            <path id="sign" d={sign} pathLength="1" />
          </g>
        </svg> -->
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
</body>

<style>
   @media (orientation: portrait) {
		
		p {
		/* display: inline-block; */
		/* font-family: "Baskerville Light-Italic"; */
		font-size: 0.6em;
    color: crimson;
		}
	}
  :global(body) {
    margin: 0%;
  }

  .grid {
    width: 100%;
    height: 100vh;
    display: grid;
    grid: 12vmin auto 12vmin/ 1fr;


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
    width: 12vmin;
    height: 12vmin;
  }
  .midpanel {
    width: 70vmin;
    height: 70vmin;
  }
  .bottomicons p {
    height: 10vmin;
    width: 20vmin;
  }
  .midpanel #sign {
    stroke-width: 5;
    stroke-linecap: "round";
    stroke-linejoin: "round";
    stroke-dasharray: 1;
    stroke-dashoffset: 1;
  }
  img{width: 100%;}
  #swan {
    stroke-width: 1;
    stroke-linecap: "round";
    stroke-linejoin: "round";
    stroke-dasharray: 130;
    stroke-dashoffset: 160;
  }
  .topicons #swan {
    animation: dashy 7s cubic-bezier(0.47, 0, 0.745, 1) 3s;
  }
  #quotes,
  p {
    font-family: "Baskerville Light-Italic";
    font-size: 0.9em;
    /* color: magenta; */
  }
  .bottomicons {
    display: block;
  }

  /* ANIMATION */
  .bottomicons p {
    transform: translateY(24vmin);
    animation: sini 7s cubic-bezier(0.455, 0.03, 0.515, 0.955) 4s 3;
  }
  .midpanel #sign {
    animation: dash 7s cubic-bezier(0.47, 0, 0.745, 1) 5s 2 alternate;
  }

  /* COLORS */
  .grid,
  .topicons svg,
  #quotes {
    color: var(--fill);
  }

  #sign {
    fill: none;
    stroke: var(--fill);
  }

  #swan {
    fill: var(--fill);
  }
  /* #swan {  fill: rgb(39, 35, 35);} */



  @keyframes sini {
    0% {
      transform: translateY(24vmin);

      opacity: 1;
    }
    25% {
      transform: translateY(-12vmin);

      opacity: 1;
    }
    50% {
      transform: translateY(-24vmin);

      opacity: 1;
    }
    75% {
      transform: translateY(12vmin);

      opacity: 1;
    }
    100% {
      transform: translateY(0vmin);

      opacity: 1;
    }
    12%,
    37%,
    62%,
    87% {
 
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
