<script>
	import Km from "./emma.svelte";
	import { gsap } from "gsap";
	import { onMount } from "svelte";
	import Mdma from "./Loading.svelte";

	// onMount(() => {
	// 	gsap.fromTo(
	// 		".hp",
	// 		{ x: 0, y: "100%", opacity: 0 },
	// 		{
	// 			x: 0,
	// 			y: 0,
	// 			opacity: 1,
	// 			stagger: 0.8,
	// 			ease: "power2",
	// 			duration: 1,
	// 			delay: 1,
	// 		},
	// 	);
	// });
</script>
<!-- <Mdma /> -->
<div class="hpc"><span class="hp"><p>About</p></span></div>

<div class="blue"><Km></Km></div>

<style>
	.hpc {
		/* height: 100px; */
		text-align: center;
		/* background-color: darkgoldenrod; */
		/* overflow: hidden; */
	}
	.hp {
		display: inline-block;
		margin-top: 30px;
		/* background-color: chartreuse; */
		font-family: var(--textf);
		font-size: xx-large;
		color: var(--fill);
		overflow: hidden;
		height: 12vmin;
	}
	p {
		/* background-color: brown; */
		transform: translateY(0vmin);
		/* border: 1px solid red; */
		animation: sini 1s ease-in 0.5s 1;
	}

	.blue {
		width: 70vmin;
		margin: auto;
		margin-top: 30px;
		background-color: transparent;
		aspect-ratio: 1/1;
		display: flex;
		justify-self: center;
		justify-content: center;
		align-items: center;
	}

	@keyframes sini {
		0% {
			transform: translateY(12vmin);
			color: var(--fill);
			opacity: 1;
		}

		100% {
			transform: translateY(0vmin);
			color: var(--fill);
			opacity: 1;
		}
	}
</style>
