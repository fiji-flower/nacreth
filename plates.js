/* Anatomical labels for the two supplied plates, keyed by artwork id
   (the seed's `image` field), so labels follow the picture, not the record.
   Coordinates are in the artwork's 1000 x 667 space: x/y is the text baseline,
   `to` is the part being labelled, and `pan` is the nudge (in those same units)
   the label takes toward its part while it is highlighted.
   Rendered by plateSvg() in app.js; styled in styles.css. */
window.NACRETH_PLATES = {
  petalworm: [
    { text: 'SENSORY FILAMENTS', x: 48, y: 258, align: 'left', to: [62, 196], pan: [0, -7] },
    { text: 'PETAL-LIKE FOLDS', x: 952, y: 210, align: 'right', to: [560, 187], pan: [-8, -4] },
    { text: 'ATTACHMENT DISC', x: 700, y: 338, align: 'left', to: [668, 389], pan: [-5, 8] }
  ],
  'echo-fungus': [
    { text: 'FRUITING BODY', x: 952, y: 154, align: 'right', to: [706, 127], pan: [-8, -5] },
    { text: 'FINE STALKS', x: 48, y: 244, align: 'left', to: [259, 246], pan: [7, 0] },
    { text: 'LUMINOUS THREADS', x: 48, y: 364, align: 'left', to: [303, 316], pan: [7, -4] },
    { text: 'MANGROVE ROOT', x: 700, y: 440, align: 'left', to: [515, 462], pan: [-7, 5] }
  ]
};
