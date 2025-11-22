	  <script>
	import data from '../datas/json/qt.json';	
    import { gsap } from "gsap";
    import { onMount } from "svelte";

    
    const wmm=500;
    onMount(() => {
      gsap.fromTo(
        ".hdd",
        { x: 0, y: "100%", opacity: 0 },
        {
          x: 0,
          y: 0,
          opacity: 1,
          stagger: 0.8,
          ease: "power2",
          duration: 1,
          delay: 1,
        },
      );
    });
  
      </script>
      
      <body>
        <div class="hdd" id="amigo">Data Visualization</div>

        <div>
		<svg id="help" viewBox={`0 0 ${wmm} ${wmm}`} width={wmm} height={wmm} >
			<g transform="translate(0 0)">
			 <line x1="0" y1="0" x2="100" y2="100" style="stroke-width: 2; stroke:red" />
			 {#each data as node}
			 <circle
			   cy={node.height}
			   cx={node.height}
			   r=10px
			   fill="magenta"
			 />
			 {/each}
			</g>
		  </svg>
      {data.length}
	  </div>
<img src='../datas/img/gg.png' alt="" width="200">
      </body>
      

      <style>
        body {
      font-family: "Baskerville Light-Italic";
      font-size: clamp(40px, 2em, 50px);
    }
  
    .hdd {
      color: var(--fill);
      margin-top: 25px;
      margin-left: 25px;
      display: inline-block;
    }
        #help{fill: purple;
	background-color: aqua;
width: 500px;height: 500px;}
      </style>
