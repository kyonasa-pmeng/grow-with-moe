    /* ------------------------------------------------------------------
     * Pixel-art renderer. All artwork is drawn from unit rectangles on a
     * 32 x 40 grid so it stays crisp at any size.
     * ------------------------------------------------------------------ */
    const SKIN = '#FFD9B9';
    const SKIN_D = '#F0B78F';
    const BLUSH = '#FFB3B3';
    const EYE = '#3A4364';
    const MOUTH = '#C8737B';
    const HAIR_GIRL = { main: '#8A5A46', dark: '#6B4232', light: '#B07A5D' };
    const HAIR_BOY = { main: '#4E5B7A', dark: '#3A4460', light: '#6E7C9C' };
    const BASE_TEE = '#FFFDF4';
    const BASE_TEE_SHADE = '#EDE8F7';
    const BASE_TEE_TRIM = '#7FD3A8';
    const DENIM = '#6F9BD8';
    const DENIM_D = '#5B85C2';
    const DENIM_L = '#86AFE6';

    const HAIR_THEME = {
      spring: { main: '#F6A6C8', dark: '#D97FAA', light: '#FFD6E7' },
      summer: { main: '#63B9DA', dark: '#3E90B0', light: '#AEE6F5' },
      autumn: { main: '#C97B4C', dark: '#A05A32', light: '#EBAA7F' },
      winter: { main: '#E8F2FF', dark: '#B9CFEA', light: '#FFFFFF' },
      magic: { main: '#B49BFF', dark: '#8A6BE0', light: '#E4DBFF' },
    };

    function R(list) {
      return list.map((row, index) => h('rect', {
        key: index,
        x: row[0],
        y: row[1],
        width: row[2],
        height: row[3],
        fill: row[4],
        opacity: row[5] === undefined ? 1 : row[5],
      }));
    }

    const BODY = {
      shadow: [[8, 36.5, 16, 1, '#3E3A57', 0.09]],
      legs: [[11, 27, 4, 8, SKIN], [17, 27, 4, 8, SKIN], [11, 34, 4, 2, SKIN_D], [17, 34, 4, 2, SKIN_D]],
      arms: [[7, 19, 3, 9, SKIN], [22, 19, 3, 9, SKIN], [7, 27, 3, 1, SKIN_D], [22, 27, 3, 1, SKIN_D]],
      hands: [[7, 28, 3, 2, SKIN], [22, 28, 3, 2, SKIN]],
      torso: [[10, 18, 12, 10, SKIN]],
      neck: [[14, 16, 4, 2, SKIN], [14, 17, 4, 1, SKIN_D]],
      head: [
        [11, 5, 10, 1, SKIN], [10, 6, 12, 1, SKIN], [9, 7, 14, 7, SKIN],
        [10, 14, 12, 1, SKIN], [11, 15, 10, 1, SKIN],
      ],
      ears: [[8, 9, 1, 3, SKIN], [23, 9, 1, 3, SKIN], [8, 11, 1, 1, SKIN_D], [23, 11, 1, 1, SKIN_D]],
      eyes: [
        [12, 9, 2, 3, EYE], [18, 9, 2, 3, EYE],
        [12, 9, 1, 1, '#FFFFFF'], [18, 9, 1, 1, '#FFFFFF'],
        [12, 11, 2, 1, '#8B93B8'], [18, 11, 2, 1, '#8B93B8'],
      ],
      face: [
        [10, 12, 2, 1, BLUSH], [20, 12, 2, 1, BLUSH],
        [16, 11, 1, 1, SKIN_D],
        [15, 13, 2, 1, MOUTH],
      ],
      top: [
        [9, 18, 14, 10, BASE_TEE],
        [7, 19, 3, 4, BASE_TEE],
        [22, 19, 3, 4, BASE_TEE],
        [13, 18, 6, 1, BASE_TEE_TRIM],
        [9, 26, 14, 1, BASE_TEE_SHADE],
        [7, 22, 3, 1, BASE_TEE_SHADE],
        [22, 22, 3, 1, BASE_TEE_SHADE],
        [17, 20, 4, 4, '#F3EFE0'],
        [18, 21, 2, 2, BASE_TEE_TRIM],
      ],
      pants: [
        [10, 27, 13, 5, DENIM],
        [10, 27, 13, 1, DENIM_L],
        [14, 27, 1, 5, DENIM_D],
        [10, 31, 13, 1, DENIM_D],
        [18, 28, 1, 3, DENIM_D],
      ],
      shoes: [
        [9, 34, 7, 2, '#FFFFFF'], [16, 34, 7, 2, '#FFFFFF'],
        [9, 36, 7, 1, '#C7C1D8'], [16, 36, 7, 1, '#C7C1D8'],
        [9, 34, 2, 1, '#F3F0FA'], [16, 34, 2, 1, '#F3F0FA'],
      ],
    };

    function baseHair(gender) {
      if (gender === 'boy') {
        return {
          back: [[9, 5, 14, 3, HAIR_BOY.main]],
          front: [
            [10, 2, 12, 3, HAIR_BOY.main],
            [9, 5, 14, 2, HAIR_BOY.main],
            [9, 5, 2, 2, HAIR_BOY.main], [12, 5, 1, 1, HAIR_BOY.main],
            [14, 5, 3, 2, HAIR_BOY.main], [18, 5, 1, 1, HAIR_BOY.main], [20, 5, 3, 2, HAIR_BOY.main],
            [8, 7, 1, 3, HAIR_BOY.dark], [23, 7, 1, 3, HAIR_BOY.dark],
            [10, 2, 2, 1, HAIR_BOY.light], [17, 3, 1, 1, HAIR_BOY.light],
          ],
        };
      }
      return {
        back: [
          [7, 7, 4, 10, HAIR_GIRL.main], [21, 7, 4, 10, HAIR_GIRL.main],
          [8, 5, 16, 4, HAIR_GIRL.main],
          [7, 15, 4, 2, HAIR_GIRL.light], [21, 15, 4, 2, HAIR_GIRL.light],
        ],
        front: [
          [9, 2, 14, 4, HAIR_GIRL.main], [10, 2, 12, 1, HAIR_GIRL.light],
          [9, 6, 14, 2, HAIR_GIRL.main],
          [9, 6, 3, 2, HAIR_GIRL.main], [13, 6, 2, 1, HAIR_GIRL.main],
          [16, 6, 3, 1, HAIR_GIRL.main], [20, 6, 3, 2, HAIR_GIRL.main],
          [8, 7, 2, 7, HAIR_GIRL.main], [22, 7, 2, 7, HAIR_GIRL.main],
          [7, 8, 1, 3, HAIR_GIRL.dark], [25, 8, 1, 3, HAIR_GIRL.dark],
          [20, 5, 3, 2, '#FF9FC4'], [22, 4, 2, 1, '#FF9FC4'], [20, 7, 1, 1, '#FFC1D8'],
          [11, 7, 1, 1, HAIR_GIRL.light],
        ],
      };
    }

    function hairArt(theme, P) {
      const H = HAIR_THEME[theme];
      if (theme === 'spring') {
        return {
          back: [
            [5, 9, 4, 9, H.main], [23, 9, 4, 9, H.main],
            [5, 16, 4, 2, H.light], [23, 16, 4, 2, H.light],
            [8, 6, 16, 9, H.main],
          ],
          front: [
            [9, 2, 14, 4, H.main], [10, 2, 12, 1, H.light],
            [9, 6, 14, 2, H.main],
            [9, 6, 3, 2, H.main], [13, 6, 2, 1, H.main], [16, 6, 3, 1, H.main], [20, 6, 3, 2, H.main],
            [8, 7, 2, 7, H.main], [22, 7, 2, 7, H.main],
            [7, 8, 1, 3, H.dark], [25, 8, 1, 3, H.dark],
            [21, 4, 2, 2, P.accent], [23, 3, 2, 2, P.accent], [22, 4, 2, 1, P.accent2],
            [11, 7, 1, 1, H.light],
          ],
        };
      }
      if (theme === 'summer') {
        return {
          back: [[8, 6, 16, 9, H.main], [8, 13, 16, 2, H.light]],
          front: [
            [9, 2, 14, 4, H.main], [10, 2, 12, 1, H.light],
            [9, 5, 14, 2, H.main], [9, 7, 4, 1, H.main], [19, 7, 4, 1, H.main],
            [8, 6, 2, 5, H.main], [22, 6, 2, 5, H.main],
            [21, 4, 3, 2, P.accent2], [21, 6, 3, 1, P.dark],
            [11, 6, 1, 1, H.light],
          ],
        };
      }
      if (theme === 'autumn') {
        return {
          back: [
            [7, 6, 18, 11, H.main], [6, 12, 4, 5, H.light], [22, 12, 4, 5, H.light],
            [5, 16, 3, 3, H.main], [24, 16, 3, 3, H.main],
          ],
          front: [
            [9, 2, 14, 4, H.main], [10, 2, 12, 1, H.light],
            [9, 6, 14, 2, H.main], [9, 6, 3, 2, H.main], [14, 6, 4, 1, H.main], [19, 6, 4, 2, H.main],
            [7, 7, 3, 8, H.main], [22, 7, 3, 8, H.main],
            [6, 10, 2, 3, H.dark], [24, 10, 2, 3, H.dark],
            [11, 7, 1, 1, H.light],
          ],
        };
      }
      if (theme === 'winter') {
        return {
          back: [
            [7, 6, 5, 14, H.main], [20, 6, 5, 14, H.main], [8, 6, 16, 10, H.main],
            [7, 18, 5, 2, H.light], [20, 18, 5, 2, H.light],
          ],
          front: [
            [9, 2, 14, 4, H.main], [10, 2, 12, 1, H.light],
            [9, 6, 14, 2, H.main],
            [7, 6, 2, 12, H.main], [23, 6, 2, 12, H.main],
            [8, 16, 1, 2, H.dark], [23, 16, 1, 2, H.dark],
            [22, 3, 3, 3, P.accent2], [23, 4, 1, 1, '#FFFFFF'],
            [21, 4, 1, 1, P.accent2], [24, 2, 1, 1, P.accent2],
            [11, 7, 1, 1, H.light],
          ],
        };
      }
      return {
        back: [
          [6, 6, 4, 13, H.main], [22, 6, 4, 13, H.main], [8, 6, 16, 10, H.main],
          [6, 17, 4, 2, H.light], [22, 17, 4, 2, H.light],
        ],
        front: [
          [9, 2, 14, 4, H.main], [10, 2, 12, 1, H.light],
          [9, 6, 14, 2, H.main], [9, 6, 4, 2, H.main], [15, 6, 2, 1, H.main], [18, 6, 5, 2, H.main],
          [7, 6, 2, 11, H.main], [23, 6, 2, 11, H.main],
          [20, 3, 4, 4, P.accent2], [20, 4, 4, 2, P.accent2], [21, 2, 2, 2, P.accent],
          [19, 4, 1, 1, P.accent], [24, 4, 1, 1, P.accent],
          [11, 7, 1, 1, H.light],
        ],
      };
    }

    function hatArt(theme, P) {
      if (theme === 'spring') {
        return [
          [9, 4, 14, 2, P.dark],
          [8, 3, 3, 3, P.accent], [9, 2, 1, 1, P.accent2],
          [13, 2, 3, 3, P.accent], [14, 1, 1, 1, P.accent2],
          [18, 3, 3, 3, P.accent], [19, 2, 1, 1, P.accent2],
          [11, 2, 1, 2, P.main], [17, 2, 1, 2, P.main], [22, 3, 1, 2, P.main],
          [10, 3, 1, 1, '#FFFFFF'],
        ];
      }
      if (theme === 'summer') {
        return [
          [6, 6, 20, 2, '#E7C27C'], [6, 8, 20, 1, '#C9A45E'],
          [10, 2, 12, 4, '#F3DCA6'], [11, 2, 10, 1, '#FFF0C8'],
          [10, 5, 12, 1, P.main],
          [14, 3, 2, 2, P.accent2], [15, 4, 1, 1, P.dark],
          [7, 6, 1, 1, '#C9A45E'], [24, 6, 1, 1, '#C9A45E'],
        ];
      }
      if (theme === 'autumn') {
        return [
          [8, 3, 16, 4, P.accent], [9, 2, 14, 1, P.accent],
          [7, 6, 17, 1, P.dark], [8, 7, 15, 1, P.dark],
          [16, 1, 2, 2, P.dark],
          [18, 2, 3, 2, P.main], [19, 1, 2, 2, P.main],
          [9, 3, 6, 1, P.light],
          [12, 4, 3, 1, '#FFFFFF', 0.25],
        ];
      }
      if (theme === 'winter') {
        return [
          [9, 2, 14, 4, P.main], [9, 4, 14, 1, P.light],
          [8, 5, 16, 2, P.light], [8, 7, 16, 1, P.dark],
          [14, 0, 4, 2, '#FFFFFF'],
          [10, 2, 1, 1, '#FFFFFF'], [13, 2, 1, 1, P.accent2], [17, 2, 1, 1, P.accent2], [20, 2, 1, 1, P.accent2],
          [9, 6, 1, 1, P.dark], [12, 6, 1, 1, P.dark], [16, 6, 1, 1, P.dark], [20, 6, 1, 1, P.dark],
        ];
      }
      return [
        [6, 7, 20, 2, P.dark], [6, 8, 20, 1, '#44307F'],
        [14, 0, 4, 1, P.main], [12, 1, 8, 1, P.main], [11, 2, 10, 2, P.main],
        [10, 4, 12, 2, P.main], [9, 6, 14, 1, P.main],
        [9, 7, 14, 2, P.dark],
        [14, 2, 2, 2, P.accent], [11, 5, 1, 1, P.accent2], [18, 5, 1, 1, P.accent2], [15, 4, 1, 1, P.accent2],
        [10, 2, 1, 1, P.light],
      ];
    }

    function faceArt(theme, P) {
      if (theme === 'spring') {
        return [
          [11, 9, 4, 1, P.accent], [11, 12, 4, 1, P.accent], [11, 9, 1, 4, P.accent], [14, 9, 1, 4, P.accent],
          [12, 10, 2, 2, '#FFF4FA', 0.5],
          [17, 9, 4, 1, P.accent], [17, 12, 4, 1, P.accent], [17, 9, 1, 4, P.accent], [20, 9, 1, 4, P.accent],
          [18, 10, 2, 2, '#FFF4FA', 0.5],
          [15, 10, 2, 1, P.accent],
          [9, 8, 2, 2, P.accent], [21, 8, 2, 2, P.accent],
          [16, 9, 1, 1, P.accent2],
        ];
      }
      if (theme === 'summer') {
        return [
          [11, 9, 4, 1, P.accent], [11, 12, 4, 1, P.accent], [11, 9, 1, 4, P.accent], [14, 9, 1, 4, P.accent],
          [12, 10, 2, 2, '#3B4055'],
          [17, 9, 4, 1, P.accent], [17, 12, 4, 1, P.accent], [17, 9, 1, 4, P.accent], [20, 9, 1, 4, P.accent],
          [18, 10, 2, 2, '#3B4055'],
          [15, 10, 2, 1, P.accent],
          [9, 10, 2, 1, P.accent], [21, 10, 2, 1, P.accent],
          [13, 10, 1, 1, '#FFFFFF'], [19, 10, 1, 1, '#FFFFFF'],
          [10, 8, 1, 1, P.accent2], [20, 8, 1, 1, P.accent2],
        ];
      }
      if (theme === 'autumn') {
        return [
          [18, 8, 4, 1, P.accent2], [18, 12, 4, 1, P.accent2], [18, 8, 1, 5, P.accent2], [21, 8, 1, 5, P.accent2],
          [19, 9, 2, 3, '#FFF8E6', 0.45],
          [22, 12, 1, 4, P.accent2], [21, 14, 2, 2, P.accent],
          [19, 8, 1, 1, '#FFFFFF'],
        ];
      }
      if (theme === 'winter') {
        return [
          [8, 9, 2, 1, P.dark], [22, 9, 2, 1, P.dark],
          [9, 9, 14, 2, P.main], [9, 8, 14, 1, P.dark],
          [10, 10, 12, 3, P.light], [10, 10, 12, 1, '#FFFFFF'],
          [12, 11, 1, 1, P.accent2], [15, 11, 1, 1, P.accent2], [18, 11, 1, 1, P.accent2],
          [10, 13, 12, 1, P.dark],
        ];
      }
      return [
        [9, 9, 14, 2, P.dark],
        [11, 8, 3, 3, P.accent], [12, 7, 1, 1, P.accent], [10, 9, 5, 1, P.accent], [11, 10, 3, 1, P.accent],
        [18, 8, 3, 3, P.accent], [19, 7, 1, 1, P.accent], [17, 9, 5, 1, P.accent], [18, 10, 3, 1, P.accent],
        [13, 8, 1, 1, P.light], [20, 8, 1, 1, P.light],
        [9, 7, 6, 1, P.light, 0.25], [17, 7, 6, 1, P.light, 0.25],
      ];
    }

    function neckArt(theme, P) {
      if (theme === 'spring') {
        return [
          [12, 15, 9, 2, P.accent], [12, 17, 7, 2, P.light],
          [18, 17, 3, 5, P.accent], [18, 21, 1, 1, P.light], [20, 21, 1, 1, P.light],
          [13, 16, 1, 1, '#FFFFFF'],
        ];
      }
      if (theme === 'summer') {
        return [
          [12, 16, 9, 1, '#E9D39B'],
          [15, 17, 3, 2, P.accent2], [16, 18, 1, 1, P.main],
          [12, 16, 1, 1, P.accent2], [20, 16, 1, 1, P.accent2],
        ];
      }
      if (theme === 'autumn') {
        return [
          [11, 15, 10, 3, P.main], [11, 17, 10, 1, P.accent],
          [18, 18, 4, 5, P.main], [18, 21, 4, 1, P.accent],
          [18, 23, 1, 1, P.dark], [20, 23, 1, 1, P.dark], [22, 23, 1, 1, P.dark],
        ];
      }
      if (theme === 'winter') {
        return [
          [11, 15, 10, 3, P.light], [11, 16, 10, 1, P.main],
          [19, 18, 4, 6, P.light], [19, 20, 4, 1, P.main],
          [19, 24, 1, 1, '#FFFFFF'], [21, 24, 1, 1, '#FFFFFF'], [23, 24, 1, 1, '#FFFFFF'],
        ];
      }
      return [
        [13, 16, 6, 1, P.accent], [12, 16, 1, 1, P.accent2], [19, 16, 1, 1, P.accent2],
        [15, 17, 2, 2, P.accent], [16, 19, 1, 1, P.light],
        [14, 17, 5, 3, P.light, 0.2],
      ];
    }

    function topArt(theme, P) {
      if (theme === 'spring') {
        return [
          [9, 18, 14, 9, P.light], [10, 18, 12, 1, P.main],
          [14, 18, 4, 2, SKIN], [15, 18, 2, 1, SKIN_D],
          [9, 26, 14, 1, P.main],
          [18, 21, 3, 3, P.main], [19, 22, 1, 1, P.accent],
          [10, 22, 2, 1, P.main], [11, 24, 2, 1, P.main],
          [12, 19, 1, 1, P.main],
        ];
      }
      if (theme === 'summer') {
        return [
          [9, 18, 14, 10, '#FFFFFF'], [9, 21, 14, 1, P.light], [9, 24, 14, 1, P.light],
          [12, 18, 8, 2, P.dark], [14, 19, 4, 2, P.accent],
          [7, 19, 3, 4, '#FFFFFF'], [22, 19, 3, 4, '#FFFFFF'],
          [7, 21, 3, 1, P.light], [22, 21, 3, 1, P.light],
          [9, 27, 14, 1, P.main],
          [15, 20, 2, 1, P.dark],
        ];
      }
      if (theme === 'autumn') {
        return [
          [9, 18, 14, 10, P.light],
          [12, 18, 1, 10, P.dark, 0.35], [17, 18, 1, 10, P.dark, 0.35], [21, 18, 1, 10, P.dark, 0.35],
          [9, 21, 14, 1, P.dark, 0.35], [9, 25, 14, 1, P.dark, 0.35],
          [12, 18, 8, 2, P.main], [15, 18, 2, 1, P.dark],
          [15, 20, 1, 1, P.accent2], [15, 23, 1, 1, P.accent2],
          [7, 19, 3, 5, P.light], [22, 19, 3, 5, P.light],
          [7, 23, 3, 1, P.main], [22, 23, 3, 1, P.main],
          [9, 27, 14, 1, P.main],
        ];
      }
      if (theme === 'winter') {
        return [
          [8, 18, 16, 11, P.main],
          [8, 21, 16, 1, P.light], [8, 24, 16, 1, P.light], [8, 27, 16, 1, P.light],
          [10, 17, 12, 2, '#FFFFFF'], [13, 17, 6, 1, P.light],
          [15, 18, 2, 11, P.accent],
          [6, 19, 4, 6, P.main], [22, 19, 4, 6, P.main],
          [6, 22, 4, 1, P.light], [22, 22, 4, 1, P.light],
          [9, 24, 3, 2, P.dark, 0.35], [20, 24, 3, 2, P.dark, 0.35],
          [8, 28, 16, 1, P.dark],
        ];
      }
      return [
        [9, 18, 14, 10, P.dark],
        [15, 18, 2, 10, P.accent], [9, 27, 14, 1, P.accent],
        [11, 20, 1, 1, P.accent2], [19, 22, 2, 2, P.accent2], [12, 24, 1, 1, P.accent2],
        [11, 17, 10, 3, P.main], [13, 17, 6, 1, '#2F2552'],
        [7, 19, 3, 6, P.dark], [22, 19, 3, 6, P.dark],
        [7, 24, 3, 1, P.accent], [22, 24, 3, 1, P.accent],
        [8, 18, 2, 2, P.main], [22, 18, 2, 2, P.main],
        [10, 19, 1, 1, P.light],
      ];
    }

    function pantsArt(theme, P) {
      if (theme === 'spring') {
        return [
          [10, 27, 13, 5, P.main],
          [10, 31, 13, 1, P.light],
          [10, 27, 13, 1, P.dark],
          [11, 32, 2, 1, P.accent], [20, 32, 2, 1, P.accent],
          [20, 28, 3, 3, P.light],
        ];
      }
      if (theme === 'summer') {
        return [
          [10, 27, 13, 6, P.main],
          [10, 31, 13, 1, P.light], [11, 32, 3, 1, P.light], [17, 32, 3, 1, P.light],
          [15, 27, 2, 1, '#FFFFFF'],
          [20, 27, 3, 6, P.accent],
          [10, 27, 13, 1, P.dark],
        ];
      }
      if (theme === 'autumn') {
        return [
          [10, 27, 13, 8, P.main],
          [11, 29, 3, 2, P.light], [18, 29, 3, 2, P.light],
          [10, 30, 13, 1, P.dark], [10, 33, 13, 1, P.accent],
          [10, 35, 13, 1, P.dark],
        ];
      }
      if (theme === 'winter') {
        return [
          [9, 27, 15, 8, P.light],
          [9, 30, 15, 1, P.main, 0.6], [9, 33, 15, 1, P.main, 0.6],
          [9, 35, 15, 1, P.dark],
          [10, 27, 1, 8, P.main], [22, 27, 1, 8, P.main],
          [14, 27, 1, 4, P.main, 0.5],
        ];
      }
      return [
        [8, 28, 16, 3, P.light], [9, 31, 14, 2, P.main], [11, 27, 10, 1, P.dark],
        [8, 33, 2, 1, P.light], [14, 33, 2, 1, P.light], [20, 33, 2, 1, P.light],
        [11, 29, 1, 1, P.accent], [19, 30, 1, 1, P.accent],
      ];
    }

    function shoesArt(theme, P) {
      if (theme === 'spring') {
        return [
          [10, 34, 6, 2, P.light], [10, 36, 6, 1, P.main],
          [12, 34, 2, 1, P.accent], [10, 33, 2, 1, P.accent],
          [17, 34, 6, 2, P.light], [17, 36, 6, 1, P.main],
          [19, 34, 2, 1, P.accent], [21, 33, 2, 1, P.accent],
        ];
      }
      if (theme === 'summer') {
        return [
          [10, 35, 6, 1, P.accent], [12, 34, 2, 1, P.dark],
          [17, 35, 6, 1, P.accent], [19, 34, 2, 1, P.dark],
          [10, 36, 6, 1, P.accent2], [17, 36, 6, 1, P.accent2],
        ];
      }
      if (theme === 'autumn') {
        return [
          [10, 31, 6, 5, P.dark], [10, 36, 6, 1, '#4A3A2E'],
          [11, 32, 2, 1, P.light], [11, 34, 2, 1, P.light],
          [17, 31, 6, 5, P.dark], [17, 36, 6, 1, '#4A3A2E'],
          [18, 32, 2, 1, P.light], [18, 34, 2, 1, P.light],
        ];
      }
      if (theme === 'winter') {
        return [
          [9, 31, 7, 5, P.light], [9, 31, 7, 1, '#FFFFFF'], [9, 36, 7, 1, P.dark],
          [10, 33, 2, 2, P.main], [15, 33, 1, 1, P.main],
          [16, 31, 7, 5, P.light], [16, 31, 7, 1, '#FFFFFF'], [16, 36, 7, 1, P.dark],
          [17, 33, 2, 2, P.main], [22, 33, 1, 1, P.main],
        ];
      }
      return [
        [10, 32, 6, 4, P.main], [10, 36, 6, 1, P.light],
        [11, 33, 2, 2, P.accent], [15, 32, 1, 2, P.accent],
        [17, 32, 6, 4, P.main], [17, 36, 6, 1, P.light],
        [18, 33, 2, 2, P.accent], [22, 32, 1, 2, P.accent],
      ];
    }

    function handItemArt(theme, P, side) {
      if (side === 'left') {
        if (theme === 'spring') {
          return [
            [3, 27, 6, 4, '#C98A5A'], [4, 25, 1, 2, '#A9703F'], [7, 25, 1, 2, '#A9703F'], [5, 24, 3, 1, '#A9703F'],
            [3, 29, 6, 1, '#A9703F'],
            [3, 24, 3, 2, P.accent], [7, 25, 2, 2, P.light], [4, 23, 1, 1, P.accent2],
          ];
        }
        if (theme === 'summer') {
          return [
            [5, 29, 3, 3, '#E3AE68'], [6, 30, 1, 1, '#C98A4A'],
            [4, 26, 4, 3, P.accent], [5, 25, 2, 1, P.light], [6, 24, 1, 1, '#FF6B7A'],
          ];
        }
        if (theme === 'autumn') {
          return [
            [1, 21, 9, 3, P.accent], [1, 24, 2, 1, P.dark], [4, 24, 2, 1, P.dark], [7, 24, 2, 1, P.dark],
            [4, 21, 1, 3, P.light, 0.5], [7, 21, 1, 3, P.light, 0.5],
            [5, 24, 1, 7, '#8A5A3A'], [5, 31, 2, 1, '#8A5A3A'],
          ];
        }
        if (theme === 'winter') {
          return [
            [4, 28, 4, 4, '#FFFFFF'], [5, 25, 3, 3, '#FFFFFF'],
            [5, 26, 1, 1, '#3E3A57'], [7, 26, 1, 1, '#3E3A57'],
            [8, 26, 1, 1, '#FF9C42'], [4, 28, 4, 1, P.main],
            [3, 27, 1, 1, '#8A6A4A'], [8, 29, 1, 1, '#8A6A4A'],
          ];
        }
        return [
          [3, 26, 6, 6, P.dark], [4, 27, 4, 4, '#FFF8E6'], [3, 26, 1, 6, P.accent],
          [6, 28, 2, 2, P.accent2], [2, 25, 8, 8, P.light, 0.18],
        ];
      }
      if (theme === 'spring') {
        return [
          [24, 27, 5, 4, P.main], [25, 25, 1, 2, P.dark], [27, 25, 1, 2, P.dark], [26, 24, 2, 1, P.dark],
          [28, 28, 2, 1, P.dark], [30, 29, 1, 2, P.light],
          [25, 29, 3, 1, P.light],
        ];
      }
      if (theme === 'summer') {
        return [
          [26, 25, 2, 1, P.light], [25, 26, 4, 1, P.accent], [24, 27, 6, 2, P.accent2],
          [25, 29, 4, 1, '#FFFFFF'], [26, 30, 2, 1, P.accent],
        ];
      }
      if (theme === 'autumn') {
        return [
          [24, 26, 6, 5, P.accent, 0.25],
          [25, 25, 1, 6, '#8A5A3A'], [29, 25, 1, 6, '#8A5A3A'], [25, 30, 5, 1, '#8A5A3A'],
          [26, 26, 3, 4, P.accent2], [27, 23, 1, 2, '#8A5A3A'],
        ];
      }
      if (theme === 'winter') {
        return [
          [26, 23, 1, 9, P.light], [27, 23, 1, 9, P.dark, 0.4],
          [24, 21, 5, 1, P.accent2], [26, 19, 1, 5, P.accent2], [25, 20, 1, 1, P.accent2], [27, 20, 1, 1, P.accent2],
          [23, 18, 7, 7, P.light, 0.25],
        ];
      }
      return [
        [26, 24, 1, 8, '#B98A4A'],
        [25, 19, 3, 1, P.accent], [24, 20, 5, 1, P.accent], [25, 21, 3, 1, P.accent], [26, 22, 1, 1, P.accent],
        [23, 18, 7, 7, P.accent, 0.22],
      ];
    }

    function backArt(theme, P) {
      if (theme === 'spring') {
        return [
          [2, 14, 7, 2, P.light], [1, 16, 8, 4, P.light], [2, 20, 6, 4, P.light], [3, 24, 4, 3, P.light],
          [3, 17, 2, 2, P.accent], [5, 21, 2, 2, P.accent2], [2, 16, 1, 4, P.main], [3, 20, 1, 4, P.main],
          [23, 14, 7, 2, P.light], [23, 16, 8, 4, P.light], [24, 20, 6, 4, P.light], [25, 24, 4, 3, P.light],
          [27, 17, 2, 2, P.accent], [25, 21, 2, 2, P.accent2], [29, 16, 1, 4, P.main], [28, 20, 1, 4, P.main],
        ];
      }
      if (theme === 'summer') {
        return [
          [3, 10, 4, 19, P.accent], [4, 9, 2, 1, P.accent], [4, 29, 2, 1, P.accent],
          [5, 12, 1, 15, P.light], [6, 10, 1, 19, P.dark, 0.3], [7, 26, 2, 2, P.dark],
        ];
      }
      if (theme === 'autumn') {
        return [
          [7, 17, 18, 11, P.accent], [9, 19, 14, 7, P.dark, 0.35],
          [7, 28, 2, 2, P.accent], [12, 28, 2, 2, P.accent], [17, 28, 2, 2, P.accent], [22, 28, 2, 2, P.accent],
          [9, 17, 14, 1, P.main],
          [11, 21, 2, 1, P.light], [17, 24, 2, 1, P.light],
        ];
      }
      if (theme === 'winter') {
        return [
          [7, 17, 18, 12, P.light], [7, 17, 18, 2, '#FFFFFF'], [7, 29, 18, 1, '#FFFFFF'],
          [10, 22, 1, 1, P.main], [17, 25, 1, 1, P.main], [21, 21, 1, 1, P.main],
          [13, 20, 1, 1, P.main], [19, 27, 1, 1, P.main],
        ];
      }
      return [
        [1, 13, 7, 3, P.main], [0, 16, 9, 5, P.main], [1, 21, 7, 5, P.main], [3, 26, 4, 3, P.main],
        [3, 17, 2, 2, P.accent], [5, 23, 1, 1, P.accent2], [2, 16, 1, 4, P.light],
        [23, 13, 7, 3, P.main], [22, 16, 9, 5, P.main], [23, 21, 7, 5, P.main], [25, 26, 4, 3, P.main],
        [27, 17, 2, 2, P.accent], [25, 23, 1, 1, P.accent2], [29, 16, 1, 4, P.light],
      ];
    }

    function artFor(item) {
      const theme = item.theme;
      const P = THEME_BY_ID[theme];
      if (item.slot === 'hair') return hairArt(theme, P);
      if (item.slot === 'hat') return { main: hatArt(theme, P) };
      if (item.slot === 'face') return { main: faceArt(theme, P) };
      if (item.slot === 'neck') return { main: neckArt(theme, P) };
      if (item.slot === 'top') return { main: topArt(theme, P) };
      if (item.slot === 'pants') return { main: pantsArt(theme, P) };
      if (item.slot === 'shoes') return { main: shoesArt(theme, P) };
      if (item.slot === 'left') return { main: handItemArt(theme, P, 'left') };
      if (item.slot === 'right') return { main: handItemArt(theme, P, 'right') };
      return { back: backArt(theme, P) };
    }

    function itemFor(equipped, slot) {
      const id = equipped && equipped[slot];
      return id ? ITEM_BY_ID[id] || null : null;
    }

    function Sparkle(props) {
      const size = props.size || 10;
      return h('svg', { width: size, height: size, viewBox: '0 0 8 8', 'aria-hidden': true, className: props.className, style: props.style },
        h('rect', { x: 3, y: 0, width: 2, height: 2, fill: props.color || '#FFD469' }),
        h('rect', { x: 0, y: 3, width: 2, height: 2, fill: props.color || '#FFD469' }),
        h('rect', { x: 6, y: 3, width: 2, height: 2, fill: props.color || '#FFD469' }),
        h('rect', { x: 3, y: 6, width: 2, height: 2, fill: props.color || '#FFD469' }),
        h('rect', { x: 3, y: 3, width: 2, height: 2, fill: props.color || '#FFD469' })
      );
    }

    function Sprite(props) {
      const gender = props.gender === 'boy' ? 'boy' : 'girl';
      const equipped = props.equipped || {};
      const idle = props.idle !== false;
      const stageLevel = Math.max(0, Math.min(3, Number(props.stage) || 0));
      const hair = itemFor(equipped, 'hair');
      const back = itemFor(equipped, 'back');
      const top = itemFor(equipped, 'top');
      const pants = itemFor(equipped, 'pants');
      const shoes = itemFor(equipped, 'shoes');
      const face = itemFor(equipped, 'face');
      const neck = itemFor(equipped, 'neck');
      const hat = itemFor(equipped, 'hat');
      const left = itemFor(equipped, 'left');
      const right = itemFor(equipped, 'right');
      const hairShape = hair ? artFor(hair) : baseHair(gender);
      const backShape = back ? artFor(back) : null;
      const topShape = top ? artFor(top) : null;
      const pantsShape = pants ? artFor(pants) : null;
      const shoesShape = shoes ? artFor(shoes) : null;
      const faceShape = face ? artFor(face) : null;
      const neckShape = neck ? artFor(neck) : null;
      const hatShape = hat ? artFor(hat) : null;
      const leftShape = left ? artFor(left) : null;
      const rightShape = right ? artFor(right) : null;
      const aura = stageLevel >= 3
        ? [[2, 9, 1, 1, '#FFD469'], [29, 10, 1, 1, '#FFD469'], [4, 24, 1, 1, '#FFE9A3'], [27, 25, 1, 1, '#FFE9A3'], [8, 35, 1, 1, '#FFD469'], [23, 35, 1, 1, '#FFD469'], [15, 0, 1, 1, '#FFF3C4'], [11, 2, 1, 1, '#FFE9A3'], [20, 2, 1, 1, '#FFE9A3'], [16, 4, 1, 1, '#FFD469']]
        : stageLevel === 2
          ? [[4, 19, 1, 1, '#9BE7C4'], [27, 20, 1, 1, '#9BE7C4'], [7, 33, 1, 1, '#8FE0B6'], [24, 33, 1, 1, '#8FE0B6'], [15, 2, 1, 1, '#C8F4DC'], [16, 5, 1, 1, '#9BE7C4']]
          : stageLevel === 1
            ? [[6, 34, 1, 1, '#9BE7C4'], [25, 34, 1, 1, '#9BE7C4'], [16, 4, 1, 1, '#C8F4DC']]
            : [];
      const cssClass = 'st-svg' + (idle ? ' st-idle' : '') + (props.happy ? ' st-happy' : '') + (props.className ? ' ' + props.className : '');
      return h('svg', {
        className: cssClass,
        viewBox: '0 0 32 40',
        role: 'img',
        'aria-label': props.label || '',
        shapeRendering: 'crispEdges',
        style: props.style,
      },
        aura.length ? h('g', { className: 'st-aura' }, R(aura)) : null,
        h('g', null, R(BODY.shadow)),
        h('g', { className: idle ? 'st-bob' : undefined },
          backShape ? h('g', null, R(backShape.back || backShape.main || [])) : null,
          h('g', null, R(hairShape.back || [])),
          h('g', null, R(BODY.legs)),
          pantsShape ? null : h('g', null, R(BODY.pants)),
          shoesShape ? null : h('g', null, R(BODY.shoes)),
          pantsShape ? h('g', null, R(pantsShape.main || [])) : null,
          shoesShape ? h('g', null, R(shoesShape.main || [])) : null,
          h('g', null, R(BODY.torso)),
          h('g', null, R(BODY.arms)),
          topShape ? h('g', null, R(topShape.main || [])) : h('g', null, R(BODY.top)),
          h('g', null, R(BODY.hands)),
          h('g', null, R(BODY.neck)),
          h('g', null, R(BODY.head)),
          h('g', null, R(BODY.ears)),
          h('g', { className: idle ? 'st-blink' : undefined }, R(BODY.eyes)),
          h('g', null, R(BODY.face)),
          h('g', { className: idle ? 'st-hair' : undefined }, R(hairShape.front || [])),
          faceShape ? h('g', null, R(faceShape.main || [])) : null,
          neckShape ? h('g', null, R(neckShape.main || [])) : null,
          hatShape ? h('g', null, R(hatShape.main || [])) : null,
          leftShape ? h('g', { className: idle ? 'st-sway-l' : undefined }, R(leftShape.main || [])) : null,
          rightShape ? h('g', { className: idle ? 'st-sway-r' : undefined }, R(rightShape.main || [])) : null,
          h('g', { className: 'st-sparks' },
            h('rect', { className: 'st-twinkle', x: 4, y: 10, width: 1, height: 1, fill: '#FFD469' }),
            h('rect', { className: 'st-twinkle st-d2', x: 27, y: 15, width: 1, height: 1, fill: '#FF9FC4' }),
            h('rect', { className: 'st-twinkle st-d3', x: 6, y: 24, width: 1, height: 1, fill: '#8FE0B6' })
          )
        )
      );
    }

    function Scenery(props) {
      const season = props.season || 'spring';
      const palette = season === 'summer'
        ? { back: '#D6F2F0', mid: '#C2EBE6', front: '#B2E3C1' }
        : season === 'autumn'
          ? { back: '#F7E6C8', mid: '#F0D3A6', front: '#C9E8C6' }
          : season === 'winter'
            ? { back: '#EAF3FF', mid: '#DCEBFF', front: '#CDE3FA' }
            : { back: '#DDF3E4', mid: '#CDEDD9', front: '#B9E6C9' };
      const flower = season === 'autumn' ? '#E4584B' : season === 'winter' ? '#FFFFFF' : season === 'summer' ? '#FFB05C' : '#FF9FC4';
      return h('svg', {
        className: 'st-scene',
        viewBox: '0 0 320 180',
        preserveAspectRatio: 'xMidYMax slice',
        'aria-hidden': true,
        shapeRendering: 'crispEdges',
      },
        h('defs', null,
          h('linearGradient', { id: 'spout-sky', x1: '0', y1: '0', x2: '0', y2: '1' },
            h('stop', { offset: '0%', stopColor: '#E8F8FF' }),
            h('stop', { offset: '100%', stopColor: '#FAFFF7' })
          )
        ),
        h('rect', { x: 0, y: 0, width: 320, height: 180, fill: 'url(#spout-sky)' }),
        h('g', { opacity: 0.9 },
          h('rect', { x: 248, y: 12, width: 20, height: 4, fill: '#FFE38A' }),
          h('rect', { x: 244, y: 16, width: 28, height: 12, fill: '#FFEAA6' }),
          h('rect', { x: 248, y: 28, width: 20, height: 4, fill: '#FFE38A' }),
          h('rect', { x: 240, y: 20, width: 4, height: 4, fill: '#FFE38A' }),
          h('rect', { x: 272, y: 20, width: 4, height: 4, fill: '#FFE38A' })
        ),
        h('g', { fill: '#FFFFFF', opacity: 0.92 },
          h('rect', { x: 28, y: 30, width: 26, height: 6 }),
          h('rect', { x: 34, y: 26, width: 14, height: 4 }),
          h('rect', { x: 64, y: 32, width: 20, height: 5 }),
          h('rect', { x: 190, y: 24, width: 24, height: 6 }),
          h('rect', { x: 196, y: 20, width: 12, height: 4 }),
          h('rect', { x: 140, y: 48, width: 16, height: 4, opacity: 0.6 })
        ),
        h('rect', { x: -30, y: 120, width: 230, height: 70, rx: 40, fill: palette.back }),
        h('rect', { x: 150, y: 128, width: 220, height: 70, rx: 40, fill: palette.mid }),
        h('rect', { x: 40, y: 142, width: 260, height: 50, rx: 28, fill: palette.front }),
        h('rect', { x: 0, y: 152, width: 320, height: 28, fill: '#AEE0BE' }),
        h('g', null,
          h('rect', { x: 30, y: 132, width: 4, height: 16, fill: '#B08A64' }),
          h('rect', { x: 22, y: 118, width: 20, height: 14, rx: 6, fill: '#8ED9B0' }),
          h('rect', { x: 26, y: 112, width: 12, height: 10, rx: 5, fill: '#A6E6C2' })
        ),
        h('g', null,
          h('rect', { x: 286, y: 138, width: 3, height: 12, fill: '#B08A64' }),
          h('rect', { x: 278, y: 128, width: 18, height: 12, rx: 5, fill: '#8ED9B0' }),
          h('rect', { x: 282, y: 123, width: 10, height: 8, rx: 4, fill: '#A6E6C2' })
        ),
        h('g', null,
          h('rect', { x: 251, y: 124, width: 34, height: 28, fill: '#FFF4E2' }),
          h('rect', { x: 245, y: 116, width: 46, height: 8, fill: '#FFB3A0' }),
          h('rect', { x: 245, y: 112, width: 38, height: 4, fill: '#FFC2B2' }),
          h('rect', { x: 262, y: 138, width: 10, height: 14, fill: '#C98A5A' }),
          h('rect', { x: 274, y: 130, width: 8, height: 8, fill: '#BDEBF7' }),
          h('rect', { x: 276, y: 132, width: 4, height: 4, fill: '#8FD3F0' })
        ),
        h('g', null,
          h('rect', { x: 96, y: 154, width: 2, height: 6, fill: '#5FA97C' }),
          h('rect', { x: 93, y: 151, width: 4, height: 3, fill: flower }),
          h('rect', { x: 98, y: 150, width: 4, height: 3, fill: flower }),
          h('rect', { x: 132, y: 158, width: 2, height: 5, fill: '#5FA97C' }),
          h('rect', { x: 129, y: 155, width: 4, height: 3, fill: season === 'autumn' ? '#FFE6A0' : flower }),
          h('rect', { x: 212, y: 155, width: 2, height: 6, fill: '#5FA97C' }),
          h('rect', { x: 209, y: 151, width: 4, height: 3, fill: flower }),
          h('rect', { x: 215, y: 152, width: 3, height: 2, fill: season === 'winter' ? '#DDEBFF' : '#FFFFFF' })
        ),
        h('g', { fill: flower, opacity: 0.9 },
          h('rect', { className: 'st-twinkle', x: 46, y: 62, width: 3, height: 3 }),
          h('rect', { className: 'st-twinkle st-d2', x: 118, y: 40, width: 2, height: 2 }),
          h('rect', { className: 'st-twinkle st-d3', x: 208, y: 76, width: 3, height: 3 }),
          h('rect', { className: 'st-twinkle st-d2', x: 164, y: 96, width: 2, height: 2 }),
          h('rect', { className: 'st-twinkle', x: 286, y: 60, width: 2, height: 2 })
        )
      );
    }
