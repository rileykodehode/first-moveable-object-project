// Lage ein bevegande objekt.
// Korleis skal ein oppnå det? Kva skal objekten bli, kva skal skje med objekten og korleis skal den bevegast?

// 1. Lag ein game container, og buttons
const gameCont = document.querySelector("#game-cont");
const btn = document.querySelector("#btn");
// Container

// 2. Lag ein array for controls
const keyInfo = [
  {
    nameOf: "left",
    keyOf: "ArrowLeft",
  },
  {
    nameOf: "up",
    keyOf: "ArrowUp",
  },
  {
    nameOf: "down",
    keyOf: "ArrowDown",
  },
  {
    nameOf: "right",
    keyOf: "ArrowRight",
  },
];
