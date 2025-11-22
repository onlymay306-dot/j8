<body>
  <div class="boxes">
    <div id="b1">
      <slot name="home"></slot>
      <slot name="about"></slot>
      <slot name="dataviz"></slot>
      <slot name="glossary"></slot>
      <slot name="close"></slot>
      <!-- <span>glosas</span> -->
    </div>

    <div id="b3">
      <i>Carpe diem</i>
    </div>
  </div>
</body>

<style>
  .boxes {
    width: 100vw;
    height: 100%;
    border-radius: 2rem;
    border-top-left-radius: 0em;
    border-top-right-radius: 0em;

    /* background-color: var(--fill); */

    overflow-x: auto;
    scroll-snap-type: x mandatory;
    scroll-behavior: smooth;
    -webkit-overflow-scrolling: touch;
  }

  .boxes::-webkit-scrollbar {
    width: 0px;
    height: 0px;
  }
  .boxes::-webkit-scrollbar-track {
    background: transparent;
  }

  .boxes::-webkit-scrollbar-thumb {
    background: var(--filler);
    /* border-radius: 10px; */
  }
  #b1,
  #b3 {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: space-around;
    align-items: center;
    flex-direction: row;
    /* overflow-y: scroll; */
    background-color: var(--fill);
    /* background-color: black; */

    /* filter: brightness(90%); */
    /* mix-blend-mode: difference; */
    /* filter: drop-shadow(5px 5px red); */
    box-shadow: 10px 5px 5px red;
  }
  @media (orientation: portrait) {
    #b1 {
      justify-content: space-evenly;

      flex-direction: column;
    }
  }
</style>
