<div class="boxes">

  <div id="b1">
    <slot name="home"></slot>
    <slot name="about"></slot>
    <slot name="dataviz"></slot>
    <slot name="glossary"></slot>
    <slot name="close"></slot>
  </div>

  <!-- <div id="b2">
    <i>Carpe diem</i>
  </div> -->

</div>

<style>
  .boxes {
width: 100vw;
    border-radius: 2rem;
    border-top-left-radius: 0em;
    border-top-right-radius: 0em;
    
    overflow-x: auto;
    overflow-wrap: normal;
    overflow-x: hidden;
    scroll-snap-type: x mandatory;
    scroll-behavior: smooth;
    -webkit-overflow-scrolling: touch;
  }

  .boxes::-webkit-scrollbar {
    width: 0px;
    height: 25px;
  }
  .boxes::-webkit-scrollbar-track {
    background: maroon;
  }

  .boxes::-webkit-scrollbar-thumb {
    background: var(--filler);
    border-radius: 10px;
  }
  #b1,
  #b2 {
    width: 100%;
    height: 100%;
    background-color: var(--fill);
    display: flex;
    /* flex-wrap: wrap; */
    align-items: center;
    justify-content: space-evenly;
    /* box-shadow: 10px 5px 5px red; */
  }
  @media (orientation: portrait) {
    #b1 {
      justify-content: space-evenly;
      flex-direction: column;
    }
  }
</style>
