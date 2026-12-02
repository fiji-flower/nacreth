/* Diagram labels for the supplied plates, keyed by artwork id
   (the seed's `image` field), so labels follow the picture, not the record.
   Coordinates are in the artwork's 1000 x 667 space: x/y is the text baseline,
   `to` is the part being labelled, and `pan` is the nudge (in screen pixels,
   applied as a CSS transform) the label takes toward its part while highlighted.
   Rendered by plateSvg() in app.js; styled in styles.css. */
window.NACRETH_PLATES = {
  petalworm: [
    { text: 'SENSORY FILAMENTS', x: 48, y: 258, align: 'left', to: [62, 196], pan: [0, -7] },
    { text: 'PETAL-LIKE FOLDS', x: 952, y: 210, align: 'right', to: [560, 187], pan: [-8, -4] },
    { text: 'ATTACHMENT DISC', x: 952, y: 338, align: 'right', to: [668, 389], pan: [-5, 8] }
  ],
  'echo-fungus': [
    { text: 'FRUITING BODY', x: 952, y: 190, align: 'right', to: [706, 127], pan: [-8, -5] },
    { text: 'FINE STALKS', x: 48, y: 220, align: 'left', to: [259, 246], pan: [7, 0] },
    { text: 'LUMINOUS THREADS', x: 48, y: 364, align: 'left', to: [303, 316], pan: [7, -4] },
    { text: 'MANGROVE ROOT', x: 952, y: 440, align: 'right', to: [515, 462], pan: [-7, 5] }
  ],
  bloomleech: [
    { text: 'FEEDING FILAMENTS', x: 48, y: 260, align: 'left', to: [370, 295], pan: [7, -3] },
    { text: 'ATTACHMENT DISC', x: 48, y: 500, align: 'left', to: [545, 543], pan: [8, 5] },
    { text: 'HOST SURFACE', x: 48, y: 590, align: 'left', to: [300, 530], pan: [6, 3] },
    { text: 'SIGNAL STALKS', x: 952, y: 160, align: 'right', to: [637, 202], pan: [-7, 4] },
    { text: 'PETAL-LIKE LOBES', x: 952, y: 340, align: 'right', to: [655, 300], pan: [-7, 2] }
  ],
  'hollow-orchid': [
    { text: 'CLOSING LOBES', x: 48, y: 200, align: 'left', to: [350, 192], pan: [7, -2] },
    { text: 'LEAF ROSETTE', x: 48, y: 520, align: 'left', to: [310, 465], pan: [6, 2] },
    { text: 'ANCHOR ROOTS', x: 48, y: 580, align: 'left', to: [420, 590], pan: [8, 4] },
    { text: 'LUMINOUS THROAT', x: 952, y: 140, align: 'right', to: [555, 148], pan: [-6, 3] },
    { text: 'HOLLOW FLORAL TRAP', x: 952, y: 290, align: 'right', to: [585, 245], pan: [-7, -3] },
    { text: 'GLANDULAR INTERIOR', x: 952, y: 340, align: 'right', to: [610, 302], pan: [-6, 4] }
  ],
  mindlace: [
    { text: 'SPORE CAPSULE', x: 48, y: 180, align: 'left', to: [320, 225], pan: [6, 4] },
    { text: 'FILAMENT NETWORK', x: 48, y: 470, align: 'left', to: [420, 400], pan: [7, 2] },
    { text: 'LUMINOUS CORE', x: 952, y: 320, align: 'right', to: [520, 325], pan: [-7, 1] },
    { text: 'EXTRUDING HYPHAE', x: 952, y: 190, align: 'right', to: [680, 150], pan: [-7, -4] }
  ],
  'lucent-bloom': [
    { text: 'LUMINOUS CORE', x: 48, y: 200, align: 'left', to: [510, 190], pan: [6, -4] },
    { text: 'LEAF BLADES', x: 48, y: 360, align: 'left', to: [300, 340], pan: [6, 2] },
    { text: 'ROOT FAN', x: 48, y: 560, align: 'left', to: [430, 560], pan: [7, 3] },
    { text: 'PETAL LOBES', x: 952, y: 120, align: 'right', to: [690, 110], pan: [-7, -4] },
    { text: 'BULB-TIPPED STAMENS', x: 952, y: 260, align: 'right', to: [575, 160], pan: [-6, 4] },
    { text: 'GOLDEN VENATION', x: 952, y: 320, align: 'right', to: [720, 190], pan: [-7, -4] }
  ],
  'prism-drifter': [
    { text: 'DORSAL SAIL', x: 48, y: 180, align: 'left', to: [380, 140], pan: [6, -4] },
    { text: 'IRIDESCENT SCALES', x: 48, y: 320, align: 'left', to: [450, 270], pan: [7, -3] },
    { text: 'PECTORAL FIN', x: 48, y: 460, align: 'left', to: [540, 390], pan: [7, 4] },
    { text: 'SENSORY BARBELS', x: 952, y: 120, align: 'right', to: [760, 170], pan: [-7, 4] },
    { text: 'FILTER COMBS', x: 952, y: 300, align: 'right', to: [900, 315], pan: [-6, 2] }
  ],
  veilmouth: [
    { text: 'ORAL VEIL', x: 48, y: 200, align: 'left', to: [100, 160], pan: [5, -5] },
    { text: 'FILTRATION COMBS', x: 48, y: 360, align: 'left', to: [255, 300], pan: [7, -3] },
    { text: 'PHOTOPHORE ROWS', x: 952, y: 220, align: 'right', to: [640, 285], pan: [-7, -3] },
    { text: 'DORSAL RIBBON', x: 952, y: 120, align: 'right', to: [700, 150], pan: [-7, -4] },
    { text: 'CAUDAL FIN', x: 952, y: 500, align: 'right', to: [850, 430], pan: [-6, 3] }
  ],
  'mirror-kelp': [
    { text: 'RIBBON BLADES', x: 48, y: 170, align: 'left', to: [300, 120], pan: [6, -3] },
    { text: 'FLEXIBLE STALK', x: 48, y: 400, align: 'left', to: [470, 350], pan: [7, 2] },
    { text: 'HOLDFAST ROOTS', x: 48, y: 560, align: 'left', to: [400, 555], pan: [7, 3] },
    { text: 'MIRRORED EDGES', x: 952, y: 120, align: 'right', to: [956, 168], pan: [-6, 2] },
    { text: 'BLADE TIPS', x: 952, y: 300, align: 'right', to: [900, 250], pan: [-6, -3] }
  ],
  crownthorn: [
    { text: 'CAUDAL FILAMENT', x: 48, y: 180, align: 'left', to: [90, 80], pan: [6, -4] },
    { text: 'WINGLIKE PECTORAL FINS', x: 48, y: 360, align: 'left', to: [220, 300], pan: [7, 2] },
    { text: 'THORNED CROWN', x: 952, y: 140, align: 'right', to: [620, 210], pan: [-7, 3] },
    { text: 'PINK-VIOLET VEINS', x: 952, y: 340, align: 'right', to: [700, 280], pan: [-7, -2] },
    { text: 'BARBED FEEDING FILAMENTS', x: 952, y: 480, align: 'right', to: [650, 400], pan: [-7, 4] }
  ],
  vesperid: [
    { text: 'CRANIAL FINS', x: 48, y: 170, align: 'left', to: [450, 90], pan: [6, -4] },
    { text: 'LUMINOUS TRACERY', x: 48, y: 340, align: 'left', to: [520, 195], pan: [7, -3] },
    { text: 'FINNED FEET', x: 48, y: 560, align: 'left', to: [470, 590], pan: [6, 4] },
    { text: 'SENSORY TENDRILS', x: 952, y: 190, align: 'right', to: [590, 165], pan: [-7, 3] },
    { text: 'MERCURY ORNAMENTS', x: 952, y: 280, align: 'right', to: [505, 245], pan: [-6, 4] },
    { text: 'TRANSLUCENT DRAPERY', x: 952, y: 440, align: 'right', to: [610, 390], pan: [-7, 3] }
  ],
  'mirror-lurker': [
    { text: 'PROTRUSIBLE JAWS', x: 48, y: 220, align: 'left', to: [160, 280], pan: [6, 4] },
    { text: 'SENSORY TENDRILS', x: 48, y: 400, align: 'left', to: [350, 330], pan: [7, 2] },
    { text: 'VIOLET UNDERSIDE', x: 48, y: 500, align: 'left', to: [320, 300], pan: [6, 4] },
    { text: 'DORSAL RIBBON', x: 952, y: 120, align: 'right', to: [620, 140], pan: [-7, 2] },
    { text: 'REFLECTIVE FLANK', x: 952, y: 260, align: 'right', to: [450, 200], pan: [-7, -3] },
    { text: 'CAUDAL FIN', x: 952, y: 440, align: 'right', to: [600, 430], pan: [-6, 2] }
  ],
  shelltower: [
    { text: 'FACETED CREST', x: 220, y: 150, align: 'left', to: [600, 180], pan: [6, 3] },
    { text: 'SENSORY TENDRILS', x: 48, y: 500, align: 'left', to: [140, 400], pan: [4, -6] },
    { text: 'OPALESCENT SHELL', x: 48, y: 260, align: 'left', to: [320, 310], pan: [7, 1] },
    { text: 'EPIBIONT GARDEN', x: 952, y: 120, align: 'right', to: [700, 222], pan: [-6, 4] },
    { text: 'ARTICULATED LEGS', x: 952, y: 400, align: 'right', to: [665, 420], pan: [-7, -3] },
    { text: 'SPLAYED FEET', x: 952, y: 470, align: 'right', to: [810, 488], pan: [-5, -6] }
  ],
  'crown-jelly': [
    { text: 'OPAL BELL', x: 952, y: 80, align: 'right', to: [570, 80], pan: [-7, 0] },
    { text: 'LIGHT-ORGAN CROWN', x: 48, y: 190, align: 'left', to: [342, 140], pan: [7, -4] },
    { text: 'FEEDING CURTAINS', x: 48, y: 340, align: 'left', to: [430, 280], pan: [6, 5] },
    { text: 'TRAILING THREADS', x: 952, y: 470, align: 'right', to: [800, 500], pan: [-6, -4] }
  ],
  'vent-mat': [
    { text: 'DISPERSAL FRAGMENTS', x: 48, y: 250, align: 'left', to: [200, 184], pan: [4, -5] },
    { text: 'IRIDESCENT MAT', x: 48, y: 380, align: 'left', to: [300, 320], pan: [7, -3] },
    { text: 'ROCK SUBSTRATE', x: 48, y: 570, align: 'left', to: [200, 490], pan: [6, -4] },
    { text: 'MINERAL PLUME', x: 952, y: 90, align: 'right', to: [665, 50], pan: [-5, 3] },
    { text: 'VENT CHIMNEY', x: 952, y: 220, align: 'right', to: [675, 150], pan: [-6, 2] }
  ]
};
