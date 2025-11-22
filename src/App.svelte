<script>
	import { gsap } from "gsap";
	import { caty } from "./te/var";
	import { navigate, page } from "./te/store";
	// PAGES

	import Kl from "./com/Mehnu.svelte";
	import Tytle from "./com/Tytle.svelte";
	import Mdma from "./com/Loading.svelte";
	import Dataviz from "./com/Dataviz.svelte";
    import Wallpaper from "./com/Wallpaper.svelte";
	

	const wmm = 500;
	$: status = false;
	const hio = () => {
		status = !status;
		if (status == true) {
			console.log("hello");
			gsap.fromTo(
				".pagebutton",
				{ color: "navy" },
				{
					delay: 1,
					backgroundColor: "transparent",
					color: "ghostwhite",
					ease: "ease.in",
				},
			);
		} else {
			gsap.to(".pagebutton", {
				delay: 0.1,
				backgroundColor: "transparent",
				color: "transparent",
			});
		}
	};
</script>

<Mdma />
<div class="jake">
	<button class="catmenu" on:click={hio} on:click={() => navigate("home")}>
		<svg viewBox="0 0 30 30">
			<g transform="translate(0 3)">
				<path id="caty" d={caty[1]} />
			</g>
		</svg>
	</button>

	<div class={status ? "mopen" : "mclose"}>
		<Kl>
			<button
				slot="home"
				class="pagebutton"
				on:click={() => navigate("home")}
				on:click={hio}
				>Home
			</button>
			<button
				slot="about"
				class="pagebutton"
				on:click={() => navigate("about")}
				on:click={hio}
				>About
			</button>
			<button
				slot="dataviz"
				class="pagebutton"
				on:click={() => navigate("dataviz")}
				on:click={hio}>Dataviz</button
			>
			<button
				slot="glossary"
				class="pagebutton"
				on:click={() => navigate("glossary")}
				on:click={hio}>Glossary</button
			>
			<button slot="close" class="pagebutton" on:click={hio}>Close</button
			>
		</Kl>
	</div>

	<main>
		{#if $page === "home"}
		<Tytle />
		{:else if $page === "about"}
		<Dataviz />
		{:else if $page === "glossary"}
			<Wallpaper />
		{:else if $page === "dataviz"}
			<Dataviz />
		{/if}
	</main>

	<!-- <svelte:component this={rv} /> -->
</div>

<div class="desktop"><div>View in Desktop</div></div>

<style>
	@media (min-aspect-ratio: 3/1) {
		.jake {
			display: none;
		}
		.desktop {
			display: block;
		}
	}
	@media (max-aspect-ratio: 1/3) {
		.jake {
			display: none;
		}
		.desktop {
			display: block;
		}
	}
	@media (min-aspect-ratio: 1/3) {
		.desktop,
		.desktop div {
			display: none;
		}
	}
	/* @media (max-width:500px) {
	  .jake{      display: none;    }
	  .desktop div {      display: block;    }
	}  */
	@font-face {
		font-family: "Broco";
		src: url("./datas/BricolageGrotesque_24pt-Medium.ttf");
	}
	@font-face {
		font-family: "Baskerville Light-Italic";
		font-style: normal;
		font-weight: normal;
		src:
			local("Baskerville Light-Italic"),
			url("./datas/font/BaskervilleItalicBT.woff") format("woff");
	}


	/* .jake{background-color: khaki;}
	main{background-color: chartreuse;} */

	/* Menu Button */
    
	.catmenu {
		position: absolute;
		right: clamp(10px, 5vmin, 15px);
		top: clamp(10px, 5vmin, 15px);
		z-index: 11;
		width: clamp(50px, 10vmin, 120px);
		aspect-ratio: 1/1;
		cursor: pointer;
		border-style: none;
		background-color: transparent;
		border-radius: 50%;
		border: 0px solid red;
		mix-blend-mode: difference;
	}
	.catmenu > svg {
		fill: var(--fill);
		filter: invert(100%);
		/* fill: rgb(25, 0, 255); */

	}

	button:focus{outline: none;}
	button:focus-within{outline-color: maroon;}
	/* Menu Panel */

	.mopen,
	.mclose {
		position: absolute;
		left: 0;
		top: 0;
		z-index: 10;
		display: flex;


		
		transform-origin: 50% 50%;
		transition: height 0.7s ease-in-out;
		/* mix-blend-mode: darken; */
	}
	.mopen {
		height: 60vmin;
	}
	.mclose {
		height: 0;
	}

	/* Each Menu Icons */
     button:focus{
		box-shadow: none;
		outline-color: darkorange;

	 }
	.pagebutton {
		/* display: inline-block; */
		font-family: "Baskerville Light-Italic";
		font-size: clamp(10px, 2em, 25px);
		background-color: transparent;

       		/* border-radius: 50%; */
		text-decoration: none;
		color: var(--bg);
		cursor: pointer;
		border: 0px solid;

		/* transition: opacity 5s ease-in-out 10s ; */
	}
	@media (orientation: portrait) {
		.mopen {
			height: 70%;
		}
		.pagebutton {
		/* display: inline-block; */
		/* font-family: "Baskerville Light-Italic"; */
		font-size: medium;
		}


	}

	.desktop {
		background-color: var(--bg);
		display: flex;
		justify-content: center;
		align-items: center;
	}
</style>
