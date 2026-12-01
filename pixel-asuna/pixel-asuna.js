
/**
 * Pixel Asuna — основа персонажа
 */

const moods = [
  "neutral",
  "happy",
  "shy",
  "sad",
  "sleepy",
  "curious",
  "serious"
];

export function mountPixelAsuna({
  root,
  imageSrc = "./pixel-asuna/assets/asuna-idle.png.png",
  simbaSrc = "./pixel-asuna/assets/simba.png"
}) {
  if (!root) {
    throw new Error("Не найден контейнер Pixel Asuna");
  }

  root.innerHTML = `
    <div class="pixel-asuna" data-mood="neutral">
      <div class="asuna-glow"></div>
      <img
        class="asuna-sprite"
        src="${imageSrc}"
        alt="Асуна"
      >
      <img
        class="asuna-simba"
        src="${simbaSrc}"
        alt="Симба"
      >
    </div>
  `;

  const character = root.querySelector(".pixel-asuna");

  return {
    setMood(mood) {
      character.dataset.mood =
        moods.includes(mood) ? mood : "neutral";
    },

    show() {
      character.hidden = false;
    },

    hide() {
      character.hidden = true;
    },

    destroy() {
      root.innerHTML = "";
    }
  };
}
