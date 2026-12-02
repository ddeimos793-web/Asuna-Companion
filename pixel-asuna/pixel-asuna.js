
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
  imageSrc = "./assets/asuna-idle.png",
  showSimba = false,
  simbaSrc = "./assets/simba.png",
  onImageError = null
}) {
  if (!root) {
    throw new Error("Не найден контейнер Pixel Asuna");
  }

  root.innerHTML = `
    <div class="pixel-asuna" data-mood="neutral">
      <div class="asuna-glow"></div>

      <img
        class="asuna-sprite"
        alt="Асуна"
      >

      ${showSimba ? `
        <img
          class="asuna-simba"
          src="${simbaSrc}"
          alt="Симба"
        >
      ` : ""}
    </div>
  `;

  const character = root.querySelector(".pixel-asuna");
  const sprite = character.querySelector(".asuna-sprite");

  sprite.addEventListener("error", () => {
    console.error("Не удалось загрузить изображение Асуны:", imageSrc);

    if (typeof onImageError === "function") {
      onImageError(imageSrc);
    }
  });

  sprite.src = imageSrc;

  return {
    setMood(mood) {
      character.dataset.mood =
        moods.includes(mood) ? mood : "neutral";
    },

    getMood() {
      return character.dataset.mood;
    },

    getMoods() {
      return [...moods];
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
