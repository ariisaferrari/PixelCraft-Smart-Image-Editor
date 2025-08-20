const fileInput = document.querySelector(".file-input"),
      filterButtons = document.querySelectorAll(".filter button"),
      filterName = document.querySelector(".filter-info .name"),
      filterValue = document.querySelector(".filter-info .value"),
      filterSlider = document.querySelector(".slider input"),
      rotateButtons = document.querySelectorAll(".rotate button"),
      previewImg = document.querySelector(".preview-img img"),
      resetBtn = document.querySelector(".reset-filter"),
      chooseImgBtn = document.querySelector(".choose-img"),
      saveImgBtn = document.querySelector(".save-img"),
      container = document.querySelector(".container");

let brightness = 100, saturation = 100, inversion = 0, grayscale = 0;
let rotate = 0, flipH = 1, flipV = 1;

const loadImage = () => {
  const file = fileInput.files[0];
  if (!file) return;

  previewImg.src = URL.createObjectURL(file);
  previewImg.onload = () => {
    resetFilters();
    container.classList.remove("disable");
  };
};

const applyTransformations = () => {
  previewImg.style.transform = `rotate(${rotate}deg) scale(${flipH}, ${flipV})`;
  previewImg.style.filter = `
    brightness(${brightness}%) 
    saturate(${saturation}%) 
    invert(${inversion}%) 
    grayscale(${grayscale}%)
  `;
};

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter .active").classList.remove("active");
    button.classList.add("active");
    filterName.innerText = button.innerText;

    switch (button.id) {
      case "brightness":
        filterSlider.max = 200;
        filterSlider.value = brightness;
        break;
      case "saturation":
        filterSlider.max = 200;
        filterSlider.value = saturation;
        break;
      case "inversion":
        filterSlider.max = 100;
        filterSlider.value = inversion;
        break;
      case "grayscale":
        filterSlider.max = 100;
        filterSlider.value = grayscale;
        break;
    }

    filterValue.innerText = `${filterSlider.value}%`;
  });
});


const updateFilter = () => {
  const value = filterSlider.value;
  const active = document.querySelector(".filter .active").id;
  filterValue.innerText = `${value}%`;

  switch (active) {
    case "brightness": brightness = value; break;
    case "saturation": saturation = value; break;
    case "inversion": inversion = value; break;
    case "grayscale": grayscale = value; break;
  }

  applyTransformations();
};

filterSlider.addEventListener("input", updateFilter);

rotateButtons.forEach(button => {
  button.addEventListener("click", () => {
    switch (button.id) {
      case "left": rotate -= 90; break;
      case "right": rotate += 90; break;
      case "horizontal": flipH *= -1; break;
      case "vertical": flipV *= -1; break;
    }

    applyTransformations();
  });
});

const resetFilters = () => {
  brightness = 100;
  saturation = 100;
  inversion = 0;
  grayscale = 0;
  rotate = 0;
  flipH = 1;
  flipV = 1;

  filterButtons[0].click(); 
  applyTransformations();
};

resetBtn.addEventListener("click", resetFilters);

const saveImage = () => {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  canvas.width = previewImg.naturalWidth;
  canvas.height = previewImg.naturalHeight;

  ctx.filter = `
    brightness(${brightness}%)
    saturate(${saturation}%)
    invert(${inversion}%)
    grayscale(${grayscale}%)
  `;

  ctx.translate(canvas.width / 2, canvas.height / 2);
  if (rotate !== 0) ctx.rotate((rotate * Math.PI) / 180);
  ctx.scale(flipH, flipV);

  ctx.drawImage(previewImg, -canvas.width / 2, -canvas.height / 2, canvas.width, canvas.height);

  const link = document.createElement("a");
  link.download = "edited-image.jpg";
  link.href = canvas.toDataURL();
  link.click();
};

saveImgBtn.addEventListener("click", saveImage);

chooseImgBtn.addEventListener("click", () => fileInput.click());
fileInput.addEventListener("change", loadImage);


