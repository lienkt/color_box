const boxes = document.querySelectorAll(".box");
let activeColor = null;

boxes.forEach((box) => {
  // Set original color
  box.classList.add(box.dataset.original);

  box.addEventListener("click", () => {
    const color = box.dataset.color;

    if (activeColor === color) {
      // Click the second time → reset to the original color
      boxes.forEach((b) => {
        b.className =
          "box w-32 h-32 flex items-center justify-center font-semibold cursor-pointer rounded-lg shadow-lg text-white";
        b.classList.add(b.dataset.original);
      });
      activeColor = null;
    } else {
      // Click the first time -> all boxes are the same color
      boxes.forEach((b) => {
        b.className =
          "box w-32 h-32 flex items-center justify-center font-semibold cursor-pointer rounded-lg shadow-lg text-white";
        b.classList.add(box.dataset.original);
      });
      activeColor = color;
    }
  });
});
