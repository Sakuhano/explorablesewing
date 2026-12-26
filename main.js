// One draw function per part. Each runs on page load and whenever one of that
// part's sliders moves. `values` holds the slider values, keyed by input id.
// They are empty for now: the interactions go here.
const parts = {
  stitch(values) {
    // values.wheel: 0 to 360 degrees. Move #needle, #hook and #bobbin.
  },
  tension(values) {
    // values["top-tension"]: 0 to 9. Move where the two threads meet.
  },
  settings(values) {
    // values.length and values.width, in mm. Draw stitches in #sewing-area.
  },
};

for (const [id, draw] of Object.entries(parts)) {
  const section = document.getElementById(id);
  const sliders = [...section.querySelectorAll('input[type="range"]')];

  const update = () => {
    const values = {};
    for (const slider of sliders) {
      values[slider.id] = slider.valueAsNumber;
      const output = section.querySelector(`output[for="${slider.id}"]`);
      output.textContent = slider.value + (slider.dataset.unit ?? "");
    }
    draw(values);
  };

  section.addEventListener("input", update);
  update();
}
